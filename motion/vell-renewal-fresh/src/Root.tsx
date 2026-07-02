import "./index.css";
import { Composition } from "remotion";
import { RenewalFresh } from "./RenewalFresh/index";
import { TOTAL_FRAMES, FPS } from "./generated/timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RenewalFresh"
        component={RenewalFresh}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
