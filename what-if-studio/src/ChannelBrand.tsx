import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { Bokeh, DuskSky, FONT, Haze, Hero, KitDefs, LOOKS, Pose, SetDefs, Skyline, Sparkle, Sun, UI, basePose } from './engine';

const P = (o: Partial<Pose>): Pose => ({ ...basePose, ...o });

/** Shared atmospheric dusk backdrop parameterized by SVG canvas bounds and horizon placement. */
const BrandBackdrop: React.FC<{
  skyId: string;
  w: number;
  h: number;
  horizonY: number;
  sunX: number;
  sunY: number;
  sunR: number;
  skylineY: number;
  skylineH: number;
  extendRight?: boolean;
}> = ({ skyId, w, h, horizonY, sunX, sunY, sunR, skylineY, skylineH, extendRight = false }) => (
  <g>
    <KitDefs />
    <SetDefs />
    <DuskSky id={skyId} x0={-400} y0={-400} w={w + 800} h={h + 800} horizonY={horizonY} />
    <Sun x={sunX} y={sunY} r={sunR} t={18} />
    {extendRight ? (
      <g>
        <defs>
          <clipPath id="mainSkyClip">
            <rect x={-100} y={horizonY - skylineH - 60} width={2300} height={skylineH + 120} />
          </clipPath>
          <clipPath id="rightWingClip">
            <rect x={2200} y={horizonY - skylineH - 60} width={420} height={skylineH + 120} />
          </clipPath>
        </defs>
        <g clipPath="url(#mainSkyClip)">
          <Skyline y={skylineY} seed={11} color="#1B1336" h={skylineH} />
        </g>
        <g clipPath="url(#rightWingClip)">
          <g transform="translate(1100 0)">
            <Skyline y={skylineY} seed={19} color="#1B1336" h={skylineH} />
          </g>
        </g>
      </g>
    ) : (
      <Skyline y={skylineY} seed={11} color="#1B1336" h={skylineH} />
    )}
    <Haze y={horizonY - 20} h={Math.round(h * 0.24)} o={0.28} />
    <Bokeh seed={4} n={12} x0={0} y0={0} w={w} h={h * 0.72} t={24} o={0.2} />
  </g>
);

/**
 * YouTube Channel Profile Picture (800x800 square, composed for circular crop):
 * big close-up of Pip with glowing pause cyan eyes and a separated floating "?" curiosity orb.
 */
export const PhirKyaHogaAvatar: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#120E26' }}>
    <svg width={800} height={800} viewBox="0 0 800 800">
      <BrandBackdrop skyId="avatarSky" w={800} h={800} horizonY={640} sunX={470} sunY={500} sunR={92} skylineY={800} skylineH={120} />
      <Hero
        look={LOOKS.pipHood}
        rimId="rimR"
        shadow={0}
        pose={P({
          x: 342,
          y: 745,
          scale: 2.08,
          tilt: -4,
          headTilt: -4,
          yaw: 0.36,
          look: 0.78,
          expr: 'shock',
          glint: 0.96,
          glintColor: '#9FC0FF',
          armL: { a: 16, b: -38 },
          armR: { a: 112, b: 64 },
          handR: 'point',
          sway: 14,
        })}
      />
      <Sparkle x={165} y={240} t={9} s={1.05} />
      {/* Separated curiosity badge in upper-right circular safe band */}
      <g transform="translate(612 224)">
        <circle cx={0} cy={0} r={58} fill={UI.pill} opacity={0.9} />
        <circle cx={0} cy={0} r={58} fill="none" stroke={UI.live} strokeWidth={5.5} />
        <text x={0} y={24} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={72} fill="#FFE27A">
          ?
        </text>
      </g>
    </svg>
  </AbsoluteFill>
);

/**
 * YouTube Channel Banner (2560x1440 full canvas, keeping Pip, The Suit, and wordmark
 * squarely inside the centered 1546x423 mobile/desktop safe region: x 507..2053, y 508..931).
 */
