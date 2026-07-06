import { AbsoluteFill, interpolate } from "remotion";
import { COLOR, inter, CONTENT_TOP } from "../theme";
import { AGENT_CREDENTIAL } from "../generated/timeline";
import { FACTS } from "../generated/facts";
import { useBeat } from "./useBeat";

// Verified-agent credential card — reinforces the spoken disclosure
// ("I, David Chan, am a licensed agent of Pacific Life") visually, sourced
// entirely from FACTS, never a typed literal. Flips in (rotateY) with a
// shimmer sweep across the checkmark on landing, instead of scale+translateY.
export const AgentCredential: React.FC = () => {
  const { visible, age, enter, exitOpacity } = useBeat(AGENT_CREDENTIAL);
  if (!visible) return null;
  const rotateY = interpolate(enter, [0, 1], [75, 0]);

  const shimmerAge = age - 14;
  const shimmerX = interpolate(shimmerAge, [0, 16], [-70, 70], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shimmerOpacity = shimmerAge >= 0 && shimmerAge <= 16 ? 1 : 0;

  const roleLine = [FACTS.titleEn, FACTS.company].filter(Boolean).join(" · ");

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: CONTENT_TOP,
          display: "flex",
          justifyContent: "center",
          opacity: enter * exitOpacity,
          perspective: 900,
        }}
      >
        <div
          style={{
            background: "#FFFFFF",
            borderRadius: 26,
            padding: "32px 44px",
            boxShadow: `0 22px 54px ${COLOR.shadow}`,
            display: "flex",
            alignItems: "center",
            gap: 26,
            maxWidth: 820,
            transform: `rotateY(${rotateY}deg)`,
          }}
        >
          <div
            style={{
              position: "relative",
              width: 84,
              height: 84,
              borderRadius: "50%",
              background: COLOR.good,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 42,
              color: "#FFFFFF",
              flexShrink: 0,
              overflow: "hidden",
            }}
          >
            ✓
            <div
              style={{
                position: "absolute",
                inset: -10,
                opacity: shimmerOpacity,
                transform: `translateX(${shimmerX}px) rotate(20deg)`,
                background:
                  "linear-gradient(90deg, transparent 40%, rgba(255,255,255,0.75) 50%, transparent 60%)",
              }}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontFamily: inter, fontWeight: 800, fontSize: 40, color: COLOR.ink }}>
              {FACTS.nameEn}
            </span>
            <span
              style={{
                fontFamily: inter,
                fontWeight: 600,
                fontSize: 22,
                color: COLOR.inkSoft,
                letterSpacing: 0.5,
              }}
            >
              Verified · {roleLine}
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
