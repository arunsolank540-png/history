import React from 'react';
import {
  Hero, Look, Pose, basePose, poseAt, faceAt, kf, clamp, lerp, easeOut, backOut, rnd, settle, camT, LOOKS, LEG_LEN, joints, toWorld, reachAngle,
  Kitchen, KitchenIsland, KITCHEN, islandTop, stand, Tabletop,
  Classroom, SchoolDesk, Kid, KIDS,
  Lounge, LOUNGE,
  Rooftop,
  Schematic, SCH, DrawOn, Arrow, SchLabel, CountUp,
  Cookie, CookieTop, Plate, PlateTop, Mug, Paper, Foreground, Glow, LightVeil, Dust, FocusRings, Sparkle, Tag, TitleCard, Dial, FONT, ShotProps,
} from '../../engine';

const PIP = LOOKS.pipHood;
const MOM = LOOKS.mom;
const MO = LOOKS.mo;
const SUIT = LOOKS.suit;
const CYAN = '#7FD4FF';
const AMBER = '#FFB54A';

const Sleeve: React.FC<{ d: string; w: number; look?: Look }> = ({ d, w, look = PIP }) => (
  <g>
    <path d={d} stroke={look.line} strokeWidth={w + 14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke={look.limb} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

const Mitt: React.FC<{ x: number; y: number; rot: number; s: number; look?: Look; side?: 1 | -1 }> = ({ x, y, rot, s, look = PIP, side = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={side * 10} cy={3} rx={5.5} ry={9} transform={`rotate(${side * -28} ${side * 10} 3)`} fill={look.hand} stroke={look.line} strokeWidth={2.8} />
    <ellipse cx={0} cy={10} rx={11} ry={15} fill={look.hand} stroke={look.line} strokeWidth={2.8} />
  </g>
);

const PipBack: React.FC<{ x: number; y: number; s: number; rimColor?: string }> = ({ x, y, s, rimColor = '#FFB15A' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -300 420 Q -290 190 -110 130 Q 0 96 110 130 Q 290 190 300 420 Z" fill="#17151F" />
    <path d="M -128 150 Q -160 -116 0 -132 Q 160 -116 128 150 Q 0 176 -128 150 Z" fill="#1F1C29" />
    <path d="M 0 -130 Q -12 20 0 158" stroke="#100E16" strokeWidth={6} fill="none" />
    <path d="M -128 150 Q -160 -116 0 -132 Q 40 -128 76 -108" stroke={rimColor} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.85} />
    <path d="M -300 420 Q -290 190 -128 142" stroke={rimColor} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);

// ---------- S1: medium, kitchen: Mom reaches for the last cookie while Pip eyes it ----------
const S1_PIP = stand(KITCHEN, 0.36, 0.4);
const S1_MOM = stand(KITCHEN, 0.65, 0.4);
const S1_COOKIE = islandTop(0.51, 0.48);
export const S1: React.FC<ShotProps> = ({ t, len }) => {
  const momBase: Partial<Pose> = { x: S1_MOM.x, y: S1_MOM.y, scale: S1_MOM.scale, yaw: -0.6, look: -0.7, armR: { a: 10, b: -6 } };
  const momAim = reachAngle({ ...basePose, ...momBase }, { x: S1_COOKIE.x + 28, y: S1_COOKIE.y - 18 });
  const momPose = poseAt(t, [
    { f: 0, p: { ...momBase, armL: { a: 28, b: -10 }, tilt: -2 } },
    { f: 14, p: { armL: { a: Math.abs(momAim) * 0.72, b: -10 }, tilt: -7 }, ease: easeOut },
    { f: len, p: { armL: { a: Math.abs(momAim) * 0.78, b: -6 }, tilt: -8 } },
  ]);
  const pipPose = poseAt(t, [
    { f: 0, p: { x: S1_PIP.x, y: S1_PIP.y, scale: S1_PIP.scale, yaw: 0.5, look: 0.85, armL: { a: 12, b: -8 }, armR: { a: 20, b: -12 } } },
    { f: 12, p: { armR: { a: 44, b: -24 }, handR: 'point', headTilt: 4 }, ease: easeOut },
    { f: len, p: { armR: { a: 48, b: -20 } } },
  ]);
  return (
    <g transform={camT(kf(t, [[0, 960], [len, 975]]), 590, kf(t, [[0, 1.72], [len, 1.84]]))}>
      <Kitchen t={t + 20} id="peK1" veil={0.44} />
      <Hero look={PIP} pose={{ ...pipPose, ...faceAt(t, [[0, 'worried'], [10, 'smug']]) }} rimId="rimR" shadow={0} />
      <Hero look={MOM} pose={{ ...momPose, ...faceAt(t, [[0, 'happy']]) }} rimId="rimL" shadow={0} />
      <KitchenIsland />
      <Plate x={S1_COOKIE.x} y={S1_COOKIE.y} s={0.72} />
      <Cookie x={S1_COOKIE.x} y={S1_COOKIE.y - 8} s={0.86} />
      <Foreground blur={10}>
        <path d="M 1280 1000 Q 1320 760 1440 700 Q 1400 820 1420 1000 Z" fill="#0E1610" />
        <path d="M 1350 1000 Q 1440 800 1580 760 Q 1500 860 1490 1000 Z" fill="#0C130E" />
      </Foreground>
    </g>
  );
};

// ---------- S2: macro insert, top-down over the plate: Mom's hand freezes, Pip snatches the cookie ----------
export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const grab = t >= 7;
  const hand = {
    x: kf(t, [[0, 1460], [7, 980], [9, 980], [16, 1360]], easeOut),
    y: kf(t, [[0, 220], [7, 490], [9, 490], [16, 240]], easeOut),
  };
  const cookiePos = grab ? { x: hand.x - 36, y: hand.y + 34 } : { x: 960, y: 500 };
  return (
    <g transform={camT(960, 520, kf(t, [[0, 1.0], [len, 1.06]]))}>
      <Tabletop edge={930} wood="#A89C8A" grain="#968A78" lip="#8E8474" kind="stone" floor="#2C2A30" floorLines="#232127" />
      <LightVeil id="peS2v" lights={[[960, 460, 760]]} o={0.55} />
      <Glow x={960} y={420} r={620} o={0.34} />
      <circle cx={1480} cy={690} r={88} fill="#C9D6DE" opacity={0.85} />
      <circle cx={1480} cy={690} r={70} fill="#F6F4EE" />
      <circle cx={420} cy={230} r={98} fill="#B98A5A" />
      <circle cx={420} cy={230} r={78} fill="#8A5A3A" />
      <PlateTop x={960} y={500} r={240} />
      {/* Mom's hand frozen still on the left edge of the plate, in her rose cardigan */}
      <g filter="url(#rimL)">
        <Sleeve d="M 650 540 Q 430 620 120 740" w={92} look={{ ...MOM, limb: MOM.jacket }} />
        <Mitt x={655} y={536} rot={70} s={4.2} look={MOM} side={-1} />
      </g>
      <CookieTop x={cookiePos.x} y={cookiePos.y} r={96} rot={grab ? 14 : -8} />
      {/* Pip's hand swooping in from top-right to snatch it */}
      <g filter="url(#rimR)">
        <Sleeve d={`M ${hand.x + 50} ${hand.y - 40} Q ${hand.x + 190} ${hand.y - 210} ${hand.x + 420} -320`} w={98} look={PIP} />
        <Mitt x={hand.x} y={hand.y} rot={42} s={4.5} look={PIP} />
      </g>
      <Sparkle x={960} y={500} t={t - 8} s={1.5} />
    </g>
  );
};

// ---------- S3: close-up, kitchen: Pip smugly eats the cookie while Mom stays frozen behind ----------
export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const momPose = { ...basePose, x: 1210, y: 740, scale: 1.45, yaw: -0.65, look: -0.7, tilt: -7, armL: { a: 68, b: -8 }, expr: 'happy' as const };
  const pipPose = poseAt(t, [
    { f: 0, p: { x: 740, y: 1050, scale: 2.55, yaw: 0.45, look: 0.6, armL: { a: 10, b: -6 }, armR: { a: 12, b: -6 } } },
    { f: 14, p: { headTilt: -5 } },
  ]);
  const ck = { x: kf(t, [[0, 960], [10, 920]]), y: kf(t, [[0, 820], [10, 775]]) };
  return (
    <g transform={camT(920, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
      <g filter="url(#blur6)">
        <g transform={camT(1060, 540, 1.38)}>
          <Kitchen t={50} id="peK3b" veil={0.48} />
          <Hero look={MOM} pose={momPose} rimId="rimL" shadow={0} />
          <KitchenIsland />
          <Plate x={S1_COOKIE.x} y={S1_COOKIE.y} s={0.72} />
        </g>
      </g>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#080610" opacity={0.22} />
      <Hero look={PIP} pose={{ ...pipPose, ...faceAt(t, [[0, 'smug'], [10, 'happy']]) }} rimId="rimR" shadow={0} />
      {/* custom arm bringing the bitten cookie up cleanly */}
      <g filter="url(#rimR)">
        <Sleeve d={`M 835 810 Q 950 865 ${ck.x + 28} ${ck.y + 24}`} w={46} look={PIP} />
      </g>
      <Cookie x={ck.x} y={ck.y} s={2.1} rot={-12} bite={t >= 8 ? 0.8 : 0} seed={3} />
      <Mitt x={ck.x + 28} y={ck.y + 18} rot={-36} s={2.3} look={PIP} />
      <Sparkle x={1020} y={470} t={t - 8} s={1.6} />
    </g>
  );
};

// ---------- S4: wide, over-the-shoulder, classroom: clock ticking down, wrong X on board ----------
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const pipPose = poseAt(t, [
    { f: 0, p: { x: 1240, y: 760, scale: 1.0, yaw: -0.45, look: -0.7, armL: { a: 30, b: -20 }, armR: { a: 28, b: -18 } } },
    { f: 14, p: { tilt: -4, headTilt: -5 } },
  ]);
  const leftSecs = Math.max(0, 2 - Math.floor(t / 14));
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}>
      <Classroom t={t + 40} id="peCls4" wrong />
      <Hero look={PIP} pose={{ ...pipPose, ...faceAt(t, [[0, 'worried'], [14, 'oops']]) }} rimId="rimL" shadow={0.7} />
      <SchoolDesk x={1220} />
      <Dial x={1700} y={140} p={1 - clamp(t / 34)} readout={`00:0${leftSecs}`} />
      <Foreground blur={12}>
        <Kid x={300} y={1320} s={3.1} look={KIDS[2]} />
      </Foreground>
    </g>
  );
};

