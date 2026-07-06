import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, inter } from "../theme";
import { INTRO_OUT } from "../generated/timeline";
import { FACTS } from "../generated/facts";

// Small lower-third credit only — this is found footage, not a DAJA AI client
// (see production-brief.md "Step 0"). No full-screen title takeover.
export const IntroTitle: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame > INTRO_OUT + 12) return null;

  const enter = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });
  const exit = interpolate(frame, [INTRO_OUT - 10, INTRO_OUT + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });
  const opacity = enter * (1 - exit);

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        bottom: 220,
        opacity,
        transform: `translateY(${(1 - enter) * 16}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          flexDirection: "column",
          gap: 4,
          background: "rgba(13,17,23,0.72)",
          borderRadius: 10,
          padding: "12px 20px",
        }}
      >
        <span style={{ fontFamily: inter, fontSize: 22, fontWeight: 800, color: "#FFFFFF", letterSpacing: 1 }}>
          {FACTS.nameEn}
        </span>
        <span style={{ fontFamily: inter, fontSize: 13, fontWeight: 500, color: COLOR.terracotta, letterSpacing: 2, textTransform: "uppercase" }}>
          On His First Watch
        </span>
      </div>
    </div>
  );
};
