import { AbsoluteFill } from "remotion";
import { COLOR, inter, BRAND } from "../theme";
import { FACTS } from "../generated/facts";

// Solid cream bar with a top border line — sits in the cream gap below the
// SpeakerCard (never over footage), matching vell-renewal-fresh/
// dajaai-walking-fresh. Not a dark gradient-over-video treatment.
export const BrandBar: React.FC = () => {
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: BRAND.y,
          left: 0,
          right: 0,
          height: BRAND.h,
          background: COLOR.cream,
          borderTop: `1px solid ${COLOR.line}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
        }}
      >
        <span
          style={{
            fontFamily: inter,
            fontWeight: 700,
            fontSize: 16,
            letterSpacing: 3,
            color: COLOR.terracotta,
            textTransform: "uppercase",
          }}
        >
          DAJA AI
        </span>
        <span style={{ color: COLOR.line, fontSize: 14 }}>·</span>
        <span
          style={{
            fontFamily: inter,
            fontWeight: 500,
            fontSize: 14,
            color: COLOR.inkSoft,
            letterSpacing: 1,
          }}
        >
          {FACTS.company}
        </span>
      </div>
    </AbsoluteFill>
  );
};
