import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, inter, CONTENT_TOP } from "../theme";
import { MONEY_REDIRECT, NOT_LOST } from "../generated/timeline";

// Sweep-line path instead of a rotateY flip card: a track fills left→right
// as the money "travels" from government to you, switching red→green right
// as "staying with you instead" lands (age=120, caption frame 618). The
// NOT_LOST checkmark then bounces onto the track's endpoint instead of a
// separate big rotated stamp floating independently.
export const MoneyRedirectGraphics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const START = MONEY_REDIRECT.start;
  const END = NOT_LOST.end;
  // 8-frame exit (not 20) — this card and PayoutGraphics' timeline share the
  // same position; AGE65_CALENDAR enters at 764, only 14 frames after this
  // END (750), so a longer fade left both cards visibly overlapping.
  const EXIT = 8;
  if (frame < START || frame > END + EXIT) return null;

  const age = frame - START;
  const enter = spring({ frame: age, fps, config: { damping: 16, stiffness: 200 } });
  const exitOpacity = interpolate(frame, [END, END + EXIT], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sweep = interpolate(age, [0, 100], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const flipped = age > 120;
  const trackColor = flipped ? COLOR.good : COLOR.bad;

  const checkAge = frame - NOT_LOST.start;
  const checkVisible = checkAge >= 0;
  const checkScale = checkVisible ? spring({ frame: checkAge, fps, config: { damping: 12, stiffness: 260 } }) : 0;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 40,
          right: 40,
          top: CONTENT_TOP,
          background: "#FFFFFF",
          borderRadius: 28,
          padding: "44px 34px",
          boxShadow: `0 20px 50px ${COLOR.shadow}`,
          opacity: enter * exitOpacity,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ fontSize: 70 }}>🏛️</div>
          <div style={{ flex: 1, position: "relative", height: 14 }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: 7, background: COLOR.line }} />
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: `${sweep * 100}%`,
                borderRadius: 7,
                background: trackColor,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: `${sweep * 100}%`,
                top: -46,
                transform: "translateX(-50%)",
                fontSize: 46,
              }}
            >
              💵
            </div>
          </div>
          <div style={{ fontSize: 70, position: "relative" }}>
            🙂
            {checkVisible && (
              <div
                style={{
                  position: "absolute",
                  top: -14,
                  right: -14,
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: COLOR.good,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                  fontSize: 22,
                  fontWeight: 800,
                  transform: `scale(${checkScale})`,
                  boxShadow: `0 6px 16px ${COLOR.shadow}`,
                }}
              >
                ✓
              </div>
            )}
          </div>
        </div>
        <div
          style={{
            marginTop: 30,
            textAlign: "center",
            fontFamily: inter,
            fontWeight: 800,
            fontSize: 40,
            color: trackColor,
          }}
        >
          {flipped ? "Stays With You — Not Lost" : "Otherwise: Gone"}
        </div>
      </div>
    </AbsoluteFill>
  );
};
