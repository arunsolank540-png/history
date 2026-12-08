import React from 'react';
import {
  Hero, Look, Pose, basePose, poseAt, faceAt, kf, clamp, lerp, easeOut, backOut, camT, LOOKS, LEG_LEN, joints, toWorld, reachAngle,
  Kitchen, KitchenIsland, KITCHEN, islandTop, stand, Tabletop,
  Classroom, SchoolDesk, Kid, KIDS,
  Lounge, LOUNGE,
  Bedroom, BedDuvet, bedSit,
  Study, Desk,
  Apartments, winBox,
  Stairwell, Banister, hipGround,
  Rooftop,
  Schematic, SCH, DrawOn, Arrow, SchLabel, CountUp,
  Cookie, CookieTop, Plate, PlateTop, Mug, Paper, PaperStack, BookTower, AlarmClock, Cat, GamePad,
  Foreground, Glow, LightVeil, Dust, FocusRings, Sparkle, FloatLabel, Tag, TitleCard, Dial, Gauge, FONT, ShotProps,
} from '../../engine';

const PIP = LOOKS.pipHood;
const MOM = LOOKS.mom;
const MO = LOOKS.mo;
const SIS = LOOKS.sis;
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

// ---------- S1: medium, kitchen: Mom reaches for cookie, Pip watches ----------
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
      <Kitchen t={t + 20} id="pefK1" veil={0.44} />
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

// ---------- S2: macro insert, top-down over plate: Mom's hand freezes, Pip snatches cookie ----------
export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const grab = t >= 6;
  const hand = {
    x: kf(t, [[0, 1460], [6, 980], [8, 980], [13, 1320]], easeOut),
    y: kf(t, [[0, 220], [6, 490], [8, 490], [13, 250]], easeOut),
  };
  const cookiePos = grab ? { x: hand.x - 36, y: hand.y + 34 } : { x: 960, y: 500 };
  return (
    <g transform={camT(960, 520, kf(t, [[0, 1.0], [len, 1.06]]))}>
      <Tabletop edge={930} wood="#A89C8A" grain="#968A78" lip="#8E8474" kind="stone" floor="#2C2A30" floorLines="#232127" />
      <LightVeil id="pefS2v" lights={[[960, 460, 760]]} o={0.55} />
      <Glow x={960} y={420} r={620} o={0.34} />
      <circle cx={1480} cy={690} r={88} fill="#C9D6DE" opacity={0.85} />
      <circle cx={1480} cy={690} r={70} fill="#F6F4EE" />
      <circle cx={420} cy={230} r={98} fill="#B98A5A" />
      <circle cx={420} cy={230} r={78} fill="#8A5A3A" />
      <PlateTop x={960} y={500} r={240} />
      <g filter="url(#rimL)">
        <Sleeve d="M 650 540 Q 430 620 120 740" w={92} look={{ ...MOM, limb: MOM.jacket }} />
        <Mitt x={655} y={536} rot={70} s={4.2} look={MOM} side={-1} />
      </g>
      <CookieTop x={cookiePos.x} y={cookiePos.y} r={96} rot={grab ? 14 : -8} />
      <g filter="url(#rimR)">
        <Sleeve d={`M ${hand.x + 50} ${hand.y - 40} Q ${hand.x + 190} ${hand.y - 210} ${hand.x + 420} -320`} w={98} look={PIP} />
        <Mitt x={hand.x} y={hand.y} rot={42} s={4.5} look={PIP} />
      </g>
      <Sparkle x={960} y={500} t={t - 6} s={1.5} />
    </g>
  );
};

// ---------- S3: close-up, kitchen: Pip eats cookie while Mom stays frozen ----------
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
          <Kitchen t={50} id="pefK3b" veil={0.48} />
          <Hero look={MOM} pose={momPose} rimId="rimL" shadow={0} />
          <KitchenIsland />
          <Plate x={S1_COOKIE.x} y={S1_COOKIE.y} s={0.72} />
        </g>
      </g>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#080610" opacity={0.22} />
      <Hero look={PIP} pose={{ ...pipPose, ...faceAt(t, [[0, 'smug'], [10, 'happy']]) }} rimId="rimR" shadow={0} />
      <g filter="url(#rimR)">
        <Sleeve d={`M 835 810 Q 950 865 ${ck.x + 28} ${ck.y + 24}`} w={46} look={PIP} />
      </g>
      <Cookie x={ck.x} y={ck.y} s={2.1} rot={-12} bite={t >= 8 ? 0.8 : 0} seed={3} />
      <Mitt x={ck.x + 28} y={ck.y + 18} rot={-36} s={2.3} look={PIP} />
      <Sparkle x={1020} y={470} t={t - 8} s={1.6} />
    </g>
  );
};

