import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLOR, BRAND, inter, tc } from "../theme";

export const BrandBar: React.FC = () => {
  void useCurrentFrame();
  void tc;
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 0, top: BRAND.y, width: "100%", height: BRAND.h,
          background: COLOR.cream,
          borderTop: `1.5px solid ${COLOR.line}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
        }}
      >
        <span
          style={{
            fontFamily: inter,
            fontSize: 20,
            fontWeight: 700,
            color: COLOR.terracotta,
            letterSpacing: 4,
            textTransform: "uppercase" as const,
          }}
        >
          DAJA AI
        </span>
        <span style={{ color: COLOR.line, fontSize: 18 }}>·</span>
        <span
          style={{
            fontFamily: inter,
            fontSize: 16,
            fontWeight: 500,
            color: COLOR.inkSoft,
            letterSpacing: 2,
          }}
        >
          AI 數字人工作流
        </span>
      </div>
    </AbsoluteFill>
  );
};
