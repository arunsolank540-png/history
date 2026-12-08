import React from 'react';
import {
  Hero, Look, Pose, basePose, poseAt, faceAt, kf, clamp, lerp, easeOut, backOut, camT, LOOKS, LEG_LEN,
  Kitchen, KitchenIsland, KITCHEN, islandTop, stand,
  Lounge, LOUNGE,
  Bedroom,
  Study, Desk,
  Apartments, winBox,
  Stairwell, Banister, hipGround,
  Rooftop,
  Schematic, SCH, DrawOn, Arrow, SchLabel, CountUp,
  Cookie, Plate, Mug, Paper, PaperStack, BookTower, AlarmClock, Cat, WallCalendar,
  Foreground, Glow, FocusRings, Sparkle, FloatLabel, Tag, TitleCard, Dial, Gauge, FONT, ShotProps,
} from '../../engine';

const PIP = LOOKS.pipHood;
const MOM = LOOKS.mom;
const MO = LOOKS.mo;
const SIS = LOOKS.sis;
const SUIT = LOOKS.suit;
const CYAN = '#7FD4FF';
const AMBER = '#FFB54A';
const RED = '#FF5A4A';
const GREEN = '#5BE08A';

const PipBack: React.FC<{ x: number; y: number; s: number; rimColor?: string }> = ({ x, y, s, rimColor = '#FFB15A' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -300 420 Q -290 190 -110 130 Q 0 96 110 130 Q 290 190 300 420 Z" fill="#17151F" />
    <path d="M -128 150 Q -160 -116 0 -132 Q 160 -116 128 150 Q 0 176 -128 150 Z" fill="#1F1C29" />
    <path d="M 0 -130 Q -12 20 0 158" stroke="#100E16" strokeWidth={6} fill="none" />
    <path d="M -128 150 Q -160 -116 0 -132 Q 40 -128 76 -108" stroke={rimColor} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.85} />
    <path d="M -300 420 Q -290 190 -128 142" stroke={rimColor} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);

const WatchInsert: React.FC<{ x: number; y: number; readout: string; accent: string; ringP: number; crack?: number; label?: string; s?: number }> = ({
  x, y, readout, accent, ringP, crack = 0, label, s = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-96} y={-360} width={192} height={720} rx={26} fill="#171522" stroke="#0C0A12" strokeWidth={8} />
    <rect x={-72} y={-340} width={144} height={680} rx={18} fill="#211E30" />
    <circle cx={0} cy={0} r={168} fill="#100E1B" stroke="#3A3550" strokeWidth={12} />
    <circle cx={0} cy={0} r={144} fill="#080612" />
    <circle cx={0} cy={0} r={126} fill="none" stroke="#FFFFFF" strokeOpacity={0.14} strokeWidth={10} />
    <circle
      cx={0}
      cy={0}
      r={126}
      fill="none"
      stroke={accent}
      strokeWidth={12}
      strokeLinecap="round"
      strokeDasharray={2 * Math.PI * 126}
      strokeDashoffset={2 * Math.PI * 126 * (1 - clamp(ringP))}
      transform="rotate(-90)"
    />
    <text y={18} textAnchor="middle" fontFamily={FONT.ui} fontSize={54} fill={accent}>
      {readout}
    </text>
    {label ? (
      <text y={68} textAnchor="middle" fontFamily={FONT.ui} fontSize={22} fill="#F6EFE3" letterSpacing={3} opacity={0.82}>
        {label}
      </text>
    ) : null}
    {crack > 0 ? (
      <path
        d="M -68 -108 L -18 -46 L -48 12 L 24 62 L -12 126 M 24 -94 L -8 -24 L 64 28"
        stroke="#FF5A4A"
        strokeWidth={6}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={clamp(crack)}
      />
    ) : null}
  </g>
);

// ---------- S1: close-up, stairwell: Pip hits glowing UNPAUSE toward Sis ----------
export const S1: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 840, y: 850, scale: 1.75, yaw: 0.65, look: 0.85, tilt: 16, armL: { a: 24, b: -10 }, armR: { a: 94, b: -6 }, handR: 'point' } },
    { f: 14, p: { x: 880, tilt: 22, armR: { a: 108, b: -2 } }, ease: easeOut },
  ]);
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.1]]))}>
      <g filter="url(#blur6)">
        <g transform={camT(1060, 560, 1.38)}>
          <Stairwell t={120} id="pe2Stw1" />
        </g>
      </g>
      <Glow x={1130} y={560} r={420} o={0.55} />
      <Hero look={PIP} pose={{ ...pose, expr: 'shock', glint: 1, glintColor: AMBER }} rimId="rimR" shadow={0} />
      <FocusRings x={1150} y={560} t={t - 2} color={AMBER} />
      <Sparkle x={1150} y={560} t={t - 2} s={1.9} />
    </g>
  );
};

// ---------- S2: medium close-up, stairwell: time snaps back, Sis drops mid-fall ----------
export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const dropY = kf(t, [[0, 740], [len, 900]], easeOut);
  const sisPose: Pose = {
    ...basePose,
    x: 960,
    y: dropY,
    scale: 1.75,
    yaw: 0.45,
    tilt: 28,
    spin: -18 + t * 0.25,
    armL: { a: 142, b: 14 },
    armR: { a: 80, b: -20 },
    legL: { a: 42, b: -28 },
    legR: { a: -20, b: -42 },
    expr: 'shock',
    look: 0.7,
  };
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
      <g filter="url(#blur6)">
        <g transform={camT(1060, 620, 1.45)}>
          <Stairwell t={t + 140} id="pe2Stw2" />
        </g>
      </g>
      <Hero look={SIS} pose={sisPose} rimId="rimR" shadow={0} />
    </g>
  );
};

// ---------- S3: low angle, stairwell: Pip dives down steps arms out to catch ----------
export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const pipX = kf(t, [[0, 1020], [len, 1280]], easeOut);
  const pipY = kf(t, [[0, 690], [len, 800]], easeOut);
  const pipPose: Pose = {
    ...basePose,
    x: pipX,
    y: pipY,
    scale: 0.92,
    yaw: 0.75,
    look: 0.9,
    tilt: 26,
    armL: { a: 96, b: -12 },
    armR: { a: 108, b: -8 },
    legL: { a: 36, b: -24 },
    legR: { a: -28, b: -16 },
    expr: 'shock',
  };
  const sisPose: Pose = {
    ...basePose,
    x: 1460,
    y: kf(t, [[0, 740], [len, 820]]),
    scale: 0.68,
    yaw: 0.4,
    tilt: 30,
    spin: -14,
    armL: { a: 132, b: 18 },
    armR: { a: 64, b: -18 },
    expr: 'shock',
  };
  return (
    <g transform={camT(1220, 660, kf(t, [[0, 1.15], [len, 1.25]]))}>
      <Stairwell t={t + 160} id="pe2Stw3" />
      <Hero look={PIP} pose={pipPose} rimId="rimR" shadow={0.6} />
      <Hero look={SIS} pose={sisPose} rimId="rimR" shadow={0} />
      <Banister />
    </g>
  );
};