// ---------- S4: wide OTS, classroom ----------
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const pipPose = poseAt(t, [
    { f: 0, p: { x: 1240, y: 760, scale: 1.0, yaw: -0.45, look: -0.7, armL: { a: 30, b: -20 }, armR: { a: 28, b: -18 } } },
    { f: 14, p: { tilt: -4, headTilt: -5 } },
  ]);
  const leftSecs = Math.max(0, 2 - Math.floor(t / 12));
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}>
      <Classroom t={t + 40} id="pefCls4" wrong />
      <Hero look={PIP} pose={{ ...pipPose, ...faceAt(t, [[0, 'worried'], [12, 'oops']]) }} rimId="rimL" shadow={0.7} />
      <SchoolDesk x={1220} />
      <Dial x={1700} y={140} p={1 - clamp(t / 28)} readout={`00:0${leftSecs}`} />
      <Foreground blur={12}>
        <Kid x={300} y={1320} s={3.1} look={KIDS[2]} />
      </Foreground>
    </g>
  );
};

// ---------- S5: medium close-up, classroom: frozen class behind, Pip holds A+ & 56 check ----------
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
          <Classroom t={80} id="pefCls5b" solved={t >= 8} />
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

// ---------- S6: wide, lounge at night: Mo laughing ----------
const MO_SEAT = LOUNGE.P(0.84, 0.72, 0.46);
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const moPose = poseAt(t, [
    { f: 0, p: { x: MO_SEAT.x - 16, y: MO_SEAT.y + 10, scale: 0.92, facing: -1, yaw: -0.75, look: -0.6, legL: { a: 76, b: -76 }, legR: { a: 84, b: -84 }, armL: { a: 24, b: 48 }, armR: { a: 14, b: -6 }, tilt: -4 } },
    { f: 14, p: { tilt: 5, headTilt: 6, armL: { a: 32, b: 54 } } },
    { f: 30, p: { tilt: -3, headTilt: -3, armL: { a: 26, b: 48 } } },
  ]);
  const mugP = toWorld(moPose, joints(moPose).armL.end);
  const pipSt = stand(LOUNGE, 0.34, 0.44);
  const pipPose = { ...basePose, x: pipSt.x, y: pipSt.y, scale: pipSt.scale, yaw: 0.65, look: 0.85, armR: { a: 28, b: -16 } };
  return (
    <g transform={camT(960, 540, kf(t, [[0, 0.96], [len, 1.03]]))}>
      <Lounge t={t + 30} id="pefLng6" veil={0.38} tv={0.75} />
      <Hero look={PIP} pose={{ ...pipPose, ...faceAt(t, [[0, 'neutral'], [18, 'smug']]) }} rimId="rimBlueL" shadow={0} />
      <Hero look={MO} pose={{ ...moPose, ...faceAt(t, [[0, 'happy']]) }} rimId="rimBlue" shadow={0} />
      <Mug x={mugP.x - 10} y={mugP.y + 22} rot={-18} steam={1} f={t} />
    </g>
  );
};

