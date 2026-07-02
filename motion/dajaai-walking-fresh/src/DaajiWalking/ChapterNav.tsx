import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLOR, NAV, inter, tc } from "../theme";
import { CHAPTERS, S_WORKFLOW, S_CTA } from "../generated/timeline";

function activeIndex(frame: number) {
  if (frame >= S_CTA)      return 2;
  if (frame >= S_WORKFLOW) return 1;
  return 0;
}

export const ChapterNav: React.FC = () => {
  const frame = useCurrentFrame();
  const active = activeIndex(frame);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 0, top: 0, width: "100%", height: NAV.h,
          background: COLOR.cream,
          borderBottom: `1.5px solid ${COLOR.line}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-evenly",
          paddingLeft: 24,
          paddingRight: 24,
        }}
      >
        {CHAPTERS.map((ch, i) => {
          const isCurrent = i === active;
          return (
            <div
              key={ch.en}
              style={{
                display: "flex",
                flexDirection: "column" as const,
                alignItems: "center",
                gap: 3,
                flex: 1,
              }}
            >
              <span
                style={{
                  fontFamily: tc,
                  fontSize: 22,
                  fontWeight: isCurrent ? 800 : 500,
                  color: isCurrent ? COLOR.terracotta : COLOR.inkSoft,
                  lineHeight: 1.1,
                }}
              >
                {ch.zh}
              </span>
              <span
                style={{
                  fontFamily: inter,
                  fontSize: 11,
                  fontWeight: 600,
                  color: isCurrent ? COLOR.terracotta : "rgba(122,112,96,0.5)",
                  letterSpacing: 1.5,
                }}
              >
                {ch.en}
              </span>
              {isCurrent && (
                <div
                  style={{
                    width: "60%",
                    height: 2,
                    background: COLOR.terracotta,
                    borderRadius: 1,
                    marginTop: 1,
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
