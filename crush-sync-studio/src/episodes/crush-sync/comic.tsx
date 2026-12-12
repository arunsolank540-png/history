import React from 'react';
import { Img, staticFile } from 'remotion';
import { FONT, backOut, clamp, easeOut } from '../../engine';

export type CamMotion = 'push' | 'pull' | 'panL' | 'panR' | 'tiltUp' | 'tiltDown' | 'shake' | 'heartbeat';

export const ROSE = '#FF5C8A';
export const CYAN = '#7FD4FF';
export const AMBER = '#FFB54A';

/**
 * Renders a 16:9 Comic-Anime illustration plate with continuous camera motion,
 * rim bloom, mood grading, impact shake, and optional animated anime speed-lines.
 */
export const ComicPlate: React.FC<{
  src: string;
  t: number;
  len: number;
  motion?: CamMotion;
  zoomFrom?: number;
  zoomTo?: number;
  focusX?: number;
  focusY?: number;
  shakeAmp?: number;
  tint?: string;
  tintOpacity?: number;
  darkDim?: number;
  speedLines?: 'none' | 'pink' | 'cyan' | 'dark';
  children?: React.ReactNode;
}> = ({
  src,
  t,
  len,
  motion = 'push',
  zoomFrom = 1.04,
  zoomTo = 1.15,
  focusX = 50,
  focusY = 50,
  shakeAmp = 0,
  tint,
  tintOpacity = 0,
  darkDim = 0,
  speedLines = 'none',
  children,
}) => {
  const p = clamp(t / Math.max(1, len));
  const eased = 0.5 - 0.5 * Math.cos(Math.PI * p);

  let scale = zoomFrom + (zoomTo - zoomFrom) * eased;
  let tx = 0;
  let ty = 0;
  let rot = 0;

  if (motion === 'pull') {
    scale = zoomTo - (zoomTo - zoomFrom) * eased;
  } else if (motion === 'panL') {
    scale = Math.max(1.12, zoomFrom);
    tx = 48 * (1 - 2 * eased);
  } else if (motion === 'panR') {
    scale = Math.max(1.12, zoomFrom);
    tx = -48 * (1 - 2 * eased);
  } else if (motion === 'tiltUp') {
    scale = Math.max(1.12, zoomFrom);
    ty = 34 * (1 - 2 * eased);
  } else if (motion === 'tiltDown') {
    scale = Math.max(1.12, zoomFrom);
    ty = -34 * (1 - 2 * eased);
  } else if (motion === 'heartbeat') {
    const pulse = Math.pow(Math.max(0, Math.sin((t / 30) * Math.PI * 2.2)), 6);
    scale = zoomFrom + 0.045 * pulse + (zoomTo - zoomFrom) * 0.4 * eased;
    rot = 0.4 * Math.sin(t / 7);
  } else if (motion === 'shake') {
    const amp = shakeAmp || 12 * (1 - clamp(t / 18));
    scale = Math.max(1.08, zoomFrom);
    tx = Math.sin(t * 2.4) * amp;
    ty = Math.cos(t * 3.1) * amp * 0.7;
  }

  if (shakeAmp > 0 && motion !== 'shake') {
    tx += Math.sin(t * 2.7) * shakeAmp;
    ty += Math.cos(t * 3.3) * shakeAmp * 0.65;
  }

  const fadeIn = Math.min(1, t / 3);
  const lineColor = speedLines === 'pink' ? '#FF5C8A' : speedLines === 'cyan' ? '#7FD4FF' : '#FFFFFF';

  return (
    <g opacity={fadeIn}>
      <foreignObject x={0} y={0} width={1920} height={1080}>
        <div style={{ width: 1920, height: 1080, overflow: 'hidden', backgroundColor: '#070914', position: 'relative' }}>
          <div
            style={{
              width: 1920,
              height: 1080,
              transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${scale.toFixed(4)}) rotate(${rot.toFixed(3)}deg)`,
              transformOrigin: `${focusX}% ${focusY}%`,
            }}
          >
            <Img
              src={staticFile(`crush-sync/scenes/${src}`)}
              style={{ width: 1920, height: 1080, objectFit: 'cover', display: 'block' }}
            />
          </div>
          {tint && tintOpacity > 0 ? (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: tint, opacity: tintOpacity, mixBlendMode: 'screen' }} />
          ) : null}
          {darkDim > 0 ? (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: '#040610', opacity: darkDim }} />
          ) : null}
        </div>
      </foreignObject>

      <defs>
        <radialGradient id="animeVig" cx="50%" cy="50%" r="72%">
          <stop offset="58%" stopColor="#040610" stopOpacity={0} />
          <stop offset="100%" stopColor="#040610" stopOpacity={0.54} />
        </radialGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#animeVig)" />
      {speedLines !== 'none' ? (
        <g opacity={0.34 + 0.14 * Math.sin(t / 2)}>
          {Array.from({ length: 28 }).map((_, i) => {
            const ang = ((i / 28) * Math.PI * 2) + (Math.floor(t / 2) % 3) * 0.04;
            const r1 = 620 + ((i * 53) % 140);
            const r2 = 1220;
            return (
              <line
                key={i}
                x1={960 + Math.cos(ang) * r1}
                y1={540 + Math.sin(ang) * r1 * 0.62}
                x2={960 + Math.cos(ang) * r2}
                y2={540 + Math.sin(ang) * r2 * 0.62}
                stroke={lineColor}
                strokeWidth={i % 3 === 0 ? 5 : 2.5}
                strokeLinecap="round"
              />
            );
          })}
        </g>
      ) : null}
      {children}
    </g>
  );
};

/** Viral diagonal comic lightning split pairing two 16:9 plates side-by-side inside ShotFrame SVG. */
export const ComicSplit: React.FC<{
  leftSrc: string;
  rightSrc: string;
  t: number;
  len: number;
  pulseColor?: string;
  leftShift?: string;
  rightShift?: string;
  children?: React.ReactNode;
}> = ({ leftSrc, rightSrc, t, len, pulseColor = ROSE, leftShift = '-18%', rightShift = '18%', children }) => {
  const p = clamp(t / Math.max(1, len));
  const z = 1.05 + 0.08 * p;
  const jitter = Math.sin(t * 2.8) * 1.5;
  return (
    <g>
      <foreignObject x={0} y={0} width={1920} height={1080}>
        <div style={{ width: 1920, height: 1080, overflow: 'hidden', backgroundColor: '#050712', position: 'relative' }}>
          <div style={{ position: 'absolute', inset: 0, clipPath: 'polygon(0 0, 53% 0, 47% 100%, 0 100%)', overflow: 'hidden' }}>
            <div style={{ width: '100%', height: '100%', transform: `translateX(${leftShift}) scale(${z})`, transformOrigin: '50% 45%' }}>
              <Img src={staticFile(`crush-sync/scenes/${leftSrc}`)} style={{ width: 1920, height: 1080, objectFit: 'cover' }} />
            </div>
          </div>
          <div style={{ position: 'absolute', inset: 0, clipPath: 'polygon(53% 0, 100% 0, 100% 100%, 47% 100%)', overflow: 'hidden' }}>
            <div style={{ width: '100%', height: '100%', transform: `translateX(${rightShift}) scale(${z})`, transformOrigin: '50% 45%' }}>
              <Img src={staticFile(`crush-sync/scenes/${rightSrc}`)} style={{ width: 1920, height: 1080, objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </foreignObject>
      <path
        d={`M ${1018 + jitter} 0 L 972 280 L 1010 300 L 948 560 L 986 582 L 902 1080`}
        fill="none"
        stroke={pulseColor}
        strokeWidth={22}
        opacity={0.35}
        strokeLinejoin="round"
      />
      <path
        d={`M ${1018 + jitter} 0 L 972 280 L 1010 300 L 948 560 L 986 582 L 902 1080`}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={8}
        strokeLinejoin="round"
      />
      {children}
    </g>
  );
};

/** Punchy comic reaction stamp ("!!", "148 BPM", "What the hell?!") animated cleanly with spring pop. */
export const ComicCallout: React.FC<{
  t: number;
  x: number;
  y: number;
  text: string;
  bg?: string;
  color?: string;
  stroke?: string;
  size?: number;
}> = ({ t, x, y, text, bg = '#0C1224', color = '#FFE047', stroke = '#FF5C8A', size = 44 }) => {
  if (t < 0) return null;
  const s = backOut(clamp(t / 8));
  const w = Math.max(180, text.length * (size * 0.56) + 64);
  const h = size + 40;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={easeOut(clamp(t / 4))}>
      <rect x={-w / 2 + 5} y={-h / 2 + 6} width={w} height={h} rx={22} fill="#050814" opacity={0.85} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill={bg} stroke={stroke} strokeWidth={4} />
      <text
        x={0}
        y={size * 0.34}
        textAnchor="middle"
        fontFamily={FONT.title}
        fontWeight={800}
        fontSize={size}
        fill={color}
        letterSpacing={1}
      >
        {text}
      </text>
    </g>
  );
};

/** Bottom subtle dark frosted subtitle bar for high-retention Hinglish key dialogue hooks. */
export const AnimeCaptionStrip: React.FC<{ text: string; t: number; accent?: string }> = ({ text, t, accent = '#FF6197' }) => {
  const o = easeOut(clamp(t / 5));
  return (
    <g opacity={o}>
      <rect x={220} y={918} width={1480} height={96} rx={20} fill="#060916" opacity={0.82} stroke={accent} strokeWidth={2.5} />
      <text
        x={960}
        y={980}
        textAnchor="middle"
        fontFamily={FONT.title}
        fontWeight={700}
        fontSize={38}
        fill="#FFFFFF"
        stroke="#03050C"
        strokeWidth={6}
        paintOrder="stroke"
      >
        {text}
      </text>
    </g>
  );
};

/** Floating anime cold frost droplets & glowing pink pulse sparks overlay. */
export const MoodParticles: React.FC<{ t: number; kind: 'frost' | 'pink' | 'sweat'; count?: number }> = ({ t, kind, count = 16 }) => {
  const col = kind === 'frost' ? CYAN : kind === 'sweat' ? '#9FE2FF' : ROSE;
  return (
    <g opacity={0.78}>
      {Array.from({ length: count }).map((_, i) => {
        const seed = (i * 197 + 31) % 1000;
        const x = ((seed * 1.92) + Math.sin(t / 18 + i) * 28) % 1920;
        const fall = kind === 'pink' ? -2.8 : 4.2;
        const y = ((seed * 1.08 + t * fall * (1 + (i % 3) * 0.35)) % 1080 + 1080) % 1080;
        const r = 4 + (i % 4) * 2.5;
        return kind === 'pink' ? (
          <circle key={i} cx={x} cy={y} r={r} fill={col} opacity={0.28 + 0.32 * Math.sin(t / 8 + i)} />
        ) : (
          <path key={i} d={`M ${x} ${y} l 3 16 l -6 0 Z`} fill={col} opacity={0.45} />
        );
      })}
    </g>
  );
};