// ---------- S7: close-up, lounge: Mo frozen mid-laugh with mug floating, Pip waves ----------
export const S7: React.FC<ShotProps> = ({ t, len }) => {
  const moPose = { ...basePose, x: 1180, y: 1030, scale: 2.75, yaw: -0.45, look: -0.3, tilt: 5, headTilt: 6, armL: { a: 48, b: 22 }, expr: 'happy' as const, blink: 0 };
  const waveX = kf(t, [[0, 420], [10, 760], [18, 660], [30, 790], [42, 650], [54, 780]], easeOut);
  const waveY = kf(t, [[0, 760], [10, 520], [18, 490], [30, 535], [42, 495], [54, 530]], easeOut);
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
      <g filter="url(#blur16)">
        <g transform={camT(1020, 520, 1.48)}>
          <Lounge t={44} id="pefLng7b" veil={0.44} tv={0.75} />
        </g>
      </g>
      <Glow x={320} y={420} r={820} kind="cool" o={0.45} />
      <Hero look={MO} pose={moPose} rimId="rimBlueL" shadow={0} />
      <g transform="translate(860 760) scale(1.65)">
        <Mug x={0} y={0} rot={-36} steam={0} f={44} />
      </g>
      <Dust t={44} seed={19} x0={200} y0={120} w={1520} h={840} n={34} o={0.5} />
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

// ---------- S8: wide, rooftop: Title Card ----------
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

// ---------- S9: macro insert, bedroom nightstand: Tuesday 07:00 alarm buzzing ----------
export const S9: React.FC<ShotProps> = ({ t, len }) => {
  const ring = Math.sin(t * 2.8) * 5;
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
      <g filter="url(#blur6)">
        <g transform={camT(980, 560, 1.5)}>
          <Bedroom t={t + 20} id="pefBed9a" clock="07:00" crossed={0} veil={0.5} />
        </g>
      </g>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#080710" opacity={0.35} />
      <rect x={-200} y={760} width={2320} height={500} fill="#362830" />
      <rect x={-200} y={760} width={2320} height={8} fill="#FFB46A" opacity={0.45} />
      <Glow x={1260} y={420} r={620} o={0.5} />
      <g transform={`translate(${960 + ring} 765) scale(2.8)`}>
        <AlarmClock x={0} y={0} s={1} text="07:00" on={1} />
      </g>
      {[1, -1].map((sd) => (
        <g key={sd} stroke="#FF8A3D" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.4 + 0.5 * Math.abs(Math.sin(t * 0.5))}>
          <path d={`M ${960 + sd * 390} 500 q ${sd * 40} 90 0 180`} />
          <path d={`M ${960 + sd * 450} 460 q ${sd * 55} 130 0 260`} />
        </g>
      ))}
    </g>
  );
};

// ---------- S10: medium, bedroom: Pip sits up in bed, snaps PAUSE at t=26, dust/clock freeze ----------
const BED_SIT = bedSit(0.24);
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const paused = t >= 26;
  const pose = poseAt(t, [
    { f: 0, p: { x: BED_SIT.x, y: BED_SIT.y, scale: BED_SIT.scale, yaw: 0.4, look: 0.6, armL: { a: 16, b: -8 }, armR: { a: 18, b: -8 } } },
    { f: 18, p: { armR: { a: 74, b: -14 }, handR: 'point', tilt: 5 }, ease: easeOut },
    { f: 26, p: { armR: { a: 84, b: -6 }, headTilt: 3 } },
    { f: len, p: { armR: { a: 78, b: -8 } } },
  ]);
  return (
    <g transform={camT(kf(t, [[0, 860], [len, 900]]), 540, kf(t, [[0, 1.25], [len, 1.38]]))}>
      <Bedroom t={paused ? 26 : t} id="pefBed10" duvet={false} clock="07:00" crossed={0} veil={0.44} />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'tired'], [26, 'shock'], [46, 'smug']]), glint: paused ? 1 : 0, glintColor: CYAN }} rimId="rimR" shadow={0} />
      <BedDuvet from={0.14} knees={0.8} kneeU={0.23} />
      <FocusRings x={BED_SIT.x + 20} y={BED_SIT.y - 170 * BED_SIT.scale} t={t - 26} color={CYAN} />
      <Foreground blur={10}>
        <path d="M 1520 1200 Q 1580 780 1820 740 L 2140 740 L 2140 1200 Z" fill="#0B0914" />
      </Foreground>
    </g>
  );
};

// ---------- S11: wide, study: mug frozen mid-fall beside desk, cat frozen, Pip walks past freely ----------
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const pipX = kf(t, [[0, 310], [len, 940]]);
  const phase = t * 0.45;
  const pose = poseAt(t, [
    { f: 0, p: { x: pipX, y: 740, scale: 0.92, yaw: 0.55, look: 0.7, armL: { a: Math.sin(phase) * 20, b: -10 }, armR: { a: -Math.sin(phase) * 20, b: -10 }, legL: { a: Math.sin(phase) * 24, b: -12 }, legR: { a: -Math.sin(phase) * 24, b: -12 } } },
  ]);
  return (
    <g transform={camT(960, 540, kf(t, [[0, 0.94], [len, 1.0]]))}>
      <Study t={60} id="pefStd11" veil={0.32} />
      <Desk x0={620} x1={1340} y={700} />
      {/* coffee mug frozen mid-air falling off desk */}
      <Mug x={1410} y={795} rot={54} steam={0} f={60} />
      <Cat x={770} y={700} mood="alert" f={60} />
      <Hero look={PIP} pose={{ ...pose, expr: 'smug' }} rimId="rimR" shadow={0.6} />
    </g>
  );
};

