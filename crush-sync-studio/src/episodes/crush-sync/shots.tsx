import React from 'react';
import {
  clamp,
  Arrow, CountUp, DrawOn, FocusRings, Glow, SchLabel, ShotProps, Sparkle, Tag, TitleCard, FONT,
} from '../../engine';
import { ChatMsg, HeartbeatHud, PhoneChatOverlay } from './sets';
import { AnimeCaptionStrip, ComicCallout, ComicPlate, ComicSplit, MoodParticles } from './comic';

const ROSE = '#FF5C8A';
const CYAN = '#7FD4FF';
const AMBER = '#FFB54A';

// ---------- Ch 1: Morning Heat (S1-S10 — Comic-Anime V2) ----------
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc01_leo_wake.jpg" t={t} len={len} motion="push" zoomFrom={1.02} zoomTo={1.12}>
    <MoodParticles t={t} kind="pink" count={10} />
  </ComicPlate>
);

export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <ComicSplit leftSrc="sc01_leo_wake.jpg" rightSrc="sc03_crush_freeze.jpg" t={t} len={len} pulseColor={ROSE}>
    <MoodParticles t={t} kind="pink" count={12} />
    <HeartbeatHud t={t} bpm={78 + clamp(t / len) * 62} />
  </ComicSplit>
);

export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc01_leo_wake.jpg" t={t} len={len} motion="heartbeat" zoomFrom={1.14} zoomTo={1.26} speedLines="pink">
    <MoodParticles t={t} kind="pink" count={16} />
    <HeartbeatHud t={t} bpm={140} />
  </ComicPlate>
);

export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc07_leo_door.jpg" t={t} len={len} motion="push" zoomFrom={1.03} zoomTo={1.15}>
    <ComicCallout t={t - 32} x={1440} y={220} text="LOCKED" color="#FFE047" stroke="#38BDF8" size={44} />
  </ComicPlate>
);

export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc02_leo_shower.jpg" t={t} len={len} motion="shake" shakeAmp={2.5} zoomFrom={1.05} zoomTo={1.16} speedLines="cyan">
    <MoodParticles t={t} kind="frost" count={24} />
    <HeartbeatHud t={t} bpm={132 - clamp(t / len) * 24} color={CYAN} label="COLD SHOCK" />
  </ComicPlate>
);

export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <ComicSplit leftSrc="sc02_leo_shower.jpg" rightSrc="sc03_crush_freeze.jpg" t={t} len={len} pulseColor={CYAN}>
    <MoodParticles t={t} kind="frost" count={18} />
  </ComicSplit>
);

export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc03_crush_freeze.jpg" t={t} len={len} motion="heartbeat" zoomFrom={1.06} zoomTo={1.2} speedLines="cyan">
    <MoodParticles t={t} kind="frost" count={18} />
    <MoodParticles t={t} kind="pink" count={10} />
    <HeartbeatHud t={t} bpm={138} />
  </ComicPlate>
);

export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc03_crush_freeze.jpg" t={t} len={len} motion="push" zoomFrom={1.16} zoomTo={1.28} speedLines="pink">
    <MoodParticles t={t} kind="pink" count={14} />
    <HeartbeatHud t={t} bpm={142} />
    <ComicCallout t={t - 70} x={450} y={240} text="WHAT THE HELL?!" color="#FFFFFF" stroke={ROSE} size={40} />
  </ComicPlate>
);

export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc08_leo_towel.jpg" t={t} len={len} motion="panL" zoomFrom={1.08} zoomTo={1.16}>
    <MoodParticles t={t} kind="pink" count={8} />
  </ComicPlate>
);

export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <ComicSplit leftSrc="sc01_leo_wake.jpg" rightSrc="sc03_crush_freeze.jpg" t={t} len={len} pulseColor={ROSE}>
    <rect y={300} width={1920} height={420} fill="#050814" opacity={0.78} />
    <TitleCard t={t} lines={['WHAT IF YOUR CRUSH FELT', 'EVERYTHING YOU FEEL?']} accent="EVERYTHING" y={425} size={98} />
  </ComicSplit>
);

