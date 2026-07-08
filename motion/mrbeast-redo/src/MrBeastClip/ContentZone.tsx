import { useCurrentFrame } from "remotion";
import { CLUSTERS, OUTRO_FROM } from "../generated/timeline";
import { IdeationSection } from "./IdeationSection";
import { TimelineSection } from "./TimelineSection";
import { BudgetSection } from "./BudgetSection";

export const ContentZone: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= OUTRO_FROM) return null;

  const cluster = CLUSTERS.find((c) => frame >= c.start && frame < c.end);
  if (cluster?.id === "ideation") return <IdeationSection />;
  if (cluster?.id === "timeline") return <TimelineSection />;
  if (cluster?.id === "budget") return <BudgetSection />;

  return null;
};
