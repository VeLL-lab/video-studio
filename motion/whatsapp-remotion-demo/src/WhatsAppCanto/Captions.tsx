import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { createTikTokStyleCaptions, Caption } from "@remotion/captions";
import captionsData from "../../public/captions.json";
import { inter } from "../theme";
import { FOOTAGE_END, INTRO_OUT } from "../generated/timeline";

const captions = captionsData as Caption[];

const { pages } = createTikTokStyleCaptions({
  captions,
  combineTokensWithinMilliseconds: 2200,
});

// Suppress captions during intro overlay and outro
const SUPPRESS: Array<[number, number]> = [
  [0,          INTRO_OUT + 10],
  [FOOTAGE_END, Infinity],
];

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (SUPPRESS.some(([a, b]) => frame >= a && frame < b)) return null;

  const ms = (frame / fps) * 1000;
  const page = pages.find((p) => ms >= p.startMs && ms < p.startMs + p.durationMs);
  if (!page) return null;

  const opacity = interpolate(
    ms,
    [
      page.startMs,
      page.startMs + 80,
      page.startMs + page.durationMs - 80,
      page.startMs + page.durationMs,
    ],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const bottomPos = 90;

  return (
    <div
      style={{
        position: "absolute",
        bottom: bottomPos,
        left: 60,
        right: 60,
        textAlign: "center",
        pointerEvents: "none",
        opacity,
      }}
    >
      <div
        style={{
          display: "inline-block",
          background: "rgba(42,38,32,0.82)",
          borderRadius: 12,
          padding: "10px 24px",
        }}
      >
        <span
          style={{
            fontFamily: inter,
            fontSize: 38,
            fontWeight: 600,
            color: "#FFFFFF",
            lineHeight: 1.4,
          }}
        >
          {page.tokens.map((tok) => tok.text).join("")}
        </span>
      </div>
    </div>
  );
};
