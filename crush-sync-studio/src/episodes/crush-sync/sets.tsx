import React from 'react';
import {
  Box, C, FONT, Glow, Hero, LightVeil, Look, LOOKS, makeRoom, Pose, RoomShell, SkyView, backOut, clamp, easeOut, joints, toWorld,
} from '../../engine';

export const LEO: Look = LOOKS.pipHood;

export const CRUSH: Look = {
  skin: C.skin,
  skinShade: C.skinShade,
  hand: C.skin,
  jacket: '#F6F3EB',
  jacketShade: '#DED7C8',
  accent: '#E06A7E',
  limb: '#ECE7DC',
  line: '#161420',
  shoe: '#E06A7E',
  face: C.ink,
  hair: '#1A1522',
  extra: 'long',
};

export const AARAV: Look = {
  skin: '#D6A37C',
  skinShade: '#BA8762',
  hand: '#D6A37C',
  jacket: '#2E5B7C',
  jacketShade: '#21445E',
  accent: '#FFD166',
  limb: '#343A4A',
  line: '#131520',
  shoe: '#E97C5E',
  face: C.ink,
  hair: '#19141E',
  extra: 'spiky',
};

export const CORRIDOR = makeRoom({ x: 960, y: 470 }, { x0: 600, x1: 1320, y0: 210, y1: 710 }, 4.2);

/** Sunlit college hallway with perspective lockers, warm arch doorway, tiled floor, and noticeboard. */
export const Corridor: React.FC<{ t: number; id?: string }> = ({ t, id = 'cor' }) => {
  const { Q, P } = CORRIDOR;
  return (
    <g>
      <RoomShell r={CORRIDOR} id={id} floor="tiles" wall="#3D384D" side="#302B3D" floorC="#2D2835" ceiling="#1E1A28" lines="#211D29" />
      {/* Sunlit doorway arch at the end of the corridor */}
      <defs>
        <linearGradient id={`${id}door`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE1AC" />
          <stop offset="100%" stopColor="#F09A6A" />
        </linearGradient>
      </defs>
      <polygon points={Q([[0.36, 0.16, 0], [0.64, 0.16, 0], [0.64, 1, 0], [0.36, 1, 0]])} fill="#1E1A28" />
      <polygon points={Q([[0.38, 0.19, 0], [0.62, 0.19, 0], [0.62, 1, 0], [0.38, 1, 0]])} fill={`url(#${id}door)`} opacity={0.9} />
      {/* Lockers along the left wall */}
      {[0.12, 0.34, 0.56].map((w, i) => (
        <Box key={`lk${i}`} r={CORRIDOR} u={[0.0, 0.08]} v={[0.28, 1]} w={[w, w + 0.18]} front="#3A4F63" top="#4A647D" side="#2B3C4D" rim />
      ))}
      {/* Bulletin pinboard on right wall */}
      <polygon points={Q([[1, 0.25, 0.22], [1, 0.25, 0.52], [1, 0.62, 0.52], [1, 0.62, 0.22]])} fill="#6E4E42" stroke="#1E1824" strokeWidth={5} />
      <polygon points={Q([[1, 0.31, 0.26], [1, 0.31, 0.36], [1, 0.44, 0.36], [1, 0.44, 0.26]])} fill="#F2E7D0" />
      <polygon points={Q([[1, 0.33, 0.39], [1, 0.33, 0.48], [1, 0.5, 0.48], [1, 0.5, 0.39]])} fill="#A3D5FF" />
      <Glow x={P(0.5, 0.55, 0).x} y={P(0.5, 0.55, 0).y} r={460} kind="warm" o={0.34 + 0.04 * Math.sin(t / 12)} />
      <LightVeil id={`${id}veil`} lights={[[P(0.5, 0.55, 0).x, P(0.5, 0.55, 0).y, 540]]} o={0.28} />
    </g>
  );
};

/** Steamy tiled bathroom with frosted shower partition and falling icy water streaks. */
export const BathroomShower: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#141C2B" />
    {Array.from({ length: 16 }).map((_, r) =>
      Array.from({ length: 24 }).map((__, c) => (
        <rect
          key={`${r}-${c}`}
          x={c * 84}
          y={r * 72}
          width={80}
          height={68}
          rx={4}
          fill={(r + c) % 3 === 0 ? '#1C293D' : '#182336'}
          opacity={0.75}
        />
      )),
    )}
    {/* Mirror frame left side */}
    <rect x={160} y={140} width={520} height={740} rx={22} fill="#25354B" stroke="#0C111C" strokeWidth={14} />
    <rect x={184} y={164} width={472} height={692} rx={14} fill="#364C69" opacity={0.55} />
    <path d="M 230 220 L 390 480 M 260 200 L 460 520" stroke="#9FC8FF" strokeWidth={18} opacity={0.14} strokeLinecap="round" />
    {/* Frosted shower partition right */}
    <rect x={860} y={80} width={860} height={960} rx={24} fill="#1D2E46" stroke="#78B4DC" strokeWidth={6} opacity={0.55} />
    {/* Overhead shower nozzle */}
    <path d="M 1290 0 L 1290 120 L 1220 156 L 1360 156 L 1290 120" fill="#4C5D73" stroke="#101722" strokeWidth={6} />
    {/* Animated falling ice-water streams */}
    {Array.from({ length: 18 }).map((_, i) => {
      const x = 1140 + i * 18;
      const offset = ((t * 28 + i * 71) % 680);
      return (
        <line
          key={`drop${i}`}
          x1={x}
          y1={170 + offset}
          x2={x}
          y2={230 + offset}
          stroke="#8AD8FF"
          strokeWidth={4}
          strokeLinecap="round"
          opacity={0.55}
        />
      );
    })}
    {/* Soft drifting steam */}
    {[0, 1, 2, 3].map((i) => (
      <circle
        key={`st${i}`}
        cx={1020 + i * 170 + Math.sin(t / 14 + i) * 18}
        cy={760 - ((t * 2.5 + i * 90) % 240)}
        r={140}
        fill="#CFE8FF"
        opacity={0.08}
      />
    ))}
    <Glow x={1290} y={240} r={420} kind="cool" o={0.28} />
  </g>
);

