import "./index.css";
import { Composition } from "remotion";
import { ImanWatches } from "./ImanWatches";
import { DURATION_IN_FRAMES } from "./generated/timeline";
import { W, H, FPS } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ImanWatches"
        component={ImanWatches}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={W}
        height={H}
      />
    </>
  );
};
