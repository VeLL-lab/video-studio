import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLOR, tc, inter } from "../theme";
import { OUTRO_FROM } from "../generated/timeline";
import { FACTS } from "../generated/facts";

const useAge = () => useCurrentFrame() - OUTRO_FROM;

const staggered = (age: number, fps: number, delay: number) =>
  spring({ frame: Math.max(0, age - delay), fps, config: { damping: 16, stiffness: 200 } });

export const OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const age = useAge();

  if (frame < OUTRO_FROM) return null;

  const wipe = interpolate(age, [0, 20], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const name = staggered(age, fps, 14);
  const role = staggered(age, fps, 24);
  const question = staggered(age, fps, 36);
  const sub = staggered(age, fps, 46);
  const pill = staggered(age, fps, 56);

  const roleLine = [FACTS.titleZh || FACTS.titleEn, FACTS.company].filter(Boolean).join(" · ");
  const displayName = FACTS.nameZh || FACTS.nameEn;
  const firstName = FACTS.nameEn.split(" ")[0];

  return (
    <AbsoluteFill style={{ background: COLOR.cream }}>
      {/* Wipe transition */}
      {age < 20 && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: `${wipe}%`,
            width: 3,
            height: "100%",
            background: COLOR.terracotta,
          }}
        />
      )}

      <div style={{ position: "absolute", top: 240, left: 0, right: 0, textAlign: "center" }}>
        <span
          style={{
            fontFamily: inter,
            fontWeight: 700,
            fontSize: 16,
            letterSpacing: 7,
            color: COLOR.terracotta,
            textTransform: "uppercase",
          }}
        >
          DAJA AI
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          top: 280,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: name,
          transform: `translateY(${(1 - name) * 20}px)`,
        }}
      >
        <span style={{ fontFamily: tc, fontWeight: 800, fontSize: 100, color: COLOR.ink }}>
          {displayName}
        </span>
      </div>

      <div style={{ position: "absolute", top: 520, left: "50%", transform: "translateX(-50%)" }}>
        <div
          style={{
            width: interpolate(role, [0, 1], [0, 220]),
            height: 3,
            background: `linear-gradient(90deg, ${COLOR.terracotta}, ${COLOR.orange})`,
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          top: 550,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: role,
        }}
      >
        <span
          style={{
            fontFamily: inter,
            fontWeight: 600,
            fontSize: 20,
            color: COLOR.inkSoft,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          {roleLine}
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          top: 680,
          left: 120,
          right: 120,
          height: 1,
          background: COLOR.line,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 730,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: question,
        }}
      >
        <div style={{ fontFamily: tc, fontWeight: 700, fontSize: 56, color: COLOR.ink, lineHeight: 1.3 }}>
          Want a personalized
          <br />
          <span style={{ color: COLOR.terracotta }}>tax-saving plan?</span>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 1060,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: sub,
        }}
      >
        <span style={{ fontFamily: inter, fontSize: 24, color: COLOR.inkSoft }}>
          Message {firstName} for a free consultation
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          top: 1200,
          left: 80,
          right: 80,
          opacity: pill,
          transform: `translateY(${(1 - pill) * 20}px)`,
        }}
      >
        <div
          style={{
            background: COLOR.terracotta,
            borderRadius: 16,
            padding: "32px 0",
            textAlign: "center",
          }}
        >
          <span style={{ fontFamily: tc, fontWeight: 700, fontSize: 40, color: "#FFFFFF" }}>
            Message {displayName}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
