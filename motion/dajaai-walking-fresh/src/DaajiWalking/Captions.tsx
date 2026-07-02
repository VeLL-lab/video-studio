import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, inter, tc } from "../theme";
import captions from "../../public/captions.json";

type Phrase = { text: string; startMs: number; endMs: number };

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (frame / fps) * 1000;

  const phrase = (captions as Phrase[]).find(
    (c) => ms >= c.startMs && ms < c.endMs
  );

  if (!phrase) return null;

  const { text, startMs, endMs } = phrase;
  const chars = text.split("");
  const duration = endMs - startMs;

  // Short phrases (< 200ms) — fully highlighted immediately
  const progress = duration < 200
    ? chars.length
    : Math.floor(
        Math.min(
          ((ms - startMs) / (endMs - startMs)) * chars.length,
          chars.length
        )
      );

  void inter;
  void tc;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          bottom: 90,
          left: 40,
          right: 40,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            background: "rgba(0,0,0,0.60)",
            borderRadius: 14,
            padding: "12px 24px",
            maxWidth: "90%",
          }}
        >
          <div
            style={{
              fontFamily: tc,
              fontSize: 38,
              fontWeight: 700,
              lineHeight: 1.3,
              textAlign: "center" as const,
            }}
          >
            {chars.map((ch, i) => (
              <span
                key={i}
                style={{
                  color: i < progress ? COLOR.terracotta : "#FFFFFF",
                }}
              >
                {ch}
              </span>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
