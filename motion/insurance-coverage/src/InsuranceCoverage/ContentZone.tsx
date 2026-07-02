import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, inter } from "../theme";
import { BEATS, FOOTAGE_END } from "../generated/timeline";

// ─── Diagnosis Section ────────────────────────────────────────────────────
// STAGE THREE reveal: full-canvas dark, "STAGE THREE" in chromatic aberration
// Appears when BRoll is fading out, lingers for emotional weight
const DiagnosisContent: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();
  const age = frame - BEATS.stageThree.enter;
  if (age < 0 || frame >= BEATS.stageThree.exit + 30) return null;

  const progress = spring({ frame: age, fps, config: { damping: 16, stiffness: 200, mass: 0.9 } });
  const scale = interpolate(progress, [0, 1], [0.82, 1]);
  const opacity = interpolate(progress, [0, 1], [0, 1]);

  const glitchAge = Math.min(age, 22);
  const offset = interpolate(glitchAge, [0, 8, 22], [18, 8, 0]);

  return (
    <div style={{ position: "absolute", top: "38%", left: 0, right: 0, textAlign: "center", opacity, transform: `scale(${scale})`, pointerEvents: "none" }}>
      {/* Cyan aberration */}
      <div style={{ position: "absolute", left: 0, right: 0, transform: `translateX(-${offset}px)` }}>
        <span style={{ fontFamily: inter, fontSize: 112, fontWeight: 900, color: "#00FFFF", letterSpacing: "0.04em", mixBlendMode: "screen", opacity: 0.75 }}>STAGE THREE</span>
      </div>
      {/* Magenta aberration */}
      <div style={{ position: "absolute", left: 0, right: 0, transform: `translateX(${offset}px)` }}>
        <span style={{ fontFamily: inter, fontSize: 112, fontWeight: 900, color: "#FF00CC", letterSpacing: "0.04em", mixBlendMode: "screen", opacity: 0.75 }}>STAGE THREE</span>
      </div>
      {/* White base */}
      <span style={{ fontFamily: inter, fontSize: 112, fontWeight: 900, color: COLOR.white, letterSpacing: "0.04em", position: "relative" }}>
        STAGE THREE
      </span>
    </div>
  );
};