// ---------- S12: schematic: +2H / DAY -> 730 FREE HOURS / YEAR ----------
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}>
    <Schematic t={t} id="pefSch12" />
    <SchLabel x={960} y={180} t={t - 2} text="2 HOURS / DAY SAVED  ×  365 DAYS" size={38} color={SCH.dim} />
    <CountUp x={960} y={365} t={t - 6} to={730} dur={32} size={172} suffix=" HRS" />
    <SchLabel x={960} y={460} t={t - 26} text="FREE TIME EVERY YEAR" size={44} color={SCH.line} />
    <DrawOn d="M 280 550 L 1640 550" t={t - 6} dur={14} color={SCH.dim} width={3} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <g key={i} transform={`translate(${410 + i * 182} 720)`}>
        <DrawOn d="M -56 -56 L 56 -56 L 56 56 L -56 56 Z" t={t - 10 - i * 3} dur={7} color={SCH.live} width={4} />
        <SchLabel x={0} y={14} t={t - 14 - i * 3} text="+2H" size={34} color={SCH.live} />
      </g>
    ))}
  </g>
);

// ---------- S13: medium, study: towering books, finished stack, controller, Pip leaning back cool ----------
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 960, y: 712, scale: 1.0, yaw: 0.25, look: 0.4, armL: { a: 45, b: 30 }, armR: { a: 45, b: 30 }, tilt: 4 } },
    { f: 24, p: { tilt: 8, headTilt: -4 } },
  ]);
  return (
    <g transform={camT(960, 560, kf(t, [[0, 1.38], [len, 1.48]]))}>
      <Study t={t + 120} id="pefStd13" veil={0.4} />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'cool']]) }} rimId="rimR" shadow={0} />
      <Desk x0={560} x1={1360} y={700} />
      <BookTower x={680} y={696} n={8} s={0.95} />
      <PaperStack x={1230} y={696} n={12} w={190} />
      <GamePad x={990} y={670} s={0.72} rot={-5} />
      <Sparkle x={780} y={440} t={t - 6} s={1.3} />
      <Sparkle x={1140} y={460} t={t - 14} s={1.1} />
    </g>
  );
};

// ---------- S14: low angle, rooftop: celebratory +730H ----------
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 920, y: 790, scale: 1.82, yaw: 0.16, squash: 0.06, armL: { a: 40, b: 14 }, armR: { a: 44, b: 16 } } },
    { f: 16, p: { squash: -0.05, armL: { a: 156, b: 8 }, armR: { a: 160, b: 10 }, headTilt: -3 }, ease: easeOut },
    { f: 28, p: { squash: 0, armL: { a: 148, b: 12 }, armR: { a: 152, b: 12 } } },
  ]);
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.05]]))}>
      <Rooftop t={120} sunX={1080} sunY={510} cityLit={1.3} low={260} />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'happy']]) }} shadow={0} rimId="rimR" />
      <FloatLabel x={1250} y={375} t={t - 8} text="+730H" size={94} />
      <Sparkle x={610} y={365} t={t - 4} s={1.4} />
      <Sparkle x={1440} y={240} t={t - 14} s={1.2} />
    </g>
  );
};

// ---------- S15: close-up, rooftop: Pip stops smiling as shadow crosses face ----------
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 920, y: 1020, scale: 2.6, yaw: 0.25, look: 0.4, headTilt: 0 } },
    { f: 16, p: { look: 0.9, headTilt: -4 } },
  ]);
  return (
    <g transform={camT(940, 520, kf(t, [[0, 1.0], [len, 1.08]]))}>
      <g filter="url(#blur16)">
        <Rooftop t={120} sunX={1160} sunY={500} red={clamp(t / 34) * 0.45} low={250} />
      </g>
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [12, 'worried']]) }} shadow={0} rimId="rimR" />
    </g>
  );
};

