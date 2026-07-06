import "./index.css";
import { Composition } from "remotion";
import { RetirementFund } from "./RetirementFund";
import { TOTAL_FRAMES } from "./generated/timeline";
import { W, H, FPS } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RetirementFund"
        component={RetirementFund}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={W}
        height={H}
      />
    </>
  );
};
