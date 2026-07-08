import { useCurrentFrame } from "remotion";
import { OUTRO_FROM, CHAPTERS } from "../generated/timeline";
import { IntroSection } from "./IntroSection";
import { CompareSection } from "./CompareSection";
import { OriginSection } from "./OriginSection";

export const ContentZone: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= OUTRO_FROM) return null;

  if (frame < CHAPTERS[1].at) return <IntroSection />;
  if (frame < CHAPTERS[2].at) return <CompareSection />;
  return <OriginSection />;
};