/** Moody dusk exterior behind the old college sports building & basketball court low wall. */
export const SportsBack: React.FC<{ t: number; id?: string; showHoop?: boolean }> = ({ t, id = 'sp', showHoop = true }) => (
  <g>
    <defs>
      <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#161428" />
        <stop offset="58%" stopColor="#3B2542" />
        <stop offset="100%" stopColor="#8C4854" />
      </linearGradient>
    </defs>
    <SkyView id={`${id}skyView`} clip="M -400 -400 L 2320 -400 L 2320 760 L -400 760 Z" box={{ x: -400, y: -400, w: 2720, h: 1160 }} t={t} sun={{ x: 1480, y: 610 }} sunR={54} />
    <rect x={-400} y={-400} width={2720} height={1160} fill={`url(#${id}sky)`} opacity={0.55} />
    {/* Distant building & brick gym facade on left */}
    <rect x={-200} y={140} width={660} height={700} fill="#2A2030" stroke="#14101A" strokeWidth={6} />
    {[0, 1, 2, 3].map((r) =>
      [0, 1, 2].map((c) => (
        <rect key={`bw${r}-${c}`} x={-60 + c * 140} y={220 + r * 120} width={80} height={64} rx={4} fill="#181220" opacity={0.8} />
      )),
    )}
    {/* Chain-link court fence posts */}
    {Array.from({ length: 10 }).map((_, i) => (
      <rect key={`fp${i}`} x={460 + i * 165} y={360} width={8} height={410} fill="#1B1926" />
    ))}
    <line x1={460} y1={364} x2={2100} y2={364} stroke="#2B273A" strokeWidth={8} />
    {showHoop ? (
      <g transform="translate(1520 350)">
        <rect x={-8} y={40} width={16} height={380} fill="#262133" />
        <rect x={-96} y={-60} width={192} height={126} rx={8} fill="#D9D1C7" stroke="#1E1A28" strokeWidth={8} />
        <rect x={-36} y={-8} width={72} height={46} fill="none" stroke="#E05A4A" strokeWidth={6} />
        <ellipse cx={0} cy={46} rx={36} ry={10} fill="none" stroke="#FF6B4A" strokeWidth={7} />
      </g>
    ) : null}
    {/* Ground & low concrete bench/wall */}
    <rect x={-400} y={760} width={2720} height={760} fill="#221C2A" />
    <rect x={-200} y={660} width={2320} height={120} fill="#362E40" stroke="#15121C" strokeWidth={6} />
    <rect x={-200} y={654} width={2320} height={18} fill="#4E425A" />
    <Glow x={1480} y={560} r={540} kind="warm" o={0.28} />
  </g>
);

