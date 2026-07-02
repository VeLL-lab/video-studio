import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, inter } from "../theme";
import { BEATS } from "../generated/timeline";

// "20 MINUTES vs 2 YEARS" comparison card — navy-numbered-cards technique
// Appears at BEATS.minutes.enter, slides up from bottom
const ComparisonCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const age = frame - BEATS.minutes.enter;
  if (age < 0 || frame >= BEATS.yearsEarlier.exit) return null;

  const progress = spring({
    frame: age,
    fps,
    config: { damping: 20, stiffness: 140, mass: 1 },
  });

  const card2Delay = 10;
  const progress2 = spring({
    frame: Math.max(0, age - card2Delay),
    fps,
    config: { damping: 20, stiffness: 140, mass: 1 },
  });

  const translateY1 = interpolate(progress, [0, 1], [80, 0]);
  const opacity1 = interpolate(progress, [0, 1], [0, 1]);
  const translateY2 = interpolate(progress2, [0, 1], [80, 0]);
  const opacity2 = interpolate(progress2, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 180,
        left: 30,
        right: 30,
        display: "flex",
        gap: 18,
      }}
    >
      {/* Card 1: 20 Minutes */}
      <div
        style={{
          flex: 1,
          background: "#0A0A2E",
          borderRadius: 16,
          padding: "20px 22px",
          border: "1px solid rgba(77,158,255,0.3)",
          transform: `translateY(${translateY1}px)`,
          opacity: opacity1,
          boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
        }}
      >
        <div style={{ fontFamily: inter, fontSize: 13, fontWeight: 600, color: COLOR.blue, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>
          The Call
        </div>
        <div style={{ fontFamily: inter, fontSize: 64, fontWeight: 900, color: COLOR.white, lineHeight: 1, marginBottom: 4 }}>
          20
        </div>
        <div style={{ fontFamily: inter, fontSize: 22, fontWeight: 400, color: "rgba(255,255,255,0.65)" }}>
          minutes
        </div>
      </div>

      {/* Divider */}
      <div style={{ display: "flex", alignItems: "center", opacity: opacity1 }}>
        <div style={{ fontFamily: inter, fontSize: 24, fontWeight: 300, color: "rgba(255,255,255,0.3)" }}>vs</div>
      </div>

      {/* Card 2: 2 Years */}
      <div
        style={{
          flex: 1,
          background: "#0A0A2E",
          borderRadius: 16,
          padding: "20px 22px",
          border: "1px solid rgba(255,120,80,0.3)",
          transform: `translateY(${translateY2}px)`,
          opacity: opacity2,
          boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
        }}
      >
        <div style={{ fontFamily: inter, fontSize: 13, fontWeight: 600, color: COLOR.terracotta, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>
          Without it
        </div>
        <div style={{ fontFamily: inter, fontSize: 64, fontWeight: 900, color: COLOR.white, lineHeight: 1, marginBottom: 4 }}>
          2
        </div>
        <div style={{ fontFamily: inter, fontSize: 22, fontWeight: 400, color: "rgba(255,255,255,0.65)" }}>
          years earlier
        </div>
      </div>
    </div>
  );
};

// "STAGE THREE" — chromatic aberration style impact text
// AE will later replace this with the actual AE overlay; this is the Remotion fallback
const StageDiagnosis: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const age = frame - BEATS.stageThree.enter;
  if (age < 0 || frame >= BEATS.stageThree.exit) return null;

  const progress = spring({
    frame: age,
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.8 },
  });

  const scale = interpolate(progress, [0, 1], [0.85, 1]);
  const opacity = interpolate(progress, [0, 1], [0, 1]);

  // Chromatic offset settles to zero — simulates the AE glitch
  const glitchAge = Math.min(age, 18);
  const offset = interpolate(glitchAge, [0, 8, 18], [14, 6, 0]);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 260,
        left: 0,
        right: 0,
        textAlign: "center",
        opacity,
        transform: `scale(${scale})`,
        pointerEvents: "none",
      }}
    >
      {/* Cyan layer */}
      <div style={{ position: "absolute", left: 0, right: 0, transform: `translateX(-${offset}px)` }}>
        <span style={{ fontFamily: inter, fontSize: 96, fontWeight: 900, color: "#00FFFF", letterSpacing: "0.06em", mixBlendMode: "screen", opacity: 0.7 }}>
          STAGE THREE
        </span>
      </div>
      {/* Magenta layer */}
      <div style={{ position: "absolute", left: 0, right: 0, transform: `translateX(${offset}px)` }}>
        <span style={{ fontFamily: inter, fontSize: 96, fontWeight: 900, color: "#FF00CC", letterSpacing: "0.06em", mixBlendMode: "screen", opacity: 0.7 }}>
          STAGE THREE
        </span>
      </div>
      {/* White base */}
      <span style={{ fontFamily: inter, fontSize: 96, fontWeight: 900, color: COLOR.white, letterSpacing: "0.06em", position: "relative" }}>
        STAGE THREE
      </span>
    </div>
  );
};

// "COVERED" — warm green confirmation text
const CoveredText: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const age = frame - BEATS.covered.enter;
  if (age < 0 || frame >= BEATS.covered.exit) return null;

  const progress = spring({ frame: age, fps, config: { damping: 18, stiffness: 160, mass: 1 } });
  const translateY = interpolate(progress, [0, 1], [30, 0]);
  const opacity = interpolate(progress, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 220,
        left: 0,
        right: 0,
        textAlign: "center",
        transform: `translateY(${translateY}px)`,
        opacity,
        pointerEvents: "none",
      }}
    >
      <span style={{ fontFamily: inter, fontSize: 80, fontWeight: 900, color: "#4ADE80", letterSpacing: "0.05em" }}>
        COVERED.
      </span>
    </div>
  );
};

// "CLARITY." — closing word, centered, blue
const ClarityText: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const age = frame - BEATS.clarity.enter;
  if (age < 0) return null;

  const progress = spring({ frame: age, fps, config: { damping: 22, stiffness: 120, mass: 1 } });
  const opacity = interpolate(progress, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 220,
        left: 0,
        right: 0,
        textAlign: "center",
        opacity,
        pointerEvents: "none",
      }}
    >
      <span style={{ fontFamily: inter, fontSize: 72, fontWeight: 300, color: COLOR.blue, letterSpacing: "0.12em", textTransform: "uppercase" }}>
        clarity.
      </span>
    </div>
  );
};

export const ImpactCard: React.FC = () => {
  return (
    <>
      <StageDiagnosis />
      <ComparisonCard />
      <CoveredText />
      <ClarityText />
    </>
  );
};
