import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLOR, inter, ENTER } from "../theme";
import { BEATS, FOOTAGE_END } from "../generated/timeline";

type Section = { label: string; from: number; to: number };

const SECTIONS: Section[] = [
  { label: "The Call", from: 0, to: BEATS.stageThree.enter },
  { label: "The Diagnosis", from: BEATS.stageThree.enter, to: BEATS.minutes.enter },
  { label: "The Decision", from: BEATS.minutes.enter, to: BEATS.scared.enter },
  { label: "The Moment", from: BEATS.scared.enter, to: FOOTAGE_END },
];

export const SectionLabel: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame >= FOOTAGE_END) return null;

  const current = SECTIONS.find((s) => frame >= s.from && frame < s.to);
  if (!current) return null;

  // Fade in on section start, hold, never fade out
  const sectionAge = frame - current.from;
  const opacity = interpolate(sectionAge, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ENTER,
  });

  // Slide down slightly on section start
  const translateY = interpolate(sectionAge, [0, 12], [-10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ENTER,
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 56,
        left: 40,
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: "rgba(13,17,23,0.72)",
          border: `1px solid ${COLOR.cardBorder}`,
          borderRadius: 20,
          padding: "6px 16px",
        }}
      >
        {/* Accent dot */}
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: COLOR.blue,
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: inter,
            fontSize: 22,
            fontWeight: 600,
            color: COLOR.white,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
          }}
        >
          {current.label}
        </span>
      </div>
    </div>
  );
};