// ---------- S16: schematic: air molecules 500 m/s at 20 C ----------
const MOLECULES: [number, number, number, number][] = [
  [360, 620, 160, -90],
  [640, 820, 180, 60],
  [960, 660, -170, -70],
  [1260, 800, 175, -80],
  [1520, 600, -150, 90],
  [790, 580, 140, 85],
];
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}>
    <Schematic t={t} id="pefSch16" />
    <SchLabel x={960} y={165} t={t - 4} text="AIR MOLECULES AT 20°C" size={42} color={SCH.dim} />
    <CountUp x={960} y={335} t={t - 6} to={500} dur={38} size={156} suffix=" m/s" />
    <SchLabel x={960} y={425} t={t - 30} text="1,800 KM/H  ·  KINETIC SPEED" size={38} color={SCH.line} />
    <DrawOn d="M 180 510 L 1740 510" t={t - 10} dur={16} color={SCH.dim} width={3} />
    {MOLECULES.map(([mx, my, dx, dy], i) => {
      const px = mx + Math.sin(t * 0.16 + i * 1.3) * 32;
      const py = my + Math.cos(t * 0.14 + i * 0.9) * 24;
      const col = i % 2 ? SCH.live : '#7FD4FF';
      return (
        <g key={i}>
          <Arrow x0={px} y0={py} x1={px + dx * 0.65} y1={py + dy * 0.65} t={t - 10 - i * 4} dur={10} color={col} bend={0.08} />
          <circle cx={px} cy={py} r={18} fill={col} opacity={0.9} />
          <circle cx={px - 10} cy={py - 10} r={10} fill="#F6EFE3" opacity={0.45} />
        </g>
      );
    })}
    <SchLabel x={960} y={965} t={t - 44} text="OPENSTAX PHYSICS  /  KINETIC THEORY" size={26} color={SCH.dim} />
  </g>
);

// ---------- S17: schematic zoomed panel: sound 343 m/s snaps flat to 0 DB ----------
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const flat = clamp((t - 18) / 10);
  const amp = (1 - flat) * 140;
  let wave = 'M 220 620';
  for (let x = 220; x <= 1700; x += 20) {
    const y = 620 + Math.sin((x - 220) * 0.025 - t * 0.35) * amp;
    wave += ` L ${x} ${y.toFixed(1)}`;
  }
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.05], [len, 1.12]]))}>
      <Schematic t={t * (1 - flat)} id="pefSch17" />
      <rect x={160} y={140} width={1600} height={800} rx={24} fill="#0B1322" opacity={0.75} stroke={flat > 0.5 ? '#FF5A4A' : SCH.live} strokeWidth={4} />
      <SchLabel x={960} y={240} t={t - 2} text={flat > 0.5 ? 'SOUND WAVES LOCKED' : 'SPEED OF SOUND (20°C)'} size={42} color={flat > 0.5 ? '#FF5A4A' : SCH.dim} />
      <text x={960} y={390} textAnchor="middle" fontFamily={FONT.ui} fontSize={140} fill={flat > 0.5 ? '#FF5A4A' : SCH.live}>
        {flat > 0.5 ? '0 DB' : '343 M/S'}
      </text>
      <path d={wave} stroke={flat > 0.5 ? '#FF5A4A' : '#7FD4FF'} strokeWidth={9} fill="none" strokeLinecap="round" />
      <SchLabel x={960} y={840} t={t - 26} text="AIR LOCKED  →  SOLID WALL" size={38} color="#FF5A4A" />
    </g>
  );
};

// ---------- S18: medium, rooftop red: Pip pushes against locked red air-molecule wall ----------
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const push = Math.sin(t * 0.45) * 3;
  const pose = poseAt(t, [
    { f: 0, p: { x: 750, y: 780, scale: 1.35, yaw: 0.75, look: 0.8, tilt: 12, armL: { a: 76, b: -10 }, armR: { a: 84, b: -8 } } },
    { f: 18, p: { x: 800 + push, tilt: 18, armL: { a: 88, b: -4 }, armR: { a: 92, b: -4 } }, ease: easeOut },
    { f: 52, p: { x: 814 + push, tilt: 22, armL: { a: 92, b: -2 }, armR: { a: 96, b: -2 } } },
    { f: 86, p: { x: 730, tilt: -6, armL: { a: 44, b: -26 }, armR: { a: 50, b: -28 }, headTilt: -5 }, ease: easeOut },
  ]);
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
      <Rooftop t={120} sunX={1240} sunY={500} red={1} blackout={0.5} cityLit={2.0} />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'worried'], [16, 'shock']]) }} rimId="rimRed" shadow={0.6} />
      {/* frozen invisible air-molecule wall glowing crimson where Pip hits */}
      <line x1={1020} y1={140} x2={1020} y2={920} stroke="#FF4A4A" strokeWidth={8} strokeDasharray="18 14" opacity={0.85} />
      <Glow x={1020} y={540} r={340} kind="red" o={0.45} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={1045 + (i % 2) * 36} cy={320 + i * 95} r={14} fill="#FF6B5A" stroke="#FFD0C4" strokeWidth={3} opacity={0.9} />
      ))}
      <Tag x={1350} y={360} t={t - 8} text="AIR: WALL" w={350} mark="x" markT={14} />
    </g>
  );
};

