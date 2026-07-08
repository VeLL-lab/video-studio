import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, W, inter } from "../theme";
import { CLUSTERS, BEATS, FOOTAGE_END } from "../generated/timeline";

const AGE_CLUSTER = CLUSTERS.find((c) => c.id === "age")!;

// Dominant mode (contain-fit, grown back). Quieter pacing here on purpose — this is the
// reflective personal-story beat, a deliberate tone shift from COMPARE's fast reveals.
export const OriginSection: React.FC = () => {
  const frame = useCurrentFrame();

  const ageActive = frame >= AGE_CLUSTER.start && frame < AGE_CLUSTER.end;
  const ageReveal = interpolate(frame, [BEATS.age, BEATS.age + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });
  const ageExit = interpolate(frame, [AGE_CLUSTER.end - 18, AGE_CLUSTER.end], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaActive = frame >= BEATS.ctaPulse && frame < FOOTAGE_END;
  const ctaReveal = interpolate(frame, [BEATS.ctaPulse, BEATS.ctaPulse + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {ageActive && (
        <div
          style={{
            position: "absolute",
            left: (W - 640) / 2,
            top: 1380,
            width: 640,
            opacity: ageReveal * ageExit,
            transform: `translateY(${(1 - ageReveal) * 20}px)`,
            background: "rgba(13,17,23,0.86)",
            borderRadius: 20,
            padding: "26px 32px",
            textAlign: "center",
            boxShadow: "0 8px 32px rgba(0,0,0,0.32)",
          }}
        >
          <div style={{ fontFamily: inter, fontSize: 44, fontWeight: 800, color: COLOR.terracotta, letterSpacing: 1 }}>
            9 OR 10 YEARS OLD
          </div>
          <div style={{ fontFamily: inter, fontSize: 16, fontWeight: 600, color: "rgba(255,255,255,0.6)", marginTop: 8, letterSpacing: 1 }}>
            WHEN HE STARTED QUESTIONING MONEY
          </div>
        </div>
      )}

      {ctaActive && (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 1550,
            width: W,
            display: "flex",
            justifyContent: "center",
            opacity: ctaReveal,
            transform: `translateY(${(1 - ctaReveal) * 14}px)`,
          }}
        >
          <div
            style={{
              background: COLOR.card,
              borderRadius: 30,
              padding: "16px 30px",
              boxShadow: "0 8px 24px rgba(60,45,30,0.16)",
            }}
          >
            <span style={{ fontFamily: inter, fontSize: 28, fontWeight: 700, color: COLOR.ink, letterSpacing: 1 }}>
              THINK ABOUT IT
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