// ---------- Ch 2: College Corridor (S11-S17 — Comic-Anime V2) ----------
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc10_leo_aarav.jpg" t={t} len={len} motion="push" focusX={30} focusY={42} zoomFrom={1.16} zoomTo={1.28}>
    <MoodParticles t={t} kind="pink" count={8} />
  </ComicPlate>
);

export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc10_leo_aarav.jpg" t={t} len={len} motion="push" zoomFrom={1.02} zoomTo={1.12}>
    <ComicCallout t={t - 22} x={1380} y={190} text="BRO, SOYA NAHI KYA?!" color="#FFE047" stroke="#38BDF8" size={38} />
  </ComicPlate>
);

export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc10_leo_aarav.jpg" t={t} len={len} motion="shake" shakeAmp={2} focusX={30} focusY={38} zoomFrom={1.24} zoomTo={1.34}>
    <ComicCallout t={t - 6} x={470} y={230} text="SHUT UP YAAR!" color="#FFFFFF" stroke="#38BDF8" size={40} />
  </ComicPlate>
);

export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc04_corridor_crush.jpg" t={t} len={len} motion="push" zoomFrom={1.02} zoomTo={1.16}>
    <MoodParticles t={t} kind="pink" count={18} />
    <AnimeCaptionStrip t={t} text="White kurti, khule baal… aur wohi calm face." />
  </ComicPlate>
);

export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc11_aarav_smirk.jpg" t={t} len={len} motion="push" zoomFrom={1.04} zoomTo={1.18}>
    <MoodParticles t={t} kind="pink" count={12} />
  </ComicPlate>
);

export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc12_crush_hall_blush.jpg" t={t} len={len} motion="heartbeat" zoomFrom={1.04} zoomTo={1.22} speedLines="pink">
    <MoodParticles t={t} kind="pink" count={16} />
    <HeartbeatHud t={t} bpm={118} />
  </ComicPlate>
);

export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc04_corridor_crush.jpg" t={t} len={len} motion="pull" focusX={50} focusY={34} zoomFrom={1.06} zoomTo={1.22}>
    <MoodParticles t={t} kind="pink" count={10} />
  </ComicPlate>
);

// ---------- Ch 3: The First Real Proof - 15 Push-ups (S18-S25 — Comic-Anime V2) ----------
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc13_teacher_punish.jpg" t={t} len={len} motion="push" zoomFrom={1.02} zoomTo={1.14}>
    <ComicCallout t={t - 28} x={1440} y={200} text="15 PUSH-UPS!" color="#FFE047" stroke="#FF5A4A" size={44} />
  </ComicPlate>
);

export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc05_pushups_class.jpg" t={t} len={len} motion="shake" shakeAmp={1.6} zoomFrom={1.04} zoomTo={1.15}>
    <ComicCallout t={t % 24} x={1520} y={240} text={`REP ${Math.min(3, Math.floor(t / 20) + 1)} / 15`} color="#FFE047" stroke="#FF5C8A" size={44} />
  </ComicPlate>
);

export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc05_pushups_class.jpg" t={t} len={len} motion="heartbeat" zoomFrom={1.14} zoomTo={1.28} speedLines="pink">
    <MoodParticles t={t} kind="sweat" count={16} />
    <HeartbeatHud t={t} bpm={128 + clamp(t / len) * 14} />
    <ComicCallout t={t % 20} x={420} y={220} text={`REP ${Math.min(8, Math.floor(t / 14) + 5)} / 15`} color="#FFFFFF" stroke="#FF5C8A" size={44} />
  </ComicPlate>
);

