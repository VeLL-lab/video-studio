import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { COLOR, inter, tc } from "../theme";
import { INTRO_TITLE } from "../generated/timeline";

export const IntroTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < INTRO_TITLE.start || frame > INTRO_TITLE.end + 20) return null;

  const age = frame - INTRO_TITLE.start;
  const scale = spring({ frame: age, fps, config: { damping: 14, stiffness: 220 } });
  const opacity = interpolate(
    frame,
    [INTRO_TITLE.end, INTRO_TITLE.end + 20],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: 260,
        opacity,
      }}
    >
      <div
        style={{
          transform: `scale(${0.8 + scale * 0.2})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            fontFamily: tc,
            fontWeight: 800,
            fontSize: 96,
            color: COLOR.ink,
            letterSpacing: 2,
            textShadow: "0 4px 24px rgba(0,0,0,0.25)",
          }}
        >
          QDAP
        </div>
        <div
          style={{
            fontFamily: inter,
            fontWeight: 600,
            fontSize: 26,
            color: COLOR.terracotta,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          Tax-Smart Retirement Saving
        </div>
      </div>
    </AbsoluteFill>
  );
};
