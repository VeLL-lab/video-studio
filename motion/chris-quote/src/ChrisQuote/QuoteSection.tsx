import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, W, inter } from "../theme";
import { CLUSTERS } from "../generated/timeline";

const CLUSTER = CLUSTERS.find((c) => c.id === "quote")!;
const PANEL_W = 820;

// Positioned in the same safe lower band as iman-watches' InfoCards (y~1250-1750) —
// with this source's near-native cover-fit ratio match, the crop is minimal, so the
// face sits wherever it naturally does in frame; this band stays clear of it regardless.
export const QuoteSection: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - CLUSTER.start;

  const reveal = interpolate(local, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });
  const scale = interpolate(local, [0, 20], [0.94, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });
  const exitLocal = CLUSTER.end - CLUSTER.start;
  const exit = interpolate(local, [exitLocal - 24, exitLocal], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: (W - PANEL_W) / 2,
        top: 1260,
        width: PANEL_W,
        opacity: reveal * exit,
        transform: `scale(${scale})`,
        transformOrigin: "center",
        background: "rgba(13,17,23,0.86)",
        borderRadius: 16,
        padding: "36px 40px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.32)",
      }}
    >
      <div
        style={{
          width: 40,
          height: 4,
          borderRadius: 2,
          background: COLOR.terracotta,
          marginBottom: 20,
        }}
      />
      <div style={{ fontFamily: inter, fontSize: 34, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.35 }}>
        &ldquo;{CLUSTER.quote}&rdquo;
      </div>
      <div style={{ marginTop: 20, fontFamily: inter, fontSize: 16, fontWeight: 700, letterSpacing: 3, color: COLOR.terracotta }}>
        — {CLUSTER.attribution}
      </div>
    </div>
  );
};