export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc14_crush_grip_desk.jpg" t={t} len={len} motion="push" focusX={48} focusY={65} zoomFrom={1.04} zoomTo={1.2}>
    <MoodParticles t={t} kind="pink" count={12} />
    <FocusRings x={720} y={760} t={t % 22} color={ROSE} />
    <HeartbeatHud t={t} bpm={134} />
  </ComicPlate>
);

export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc14_crush_grip_desk.jpg" t={t} len={len} motion="heartbeat" focusX={50} focusY={36} zoomFrom={1.16} zoomTo={1.3} speedLines="pink">
    <MoodParticles t={t} kind="sweat" count={12} />
    <HeartbeatHud t={t} bpm={138} />
  </ComicPlate>
);

export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <ComicSplit leftSrc="sc05_pushups_class.jpg" rightSrc="sc15_crush_lock_eyes.jpg" leftShift="-16%" rightShift="6%" t={t} len={len} pulseColor={ROSE}>
    <Tag x={450} y={145} t={t - 4} text="15 / 15" mark="check" w={240} />
    <HeartbeatHud t={t} bpm={Math.max(92, 145 - clamp(t / len) * 45)} />
  </ComicSplit>
);

export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc15_crush_lock_eyes.jpg" t={t} len={len} motion="push" focusX={68} focusY={36} zoomFrom={1.06} zoomTo={1.26} speedLines="pink">
    <MoodParticles t={t} kind="pink" count={14} />
    <HeartbeatHud t={t} bpm={124} />
    <AnimeCaptionStrip t={t} text="Usse pata chal gaya hai." />
  </ComicPlate>
);

export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc16_sports_pull.jpg" t={t} len={len} motion="panR" zoomFrom={1.04} zoomTo={1.16} speedLines="dark">
    <MoodParticles t={t} kind="pink" count={10} />
  </ComicPlate>
);

// ---------- Ch 4: Behind Sports Building + Mirror Neurons Science (S26-S31 — Comic-Anime V2) ----------
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc17_sports_confront.jpg" t={t} len={len} motion="push" zoomFrom={1.02} zoomTo={1.14}>
    <MoodParticles t={t} kind="pink" count={12} />
    <AnimeCaptionStrip t={t} text="Subah jo feel hua tha… woh tumhe bhi hua tha na?" />
  </ComicPlate>
);

export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc17_sports_confront.jpg" t={t} len={len} motion="push" focusX={26} focusY={36} zoomFrom={1.34} zoomTo={1.48}>
    <MoodParticles t={t} kind="pink" count={8} />
  </ComicPlate>
);

export const S28: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc17_sports_confront.jpg" t={t} len={len} motion="heartbeat" focusX={74} focusY={38} zoomFrom={1.32} zoomTo={1.46} speedLines="pink">
    <MoodParticles t={t} kind="pink" count={14} />
  </ComicPlate>
);

export const S29: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc19_mirror_neurons.jpg" t={t} len={len} motion="push" zoomFrom={1.02} zoomTo={1.10}>
    <rect x={630} y={56} width={660} height={64} rx={16} fill="#050816" opacity={0.82 * clamp((t - 6) / 10)} stroke={CYAN} strokeWidth={2} />
    <SchLabel x={960} y={102} t={t - 6} text="MIRROR NEURONS (1990s)" size={40} color={CYAN} />
    <Arrow x0={690} y0={520} x1={1230} y1={520} t={t - 10} dur={18} color={ROSE} />
    <rect x={620} y={930} width={680} height={62} rx={16} fill="#050816" opacity={0.82 * clamp((t - 18) / 10)} stroke="#475569" strokeWidth={2} />
    <SchLabel x={960} y={972} t={t - 18} text="REALITY: ~10–20% EMPATHY" size={36} />
  </ComicPlate>
);

