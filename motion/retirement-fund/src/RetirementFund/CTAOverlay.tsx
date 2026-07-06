import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLOR, inter } from "../theme";
import { CTA } from "../generated/timeline";
import { FACTS } from "../generated/facts";

// Just the action pill — the question/headline is already carried by
// CTAGraphics (the big "How much could YOU save?" callout) and the
// WhatsApp bubble above; repeating a third headline here read as redundant
// with the live caption, so this stays a single, clear call to action.
export const CTAOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < CTA.start || frame > CTA.end) return null;

  const age = frame - CTA.start;
  const enter = spring({ frame: age, fps, config: { damping: 16, stiffness: 200 } });
  const translateY = interpolate(enter, [0, 1], [30, 0]);
  const opacity = interpolate(enter, [0, 1], [0, 1]);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          bottom: 230,
          opacity,
          transform: `translateY(${translateY}px)`,
        }}
      >
        <div
          style={{
            background: COLOR.terracotta,
            borderRadius: 14,
            padding: "22px 0",
            textAlign: "center",
            fontFamily: inter,
            fontWeight: 800,
            fontSize: 28,
            color: "#FFFFFF",
            boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
          }}
        >
          {"Message "}
          {FACTS.nameEn.split(" ")[0]}
          {" for your numbers 👇"}
        </div>
      </div>
    </AbsoluteFill>
  );
};
