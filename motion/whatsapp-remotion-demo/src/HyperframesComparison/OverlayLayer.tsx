import React from "react";
import { Sequence, useVideoConfig } from "remotion";
import { TIMELINE } from "../generated/timeline";
import { NameCard } from "./overlays/NameCard";
import { AvatarPill } from "./overlays/AvatarPill";
import { ClosingTitle } from "./overlays/ClosingTitle";

const OVERLAY_COMPONENTS: Record<string, React.FC> = {
  slot_1: NameCard,
  slot_2: AvatarPill,
  slot_3: ClosingTitle,
};

export const OverlayLayer: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <>
      {TIMELINE.overlays.map((overlay) => {
        const Component = OVERLAY_COMPONENTS[overlay.id];
        if (!Component) return null;

        const from = Math.round(overlay.startInOutput * fps);
        const durationInFrames = Math.round(overlay.duration * fps);

        return (
          <Sequence key={overlay.id} from={from} durationInFrames={durationInFrames}>
            <Component />
          </Sequence>
        );
      })}
    </>
  );
};