/** Splits canvas cleanly into left/right scenes with a glowing telepathic sync wave down the center seam. */
export const SplitFrame: React.FC<{
  t: number;
  left: React.ReactNode;
  right: React.ReactNode;
  pulseColor?: string;
}> = ({ t, left, right, pulseColor = '#FF5C8A' }) => (
  <g>
    <defs>
      <clipPath id="splitLeft">
        <rect x={0} y={0} width={956} height={1080} />
      </clipPath>
      <clipPath id="splitRight">
        <rect x={964} y={0} width={956} height={1080} />
      </clipPath>
    </defs>
    <g clipPath="url(#splitLeft)">{left}</g>
    <g clipPath="url(#splitRight)">{right}</g>
    <rect x={954} y={0} width={12} height={1080} fill="#090710" />
    <line x1={960} y1={0} x2={960} y2={1080} stroke={pulseColor} strokeWidth={4 + Math.sin(t / 3) * 2} opacity={0.85} />
  </g>
);

/** Compact crimson/cyan pulsing Heartbeat telemetry pill shown during neural sync spikes. */
export const HeartbeatHud: React.FC<{ t: number; bpm: number; x?: number; y?: number; color?: string; label?: string }> = ({
  t, bpm, x = 1660, y = 128, color = '#FF5478', label = 'SYNC BPM',
}) => {
  const beat = 1 + 0.14 * Math.pow(Math.max(0, Math.sin((t * bpm) / 240)), 6);
  const wShift = (t * 7) % 120;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-180} y={-52} width={360} height={104} rx={24} fill="#090714" opacity={0.84} />
      <rect x={-180} y={-52} width={360} height={104} rx={24} fill="none" stroke={color} strokeWidth={3} opacity={0.85} />
      {/* Heart icon pulsing */}
      <g transform={`translate(-128 0) scale(${beat})`}>
        <path
          d="M 0 18 C -22 2 -24 -16 -10 -20 C -2 -22 0 -12 0 -12 C 0 -12 2 -22 10 -20 C 24 -16 22 2 0 18 Z"
          fill={color}
        />
      </g>
      <text x={-72} y={-12} fontFamily={FONT.ui} fontSize={20} fill="#CFE0F5" letterSpacing={2.5} opacity={0.85}>
        {label}
      </text>
      <text x={-72} y={32} fontFamily={FONT.ui} fontSize={44} fontWeight={700} fill={color}>
        {Math.round(bpm)}
      </text>
      {/* Mini ECG wave */}
      <path
        d={`M 36 8 L 58 8 L 66 -12 L 76 24 L 86 -20 L 96 14 L 106 8 L 146 8`}
        fill="none"
        stroke={color}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.7 + 0.3 * Math.sin(wShift / 10)}
      />
    </g>
  );
};

export type ChatMsg = { from: 'crush' | 'you'; text: string; at: number; time: string };

