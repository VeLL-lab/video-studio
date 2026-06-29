import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, H, W, inter, tc } from "../theme";
import { CLUSTERS } from "../generated/timeline";
import { CalendarGraphic } from "./CalendarGraphic";

// Card position during this section: bottom-left (x=24, y=1250, w=454, h=556)
// Content lives in the upper ~65% of the canvas (y:88→1220) — card-free zone.

const CLUSTER = CLUSTERS.find((c) => c.id === "renewal")!;

export const RenewalSection: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - CLUSTER.start;

  const dateReveal = interpolate(local, [20, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

  // Count up from 0 → 30 as the stat row enters
  const daysCount = Math.round(
    interpolate(local, [20, 55], [0, 30], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const exitStart = CLUSTER.end - CLUSTER.start - 16;
  const exitOpacity = interpolate(local, [exitStart, exitStart + 16], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: W,
        height: H,
        background: COLOR.cream,
        opacity: exitOpacity,
      }}
    >
      {/* All content in upper area, well clear of the bottom-left card */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 96,
          width: W,
          height: 1130,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 52,
        }}
      >
        <CalendarGraphic localFrame={local} />

        {/* Date stat row */}
        <div
          style={{
            opacity: dateReveal,
            transform: `translateY(${(1 - dateReveal) * 20}px)`,
            display: "flex",
            alignItems: "center",
            gap: 64,
          }}
        >
          {/* Due date */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <span style={{ fontFamily: tc, fontSize: 40, fontWeight: 800, color: COLOR.terracotta, lineHeight: 1 }}>
              到期日
            </span>
            <span style={{ fontFamily: inter, fontSize: 14, letterSpacing: 5, fontWeight: 700, color: COLOR.inkSoft }}>
              DUE DATE
            </span>
            <span style={{ fontFamily: inter, fontSize: 108, fontWeight: 800, color: COLOR.ink, lineHeight: 1 }}>
              28
            </span>
            <span style={{ fontFamily: inter, fontSize: 30, fontWeight: 700, color: COLOR.inkSoft }}>
              JUL 2025
            </span>
          </div>

          <div style={{ width: 2, height: 130, borderRadius: 1, background: COLOR.line }} />

          {/* Days left */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <span style={{ fontFamily: tc, fontSize: 40, fontWeight: 800, color: COLOR.bad, lineHeight: 1 }}>
              尚餘
            </span>
            <span style={{ fontFamily: inter, fontSize: 14, letterSpacing: 5, fontWeight: 700, color: COLOR.bad, opacity: 0.7 }}>
              DAYS LEFT
            </span>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
              <span style={{ fontFamily: inter, fontSize: 108, fontWeight: 800, color: COLOR.bad, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
                {daysCount}
              </span>
              <span style={{ fontFamily: tc, fontSize: 44, fontWeight: 700, color: COLOR.bad }}>
                天
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
