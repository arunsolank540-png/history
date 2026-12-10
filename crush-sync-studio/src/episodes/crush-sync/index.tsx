import React from 'react';
import { defineEpisode, HudChip, LookDef, Timeline } from '../../engine';
import timeline from './timeline.json';
import {
  S1, S2, S3, S4, S5, S6, S7, S8, S9, S10,
  S11, S12, S13, S14, S15, S16, S17, S18, S19, S20,
  S21, S22, S23, S24, S25, S26, S27, S28, S29, S30,
  S31, S32, S33, S34, S35, S36, S37, S38, S39, S40,
  S41, S42, S43, S44, S45, S46, S47, S48, S49, S50,
  S51, S52,
} from './shots';

const syncLook: LookDef = {
  grade: (lv) => `saturate(${1 + 0.16 * lv}) contrast(${1 + 0.08 * lv})`,
  Overlay: ({ f }) => <HudChip f={f} label="SYNCED" icon="dot" />,
};

const chillLook: LookDef = {
  grade: (lv) => `saturate(${1 - 0.35 * lv}) contrast(${1 + 0.08 * lv}) hue-rotate(${14 * lv}deg)`,
  Overlay: ({ f }) => <HudChip f={f} label="CHILL" icon="dot" />,
};

export const crushSync = defineEpisode('CrushSync', {
  timeline: timeline as Timeline,
  shots: {
    S1, S2, S3, S4, S5, S6, S7, S8, S9, S10,
    S11, S12, S13, S14, S15, S16, S17, S18, S19, S20,
    S21, S22, S23, S24, S25, S26, S27, S28, S29, S30,
    S31, S32, S33, S34, S35, S36, S37, S38, S39, S40,
    S41, S42, S43, S44, S45, S46, S47, S48, S49, S50,
    S51, S52,
  },
  looks: { sync: syncLook, chill: chillLook },
});