// ---------- S19: close-up, rooftop red: O2: 0, LIGHT: 0, city lights out ----------
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 820, y: 900, scale: 2.25, yaw: -0.25, look: 0.7, armL: { a: 54, b: -48 }, armR: { a: 58, b: -50 }, tilt: 4 } },
    { f: 16, p: { headTilt: -5, tilt: 7, armL: { a: 64, b: -64 }, armR: { a: 66, b: -66 } }, ease: easeOut },
  ]);
  return (
    <g transform={camT(kf(t, [[0, 940], [len, 900]]), kf(t, [[0, 540], [len, 490]]), kf(t, [[0, 1.0], [len, 1.18]]))}>
      <Rooftop t={120} sunX={1200} sunY={480} red={1} blackout={clamp(t / 22)} lightsOut={clamp(t / 20)} cityLit={2.2} low={260} />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'worried'], [10, 'shock']]) }} shadow={0} rimId="rimRed" />
      <Tag x={1380} y={320} t={t - 6} text="O2: 0" w={290} mark="x" markT={8} />
      <Tag x={1380} y={450} t={t - 14} text="LIGHT: 0" w={330} mark="x" markT={8} />
      <text x={1380} y={560} textAnchor="middle" fontFamily={FONT.ui} fontSize={32} fill="#FF6B5A" opacity={backOut(clamp((t - 18) / 8))}>
        AIR: 0 M/S
      </text>
    </g>
  );
};

// ---------- S20: extreme close-up, rooftop red: Pip's terrified eyes ----------
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 480, kf(t, [[0, 1.0], [len, 1.1]]))}>
    <g filter="url(#blur16)">
      <Rooftop t={120} sunX={1100} sunY={480} red={1} blackout={1} cityLit={2.0} low={240} />
    </g>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#090308" opacity={0.35} />
    <Hero look={PIP} pose={{ ...basePose, x: 960, y: 1220, scale: 3.8, yaw: 0.08, expr: 'shock', glint: 0 }} shadow={0} rimId="rimRed" />
  </g>
);

// ---------- S21: over-the-shoulder, apartments: block dark at night ----------
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <g transform={camT(kf(t, [[0, 1080], [len, 1120]]), 430, kf(t, [[0, 1.02], [len, 1.09]]))}>
      <Apartments t={120} id="pefApt21" seed={16} wall="#25263E" level={(c, r) => (c === 3 && r === 1 ? 0.9 : 0)} cold={[3, 1]} others={1} />
    </g>
    {/* Bedroom window casing + center mullion + sill */}
    <g>
      <rect x={950} y={0} width={22} height={1000} fill="#1C1514" opacity={0.78} />
      <rect x={0} y={0} width={1920} height={48} fill="#181211" />
      <rect x={0} y={992} width={1920} height={88} fill="#251C1B" />
      <rect x={0} y={992} width={1920} height={7} fill="#463632" />
      <rect x={0} y={0} width={68} height={1080} fill="#181211" />
      <rect x={1852} y={0} width={68} height={1080} fill="#181211" />
    </g>
    <Foreground blur={3}>
      <PipBack x={450} y={760} s={1.24} />
    </Foreground>
  </g>
);