// ---------- S4: medium, stairwell bottom landing: Pip catches Sis inches above floor ----------
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const sq = kf(t, [[0, -0.06], [10, 0.14], [22, 0]], easeOut);
  const pipPose: Pose = {
    ...basePose,
    x: 1350,
    y: 910 - LEG_LEN * 0.9,
    scale: 0.9,
    yaw: 0.75,
    look: 0.75,
    tilt: 12,
    squash: sq,
    armL: { a: 84, b: 18 },
    armR: { a: 92, b: 14 },
    legL: { a: 26, b: -28 },
    legR: { a: -18, b: -20 },
    ...faceAt(t, [[0, 'shock'], [14, 'happy']]),
  };
  const sisPose: Pose = {
    ...basePose,
    x: 1495,
    y: 910 - LEG_LEN * 0.65 - 22,
    scale: 0.65,
    yaw: -0.65,
    look: -0.7,
    tilt: -8,
    armL: { a: 44, b: 16 },
    armR: { a: 36, b: 12 },
    ...faceAt(t, [[0, 'shock'], [16, 'worried']]),
  };
  return (
    <g transform={camT(1420, 740, kf(t, [[0, 1.45], [len, 1.56]]))}>
      <Stairwell t={t + 190} id="pe2Stw4" />
      <Hero look={PIP} pose={pipPose} rimId="rimR" shadow={0.6} />
      <Hero look={SIS} pose={sisPose} rimId="rimR" shadow={0} />
      <Sparkle x={1430} y={530} t={t - 10} s={1.5} />
    </g>
  );
};

// ---------- S5: wide, stairwell: crimson shockwave blast shakes lantern & sconces ----------
export const S5: React.FC<ShotProps> = ({ t, len }) => {
  const blast = easeOut(clamp(t / 12));
  return (
    <g transform={camT(960, 540, kf(t, [[0, 0.95], [len, 1.02]]))}>
      <Stairwell t={t + 220} id="pe2Stw5" />
      <Hero look={PIP} pose={{ ...basePose, x: 1350, y: 910 - LEG_LEN * 0.9, scale: 0.9, yaw: -0.4, tilt: -6, armL: { a: 62, b: 22 }, expr: 'shock' }} rimId="rimRed" shadow={0.6} />
      <Hero look={SIS} pose={{ ...basePose, x: 1470, y: 910 - LEG_LEN * 0.65, scale: 0.65, yaw: -0.5, tilt: 8, expr: 'shock' }} rimId="rimRed" shadow={0.5} />
      <Banister />
      <rect x={-400} y={-400} width={2720} height={1880} fill="#FF3A3A" opacity={0.18 * (1 - blast * 0.6)} />
      <circle cx={960} cy={540} r={120 + blast * 980} fill="none" stroke="#FFE2B0" strokeWidth={14 * (1 - blast * 0.7)} opacity={0.9 * (1 - blast * 0.75)} />
      <circle cx={960} cy={540} r={60 + blast * 720} fill="none" stroke="#FF5A4A" strokeWidth={10 * (1 - blast * 0.6)} opacity={0.8 * (1 - blast * 0.75)} />
    </g>
  );
};

// ---------- S6: medium, lounge: shockwave rattles furniture, Mug tilts & falls ----------
const LNG_TABLE = LOUNGE.P(0.55, 0.86, 0.56);
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const jolt = Math.sin(t * 2.2) * (1 - clamp(t / 24)) * 12;
  return (
    <g transform={camT(960, 560, kf(t, [[0, 1.2], [len, 1.28]]))}>
      <Lounge t={t + 260} id="pe2Lng6" veil={0.52} tv={0.35} />
      <Mug x={LNG_TABLE.x + jolt} y={LNG_TABLE.y + clamp(t / 18) * 32} rot={-14 - clamp(t / 14) * 58} steam={0} f={t} />
      <circle cx={960} cy={540} r={80 + clamp(t / 16) * 840} fill="none" stroke="#FF8A3D" strokeWidth={8} opacity={0.6 * (1 - clamp(t / 16))} />
    </g>
  );
};

// ---------- S7: close-up, lounge: Cat hair-raised alert & sparks popping ----------
export const S7: React.FC<ShotProps> = ({ t, len }) => {
  const c = LOUNGE.P(0.87, 0.68, 0.44);
  return (
    <g transform={camT(c.x - 40, c.y - 40, kf(t, [[0, 2.25], [len, 2.38]]))}>
      <Lounge t={t + 290} id="pe2Lng7" veil={0.62} tv={0.12} />
      <Cat x={c.x} y={c.y - 10} mood="alert" f={t * 2} />
      <Glow x={c.x - 30} y={c.y - 60} r={220} kind="red" o={0.45} />
    </g>
  );
};

// ---------- S8: medium, stairwell upper landing: Suit brushes shoulder completely unmoved ----------
export const S8: React.FC<ShotProps> = ({ t, len }) => {
  const dustOp = 1 - clamp(t / 45);
  const pose = poseAt(t, [
    { f: 0, p: { x: 260, y: 420 - LEG_LEN * 0.78, scale: 0.78, yaw: 0.5, look: 0.6, armL: { a: 12, b: -8 }, armR: { a: 52, b: -44 } } },
    { f: 22, p: { armR: { a: 28, b: -16 }, headTilt: 2 }, ease: easeOut },
  ]);
  return (
    <g transform={camT(360, 390, kf(t, [[0, 1.45], [len, 1.54]]))}>
      <Stairwell t={t + 320} id="pe2Stw8" />
      <Hero look={SUIT} pose={{ ...pose, expr: 'smug', glint: 1, glintColor: AMBER }} rimId="rimRed" shadow={0.6} />
      <Banister />
      <Glow x={260} y={320} r={320} kind="red" o={0.3 * dustOp} />
    </g>
  );
};

