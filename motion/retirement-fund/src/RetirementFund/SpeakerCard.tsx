import { AbsoluteFill, OffthreadVideo, staticFile, interpolate, useCurrentFrame } from "remotion";
import { COLOR, DOMINANT } from "../theme";
import { OUTRO_FROM } from "../generated/timeline";

// Dominant objPos=50: source ratio 478/850=0.562 is within 0.5% of the card's
// 0.565 ratio, so cover-fit needs essentially no vertical nudge. Confirmed via
// still render at frame 300 (see out/calib_dominant.png).
const DOMINANT_OBJ_POS = 50;

export const SpeakerCard: React.FC = () => {
  const frame = useCurrentFrame();
  const outroOpacity = interpolate(frame, [OUTRO_FROM, OUTRO_FROM + 20], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: outroOpacity }}>
      <div
        style={{
          position: "absolute",
          left: DOMINANT.x,
          top: DOMINANT.y,
          width: DOMINANT.w,
          height: DOMINANT.h,
          borderRadius: 24,
          border: "5px solid #FFFFFF",
          overflow: "hidden",
          boxShadow: `0 24px 60px ${COLOR.shadow}, 0 0 0 1px rgba(255,255,255,0.5) inset`,
        }}
      >
        <OffthreadVideo
          src={staticFile("source.mp4")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: `50% ${DOMINANT_OBJ_POS}%`,
            filter: "contrast(1.05) brightness(1.02) saturate(1.04)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(20,12,6,0.22) 0%, rgba(20,12,6,0) 18%)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