// ---------- S5: medium close-up, classroom: everyone frozen behind, Pip gets A+ / 56 ----------
export const S5: React.FC<ShotProps> = ({ t, len }) => {
  const pipPose = poseAt(t, [
    { f: 0, p: { x: 860, y: 850, scale: 1.75, yaw: 0.45, look: 0.6, armL: { a: 16, b: -10 }, armR: { a: 52, b: -24 } } },
    { f: 10, p: { armR: { a: 120, b: -14 }, headTilt: 3 }, ease: easeOut },
    { f: 16, p: { armR: { a: 112, b: -10 }, tilt: 4 } },
  ]);
  const headX = 860 + 26 * 1.75;
  const headY = 850 - 176 * 1.75;
  return (
    <g transform={camT(940, 550, kf(t, [[0, 1.0], [len, 1.08]]))}>
      <g filter="url(#blur6)">
        <g transform={camT(840, 460, 1.32)}>
          <Classroom t={80} id="peCls5b" solved={t >= 8} />
        </g>
      </g>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#07050C" opacity={0.22} />
      <g transform={`translate(${headX} ${headY}) scale(0.55) translate(${-headX} ${-headY})`}>
        <FocusRings x={headX} y={headY} t={t - 10} r0={140} color={CYAN} />
      </g>
      <Hero look={PIP} pose={{ ...pipPose, ...faceAt(t, [[0, 'neutral'], [8, 'smug']]) }} rimId="rimR" shadow={0} />
      <g transform="translate(1320 760) scale(0.95)">
        <Paper x={0} y={0} w={300} rot={-6} done grade="A+" fill={clamp(t / 12)} />
      </g>
      <Tag x={1350} y={320} t={t - 2} text="56" mark="check" markT={8} />
      <Foreground blur={14}>
        <rect x={60} y={960} width={440} height={36} rx={18} fill="#E9C46A" transform="rotate(-12 280 978)" />
      </Foreground>
    </g>
  );
};

