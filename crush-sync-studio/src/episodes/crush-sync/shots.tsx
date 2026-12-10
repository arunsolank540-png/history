import React from 'react';
import {
  Hero, Pose, basePose, poseAt, faceAt, kf, clamp, camT, joints, toWorld,
  Bedroom, BedDuvet, bedSit,
  Classroom, CLS,
  Apartments,
  Schematic, SCH, DrawOn, Arrow, SchLabel, CountUp,
  FloatLabel, Glow, FocusRings, Sparkle, Tag, TitleCard, FONT, ShotProps, stand,
} from '../../engine';
import {
  AARAV, BathroomShower, ChatMsg, CORRIDOR, CRUSH, Corridor, HeartbeatHud, LEO, PhoneChatOverlay, PushupHero, SplitFrame, SportsBack,
} from './sets';

const ROSE = '#FF5C8A';
const CYAN = '#7FD4FF';
const AMBER = '#FFB54A';

const P = (o: Partial<Pose>): Pose => ({ ...basePose, ...o });

const PUSHUP_BOARD = (
  <g>
    <text x={555} y={335} textAnchor="middle" fontFamily={FONT.hand} fontSize={58} fill="#FFE27A">
      15 PUSH-UPS
    </text>
    <path d="M 385 376 L 725 376" stroke="#FF5A4A" strokeWidth={6} strokeLinecap="round" />
  </g>
);

const BedScene: React.FC<{
  t: number;
  look: typeof LEO;
  clock: string;
  lamp?: number;
  duvetFrom?: number;
  knees?: number;
  pose: Partial<Pose>;
  cam?: string;
  blush?: number;
  bpm?: number;
  sweat?: boolean;
  sheetGrip?: boolean;
  headphones?: boolean;
  iceCube?: boolean;
  hud?: boolean;
}> = ({
  t, look, clock, lamp = 0.28, duvetFrom = 0.14, knees = 0.45, pose, cam = 'translate(0 0)',
  blush = 0, bpm, sweat = false, sheetGrip = false, headphones = false, iceCube = false, hud = true,
}) => {
  const b = bedSit(0.22);
  const fullPose = P({ x: b.x, y: b.y, scale: b.scale, ...pose });
  const j = joints(fullPose);
  const head = toWorld(fullPose, j.head);
  const handR = toWorld(fullPose, j.armR.end);
  const hr = 62 * b.scale;
  return (
    <g>
      <g transform={cam}>
        <Bedroom t={t} id="csBed" veil={lamp > 0.4 ? 0.42 : 0.72} duvet={false} clock={clock} lamp={lamp} />
        <Hero look={look} pose={fullPose} rimId="rimR" shadow={0} />
        {headphones ? (
          <g>
            <path d={`M ${head.x - hr * 0.96} ${head.y + 4} A ${hr * 0.98} ${hr * 0.98} 0 0 1 ${head.x + hr * 0.96} ${head.y + 4}`} fill="none" stroke="#181C2E" strokeWidth={10} strokeLinecap="round" />
            <ellipse cx={head.x - hr * 0.95} cy={head.y + 8} rx={13} ry={22} fill="#252B42" stroke={ROSE} strokeWidth={3} />
            <ellipse cx={head.x + hr * 0.95} cy={head.y + 8} rx={13} ry={22} fill="#252B42" stroke={ROSE} strokeWidth={3} />
          </g>
        ) : null}
        {iceCube ? (
          <g transform={`translate(${handR.x} ${handR.y}) rotate(-18)`}>
            <rect x={-16} y={-16} width={32} height={32} rx={7} fill="#B8ECFF" stroke="#FFFFFF" strokeWidth={3} opacity={0.92} />
            <path d="M -8 -6 L 4 -6 L -6 6 Z" fill="#FFFFFF" opacity={0.65} />
            <FocusRings x={0} y={0} t={t % 20} color={CYAN} r0={18} />
          </g>
        ) : null}
        <BedDuvet from={duvetFrom} knees={knees} />
        {blush > 0 ? <circle cx={head.x} cy={head.y + 12} r={34} fill="#FF5A78" opacity={0.28 * blush} /> : null}
        {sweat ? (
          <path d={`M ${head.x + 32} ${head.y - 18 + (t % 14) * 2} q 7 12 0 18 q -7 -6 0 -18 Z`} fill={CYAN} opacity={0.85} />
        ) : null}
        {sheetGrip ? (
          <path d={`M ${b.x - 95} ${b.y - 10} q 25 -22 50 0 q -20 14 -50 0 Z`} fill="#E4DDCC" stroke="#181A28" strokeWidth={4} />
        ) : null}
      </g>
      {bpm && hud ? <HeartbeatHud t={t} bpm={bpm} /> : null}
    </g>
  );
};

