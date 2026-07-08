import { AbsoluteFill } from "remotion";
import { COLOR } from "../theme";
import { SpeakerCard } from "./SpeakerCard";
import { ContentZone } from "./ContentZone";
import { IntroTitle } from "./IntroTitle";
import { ChapterNav } from "./ChapterNav";
import { BrandBar } from "./BrandBar";
import { ProgressBar } from "./ProgressBar";
import { Captions } from "./Captions";
import { OutroSection } from "./OutroSection";

// Layer stack per compose-director.md — do not reorder:
//   1. SpeakerCard (bottom) — Dominant (contain-fit)/Workflow (cover-fit) schedule
//   2. ContentZone (Intro/Compare/Origin sections)
//   3. IntroTitle (first 3s)
//   4. Chrome: ChapterNav, BrandBar, ProgressBar
//   5. Captions
//   6. OutroSection (top, only after FOOTAGE_END)
export const RobertRaw: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: COLOR.cream }}>
      <SpeakerCard />
      <ContentZone />
      <IntroTitle />
      <ChapterNav />
      <BrandBar />
      <ProgressBar />
      <Captions />
      <OutroSection />
    </AbsoluteFill>
  );
};
