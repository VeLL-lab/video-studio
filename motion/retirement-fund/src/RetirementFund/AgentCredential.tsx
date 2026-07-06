import { AbsoluteFill, interpolate } from "remotion";
import { COLOR, inter } from "../theme";
import { AGENT_CREDENTIAL } from "../generated/timeline";
import { FACTS } from "../generated/facts";
import { useBeat } from "./useBeat";

// Verified-agent credential card — reinforces the spoken disclosure
// ("I, David Chan, am a licensed agent of Pacific Life") visually, sourced
// entirely from FACTS, never a typed literal.
export const AgentCredential: React.FC = () => {
  const { visible, enter, exitOpacity } = useBeat(AGENT_CREDENTIAL);
  if (!visible) return null;
  const scale = interpolate(enter, [0, 1], [0.75, 1]);
  const translateY = interpolate(enter, [0, 1], [24, 0]);

  const roleLine = [FACTS.titleEn, FACTS.company].filter(Boolean).join(" · ");

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 150,
          display: "flex",
          justifyContent: "center",
          opacity: enter * exitOpacity,
          transform: `scale(${scale}) translateY(${translateY}px)`,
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
          }}
        >
          <div
            style={{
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
            }}
          >
            ✓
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