// ---------- Ch 1: Morning Heat (S1-S10) ----------
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <BedScene
    t={t}
    look={LEO}
    clock="07:00"
    lamp={0.12}
    duvetFrom={0.11}
    knees={0.35}
    cam={camT(760, 560, kf(t, [[0, 1.0], [len, 1.12]]))}
    pose={{ tilt: -14, headTilt: 14, blink: 1, expr: 'neutral', yaw: 0.25, armL: { a: 28, b: 14 }, armR: { a: -20, b: 18 } }}
  />
);

export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const { expr, blink } = faceAt(t, [[0, 'tired'], [12, 'shock'], [24, 'cool']]);
  return (
    <BedScene
      t={t}
      look={LEO}
      clock="07:00"
      lamp={0.18}
      blush={clamp(t / 20) * 0.7}
      bpm={78 + clamp(t / len) * 62}
      cam={camT(680, 440, kf(t, [[0, 1.55], [len, 1.72]]))}
      pose={{ tilt: -6, headTilt: 4, blink, expr, yaw: 0.2, armR: { a: 22, b: 48 } }}
    />
  );
};

export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { tilt: 4, yaw: 0.3, expr: 'smug', armR: { a: 32, b: 64 }, armL: { a: 12, b: 10 }, look: 0.4 } },
    { f: 18, p: { tilt: 8, headTilt: -6, expr: 'smug', look: 0.7 } },
  ]);
  return <BedScene t={t} look={LEO} clock="07:01" lamp={0.25} blush={0.8} bpm={140} cam={camT(740, 480, kf(t, [[0, 1.25], [len, 1.32]]))} pose={pose} />;
};

export const S4: React.FC<ShotProps> = ({ t }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.05], [30, 1.15]]))}>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#141828" />
    <rect x={640} y={140} width={640} height={940} fill="#2B283C" stroke="#100E18" strokeWidth={10} />
    <g transform={`translate(960 540)`}>
      <circle cx={0} cy={0} r={116} fill="#3F4562" stroke="#0F111A" strokeWidth={8} />
      <rect x={-16} y={-56} width={32} height={112} rx={12} fill="#FFD166" transform={`rotate(${kf(t, [[0, 0], [10, 90]])})`} />
    </g>
    <Tag x={960} y={280} t={t - 8} text="LOCKED" mark="check" w={240} />
  </g>
);

export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(1180, 480, kf(t, [[0, 1.04], [len, 1.12]]))}>
    <BathroomShower t={t} />
    <Hero
      look={LEO}
      pose={P({
        x: 1290,
        y: 660,
        scale: 1.25,
        yaw: -0.35,
        headTilt: -14,
        expr: t < 10 ? 'shock' : 'oops',
        armL: { a: 72, b: 44 },
        armR: { a: 62, b: 36 },
      })}
      rimId="rimL"
      shadow={0}
    />
    <Sparkle x={1290} y={320} t={t - 4} s={1.4} />
    <HeartbeatHud t={t} bpm={132 - clamp(t / len) * 24} color={CYAN} label="COLD SHOCK" />
  </g>
);

export const S6: React.FC<ShotProps> = ({ t }) => (
  <SplitFrame
    t={t}
    pulseColor={CYAN}
    left={
      <g transform="translate(-440 0)">
        <BathroomShower t={t} />
        <Hero look={LEO} pose={P({ x: 960, y: 650, scale: 1.22, expr: 'cool', armL: { a: 45, b: 50 }, armR: { a: 45, b: 50 } })} shadow={0} />
      </g>
    }
    right={
      <g transform="translate(520 0)">
        <BedScene
          t={t}
          look={CRUSH}
          clock="07:03"
          lamp={0.14}
          duvetFrom={0.14}
          blush={0.75}
          pose={{ expr: 'shock', tilt: -2, yaw: -0.25, armL: { a: 42, b: 22 }, armR: { a: 42, b: 22 } }}
        />
        <FocusRings x={960} y={420} t={t - 3} color={CYAN} />
      </g>
    }
  />
);

