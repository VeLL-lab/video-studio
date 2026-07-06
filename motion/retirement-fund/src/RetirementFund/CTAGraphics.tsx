import { AbsoluteFill, interpolate } from "remotion";
import { COLOR, inter, tc } from "../theme";
import { CTA_QUESTION, WHATSAPP_BUBBLE } from "../generated/timeline";
import { FACTS } from "../generated/facts";
import { useBeat } from "./useBeat";

const CTAQuestionMark: React.FC = () => {
  const { visible, enter, exitOpacity } = useBeat(CTA_QUESTION);
  if (!visible) return null;
  const scale = interpolate(enter, [0, 1], [0.7, 1]);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 150,
        textAlign: "center",
        opacity: enter * exitOpacity,
        transform: `scale(${scale})`,
      }}
    >
      <div style={{ fontSize: 170, fontWeight: 800, color: COLOR.terracotta, textShadow: "0 10px 32px rgba(0,0,0,0.55)" }}>
        📉❓
      </div>
      <div
        style={{
          fontFamily: tc,
          fontWeight: 800,
          fontSize: 54,
          color: "#FFFFFF",
          textShadow: "0 3px 16px rgba(0,0,0,0.65)",
        }}
      >
        How much could <span style={{ color: COLOR.terracotta }}>YOU</span> save?
      </div>
    </div>
  );
};

// WhatsApp-style chat bubble: typing dots resolve into a sent message with
// double-check marks — the named reference technique for exactly this beat,
// timed to the "WhatsApp me..." caption (frame 1858-1960).
const WhatsAppBubble: React.FC = () => {
  const { visible, age, enter, exitOpacity } = useBeat(WHATSAPP_BUBBLE);
  if (!visible) return null;
  const sent = age > 45;
  const dotPhase = Math.floor(age / 8) % 3;
  const scale = interpolate(enter, [0, 1], [0.75, 1]);
  const firstName = FACTS.nameEn.split(" ")[0];

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 170,
        display: "flex",
        justifyContent: "center",
        opacity: enter * exitOpacity,
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          background: "#25D366",
          borderRadius: "32px 32px 32px 6px",
          padding: "30px 40px",
          maxWidth: 680,
          boxShadow: `0 22px 54px ${COLOR.shadow}`,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <span style={{ fontFamily: inter, fontWeight: 700, fontSize: 20, color: "rgba(255,255,255,0.85)" }}>
          WhatsApp {firstName}
        </span>
        {sent ? (
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontFamily: inter, fontWeight: 700, fontSize: 34, color: "#FFFFFF" }}>
              Run my numbers 🙋
            </span>
            <span style={{ color: "#D9FDD3", fontSize: 24 }}>✓✓</span>
          </div>
        ) : (
          <div style={{ display: "flex", gap: 10 }}>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  background: "#FFFFFF",
                  opacity: dotPhase === i ? 1 : 0.4,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const CTAGraphics: React.FC = () => (
  <AbsoluteFill>
    <CTAQuestionMark />
    <WhatsAppBubble />
  </AbsoluteFill>
);
