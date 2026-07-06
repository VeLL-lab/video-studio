import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, W, inter } from "../theme";
import { CLUSTERS, BEATS } from "../generated/timeline";
import { GemIcon } from "./icons";

const CLUSTER = CLUSTERS.find((c) => c.id === "reveal")!;
const PANEL_W = 820;

// Same safe lower-band placement as OriginSection (over the blurred contain-fit
// letterbox, clear of the face) — Dominant mode has grown back by chapter start.
export const RevealSection: React.FC = () => {
  const frame = useCurrentFrame();

  const revealLocal = BEATS.patekReveal - CLUSTER.start;
  const reveal = interpolate(frame - CLUSTER.start, [revealLocal, revealLocal + 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });
  const scale = interpolate(frame - CLUSTER.start, [revealLocal, revealLocal + 24], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

  return (
    <div
      style={{
        position: "absolute",
        left: (W - PANEL_W) / 2,
        top: 1250,
        width: PANEL_W,
        opacity: reveal,
        transform: `scale(${scale})`,
        transformOrigin: "center",
        background: "rgba(13,17,23,0.86)",
        borderRadius: 16,
        padding: "28px 32px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.32)",
        textAlign: "center",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 12 }}>
        <GemIcon size={22} color={COLOR.terracotta} />
        <span style={{ fontFamily: inter, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: COLOR.terracotta }}>
          THE GRAIL PIECE
        </span>
      </div>
      <div style={{ fontFamily: inter, fontSize: 40, fontWeight: 800, color: "#FFFFFF", letterSpacing: 1 }}>
        PATEK PHILIPPE
      </div>
      <div style={{ fontFamily: inter, fontSize: 24, fontWeight: 600, color: "rgba(255,255,255,0.65)", letterSpacing: 3, marginTop: 6 }}>
        NAUTILUS 5711R
      </div>
    </div>
  );
};
