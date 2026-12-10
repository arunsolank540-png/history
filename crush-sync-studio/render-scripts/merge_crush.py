"""Merge parallel Remotion chunk renders and master audio at -14 LUFS."""
import json
import re
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np


def ffprobe_video(path: Path) -> dict:
    out = subprocess.check_output(
        [
            'ffprobe', '-v', 'error', '-count_frames', '-select_streams', 'v:0',
            '-show_entries', 'stream=nb_read_frames,width,height,r_frame_rate',
            '-show_entries', 'format=duration', '-of', 'json', str(path),
        ],
        text=True,
    )
    return json.loads(out)


def measure_loudness(path: Path) -> tuple[float, float]:
    res = subprocess.run(
        ['ffmpeg', '-hide_banner', '-nostats', '-i', str(path), '-af', 'ebur128=peak=true', '-f', 'null', '-'],
        capture_output=True, text=True, encoding='utf-8', errors='ignore',
    )
    i_match = re.findall(r'I:\s*([-\d.]+)\s*LUFS', res.stderr)
    tp_match = re.findall(r'Peak:\s*([-\d.]+)\s*dBFS', res.stderr)
    lufs = float(i_match[-1]) if i_match else -99.0
    peak = float(tp_match[-1]) if tp_match else -99.0
    return lufs, peak


def main() -> None:
    if len(sys.argv) < 3:
        print('Usage: python3 render-scripts/merge_crush.py <slug> <chunk0.mp4> [chunk1.mp4 ...]')
        sys.exit(1)

    slug = sys.argv[1]
    chunks = [Path(p).resolve() for p in sys.argv[2:]]
    studio = Path.cwd()
    tl = json.loads((studio / 'src' / 'episodes' / slug / 'timeline.json').read_text(encoding='utf-8'))
    ep = json.loads((studio / 'src' / 'episodes' / slug / 'episode.json').read_text(encoding='utf-8'))

    od = studio / 'out' / slug
    od.mkdir(parents=True, exist_ok=True)
    merged_video = od / f'{slug}-video.mp4'
    mix_wav = od / f'{slug}-mix24.wav'
    final_mp4 = od / f'{slug}-final.mp4'

    # 1. Verify and concatenate lossless muted video chunks
    total_chunk_frames = 0
    list_file = od / 'chunks.txt'
    lines = []
    for c in chunks:
        info = ffprobe_video(c)
        frames = int(info['streams'][0]['nb_read_frames'])
        total_chunk_frames += frames
        print(f'chunk {c.name}: {frames} frames ({float(info["format"]["duration"]):.2f}s)')
        lines.append(f"file '{c.as_posix()}'")
    list_file.write_text('\n'.join(lines) + '\n', encoding='utf-8')
    subprocess.run(
        ['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', str(list_file), '-an', '-c:v', 'copy', str(merged_video)],
        check=True,
    )
    merged_info = ffprobe_video(merged_video)
    merged_frames = int(merged_info['streams'][0]['nb_read_frames'])
    print(f'merged video: {merged_frames} frames (expected {tl["total"]})')
    if merged_frames != tl['total']:
        raise RuntimeError(f'Frame mismatch: merged {merged_frames} vs timeline {tl["total"]}')

    # 2. Sample-accurate continuous mix of voice + sfx + music stems in float64 (duplicated cleanly to stereo)
    sr = 44100
    target_samples = int(round((tl['total'] / tl['fps']) * sr))
    mix = np.zeros(target_samples, dtype=np.float64)
    pub = studio / 'public'
    audio_cfg = tl['audio']
    for key, vol_key in [('voice', 'voiceVol'), ('sfx', 'sfxVol'), ('music', 'musicVol')]:
        rel = audio_cfg.get(key)
        vol = float(audio_cfg.get(vol_key, 1.0))
        if not rel:
            continue
        wav_path = pub / rel
        with wave.open(str(wav_path), 'rb') as w:
            if w.getframerate() != sr or w.getnchannels() != 1:
                raise RuntimeError(f'Unexpected format on {wav_path}: {w.getnchannels()}ch {w.getframerate()}Hz')
            pcm = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32768.0
        n = min(len(pcm), target_samples)
        mix[:n] += pcm[:n] * vol
        print(f'mixed {key}: vol={vol:.4f}, samples={n}')

    # Keep headroom so float32 -> pcm_s24le never clips before loudnorm; write 2ch stereo
    peak_raw = float(np.max(np.abs(mix))) if len(mix) else 1.0
    if peak_raw > 0.95:
        mix *= (0.95 / peak_raw)
    stereo = np.column_stack([mix, mix]).astype(np.float32)
    subprocess.run(
        ['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '2', '-i', 'pipe:0', '-c:a', 'pcm_s24le', str(mix_wav)],
        input=stereo.tobytes(),
        check=True,
    )

    # 3. Two-pass EBU R128 / ITU-R BS.1770 loudness normalization (-14 LUFS, -1.5 dBTP)
    I, TP, LRA = -14.0, -1.5, 11
    first = subprocess.run(
        ['ffmpeg', '-hide_banner', '-nostats', '-i', str(mix_wav), '-af', f'loudnorm=I={I}:TP={TP}:LRA={LRA}:print_format=json', '-f', 'null', '-'],
        capture_output=True, text=True, encoding='utf-8', errors='ignore', check=True,
    ).stderr
    m = json.loads(first[first.rfind('{'):first.rfind('}') + 1])
    filt = (
        f"loudnorm=I={I}:TP={TP}:LRA={LRA}:measured_I={m['input_i']}:measured_TP={m['input_tp']}"
        f":measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
    )
    subprocess.run(
        [
            'ffmpeg', '-y', '-v', 'error',
            '-i', str(merged_video), '-i', str(mix_wav),
            '-map', '0:v:0', '-map', '1:a:0',
            '-c:v', 'copy', '-af', filt, '-ar', '48000', '-c:a', 'aac', '-b:a', '256k',
            '-movflags', '+faststart', '-shortest', str(final_mp4),
        ],
        check=True,
    )

    lufs, _ = measure_loudness(final_mp4)
    tp = subprocess.run(
        ['ffmpeg', '-hide_banner', '-nostats', '-i', str(final_mp4), '-af', f'loudnorm=I={I}:TP={TP}:print_format=json', '-f', 'null', '-'],
        capture_output=True, text=True, encoding='utf-8', errors='ignore',
    ).stderr
    true_peak = float(json.loads(tp[tp.rfind('{'):tp.rfind('}') + 1])['input_tp'])
    final_info = ffprobe_video(final_mp4)
    dur = float(final_info['format']['duration'])
    final_frames = int(final_info['streams'][0]['nb_read_frames'])

    report = {
        'episode': ep['id'],
        'slug': slug,
        'file': str(final_mp4),
        'bytes': final_mp4.stat().st_size,
        'frames': final_frames,
        'seconds': round(dur, 2),
        'lufs': lufs,
        'true_peak_dbtp': true_peak,
        'segments': len(tl['segments']),
        'cuts_per_min': round((len(tl['segments']) - 1) / (tl['total'] / tl['fps']) * 60, 1),
    }
    (od / 'report.json').write_text(json.dumps(report, indent=2), encoding='utf-8')
    print(json.dumps(report, indent=2))
    if abs(lufs + 14) > 0.5 or true_peak > -1.0:
        raise RuntimeError(f'Loudness out of spec: {lufs} LUFS, {true_peak} dBTP')


if __name__ == '__main__':
    main()
