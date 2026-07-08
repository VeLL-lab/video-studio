import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, W, inter } from "../theme";
import { CLUSTERS, BEATS } from "../generated/timeline";
import { ClockIcon } from "./icons";

const CLUSTER = CLUSTERS.find((c) => c.id === "timeline")!;

// Workflow-mode: SpeakerCard has shrunk to the bottom-right pip (x=740-1040,
// y=1200-1731). This vertical 5-stage timeline lives entirely above y=1150, so it
// never competes with the pip's footprint regardless of x. Cream background (base
// AbsoluteFill), same continuity choice as iman-watches' CollectionSection.
const LINE_X = 200;
const LINE_Y0 = 310;
const LINE_Y1 = 1110;
const STAGE_Y = [310, 510, 710, 910, 1110];

const BEAT_FRAMES = [
  BEATS.ideaToUpload,
  BEATS.development,
  BEATS.filming,
  BEATS.editing,
  BEATS.total,
];

export const TimelineSection: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - CLUSTER.start;

  const titleReveal = interpolate(local, [4, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });

  const stageReveals = BEAT_FRAMES.map((beatFrame) => {
    const beatLocal = beatFrame - CLUSTER.start;
    return interpolate(local, [beatLocal, beatLocal + 18], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: APPLE,
    });
  });

  // Continuous line fill through all 4 segments — draws progressively as each stage
  // reveals, so there's no static dead-zone hold between beats (same fix pattern as
  // iman-watches' connector).
  const lineFill = interpolate(
    local,
    BEAT_FRAMES.map((f) => f - CLUSTER.start),
    [0, 0.25, 0.5, 0.75, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const exitOpacity = interpolate(local, [CLUSTER.end - CLUSTER.start - 20, CLUSTER.end - CLUSTER.start], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", inset: 0, opacity: exitOpacity }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 190,
          width: W,
          textAlign: "center",
          opacity: titleReveal,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
        }}
      >
        <ClockIcon size={20} color={COLOR.terracotta} />
        <span style={{ fontFamily: inter, fontSize: 16, fontWeight: 700, letterSpacing: 4, color: COLOR.terracotta, textTransform: "uppercase" }}>
          {CLUSTER.title}
        </span>
      </div>

      {/* Backbone line */}
      <div style={{ position: "absolute", left: LINE_X, top: LINE_Y0, width: 2, height: LINE_Y1 - LINE_Y0, background: COLOR.lineOnDark }} />
      <div
        style={{
          position: "absolute",
          left: LINE_X - 1,
          top: LINE_Y0,
          width: 4,
          height: (LINE_Y1 - LINE_Y0) * lineFill,
          background: `linear-gradient(180deg, ${COLOR.terracotta}, ${COLOR.orange})`,
          borderRadius: 2,
        }}
      />

      {CLUSTER.rows.map((row, i) => {
        const reveal = stageReveals[i];
        const isTotal = row.label === "TOTAL";
        return (
          <div key={row.label}>
            <div
              style={{
                position: "absolute",
                left: LINE_X - (isTotal ? 9 : 7),
                top: STAGE_Y[i] - (isTotal ? 9 : 7),
                width: isTotal ? 18 : 14,
                height: isTotal ? 18 : 14,
                borderRadius: 9,
                background: COLOR.terracotta,
                border: `3px solid ${COLOR.dark}`,
                opacity: reveal,
                transform: `scale(${0.6 + reveal * 0.4})`,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: LINE_X + 36,
                top: STAGE_Y[i] - (isTotal ? 36 : 26),
                opacity: reveal,
                transform: `translateX(${(1 - reveal) * 24}px)`,
              }}
            >
              <div style={{ fontFamily: inter, fontSize: 13, fontWeight: 700, letterSpacing: 2, color: COLOR.bgTextSoft, textTransform: "uppercase" }}>
                {row.label}
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 2 }}>
                <span
                  style={{
                    fontFamily: inter,
                    fontWeight: 800,
                    color: isTotal ? COLOR.terracotta : COLOR.bgText,
                    fontSize: isTotal ? 56 : 34,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {row.value}
                </span>
                <span style={{ fontFamily: inter, fontSize: isTotal ? 20 : 15, fontWeight: 600, color: COLOR.bgTextSoft }}>
                  {row.unit}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