export const PhirKyaHogaBanner: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#120E26' }}>
    <svg width={2560} height={1440} viewBox="0 0 2560 1440">
      <BrandBackdrop
        skyId="bannerSky"
        w={2560}
        h={1440}
        horizonY={980}
        sunX={1020}
        sunY={845}
        sunR={140}
        skylineY={1020}
        skylineH={210}
        extendRight
      />

      {/* Ground / rooftop ledge extending from TV bottom into desktop/mobile base */}
      <rect x={0} y={992} width={2560} height={448} fill="#141024" />
      <rect x={0} y={992} width={2560} height={6} fill="#36285A" opacity={0.9} />

      {/* Center wordmark card neatly separated from both character silhouettes */}
      <rect x={815} y={544} width={930} height={338} rx={32} fill="#0B0816" opacity={0.78} />
      <rect x={815} y={544} width={930} height={338} rx={32} fill="none" stroke="#FF8A3D" strokeWidth={2.5} opacity={0.45} />

      {/* Hero left (Pip) inside mobile safe X (622) pointing cleanly toward card edge */}
      <Hero
        look={LOOKS.pipHood}
        rimId="rimR"
        shadow={0.8}
        pose={P({
          x: 622,
          y: 874,
          scale: 0.85,
          tilt: 5,
          yaw: 0.55,
          look: 0.85,
          expr: 'shock',
          glint: 0.9,
          glintColor: '#9FC0FF',
          armL: { a: 18, b: -32 },
          armR: { a: 84, b: -6 },
          handR: 'point',
          sway: 12,
        })}
      />

      {/* Counterpart right (The Suit) standing poised & menacing inside safe X (1940) */}
      <Hero
        look={LOOKS.suit}
        rimId="rimRed"
        shadow={0.8}
        pose={P({
          x: 1940,
          y: 870,
          scale: 0.88,
          facing: -1,
          yaw: -0.62,
          look: -0.82,
          glasses: 1,
          expr: 'cool',
          armL: { a: 12, b: 14 },
          armR: { a: -10, b: 18 },
        })}
      />

      <Sparkle x={788} y={564} t={9} s={0.95} />
      <Sparkle x={1772} y={564} t={7} s={0.85} />

      {/* Channel Wordmark + Niche Tagline inside strict 1546x423 safe zone */}
      <g transform="translate(1280 0)">
        <rect x={-236} y={578} width={472} height={46} rx={23} fill="#140F28" opacity={0.95} />
        <rect x={-236} y={578} width={472} height={46} rx={23} fill="none" stroke="#FF8A3D" strokeWidth={2} opacity={0.9} />
        <text x={0} y={609} textAnchor="middle" fontFamily={FONT.ui} fontSize={23} fill="#FF8A3D" letterSpacing={3}>
          WHAT IF  •  HINDI / HINGLISH
        </text>

        <text x={4} y={738} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={112} fill="#0B0816" opacity={0.9}>
          PhirKyaHoga?
        </text>
        <text x={0} y={732} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={112} stroke="#0B0816" strokeWidth={8} paintOrder="stroke">
          <tspan fill="#F6EFE3">Phir</tspan>
          <tspan fill="#FF8A3D">Kya</tspan>
          <tspan fill="#F2B33D">Hoga</tspan>
          <tspan fill="#9FC0FF">?</tspan>
        </text>

        <text x={0} y={818} textAnchor="middle" fontFamily={FONT.ui} fontSize={28} fontWeight={700} fill="#F6EFE3" letterSpacing={2}>
          Kya Hota Agar? | Real Science Twists
        </text>
      </g>
    </svg>
  </AbsoluteFill>
);

/**
 * Episode 1 YouTube Thumbnail (1280x720, 16:9):
 * High-curiosity visual riddle straight from Shots S22-S28:
 * Mo is visibly frozen under a PAUSED tag, terrified Pip recoils, while The Suit looms HUGE
 * and UNPAUSED with glowing amber-red eyes under a bold arrow asking "YEH KAISE HILA?!"
 */
