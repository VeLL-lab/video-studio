import { AbsoluteFill, interpolate } from "remotion";
import { COLOR, inter, tc } from "../theme";
import { MONEY_REDIRECT, NOT_LOST } from "../generated/timeline";
import { useBeat } from "./useBeat";

// Money flow: starts crossed-out toward "government", flips to a green
// checked arrow back toward "you" right as "staying with you instead" lands
// (caption frame 618, i.e. age=120 relative to this beat's start=498).
const MoneyRedirectFlow: React.FC = () => {
  const { visible, age, exitOpacity, enter } = useBeat(MONEY_REDIRECT);
  if (!visible) return null;
  const flipped = age > 120;
  const flipProgress = interpolate(age, [108, 128], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(enter, [0, 1], [0.75, 1]);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 140,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 22,
        opacity: enter * exitOpacity,
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 36,
          transform: `rotateY(${flipProgress * 180}deg)`,
        }}
      >
        <div style={{ fontSize: 96, filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.5))" }}>💵</div>
        <div
          style={{
            fontSize: 110,
            color: flipped ? COLOR.good : COLOR.bad,
            fontWeight: 800,
          }}
        >
          {flipped ? "→" : "✗→"}
        </div>
        <div style={{ fontSize: 96, filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.5))" }}>
          {flipped ? "🙂" : "🏛️"}
        </div>
      </div>
      <div
        style={{
          fontFamily: inter,
          fontWeight: 800,
          fontSize: 46,
          color: flipped ? COLOR.good : "#FFFFFF",
          textShadow: "0 3px 14px rgba(0,0,0,0.65)",
        }}
      >
        {flipped ? "Stays With You" : "Otherwise: Gone"}
      </div>
    </div>
  );
};

const NotLostStamp: React.FC = () => {
  const { visible, enter, exitOpacity } = useBeat(NOT_LOST);
  if (!visible) return null;
  const scale = interpolate(enter, [0, 1], [1.7, 1]);
  const rotate = interpolate(enter, [0, 1], [-12, -8]);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 220,
        display: "flex",
        justifyContent: "center",
        opacity: enter * exitOpacity,
      }}
    >
      <div
        style={{
          border: `10px solid ${COLOR.bad}`,
          borderRadius: 22,
          padding: "22px 56px",
          transform: `rotate(${rotate}deg) scale(${scale})`,
        }}
      >
        <span
          style={{
            fontFamily: tc,
            fontWeight: 800,
            fontSize: 64,
            color: COLOR.bad,
            letterSpacing: 3,
          }}
        >
          ✗ NOT LOST
        </span>
      </div>
    </div>
  );
};

export const MoneyRedirectGraphics: React.FC = () => (
  <AbsoluteFill>
    <MoneyRedirectFlow />
    <NotLostStamp />
  </AbsoluteFill>
);
