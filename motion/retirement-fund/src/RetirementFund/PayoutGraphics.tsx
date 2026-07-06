import { AbsoluteFill, interpolate } from "remotion";
import { COLOR, inter, tc } from "../theme";
import { AGE65_CALENDAR, ANNUITY_CYCLE, PAYCHECK_STACK } from "../generated/timeline";
import { useBeat } from "./useBeat";

const Age65Calendar: React.FC = () => {
  const { visible, age, enter, exitOpacity } = useBeat(AGE65_CALENDAR);
  if (!visible) return null;
  const pulse = 1 + Math.sin(age / 6) * 0.06;
  const scale = interpolate(enter, [0, 1], [0.75, 1]);

  return (
    <div
      style={{
        position: "absolute",
        left: 40,
        top: 130,
        opacity: enter * exitOpacity,
        background: "#FFFFFF",
        borderRadius: 28,
        padding: "26px 34px",
        boxShadow: `0 20px 50px ${COLOR.shadow}`,
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          fontFamily: inter,
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: 3,
          textTransform: "uppercase",
          color: COLOR.inkSoft,
          textAlign: "center",
        }}
      >
        Milestone
      </div>
      <div
        style={{
          width: 190,
          height: 190,
          borderRadius: "50%",
          border: `8px solid ${COLOR.terracotta}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "14px auto 0",
          transform: `scale(${pulse})`,
        }}
      >
        <span style={{ fontFamily: tc, fontWeight: 800, fontSize: 76, color: COLOR.ink }}>65</span>
      </div>
      <div style={{ fontFamily: inter, fontWeight: 700, fontSize: 22, color: COLOR.ink, textAlign: "center", marginTop: 10 }}>
        Age Milestone
      </div>
    </div>
  );
};

const AnnuityCycle: React.FC = () => {
  const { visible, age, enter, exitOpacity } = useBeat(ANNUITY_CYCLE);
  if (!visible) return null;
  const spin = (age * 3) % 360;
  const scale = interpolate(enter, [0, 1], [0.75, 1]);

  return (
    <div
      style={{
        position: "absolute",
        right: 40,
        top: 130,
        opacity: enter * exitOpacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        transform: `scale(${scale})`,
      }}
    >
      <div style={{ position: "relative", width: 190, height: 190 }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            border: `8px dashed ${COLOR.good}`,
            transform: `rotate(${spin}deg)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 76,
          }}
        >
          💰
        </div>
      </div>
      <div
        style={{
          fontFamily: inter,
          fontWeight: 800,
          fontSize: 32,
          color: "#FFFFFF",
          textShadow: "0 3px 14px rgba(0,0,0,0.65)",
          textAlign: "center",
        }}
      >
        Monthly
        <br />
        Annuity
      </div>
    </div>
  );
};

const PaycheckStack: React.FC = () => {
  const { visible, enter, exitOpacity } = useBeat(PAYCHECK_STACK);
  if (!visible) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 150,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: exitOpacity,
      }}
    >
      <div style={{ position: "relative", width: 340, height: 190 }}>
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
                bottom: i * 34,
                width: 340,
                height: 90,
                borderRadius: 18,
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
                <span style={{ fontFamily: inter, fontWeight: 800, fontSize: 30, color: "#FFFFFF" }}>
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
          fontSize: 34,
          color: "#FFFFFF",
          textShadow: "0 3px 14px rgba(0,0,0,0.65)",
          marginTop: 14,
        }}
      >
        Your 2nd Paycheck
      </div>
    </div>
  );
};

export const PayoutGraphicsGroup: React.FC = () => (
  <AbsoluteFill>
    <Age65Calendar />
    <AnnuityCycle />
    <PaycheckStack />
  </AbsoluteFill>
);