export const S30: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc19_mirror_neurons.jpg" t={t} len={len} motion="heartbeat" zoomFrom={1.06} zoomTo={1.18} speedLines="pink">
    <DrawOn
      d="M 220 560 L 480 560 L 530 430 L 590 670 L 650 380 L 710 610 L 770 560 L 1150 560 L 1200 430 L 1260 670 L 1320 380 L 1380 610 L 1440 560 L 1700 560"
      t={t}
      dur={24}
      color={ROSE}
      width={6}
    />
    <rect x={590} y={50} width={740} height={84} rx={18} fill="#050816" opacity={0.84 * clamp(t / 8)} stroke={AMBER} strokeWidth={2.5} />
    <CountUp x={960} y={114} t={t} to={100} dur={24} suffix="% 2-WAY LOCKED" size={56} color={AMBER} />
    <rect x={580} y={928} width={760} height={62} rx={16} fill="#050816" opacity={0.82 * clamp((t - 14) / 10)} stroke={ROSE} strokeWidth={2} />
    <SchLabel x={960} y={970} t={t - 14} text="HEART RATE & SENSORY SYNC" size={36} />
  </ComicPlate>
);

export const S31: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc18_crush_closer.jpg" t={t} len={len} motion="push" zoomFrom={1.03} zoomTo={1.2}>
    <MoodParticles t={t} kind="pink" count={16} />
    <AnimeCaptionStrip t={t} text="Humein test karna padega ki yeh kitna door tak jaata hai." />
  </ComicPlate>
);

// ---------- Ch 5: The Test at Abandoned Court (S32-S38 — Comic-Anime V2) ----------
export const S32: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc17_sports_confront.jpg" t={t} len={len} motion="pull" zoomFrom={1.03} zoomTo={1.14} tint="#24134A" tintOpacity={0.2}>
    <MoodParticles t={t} kind="pink" count={10} />
  </ComicPlate>
);

export const S33: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc18_crush_closer.jpg" t={t} len={len} motion="push" zoomFrom={1.08} zoomTo={1.22} tint="#183254" tintOpacity={0.14}>
    <FocusRings x={960} y={540} t={t % 24} color={CYAN} r0={40} />
    <Sparkle x={880} y={480} t={t % 18} s={1.3} />
  </ComicPlate>
);

export const S34: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc20_leo_night_shock.jpg" t={t} len={len} motion="shake" shakeAmp={2} zoomFrom={1.06} zoomTo={1.18} speedLines="cyan">
    <MoodParticles t={t} kind="frost" count={20} />
    <HeartbeatHud t={t} bpm={138} color={CYAN} label="STATIC SYNC" />
  </ComicPlate>
);

export const S35: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc18_crush_closer.jpg" t={t} len={len} motion="heartbeat" zoomFrom={1.12} zoomTo={1.28} speedLines="pink">
    <MoodParticles t={t} kind="pink" count={16} />
    {t > len - 75 ? <ComicCallout t={t - (len - 75)} x={1440} y={240} text="HIGHER." color="#FFFFFF" stroke={ROSE} size={46} /> : null}
  </ComicPlate>
);

export const S36: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc06_rooftop_bottle.jpg" t={t} len={len} motion="push" zoomFrom={1.04} zoomTo={1.2} speedLines="cyan">
    <MoodParticles t={t} kind="frost" count={18} />
  </ComicPlate>
);

export const S37: React.FC<ShotProps> = ({ t, len }) => (
  <ComicSplit leftSrc="sc06_rooftop_bottle.jpg" rightSrc="sc20_leo_night_shock.jpg" leftShift="-10%" rightShift="10%" t={t} len={len} pulseColor={CYAN}>
    <MoodParticles t={t} kind="frost" count={18} />
    <HeartbeatHud t={t} bpm={138 + clamp(t / len) * 10} color={ROSE} />
  </ComicSplit>
);

export const S38: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc06_rooftop_bottle.jpg" t={t} len={len} motion="heartbeat" focusX={52} focusY={34} zoomFrom={1.18} zoomTo={1.34} speedLines="pink">
    <MoodParticles t={t} kind="pink" count={16} />
    <HeartbeatHud t={t} bpm={148} />
    <AnimeCaptionStrip t={t} text="Ab bhi lagta hai yeh koi joke hai?" />
  </ComicPlate>
);

