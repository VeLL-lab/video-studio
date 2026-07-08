import "./index.css";
import { Composition } from "remotion";
import { RobertRaw } from "./RobertRaw";
import { DURATION_IN_FRAMES } from "./generated/timeline";
import { W, H, FPS } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RobertRaw"
        component={RobertRaw}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={W}
        height={H}
      />
    </>
  );
};