// ---------- S6: wide, lounge at night: Mo laughing on the sofa, Pip watching ----------
const MO_SEAT = LOUNGE.P(0.84, 0.72, 0.46);
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const moPose = poseAt(t, [
    { f: 0, p: { x: MO_SEAT.x - 16, y: MO_SEAT.y + 10, scale: 0.92, facing: -1, yaw: -0.75, look: -0.6, legL: { a: 76, b: -76 }, legR: { a: 84, b: -84 }, armL: { a: 24, b: 48 }, armR: { a: 14, b: -6 }, tilt: -4 } },
    { f: 14, p: { tilt: 5, headTilt: 6, armL: { a: 32, b: 54 } } },
    { f: 28, p: { tilt: -3, headTilt: -3, armL: { a: 26, b: 48 } } },
    { f: 41, p: { tilt: 5, headTilt: 6, armL: { a: 32, b: 54 } } },
    { f: 53, p: { tilt: 2, headTilt: 3, armL: { a: 28, b: 50 } } },
  ]);
  const mugP = toWorld(moPose, joints(moPose).armL.end);
  const pipSt = stand(LOUNGE, 0.34, 0.44);
  const pipPose = { ...basePose, x: pipSt.x, y: pipSt.y, scale: pipSt.scale, yaw: 0.65, look: 0.85, armR: { a: 28, b: -16 } };
  return (
    <g transform={camT(960, 540, kf(t, [[0, 0.96], [len, 1.03]]))}>
      <Lounge t={t + 30} id="peLng6" veil={0.38} tv={0.75} />
      <Hero look={PIP} pose={{ ...pipPose, ...faceAt(t, [[0, 'neutral'], [20, 'smug']]) }} rimId="rimBlueL" shadow={0} />
      <Hero look={MO} pose={{ ...moPose, ...faceAt(t, [[0, 'happy']]) }} rimId="rimBlue" shadow={0} />
      <Mug x={mugP.x - 10} y={mugP.y + 22} rot={-18} steam={1} f={t} />
    </g>
  );
};

