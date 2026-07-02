import React from "react";
import { AbsoluteFill } from "remotion";
import { COLOR } from "../theme";
import { SpeakerCard } from "./SpeakerCard";
import { ChapterNav } from "./ChapterNav";
import { IntroTitle } from "./IntroTitle";
import { WorkflowSection } from "./WorkflowSection";
import { CTASection } from "./CTASection";
import { WorkflowVisuals } from "./WorkflowVisuals";
import { Captions } from "./Captions";
import { BrandBar } from "./BrandBar";
import { ProgressBar } from "./ProgressBar";

export const DaajiWalking: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: COLOR.cream }}>
      {/* Layer 1: Speaker video card */}
      <SpeakerCard />

      {/* Layer 2: Chapter nav (top bar) */}
      <ChapterNav />

      {/* Layer 3: Section-specific overlays */}
      <IntroTitle />
      <WorkflowSection />
      <WorkflowVisuals />
      <CTASection />

      {/* Layer 4: Captions */}
      <Captions />

      {/* Layer 5: Brand + progress (always on top) */}
      <BrandBar />
      <ProgressBar />
    </AbsoluteFill>
  );
};