// ---------- S9: title, wide, rooftop: WHAT IF YOU UNPAUSED EVERYONE AT ONCE? ----------
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <g transform={camT(960, kf(t, [[0, 520], [len, 550]]), kf(t, [[0, 1.0], [len, 1.07]]))}>
      <Rooftop t={t + 120} sunX={960} sunY={650} red={0.35} cityLit={1.4} />
      <Hero look={PIP} pose={{ ...basePose, x: 960, y: 820 - LEG_LEN * 0.62, scale: 0.62, yaw: 0.25, look: 0.3, expr: 'shock', glint: 1, glintColor: AMBER }} shadow={0.6} rimId="rimRed" />
    </g>
    <TitleCard t={t} lines={['WHAT IF YOU UNPAUSED', 'EVERYONE AT ONCE?']} accent="UNPAUSED" accentT={24} y={165} size={96} />
  </g>
);

// ---------- S10: macro insert: Pip's cracked 00:00 watch dial smoking red ----------
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.1]]))}>
    <g filter="url(#blur16)">
      <Stairwell t={360} id="pe2Stw10" />
    </g>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#08040E" opacity={0.62} />
    <Glow x={960} y={540} r={540} kind="red" o={0.55} />
    <WatchInsert x={960} y={540} readout="00:00" accent={RED} ringP={0.94} crack={clamp(t / 12)} label="CRACKED" s={1.32} />
  </g>
);

// ---------- S11: schematic: frozen grid air molecules around walking Pip outline ----------
const GRID_MOLECULES = [
  [320, 440], [500, 620], [380, 800], [640, 480], [660, 740],
  [1240, 520], [1440, 440], [1580, 640], [1340, 790], [1560, 830],
];
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}>
    <Schematic t={0} id="pe2Sch11" />
    <SchLabel x={960} y={175} t={t - 2} text="FROZEN AIR = SOLID LATTICE" size={40} color={CYAN} />
    {GRID_MOLECULES.map(([mx, my], i) => (
      <g key={i}>
        <circle cx={mx} cy={my} r={22} fill={CYAN} opacity={0.85} />
        <circle cx={mx - 8} cy={my - 8} r={8} fill="#FFFFFF" opacity={0.5} />
      </g>
    ))}
    <Hero look={PIP} pose={{ ...basePose, x: kf(t, [[0, 820], [len, 1040]]), y: 740, scale: 1.0, yaw: 0.75, expr: 'neutral' }} rimId="rimBlueL" shadow={0} />
    <SchLabel x={960} y={920} t={t - 18} text="AIR SPEED: 0 M/S" size={38} color={SCH.live} />
  </g>
);

// ---------- S12: schematic: vacuum pockets left behind footsteps ----------
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}>
    <Schematic t={0} id="pe2Sch12" />
    <SchLabel x={960} y={175} t={t - 2} text="DISPLACED AIR TRAIL" size={40} color={SCH.dim} />
    {[480, 740, 1000].map((vx, i) => (
      <g key={i} opacity={clamp((t - 6 - i * 8) / 8)}>
        <ellipse cx={vx} cy={620} rx={120} ry={170} fill="#050914" stroke={RED} strokeWidth={5} strokeDasharray="14 10" />
        <text x={vx} y={630} textAnchor="middle" fontFamily={FONT.ui} fontSize={26} fill={RED}>
          0 PA
        </text>
      </g>
    ))}
    <Hero look={PIP} pose={{ ...basePose, x: 1340, y: 730, scale: 0.95, yaw: 0.8, expr: 'worried' }} rimId="rimRed" shadow={0} />
    <SchLabel x={960} y={920} t={t - 24} text="VACUUM POCKET CAVITY" size={40} color={RED} />
  </g>
);

// ---------- S13: schematic: 101,325 PA -> 10 TONS / M2 crushing inward ----------
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}>
    <Schematic t={t} id="pe2Sch13" />
    <SchLabel x={960} y={170} t={t - 2} text="ATMOSPHERIC PRESSURE (SEA LEVEL)" size={36} color={SCH.dim} />
    <CountUp x={960} y={330} t={t - 6} to={10} dur={24} size={160} suffix=" TONS / M2" />
    <SchLabel x={960} y={420} t={t - 24} text="101,325 PASCALS" size={38} color={SCH.line} />
    <ellipse cx={960} cy={690} rx={170} ry={120} fill="#060A14" stroke={RED} strokeWidth={5} />
    <text x={960} y={700} textAnchor="middle" fontFamily={FONT.ui} fontSize={32} fill={RED}>
      VACUUM
    </text>
    <Arrow x0={420} y0={690} x1={760} y1={690} t={t - 10} dur={12} color={SCH.live} bend={0} />
    <Arrow x0={1500} y0={690} x1={1160} y1={690} t={t - 10} dur={12} color={SCH.live} bend={0} />
    <Arrow x0={960} y0={480} x1={960} y1={560} t={t - 14} dur={10} color={SCH.live} bend={0} />
    <SchLabel x={960} y={950} t={t - 32} text="OPENSTAX PHYSICS  /  FLUID MECHANICS" size={26} color={SCH.dim} />
  </g>
);

// ---------- S14: schematic: UNPAUSE compression arrows locking ----------
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.02], [len, 1.1]]))}>
    <Schematic t={t * 1.4} id="pe2Sch14" />
    <SchLabel x={960} y={210} t={t - 2} text="UNPAUSE TRIGGERED" size={44} color={AMBER} />
    <circle cx={960} cy={580} r={lerp(240, 40, easeOut(clamp(t / 30)))} fill="none" stroke={RED} strokeWidth={8} />
    <Arrow x0={320} y0={400} x1={820} y1={540} t={t - 4} dur={14} color={RED} bend={0.05} />
    <Arrow x0={1600} y0={400} x1={1100} y1={540} t={t - 4} dur={14} color={RED} bend={-0.05} />
    <Arrow x0={320} y0={780} x1={820} y1={620} t={t - 8} dur={14} color={RED} bend={-0.05} />
    <Arrow x0={1600} y0={780} x1={1100} y1={620} t={t - 8} dur={14} color={RED} bend={0.05} />
    <SchLabel x={960} y={880} t={t - 14} text="AIR COLLAPSES INWARD" size={40} color={SCH.line} />
  </g>
);

// ---------- S15: schematic: 343 M/S shockwave rings ----------
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
    <Schematic t={t * 2} id="pe2Sch15" />
    <SchLabel x={960} y={180} t={t - 2} text="PRESSURE WAVE COLLISION" size={40} color={RED} />
    <CountUp x={960} y={350} t={t - 4} to={343} dur={24} size={160} suffix=" M/S" />
    {[1, 2, 3, 4].map((r) => (
      <circle
        key={r}
        cx={960}
        cy={670}
        r={50 + ((t * 14 + r * 95) % 340)}
        fill="none"
        stroke={RED}
        strokeWidth={6}
        opacity={clamp(1 - ((t * 14 + r * 95) % 340) / 340)}
      />
    ))}
    <SchLabel x={960} y={940} t={t - 18} text="MINI SONIC BOOM" size={44} color={AMBER} />
  </g>
);