// ---------- S7: close-up, lounge: Mo frozen mid-laugh with tilted mug, Pip waves in front of his face ----------
export const S7: React.FC<ShotProps> = ({ t, len }) => {
  const moPose = { ...basePose, x: 1180, y: 1030, scale: 2.75, yaw: -0.45, look: -0.3, tilt: 5, headTilt: 6, armL: { a: 48, b: 22 }, expr: 'happy' as const, blink: 0 };
  const waveX = kf(t, [[0, 420], [10, 760], [18, 660], [28, 790], [38, 650], [48, 780]], easeOut);
  const waveY = kf(t, [[0, 760], [10, 520], [18, 490], [28, 535], [38, 495], [48, 530]], easeOut);
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
      <g filter="url(#blur16)">
        <g transform={camT(1020, 520, 1.48)}>
          <Lounge t={44} id="peLng7b" veil={0.44} tv={0.75} />
        </g>
      </g>
      <Glow x={320} y={420} r={820} kind="cool" o={0.45} />
      <Hero look={MO} pose={moPose} rimId="rimBlueL" shadow={0} />
      <g transform="translate(860 760) scale(1.65)">
        <Mug x={0} y={0} rot={-36} steam={0} f={44} />
      </g>
      {/* frozen dust specks hanging mid-air */}
      <Dust t={44} seed={19} x0={200} y0={120} w={1520} h={840} n={34} o={0.5} />
      {/* Pip's hand entering from bottom-left waving in front of Mo's frozen face */}
      <g filter="url(#rimBlueL)">
        <Sleeve d={`M ${waveX - 40} ${waveY + 40} Q ${waveX - 240} ${waveY + 260} -220 1180`} w={86} look={PIP} />
        <Mitt x={waveX} y={waveY} rot={-22} s={4.1} look={PIP} />
      </g>
      <Foreground blur={14}>
        <path d="M 1560 1180 Q 1620 820 1840 760 L 2140 760 L 2140 1240 Z" fill="#060812" />
      </Foreground>
    </g>
  );
};

