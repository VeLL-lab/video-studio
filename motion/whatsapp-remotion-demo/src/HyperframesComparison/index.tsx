import React from "react";
import { AbsoluteFill } from "remotion";
import { VideoTimeline } from "./VideoTimeline";
import { CaptionsLayer } from "./CaptionsLayer";
import { OverlayLayer } from "./OverlayLayer";

export const HyperframesComparison: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <VideoTimeline />
      <CaptionsLayer />
      <OverlayLayer />
    </AbsoluteFill>
  );
};