export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <BedScene
    t={t}
    look={CRUSH}
    clock="07:03"
    lamp={0.22}
    blush={0.95}
    sweat
    sheetGrip
    bpm={138}
    cam={camT(740, 470, kf(t, [[0, 1.38], [len, 1.48]]))}
    pose={{ expr: 'shock', tilt: 4, yaw: -0.2, sway: Math.sin(t / 2) * 8, armL: { a: 44, b: 52 }, armR: { a: 32, b: 48 } }}
  />
);

export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <BedScene
    t={t}
    look={CRUSH}
    clock="07:04"
    lamp={0.34}
    blush={0.9}
    sheetGrip
    cam={camT(770, 500, kf(t, [[0, 1.22], [len, 1.3]]))}
    pose={{ expr: 'worried', tilt: 8, yaw: -0.35, look: -0.7, armL: { a: 60, b: 40 }, armR: { a: 18, b: 24 } }}
  />
);

export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 480, kf(t, [[0, 1.15], [len, 1.22]]))}>
    <BathroomShower t={t} />
    <Hero look={LEO} pose={P({ x: 960, y: 690, scale: 1.32, expr: 'smug', yaw: 0.2, armR: { a: 90, b: 45 }, armL: { a: 18, b: 14 } })} shadow={0} />
  </g>
);

export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}>
    <Apartments t={t} cold={[1, 2]} level={(c, r) => ((c === 1 && r === 2) || (c === 4 && r === 2) ? 1 : 0.15)} />
    <path d="M 610 470 Q 960 320 1290 470" stroke={ROSE} strokeWidth={6} strokeDasharray="16 10" fill="none" opacity={0.85} />
    <Glow x={960} y={380} r={340} kind="red" o={0.25} />
    <TitleCard t={t} lines={['WHAT IF YOUR CRUSH FELT', 'EVERYTHING YOU FEEL?']} accent="EVERYTHING" y={175} size={108} />
  </g>
);

// ---------- Ch 2: College Corridor (S11-S17) ----------
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const st = stand(CORRIDOR, 0.42, 0.52, 0.65);
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.02], [len, 1.08]]))}>
      <Corridor t={t} id="cor11" />
      <Hero look={LEO} pose={P({ x: st.x + t * 2.2, y: st.y, scale: st.scale, expr: 'tired', yaw: 0.25, sway: Math.sin(t / 4) * 6 })} />
    </g>
  );
};

export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const leo = stand(CORRIDOR, 0.36, 0.62, 0.68);
  const aar = stand(CORRIDOR, 0.64, 0.62, 0.68);
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.05], [len, 1.12]]))}>
      <Corridor t={t} id="cor12" />
      <Hero look={LEO} pose={P({ x: leo.x, y: leo.y, scale: leo.scale, yaw: 0.75, facing: 1, expr: 'tired', look: 0.8 })} />
      <Hero look={AARAV} pose={P({ x: aar.x, y: aar.y, scale: aar.scale, yaw: -0.75, facing: -1, expr: 'smug', look: -0.8, armL: { a: 66, b: 36 } })} />
    </g>
  );
};

export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(760, 480, kf(t, [[0, 1.45], [len, 1.54]]))}>
    <Corridor t={t} id="cor13" />
    <Hero look={LEO} pose={P({ x: 820, y: 740, scale: 1.25, yaw: 0.45, expr: 'oops', armR: { a: 32, b: 48 } })} />
  </g>
);

export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const c = stand(CORRIDOR, 0.5, 0.42 + t * 0.005, 0.68);
  return (
    <g transform={camT(960, 500, kf(t, [[0, 1.06], [len, 1.18]]))}>
      <Corridor t={t} id="cor14" />
      <Glow x={c.x} y={c.y - 80} r={340} kind="warm" o={0.38} />
      <Hero
        look={CRUSH}
        pose={P({
          x: c.x,
          y: c.y,
          scale: c.scale,
          expr: 'neutral',
          sway: Math.sin(t / 3.5) * 9,
          legL: { a: Math.sin(t * 0.35) * 16, b: 0 },
          legR: { a: -Math.sin(t * 0.35) * 16, b: 0 },
        })}
      />
    </g>
  );
};

export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(880, 460, kf(t, [[0, 1.28], [len, 1.36]]))}>
    <Corridor t={t} id="cor15" />
    <Hero look={LEO} pose={P({ x: 760, y: 740, scale: 1.25, yaw: 0.65, look: 0.9, expr: 'happy' })} />
    <Hero look={AARAV} pose={P({ x: 1080, y: 750, scale: 1.22, yaw: -0.45, look: -0.7, expr: 'smug', armL: { a: 54, b: 22 } })} />
  </g>
);

