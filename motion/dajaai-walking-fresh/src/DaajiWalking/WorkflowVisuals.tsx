import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, inter, tc } from "../theme";
import {
  S_WORKFLOW, S_CTA,
  BEAT_WHATSAPP, BEAT_AGENT, BEAT_AVATAR, BEAT_UPLOAD,
} from "../generated/timeline";

// Floating visual overlays — sit inside the speaker card zone (y=680, card ends at y=1000)
// Each appears at its beat and exits before the next beat arrives.
const VIS_X   = 60;
const VIS_Y   = 680;
const VIS_W   = 500;
const TRANS   = 14; // entrance/exit spring frames

function cardEntryExit(frame: number, startBeat: number, endBeat: number, fps: number) {
  const inAge  = frame - startBeat;
  const outAge = frame - (endBeat - TRANS);
  const entry  = spring({ frame: Math.max(0, inAge),  fps, config: { damping: 18, stiffness: 180 } });
  const exit   = spring({ frame: Math.max(0, outAge), fps, config: { damping: 18, stiffness: 220 } });
  const opacity =
    inAge  < 0         ? 0 :
    outAge > 0         ? interpolate(outAge, [0, TRANS], [1, 0], { extrapolateRight: "clamp" }) :
    1;
  const ty = inAge < 0 ? 40 : (1 - entry) * 40 - (1 - (1 - exit)) * 0;
  void exit;
  return { opacity, ty };
}

// ─── 1. WhatsApp Bubble (BEAT_WHATSAPP → BEAT_AGENT) ────────────────────────

const WA_GREEN = "#25D366";
const WA_MSG   = "今天想講的內容和對白⋯";
const WA_CHARS = WA_MSG.split("");
const MSG_SPEED = 3; // frames per char

function WhatsAppBubble() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const startBeat = BEAT_WHATSAPP;
  const endBeat   = BEAT_AGENT;
  if (frame < startBeat || frame >= endBeat) return null;

  const { opacity, ty } = cardEntryExit(frame, startBeat, endBeat, fps);
  const localAge = frame - startBeat;

  // Typing dots phase → message phase
  const typingEnd  = 18;
  const msgStart   = 22;
  const msgAge     = Math.max(0, localAge - msgStart);
  const msgChars   = Math.min(Math.floor(msgAge / MSG_SPEED), WA_CHARS.length);
  const showTicks  = msgChars >= WA_CHARS.length;

  // Dots animation (3 dots, staggered bounce)
  const dot = (delay: number) => {
    const a = localAge - delay;
    return a >= 0 && localAge < typingEnd
      ? Math.abs(Math.sin(a / 6)) * 6
      : 0;
  };

  return (
    <div
      style={{
        position: "absolute", left: VIS_X, top: VIS_Y, width: VIS_W,
        opacity, transform: `translateY(${ty}px)`,
        background: "#FFFFFF",
        borderRadius: 20,
        overflow: "hidden",
        boxShadow: "0 8px 32px rgba(0,0,0,0.28)",
        border: "2px solid rgba(255,255,255,0.6)",
      }}
    >
      {/* Header */}
      <div style={{ background: WA_GREEN, padding: "12px 18px", display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 24 }}>💬</span>
        <span style={{ fontFamily: inter, fontSize: 22, fontWeight: 700, color: "#FFF", letterSpacing: 1 }}>WhatsApp</span>
      </div>

      {/* Chat area */}
      <div style={{ padding: "16px 18px 18px", background: "#ECE5DD" }}>
        {/* Incoming bubble — "AI道師" side */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
          <div style={{
            background: "#FFFFFF",
            borderRadius: "16px 4px 16px 16px",
            padding: "10px 14px",
            maxWidth: "85%",
            boxShadow: "0 1px 3px rgba(0,0,0,0.12)",
          }}>
            <div style={{ fontFamily: tc, fontSize: 22, color: "#111", lineHeight: 1.4, minHeight: 32 }}>
              {localAge < typingEnd ? (
                /* Typing dots */
                <span style={{ display: "inline-flex", gap: 4, alignItems: "flex-end", height: 24 }}>
                  {[0, 6, 12].map((d, i) => (
                    <span key={i} style={{
                      display: "inline-block",
                      width: 8, height: 8,
                      borderRadius: "50%",
                      background: "#888",
                      transform: `translateY(-${dot(d)}px)`,
                    }} />
                  ))}
                </span>
              ) : (
                /* Message */
                <span>
                  {WA_CHARS.slice(0, msgChars).join("")}
                  {!showTicks && <span style={{ opacity: 0.4 }}>|</span>}
                </span>
              )}
            </div>
            {showTicks && (
              <div style={{ textAlign: "right" as const, marginTop: 4 }}>
                <span style={{ fontSize: 16, color: "#4FC3F7", fontWeight: 700 }}>✓✓</span>
              </div>
            )}
          </div>
        </div>

        {/* Label */}
        <div style={{ fontFamily: inter, fontSize: 15, color: "#666", textAlign: "center" as const, marginTop: 4 }}>
          傳送給 AI Agent
        </div>
      </div>
    </div>
  );
}

