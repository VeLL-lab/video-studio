import React from "react";
import { COLOR, W, H } from "../theme";
import { SpeakerCard } from "./SpeakerCard";
import { ChapterNav } from "./ChapterNav";
import { IntroTitle } from "./IntroTitle";
import { WorkflowSection } from "./WorkflowSection";
import { CTASection } from "./CTASection";
import { Captions } from "./Captions";
import { BrandBar } from "./BrandBar";
import { ProgressBar } from "./ProgressBar";
import { OutroCTA } from "./OutroCTA";

export const DaajiWalking: React.FC = () => {

  return (
    <div
      style={{
        width: W,
        height: H,
        background: COLOR.cream,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Layer 1: Speaker card (walking footage) */}
      <SpeakerCard />

      {/* Layer 2: Workflow content overlays */}
      <WorkflowSection />
      <CTASection />

      {/* Layer 3: Intro dark overlay */}
      <IntroTitle />

      {/* Layer 4: Chrome */}
      <ChapterNav />
      <BrandBar />
      <ProgressBar />

      {/* Layer 5: Captions */}
      <Captions />

      {/* Layer 6: Outro */}
      <OutroCTA />
    </div>
  );
};