// ---------- S16: medium, kitchen: glasses rattle & crack, Mom covers ears ----------
const KIT_MOM = stand(KITCHEN, 0.56, 0.4);
const KIT_MUG = islandTop(0.38, 0.52);
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const j = Math.sin(t * 2.6) * (1 - clamp(t / 30)) * 9;
  const momPose: Pose = {
    ...basePose,
    x: KIT_MOM.x,
    y: KIT_MOM.y,
    scale: KIT_MOM.scale,
    yaw: -0.25,
    look: -0.3,
    armL: { a: 136, b: 64 },
    armR: { a: 136, b: 64 },
    expr: 'shock',
  };
  return (
    <g transform={camT(960, 580, kf(t, [[0, 1.65], [len, 1.74]]))}>
      <Kitchen t={t + 40} id="pe2Kit16" veil={0.46} red={0.25} />
      <Hero look={MOM} pose={momPose} rimId="rimRed" shadow={0} />
      <KitchenIsland />
      <Plate x={KIT_MUG.x + 120} y={KIT_MUG.y} s={0.72} />
      <Mug x={KIT_MUG.x + j} y={KIT_MUG.y} rot={clamp((t - 8) / 14) * 74} steam={0} f={t} />
      <Tag x={1210} y={400} t={t - 8} text="SONIC BOOM" w={380} mark="x" markT={6} />
    </g>
  );
};

// ---------- S17: close-up, kitchen: rattled Mom reaction YE SACH HAI ----------
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 520, kf(t, [[0, 1.0], [len, 1.08]]))}>
    <g filter="url(#blur16)">
      <Kitchen t={80} id="pe2Kit17" veil={0.55} red={0.35} />
    </g>
    <Hero look={MOM} pose={{ ...basePose, x: 960, y: 1120, scale: 2.8, yaw: -0.15, armL: { a: 120, b: 58 }, armR: { a: 120, b: 58 }, expr: 'shock' }} rimId="rimRed" shadow={0} />
  </g>
);

// ---------- S18: wide, stairwell: dust settles, Pip kneels shielding Sis ----------
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 0.96], [len, 1.02]]))}>
    <Stairwell t={t + 400} id="pe2Stw18" />
    <Hero look={PIP} pose={{ ...basePose, x: 1280, y: 910 - LEG_LEN * 0.9, scale: 0.9, yaw: -0.55, look: -0.8, armL: { a: 36, b: -16 }, expr: 'worried' }} rimId="rimR" shadow={0.6} />
    <Hero look={SIS} pose={{ ...basePose, x: 1410, y: 910 - LEG_LEN * 0.65, scale: 0.65, yaw: -0.55, look: -0.7, armL: { a: 28, b: -14 }, expr: 'worried' }} rimId="rimR" shadow={0.5} />
    <Banister />
  </g>
);

// ---------- S19: medium, stairwell: Suit walks calmly down the stairs ----------
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const sx = kf(t, [[0, 420], [len, 780]]);
  const ph = t * 0.42;
  const suitPose: Pose = {
    ...basePose,
    x: sx,
    y: hipGround(sx) - LEG_LEN * 0.85,
    scale: 0.85,
    facing: 1,
    yaw: 0.65,
    look: 0.8,
    legL: { a: 14 + Math.sin(ph) * 18, b: -10 },
    legR: { a: -14 - Math.sin(ph) * 18, b: -8 },
    armL: { a: 10 - Math.sin(ph) * 8, b: -8 },
    armR: { a: 10 + Math.sin(ph) * 8, b: -8 },
    expr: 'neutral',
    glint: 1,
    glintColor: AMBER,
  };
  return (
    <g transform={camT(680, 500, kf(t, [[0, 1.28], [len, 1.38]]))}>
      <Stairwell t={t + 460} id="pe2Stw19" />
      <Hero look={SUIT} pose={suitPose} rimId="rimR" shadow={0.6} />
      <Banister />
    </g>
  );
};

// ---------- S20: close-up, stairwell: Pip shouts upward shielding Sis ----------
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
    <g filter="url(#blur6)">
      <g transform={camT(1160, 660, 1.4)}>
        <Stairwell t={t + 520} id="pe2Stw20" />
      </g>
    </g>
    <Hero look={PIP} pose={{ ...basePose, x: 960, y: 1080, scale: 2.35, yaw: -0.55, look: -0.8, tilt: -6, armR: { a: 48, b: -24 }, expr: 'shock' }} rimId="rimR" shadow={0} />
  </g>
);

// ---------- S21: extreme close-up, stairwell: Pip's stunned shouting eyes ----------
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 490, kf(t, [[0, 1.0], [len, 1.12]]))}>
    <g filter="url(#blur16)">
      <Stairwell t={560} id="pe2Stw21" />
    </g>
    <Hero look={PIP} pose={{ ...basePose, x: 960, y: 1220, scale: 3.7, yaw: -0.25, look: -0.7, expr: 'shock' }} rimId="rimRed" shadow={0} />
  </g>
);

// ---------- S22: medium, stairwell: Suit pauses mid-stair and lifts forearm ----------
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const suitPose = poseAt(t, [
    { f: 0, p: { x: 820, y: hipGround(820) - LEG_LEN * 0.88, scale: 0.88, yaw: 0.55, look: 0.7, armL: { a: 12, b: -8 }, armR: { a: 14, b: -8 } } },
    { f: 20, p: { armR: { a: 94, b: -56 }, headTilt: -3 }, ease: easeOut },
  ]);
  return (
    <g transform={camT(840, 560, kf(t, [[0, 1.48], [len, 1.6]]))}>
      <Stairwell t={t + 580} id="pe2Stw22" />
      <Hero look={SUIT} pose={{ ...suitPose, expr: 'neutral', glint: 1, glintColor: AMBER }} rimId="rimR" shadow={0.6} />
      <Banister />
      <Sparkle x={900} y={485} t={t - 18} s={1.2} />
    </g>
  );
};

// ---------- S23: macro insert, wrist HUD: Suit's antique amber watch glowing ----------
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
    <g filter="url(#blur16)">
      <Stairwell t={620} id="pe2Stw23" />
    </g>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#08060E" opacity={0.6} />
    <Glow x={960} y={540} r={540} o={0.5} />
    <WatchInsert x={960} y={540} readout="00:00" accent={AMBER} ringP={0.78} label="ACTIVE" s={1.32} />
  </g>
);

