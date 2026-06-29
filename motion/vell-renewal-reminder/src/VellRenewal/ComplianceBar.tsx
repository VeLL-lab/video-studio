import { AbsoluteFill } from "remotion";
import { COLOR, COMPLIANCE, W, inter, tc } from "../theme";
import { COMPLIANCE as C } from "../generated/compliance";

// Persistent regulatory strip — required on every single frame for HK insurance content.
export const ComplianceBar: React.FC = () => {
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: COMPLIANCE.y,
          width: W,
          height: COMPLIANCE.h,
          background: "rgba(13,17,23,0.94)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          paddingInline: 32,
        }}
      >
        <span
          style={{ fontFamily: tc, color: "#FFF", fontSize: 26, fontWeight: 700 }}
        >
          {C.agentNameZh} {C.agentNameEn}
        </span>
        <Dot />
        <span
          style={{ fontFamily: tc, color: "rgba(255,255,255,0.78)", fontSize: 22 }}
        >
          {C.titleZh}
        </span>
        <Dot />
        <span
          style={{
            fontFamily: inter,
            color: "rgba(255,255,255,0.78)",
            fontSize: 20,
            letterSpacing: 0.5,
          }}
        >
          {C.licenseNo}
        </span>
        <Dot />
        <span
          style={{ fontFamily: tc, color: "rgba(255,255,255,0.78)", fontSize: 22 }}
        >
          {C.insurer}
        </span>
      </div>
    </AbsoluteFill>
  );
};

const Dot: React.FC = () => (
  <span style={{ color: COLOR.terracotta, fontSize: 16, opacity: 0.9 }}>•</span>
);
