import { useCurrentFrame } from "remotion";
import { CLUSTERS, OUTRO_FROM } from "../generated/timeline";
import { QuoteSection } from "./QuoteSection";

// MESSAGE and PAYOFF chapters have no ContentZone element by design (confirmed in
// production-brief.md's Visual Opportunity Analysis — no number/UI/process to anchor
// a graphic to; the karaoke caption itself is the section's non-trivial animation).
export const ContentZone: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= OUTRO_FROM) return null;

  const cluster = CLUSTERS.find((c) => frame >= c.start && frame < c.end);
  if (cluster?.id === "quote") return <QuoteSection />;

  return null;
};
