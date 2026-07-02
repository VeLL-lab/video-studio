import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, inter } from "../theme";
import captionsData from "../generated/captions.json";
import { FOOTAGE_END } from "../generated/timeline";

const SUPPRESS_INTRO_UNTIL = 65;

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < SUPPRESS_INTRO_UNTIL) return null;
  if (frame >= FOOTAGE_END) return null;

  const ms = (frame / fps) * 1000;
  const active = captionsData.find((c) => ms >= c.startMs && ms < c.endMs);
  if (!active) return null;

  const dur = active.endMs - active.startMs;
  const progress = dur < 200
    ? 1
    : interpolate(ms, [active.startMs, active.endMs], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  const chars = active.text.split("");
  const highlightedCount = progress * chars.length;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 90,
        left: 40,
        right: 40,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: "rgba(42,38,32,0.82)",
          borderRadius: 12,
          padding: "10px 28px",
          maxWidth: 900,
        }}
      >
        <span
          style={{
            fontFamily: inter,
            fontSize: 40,
            fontWeight: 700,
            lineHeight: 1.3,
          }}
        >
          {chars.map((ch, i) => (
            <span
              key={i}
              style={{ color: i < highlightedCount ? COLOR.terracotta : "#FFFFFF" }}
            >
              {ch}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
};
