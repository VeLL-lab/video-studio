import { interpolate } from "remotion";
import { APPLE, COLOR, inter } from "../theme";

// July 2025: starts Tuesday. Week rows (Mon–Sun).
const ROWS = [
  [0, 1, 2, 3, 4, 5, 6],
  [7, 8, 9, 10, 11, 12, 13],
  [14, 15, 16, 17, 18, 19, 20],
  [21, 22, 23, 24, 25, 26, 27],
  [28, 29, 30, 31, 0, 0, 0],
];
const HEADS = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];

const CW = 104; // cell width
const CH = 80;  // cell height
const GAP = 8;

export const CalendarGraphic: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const slide = interpolate(localFrame, [0, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

  return (
    <div
      style={{
        opacity: slide,
        transform: `translateX(${(1 - slide) * 56}px)`,
        display: "flex",
        flexDirection: "column",
        gap: GAP,
        alignItems: "flex-start",
      }}
    >
      {/* Month label */}
      <div
        style={{
          fontFamily: inter,
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: 5,
          color: COLOR.terracotta,
          marginBottom: 6,
        }}
      >
        JULY 2025
      </div>

      {/* Day headers */}
      <div style={{ display: "flex", gap: GAP }}>
        {HEADS.map((d) => (
          <div
            key={d}
            style={{
              width: CW,
              textAlign: "center",
              fontFamily: inter,
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: 1,
              color: COLOR.inkSoft,
            }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Calendar rows */}
      {ROWS.map((row, ri) => (
        <div key={ri} style={{ display: "flex", gap: GAP }}>
          {row.map((day, ci) => {
            const isTarget = day === 28;
            const empty = day === 0;
            return (
              <div
                key={ci}
                style={{
                  width: CW,
                  height: CH,
                  borderRadius: isTarget ? 16 : 12,
                  background: isTarget
                    ? COLOR.terracotta
                    : empty
                    ? "transparent"
                    : "rgba(42,38,32,0.07)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: inter,
                  fontSize: isTarget ? 36 : 26,
                  fontWeight: isTarget ? 800 : 600,
                  color: isTarget
                    ? "#FFF"
                    : empty
                    ? "transparent"
                    : COLOR.ink,
                }}
              >
                {empty ? "" : day}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};
