import { OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import { APPLE, COLOR, DOMINANT, WORKFLOW } from "../theme";
import { SPEAKER_MODE_SCHEDULE, OUTRO_FROM } from "../generated/timeline";

// Source is 1920x1072 (ratio 1.791) — FAR outside ±12% of the 0.565 card ratio (first
// landscape source this session; chris-quote/iman-watches/mrbeast-clip were all near-
// native portrait). Per compose-director.md's ratio/crop policy this needs CONTAIN-fit
// + a blurred/darkened letterbox fill, not a cover-fit crop.
//
// BUT: that policy is written for a single fixed mode. This build also uses the
// Dominant/Workflow schedule, and contain-fit behaves very differently at pip scale
// (300x531) than at Dominant scale (960x1700) — worked through in scene-plan.md's
// "Fit-mode calibration" section:
//   - Dominant (contain-fit): width-constrained (960/1920=0.5 scale), visible video
//     536px tall, letterboxed 582px top+bottom, filled with a blurred+darkened copy.
//     Nothing is cropped — preserves the coin/cash-in-hand gesture central to this clip.
//   - Workflow (COVER-fit, deliberate deviation): at pip scale, contain-fit would leave
//     only a ~167px sliver of face in a 531px-tall pip — worse than a crop. Cover-fit
//     here is height-constrained (531/1072=0.4953 > 300/1920=0.1563), so there is ZERO
//     vertical crop, only ~68.5% of width is cut. objPosX=35 keeps face+coin-hand in
//     frame (calibrated from stills at f2/20/35/48s — same locked camera throughout).
//     TODO: confirm with an in-engine still once the Workflow section is built; this is
//     a calculation from a static frame export, not yet verified in Remotion itself.
const WORKFLOW_OBJ_POS_X = 35;

const GRADE_FILTER = "contrast(1.05) brightness(1.02) saturate(1.04)";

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

  // Fit-style switches at the transition's midpoint — imperceptible since box size/
  // position is animating fast anyway across this same 20-frame window.
  const activeMode = t < 0.5 ? prevEntry.mode : (nextEntry ? nextEntry.mode : prevEntry.mode);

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
      {activeMode === "dominant" ? (
        <>
          {/* Blurred/darkened letterbox fill — shows behind the contain-fit frame */}
          <OffthreadVideo
            src={staticFile("source.mp4")}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: `blur(40px) brightness(0.5) ${GRADE_FILTER}`,
              transform: "scale(1.1)",
            }}
          />
          <OffthreadVideo
            src={staticFile("source.mp4")}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "contain",
              filter: GRADE_FILTER,
            }}
          />
        </>
      ) : (
        <OffthreadVideo
          src={staticFile("source.mp4")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: `${WORKFLOW_OBJ_POS_X}% 50%`,
            filter: GRADE_FILTER,
          }}
        />
      )}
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
