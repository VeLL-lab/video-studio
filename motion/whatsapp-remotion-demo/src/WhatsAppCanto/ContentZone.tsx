import React from "react";
import { useCurrentFrame } from "remotion";
import { AVATAR_START, COLLAB_START, OUTRO_FROM, POEM_START, TOOLS_START } from "../generated/timeline";
import { PoemSection } from "./PoemSection";
import { AvatarSection } from "./AvatarSection";
import { ToolsSection } from "./ToolsSection";
import { CollabSection } from "./CollabSection";

// Routes to the appropriate full-canvas section based on current frame.
// SpeakerCard and chrome float above this layer — no zone constraints needed here.
export const ContentZone: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame >= OUTRO_FROM) return null;
  if (frame >= COLLAB_START) return <CollabSection />;
  if (frame >= TOOLS_START)  return <ToolsSection />;
  if (frame >= AVATAR_START) return <AvatarSection />;
  if (frame >= POEM_START)   return <PoemSection />;

  // Gap frames (f0–f109 intro) — cream base from index shows through
  return null;
};
