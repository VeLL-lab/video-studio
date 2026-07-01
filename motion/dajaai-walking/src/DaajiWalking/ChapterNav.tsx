import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CHAPTERS, INTRO_OUT, OUTRO_FROM } from "../generated/timeline";
import { COLOR, NAV, W, inter, tc } from "../theme";

export const ChapterNav: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= OUTRO_FROM) return null;

  const opacity = interpolate(frame, [INTRO_OUT, INTRO_OUT + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let active = 0;
  CHAPTERS.forEach((c, i) => {
    if (frame >= c.at) active = i;
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: W,
        height: NAV.h,
        opacity,
        background: "rgba(242,235,224,0.72)",
        backdropFilter: "blur(10px)",
        borderBottom: `1.5px solid rgba(42,38,32,0.09)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 40,
      }}
    >
      {CHAPTERS.map((c, i) => {
        const on = i === active;
        return (
          <div
            key={c.en}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}
          >
            <span
              style={{
                fontFamily: tc,
                fontSize: 22,
                fontWeight: on ? 800 : 500,
                color: on ? COLOR.terracotta : COLOR.inkSoft,
                lineHeight: 1,
              }}
            >
              {c.zh}
            </span>
            <span
              style={{
                fontFamily: inter,
                fontSize: 10,
                letterSpacing: 2,
                fontWeight: 700,
                color: on ? COLOR.terracotta : "rgba(122,112,96,0.50)",
              }}
            >
              {c.en}
            </span>
            {on && (
              <div
                style={{
                  marginTop: 3,
                  width: 24,
                  height: 3,
                  borderRadius: 2,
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
