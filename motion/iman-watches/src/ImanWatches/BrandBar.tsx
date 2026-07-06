import { BRAND, COLOR, W, inter } from "../theme";
import { FACTS } from "../generated/facts";

export const BrandBar: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: BRAND.y,
        width: W,
        height: BRAND.h,
        background: "rgba(242,235,224,0.92)",
        borderTop: "1px solid rgba(42,38,32,0.08)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
      }}
    >
      <span
        style={{
          fontFamily: inter,
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: 2,
          color: COLOR.ink,
        }}
      >
        {FACTS.company}
      </span>
      <span style={{ width: 4, height: 4, borderRadius: 2, background: COLOR.terracotta }} />
      <span
        style={{
          fontFamily: inter,
          fontSize: 13,
          fontWeight: 500,
          letterSpacing: 1,
          color: COLOR.inkSoft,
        }}
      >
        Style Study
      </span>
    </div>
  );
};
