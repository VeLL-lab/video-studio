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
        background: "rgba(13,17,23,0.88)",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
      }}
    >
      <span style={{ fontFamily: inter, fontSize: 15, fontWeight: 800, letterSpacing: 2, color: COLOR.bgText }}>
        {FACTS.company}
      </span>
      <span style={{ width: 4, height: 4, borderRadius: 2, background: COLOR.terracotta }} />
      <span style={{ fontFamily: inter, fontSize: 13, fontWeight: 500, letterSpacing: 1, color: COLOR.bgTextSoft }}>
        Style Study
      </span>
    </div>
  );
};
