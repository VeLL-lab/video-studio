import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, W, inter, tc } from "../theme";
import {
  S_WORKFLOW, S_CTA,
  BEAT_WHATSAPP, BEAT_AGENT, BEAT_AVATAR, BEAT_UPLOAD, BEAT_SUMMARY,
} from "../generated/timeline";

// ─── layout budget ──────────────────────────────────────────────────────────
// Content zone: y=1040 → y=1800 = 760px
// Header: ~110px
// Gap: 12px
// 4 step chips × 84px + 3 gaps × 10px = 366px
// Gap: 12px
// Automation badge: 72px
// Gap: 12px
// Platform row: 78px
// Total: 110+12+366+12+72+12+78 = 662px → ends y=1702 ✓
const CONTENT_TOP = 1040;

// ─── helpers ───────────────────────────────────────────────────────────────

function countUp(age: number, target: number, duration = 24): number {
  return Math.round(
    interpolate(age, [0, duration], [0, target], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
}

// ─── typing reveal header ───────────────────────────────────────────────────

const HEADER_CHARS = "數字人工作流".split("");
const FPC = 5;

function SectionHeader({ local }: { local: number }) {
  const showCursor = local < HEADER_CHARS.length * FPC + 8 && Math.floor(local / 6) % 2 === 0;
  const lineW = Math.min(local / 25, 1) * 100;
  return (
    <div>
      <div style={{ fontFamily: tc, fontSize: 66, fontWeight: 800, color: COLOR.ink, lineHeight: 1.05 }}>
        {HEADER_CHARS.map((ch, i) => (
          <span key={i} style={{ opacity: local >= i * FPC ? 1 : 0 }}>{ch}</span>
        ))}
        {showCursor && <span style={{ color: COLOR.terracotta, fontSize: 58 }}>▌</span>}
      </div>
      <div style={{ fontFamily: inter, fontSize: 18, fontWeight: 600, color: COLOR.inkSoft, letterSpacing: 3, marginTop: 2 }}>
        DIGITAL AVATAR WORKFLOW
      </div>
      <div style={{ marginTop: 10, height: 2, width: `${lineW}%`, background: `linear-gradient(90deg,${COLOR.terracotta},${COLOR.orange})`, borderRadius: 1 }} />
    </div>
  );
}

// ─── step data ─────────────────────────────────────────────────────────────

const STEPS = [
  { num: "01", zh: "輸入對白", en: "TYPE YOUR SCRIPT",  icon: "📝", beat: BEAT_WHATSAPP, realIndex: 1 },
  { num: "02", zh: "發給 Agent", en: "SEND TO AI AGENT", icon: "🤖", beat: BEAT_AGENT,    realIndex: 2 },
  { num: "03", zh: "生成數字人", en: "CREATE AVATAR",    icon: "👤", beat: BEAT_AVATAR,   realIndex: 3 },
  { num: "04", zh: "自動剪接",   en: "AUTO EDIT",        icon: "🎬", beat: BEAT_UPLOAD,   realIndex: 4 },
];

// ─── compact step chip ──────────────────────────────────────────────────────

function StepChip({ step, frame, i }: { step: typeof STEPS[0]; frame: number; i: number }) {
  const { fps } = useVideoConfig();
  const age = Math.max(0, frame - step.beat);
  const arrived = frame >= step.beat;

  // Pre-beat: ghost outline card
  // Post-beat: full card with animation
  const opacity = arrived
    ? interpolate(age, [0, 12], [0, 1], { extrapolateRight: "clamp" })
    : 0.22;
  const tx = arrived ? (1 - spring({ frame: age, fps, config: { damping: 16, stiffness: 180 } })) * 36 : 0;
  const displayNum = arrived && age < 22
    ? String(countUp(age, i + 1, 20)).padStart(2, "0")
    : step.num;

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${tx}px)`,
        display: "flex",
        alignItems: "center",
        gap: 16,
        background: arrived ? COLOR.card : "transparent",
        borderRadius: 16,
        padding: "14px 20px",
        border: arrived
          ? `1.5px solid ${COLOR.line}`
          : `1.5px dashed rgba(42,38,32,0.18)`,
        boxShadow: arrived ? `0 3px 14px ${COLOR.shadow}` : "none",
      }}
    >
      {/* Step number with count-up */}
      <div style={{
        fontFamily: inter, fontSize: 48, fontWeight: 800,
        color: arrived ? COLOR.terracotta : COLOR.inkSoft,
        lineHeight: 1, minWidth: 64, letterSpacing: -1,
      }}>
        {displayNum}
      </div>

      <div style={{ width: 1.5, height: 44, background: COLOR.line, flexShrink: 0 }} />

      {/* Labels */}
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: tc, fontSize: 28, fontWeight: 700, color: arrived ? COLOR.ink : COLOR.inkSoft, lineHeight: 1.2 }}>
          {step.zh}
        </div>
        <div style={{ fontFamily: inter, fontSize: 16, fontWeight: 600, color: COLOR.inkSoft, letterSpacing: 1.5, marginTop: 2 }}>
          {step.en}
        </div>
      </div>

      <div style={{ fontSize: 32, flexShrink: 0, opacity: arrived ? 1 : 0.3 }}>{step.icon}</div>
    </div>
  );
}

// ─── platform icons ─────────────────────────────────────────────────────────

const PLATS = [
  { name: "YouTube",   icon: "▶", color: "#FF0000" },
  { name: "Instagram", icon: "📸", color: "#E1306C" },
  { name: "TikTok",    icon: "♪",  color: "#010101" },
  { name: "小紅書",    icon: "📖", color: "#FF2442" },
];

function PlatRow({ frame }: { frame: number }) {
  const { fps } = useVideoConfig();
  const age = Math.max(0, frame - BEAT_SUMMARY);
  if (age <= 0) return null;
  return (
    <div style={{ display: "flex", gap: 10, justifyContent: "space-between" }}>
      {PLATS.map((p, i) => {
        const ia = Math.max(0, age - i * 7);
        const pp = spring({ frame: ia, fps, config: { damping: 14, stiffness: 220 } });
        const opa = interpolate(ia, [0, 8], [0, 1], { extrapolateRight: "clamp" });
        return (
          <div key={p.name} style={{
            opacity: opa, transform: `scale(${0.6 + 0.4 * pp})`,
            flex: 1, display: "flex", flexDirection: "column" as const,
            alignItems: "center", gap: 4,
            background: COLOR.card, borderRadius: 14, padding: "10px 8px",
            border: `1.5px solid ${COLOR.line}`,
            boxShadow: `0 2px 10px ${COLOR.shadow}`,
          }}>
            <span style={{ fontSize: 26, color: p.color }}>{p.icon}</span>
            <span style={{ fontFamily: tc, fontSize: 15, fontWeight: 600, color: COLOR.ink }}>{p.name}</span>
          </div>
        );
      })}
    </div>
  );
}

// ─── 100% automation badge ──────────────────────────────────────────────────

function AutoBadge({ frame }: { frame: number }) {
  const { fps } = useVideoConfig();
  const age = Math.max(0, frame - BEAT_SUMMARY - 8);
  if (age <= 0) return null;
  const pp = spring({ frame: age, fps, config: { damping: 14, stiffness: 220 } });
  const opa = interpolate(age, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  const pctVal = countUp(age, 100, 40);
  return (
    <div style={{
      opacity: opa, transform: `scale(${0.85 + 0.15 * pp})`,
      display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
      background: `linear-gradient(135deg,${COLOR.terracotta},${COLOR.orange})`,
      borderRadius: 18, padding: "14px 28px",
    }}>
      <div style={{ fontFamily: inter, fontSize: 54, fontWeight: 800, color: "#FFF", lineHeight: 1, letterSpacing: -2 }}>
        {pctVal}%
      </div>
      <div>
        <div style={{ fontFamily: tc, fontSize: 26, fontWeight: 700, color: "#FFF", lineHeight: 1.2 }}>自動化</div>
        <div style={{ fontFamily: inter, fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.80)", letterSpacing: 2 }}>FULLY AUTOMATED</div>
      </div>
    </div>
  );
}

// ─── main ───────────────────────────────────────────────────────────────────

export const WorkflowSection: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < S_WORKFLOW || frame >= S_CTA) return null;
  const local = frame - S_WORKFLOW;
  const allStepsVisible = frame >= BEAT_UPLOAD + 20;
  const showSummary = frame >= BEAT_SUMMARY;

  return (
    <AbsoluteFill>
      <div style={{
        position: "absolute",
        left: 40, top: CONTENT_TOP, width: W - 80,
        display: "flex", flexDirection: "column" as const, gap: 10,
      }}>
        <SectionHeader local={local} />
        {STEPS.map((step, i) => <StepChip key={step.num} step={step} frame={frame} i={i} />)}
        {allStepsVisible && <AutoBadge frame={frame} />}
        {showSummary && <PlatRow frame={frame} />}
      </div>
    </AbsoluteFill>
  );
};
