import { useCurrentFrame } from "remotion";
import { CLUSTERS, OUTRO_FROM, QR_FROM } from "../generated/timeline";
import { RenewalSection } from "./RenewalSection";
import { CoverageSection } from "./CoverageSection";
import { LapseSection } from "./LapseSection";
import { ContactSection } from "./ContactSection";
import { OutroSection } from "./OutroSection";

// Renders the appropriate full-canvas section based on current frame.
// The SpeakerCard floats above this layer, so no zone constraints needed here.
export const ContentZone: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame >= OUTRO_FROM) return <OutroSection />;
  if (frame >= QR_FROM)    return <ContactSection />;

  const cluster = CLUSTERS.find((c) => frame >= c.start && frame < c.end);
  if (cluster?.id === "renewal")  return <RenewalSection />;
  if (cluster?.id === "coverage") return <CoverageSection />;
  if (cluster?.id === "why")      return <LapseSection />;

  // Gap frames — cream base from index.tsx shows through
  return null;
};
