import React from 'react';
import { defineEpisode, Timeline, LookDef, HudChip, Dial } from '../../engine';
import timeline from './timeline.json';
import { S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13 } from './shots';

// The power's look: while time/everyone is paused, the frame cools into a crisp slate stillness,
// a PAUSED chip blinks in the corner, and a frozen stopwatch dial locks at 00:00.
const pauseLook: LookDef = {
  grade: (lv) => `saturate(${1 - 0.42 * lv}) contrast(${1 + 0.08 * lv}) hue-rotate(${14 * lv}deg)`,
  Overlay: ({ f }) => (
    <g>
      <HudChip f={f} label="PAUSED" icon="pause" />
      <Dial p={1} readout="00:00" />
    </g>
  ),
};

export const pauseEveryone = defineEpisode('PauseEveryone', {
  timeline: timeline as Timeline,
  shots: { S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13 },
  looks: { pause: pauseLook },
});