export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const { expr, blink } = faceAt(t, [[0, 'neutral'], [8, 'shock'], [16, 'oops']]);
  return (
    <g>
      <g transform={camT(960, 440, kf(t, [[0, 1.48], [len, 1.62]]))}>
        <Corridor t={t} id="cor16" />
        <Hero look={CRUSH} pose={P({ x: 960, y: 720, scale: 1.35, expr, blink, yaw: -0.2, glint: 0.45, glintColor: ROSE })} />
        <circle cx={960} cy={475} r={54} fill={ROSE} opacity={0.18} />
      </g>
      <HeartbeatHud t={t} bpm={118} />
    </g>
  );
};

export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 520, kf(t, [[0, 1.08], [len, 1.15]]))}>
    <Corridor t={t} id="cor17" />
    <Hero look={CRUSH} pose={P({ x: 1020 + t * 5, y: 720, scale: 1.05, facing: 1, yaw: 0.95, expr: 'oops', sway: 10 })} />
  </g>
);

// ---------- Ch 3: The First Real Proof - 15 Push-ups (S18-S25) ----------
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 520, kf(t, [[0, 1.0], [len, 1.06]]))}>
    <Classroom t={t} id="cls18" board={PUSHUP_BOARD} />
    <Hero look={LEO} pose={P({ x: 920, y: 740, scale: 0.92, expr: 'worried', yaw: -0.4 })} />
  </g>
);

export const S19: React.FC<ShotProps> = ({ t }) => (
  <g transform={camT(1060, 650, 1.16)}>
    <Classroom t={t} id="cls19" board={PUSHUP_BOARD} />
    <PushupHero t={t} repRate={0.28} blush={0.2} sweat={false} />
    <FloatLabel x={1280} y={560} t={t % 22} text={`${Math.min(3, Math.floor(t / 20) + 1)}`} color={AMBER} size={90} />
  </g>
);

export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <g transform={camT(1080, 660, kf(t, [[0, 1.24], [len, 1.34]]))}>
      <Classroom t={t} id="cls20" board={PUSHUP_BOARD} />
      <PushupHero t={t} repRate={0.2} blush={0.95} sweat />
      <FloatLabel x={1280} y={550} t={t % 20} text={`${Math.min(8, Math.floor(t / 14) + 5)}`} color={ROSE} size={96} />
    </g>
    <HeartbeatHud t={t} bpm={128 + clamp(t / len) * 14} />
  </g>
);

export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const c = CLS.P(0.68, 0.85, 0.56);
  return (
    <g transform={camT(c.x, c.y - 160, kf(t, [[0, 1.22], [len, 1.32]]))}>
      <Classroom t={t} id="cls21" board={PUSHUP_BOARD} />
      <Hero
        look={CRUSH}
        pose={P({ x: c.x, y: c.y, scale: 0.92, expr: 'worried', tilt: 8, yaw: -0.35, armL: { a: 45, b: 18 }, armR: { a: 45, b: 18 } })}
      />
      <FocusRings x={c.x} y={c.y - 30} t={t - 5} color={ROSE} />
    </g>
  );
};

export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <g transform={camT(960, 490, kf(t, [[0, 1.48], [len, 1.6]]))}>
      <Classroom t={t} id="cls22" board={PUSHUP_BOARD} />
      <Hero look={CRUSH} pose={P({ x: 960, y: 740, scale: 1.35, expr: 'worried', tilt: -6, yaw: -0.2, blink: t % 28 < 2 ? 1 : 0 })} />
      <circle cx={960} cy={490} r={58} fill={ROSE} opacity={0.26} />
    </g>
    <HeartbeatHud t={t} bpm={138} />
  </g>
);

export const S23: React.FC<ShotProps> = ({ t }) => (
  <SplitFrame
    t={t}
    pulseColor={ROSE}
    left={
      <g transform="translate(-320 0)">
        <Classroom t={t} id="cls23L" board={PUSHUP_BOARD} />
        <PushupHero t={t} xPos={840} repRate={0.18} blush={1} sweat />
        <Tag x={580} y={145} t={t - 4} text="15 / 15" mark="check" w={240} />
      </g>
    }
    right={
      <g transform="translate(520 0)">
        <Classroom t={t} id="cls23R" board={<g />} />
        <Hero look={CRUSH} pose={P({ x: 960, y: 740, scale: 1.28, expr: t < 24 ? 'worried' : 'shock', tilt: t < 24 ? -8 : 0 })} />
      </g>
    }
  />
);