// ---------- S24: close-up, stairwell: Suit's solemn face under warm amber glow ----------
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 520, kf(t, [[0, 1.0], [len, 1.08]]))}>
    <g filter="url(#blur16)">
      <Stairwell t={680} id="pe2Stw24" />
    </g>
    <Glow x={960} y={520} r={420} o={0.35} />
    <Hero look={SUIT} pose={{ ...basePose, x: 960, y: 1120, scale: 2.7, yaw: 0.25, look: 0.4, headTilt: 3, expr: 'tired', glint: 1, glintColor: AMBER }} rimId="rimR" shadow={0} />
  </g>
);

// ---------- S25: low angle, rooftop (flashback): younger Suit arms raised celebrating ----------
export const S25: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 940, y: 800, scale: 1.75, yaw: 0.16, armL: { a: 40, b: 14 }, armR: { a: 44, b: 16 } } },
    { f: 18, p: { armL: { a: 152, b: 8 }, armR: { a: 156, b: 10 }, headTilt: -3 }, ease: easeOut },
  ]);
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}>
      <Rooftop t={t + 80} sunX={1060} sunY={510} cityLit={1.3} low={250} />
      <Hero look={SUIT} pose={{ ...pose, expr: 'happy', glint: 1, glintColor: AMBER }} shadow={0} rimId="rimR" />
      <FloatLabel x={1250} y={365} t={t - 8} text="5 YRS AGO" size={64} color={AMBER} />
      <Sparkle x={620} y={360} t={t - 4} s={1.4} />
    </g>
  );
};

// ---------- S26: medium, study (flashback): Suit smug at desk with books & papers ----------
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 560, kf(t, [[0, 1.38], [len, 1.48]]))}>
    <Study t={t + 160} id="pe2Std26" veil={0.4} />
    <Hero look={SUIT} pose={{ ...basePose, x: 960, y: 712, scale: 1.0, yaw: 0.25, look: 0.4, tilt: 6, armL: { a: 44, b: 26 }, armR: { a: 44, b: 26 }, expr: 'smug' }} rimId="rimR" shadow={0} />
    <Desk x0={560} x1={1360} y={700} />
    <BookTower x={680} y={696} n={7} s={0.95} />
    <PaperStack x={1230} y={696} n={10} w={190} />
    <Mug x={1060} y={698} rot={0} f={t} />
  </g>
);

// ---------- S27: medium, bedroom (flashback): Suit staring troubled at WallCalendar days X'ing fast ----------
export const S27: React.FC<ShotProps> = ({ t, len }) => {
  const crossed = 5 + Math.floor(clamp(t / 48) * 18);
  return (
    <g transform={camT(920, 490, kf(t, [[0, 1.35], [len, 1.46]]))}>
      <Bedroom t={t + 120} id="pe2Bed27" clock="03:15" crossed={crossed} veil={0.44} />
      <WallCalendar x={922} y={404} w={92} crossed={crossed} drawing={(t % 5) / 5} />
      <Hero look={SUIT} pose={{ ...basePose, x: 760, y: 720, scale: 0.92, yaw: 0.65, look: 0.7, armR: { a: 28, b: -16 }, expr: 'worried' }} rimId="rimR" shadow={0.5} />
    </g>
  );
};

// ---------- S28: close-up, stairwell: Suit leaning closer, amber eyes warning ----------
export const S28: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 520, kf(t, [[0, 1.0], [len, 1.1]]))}>
    <g filter="url(#blur16)">
      <Stairwell t={740} id="pe2Stw28" />
    </g>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#10060C" opacity={0.38} />
    <Hero look={SUIT} pose={{ ...basePose, x: 960, y: 1120, scale: 2.85, yaw: 0.12, look: 0, expr: 'worried', glint: 1, glintColor: AMBER }} rimId="rimRed" shadow={0} />
  </g>
);

// ---------- S29: schematic: ECG heartbeat pulse drawing 72 BPM ----------
export const S29: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}>
    <Schematic t={t} id="pe2Sch29" />
    <SchLabel x={960} y={180} t={t - 2} text="RESTING HUMAN HEART RATE" size={40} color={SCH.dim} />
    <DrawOn
      d="M 220 560 L 660 560 L 720 480 L 770 660 L 840 340 L 900 710 L 960 560 L 1220 560 L 1270 490 L 1310 640 L 1370 360 L 1430 690 L 1490 560 L 1700 560"
      t={t - 6}
      dur={28}
      color={RED}
      width={8}
    />
    <SchLabel x={960} y={850} t={t - 18} text="BODY TIME NEVER PAUSES" size={42} color={SCH.line} />
  </g>
);

// ---------- S30: schematic: 72 BPM large readout ----------
export const S30: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.05], [len, 1.12]]))}>
    <Schematic t={t} id="pe2Sch30" />
    <SchLabel x={960} y={280} t={t - 2} text="AVERAGE RESTING PULSE" size={40} color={SCH.dim} />
    <CountUp x={960} y={500} t={t - 2} to={72} dur={12} size={190} suffix=" BPM" color={RED} />
    <SchLabel x={960} y={660} t={t - 10} text="72 BEATS EVERY MINUTE" size={40} color={SCH.line} />
  </g>
);

// ---------- S31: schematic: 1 HR PAUSED header ----------
export const S31: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
    <Schematic t={t} id="pe2Sch31" />
    <SchLabel x={960} y={400} t={t - 2} text="1 HOUR PAUSED" size={76} color={AMBER} />
    <SchLabel x={960} y={520} t={t - 8} text="72 BPM  ×  60 MIN" size={48} color={SCH.dim} />
  </g>
);

// ---------- S32: schematic: 4,320 BEATS / HR CountUp ----------
export const S32: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}>
    <Schematic t={t} id="pe2Sch32" />
    <SchLabel x={960} y={200} t={t - 2} text="EXTRA HEARTBEATS PER PAUSED HOUR" size={38} color={SCH.dim} />
    <CountUp x={960} y={410} t={t - 4} to={4320} dur={22} size={172} suffix=" BEATS / HR" color={SCH.live} />
    <DrawOn d="M 260 520 L 1660 520" t={t - 6} dur={14} color={SCH.dim} width={3} />
    <SchLabel x={960} y={660} t={t - 18} text="730 HRS / YR  →  3,153,600 EXTRA BEATS" size={40} color={RED} />
    <SchLabel x={960} y={940} t={t - 28} text="OPENSTAX ANATOMY & PHYSIOLOGY  /  CH. 19" size={26} color={SCH.dim} />
  </g>
);

