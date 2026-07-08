import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, W, inter } from "../theme";
import { CLUSTERS, BEATS } from "../generated/timeline";
import { TrendUpIcon } from "./icons";

const CLUSTER = CLUSTERS.find((c) => c.id === "budget")!;
const PANEL_W = 820;

// The richest single moment in the clip (15x budget jump) — a before/after comparison,
// not a plain count-up, per the Visual Opportunity Analysis. Same lower-band placement
// as IdeationSection (Dominant mode has grown back by the time this cluster starts).
export const BudgetSection: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - CLUSTER.start;

  const thenLocal = BEATS.budgetThen - CLUSTER.start;
  const nowLocal = BEATS.budgetNow - CLUSTER.start;

  const thenReveal = interpolate(local, [thenLocal, thenLocal + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });
  const thenCount = Math.round(
    interpolate(local, [thenLocal, thenLocal + 16], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const nowReveal = interpolate(local, [nowLocal, nowLocal + 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });
  const nowScale = interpolate(local, [nowLocal, nowLocal + 24], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });
  const nowCount = interpolate(local, [nowLocal, nowLocal + 30], [0, 1.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const arrowReveal = interpolate(local, [nowLocal - 6, nowLocal + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });

  return (
    <div
      style={{
        position: "absolute",
        left: (W - PANEL_W) / 2,
        top: 1240,
        width: PANEL_W,
        background: COLOR.card,
        borderRadius: 20,
        overflow: "hidden",
        border: "1.5px solid rgba(42,38,32,0.08)",
        boxShadow: "0 12px 40px rgba(0,0,0,0.55)",
      }}
    >
      {/* Red-to-yellow brand trim bar — MrBeast palette accent */}
      <div style={{ height: 6, width: "100%", background: `linear-gradient(90deg, ${COLOR.terracotta}, ${COLOR.orange})` }} />
      <div style={{ padding: "26px 36px 32px" }}>
        <div style={{ fontFamily: inter, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: COLOR.terracotta, marginBottom: 20 }}>
          {CLUSTER.title}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ opacity: thenReveal }}>
            <div style={{ fontFamily: inter, fontSize: 13, fontWeight: 600, letterSpacing: 1, color: COLOR.inkSoft }}>
              2 YEARS AGO
            </div>
            <div style={{ fontFamily: inter, fontSize: 44, fontWeight: 800, color: COLOR.ink, marginTop: 4, fontVariantNumeric: "tabular-nums" }}>
              ${thenCount}K
            </div>
          </div>

          <div style={{ opacity: arrowReveal, transform: `translateX(${(1 - arrowReveal) * -10}px)` }}>
            <TrendUpIcon size={30} color={COLOR.terracotta} />
          </div>

          <div style={{ opacity: nowReveal, transform: `scale(${nowScale})`, transformOrigin: "right center", textAlign: "right" }}>
            <div style={{ fontFamily: inter, fontSize: 13, fontWeight: 600, letterSpacing: 1, color: COLOR.terracotta }}>
              TODAY
            </div>
            <div style={{ fontFamily: inter, fontSize: 64, fontWeight: 800, color: COLOR.terracotta, marginTop: 4, fontVariantNumeric: "tabular-nums" }}>
              ${nowCount.toFixed(1)}M
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