export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <g transform={camT(960, 440, kf(t, [[0, 1.48], [len, 1.66]]))}>
      <Classroom t={t} id="cls24" board={PUSHUP_BOARD} />
      <Hero look={CRUSH} pose={P({ x: 960, y: 720, scale: 1.38, expr: 'shock', yaw: -0.15, glint: 0.75, glintColor: ROSE })} />
    </g>
    <HeartbeatHud t={t} bpm={124} />
  </g>
);

export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 520, kf(t, [[0, 1.06], [len, 1.16]]))}>
    <Corridor t={t} id="cor25" />
    <Hero look={CRUSH} pose={P({ x: 920 - t * 4, y: 740, scale: 1.05, facing: -1, yaw: -0.8, expr: 'shock', armR: { a: 76, b: 10 }, sway: 12 })} />
    <Hero look={LEO} pose={P({ x: 1090 - t * 4, y: 740, scale: 1.05, facing: -1, yaw: -0.8, expr: 'oops', tilt: -10, armL: { a: 60, b: 20 } })} />
  </g>
);

// ---------- Ch 4: Behind Sports Building + Mirror Neurons Science (S26-S31) ----------
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 500, kf(t, [[0, 1.1], [len, 1.18]]))}>
    <SportsBack t={t} id="sp26" showHoop={false} />
    <Hero look={LEO} pose={P({ x: 740, y: 760, scale: 1.18, yaw: 0.85, facing: 1, expr: 'worried' })} />
    <Hero look={CRUSH} pose={P({ x: 1120, y: 760, scale: 1.18, yaw: -0.85, facing: -1, expr: 'shock', armL: { a: 78, b: 22 } })} />
  </g>
);

export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(760, 480, kf(t, [[0, 1.42], [len, 1.52]]))}>
    <SportsBack t={t} id="sp27" showHoop={false} />
    <Hero look={LEO} pose={P({ x: 780, y: 760, scale: 1.25, yaw: 0.55, expr: 'oops', blink: t % 30 < 2 ? 1 : 0 })} />
  </g>
);

export const S28: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(1100, 480, kf(t, [[0, 1.42], [len, 1.52]]))}>
    <SportsBack t={t} id="sp28" showHoop={false} />
    <Hero look={CRUSH} pose={P({ x: 1100, y: 760, scale: 1.26, yaw: -0.45, expr: 'oops', glint: 0.4, glintColor: ROSE })} />
    <circle cx={1100} cy={495} r={54} fill={ROSE} opacity={0.22} />
  </g>
);

export const S29: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="sch29" />
    {/* Left Brain (Leo) & Right Brain (Crush) Mirror Neuron nodes */}
    {[480, 1440].map((cx, i) => (
      <g key={i} transform={`translate(${cx} 510)`}>
        <DrawOn d="M -140 60 C -170 -90 -40 -170 60 -150 C 170 -130 180 40 100 90 C 30 130 -90 120 -140 60 Z" t={t} dur={16} color={SCH.line} width={6} />
        <circle cx={0} cy={-20} r={22} fill={i === 0 ? CYAN : ROSE} opacity={0.4 + 0.4 * Math.sin(t / 4)} />
        <circle cx={-55} cy={15} r={14} fill={AMBER} opacity={0.8} />
        <circle cx={58} cy={-40} r={14} fill={AMBER} opacity={0.8} />
      </g>
    ))}
    <Arrow x0={660} y0={480} x1={1260} y1={480} t={t - 10} dur={16} color={ROSE} />
    <SchLabel x={960} y={240} t={t - 6} text="MIRROR NEURONS (1990s)" size={44} color={CYAN} />
    <SchLabel x={960} y={820} t={t - 18} text="REALITY: ~10–20% EMPATHY" size={38} />
  </g>
);

export const S30: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="sch30" />
    <DrawOn
      d="M 220 560 L 480 560 L 530 430 L 590 670 L 650 380 L 710 610 L 770 560 L 1150 560 L 1200 430 L 1260 670 L 1320 380 L 1380 610 L 1440 560 L 1700 560"
      t={t}
      dur={24}
      color={ROSE}
      width={7}
    />
    <CountUp x={960} y={340} t={t} to={100} dur={24} suffix="% 2-WAY LOCKED" size={68} color={AMBER} />
    <Arrow x0={680} y0={700} x1={1240} y1={700} t={t - 10} dur={14} color={CYAN} />
    <Arrow x0={1240} y0={740} x1={680} y1={740} t={t - 14} dur={14} color={ROSE} />
    <SchLabel x={960} y={850} t={t - 16} text="HEART RATE & SENSORY SYNC" size={38} />
  </g>
);