// ─── 2. AI Processing Ring (BEAT_AGENT → BEAT_AVATAR) ───────────────────────

const RING_R  = 72;
const RING_SW = 14;
const RING_CIRC = Math.PI * 2 * RING_R;

function AIRing() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const startBeat = BEAT_AGENT;
  const endBeat   = BEAT_AVATAR;
  if (frame < startBeat || frame >= endBeat) return null;

  const { opacity, ty } = cardEntryExit(frame, startBeat, endBeat, fps);
  const localAge = frame - startBeat;

  // Ring sweeps 0 → 100% over 45 frames, then holds at 100%
  const sweepDur = 45;
  const pct = Math.min(localAge / sweepDur, 1);
  const fillLen = pct * RING_CIRC;
  const pctDisplay = Math.round(pct * 100);

  // Pulse on the inner "AI" text
  const pulse = 0.7 + 0.3 * Math.abs(Math.sin(localAge / 8));

  const cx = 90, cy = 90;

  return (
    <div style={{
      position: "absolute", left: VIS_X, top: VIS_Y, width: VIS_W,
      opacity, transform: `translateY(${ty}px)`,
      background: "rgba(13,12,10,0.88)",
      borderRadius: 20,
      padding: "20px 24px",
      display: "flex", alignItems: "center", gap: 24,
      boxShadow: "0 8px 32px rgba(0,0,0,0.40)",
      border: `1.5px solid rgba(196,113,74,0.30)`,
    }}>
      {/* Ring SVG */}
      <svg width={180} height={180} style={{ flexShrink: 0 }}>
        {/* Track */}
        <circle cx={cx} cy={cy} r={RING_R}
          fill="none" stroke="rgba(255,255,255,0.08)"
          strokeWidth={RING_SW} />
        {/* Fill arc */}
        <circle cx={cx} cy={cy} r={RING_R}
          fill="none"
          stroke={pct >= 1 ? "#4CAF50" : COLOR.terracotta}
          strokeWidth={RING_SW}
          strokeLinecap="round"
          strokeDasharray={`${fillLen} ${RING_CIRC}`}
          strokeDashoffset={0}
          style={{ transform: "rotate(-90deg)", transformOrigin: `${cx}px ${cy}px` }}
        />
        {/* Centre label */}
        <text x={cx} y={cy - 10} textAnchor="middle"
          fontFamily={inter} fontSize={28} fontWeight={800}
          fill={`rgba(255,255,255,${pulse})`}>AI</text>
        <text x={cx} y={cy + 22} textAnchor="middle"
          fontFamily={inter} fontSize={22} fontWeight={700}
          fill={COLOR.terracotta}>
          {pctDisplay}%
        </text>
      </svg>

      {/* Text */}
      <div>
        <div style={{ fontFamily: tc, fontSize: 28, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.3 }}>
          AI Agent
        </div>
        <div style={{ fontFamily: tc, fontSize: 28, fontWeight: 700, color: COLOR.terracotta, lineHeight: 1.3 }}>
          正在處理⋯
        </div>
        <div style={{ fontFamily: inter, fontSize: 16, fontWeight: 600, color: "rgba(255,255,255,0.45)", letterSpacing: 1.5, marginTop: 8 }}>
          PROCESSING YOUR CONTENT
        </div>
        {pct >= 1 && (
          <div style={{ fontFamily: tc, fontSize: 22, fontWeight: 700, color: "#4CAF50", marginTop: 10 }}>
            ✓ 處理完成
          </div>
        )}
      </div>
    </div>
  );
}

// ─── 3. Avatar Materialisation (BEAT_AVATAR → BEAT_UPLOAD) ──────────────────

