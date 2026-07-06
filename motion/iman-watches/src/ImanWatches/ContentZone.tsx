import { useCurrentFrame } from "remotion";
import { CLUSTERS, OUTRO_FROM } from "../generated/timeline";
import { OriginSection } from "./OriginSection";
import { CollectionSection } from "./CollectionSection";
import { RevealSection } from "./RevealSection";

// Renders over the SpeakerCard (see ImanWatches/index.tsx layer order). Outro is
// handled separately as the top-most layer, only after OUTRO_FROM.
export const ContentZone: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= OUTRO_FROM) return null;

  const cluster = CLUSTERS.find((c) => frame >= c.start && frame < c.end);
  if (cluster?.id === "origin") return <OriginSection />;
  if (cluster?.id === "collection") return <CollectionSection />;
  if (cluster?.id === "reveal") return <RevealSection />;

  return null;
};
