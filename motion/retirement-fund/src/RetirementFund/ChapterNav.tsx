import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLOR, NAV, inter } from "../theme";
import { CHAPTERS } from "../generated/timeline";

export const ChapterNav: React.FC = () => {
  const frame = useCurrentFrame();
  const activeIdx = [...CHAPTERS].reverse().findIndex((c) => frame >= c.frame);
  const active = CHAPTERS.length - 1 - activeIdx;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: NAV.h,
          background: "rgba(242,235,224,0.96)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
        }}
      >
        {CHAPTERS.map((c, i) => (
          <div
            key={c.en}
            style={{
              fontFamily: inter,
              fontSize: 13,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              fontWeight: i === active ? 700 : 500,
              color: i === active ? COLOR.terracotta : COLOR.inkSoft,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
            }}
          >
            {c.en}
            {i === active && (
              <div
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: 3,
                  background: COLOR.terracotta,
                }}
              />
            )}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