export const Ep1PauseThumbnail: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#070D22' }}>
    <svg width={1280} height={720} viewBox="0 0 1280 720">
      <KitDefs />
      <SetDefs />
      <defs>
        <linearGradient id="thumbSplitBg" x1="0" y1="0" x2="1" y2="0.15">
          <stop offset="0%" stopColor="#081633" />
          <stop offset="52%" stopColor="#122347" />
          <stop offset="100%" stopColor="#260814" />
        </linearGradient>
        <radialGradient id="thumbFrostGlow">
          <stop offset="0%" stopColor="#7FD4FF" stopOpacity={0.48} />
          <stop offset="60%" stopColor="#2B6CB0" stopOpacity={0.18} />
          <stop offset="100%" stopColor="#081633" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="thumbSuitDread">
          <stop offset="0%" stopColor="#FF3B4E" stopOpacity={0.72} />
          <stop offset="45%" stopColor="#9B1126" stopOpacity={0.38} />
          <stop offset="100%" stopColor="#120810" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="thumbPipFear">
          <stop offset="0%" stopColor="#FFD7A0" stopOpacity={0.32} />
          <stop offset="70%" stopColor="#9FC0FF" stopOpacity={0.1} />
          <stop offset="100%" stopColor="#081633" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Atmospheric Cold-to-Crimson tension backdrop */}
      <rect x={0} y={0} width={1280} height={720} fill="url(#thumbSplitBg)" />
      <circle cx={190} cy={430} r={290} fill="url(#thumbFrostGlow)" />
      <circle cx={450} cy={440} r={270} fill="url(#thumbPipFear)" />
      <circle cx={995} cy={390} r={390} fill="url(#thumbSuitDread)" />

      <Skyline y={685} seed={15} color="#0A1024" h={150} />
      <rect x={0} y={668} width={1280} height={52} fill="#070812" />

      {/* Frozen bystander proof on far left (Mo completely unclipped & frozen mid-trip under icy tint) */}
      <g opacity={0.9}>
        <Hero
          look={LOOKS.mo}
          rimId="rimBlue"
          shadow={0}
          pose={P({
            x: 172,
            y: 650,
            scale: 1.0,
            tilt: -14,
            yaw: 0.45,
            look: 0.5,
            expr: 'shock',
            armL: { a: 86, b: 46 },
            armR: { a: 108, b: -20 },
          })}
        />
        <circle cx={172} cy={468} r={155} fill="#7FD4FF" opacity={0.15} />
        {/* Crisp FROZEN indicator above Mo */}
        <g transform="translate(172 258)">
          <rect x={-96} y={-24} width={192} height={48} rx={24} fill="#071530" opacity={0.92} />
          <rect x={-96} y={-24} width={192} height={48} rx={24} fill="none" stroke="#9FC0FF" strokeWidth={2.5} />
          <rect x={-70} y={-10} width={7} height={20} rx={2} fill="#9FC0FF" />
          <rect x={-58} y={-10} width={7} height={20} rx={2} fill="#9FC0FF" />
          <text x={18} y={8} textAnchor="middle" fontFamily={FONT.ui} fontSize={22} fontWeight={700} fill="#CFE9FF" letterSpacing={1.5}>
            PAUSED
          </text>
        </g>
      </g>

      {/* Center-Left Hero: Pip recoiling backwards in pure panic looking right at Suit */}
      <Hero
        look={LOOKS.pipHood}
        rimId="rimRed"
        shadow={0}
        pose={P({
          x: 472,
          y: 718,
          scale: 1.62,
          tilt: -11,
          headTilt: -6,
          yaw: 0.52,
          look: 1.0,
          expr: 'worried',
          glint: 0.85,
          glintColor: '#9FC0FF',
          armL: { a: 54, b: 82 },
          armR: { a: 84, b: 74 },
          handR: 'open',
          sway: 18,
        })}
      />
      {/* Crisp panic sweat drops beside Pip's temple for instant mobile readability */}
      <path d="M 398 372 Q 382 396 398 408 Q 414 396 398 372 Z" fill="#8CD4FF" stroke="#070812" strokeWidth={3} />
      <path d="M 378 416 Q 368 432 378 440 Q 388 432 378 416 Z" fill="#8CD4FF" stroke="#070812" strokeWidth={2.5} />

      {/* Right Threat: The Suit looming HUGE & UNPAUSED with cold smirk & glowing amber eyes */}
      <Hero
        look={LOOKS.suit}
        rimId="rimRed"
        shadow={0}
        pose={P({
          x: 1005,
          y: 735,
          scale: 1.88,
          facing: -1,
          tilt: -7,
          yaw: -0.62,
          look: -0.95,
          glasses: 0,
          expr: 'smug',
          glint: 1,
          glintColor: '#FF9A2E',
          armL: { a: 48, b: 44 },
          armR: { a: -18, b: 22 },
          handL: 'open',
        })}
      />

      {/* Top dark gradient band so headline pops at 168px mobile feed width */}
      <rect x={0} y={0} width={1280} height={220} fill="url(#g3aoDown)" opacity={0.95} />

      {/* Dramatic Curved Red Curiosity Arrow aiming cleanly at Suit's glowing amber eyes without overlapping hair */}
      <g>
        <path
          d="M 678 212 Q 778 218 824 342"
          fill="none"
          stroke="#0B0816"
          strokeWidth={22}
          strokeLinecap="round"
        />
        <path
          d="M 678 212 Q 778 218 824 342"
          fill="none"
          stroke="#FF3B4E"
          strokeWidth={13}
          strokeLinecap="round"
        />
        <polygon points="834,368 794,332 840,318" fill="#FF3B4E" stroke="#0B0816" strokeWidth={5} strokeLinejoin="round" />
      </g>

      {/* PART 1 pill top-left */}
      <g transform="translate(114 64)">
        <rect x={-72} y={-25} width={144} height={50} rx={13} fill="#FF3B4E" />
        <rect x={-72} y={-25} width={144} height={50} rx={13} fill="none" stroke="#FFFFFF" strokeWidth={3} />
        <text x={0} y={9} textAnchor="middle" fontFamily={FONT.ui} fontSize={26} fontWeight={700} fill="#FFFFFF" letterSpacing={2}>
          PART 1
        </text>
      </g>

      {/* Giant 3-word open-loop curiosity headline at top */}
      <text x={672} y={136} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={98} fill="#05060C" opacity={0.95}>
        YEH KAISE HILA?!
      </text>
      <text x={666} y={128} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={98} stroke="#070812" strokeWidth={20} strokeLinejoin="round" paintOrder="stroke">
        <tspan fill="#FFFFFF">YEH </tspan>
        <tspan fill="#FFE27A">KAISE </tspan>
        <tspan fill="#FF4A3D">HILA?!</tspan>
      </text>
    </svg>
  </AbsoluteFill>
);

