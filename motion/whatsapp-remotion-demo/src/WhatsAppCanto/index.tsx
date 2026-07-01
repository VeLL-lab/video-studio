import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { COLOR } from "../theme";
import { AVATAR_START, COLLAB_START, TOOLS_START } from "../generated/timeline";
import { ContentZone } from "./ContentZone";
import { SpeakerCard } from "./SpeakerCard";
import { IntroTitle } from "./IntroTitle";
import { ChapterNav } from "./ChapterNav";
import { Captions } from "./Captions";
import { BrandBar } from "./BrandBar";
import { ProgressBar } from "./ProgressBar";
import { OutroCTA } from "./OutroCTA";

export const WhatsAppCanto: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: COLOR.cream }}>
      {/* ── Audio ──────────────────────────────────── */}
      <Audio src={staticFile("music_bed.mp3")} volume={0.30} />
      <Sequence from={AVATAR_START} durationInFrames={15}>
        <Audio src={staticFile("sfx_thump.wav")} volume={0.75} />
      </Sequence>
      <Sequence from={TOOLS_START} durationInFrames={15}>
        <Audio src={staticFile("sfx_thump.wav")} volume={0.65} />
      </Sequence>
      <Sequence from={COLLAB_START} durationInFrames={15}>
        <Audio src={staticFile("sfx_thump.wav")} volume={0.55} />
      </Sequence>

      {/* ── Layer 1: Section content (behind card) ── */}
      <ContentZone />

      {/* ── Layer 2: Speaker card (floats above sections) ── */}
      <SpeakerCard />

      {/* ── Layer 3: Intro title overlay (over card, for intro only) ── */}
      <IntroTitle />

      {/* ── Layer 4: UI chrome ──────────────────────── */}
      <ChapterNav />
      <Captions />
      <BrandBar />
      <ProgressBar />

      {/* ── Layer 5: Outro CTA ──────────────────────── */}
      <OutroCTA />
    </AbsoluteFill>
  );
};
