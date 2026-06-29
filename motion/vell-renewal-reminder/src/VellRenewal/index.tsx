import { AbsoluteFill } from "remotion";
import { COLOR } from "../theme";
import { ContentZone } from "./ContentZone";
import { SpeakerCard } from "./SpeakerCard";
import { IntroTitle } from "./IntroTitle";
import { ChapterNav } from "./ChapterNav";
import { Captions } from "./Captions";
import { ComplianceBar } from "./ComplianceBar";
import { ProgressBar } from "./ProgressBar";

export const VellRenewal: React.FC = () => {
  return (
    // Base is cream — sections override with dark where needed
    <AbsoluteFill style={{ background: COLOR.cream }}>
      {/* Section content renders first (behind the card) */}
      <ContentZone />
      {/* Card floats on top of all section content */}
      <SpeakerCard />
      {/* Intro overlay darkens everything including the card */}
      <IntroTitle />
      {/* UI chrome is always on top */}
      <ChapterNav />
      <Captions />
      <ComplianceBar />
      <ProgressBar />
    </AbsoluteFill>
  );
};
