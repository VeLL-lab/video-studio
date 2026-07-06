import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLOR, NAV, inter } from "../theme";
import { CHAPTERS, FOOTAGE_END } from "../generated/timeline";

export const ChapterNav: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= FOOTAGE_END) return null;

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
          borderBottom: `1px solid ${COLOR.line}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          zIndex: 10,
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
              fontWeight: i === active ? 700 : 400,
              color: i === active ? COLOR.terracotta : COLOR.inkSoft,
              position: "relative",
              paddingBottom: 2,
            }}
          >
            {c.en}
            {i === active && (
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
        ))}
      </div>
    </AbsoluteFill>
  );
};
