import React from 'react';
import { defineEpisode, Timeline, LookDef, HudChip, Dial } from '../../engine';
import timeline from './timeline.json';
import {
  S1, S2, S3, S4, S5, S6, S7, S8, S9, S10,
  S11, S12, S13, S14, S15, S16, S17, S18, S19, S20,
  S21, S22, S23, S24, S25, S26, S27, S28, S29, S30,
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

export const pauseEveryoneFull = defineEpisode('PauseEveryoneFull', {
  timeline: timeline as Timeline,
  shots: {
    S1, S2, S3, S4, S5, S6, S7, S8, S9, S10,
    S11, S12, S13, S14, S15, S16, S17, S18, S19, S20,
    S21, S22, S23, S24, S25, S26, S27, S28, S29, S30,
  },
  looks: { pause: pauseLook },
});