// ---------- S33: schematic: +30 DAYS AGED / YR ----------
export const S33: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.07]]))}>
    <Schematic t={t} id="pe2Sch33" />
    <SchLabel x={960} y={190} t={t - 2} text="LIFESPAN STOLEN EVERY YEAR" size={42} color={SCH.dim} />
    <CountUp x={960} y={390} t={t - 6} to={30} dur={24} size={176} suffix=" DAYS" color={RED} />
    <SchLabel x={960} y={500} t={t - 22} text="EXTRA BIOLOGICAL AGING / YR" size={42} color={SCH.line} />
    <g transform="translate(960 680) scale(1.38) translate(-300 0)">
      <Gauge x={0} y={0} w={600} p={kf(t, [[0, 0.2], [30, 0.92]], easeOut)} label="ANNUAL AGING DEBT · +1 MONTH" danger={0.75} />
    </g>
  </g>
);

// ---------- S34: wide, lounge: carefree Mo laughing vs older Suit shadowed ----------
export const S34: React.FC<ShotProps> = ({ t, len }) => {
  const moSeat = LOUNGE.P(0.84, 0.72, 0.46);
  const pipSt = stand(LOUNGE, 0.34, 0.44);
  return (
    <g transform={camT(960, 540, kf(t, [[0, 0.96], [len, 1.04]]))}>
      <Lounge t={t + 300} id="pe2Lng34" veil={0.5} tv={0.7} />
      <Hero look={MO} pose={{ ...basePose, x: moSeat.x - 24, y: moSeat.y + 18, scale: 0.92, facing: -1, yaw: -0.75, look: -0.6, legL: { a: 76, b: -76 }, legR: { a: 84, b: -84 }, expr: 'happy' }} rimId="rimBlue" shadow={0} />
      <Hero look={SUIT} pose={{ ...basePose, x: pipSt.x, y: pipSt.y, scale: pipSt.scale, yaw: 0.55, look: 0.75, expr: 'tired', glint: 1, glintColor: AMBER }} rimId="rimR" shadow={0.6} />
    </g>
  );
};

// ---------- S35: close-up, stairwell: Pip trembling looking at his hands ----------
export const S35: React.FC<ShotProps> = ({ t, len }) => {
  const trem = Math.sin(t * 2.5) * 4;
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
      <g filter="url(#blur16)">
        <Stairwell t={820} id="pe2Stw35" />
      </g>
      <Hero
        look={PIP}
        pose={{
          ...basePose,
          x: 960 + trem,
          y: 1050,
          scale: 2.35,
          yaw: 0.15,
          headTilt: 14,
          look: 0.2,
          armL: { a: 76, b: -34 },
          armR: { a: 76, b: -34 },
          expr: 'worried',
        }}
        rimId="rimRed"
        shadow={0}
      />
    </g>
  );
};

// ---------- S36: macro insert: PAUSE STABILITY 98% crimson border ----------
export const S36: React.FC<ShotProps> = ({ t, len }) => {
  const p = kf(t, [[0, 0.88], [24, 0.98]], easeOut);
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
      <g filter="url(#blur16)">
        <Stairwell t={860} id="pe2Stw36" />
      </g>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#0A040E" opacity={0.72} />
      <Glow x={960} y={540} r={620} kind="red" o={0.6} />
      <g transform="translate(960 390) scale(1.85) translate(-1720 -140)">
        <Dial p={1 - p * 0.9} readout="00:00" />
      </g>
      <g transform="translate(960 735) scale(1.42) translate(-310 0)">
        <Gauge x={0} y={0} w={620} p={p} label="PAUSE STABILITY · 98% RED" danger={0.75} />
      </g>
    </g>
  );
};

// ---------- S37: wide, rooftop red: Pip trapped silhouette SELF-LOCKED ----------
export const S37: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
    <Rooftop t={120} sunX={960} sunY={540} red={1} blackout={1} cityLit={2.2} />
    <Hero look={PIP} pose={{ ...basePose, x: 960, y: 820 - LEG_LEN * 0.65, scale: 0.65, yaw: 0, expr: 'shock', glint: 1, glintColor: RED }} rimId="rimRed" shadow={0.6} />
    <FocusRings x={960} y={640} t={t % 20} color={RED} r0={70} />
    <Tag x={960} y={320} t={t - 6} text="SELF-LOCKED" w={440} mark="x" markT={8} />
  </g>
);

// ---------- S38: two-shot, stairwell: Suit extends open helping hand to Pip ----------
export const S38: React.FC<ShotProps> = ({ t, len }) => {
  const suitPose: Pose = { ...basePose, x: 780, y: hipGround(780) - LEG_LEN * 0.85, scale: 0.85, yaw: 0.65, look: 0.8, armR: { a: 68, b: -10 }, expr: 'worried', glint: 1, glintColor: AMBER };
  const pipPose: Pose = { ...basePose, x: 1120, y: hipGround(1120) - LEG_LEN * 0.85, scale: 0.85, yaw: -0.65, look: -0.8, expr: 'shock' };
  return (
    <g transform={camT(950, 580, kf(t, [[0, 1.38], [len, 1.48]]))}>
      <Stairwell t={t + 900} id="pe2Stw38" />
      <Hero look={SUIT} pose={suitPose} rimId="rimR" shadow={0.6} />
      <Hero look={PIP} pose={pipPose} rimId="rimR" shadow={0.6} />
      <Banister />
    </g>
  );
};

// ---------- S39: macro insert: Pip's watch glitching wildly cyan <-> red 99% ----------
export const S39: React.FC<ShotProps> = ({ t, len }) => {
  const alt = Math.floor(t / 3) % 2 === 0;
  const col = alt ? RED : CYAN;
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.1]]))}>
      <g filter="url(#blur16)">
        <Stairwell t={940} id="pe2Stw39" />
      </g>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#080410" opacity={0.72} />
      <Glow x={960 + Math.sin(t * 7) * 14} y={540} r={580} kind={alt ? 'red' : 'cool'} o={0.65} />
      <WatchInsert x={960 + Math.sin(t * 9) * 10} y={540} readout="99%" accent={col} ringP={0.99} crack={1} label="OVERLOAD" s={1.34} />
    </g>
  );
};