// ---------- S22: wide, rooftop red: across the frozen roof, Suit stands unpaused ----------
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const suitPose = { ...basePose, x: 1180, y: 740, scale: 0.62, facing: -1 as const, yaw: -0.5, look: -0.8, expr: 'smug' as const, glint: 1, glintColor: AMBER };
  return (
    <g transform={camT(kf(t, [[0, 960], [len, 1020]]), 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
      <Rooftop t={120} sunX={1160} sunY={520} red={1} blackout={1} cityLit={2.2} />
      <Hero look={SUIT} pose={suitPose} rimId="rimRed" shadow={0.6} />
      <Foreground blur={4}>
        <PipBack x={440} y={760} s={1.25} rimColor="#FF5A4A" />
      </Foreground>
    </g>
  );
};

// ---------- S23: close-up, rooftop red: Suit turns head, amber eyes glowing ----------
export const S23: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 960, y: 1100, scale: 2.85, yaw: -0.4, look: -0.6, headTilt: -3 } },
    { f: 24, p: { yaw: 0.05, look: 0, headTilt: 2 }, ease: easeOut },
  ]);
  return (
    <g transform={camT(960, 520, kf(t, [[0, 1.0], [len, 1.1]]))}>
      <g filter="url(#blur16)">
        <Rooftop t={120} sunX={1180} sunY={480} red={1} blackout={1} cityLit={2.2} low={240} />
      </g>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#090308" opacity={0.42} />
      <Hero look={SUIT} pose={{ ...pose, expr: 'smug', glint: 1, glintColor: AMBER }} rimId="rimRed" shadow={0} />
    </g>
  );
};

// ---------- S24: wide, stairwell: Sis frozen mid-slip tumbling down the stairs ----------
export const S24: React.FC<ShotProps> = ({ t, len }) => {
  const sisPose: Pose = {
    ...basePose,
    x: 1020,
    y: hipGround(1020) - 96,
    scale: 0.68,
    facing: 1,
    yaw: 0.65,
    tilt: 38,
    spin: -22,
    armL: { a: 120, b: 20 },
    armR: { a: -110, b: -24 },
    legL: { a: 45, b: -30 },
    legR: { a: -25, b: -50 },
    expr: 'shock',
    look: 0.6,
  };
  return (
    <g transform={camT(960, 540, kf(t, [[0, 0.96], [len, 1.02]]))}>
      <Stairwell t={120} id="pefStw24" />
      <Hero look={SIS} pose={sisPose} rimId="rimR" shadow={0} />
      <Banister />
    </g>
  );
};

// ---------- S25: close-up, stairwell: Sis frozen mid-fall in shock ----------
export const S25: React.FC<ShotProps> = ({ t, len }) => {
  const sisPose: Pose = {
    ...basePose,
    x: 960,
    y: 800,
    scale: 1.9,
    yaw: 0.45,
    tilt: 24,
    spin: -14,
    armL: { a: 135, b: 18 },
    armR: { a: 72, b: -24 },
    legL: { a: 38, b: -28 },
    legR: { a: -22, b: -44 },
    expr: 'shock',
    look: 0.7,
  };
  return (
    <g transform={camT(960, 560, kf(t, [[0, 1.0], [len, 1.1]]))}>
      <g filter="url(#blur6)">
        <g transform={camT(1020, 580, 1.4)}>
          <Stairwell t={120} id="pefStw25b" />
        </g>
      </g>
      <Hero look={SIS} pose={sisPose} rimId="rimR" shadow={0} />
    </g>
  );
};

// ---------- S26: macro insert, HUD: pause dial & PAUSE STABILITY hitting red danger ----------
export const S26: React.FC<ShotProps> = ({ t, len }) => {
  const p = kf(t, [[0, 0.76], [24, 0.96]], easeOut);
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
      <g filter="url(#blur16)">
        <Stairwell t={120} id="pefStw26b" />
      </g>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#08040E" opacity={0.68} />
      <Glow x={960} y={540} r={600} kind="red" o={0.55} />
      <g transform="translate(960 390) scale(1.85) translate(-1720 -140)">
        <Dial p={1 - p * 0.8} readout="00:01" />
      </g>
      <g transform="translate(960 735) scale(1.42) translate(-310 0)">
        <Gauge x={0} y={0} w={620} p={p} label="PAUSE STABILITY · CRITICAL" danger={0.75} />
      </g>
    </g>
  );
};