export const S31: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(1040, 480, kf(t, [[0, 1.32], [len, 1.48]]))}>
    <SportsBack t={t} id="sp31" showHoop={false} />
    <Hero look={LEO} pose={P({ x: 780, y: 760, scale: 1.2, yaw: 0.75, expr: 'shock' })} />
    <Hero look={CRUSH} pose={P({ x: 1080 - t * 1.4, y: 760, scale: 1.24, yaw: -0.65, expr: 'smug', glint: 0.65, glintColor: ROSE })} />
  </g>
);

// ---------- Ch 5: The Test at Abandoned Court (S32-S38) ----------
export const S32: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 520, kf(t, [[0, 1.0], [len, 1.08]]))}>
    <SportsBack t={t} id="sp32" showHoop />
    {/* Crush seated on low concrete wall at y=660 */}
    <Hero look={CRUSH} pose={P({ x: 760, y: 540, scale: 1.05, yaw: 0.55, expr: 'cool', legL: { a: 44, b: -44 }, legR: { a: 48, b: -44 } })} />
    <Hero look={LEO} pose={P({ x: 1120, y: 760, scale: 1.1, yaw: -0.75, expr: 'worried' })} />
  </g>
);

export const S33: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(820, 540, kf(t, [[0, 1.44], [len, 1.56]]))}>
    <SportsBack t={t} id="sp33" showHoop={false} />
    <Hero look={CRUSH} pose={P({ x: 840, y: 660, scale: 1.25, yaw: 0.3, expr: 'cool', armL: { a: 62, b: 48 }, armR: { a: 70, b: 64 }, handR: 'point' })} />
    <Sparkle x={890} y={590} t={t % 18} s={1.2} />
    <FocusRings x={890} y={590} t={t % 20} color={CYAN} r0={24} />
  </g>
);

export const S34: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(1100, 500, kf(t, [[0, 1.4], [len, 1.52]]))}>
    <SportsBack t={t} id="sp34" showHoop={false} />
    <Hero look={LEO} pose={P({ x: 1100, y: 740, scale: 1.26, yaw: -0.35, expr: 'shock', sway: Math.sin(t / 2) * 8, armL: { a: 44, b: 56 } })} />
    <FocusRings x={1050} y={640} t={t % 18} color={CYAN} r0={30} />
  </g>
);

export const S35: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 500, kf(t, [[0, 1.24], [len, 1.38]]))}>
    <SportsBack t={t} id="sp35" showHoop />
    <Hero look={CRUSH} pose={P({ x: 780, y: 580, scale: 1.15, yaw: 0.55, expr: t < 16 ? 'oops' : 'smug', headTilt: -8, glint: 0.65, glintColor: ROSE })} />
    <Hero look={LEO} pose={P({ x: 1120, y: 750, scale: 1.16, yaw: -0.65, expr: 'oops', armR: { a: 52, b: 68 }, handR: 'point' })} />
  </g>
);

export const S36: React.FC<ShotProps> = ({ t, len }) => {
  const pose = P({ x: 840, y: 660, scale: 1.28, yaw: 0.2, expr: 'cool', armR: { a: 120, b: 78 }, glint: 0.55, glintColor: CYAN });
  const h = toWorld(pose, joints(pose).armR.end);
  return (
    <g transform={camT(840, 480, kf(t, [[0, 1.44], [len, 1.58]]))}>
      <SportsBack t={t} id="sp36" showHoop={false} />
      <Hero look={CRUSH} pose={pose} />
      {/* Chilled steel water bottle directly in Crush's right hand against neck */}
      <g transform={`translate(${h.x} ${h.y}) rotate(-18)`}>
        <rect x={-17} y={-44} width={34} height={74} rx={10} fill="#9EE2FF" stroke="#18253A" strokeWidth={5} />
        <rect x={-11} y={-56} width={22} height={14} rx={4} fill="#364860" stroke="#18253A" strokeWidth={4} />
        <path d="M -8 -28 L -8 12" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
      </g>
      <FocusRings x={h.x} y={h.y - 12} t={t - 6} color={CYAN} r0={32} />
    </g>
  );
};