// ---------- S40: medium, stairwell: room flickering around confused Sis ----------
export const S40: React.FC<ShotProps> = ({ t, len }) => {
  const freeze = Math.floor(t / 5) % 2 === 0;
  return (
    <g transform={camT(1240, 680, kf(t, [[0, 1.48], [len, 1.56]]))}>
      <Stairwell t={freeze ? 960 : t + 960} id="pe2Stw40" />
      <Hero look={SIS} pose={{ ...basePose, x: 1380, y: 910 - LEG_LEN * 0.65, scale: 0.65, yaw: -0.5, look: -0.7, expr: 'shock', glint: freeze ? 1 : 0, glintColor: CYAN }} rimId={freeze ? 'rimBlueL' : 'rimR'} shadow={0.5} />
      <Banister />
      {freeze ? <rect x={-400} y={-400} width={2720} height={1880} fill={CYAN} opacity={0.1} /> : null}
    </g>
  );
};

// ---------- S41: wide, stairwell: room half-frozen vs half-warm flickering ----------
export const S41: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 0.96], [len, 1.04]]))}>
    <Stairwell t={t + 980} id="pe2Stw41" />
    <Hero look={PIP} pose={{ ...basePose, x: 1080, y: hipGround(1080) - LEG_LEN * 0.85, scale: 0.85, yaw: -0.35, tilt: 8, expr: 'shock' }} rimId="rimBlueL" shadow={0.6} />
    <Hero look={SIS} pose={{ ...basePose, x: 1420, y: 910 - LEG_LEN * 0.65, scale: 0.65, yaw: -0.6, expr: 'worried' }} rimId="rimR" shadow={0.5} />
    <Banister />
    <rect x={-400} y={-400} width={1360} height={1880} fill="#7FD4FF" opacity={0.14} />
    <line x1={960} y1={-100} x2={960} y2={1180} stroke={CYAN} strokeWidth={6} strokeDasharray="16 12" opacity={0.8} />
  </g>
);

// ---------- S42: close-up, stairwell: Pip drops to one knee trapped in red pause aura ----------
export const S42: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 560, kf(t, [[0, 1.0], [len, 1.1]]))}>
    <g filter="url(#blur16)">
      <Stairwell t={1010} id="pe2Stw42" />
    </g>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#140308" opacity={0.44} />
    <Glow x={960} y={620} r={520} kind="red" o={0.5} />
    <Hero look={PIP} pose={{ ...basePose, x: 960, y: kf(t, [[0, 960], [len, 1040]]), scale: 2.3, yaw: 0.1, headTilt: 10, armL: { a: 45, b: -20 }, armR: { a: 45, b: -20 }, expr: 'shock', glint: 1, glintColor: RED }} rimId="rimRed" shadow={0} />
  </g>
);

// ---------- S43: medium, stairwell: Suit lunges forward gripping watch ----------
export const S43: React.FC<ShotProps> = ({ t, len }) => {
  const sx = kf(t, [[0, 740], [len, 940]], easeOut);
  return (
    <g transform={camT(960, 560, kf(t, [[0, 1.38], [len, 1.5]]))}>
      <Stairwell t={t + 1060} id="pe2Stw43" />
      <Hero look={SUIT} pose={{ ...basePose, x: sx, y: hipGround(sx) - LEG_LEN * 0.85, scale: 0.85, yaw: 0.75, tilt: 22, armR: { a: 104, b: -8 }, expr: 'shock', glint: 1, glintColor: AMBER }} rimId="rimR" shadow={0.6} />
      <Hero look={PIP} pose={{ ...basePose, x: 1120, y: hipGround(1120) - LEG_LEN * 0.85, scale: 0.85, yaw: -0.65, tilt: 12, armL: { a: 84, b: -10 }, expr: 'shock' }} rimId="rimRed" shadow={0.6} />
      <Banister />
      <Sparkle x={1020} y={650} t={t - 18} s={1.9} />
    </g>
  );
};

// ---------- S44: close-up: Amber watch collides directly into Pip's crimson dial ----------
export const S44: React.FC<ShotProps> = ({ t, len }) => {
  const gap = lerp(240, 152, easeOut(clamp(t / 16)));
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.05], [len, 1.15]]))}>
      <g filter="url(#blur16)">
        <Stairwell t={1100} id="pe2Stw44" />
      </g>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#090412" opacity={0.68} />
      <Glow x={960} y={540} r={620} o={0.7} />
      <g transform={`translate(${960 - gap} 540) rotate(-10) translate(${-(960 - gap)} -540)`}>
        <WatchInsert x={960 - gap} y={540} readout="AMBER" accent={AMBER} ringP={0.85} s={0.92} />
      </g>
      <g transform={`translate(${960 + gap} 540) rotate(10) translate(${-(960 + gap)} -540)`}>
        <WatchInsert x={960 + gap} y={540} readout="99%" accent={RED} ringP={0.99} crack={1} s={0.92} />
      </g>
      <FocusRings x={960} y={540} t={t - 8} color="#FFE27A" r0={40} />
      <Sparkle x={960} y={540} t={t - 10} s={2.2} />
    </g>
  );
};

// ---------- S45: macro abstract: glowing watch shards flying outward in golden-white burst ----------
const SHARDS = [
  [-220, -160, -28, CYAN], [240, -140, 34, AMBER], [-280, 120, -45, RED], [260, 150, 26, CYAN],
  [-120, -240, 18, AMBER], [140, 230, -22, RED], [340, -40, 48, CYAN], [-340, -30, -32, AMBER],
] as const;
export const S45: React.FC<ShotProps> = ({ t, len }) => {
  const exp = easeOut(clamp(t / 56));
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.1]]))}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#0B0816" />
      <Glow x={960} y={540} r={760 * (1 - exp * 0.3)} o={0.85 - exp * 0.45} />
      <FocusRings x={960} y={540} t={t % 24} color="#FFF3DC" r0={50} />
      {SHARDS.map(([dx, dy, rot, col], i) => (
        <polygon
          key={i}
          points="-24,-10 26,-16 14,22 -18,16"
          fill={col}
          opacity={clamp(1.1 - exp * 0.55)}
          transform={`translate(${960 + dx * (0.35 + exp * 1.4)} ${540 + dy * (0.35 + exp * 1.4)}) rotate(${rot + t * 2.5}) scale(${1.35 - exp * 0.4})`}
        />
      ))}
    </g>
  );
};

// ---------- S46: macro insert, HUD: settled readout switches cleanly to TIME: NORMAL ----------
export const S46: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}>
    <g filter="url(#blur16)">
      <Stairwell t={t + 1200} id="pe2Stw46" />
    </g>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#080A14" opacity={0.62} />
    <Tag x={960} y={540} t={t - 4} text="TIME: NORMAL" w={540} mark="check" markT={10} />
    <Sparkle x={1270} y={470} t={t - 14} s={1.6} />
  </g>
);

