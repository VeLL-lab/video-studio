import { OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import { APPLE, COLOR, DOMINANT } from "../theme";
import { OUTRO_FROM } from "../generated/timeline";

// Source is 1440x2560 (ratio 0.5625) — within ±12% of the 0.565 card ratio, so this uses
// COVER-fit + objectPosition calibration (not the contain-fit/blur treatment iman-watches
// needed for its landscape source). Dominant mode only — no Workflow shrink in this build.
// objPos=50: initial guess, calibrate via QA still per compose-director.md's mandatory
// procedure (face at 20-40% from card top, chest/shoulders visible below).
const OBJ_POS = 50;

export const SpeakerCard: React.FC = () => {
  const frame = useCurrentFrame();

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
        left: DOMINANT.x,
        top: DOMINANT.y,
        width: DOMINANT.w,
        height: DOMINANT.h,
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
