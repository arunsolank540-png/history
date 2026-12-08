import React from 'react';
import { defineEpisode, Timeline, LookDef, HudChip, Dial } from '../../engine';
import timeline from './timeline.json';
import {
  S1, S2, S3, S4, S5, S6, S7, S8, S9, S10,
  S11, S12, S13, S14, S15, S16, S17, S18, S19, S20,
  S21, S22, S23, S24, S25, S26, S27, S28, S29, S30,
  S31, S32, S33, S34, S35, S36, S37, S38, S39, S40,
  S41, S42, S43, S44, S45, S46, S47, S48, S49, S50,
  S51, S52, S53, S54,
} from './shots';

const pauseLook: LookDef = {
  grade: (lv) => `saturate(${1 - 0.42 * lv}) contrast(${1 + 0.08 * lv}) hue-rotate(${14 * lv}deg)`,
  Overlay: ({ f }) => (
    <g>
      <HudChip f={f} label="PAUSED" icon="pause" />
      <Dial p={1} readout="00:00" />
    </g>
  ),
};

const dangerLook: LookDef = {
  grade: (lv) => `saturate(${1 + 0.18 * lv}) contrast(${1 + 0.14 * lv}) hue-rotate(${-10 * lv}deg)`,
  jitter: 2.5,
  Overlay: ({ f }) => (
    <g>
      <HudChip f={f} label="SELF-LOCK" icon="dot" />
      <Dial p={0.98} readout="00:00" />
    </g>
  ),
};

export const pauseEveryonePart2 = defineEpisode('PauseEveryonePart2', {
  timeline: timeline as Timeline,
  shots: {
    S1, S2, S3, S4, S5, S6, S7, S8, S9, S10,
    S11, S12, S13, S14, S15, S16, S17, S18, S19, S20,
    S21, S22, S23, S24, S25, S26, S27, S28, S29, S30,
    S31, S32, S33, S34, S35, S36, S37, S38, S39, S40,
    S41, S42, S43, S44, S45, S46, S47, S48, S49, S50,
    S51, S52, S53, S54,
  },
  looks: { pause: pauseLook, danger: dangerLook },
});
