import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, inter } from "../theme";
import { S_LAPSE, S_CONTACT, BEAT_LAPSE, BEAT_UW } from "../generated/timeline";

const CONTENT_TOP = 1040;
const GAUGE_FROM = S_LAPSE + 30;  // gauge enters immediately at section start

// Path-based semicircle gauge — top arc left→right
function RiskGauge({ fillPct, age }: { fillPct: number; age: number }) {
  const R = 110;
  const cx = R + 16;
  const cy = R + 10;
  const SW = 16;
  const pathLen = Math.PI * R; // semicircle arc length

  // Track arc: M (left) → A → (right), sweep top semicircle
  const trackD = `M ${cx - R},${cy} A ${R},${R} 0 0,1 ${cx + R},${cy}`;
  const fillLen = fillPct * pathLen;

  // Needle: 0° fill = pointing left (180°), 100% fill = pointing right (0°)
  const angleRad = (Math.PI) * (1 - fillPct);
  const nx = cx + (R - 22) * Math.cos(Math.PI - angleRad);
  const ny = cy - (R - 22) * Math.sin(Math.PI - angleRad);

  const gaugeColor = fillPct < 0.4
    ? `hsl(${120 - fillPct * 2.5 * 120}, 80%, 42%)`
    : fillPct < 0.7
    ? `hsl(${30}, 90%, 48%)`
    : `hsl(${5 + (1 - fillPct) * 20}, 85%, 45%)`;

  return (
    <svg width={(R + 16) * 2} height={R + 40} style={{ display: "block", margin: "0 auto" }}>
      {/* Track */}
      <path d={trackD} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={SW} strokeLinecap="round" />
      {/* Animated fill */}
      <path
        d={trackD}
        fill="none"
        stroke={gaugeColor}
        strokeWidth={SW}
        strokeLinecap="round"
        strokeDasharray={`${fillLen} ${pathLen}`}
        strokeDashoffset={0}
      />
      {/* Needle */}
      {age > 5 && (
        <>
          <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={gaugeColor} strokeWidth={4} strokeLinecap="round" />
          <circle cx={cx} cy={cy} r={7} fill={gaugeColor} />
        </>
      )}
      {/* Labels */}
      <text x={12} y={cy + 28} textAnchor="start" fill="rgba(79,157,105,0.8)" fontSize={14} fontFamily="Inter" fontWeight={700}>COVERED</text>
      <text x={(R + 16) * 2 - 12} y={cy + 28} textAnchor="end" fill="rgba(207,84,72,0.8)" fontSize={14} fontFamily="Inter" fontWeight={700}>AT RISK</text>
    </svg>
  );
}

const STEP_CARDS = [
  { emoji: "📋", title: "Re-underwriting", sub: "New medical check required", color: "#E0552F", beat: BEAT_UW },
  { emoji: "💸", title: "Rate & Coverage Risk", sub: "May change or be denied", color: "#FFB84D", beat: BEAT_UW + 55 },
];

