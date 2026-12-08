import React from 'react';
import { Composition } from 'remotion';
import './engine/fonts';
import { STUDIO } from './studio.config';
import { EPISODES } from './episodes';
import { CastSheet } from './CastSheet';
import { Ep1ArtThumbnail, Ep1BankThumbnail, Ep1PauseShortFrame, Ep1PauseThumbnail, Ep2UnpauseThumbnail, PhirKyaHogaAvatar, PhirKyaHogaBanner } from './ChannelBrand';

// Every episode gets two compositions: <Id> (the film) and <Id>Board (one frame per shot, at its key frame, for the
// storyboard). Cast renders the cast sheet.
//   npx remotion studio src/index.ts --port 3430

export const Root: React.FC = () => {
  const common = { width: STUDIO.width, height: STUDIO.height, fps: STUDIO.fps };
  return (
    <>
      {EPISODES.map((e) => (
        <React.Fragment key={e.id}>
          <Composition id={e.id} component={e.Main} durationInFrames={Math.max(1, e.total)} {...common} />
          <Composition id={`${e.id}Board`} component={e.Board} durationInFrames={Math.max(1, e.shotCount)} {...common} />
        </React.Fragment>
      ))}
      <Composition id="Cast" component={CastSheet} durationInFrames={1} {...common} />
      <Composition id="PhirKyaHogaAvatar" component={PhirKyaHogaAvatar} durationInFrames={1} width={800} height={800} fps={STUDIO.fps} />
      <Composition id="PhirKyaHogaBanner" component={PhirKyaHogaBanner} durationInFrames={1} width={2560} height={1440} fps={STUDIO.fps} />
      <Composition id="Ep1PauseThumbnail" component={Ep1PauseThumbnail} durationInFrames={1} width={1280} height={720} fps={STUDIO.fps} />
      <Composition id="Ep1ArtThumbnail" component={Ep1ArtThumbnail} durationInFrames={1} width={1280} height={720} fps={STUDIO.fps} />
      <Composition id="Ep1BankThumbnail" component={Ep1BankThumbnail} durationInFrames={1} width={1280} height={720} fps={STUDIO.fps} />
      <Composition id="Ep2UnpauseThumbnail" component={Ep2UnpauseThumbnail} durationInFrames={1} width={1280} height={720} fps={STUDIO.fps} />
      <Composition id="Ep1PauseShortFrame" component={Ep1PauseShortFrame} durationInFrames={1} width={1080} height={1920} fps={STUDIO.fps} />
    </>
  );
};
