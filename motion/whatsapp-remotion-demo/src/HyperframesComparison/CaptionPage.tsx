import React from "react";
import {
  interpolate,
  interpolateColors,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { makeTransform, rotateX, scale, translateY } from "@remotion/animation-utils";
import type { TikTokPage } from "@remotion/captions";

const WHITE = "#FFF8F0";
const AMBER = "#FFC15E";

export const CaptionPage: React.FC<{ readonly page: TikTokPage }> = ({
  page,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeInMs = (frame / fps) * 1000;

  const enter = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.6 },
    durationInFrames: 10,
  });

  const tilt = interpolate(enter, [0, 1], [55, 0]);
  const lift = interpolate(enter, [0, 1], [60, 0]);
  const pageScale = interpolate(enter, [0, 1], [0.7, 1]);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 300,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        perspective: 800,
      }}
    >
      <div
        style={{
          transform: makeTransform([
            rotateX(tilt),
            translateY(lift),
            scale(pageScale),
          ]),
          fontFamily: "Arial, sans-serif",
          fontWeight: 700,
          fontSize: 58,
          textAlign: "center",
          maxWidth: "90%",
          WebkitTextStroke: "4px black",
          paintOrder: "stroke",
        }}
      >
        {page.tokens.map((token) => {
          const startRel = token.fromMs - page.startMs;
          const endRel = token.toMs - page.startMs;
          const active = startRel <= timeInMs && endRel > timeInMs;

          const wordFrame = (timeInMs - startRel) / 1000 * fps;
          const pop = spring({
            frame: active ? wordFrame : 0,
            fps,
            config: { damping: 8, mass: 0.4 },
            durationInFrames: 8,
          });

          const wordScale = active ? interpolate(pop, [0, 1], [1, 1.18]) : 1;
          const color = interpolateColors(active ? 1 : 0, [0, 1], [WHITE, AMBER]);

          return (
            <span
              key={token.fromMs}
              style={{
                display: "inline-block",
                whiteSpace: "pre",
                color,
                transform: `scale(${wordScale})`,
              }}
            >
              {token.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