export const S37: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <SplitFrame
      t={t}
      pulseColor={CYAN}
      left={
        <g transform="translate(-440 0)">
          <SportsBack t={t} id="sp37L" showHoop={false} />
          <Hero look={CRUSH} pose={P({ x: 960, y: 680, scale: 1.28, expr: 'cool', armR: { a: 120, b: 76 } })} />
        </g>
      }
      right={
        <g transform="translate(520 0)">
          <SportsBack t={t} id="sp37R" showHoop={false} />
          <Hero look={LEO} pose={P({ x: 960, y: 740, scale: 1.28, expr: 'shock', tilt: -8, armL: { a: 70, b: 64 }, armR: { a: 70, b: 64 } })} />
        </g>
      }
    />
    <HeartbeatHud t={t} bpm={138 + clamp(t / len) * 10} color={ROSE} />
  </g>
);

export const S38: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <g transform={camT(960, 440, kf(t, [[0, 1.5], [len, 1.66]]))}>
      <SportsBack t={t} id="sp38" showHoop={false} />
      <Hero look={CRUSH} pose={P({ x: 960, y: 710, scale: 1.38, expr: 'smug', glint: 0.85, glintColor: ROSE })} />
    </g>
    <HeartbeatHud t={t} bpm={148} />
  </g>
);

// ---------- Ch 6 & 7: Night Messages & Cliffhanger (S39-S52) ----------
export const S39: React.FC<ShotProps> = ({ t, len }) => (
  <BedScene
    t={t}
    look={LEO}
    clock="23:48"
    lamp={0.14}
    cam={camT(760, 520, kf(t, [[0, 1.05], [len, 1.15]]))}
    pose={{ expr: 'worried', tilt: -10, yaw: 0.15, armR: { a: 45, b: 72 } }}
  />
);

const CHAT_1: ChatMsg[] = [
  { from: 'crush', text: 'Awake ho?', at: 88, time: '11:48 PM' },
  { from: 'you', text: 'Haan.', at: 132, time: '11:48 PM' },
  { from: 'crush', text: 'Kuch stupid mat karna.', at: 178, time: '11:48 PM' },
  { from: 'you', text: 'Jaise kya?', at: 248, time: '11:49 PM' },
  { from: 'crush', text: 'Tumhe pata hai exactly jaise kya.', at: 306, time: '11:49 PM' },
];

export const S40: React.FC<ShotProps> = ({ t }) => (
  <PhoneChatOverlay t={t} messages={CHAT_1} title="Crush 🤍" subtitle="typing..." />
);

export const S41: React.FC<ShotProps> = ({ t, len }) => (
  <BedScene
    t={t}
    look={LEO}
    clock="23:49"
    lamp={0.08}
    cam={camT(760, 540, kf(t, [[0, 1.12], [len, 1.2]]))}
    pose={{ expr: 'neutral', tilt: -8, armR: { a: 40, b: 68 } }}
  />
);

const CHAT_2: ChatMsg[] = [
  { from: 'crush', text: 'Tumhe pata hai exactly jaise kya.', at: 0, time: '11:49 PM' },
  { from: 'crush', text: 'Main kuch test karne wali hoon. Gussa mat karna.', at: 10, time: '11:50 PM' },
];

export const S42: React.FC<ShotProps> = ({ t }) => (
  <PhoneChatOverlay t={t} messages={CHAT_2} title="Crush 🤍" subtitle="online" />
);

export const S43: React.FC<ShotProps> = ({ t, len }) => (
  <BedScene
    t={t}
    look={LEO}
    clock="23:50"
    lamp={0.12}
    blush={0.85}
    sheetGrip
    bpm={115 + clamp(t / len) * 35}
    cam={camT(760, 490, kf(t, [[0, 1.25], [len, 1.38]]))}
    pose={{ expr: 'shock', tilt: 2, yaw: 0.1, armL: { a: 36, b: 54 }, armR: { a: 36, b: 54 } }}
  />
);

export const S44: React.FC<ShotProps> = ({ t, len }) => (
  <BedScene
    t={t}
    look={LEO}
    clock="23:51"
    lamp={0.16}
    blush={1}
    sweat
    sheetGrip
    bpm={152}
    cam={camT(720, 460, kf(t, [[0, 1.48], [len, 1.62]]))}
    pose={{ expr: 'shock', tilt: 6, yaw: 0.15, sway: Math.sin(t / 2) * 7 }}
  />
);

