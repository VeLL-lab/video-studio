import { AbsoluteFill } from "remotion";
import { COLOR, inter } from "../theme";
import { FACTS } from "../generated/facts";

// Persistent every frame from f0 (compose-director.md). Sits in the cream
// gap below the SpeakerCard (card bottom=1800, BrandBar.y=1848) — not
// overlaid on the video — matching vell-renewal-fresh/dajaai-walking-fresh.
// licenseNo is empty for this build (never spoken, not supplied) — the
// license clause is omitted rather than filled with an invented number.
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
          top: 1808,
          left: 0,
          right: 0,
          height: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontFamily: inter,
            fontSize: 11,
            fontWeight: 600,
            color: COLOR.inkSoft,
            opacity: 0.75,
            letterSpacing: 0.4,
          }}
        >
          {parts.join("  ·  ")}
        </span>
      </div>
    </AbsoluteFill>
  );
};