/**
 * Illustrated Episode 1 Thumbnail (1280x720, 16:9):
 * Combines cinematic 2D thriller artwork (cracked frozen air trap + mid-air mug + crimson-haloed Suit)
 * with razor-sharp corner badges, curved red arrow, and top-right curiosity headline.
 */
export const Ep1ArtThumbnail: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#070812' }}>
    <Img src={staticFile('branding/ep1-art-base.jpg')} style={{ width: 1280, height: 720, objectFit: 'cover' }} />
    <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0 }}>
      {/* Soft top edge darkening only behind corner pill & headline so artwork stays bright */}
      <defs>
        <linearGradient id="artTopFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#050712" stopOpacity={0.72} />
          <stop offset="100%" stopColor="#050712" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1280} height={190} fill="url(#artTopFade)" />

      {/* Top-left corner: PART 1 + frozen 00:00 timer proof in empty dark sky */}
      <g transform="translate(104 50)">
        <rect x={-68} y={-22} width={136} height={44} rx={12} fill="#FF3B4E" />
        <rect x={-68} y={-22} width={136} height={44} rx={12} fill="none" stroke="#FFFFFF" strokeWidth={2.5} />
        <text x={0} y={8} textAnchor="middle" fontFamily={FONT.ui} fontSize={23} fontWeight={700} fill="#FFFFFF" letterSpacing={2}>
          PART 1
        </text>
      </g>

      <g transform="translate(118 108)">
        <rect x={-82} y={-20} width={164} height={40} rx={20} fill="#07132A" opacity={0.9} />
        <rect x={-82} y={-20} width={164} height={40} rx={20} fill="none" stroke="#8CD4FF" strokeWidth={2} />
        <rect x={-60} y={-8} width={6} height={16} rx={2} fill="#8CD4FF" />
        <rect x={-50} y={-8} width={6} height={16} rx={2} fill="#8CD4FF" />
        <text x={16} y={7} textAnchor="middle" fontFamily={FONT.ui} fontSize={20} fontWeight={700} fill="#CFE9FF" letterSpacing={1.5}>
          00:00:00
        </text>
      </g>

      {/* Top-right open sky: Massive high-contrast curiosity question */}
      <text x={936} y={118} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={80} fill="#05060C" opacity={0.9}>
        YEH KAUN HAI?!
      </text>
      <text x={930} y={110} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={80} stroke="#05060C" strokeWidth={16} strokeLinejoin="round" paintOrder="stroke">
        <tspan fill="#FFFFFF">YEH </tspan>
        <tspan fill="#FFE27A">KAUN </tspan>
        <tspan fill="#FF4A3D">HAI?!</tspan>
      </text>

      {/* Crisp downward curved arrow guiding viewer's eye directly to the Suit's glowing amber eyes */}
      <g>
        <path d="M 944 134 Q 1032 142 1064 214" fill="none" stroke="#05060C" strokeWidth={18} strokeLinecap="round" />
        <path d="M 944 134 Q 1032 142 1064 214" fill="none" stroke="#FF3B4E" strokeWidth={10} strokeLinecap="round" />
        <polygon points="1072,234 1036,204 1078,192" fill="#FF3B4E" stroke="#05060C" strokeWidth={4} strokeLinejoin="round" />
      </g>
    </svg>
  </AbsoluteFill>
);

