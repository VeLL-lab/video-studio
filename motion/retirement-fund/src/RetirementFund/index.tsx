import { AbsoluteFill } from "remotion";
import { COLOR } from "../theme";
import { SpeakerCard } from "./SpeakerCard";
import { IntroHooks } from "./IntroHooks";
import { TaxDeductionGraphics } from "./TaxDeduction";
import { MoneyRedirectGraphics } from "./MoneyRedirect";
import { PayoutGraphicsGroup } from "./PayoutGraphics";
import { AgentCredential } from "./AgentCredential";
import { CTAGraphics } from "./CTAGraphics";
import { CTAOverlay } from "./CTAOverlay";
import { IntroTitle } from "./IntroTitle";
import { ChapterNav } from "./ChapterNav";
import { Captions } from "./Captions";
import { ComplianceBar } from "./ComplianceBar";
import { BrandBar } from "./BrandBar";
import { ProgressBar } from "./ProgressBar";
import { OutroCTA } from "./OutroCTA";

export const RetirementFund: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: COLOR.cream }}>
      {/* Card floats first; graphics overlay on top of it, in the empty
          background zone above/beside the speaker */}
      <SpeakerCard />
      <IntroHooks />
      <TaxDeductionGraphics />
      <MoneyRedirectGraphics />
      <PayoutGraphicsGroup />
      <AgentCredential />
      <CTAGraphics />
      <CTAOverlay />
      {/* Intro name-drop */}
      <IntroTitle />
      {/* Chrome always on top */}
      <ChapterNav />
      <Captions />
      <ComplianceBar />
      <BrandBar />
      <ProgressBar />
      {/* Outro replaces everything once footage ends */}
      <OutroCTA />
    </AbsoluteFill>
  );
};