// ---------- S8: wide, rooftop: title card over frozen city & birds ----------
export const S8: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 960, y: 820 - LEG_LEN * 0.62, scale: 0.62, yaw: 0.2, look: 0.4, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } } },
    { f: 24, p: { yaw: 0, headTilt: -3 } },
  ]);
  return (
    <g>
      <g transform={camT(960, kf(t, [[0, 520], [len, 550]]), kf(t, [[0, 1.0], [len, 1.08]]))}>
        <Rooftop t={120} sunX={960} sunY={650} cityLit={1.3} />
        <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [18, 'happy']]) }} shadow={0.6} rimId="rimR" />
      </g>
      <TitleCard t={t} lines={['WHAT IF YOU COULD', 'PAUSE EVERYONE ELSE?']} accent="PAUSE" accentT={36} y={165} size={96} />
    </g>
  );
};

// ---------- S9: low angle, rooftop: "Bilkul kamaal, hai na?" ----------
export const S9: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 920, y: 790, scale: 1.82, yaw: 0.16, squash: 0.06, armL: { a: 40, b: 14 }, armR: { a: 44, b: 16 } } },
    { f: 6, p: { squash: 0.08, armL: { a: 28, b: 20 }, armR: { a: 32, b: 20 } } },
    { f: 16, p: { squash: -0.05, armL: { a: 156, b: 8 }, armR: { a: 160, b: 10 }, headTilt: -3 }, ease: easeOut },
    { f: 24, p: { squash: 0, armL: { a: 148, b: 12 }, armR: { a: 152, b: 12 } } },
  ]);
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.05]]))}>
      <Rooftop t={120} sunX={1080} sunY={510} cityLit={1.3} low={260} />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'happy']]) }} shadow={0} rimId="rimR" />
      <Sparkle x={620} y={370} t={t - 2} s={1.5} />
      <Sparkle x={1270} y={310} t={t - 10} s={1.2} />
      <Sparkle x={1180} y={620} t={t - 18} s={1.0} />
    </g>
  );
};

// ---------- S10: schematic: air molecules at 500 m/s (20 C) ----------
const MOLECULES: [number, number, number, number][] = [
  [360, 610, 160, -90],
  [640, 740, 180, 60],
  [960, 630, -170, -70],
  [1260, 720, 175, -80],
  [1520, 600, -150, 90],
  [790, 580, 140, 85],
];
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const freeze = clamp((t - 88) / 14);
  const move = (1 - freeze) * t;
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}>
      <Schematic t={t * (1 - freeze)} id="peSch10" />
      <SchLabel x={960} y={165} t={t - 4} text="AIR MOLECULES AT 20°C" size={42} color={SCH.dim} />
      <CountUp x={960} y={335} t={t - 8} to={500} dur={42} size={156} suffix=" m/s" />
      <SchLabel x={960} y={425} t={t - 34} text="1,800 KM/H  ·  SOUND: 343 M/S" size={38} color={SCH.line} />
      <DrawOn d="M 180 510 L 1740 510" t={t - 10} dur={16} color={SCH.dim} width={3} />
      {MOLECULES.map(([mx, my, dx, dy], i) => {
        const px = mx + Math.sin(move * 0.16 + i * 1.3) * 32;
        const py = my + Math.cos(move * 0.14 + i * 0.9) * 24;
        const col = freeze > 0.5 ? '#FF5A4A' : i % 2 ? SCH.live : '#7FD4FF';
        return (
          <g key={i}>
            <Arrow x0={px} y0={py} x1={px + dx * 0.65} y1={py + dy * 0.65} t={t - 12 - i * 4} dur={10} color={col} bend={0.08} />
            <circle cx={px} cy={py} r={18} fill={col} opacity={0.9} />
            <circle cx={px - 10} cy={py - 10} r={10} fill="#F6EFE3" opacity={0.45} />
          </g>
        );
      })}
      <SchLabel x={960} y={965} t={t - 52} text="KINETIC THEORY  /  OPENSTAX PHYSICS" size={26} color={SCH.dim} />
    </g>
  );
};

