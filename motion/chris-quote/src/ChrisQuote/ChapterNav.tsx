import { interpolate, useCurrentFrame } from "remotion";
import { CHAPTERS, INTRO_OUT } from "../generated/timeline";
import { COLOR, NAV, W, inter } from "../theme";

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
        background: "rgba(242,235,224,0.96)",
        borderBottom: "1.5px solid rgba(42,38,32,0.09)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 32,
      }}
    >
      {CHAPTERS.map((c, i) => {
        const on = i === active;
        return (
          <div key={c.en} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
            <span
              style={{
                fontFamily: inter,
                fontSize: 13,
                letterSpacing: 1.5,
                fontWeight: on ? 700 : 500,
                textTransform: "uppercase",
                color: on ? COLOR.terracotta : COLOR.inkSoft,
              }}
            >
              {c.en}
            </span>
            {on && (
              <div style={{ width: 24, height: 3, borderRadius: 2, background: COLOR.terracotta }} />
            )}
          </div>
        );
      })}
    </div>
  );
};
