import "./index.css";
import { Composition } from "remotion";
import { HyperframesComparison } from "./HyperframesComparison";
import { TIMELINE } from "./generated/timeline";

export const RemotionRoot: React.FC = () => {
  const durationInFrames = Math.round(TIMELINE.totalDurationS * TIMELINE.fps);

  return (
    <>
      <Composition
        id="HyperframesComparison"
        component={HyperframesComparison}
        durationInFrames={durationInFrames}
        fps={TIMELINE.fps}
        width={1080}
        height={1920}
      />
    </>
  );
};