// ---------- Ch 6 & 7: Night Messages & Cliffhanger (S39-S52 — Comic-Anime V2) ----------
export const S39: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc01_leo_wake.jpg" t={t} len={len} motion="pull" darkDim={0.28} zoomFrom={1.04} zoomTo={1.16}>
    <rect x={68} y={64} width={220} height={74} rx={18} fill="#090D1C" opacity={0.86} stroke="#38BDF8" strokeWidth={2.5} />
    <text x={178} y={114} textAnchor="middle" fontFamily={FONT.ui} fontSize={36} fontWeight={700} fill="#93C5FD">23:48</text>
    <ComicCallout t={t - 220} x={1440} y={220} text="1 NEW MESSAGE" color="#FFFFFF" stroke={ROSE} size={36} />
  </ComicPlate>
);

const CHAT_1: ChatMsg[] = [
  { from: 'crush', text: 'Awake ho?', at: 94, time: '11:48 PM' },
  { from: 'you', text: 'Haan.', at: 140, time: '11:48 PM' },
  { from: 'crush', text: 'Kuch stupid mat karna.', at: 190, time: '11:48 PM' },
  { from: 'you', text: 'Jaise kya?', at: 258, time: '11:49 PM' },
  { from: 'crush', text: 'Tumhe pata hai exactly jaise kya.', at: 318, time: '11:49 PM' },
];

export const S40: React.FC<ShotProps> = ({ t }) => (
  <PhoneChatOverlay t={t} messages={CHAT_1} title="Crush 🤍" subtitle="typing..." />
);

export const S41: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc20_leo_night_shock.jpg" t={t} len={len} motion="push" darkDim={0.32} zoomFrom={1.04} zoomTo={1.15}>
    <rect x={68} y={64} width={220} height={74} rx={18} fill="#090D1C" opacity={0.86} stroke="#38BDF8" strokeWidth={2.5} />
    <text x={178} y={114} textAnchor="middle" fontFamily={FONT.ui} fontSize={36} fontWeight={700} fill="#93C5FD">23:49</text>
  </ComicPlate>
);

const CHAT_2: ChatMsg[] = [
  { from: 'crush', text: 'Tumhe pata hai exactly jaise kya.', at: 0, time: '11:49 PM' },
  { from: 'crush', text: 'Main kuch test karne wali hoon. Gussa mat karna.', at: 10, time: '11:50 PM' },
];

export const S42: React.FC<ShotProps> = ({ t }) => (
  <PhoneChatOverlay t={t} messages={CHAT_2} title="Crush 🤍" subtitle="online" />
);

export const S43: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc20_leo_night_shock.jpg" t={t} len={len} motion="heartbeat" zoomFrom={1.08} zoomTo={1.24} speedLines="pink">
    <MoodParticles t={t} kind="pink" count={18} />
    <HeartbeatHud t={t} bpm={115 + clamp(t / len) * 35} />
  </ComicPlate>
);

export const S44: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc20_leo_night_shock.jpg" t={t} len={len} motion="shake" shakeAmp={3.5} zoomFrom={1.2} zoomTo={1.34} speedLines="pink">
    <MoodParticles t={t} kind="sweat" count={16} />
    <HeartbeatHud t={t} bpm={152} />
  </ComicPlate>
);

export const S45: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc21_crush_night_smile.jpg" t={t} len={len} motion="push" focusX={60} zoomFrom={1.12} zoomTo={1.24} tint="#182C4C" tintOpacity={0.14}>
    <MoodParticles t={t} kind="frost" count={18} />
    <MoodParticles t={t} kind="pink" count={10} />
    <rect x={68} y={64} width={220} height={74} rx={18} fill="#14091A" opacity={0.86} stroke={ROSE} strokeWidth={2.5} />
    <text x={178} y={114} textAnchor="middle" fontFamily={FONT.ui} fontSize={36} fontWeight={700} fill="#FDA4AF">23:51</text>
  </ComicPlate>
);