// ---------- S27: medium, stairwell upper landing: Suit steps through open doorway behind Pip ----------
export const S27: React.FC<ShotProps> = ({ t, len }) => {
  const stepX = kf(t, [[0, 150], [len, 390]], easeOut);
  const swing = Math.sin(t * 0.45) * 18;
  const suitPose: Pose = {
    ...basePose,
    x: stepX,
    y: 420 - LEG_LEN * 0.72,
    scale: 0.72,
    facing: 1,
    yaw: 0.65,
    look: 0.8,
    legL: { a: 14 + swing, b: -10 },
    legR: { a: -14 - swing, b: -8 },
    armL: { a: -10 - swing * 0.4, b: -8 },
    armR: { a: 12 + swing * 0.4, b: -8 },
    expr: 'smug',
    glint: 1,
    glintColor: AMBER,
  };
  const pipPose: Pose = { ...basePose, x: 780, y: hipGround(780) - LEG_LEN * 0.82, scale: 0.82, yaw: -0.65, look: -0.9, expr: 'shock' };
  return (
    <g transform={camT(560, 420, kf(t, [[0, 1.32], [len, 1.42]]))}>
      <Stairwell t={120} id="pefStw27" />
      <Hero look={SUIT} pose={suitPose} rimId="rimRed" shadow={0.6} />
      <Hero look={PIP} pose={pipPose} rimId="rimR" shadow={0.6} />
      <Banister />
    </g>
  );
};

// ---------- S28: close-up, stairwell: Pip torn between Suit and Sis ----------
export const S28: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 960, y: 1020, scale: 2.45, yaw: -0.4, look: -0.7, headTilt: -4 } },
    { f: 22, p: { yaw: 0.45, look: 0.8, headTilt: 4 }, ease: easeOut },
  ]);
  return (
    <g transform={camT(960, 520, kf(t, [[0, 1.0], [len, 1.1]]))}>
      <g filter="url(#blur16)">
        <Stairwell t={120} id="pefStw28b" />
      </g>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#14040C" opacity={0.38} />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'shock'], [24, 'worried']]) }} rimId="rimRed" shadow={0} />
      <Foreground blur={12}>
        <path d="M 1520 1180 L 1820 760 L 2140 760 L 2140 1220 Z" fill="#120E18" />
      </Foreground>
    </g>
  );
};

// ---------- S29: medium close-up, stairwell: Pip lunges toward Sis to trigger UNPAUSE ----------
export const S29: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 760, y: 840, scale: 1.55, yaw: 0.65, look: 0.8, tilt: 8, armL: { a: 20, b: -12 }, armR: { a: 45, b: -10 } } },
    { f: 18, p: { x: 860, tilt: 20, armR: { a: 104, b: -4 }, handR: 'point' }, ease: easeOut },
  ]);
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.12]]))}>
      <g filter="url(#blur6)">
        <g transform={camT(1060, 580, 1.35)}>
          <Stairwell t={120} id="pefStw29b" />
        </g>
      </g>
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'worried'], [18, 'shock']]) }} rimId="rimR" shadow={0} />
      <FocusRings x={1120} y={560} t={t - 18} color="#FFE27A" />
      <Sparkle x={1120} y={560} t={t - 18} s={1.8} />
    </g>
  );
};

// ---------- S30: extreme close-up, cliffhanger: Suit's amber eyes flare, cut to black with PART 1 ----------
export const S30: React.FC<ShotProps> = ({ t }) => {
  if (t >= 34) {
    return (
      <g>
        <rect x={-400} y={-400} width={2720} height={1880} fill="#000" />
        <text x={960} y={556} textAnchor="middle" fontFamily={FONT.ui} fontSize={44} fill="#F6EFE3" letterSpacing={10} opacity={t >= 40 ? 0.9 : 0}>
          PART 1
        </text>
      </g>
    );
  }
  const suitPose = poseAt(t, [
    { f: 0, p: { x: 960, y: 1180, scale: 3.15, yaw: 0.05, look: 0, headTilt: -3 } },
    { f: 30, p: { scale: 3.38, headTilt: 2 }, ease: easeOut },
  ]);
  return (
    <g transform={camT(960, 510, kf(t, [[0, 1.0], [33, 1.1]]))}>
      <g filter="url(#blur16)">
        <Rooftop t={120} sunX={1180} sunY={480} red={1} blackout={1} cityLit={2.2} low={240} />
      </g>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#090308" opacity={0.48} />
      <Hero look={SUIT} pose={{ ...suitPose, expr: 'smug', glint: 1, glintColor: AMBER }} rimId="rimRed" shadow={0} />
    </g>
  );
};
