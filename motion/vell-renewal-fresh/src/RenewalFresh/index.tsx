import React from "react";
import { AbsoluteFill } from "remotion";
import { COLOR } from "../theme";
import { SpeakerCard } from "./SpeakerCard";
import { ChapterNav } from "./ChapterNav";
import { BrandBar } from "./BrandBar";
import { ProgressBar } from "./ProgressBar";
import { ComplianceBar } from "./ComplianceBar";
import { IntroTitle } from "./IntroTitle";
import { IntroSection } from "./IntroSection";
import { CoverageSection } from "./CoverageSection";
import { LapseSection } from "./LapseSection";
import { ContactSection } from "./ContactSection";
import { Captions } from "./Captions";
import { OutroCTA } from "./OutroCTA";

// Layer order: SpeakerCard → ContentZone → IntroTitle → Chrome → Captions → OutroCTA
export const RenewalFresh: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: COLOR.cream }}>
      {/* Layer 1: Speaker card (video) */}
      <SpeakerCard />

      {/* Layer 2: Section content zones */}
      <IntroSection />
      <CoverageSection />
      <LapseSection />
      <ContactSection />

      {/* Layer 3: Intro title (first ~80 frames) */}
      <IntroTitle />

      {/* Layer 4: Chrome — always visible */}
      <ChapterNav />
      <BrandBar />
      <ProgressBar />
      <ComplianceBar />

      {/* Layer 5: Captions */}
      <Captions />

      {/* Layer 6: Outro — top layer */}
      <OutroCTA />
    </AbsoluteFill>
  );
};