const CHAT_3: ChatMsg[] = [
  { from: 'you', text: 'Ruk ja.', at: 10, time: '11:52 PM' },
  { from: 'crush', text: 'Kyun? Subah toh tumne shuru kiya tha.', at: 48, time: '11:52 PM' },
  { from: 'you', text: 'Woh private tha.', at: 184, time: '11:53 PM' },
  { from: 'crush', text: 'Ab kuch private nahi raha, Leo.', at: 274, time: '11:53 PM' },
];

export const S46: React.FC<ShotProps> = ({ t }) => (
  <PhoneChatOverlay t={t} messages={CHAT_3} title="Crush 🤍" subtitle="typing..." />
);

export const S47: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc22_night_split_pulse.jpg" t={t} len={len} motion="heartbeat" zoomFrom={1.04} zoomTo={1.18} speedLines="pink">
    <MoodParticles t={t} kind="pink" count={18} />
    <HeartbeatHud t={t} bpm={150 + Math.sin(t / 5) * 4} />
  </ComicPlate>
);

export const S48: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc20_leo_night_shock.jpg" t={t} len={len} motion="pull" darkDim={0.28} zoomFrom={1.08} zoomTo={1.2}>
    <HeartbeatHud t={t} bpm={118} />
  </ComicPlate>
);

const CHAT_4: ChatMsg[] = [
  { from: 'crush', text: 'Ab kuch private nahi raha, Leo.', at: 0, time: '11:53 PM' },
  { from: 'crush', text: 'So jao acche se, Leo. Kal poori class ke saamne pata chalega ki tum bhi meri har cheez feel kar sakte ho ya nahi.', at: 10, time: '11:54 PM' },
];

export const S49: React.FC<ShotProps> = ({ t }) => (
  <PhoneChatOverlay t={t} messages={CHAT_4} title="Crush 🤍" subtitle="online" />
);

export const S50: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc01_leo_wake.jpg" t={t} len={len} motion="pull" darkDim={0.44} zoomFrom={1.04} zoomTo={1.15}>
    <rect x={68} y={64} width={220} height={74} rx={18} fill="#080C1B" opacity={0.88} stroke="#60A5FA" strokeWidth={2.5} />
    <text x={178} y={114} textAnchor="middle" fontFamily={FONT.ui} fontSize={36} fontWeight={700} fill="#BFDBFE">00:08</text>
    <HeartbeatHud t={t} bpm={122} />
  </ComicPlate>
);

export const S51: React.FC<ShotProps> = ({ t, len }) => {
  const lampOut = t > 28 ? 0.45 * clamp((t - 28) / 14) : 0.08;
  return (
    <ComicPlate src="sc21_crush_night_smile.jpg" t={t} len={len} motion="push" focusX={60} darkDim={lampOut} zoomFrom={1.14} zoomTo={1.28}>
      <MoodParticles t={t} kind="pink" count={10} />
    </ComicPlate>
  );
};

export const S52: React.FC<ShotProps> = ({ t, len }) => (
  <ComicPlate src="sc22_night_split_pulse.jpg" t={t} len={len} motion="pull" darkDim={0.72} zoomFrom={1.02} zoomTo={1.12}>
    <Glow x={960} y={480} r={520} kind="red" o={0.22} />
    <TitleCard t={t} lines={['END OF PART 1', 'KAL CLASS MEIN KYA HOGA?!']} accent="CLASS" y={340} size={98} />
    <SchLabel x={960} y={760} t={t - 14} text="PART 2 KE LIYE COMMENT MEIN BATAO 👇" size={38} color="#FFE27A" />
  </ComicPlate>
);