/** Sleek dark-mode chat screen displaying timed messages with realistic pop-in animation. */
export const PhoneChatOverlay: React.FC<{
  t: number;
  messages: ChatMsg[];
  title?: string;
  subtitle?: string;
}> = ({ t, messages, title = 'Crush', subtitle = 'online' }) => {
  const visible = messages.filter((m) => t >= m.at);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#060812" opacity={0.9} />
      <Glow x={960} y={540} r={620} kind="cool" o={0.35} />
      {/* Smartphone chassis centered cleanly */}
      <g transform="translate(960 540)">
        <rect x={-350} y={-490} width={700} height={980} rx={54} fill="#141726" stroke="#2D334D" strokeWidth={10} />
        <rect x={-322} y={-462} width={644} height={924} rx={38} fill="#0D111C" />
        {/* Top chat bar */}
        <rect x={-322} y={-462} width={644} height={120} rx={26} fill="#171E30" />
        <circle cx={-246} cy={-402} r={32} fill="#F6EFE3" stroke="#E06A7E" strokeWidth={4} />
        <text x={-194} y={-408} fontFamily={FONT.title} fontSize={34} fontWeight={700} fill="#FFFFFF">
          {title}
        </text>
        <text x={-194} y={-376} fontFamily={FONT.ui} fontSize={20} fill="#6CE1A8">
          {subtitle}
        </text>
        {/* Message bubbles stacked cleanly downward */}
        {visible.map((m, idx) => {
          const isYou = m.from === 'you';
          const dt = clamp((t - m.at) / 6);
          const sc = backOut(dt);
          const wrapLen = 30;
          const words = m.text.split(' ');
          const lines: string[] = [];
          let cur = '';
          for (const w of words) {
            if ((cur + ' ' + w).trim().length > wrapLen && cur) {
              lines.push(cur);
              cur = w;
            } else {
              cur = (cur + ' ' + w).trim();
            }
          }
          if (cur) lines.push(cur);
          const boxH = 38 + lines.length * 40;
          // compute cumulative y position above current message
          let yTop = -305;
          for (let j = 0; j < idx; j++) {
            const pWords = visible[j].text.split(' ');
            let pLines = 1;
            let pCur = '';
            for (const w of pWords) {
              if ((pCur + ' ' + w).trim().length > wrapLen && pCur) {
                pLines++;
                pCur = w;
              } else pCur = (pCur + ' ' + w).trim();
            }
            yTop += 38 + pLines * 40 + 22;
          }
          const boxW = Math.min(540, Math.max(200, Math.max(...lines.map((l) => l.length)) * 18 + 90));
          const xBox = isYou ? 290 - boxW : -290;
          return (
            <g key={idx} transform={`translate(${isYou ? 290 : -290} ${yTop}) scale(${sc}) translate(${isYou ? -290 : 290} ${-yTop})`} opacity={easeOut(dt)}>
              <rect
                x={xBox}
                y={yTop}
                width={boxW}
                height={boxH}
                rx={22}
                fill={isYou ? '#254C6E' : '#24293D'}
                stroke={isYou ? '#58A6FF' : '#E06A7E'}
                strokeWidth={2}
              />
              {lines.map((ln, li) => (
                <text key={li} x={xBox + 24} y={yTop + 42 + li * 40} fontFamily={FONT.title} fontSize={30} fontWeight={600} fill="#F8FAFC">
                  {ln}
                </text>
              ))}
              <text x={xBox + boxW - 22} y={yTop + boxH - 12} textAnchor="end" fontFamily={FONT.ui} fontSize={16} fill="#9FB3D1">
                {m.time}{isYou ? ' ✓✓' : ''}
              </text>
            </g>
          );
        })}
      </g>
    </g>
  );
};

/** Push-up prone pose helper on open classroom aisle around xPos, floorY. */
export const PushupHero: React.FC<{ t: number; repRate?: number; floorY?: number; xPos?: number; blush?: number; sweat?: boolean }> = ({
  t, repRate = 0.22, floorY = 855, xPos = 1120, blush = 0.4, sweat = true,
}) => {
  const down = (Math.sin(t * repRate) + 1) * 0.5; // 0 = up plank, 1 = bottom pushup
  const pose: Pose = {
    x: xPos,
    y: floorY - 72 + down * 30,
    scale: 1.12,
    facing: 1,
    tilt: 74 - down * 10,
    spin: 0,
    headTilt: -48,
    armL: { a: -(72 + down * 18), b: down * -54 },
    armR: { a: 78 + down * 18, b: down * -54 },
    legL: { a: -78, b: 6 },
    legR: { a: -74, b: 8 },
    expr: down > 0.65 ? 'worried' : 'oops',
    blink: 0,
    look: 0.5,
    glasses: 0,
    yaw: 0.85,
    squash: 0,
    handL: 'open',
    handR: 'open',
    sway: 0,
  };
  const j = joints(pose);
  const head = toWorld(pose, j.head);
  return (
    <g>
      <ellipse cx={xPos + 45} cy={floorY + 14} rx={210} ry={22} fill="#000" opacity={0.35} />
      <Hero look={LEO} pose={pose} rimId="rimR" shadow={0} />
      {blush > 0 ? <circle cx={head.x + 12} cy={head.y + 18} r={24} fill="#FF5A6E" opacity={0.28 * blush} /> : null}
      {sweat ? (
        <path
          d={`M ${head.x + 34} ${head.y - 8 + (t % 18) * 3} q 8 14 0 22 q -8 -8 0 -22 Z`}
          fill="#8FD3FF"
          opacity={clamp(1 - (t % 18) / 18)}
        />
      ) : null}
    </g>
  );
};