export const S45: React.FC<ShotProps> = ({ t, len }) => (
  <BedScene
    t={t}
    look={CRUSH}
    clock="23:51"
    lamp={0.44}
    duvetFrom={0.14}
    blush={0.65}
    headphones
    iceCube
    cam={camT(740, 480, kf(t, [[0, 1.32], [len, 1.45]]))}
    pose={{ expr: 'smug', tilt: -8, yaw: -0.35, armR: { a: 74, b: 68 }, glint: 0.55, glintColor: ROSE }}
  />
);

const CHAT_3: ChatMsg[] = [
  { from: 'you', text: 'Ruk ja.', at: 0, time: '11:52 PM' },
  { from: 'crush', text: 'Kyun? Subah toh tumne shuru kiya tha.', at: 36, time: '11:52 PM' },
  { from: 'you', text: 'Woh private tha.', at: 206, time: '11:53 PM' },
  { from: 'crush', text: 'Ab kuch private nahi raha, Leo.', at: 302, time: '11:53 PM' },
];

export const S46: React.FC<ShotProps> = ({ t }) => (
  <PhoneChatOverlay t={t} messages={CHAT_3} title="Crush 🤍" subtitle="typing..." />
);

export const S47: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <SplitFrame
      t={t}
      pulseColor={ROSE}
      left={
        <g transform="translate(-440 0)">
          <BedScene
            t={t}
            look={LEO}
            clock="23:53"
            lamp={0.12}
            blush={1}
            pose={{ expr: 'worried', tilt: 16, headTilt: 24, blink: 1, armR: { a: 55, b: 85 } }}
          />
        </g>
      }
      right={
        <g transform="translate(520 0)">
          <BedScene
            t={t}
            look={CRUSH}
            clock="23:53"
            lamp={0.38}
            headphones
            iceCube
            pose={{ expr: 'cool', tilt: -6, yaw: -0.3, armR: { a: 78, b: 64 }, glint: 0.7, glintColor: ROSE }}
          />
        </g>
      }
    />
    <HeartbeatHud t={t} bpm={150 + Math.sin(t / 5) * 4} />
  </g>
);

export const S48: React.FC<ShotProps> = ({ t, len }) => (
  <BedScene
    t={t}
    look={LEO}
    clock="23:54"
    lamp={0.14}
    bpm={118}
    cam={camT(740, 480, kf(t, [[0, 1.32], [len, 1.4]]))}
    pose={{ expr: 'worried', tilt: 2, yaw: 0.15, blink: t < 6 ? 1 : 0 }}
  />
);

const CHAT_4: ChatMsg[] = [
  { from: 'crush', text: 'Ab kuch private nahi raha, Leo.', at: 0, time: '11:53 PM' },
  { from: 'crush', text: 'So jao acche se, Leo. Kal poori class ke saamne pata chalega ki tum bhi meri har cheez feel kar sakte ho ya nahi.', at: 10, time: '11:54 PM' },
];

export const S49: React.FC<ShotProps> = ({ t }) => (
  <PhoneChatOverlay t={t} messages={CHAT_4} title="Crush 🤍" subtitle="online" />
);

export const S50: React.FC<ShotProps> = ({ t, len }) => (
  <BedScene
    t={t}
    look={LEO}
    clock="00:08"
    lamp={0.04}
    bpm={122}
    cam={camT(760, 520, kf(t, [[0, 1.0], [len, 1.08]]))}
    pose={{ expr: 'shock', tilt: -14, headTilt: -12, yaw: 0.1 }}
  />
);

export const S51: React.FC<ShotProps> = ({ t, len }) => {
  const lamp = t < 24 ? 0.36 * (1 - clamp((t - 16) / 8)) : 0.02;
  return (
    <BedScene
      t={t}
      look={CRUSH}
      clock="00:08"
      lamp={lamp}
      cam={camT(750, 480, kf(t, [[0, 1.25], [len, 1.42]]))}
      pose={{ expr: 'smug', yaw: -0.2, armR: { a: 68, b: 36 }, glint: 0.85, glintColor: ROSE }}
    />
  );
};

export const S52: React.FC<ShotProps> = ({ t }) => (
  <g>
    <rect width={1920} height={1080} fill="#060812" />
    <Glow x={960} y={480} r={520} kind="red" o={0.22} />
    <TitleCard t={t} lines={['END OF PART 1', 'KAL CLASS MEIN KYA HOGA?!']} accent="CLASS" y={340} size={98} />
    <SchLabel x={960} y={760} t={t - 14} text="PART 2 KE LIYE COMMENT MEIN BATAO 👇" size={38} color="#FFE27A" />
  </g>
);
