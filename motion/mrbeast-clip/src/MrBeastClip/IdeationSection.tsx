import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, W, inter } from "../theme";
import { CLUSTERS, BEATS } from "../generated/timeline";

const CLUSTER = CLUSTERS.find((c) => c.id === "ideation")!;
const PANEL_W = 820;

function useReveal(frame: number, at: number) {
  return interpolate(frame, [at, at + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });
}

// Lower-band placement (y~1250-1750), same convention as iman-watches/chris-quote.
export const IdeationSection: React.FC = () => {
  const frame = useCurrentFrame();

  const titleReveal = useReveal(frame, CLUSTER.start);
  const planningReveal = useReveal(frame, BEATS.planning);
  const ideationReveal = useReveal(frame, BEATS.ideationDuration);

  const exitStart = CLUSTER.end - 24;
  const exitOpacity = interpolate(frame, [exitStart, CLUSTER.end], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rows = [
    { reveal: planningReveal, row: CLUSTER.rows[0] },
    { reveal: ideationReveal, row: CLUSTER.rows[1] },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: (W - PANEL_W) / 2,
        top: 1260,
        width: PANEL_W,
        opacity: exitOpacity,
        background: COLOR.card,
        borderRadius: 20,
        overflow: "hidden",
        border: "1.5px solid rgba(42,38,32,0.08)",
        boxShadow: "0 12px 40px rgba(0,0,0,0.55)",
      }}
    >
      {/* Red-to-yellow brand trim bar — MrBeast palette accent */}
      <div style={{ height: 6, width: "100%", background: `linear-gradient(90deg, ${COLOR.terracotta}, ${COLOR.orange})` }} />
      <div style={{ padding: "20px 28px 24px" }}>
        <div style={{ opacity: titleReveal, marginBottom: 14 }}>
          <span style={{ fontFamily: inter, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: COLOR.terracotta }}>
            {CLUSTER.title}
          </span>
        </div>

        {rows.map(({ reveal, row }) => (
          <div
            key={row.label}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "rgba(42,38,32,0.04)",
              borderRadius: 10,
              padding: "14px 18px",
              marginBottom: 8,
              opacity: reveal,
              transform: `translateX(${(1 - reveal) * -32}px)`,
            }}
          >
            <span style={{ fontFamily: inter, fontSize: 15, fontWeight: 600, letterSpacing: 2, color: COLOR.inkSoft }}>
              {row.label}
            </span>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span style={{ fontFamily: inter, fontSize: 26, fontWeight: 800, color: COLOR.terracotta, fontVariantNumeric: "tabular-nums" }}>
                {row.value}
              </span>
              {row.unit && (
                <span style={{ fontFamily: inter, fontSize: 13, fontWeight: 600, color: COLOR.inkSoft }}>
                  {row.unit}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
