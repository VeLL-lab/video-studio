import { AbsoluteFill } from "remotion";
import { inter } from "../theme";
import { FACTS } from "../generated/facts";

// Persistent every frame from f0 (compose-director.md). licenseNo is empty
// for this build (never spoken, not supplied) — the license clause is
// omitted rather than filled with an invented number.
export const ComplianceBar: React.FC = () => {
  const parts = [
    FACTS.company,
    "For reference only, not financial advice",
    FACTS.licenseNo ? `Lic. ${FACTS.licenseNo}` : null,
  ].filter(Boolean);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          bottom: 165,
          left: 0,
          right: 0,
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily: inter,
            fontSize: 11,
            fontWeight: 600,
            color: "rgba(255,255,255,0.75)",
            textShadow: "0 1px 6px rgba(0,0,0,0.6)",
            letterSpacing: 0.4,
          }}
        >
          {parts.join("  ·  ")}
        </span>
      </div>
    </AbsoluteFill>
  );
};
