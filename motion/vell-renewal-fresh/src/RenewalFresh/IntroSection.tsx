import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, NAV, inter } from "../theme";
import { BEAT_30_DAYS, BEAT_JULY28, S_COVERAGE } from "../generated/timeline";

// July 2025 calendar data
const JULY_DAYS = [
  [null, null, 1, 2, 3, 4, 5],
  [6, 7, 8, 9, 10, 11, 12],
  [13, 14, 15, 16, 17, 18, 19],
  [20, 21, 22, 23, 24, 25, 26],
  [27, 28, 29, 30, 31, null, null],
];
const TARGET_DAY = 28;
const DAY_HEADERS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export const IntroSection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame >= S_COVERAGE) return null;

  const exitP = interpolate(frame, [S_COVERAGE - 20, S_COVERAGE], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // ── Countdown ring ──
  const ringAge = Math.max(0, frame - BEAT_30_DAYS);
  const ringIn = spring({ frame: ringAge, fps, config: { damping: 14, stiffness: 220 } });
  const showRing = frame >= BEAT_30_DAYS;

  // Ring fills over 40 frames from 0 → (30/30 = full arc showing urgency)
  // Arc = 100% of circle = 30/30 days remaining (all days left = fully urgent circle)
  const R = 80;
  const CIRC = 2 * Math.PI * R;
  const arcFill = interpolate(ringAge, [0, 40], [0, 1], { extrapolateRight: "clamp" });
  const dashOffset = CIRC * (1 - arcFill);

  // ── Calendar ──
  const calAge = Math.max(0, frame - BEAT_JULY28);
  const calIn = spring({ frame: calAge, fps, config: { damping: 14, stiffness: 200 } });
  const showCal = frame >= BEAT_JULY28;
  // Pulse ring on target date
  const pulse = Math.sin((frame - BEAT_JULY28) / 8) * 0.5 + 0.5;

  return (
    <div style={{
      position: "absolute",
      top: NAV.h + 760,
      left: 60, right: 60,
      opacity: 1 - exitP,
      pointerEvents: "none",
    }}>

      {/* ── Countdown ring ── */}
      {showRing && (
        <div style={{
          opacity: ringIn,
          transform: `translateX(${(1 - ringIn) * -40}px)`,
          marginBottom: 20,
          background: "rgba(13,17,23,0.86)",
          borderRadius: 24,
          padding: "28px 32px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.32)",
          display: "flex",
          alignItems: "center",
          gap: 28,
        }}>
          {/* SVG ring */}
          <svg width={R * 2 + 24} height={R * 2 + 24} style={{ flexShrink: 0 }}>
            {/* Background track */}
            <circle
              cx={R + 12} cy={R + 12} r={R}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth={10}
            />
            {/* Animated arc */}
            <circle
              cx={R + 12} cy={R + 12} r={R}
              fill="none"
              stroke={COLOR.terracotta}
              strokeWidth={10}
              strokeLinecap="round"
              strokeDasharray={CIRC}
              strokeDashoffset={dashOffset}
              transform={`rotate(-90 ${R + 12} ${R + 12})`}
            />
            {/* Center text */}
            <text x={R + 12} y={R + 8} textAnchor="middle" fill={COLOR.terracotta} fontSize={44} fontWeight={800} fontFamily="Inter">
              30
            </text>
            <text x={R + 12} y={R + 26} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize={13} fontFamily="Inter">
              DAYS
            </text>
          </svg>
          {/* Label */}
          <div>
            <div style={{ fontFamily: inter, fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.5)", letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>
              Until Renewal
            </div>
            <div style={{ fontFamily: inter, fontSize: 32, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.2 }}>
              Your policy<br />
              <span style={{ color: COLOR.terracotta }}>expires soon</span>
            </div>
          </div>
        </div>
      )}

      {/* ── July 2025 calendar ── */}
      {showCal && (
        <div style={{
          opacity: calIn,
          transform: `translateX(${(1 - calIn) * -40}px)`,
          background: "#FFFFFF",
          borderRadius: 24,
          border: "1.5px solid rgba(42,38,32,0.08)",
          boxShadow: "0 8px 32px rgba(60,45,30,0.11)",
          padding: "24px 28px",
        }}>
          {/* Month header */}
          <div style={{ fontFamily: inter, fontSize: 22, fontWeight: 800, color: COLOR.ink, marginBottom: 16, letterSpacing: 1 }}>
            📅 July 2025
          </div>

          {/* Day headers */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, marginBottom: 8 }}>
            {DAY_HEADERS.map((d) => (
              <div key={d} style={{ textAlign: "center", fontFamily: inter, fontSize: 13, fontWeight: 700, color: COLOR.inkSoft, letterSpacing: 1 }}>
                {d}
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          {JULY_DAYS.map((week, wi) => (
            <div key={wi} style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, marginBottom: 4 }}>
              {week.map((day, di) => {
                const isTarget = day === TARGET_DAY;
                const isToday = day === 1; // "Today" anchor for context
                const isPast = day !== null && day < 1;
                return (
                  <div
                    key={di}
                    style={{
                      textAlign: "center",
                      fontFamily: inter,
                      fontSize: 18,
                      fontWeight: isTarget ? 800 : 600,
                      color: isTarget ? "#FFFFFF"
                           : day === null ? "transparent"
                           : isPast ? "rgba(42,38,32,0.25)"
                           : COLOR.ink,
                      padding: "8px 4px",
                      borderRadius: isTarget ? "50%" : 8,
                      background: isTarget
                        ? COLOR.terracotta
                        : isToday ? "rgba(196,113,74,0.10)"
                        : "transparent",
                      position: "relative",
                      boxShadow: isTarget
                        ? `0 0 0 ${3 + pulse * 4}px rgba(196,113,74,${0.25 + pulse * 0.25})`
                        : undefined,
                    }}
                  >
                    {day ?? ""}
                  </div>
                );
              })}
            </div>
          ))}

          {/* Legend */}
          <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 10, paddingTop: 12, borderTop: `1px solid ${COLOR.line}` }}>
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: COLOR.terracotta, flexShrink: 0 }} />
            <span style={{ fontFamily: inter, fontSize: 16, fontWeight: 700, color: COLOR.terracotta }}>
              Renewal Deadline — July 28
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