function AvatarMat() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const startBeat = BEAT_AVATAR;
  const endBeat   = BEAT_UPLOAD;
  if (frame < startBeat || frame >= endBeat) return null;

  const { opacity, ty } = cardEntryExit(frame, startBeat, endBeat, fps);
  const localAge = frame - startBeat;

  // Materialise: 0→100% over 60 frames using a clip-path reveal bottom→top
  const matDur = 60;
  const matPct = Math.min(localAge / matDur, 1);

  // Scan line y-position (% from top, moves downward as reveal happens bottom-to-top)
  // The reveal exposes from bottom: clip-path hides the bottom `(1-matPct)*100%`
  const hidePct = Math.round((1 - matPct) * 100);

  // Scale pulse on complete
  const completeAge = Math.max(0, localAge - matDur - 4);
  const completeP = spring({ frame: completeAge, fps, config: { damping: 14, stiffness: 200 } });

  const avatarSize = 140;

  return (
    <div style={{
      position: "absolute", left: VIS_X, top: VIS_Y, width: VIS_W,
      opacity, transform: `translateY(${ty}px)`,
      background: `linear-gradient(135deg, ${COLOR.cream}, ${COLOR.creamDeep})`,
      borderRadius: 20,
      padding: "20px 24px",
      display: "flex", alignItems: "center", gap: 24,
      boxShadow: "0 8px 32px rgba(60,45,30,0.28)",
      border: `1.5px solid ${COLOR.line}`,
    }}>
      {/* Avatar silhouette with clip reveal */}
      <div style={{ position: "relative", width: avatarSize, height: avatarSize, flexShrink: 0 }}>
        {/* Outline silhouette (always visible) */}
        <svg width={avatarSize} height={avatarSize} viewBox="0 0 100 100">
          {/* Head */}
          <circle cx={50} cy={28} r={18}
            fill="none" stroke={COLOR.inkSoft} strokeWidth={2.5}
            strokeDasharray="4 3" opacity={0.4} />
          {/* Body */}
          <path d="M20 95 Q20 60 50 55 Q80 60 80 95"
            fill="none" stroke={COLOR.inkSoft} strokeWidth={2.5}
            strokeDasharray="4 3" opacity={0.4} />
        </svg>

        {/* Terracotta fill — revealed from bottom using clipPath */}
        <svg
          width={avatarSize} height={avatarSize} viewBox="0 0 100 100"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <defs>
            <clipPath id="avatarReveal">
              <rect x={0} y={hidePct} width={100} height={100 - hidePct} />
            </clipPath>
          </defs>
          {/* Filled silhouette */}
          <circle cx={50} cy={28} r={18} fill={COLOR.terracotta} clipPath="url(#avatarReveal)" />
          <path d="M20 95 Q20 60 50 55 Q80 60 80 95"
            fill={COLOR.terracotta} clipPath="url(#avatarReveal)" />
        </svg>

        {/* Scan line */}
        {matPct < 1 && (
          <div style={{
            position: "absolute",
            left: 0, right: 0,
            top: `${100 - hidePct}%`,
            height: 2,
            background: `linear-gradient(90deg, transparent, ${COLOR.terracotta}, transparent)`,
            boxShadow: `0 0 8px ${COLOR.terracotta}`,
          }} />
        )}
      </div>

      {/* Text */}
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: tc, fontSize: 26, fontWeight: 700, color: COLOR.ink, lineHeight: 1.3 }}>
          數字人
        </div>
        <div style={{ fontFamily: tc, fontSize: 26, fontWeight: 700, color: COLOR.terracotta, lineHeight: 1.3 }}>
          生成中⋯
        </div>
        {/* Progress bar */}
        <div style={{ marginTop: 14, height: 6, background: COLOR.line, borderRadius: 3, width: "100%", overflow: "hidden" }}>
          <div style={{
            height: "100%",
            width: `${matPct * 100}%`,
            background: `linear-gradient(90deg, ${COLOR.terracotta}, ${COLOR.orange})`,
            borderRadius: 3,
          }} />
        </div>
        <div style={{ fontFamily: inter, fontSize: 18, fontWeight: 600, color: COLOR.inkSoft, marginTop: 8, letterSpacing: 1 }}>
          {Math.round(matPct * 100)}%
        </div>

        {matPct >= 1 && (
          <div style={{
            marginTop: 8,
            fontFamily: tc, fontSize: 22, fontWeight: 700,
            color: "#4CAF50",
            transform: `scale(${0.7 + 0.3 * completeP})`,
            transformOrigin: "left center",
          }}>
            ✓ 你的數字人已就緒
          </div>
        )}
      </div>
    </div>
  );
}

// ─── main export ────────────────────────────────────────────────────────────

export const WorkflowVisuals: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < S_WORKFLOW || frame >= S_CTA) return null;

  return (
    <AbsoluteFill>
      <WhatsAppBubble />
      <AIRing />
      <AvatarMat />
    </AbsoluteFill>
  );
};
