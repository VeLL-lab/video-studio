import React from "react";
import { useCurrentFrame } from "remotion";
import { COLOR, inter, W, NAV } from "../theme";
import { CHAPTERS, FOOTAGE_END } from "../generated/timeline";

export const ChapterNav: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= FOOTAGE_END) return null;

  const active = [...CHAPTERS].reverse().find((c) => frame >= c.frame) ?? CHAPTERS[0];

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: W,
        height: NAV.h,
        background: "rgba(242,235,224,0.96)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 32,
        borderBottom: `1px solid ${COLOR.line}`,
        zIndex: 10,
      }}
    >
      {CHAPTERS.map((ch) => {
        const isActive = ch.id === active.id;
        return (
          <div
            key={ch.id}
            style={{
              fontFamily: inter,
              fontSize: 13,
              fontWeight: isActive ? 700 : 400,
              letterSpacing: 1.5,
              color: isActive ? COLOR.terracotta : COLOR.inkSoft,
              textTransform: "uppercase",
              position: "relative",
              paddingBottom: 2,
            }}
          >
            {ch.en}
            {isActive && (
              <div
                style={{
                  position: "absolute",
                  bottom: -2,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 4,
                  height: 4,
                  borderRadius: "50%",
                  background: COLOR.terracotta,
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};
