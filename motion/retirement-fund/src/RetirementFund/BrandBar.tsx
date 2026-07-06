import { AbsoluteFill } from "remotion";
import { COLOR, inter, BRAND } from "../theme";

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
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 100%)",
        }}
      >
        <span
          style={{
            fontFamily: inter,
            fontWeight: 700,
            fontSize: 16,
            letterSpacing: 3,
            color: COLOR.terracotta,
            textShadow: "0 1px 6px rgba(0,0,0,0.5)",
          }}
        >
          DAJA AI
        </span>
      </div>
    </AbsoluteFill>
  );
};
