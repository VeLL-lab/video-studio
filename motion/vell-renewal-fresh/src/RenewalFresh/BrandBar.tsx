import React from "react";
import { COLOR, W, BRAND, inter, tc } from "../theme";

export const BrandBar: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        top: BRAND.y,
        left: 0,
        width: W,
        height: BRAND.h,
        background: COLOR.cream,
        borderTop: `1px solid ${COLOR.line}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
      }}
    >
      <span
        style={{
          fontFamily: inter,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 3,
          color: COLOR.terracotta,
          textTransform: "uppercase",
        }}
      >
        PACIFIC LIFE
      </span>
      <span
        style={{
          fontFamily: inter,
          fontSize: 11,
          color: COLOR.line,
        }}
      >
        ·
      </span>
      <span
        style={{
          fontFamily: tc,
          fontSize: 11,
          fontWeight: 500,
          color: COLOR.inkSoft,
          letterSpacing: 1,
        }}
      >
        大衛 · 保險顧問
      </span>
    </div>
  );
};
