import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { createTikTokStyleCaptions, Caption } from "@remotion/captions";
import captionsData from "../generated/captions.json";
import { COLOR, inter } from "../theme";
import { BEATS, FOOTAGE_END } from "../generated/timeline";

const captions = captionsData as Caption[];

// Sentence-length chunks — clean read, not kinetic word-by-word
const { pages } = createTikTokStyleCaptions({
  captions,
  combineTokensWithinMilliseconds: 1400,
});

// Suppress captions when AE overlays / impact text own the frame
const SUPPRESS: Array<[number, number]> = [
  [BEATS.stageThree.enter - 4, BEATS.stageThree.exit + 8],
  [BEATS.scared.enter - 4, BEATS.covered.exit + 8],
  [BEATS.clarity.enter - 4, FOOTAGE_END],
];

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame >= FOOTAGE_END) return null;
  if (SUPPRESS.some(([a, b]) => frame >= a && frame < b)) return null;

  const ms = (frame / fps) * 1000;
  const page = pages.find((p) => ms >= p.startMs && ms < p.startMs + p.durationMs);
  if (!page) return null;

  const opacity = interpolate(
    ms,
    [
      page.startMs,
      page.startMs + 100,
      page.startMs + page.durationMs - 80,
      page.startMs + page.durationMs,
    ],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        position: "absolute",
        bottom: 90,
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
          background: "rgba(13,17,23,0.75)",
          borderRadius: 12,
          padding: "12px 26px",
        }}
      >
        {/* Per-token active word highlighted in blue — kinetic feel */}
        {page.tokens.map((tok, i) => {
          const active = ms >= tok.fromMs && ms < tok.toMs;
          return (
            <span
              key={i}
              style={{
                fontFamily: inter,
                fontSize: 46,
                fontWeight: 700,
                color: active ? COLOR.blue : COLOR.white,
                lineHeight: 1.3,
              }}
            >
              {tok.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