// ─── Decision Section ─────────────────────────────────────────────────────
// 20 MINUTES vs 2 YEARS — fills the upper 70% of canvas (speaker is bottom pip)
const DecisionContent: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();
  const age = frame - BEATS.minutes.enter;
  if (age < 0 || frame >= BEATS.yearsEarlier.exit + 30) return null;

  const p1 = spring({ frame: age, fps, config: { damping: 20, stiffness: 130, mass: 1 } });
  const p2 = spring({ frame: Math.max(0, age - 12), fps, config: { damping: 20, stiffness: 130, mass: 1 } });
  const pLabel = spring({ frame: Math.max(0, age - 4), fps, config: { damping: 22, stiffness: 140, mass: 1 } });

  const labelY = interpolate(pLabel, [0, 1], [-30, 0]);
  const card1Y = interpolate(p1, [0, 1], [50, 0]);
  const card2Y = interpolate(p2, [0, 1], [50, 0]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Section heading */}
      <div style={{ position: "absolute", top: 130, left: 60, right: 60, opacity: interpolate(pLabel, [0, 1], [0, 1]), transform: `translateY(${labelY}px)` }}>
        <div style={{ fontFamily: inter, fontSize: 22, fontWeight: 600, color: COLOR.blue, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>
          The decision that changed everything
        </div>
      </div>

      {/* Card 1: 20 Minutes */}
      <div style={{
        position: "absolute",
        top: 200,
        left: 60,
        width: 440,
        background: "#05081A",
        borderRadius: 20,
        padding: "28px 30px 32px",
        border: `1.5px solid rgba(77,158,255,0.35)`,
        boxShadow: "0 8px 48px rgba(0,0,0,0.7)",
        opacity: interpolate(p1, [0, 1], [0, 1]),
        transform: `translateY(${card1Y}px)`,
      }}>
        <div style={{ fontFamily: inter, fontSize: 13, fontWeight: 700, color: COLOR.blue, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 12 }}>One Call</div>
        <div style={{ fontFamily: inter, fontSize: 96, fontWeight: 900, color: COLOR.white, lineHeight: 0.9, marginBottom: 8 }}>20</div>
        <div style={{ fontFamily: inter, fontSize: 26, fontWeight: 400, color: "rgba(255,255,255,0.6)" }}>minutes</div>
        <div style={{ marginTop: 20, fontFamily: inter, fontSize: 16, fontWeight: 300, color: "rgba(255,255,255,0.4)", lineHeight: 1.5 }}>
          The conversation that set everything up
        </div>
      </div>

      {/* VS divider */}
      <div style={{ position: "absolute", top: 370, left: 520, opacity: interpolate(p1, [0, 1], [0, 1]) }}>
        <span style={{ fontFamily: inter, fontSize: 28, fontWeight: 300, color: "rgba(255,255,255,0.25)", letterSpacing: "0.1em" }}>VS</span>
      </div>

      {/* Card 2: 2 Years Earlier */}
      <div style={{
        position: "absolute",
        top: 200,
        right: 60,
        width: 440,
        background: "#1A0808",
        borderRadius: 20,
        padding: "28px 30px 32px",
        border: `1.5px solid rgba(255,100,80,0.35)`,
        boxShadow: "0 8px 48px rgba(0,0,0,0.7)",
        opacity: interpolate(p2, [0, 1], [0, 1]),
        transform: `translateY(${card2Y}px)`,
      }}>
        <div style={{ fontFamily: inter, fontSize: 13, fontWeight: 700, color: COLOR.terracotta, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 12 }}>Without it</div>
        <div style={{ fontFamily: inter, fontSize: 96, fontWeight: 900, color: COLOR.white, lineHeight: 0.9, marginBottom: 8 }}>2</div>
        <div style={{ fontFamily: inter, fontSize: 26, fontWeight: 400, color: "rgba(255,255,255,0.6)" }}>years earlier</div>
        <div style={{ marginTop: 20, fontFamily: inter, fontSize: 16, fontWeight: 300, color: "rgba(255,255,255,0.4)", lineHeight: 1.5 }}>
          The conversation that should have happened
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── Moment Section ───────────────────────────────────────────────────────
// SCARED → COVERED: big emotional text above the speaker card
const MomentContent: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();

  // SCARED
  const scaredAge = frame - BEATS.scared.enter;
  const coveredAge = frame - BEATS.covered.enter;

  if (scaredAge < 0 || frame > BEATS.covered.exit) return null;

  const inCovered = coveredAge >= 0;
  const progress = spring({
    frame: inCovered ? coveredAge : scaredAge,
    fps,
    config: { damping: 18, stiffness: 170, mass: 0.85 },
  });
  const translateY = interpolate(progress, [0, 1], [40, 0]);
  const opacity = interpolate(progress, [0, 1], [0, 1]);
  const text = inCovered ? "COVERED." : "SCARED.";
  const textColor = inCovered ? "#4ADE80" : "#FF6B6B";

  return (
    <div style={{
      position: "absolute",
      top: 1150,
      left: 0,
      right: 0,
      textAlign: "center",
      opacity,
      transform: `translateY(${translateY}px)`,
      pointerEvents: "none",
    }}>
      <span style={{ fontFamily: inter, fontSize: 100, fontWeight: 900, color: textColor, letterSpacing: "0.04em" }}>
        {text}
      </span>
    </div>
  );
};

// ─── Clarity Section ──────────────────────────────────────────────────────
const ClarityContent: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();
  const age = frame - BEATS.clarity.enter;
  if (age < 0) return null;

  const progress = spring({ frame: age, fps, config: { damping: 22, stiffness: 110, mass: 1 } });
  const opacity = interpolate(progress, [0, 1], [0, 1]);
  const translateY = interpolate(progress, [0, 1], [20, 0]);

  return (
    <div style={{
      position: "absolute",
      top: 1160,
      left: 0,
      right: 0,
      textAlign: "center",
      opacity,
      transform: `translateY(${translateY}px)`,
      pointerEvents: "none",
    }}>
      <span style={{ fontFamily: inter, fontSize: 80, fontWeight: 300, color: COLOR.blue, letterSpacing: "0.14em", textTransform: "uppercase" }}>
        clarity.
      </span>
    </div>
  );
};

// ─── Main ContentZone ────────────────────────────────────────────────────
// Renders BEHIND the floating SpeakerCard
export const ContentZone: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= FOOTAGE_END) return null;

  return (
    <>
      <DiagnosisContent frame={frame} />
      <DecisionContent frame={frame} />
      <MomentContent frame={frame} />
      <ClarityContent frame={frame} />
    </>
  );
};
