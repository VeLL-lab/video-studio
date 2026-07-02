import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, inter } from "../theme";
import { S_COVERAGE, S_LAPSE, BEAT_1_5M, BEAT_8400 } from "../generated/timeline";

const CONTENT_TOP = 1040;

// Count-up from 0 to target over `duration` frames
function countUp(age: number, target: number, duration = 40): number {
  return Math.round(interpolate(age, [0, duration], [0, target], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }));
}

export const CoverageSection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < S_COVERAGE || frame >= S_LAPSE) return null;

  const age = frame - S_COVERAGE;
  const exitP = interpolate(frame, [S_LAPSE - 20, S_LAPSE], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // Section header typing
  const HEADER = "YOUR COVERAGE";
  const charsDone = Math.min(age / 3, HEADER.length);

  // HK$1.5M count-up
  const m1Age = Math.max(0, frame - BEAT_1_5M);
  const m1In = spring({ frame: m1Age, fps, config: { damping: 14, stiffness: 220 } });
  const show1m = frame >= BEAT_1_5M;
  const coverageVal = countUp(m1Age, 1500000, 50);
  const coverageStr = coverageVal >= 1000000
    ? `HK$${(coverageVal / 1000000).toFixed(1)}M`
    : `HK$${(coverageVal / 1000).toFixed(0)}K`;

  // $8,400 count-up
  const p8Age = Math.max(0, frame - BEAT_8400);
  const p8In = spring({ frame: p8Age, fps, config: { damping: 14, stiffness: 200 } });
  const show8400 = frame >= BEAT_8400;
  const premiumVal = countUp(p8Age, 8400, 40);
  const premiumStr = `$${premiumVal.toLocaleString()}`;

  // Monthly breakdown bar (animates after premium count-up settles)
  const barAge = Math.max(0, frame - (BEAT_8400 + 45));
  const barPct = interpolate(barAge, [0, 30], [0, 1], { extrapolateRight: "clamp" });

  // Value ratio card appears after bar settles
  const ratioStart = BEAT_8400 + 55;
  const ratioAge = Math.max(0, frame - ratioStart);
  const ratioIn = spring({ frame: ratioAge, fps, config: { damping: 14, stiffness: 180 } });

  // Benefits pill appears last
  const benefitStart = BEAT_8400 + 80;

  return (
    <div style={{
      position: "absolute", top: CONTENT_TOP, left: 40, right: 40,
      opacity: 1 - exitP, pointerEvents: "none",
    }}>
      {/* Section header */}
      <div style={{ fontFamily: inter, fontSize: 15, fontWeight: 700, letterSpacing: 4, color: COLOR.terracotta, textTransform: "uppercase", marginBottom: 24 }}>
        {HEADER.split("").map((ch, i) => (
          <span key={i} style={{ opacity: i < charsDone ? 1 : 0 }}>{ch}</span>
        ))}
        <span style={{ opacity: charsDone < HEADER.length ? (Math.floor(frame / 8) % 2 === 0 ? 1 : 0) : 0 }}>▌</span>
      </div>

      {/* ── Coverage count-up card ── */}
      {show1m && (
        <div style={{
          opacity: m1In,
          transform: `translateX(${(1 - m1In) * -40}px)`,
          marginBottom: 16,
          background: "rgba(13,17,23,0.86)",
          borderRadius: 20,
          padding: "28px 32px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.32)",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontFamily: inter, fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.5)", letterSpacing: 3, textTransform: "uppercase", marginBottom: 4 }}>
                Coverage Amount
              </div>
              <div style={{ fontFamily: inter, fontSize: 13, fontWeight: 500, color: "rgba(255,255,255,0.35)", letterSpacing: 1 }}>
                保險金額
              </div>
            </div>
            {/* Count-up value */}
            <div style={{
              fontFamily: inter,
              fontSize: 52,
              fontWeight: 800,
              color: COLOR.terracotta,
              lineHeight: 1,
              fontVariantNumeric: "tabular-nums",
            }}>
              {coverageStr}
            </div>
          </div>

          {/* Coverage bar — fills left to right as value counts up */}
          <div style={{ marginTop: 20, background: "rgba(255,255,255,0.08)", borderRadius: 4, height: 6 }}>
            <div style={{
              width: `${(coverageVal / 1500000) * 100}%`,
              height: "100%",
              background: `linear-gradient(to right, ${COLOR.terracotta}, ${COLOR.orange})`,
              borderRadius: 4,
              transition: "width 0.016s",
            }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
            <span style={{ fontFamily: inter, fontSize: 12, color: "rgba(255,255,255,0.3)" }}>HK$0</span>
            <span style={{ fontFamily: inter, fontSize: 12, color: "rgba(196,113,74,0.7)" }}>HK$1.5M</span>
          </div>
        </div>
      )}

      {/* ── Premium count-up + monthly breakdown ── */}
      {show8400 && (
        <div style={{
          opacity: p8In,
          transform: `translateX(${(1 - p8In) * -40}px)`,
          marginBottom: 16,
          background: "#FFFFFF",
          borderRadius: 20,
          border: "1.5px solid rgba(42,38,32,0.08)",
          boxShadow: "0 8px 32px rgba(60,45,30,0.11)",
          padding: "24px 28px",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
            <div>
              <div style={{ fontFamily: inter, fontSize: 13, fontWeight: 700, color: COLOR.inkSoft, letterSpacing: 3, textTransform: "uppercase", marginBottom: 4 }}>
                Annual Premium
              </div>
              <div style={{ fontFamily: inter, fontSize: 13, color: COLOR.inkSoft, opacity: 0.6 }}>年度保費</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{
                fontFamily: inter,
                fontSize: 52,
                fontWeight: 800,
                color: COLOR.ink,
                lineHeight: 1,
                fontVariantNumeric: "tabular-nums",
              }}>
                {premiumStr}
              </div>
              <div style={{ fontFamily: inter, fontSize: 14, fontWeight: 600, color: COLOR.inkSoft }}>
                HKD / year
              </div>
            </div>
          </div>

          {/* Monthly breakdown bar — animates AFTER the count-up settles */}
          <div style={{ borderTop: `1px solid ${COLOR.line}`, paddingTop: 16 }}>
            <div style={{ fontFamily: inter, fontSize: 13, fontWeight: 600, color: COLOR.inkSoft, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>
              Monthly equivalent
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ flex: 1, background: "rgba(42,38,32,0.08)", borderRadius: 4, height: 8 }}>
                <div style={{
                  width: `${barPct * 100}%`,
                  height: "100%",
                  background: COLOR.terracotta,
                  borderRadius: 4,
                }} />
              </div>
              <span style={{ fontFamily: inter, fontSize: 26, fontWeight: 800, color: COLOR.terracotta, flexShrink: 0 }}>
                $700/mo
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ── Value ratio card ── */}
      {frame >= ratioStart && (
        <div style={{
          opacity: ratioIn,
          transform: `translateY(${(1 - ratioIn) * 20}px)`,
          marginBottom: 14,
          background: COLOR.terracotta,
          borderRadius: 20,
          padding: "26px 32px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div>
            <div style={{ fontFamily: inter, fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.65)", letterSpacing: 3, textTransform: "uppercase", marginBottom: 6 }}>
              Protection Ratio
            </div>
            <div style={{ fontFamily: inter, fontSize: 40, fontWeight: 800, color: "#FFFFFF", lineHeight: 1 }}>
              178<span style={{ fontSize: 22, fontWeight: 600, opacity: 0.8 }}>× coverage</span>
            </div>
            <div style={{ fontFamily: inter, fontSize: 18, fontWeight: 500, color: "rgba(255,255,255,0.75)", marginTop: 4 }}>
              per dollar of premium paid
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: inter, fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.6)", letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>You pay</div>
            <div style={{ fontFamily: inter, fontSize: 28, fontWeight: 800, color: "#FFFFFF" }}>$1</div>
            <div style={{ fontFamily: inter, fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>→ $178 covered</div>
          </div>
        </div>
      )}

      {/* ── Policy status + mandatory pill ── */}
      {frame >= benefitStart && (
        <div style={{
          opacity: interpolate(frame - benefitStart, [0, 20], [0, 1], { extrapolateRight: "clamp" }),
          transform: `translateY(${interpolate(frame - benefitStart, [0, 20], [16, 0], { extrapolateRight: "clamp" })}px)`,
          background: COLOR.terracotta,
          borderRadius: 50,
          padding: "30px 0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
        }}>
          <span style={{ fontSize: 30 }}>✅</span>
          <span style={{ fontFamily: inter, fontSize: 28, fontWeight: 800, color: "#FFFFFF" }}>
            Policy Active — Renew in 30 Days
          </span>
        </div>
      )}
    </div>
  );
};