export const LapseSection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < S_LAPSE || frame >= S_CONTACT) return null;

  const exitP = interpolate(frame, [S_CONTACT - 20, S_CONTACT], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const age = frame - S_LAPSE;
  const HEADER = "WHY IT MATTERS";
  const charsDone = Math.min(age / 3, HEADER.length);

  // Gauge: enters at GAUGE_FROM, neutral start; sweeps to full risk at BEAT_LAPSE
  const gaugeAge = Math.max(0, frame - GAUGE_FROM);
  const gaugeIn = spring({ frame: gaugeAge, fps, config: { damping: 14, stiffness: 200 } });
  const showGauge = frame >= GAUGE_FROM;

  // Fill pct: 0 before BEAT_LAPSE, animates to 1.0 from BEAT_LAPSE over 50 frames
  const fillAge = Math.max(0, frame - BEAT_LAPSE);
  const fillPct = interpolate(fillAge, [0, 50], [0, 1], { extrapolateRight: "clamp" });

  // "Coverage Immediately Lost" label appears after gauge fills
  const lostAge = Math.max(0, frame - (BEAT_LAPSE + 35));
  const showLost = frame >= BEAT_LAPSE + 35;

  return (
    <div style={{
      position: "absolute",
      top: CONTENT_TOP, left: 40, right: 40,
      opacity: 1 - exitP, pointerEvents: "none",
    }}>
      {/* Section header */}
      <div style={{ fontFamily: inter, fontSize: 15, fontWeight: 700, letterSpacing: 4, color: COLOR.terracotta, textTransform: "uppercase", marginBottom: 20 }}>
        {HEADER.split("").map((ch, i) => (
          <span key={i} style={{ opacity: i < charsDone ? 1 : 0 }}>{ch}</span>
        ))}
        <span style={{ opacity: charsDone < HEADER.length ? (Math.floor(frame / 8) % 2 === 0 ? 1 : 0) : 0 }}>▌</span>
      </div>

      {/* ── Risk gauge card — appears immediately ── */}
      {showGauge && (
        <div style={{
          opacity: gaugeIn,
          transform: `scale(${0.88 + 0.12 * gaugeIn})`,
          transformOrigin: "top center",
          marginBottom: 18,
          background: "rgba(13,17,23,0.88)",
          borderRadius: 24,
          padding: "28px 28px 20px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.36)",
        }}>
          <div style={{ fontFamily: inter, fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.45)", letterSpacing: 3, textTransform: "uppercase", marginBottom: 18, textAlign: "center" }}>
            If Your Policy Lapses
          </div>
          <RiskGauge fillPct={fillPct} age={fillAge} />
          {/* "Coverage Immediately Lost" fades in after gauge fills */}
          <div style={{
            marginTop: 18,
            textAlign: "center",
            fontFamily: inter,
            fontSize: 28,
            fontWeight: 800,
            color: "#CF5448",
            opacity: showLost ? interpolate(lostAge, [0, 20], [0, 1], { extrapolateRight: "clamp" }) : 0,
          }}>
            ⚠️ Coverage Immediately Lost
          </div>
        </div>
      )}

      {/* ── Consequence step cards (appear from BEAT_UW onward) ── */}
      {STEP_CARDS.map((step, idx) => {
        const stepAge = Math.max(0, frame - step.beat);
        const stepIn = spring({ frame: stepAge, fps, config: { damping: 14, stiffness: 220 } });
        if (frame < step.beat) return null;

        return (
          <div key={idx} style={{
            opacity: stepIn,
            transform: `translateX(${(1 - stepIn) * 60}px)`,
            marginBottom: 14,
            background: "#FFFFFF",
            borderRadius: 20,
            border: "1.5px solid rgba(42,38,32,0.08)",
            boxShadow: "0 8px 32px rgba(60,45,30,0.11)",
            height: 150,
            padding: "0 32px",
            display: "flex", alignItems: "center", gap: 24,
          }}>
            <span style={{ fontSize: 50, lineHeight: 1, flexShrink: 0 }}>{step.emoji}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: inter, fontSize: 13, fontWeight: 700, color: step.color, letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>
                Consequence {idx + 1}
              </div>
              <div style={{ fontFamily: inter, fontSize: 30, fontWeight: 800, color: COLOR.ink }}>
                {step.title}
              </div>
              <div style={{ fontFamily: inter, fontSize: 20, fontWeight: 500, color: COLOR.inkSoft }}>
                {step.sub}
              </div>
            </div>
          </div>
        );
      })}

      {/* Mandatory bottom pill */}
      {frame >= BEAT_UW + 90 && (
        <div style={{
          opacity: interpolate(frame - (BEAT_UW + 90), [0, 30], [0, 1], { extrapolateRight: "clamp" }),
          transform: `translateY(${interpolate(frame - (BEAT_UW + 90), [0, 30], [20, 0], { extrapolateRight: "clamp" })}px)`,
          marginTop: 4,
          background: "rgba(207,84,72,0.12)",
          border: "1.5px solid rgba(207,84,72,0.30)",
          borderRadius: 50,
          padding: "22px 0",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
        }}>
          <span style={{ fontSize: 28 }}>🛡️</span>
          <span style={{ fontFamily: inter, fontSize: 26, fontWeight: 700, color: "#CF5448" }}>
            Renew on time — don't lose coverage
          </span>
        </div>
      )}
    </div>
  );
};