// ---------- S11: close-up, rooftop red turn: air freezes to 0 m/s, O2 & LIGHT: 0, Pip shocked ----------
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const red = easeOut(clamp(t / 12));
  const blk = clamp((t - 4) / 22);
  const lout = clamp((t - 6) / 20);
  const pose = poseAt(t, [
    { f: 0, p: { x: 820, y: 900, scale: 2.25, yaw: -0.25, look: 0.7, armL: { a: 54, b: -48 }, armR: { a: 58, b: -50 }, tilt: 4 } },
    { f: 16, p: { headTilt: -5, tilt: 7, armL: { a: 64, b: -64 }, armR: { a: 66, b: -66 } }, ease: easeOut },
    { f: len, p: { headTilt: -3 } },
  ]);
  return (
    <g transform={camT(kf(t, [[0, 940], [len, 900]]), kf(t, [[0, 540], [len, 490]]), kf(t, [[0, 1.0], [len, 1.18]]))}>
      <Rooftop t={120} sunX={1200} sunY={480} red={red} blackout={blk} lightsOut={lout} cityLit={2.2} low={260} />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'worried'], [12, 'shock']]) }} shadow={0} rimId="rimRed" />
      <Tag x={1380} y={320} t={t - 8} text="O2: 0" w={290} mark="x" markT={8} />
      <Tag x={1380} y={450} t={t - 16} text="LIGHT: 0" w={330} mark="x" markT={8} />
      <text x={1380} y={560} textAnchor="middle" fontFamily={FONT.ui} fontSize={32} fill="#FF6B5A" opacity={backOut(clamp((t - 20) / 8))}>
        AIR: 0 M/S
      </text>
    </g>
  );
};

// ---------- S12: over-the-shoulder, rooftop red: over Pip's shoulder, Suit steps forward on the far edge ----------
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const stepX = kf(t, [[0, 1270], [len, 1140]], easeOut);
  const swing = Math.sin(t * 0.45) * 18;
  const suitPose = {
    ...basePose,
    x: stepX,
    y: 735,
    scale: 0.6,
    facing: -1 as const,
    yaw: -0.65,
    look: -0.8,
    legL: { a: 14 + swing, b: -10 },
    legR: { a: -14 - swing, b: -8 },
    armL: { a: -10 - swing * 0.5, b: -8 },
    armR: { a: 12 + swing * 0.5, b: -8 },
    expr: 'smug' as const,
    glint: 1,
    glintColor: AMBER,
  };
  return (
    <g transform={camT(kf(t, [[0, 980], [len, 1020]]), 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
      <Rooftop t={120} sunX={1160} sunY={520} red={1} blackout={1} cityLit={2.2} />
      <Hero look={SUIT} pose={suitPose} rimId="rimRed" shadow={0.6} />
      <Foreground blur={4}>
        <PipBack x={450} y={760} s={1.26} rimColor="#FF5A4A" />
      </Foreground>
    </g>
  );
};

// ---------- S13: extreme close-up, rooftop red: Suit eyes glowing amber, steps closer, cut to black ----------
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  if (t >= 35) return <rect x={-400} y={-400} width={2720} height={1880} fill="#000" />;
  const suitPose = poseAt(t, [
    { f: 0, p: { x: 960, y: 1120, scale: 3.05, yaw: 0.1, look: 0, headTilt: -4, armL: { a: 10, b: -6 }, armR: { a: 10, b: -6 } } },
    { f: 31, p: { scale: 3.3, headTilt: 2 }, ease: easeOut },
  ]);
  return (
    <g transform={camT(960, 520, kf(t, [[0, 1.0], [34, 1.12]]))}>
      <g filter="url(#blur16)">
        <Rooftop t={120} sunX={1180} sunY={480} red={1} blackout={1} cityLit={2.2} low={240} />
      </g>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#090308" opacity={0.45} />
      <Hero look={SUIT} pose={{ ...suitPose, expr: 'smug', glint: 1, glintColor: AMBER }} rimId="rimRed" shadow={0} />
      <Foreground blur={16}>
        <rect x={-400} y={920} width={2720} height={400} fill="#050206" />
      </Foreground>
    </g>
  );
};
