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
//   1. SpeakerCard (bottom, video layer — Dominant mode only, no shrink/grow here)
//   2. ContentZone (quote card in HOOK only; MESSAGE/PAYOFF are caption-only by design)
//   3. IntroTitle (first 3s)
//   4. Chrome: ChapterNav, BrandBar, ProgressBar (always visible)
//   5. Captions (above chrome)
//   6. OutroSection (top layer, only after FOOTAGE_END)
export const ChrisQuote: React.FC = () => {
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
