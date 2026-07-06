import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, inter, tc, CONTENT_TOP } from "../theme";
import { AGE65_CALENDAR, ANNUITY_CYCLE, PAYCHECK_STACK } from "../generated/timeline";

// One connected timeline instead of two separate circle cards: a marker
// sweeps left→right along a track to the "65" milestone (lands exactly as
// ANNUITY_CYCLE's caption starts), then a looping annuity ring fades in next
// to it — a single evolving graphic, not two disconnected beats.
const PayoutTimeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const START = AGE65_CALENDAR.start;
  const END = ANNUITY_CYCLE.end;
  if (frame < START || frame > END + 20) return null;

  const age = frame - START;
  const enter = spring({ frame: age, fps, config: { damping: 16, stiffness: 200 } });
  const exitOpacity = interpolate(frame, [END, END + 20], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const annuityStart = ANNUITY_CYCLE.start - START;
  const milestoneProgress = interpolate(age, [0, annuityStart], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const annuityAge = Math.max(0, age - annuityStart);
  const spin = (annuityAge * 3) % 360;
  const annuityOpacity = interpolate(annuityAge, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 40,
        right: 40,
        top: CONTENT_TOP,
        background: "#FFFFFF",
        borderRadius: 28,
        padding: "36px 34px",
        boxShadow: `0 20px 50px ${COLOR.shadow}`,
        opacity: enter * exitOpacity,
      }}
    >
      <div
        style={{
          fontFamily: inter,
          fontWeight: 700,
          fontSize: 16,
          letterSpacing: 2.5,
          textTransform: "uppercase",
          color: COLOR.inkSoft,
          textAlign: "center",
          marginBottom: 24,
        }}
      >
        Milestone Timeline
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ fontFamily: inter, fontWeight: 700, fontSize: 18, color: COLOR.inkSoft }}>Now</div>
        <div style={{ flex: 1, position: "relative", height: 8 }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 4, background: COLOR.line }} />
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: `${milestoneProgress * 100}%`,
              borderRadius: 4,
              background: COLOR.terracotta,
            }}
          />
        </div>
        <div
          style={{
            width: 100,
            height: 100,
            borderRadius: "50%",
            border: `7px solid ${COLOR.terracotta}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${0.85 + milestoneProgress * 0.15})`,
            flexShrink: 0,
          }}
        >
          <span style={{ fontFamily: tc, fontWeight: 800, fontSize: 40, color: COLOR.ink }}>65</span>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 30, opacity: annuityOpacity }}>
        <div style={{ position: "relative", width: 90, height: 90 }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: `7px dashed ${COLOR.good}`,
              transform: `rotate(${spin}deg)`,
            }}
          />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 42 }}>
            💰
          </div>
        </div>
        <div style={{ fontFamily: inter, fontWeight: 800, fontSize: 30, color: COLOR.ink }}>Monthly Annuity Begins</div>
      </div>
    </div>
  );
};

// Stacked cards slide up with stagger, connected visually to the timeline
// above via a small arrow — not a disconnected floating stack.
const PaycheckStack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const age = frame - PAYCHECK_STACK.start;
  if (age < 0 || frame > PAYCHECK_STACK.end + 20) return null;

  const enter = spring({ frame: age, fps, config: { damping: 16, stiffness: 200 } });
  const exitOpacity = interpolate(frame, [PAYCHECK_STACK.end, PAYCHECK_STACK.end + 20], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: CONTENT_TOP + 380,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: enter * exitOpacity,
      }}
    >
      <div style={{ fontSize: 26, color: COLOR.inkSoft, marginBottom: 4 }}>↓</div>
      <div style={{ position: "relative", width: 340, height: 136 }}>
        {[0, 1, 2].map((i) => {
          const cardEnter = interpolate(enter, [i * 0.15, i * 0.15 + 0.4], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 0,
                bottom: i * 28,
                width: 340,
                height: 78,
                borderRadius: 16,
                background: i === 2 ? COLOR.terracotta : "#FFFFFF",
                boxShadow: `0 12px 28px ${COLOR.shadow}`,
                opacity: cardEnter,
                transform: `translateY(${(1 - cardEnter) * 30}px)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {i === 2 && (
                <span style={{ fontFamily: inter, fontWeight: 800, fontSize: 26, color: "#FFFFFF" }}>
                  💵 PAYCHECK
                </span>
              )}
            </div>
          );
        })}
      </div>
      <div
        style={{
          fontFamily: inter,
          fontWeight: 800,
          fontSize: 28,
          color: COLOR.ink,
          marginTop: 8,
        }}
      >
        Your 2nd Paycheck
      </div>
    </div>
  );
};

export const PayoutGraphicsGroup: React.FC = () => (
  <AbsoluteFill>
    <PayoutTimeline />
    <PaycheckStack />
  </AbsoluteFill>
);