// ---------- S47: wide, kitchen: warm golden morning, Mom + Sis + Pip + sleeping Cat ----------
const S47_PIP = stand(KITCHEN, 0.34, 0.4);
const S47_SIS = stand(KITCHEN, 0.50, 0.4);
const S47_MOM = stand(KITCHEN, 0.66, 0.4);
const S47_PLT = islandTop(0.49, 0.5);
export const S47: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 550, kf(t, [[0, 1.15], [len, 1.24]]))}>
    <Kitchen t={t + 100} id="pe2Kit47" veil={0.32} />
    <Hero look={PIP} pose={{ ...basePose, x: S47_PIP.x, y: S47_PIP.y, scale: S47_PIP.scale, yaw: 0.45, look: 0.6, expr: 'happy' }} rimId="rimR" shadow={0} />
    <Hero look={SIS} pose={{ ...basePose, x: S47_SIS.x, y: S47_SIS.y, scale: S47_SIS.scale * 0.72, yaw: -0.25, armL: { a: 36, b: -16 }, expr: 'happy' }} rimId="rimR" shadow={0} />
    <Hero look={MOM} pose={{ ...basePose, x: S47_MOM.x, y: S47_MOM.y, scale: S47_MOM.scale, yaw: -0.5, look: -0.6, expr: 'happy' }} rimId="rimL" shadow={0} />
    <KitchenIsland />
    <Plate x={S47_PLT.x} y={S47_PLT.y} s={0.75} />
    <Cookie x={S47_PLT.x - 16} y={S47_PLT.y - 8} s={0.82} seed={71} />
    <Cookie x={S47_PLT.x + 18} y={S47_PLT.y - 8} s={0.82} seed={72} />
  </g>
);

// ---------- S48: close-up, kitchen: Pip eats a cookie smiling warmly ----------
export const S48: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
    <g filter="url(#blur6)">
      <g transform={camT(1040, 540, 1.38)}>
        <Kitchen t={t + 160} id="pe2Kit48" veil={0.34} />
      </g>
    </g>
    <Hero look={PIP} pose={{ ...basePose, x: 860, y: 1050, scale: 2.5, yaw: 0.35, look: 0.4, armR: { a: 46, b: -34 }, expr: 'happy' }} rimId="rimR" shadow={0} />
    <Cookie x={985} y={805} s={1.9} rot={-12} bite={t >= 8 ? 0.75 : 0} seed={73} />
    <Sparkle x={1090} y={480} t={t - 8} s={1.5} />
  </g>
);

// ---------- S49: medium, kitchen: Sis laughing with Pip by sunlit window ----------
export const S49: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(950, 570, kf(t, [[0, 1.56], [len, 1.66]]))}>
    <Kitchen t={t + 210} id="pe2Kit49" veil={0.3} />
    <Hero look={PIP} pose={{ ...basePose, x: S47_PIP.x, y: S47_PIP.y, scale: S47_PIP.scale, yaw: 0.4, look: 0.6, armR: { a: 28, b: -16 }, expr: 'happy' }} rimId="rimR" shadow={0} />
    <Hero look={SIS} pose={{ ...basePose, x: S47_SIS.x, y: S47_SIS.y, scale: S47_SIS.scale * 0.72, yaw: -0.35, look: -0.5, armL: { a: 32, b: -18 }, expr: 'happy' }} rimId="rimR" shadow={0} />
    <KitchenIsland />
    <Plate x={S47_PLT.x} y={S47_PLT.y} s={0.75} />
    <Cookie x={S47_PLT.x} y={S47_PLT.y - 8} s={0.82} seed={74} />
  </g>
);

// ---------- S50: wide, rooftop: Suit is gone, empty dusk rooftop ----------
export const S50: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}>
    <Rooftop t={t + 160} sunX={1040} sunY={620} cityLit={1.2} />
    <Foreground blur={4}>
      <PipBack x={440} y={770} s={1.2} />
    </Foreground>
  </g>
);

// ---------- S51: OTS, apartments: dark block at night, ONE cold cyan window switches on ----------
export const S51: React.FC<ShotProps> = ({ t, len }) => {
  const glowOn = clamp((t - 6) / 10);
  const wb = winBox(3, 1);
  return (
    <g>
      <g transform={camT(kf(t, [[0, 1080], [len, 1120]]), 430, kf(t, [[0, 1.02], [len, 1.09]]))}>
        <Apartments t={t + 120} id="pe2Apt51" seed={24} wall="#25263E" level={(c, r) => (c === 3 && r === 1 ? glowOn : 0)} cold={[3, 1]} others={1} />
        <Glow x={wb.x + wb.w / 2} y={wb.y + wb.h / 2} r={180} kind="cool" o={0.65 * glowOn} />
      </g>
      <g>
        <rect x={950} y={0} width={22} height={1000} fill="#1C1514" opacity={0.78} />
        <rect x={0} y={0} width={1920} height={48} fill="#181211" />
        <rect x={0} y={992} width={1920} height={88} fill="#251C1B" />
        <rect x={0} y={992} width={1920} height={7} fill="#463632" />
        <rect x={0} y={0} width={68} height={1080} fill="#181211" />
        <rect x={1852} y={0} width={68} height={1080} fill="#181211" />
      </g>
      <Foreground blur={3}>
        <PipBack x={450} y={760} s={1.24} rimColor={CYAN} />
      </Foreground>
    </g>
  );
};

// ---------- S52: extreme close-up, window: glowing cyan watch sparks alive ----------
export const S52: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.05], [len, 1.15]]))}>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#060812" />
    <Glow x={960} y={540} r={540} kind="cool" o={0.65} />
    <WatchInsert x={960} y={540} readout="00:00" accent={CYAN} ringP={clamp(t / 28)} label="READY" s={1.25} />
    <Sparkle x={1080} y={400} t={t - 10} s={1.6} />
  </g>
);

// ---------- S53: macro insert: Pip wide-eyed / choice prompt dial pulsing ----------
export const S53: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#07050E" />
    <Glow x={960} y={540} r={480} kind="cool" o={0.45} />
    <WatchInsert x={960} y={540} readout="PAUSE?" accent={AMBER} ringP={0.72 + 0.22 * Math.sin(t * 0.18)} label="YOUR MOVE" s={1.18} />
    <FocusRings x={960} y={540} t={t % 20} color={AMBER} r0={140} />
  </g>
);

// ---------- S54: title, black: clean THE END stamp ----------
export const S54: React.FC<ShotProps> = ({ t }) => (
  <g>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#000" />
    <text x={960} y={556} textAnchor="middle" fontFamily={FONT.ui} fontSize={48} fill="#F6EFE3" letterSpacing={12} opacity={clamp(t / 10)}>
      THE END
    </text>
  </g>
);
