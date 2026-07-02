import "./index.css";
import React from "react";
import { Composition } from "remotion";
import { DaajiWalking } from "./DaajiWalking";
import { FPS, TOTAL_FRAMES } from "./generated/timeline";
import { W, H } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DaajiWalking"
        component={DaajiWalking}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={W}
        height={H}
      />
    </>
  );
};
