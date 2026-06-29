import { interpolate, useCurrentFrame } from "remotion";
import { CHAPTERS, INTRO_OUT } from "../generated/timeline";
import { COLOR, NAV, W, inter, tc } from "../theme";

export const ChapterNav: React.FC = () => {
  const frame = useCurrentFrame();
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
        background: "rgba(255,255,255,0.60)",
        backdropFilter: "blur(8px)",
        borderBottom: `1.5px solid rgba(42,38,32,0.09)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 48,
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
                fontSize: 26,
                fontWeight: on ? 700 : 500,
                color: on ? COLOR.terracotta : COLOR.inkSoft,
              }}
            >
              {c.zh}
            </span>
            <span
              style={{
                fontFamily: inter,
                fontSize: 11,
                letterSpacing: 1.8,
                fontWeight: 700,
                color: on ? COLOR.terracotta : "rgba(122,112,96,0.55)",
              }}
            >
              {c.en}
            </span>
            {on && (
              <div
                style={{
                  marginTop: 2,
                  width: 28,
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
