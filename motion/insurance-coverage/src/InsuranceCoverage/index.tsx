import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { COLOR } from "../theme";
import { BEATS, FOOTAGE_END } from "../generated/timeline";
import { ContentZone } from "./ContentZone";
import { SpeakerCard } from "./SpeakerCard";
import { BRoll } from "./BRoll";
import { SectionLabel } from "./SectionLabel";
import { Captions } from "./Captions";
import { ProgressBar } from "./ProgressBar";
import { OutroCTA } from "./OutroCTA";

export const InsuranceCoverage: React.FC = () => {
  const frame = useCurrentFrame();
  const inFootage = frame < FOOTAGE_END;

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      {/* ── Audio ────────────────────────────────────────── */}
      {/* Voice — plays through all footage + outro */}
      <Audio src={staticFile("audio/voice_denoised.wav")} volume={1} />
      {/* Music bed — Silent Descent (Mixkit 614, 160s) */}
      <Audio src={staticFile("audio/music_bed.mp3")} volume={0.38} />
      {/* SFX impact hits */}
      <Sequence from={BEATS.stageThree.enter} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx_thump.wav")} volume={0.75} />
      </Sequence>
      <Sequence from={BEATS.covered.enter} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx_thump.wav")} volume={0.65} />
      </Sequence>

      {/* ── Layer 1: B-roll cutaway ──────────────────────── */}
      <BRoll />

      {/* ── Layer 2: Content canvas (above b-roll so STAGE THREE  */}
      {/*   chromatic text burns through the hospital footage)  ─── */}
      {inFootage && <ContentZone />}

      {/* ── Layer 3: Speaker card (floats above everything) ─ */}
      <SpeakerCard />

      {/* ── Layer 4: UI chrome ──────────────────────────── */}
      <SectionLabel />
      <Captions />
      <ProgressBar />

      {/* ── Layer 5: CTA outro ──────────────────────────── */}
      <OutroCTA />
    </AbsoluteFill>
  );
};