interface SeriesThumbConfig {
  image: string;
  bg: string;
  scrimId: string;
  line1: string;
  line1Size?: number;
  line2Left: string;
  line2LeftColor: string;
  line2Right: string;
  line2RightColor: string;
  line2Size?: number;
  badgeX: number;
  badgeW: number;
  badgeFill: string;
  badgeStroke: string;
  badgeText: string;
  badgeTextColor: string;
  badgeIcon: 'pause' | 'play';
}

/** Shared high-contrast top-left headline overlay used across Part 1 / Part 2 series thumbnails. */
const SeriesThumbnailFrame: React.FC<SeriesThumbConfig> = ({
  image,
  bg,
  scrimId,
  line1,
  line1Size = 58,
  line2Left,
  line2LeftColor,
  line2Right,
  line2RightColor,
  line2Size = 78,
  badgeX,
  badgeW,
  badgeFill,
  badgeStroke,
  badgeText,
  badgeTextColor,
  badgeIcon,
}) => (
  <AbsoluteFill style={{ backgroundColor: bg }}>
    <Img src={staticFile(image)} style={{ width: 1280, height: 720, objectFit: 'cover' }} />
    <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <linearGradient id={`${scrimId}Top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#050A18" stopOpacity={0.86} />
          <stop offset="52%" stopColor="#050A18" stopOpacity={0.54} />
          <stop offset="100%" stopColor="#050A18" stopOpacity={0} />
        </linearGradient>
        <radialGradient id={`${scrimId}Corner`} cx="28%" cy="22%" r="72%">
          <stop offset="0%" stopColor="#050A18" stopOpacity={0.44} />
          <stop offset="65%" stopColor="#050A18" stopOpacity={0.14} />
          <stop offset="100%" stopColor="#050A18" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect x={0} y={0} width={1280} height={280} fill={`url(#${scrimId}Top)`} />
      <rect x={0} y={0} width={1040} height={320} fill={`url(#${scrimId}Corner)`} />

      <g transform={`translate(${badgeX} 62)`}>
        <rect x={-badgeW / 2} y={-22} width={badgeW} height={44} rx={13} fill={badgeFill} opacity={0.94} />
        <rect x={-badgeW / 2} y={-22} width={badgeW} height={44} rx={13} fill="none" stroke={badgeStroke} strokeWidth={2.5} />
        {badgeIcon === 'pause' ? (
          <>
            <rect x={-badgeW / 2 + 20} y={-9} width={7} height={18} rx={2} fill={badgeStroke} />
            <rect x={-badgeW / 2 + 31} y={-9} width={7} height={18} rx={2} fill={badgeStroke} />
          </>
        ) : (
          <polygon
            points={`${-badgeW / 2 + 21},-10 ${-badgeW / 2 + 21},10 ${-badgeW / 2 + 39},0`}
            fill={badgeStroke}
          />
        )}
        <text
          x={18}
          y={7}
          textAnchor="middle"
          fontFamily={FONT.ui}
          fontSize={21}
          fontWeight={700}
          fill={badgeTextColor}
          letterSpacing={1.5}
        >
          {badgeText}
        </text>
      </g>

      <text x={50} y={88} fontFamily={FONT.title} fontWeight={800} fontSize={line1Size} letterSpacing={1} fill="#03060E" opacity={0.95}>
        {line1}
      </text>
      <text
        x={46}
        y={82}
        fontFamily={FONT.title}
        fontWeight={800}
        fontSize={line1Size}
        letterSpacing={1}
        fill="#FFFFFF"
        stroke="#050812"
        strokeWidth={15}
        strokeLinejoin="round"
        paintOrder="stroke"
      >
        {line1}
      </text>

      <text x={51} y={169} fontFamily={FONT.title} fontWeight={800} fontSize={line2Size} letterSpacing={0.5} fill="#03060E" opacity={0.95}>
        {`${line2Left} ${line2Right}`}
      </text>
      <text
        x={46}
        y={162}
        fontFamily={FONT.title}
        fontWeight={800}
        fontSize={line2Size}
        letterSpacing={0.5}
        stroke="#050812"
        strokeWidth={19}
        strokeLinejoin="round"
        paintOrder="stroke"
      >
        <tspan fill={line2LeftColor}>{`${line2Left} `}</tspan>
        <tspan fill={line2RightColor}>{line2Right}</tspan>
      </text>
    </svg>
  </AbsoluteFill>
);

/**
 * Episode 1 Custom Bank Heist Pause Thumbnail (1280x720, 16:9):
 * Uses clean bank lobby time-freeze artwork (smiling hero exiting with burger & cash-spilling duffel bag
 * while frozen cops & customers stay locked in icy blue) with high-contrast upper-left title overlay.
 */
export const Ep1BankThumbnail: React.FC = () => (
  <SeriesThumbnailFrame
    image="branding/ep1-bank-base.jpg"
    bg="#070B16"
    scrimId="bank"
    line1="WHAT IF YOU CAN"
    line2Left="PAUSE"
    line2LeftColor="#6CE1FF"
    line2Right="EVERYONE"
    line2RightColor="#FFE047"
    badgeX={668}
    badgeW={154}
    badgeFill="#07162E"
    badgeStroke="#6CE1FF"
    badgeText="00:00"
    badgeTextColor="#D6F2FF"
    badgeIcon="pause"
  />
);

/**
 * Episode 2 Custom Unpause Shockwave Thumbnail (1280x720, 16:9):
 * Contrasts panicked Pip reeling from his cracked glowing watch + atmospheric shockwave against
 * The Suit standing calmly in dark smoke with his golden antique watch.
 */
export const Ep2UnpauseThumbnail: React.FC = () => (
  <SeriesThumbnailFrame
    image="branding/ep2-unpause-base.jpg"
    bg="#080B14"
    scrimId="ep2"
    line1="WHAT IF YOU"
    line1Size={58}
    line2Left="UNPAUSED"
    line2LeftColor="#FF6147"
    line2Right="EVERYONE?!"
    line2RightColor="#FFE047"
    line2Size={74}
    badgeX={538}
    badgeW={170}
    badgeFill="#2B0B12"
    badgeStroke="#FF5E47"
    badgeText="PART 2"
    badgeTextColor="#FFE7DB"
    badgeIcon="play"
  />
);

/**
 * 9:16 Vertical YouTube Shorts Frame Overlay (1080x1920, transparent PNG):
 * Frames the sharp 1080x608 video window (y = 490..1098) with a bold Hinglish curiosity hook above,
 * leaves y = 1135..1375 clean for dynamic word-timed captions, and places the Full Episode 1 CTA safely
 * above YouTube Shorts' bottom/right UI overlay zones.
 */
export const Ep1PauseShortFrame: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: 'transparent' }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="shortTopScrim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#050814" stopOpacity={0.92} />
          <stop offset="72%" stopColor="#050814" stopOpacity={0.68} />
          <stop offset="100%" stopColor="#050814" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="shortBotScrim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#050814" stopOpacity={0} />
          <stop offset="35%" stopColor="#050814" stopOpacity={0.72} />
          <stop offset="100%" stopColor="#050814" stopOpacity={0.94} />
        </linearGradient>
      </defs>

      {/* Top & bottom ambient contrast scrims keeping animated blur background subtle */}
      <rect x={0} y={0} width={1080} height={490} fill="url(#shortTopScrim)" />
      <rect x={0} y={1098} width={1080} height={822} fill="url(#shortBotScrim)" />

      {/* Series badge above headline */}
      <g transform="translate(540 164)">
        <rect x={-196} y={-24} width={392} height={48} rx={24} fill="#07162E" opacity={0.94} />
        <rect x={-196} y={-24} width={392} height={48} rx={24} fill="none" stroke="#6CE1FF" strokeWidth={2.5} />
        <rect x={-168} y={-9} width={7} height={18} rx={2} fill="#6CE1FF" />
        <rect x={-157} y={-9} width={7} height={18} rx={2} fill="#6CE1FF" />
        <text x={14} y={8} textAnchor="middle" fontFamily={FONT.ui} fontSize={22} fontWeight={700} fill="#D6F2FF" letterSpacing={2}>
          PHIRKYAHOGA · EP 1
        </text>
      </g>

      {/* Bold top curiosity hook (fits cleanly above y=490 video window) */}
      <text x={544} y={292} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={68} fill="#03050C" opacity={0.95}>
        SABKO PAUSE KAR DIYA…
      </text>
      <text
        x={540}
        y={285}
        textAnchor="middle"
        fontFamily={FONT.title}
        fontWeight={800}
        fontSize={68}
        fill="#FFFFFF"
        stroke="#050812"
        strokeWidth={16}
        strokeLinejoin="round"
        paintOrder="stroke"
      >
        SABKO PAUSE KAR DIYA…
      </text>

      <text x={544} y={386} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={72} fill="#03050C" opacity={0.95}>
        PAR WOH KAUN HILA?!
      </text>
      <text
        x={540}
        y={378}
        textAnchor="middle"
        fontFamily={FONT.title}
        fontWeight={800}
        fontSize={72}
        stroke="#050812"
        strokeWidth={18}
        strokeLinejoin="round"
        paintOrder="stroke"
      >
        <tspan fill="#6CE1FF">PAR WOH </tspan>
        <tspan fill="#FFE047">KAUN HILA?!</tspan>
      </text>

      {/* Razor-thin glowing divider bars framing the 1080x608 video window (y = 490..1098) */}
      <rect x={0} y={486} width={1080} height={4} fill="#6CE1FF" opacity={0.85} />
      <rect x={0} y={1098} width={1080} height={4} fill="#FFE047" opacity={0.85} />

      {/* Safe CTA pill positioned left-center (x = 58..858, y = 1412..1492) avoiding Shorts right buttons */}
      <g transform="translate(458 1452)">
        <rect x={-392} y={-38} width={784} height={76} rx={20} fill="#08162E" opacity={0.95} />
        <rect x={-392} y={-38} width={784} height={76} rx={20} fill="none" stroke="#FFE047" strokeWidth={3} />
        <polygon points="-356,-14 -356,14 -332,0" fill="#FF4B3E" />
        <text x={18} y={10} textAnchor="middle" fontFamily={FONT.ui} fontSize={24} fontWeight={700} fill="#FFFFFF" letterSpacing={0.6}>
          FULL EP 1 LINK IN COMMENT &amp; DESC
        </text>
      </g>
    </svg>
  </AbsoluteFill>
);
