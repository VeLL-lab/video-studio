import { OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import { APPLE, COLOR, DOMINANT, WORKFLOW } from "../theme";
import { SPEAKER_MODE_SCHEDULE, OUTRO_FROM } from "../generated/timeline";

// Source is 720x1280 (ratio 0.5625) — within ±12% of the 0.565 card ratio (like
// chris-quote), so this uses COVER-fit + objectPosition calibration, not the
// contain-fit/blur treatment iman-watches needed for its landscape source. But THIS
// build also needs the Dominant/Workflow mode schedule (like iman-watches) since the
// 5-stage production timeline genuinely needs full-canvas graphic space.
// objPos=50: initial guess, calibrate via QA still (face 20-40% from card top).
const OBJ_POS = 50;

export const SpeakerCard: React.FC = () => {
  const frame = useCurrentFrame();

  const idx = SPEAKER_MODE_SCHEDULE.findIndex((e) => e.frame > frame);
  const prevEntry = idx === -1 ? SPEAKER_MODE_SCHEDULE[SPEAKER_MODE_SCHEDULE.length - 1] : SPEAKER_MODE_SCHEDULE[idx - 1];
  const nextEntry = idx === -1 ? null : SPEAKER_MODE_SCHEDULE[idx];

  const prevBox = prevEntry.mode === "dominant" ? DOMINANT : WORKFLOW;
  const nextBox = nextEntry ? (nextEntry.mode === "dominant" ? DOMINANT : WORKFLOW) : prevBox;

  const t = nextEntry
    ? interpolate(frame, [nextEntry.frame - 20, nextEntry.frame], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: APPLE,
      })
    : 0;

  const x = prevBox.x + (nextBox.x - prevBox.x) * t;
  const y = prevBox.y + (nextBox.y - prevBox.y) * t;
  const w = prevBox.w + (nextBox.w - prevBox.w) * t;
  const h = prevBox.h + (nextBox.h - prevBox.h) * t;

  const enter = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });
  const outroFade = interpolate(frame, [OUTRO_FROM, OUTRO_FROM + 20], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        opacity: enter * outroFade,
        borderRadius: 24,
        overflow: "hidden",
        border: "5px solid #FFFFFF",
        boxShadow: [
          `0 30px 80px ${COLOR.shadow}`,
          `0 10px 28px rgba(60,45,30,0.20)`,
          `inset 0 1.5px 0 rgba(255,255,255,0.5)`,
        ].join(", "),
        background: "#000",
      }}
    >
      <OffthreadVideo
        src={staticFile("source.mp4")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: `50% ${OBJ_POS}%`,
          filter: "contrast(1.05) brightness(1.02) saturate(1.04)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, rgba(20,12,6,0.22) 0%, rgba(20,12,6,0) 32%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
