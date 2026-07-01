import { Composition } from "remotion";
import { DaajiWalking } from "./DaajiWalking";
import { FPS, TOTAL_FRAMES } from "./generated/timeline";
import "./index.css";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DaajiWalking"
        component={DaajiWalking}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
