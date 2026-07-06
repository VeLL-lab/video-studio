import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLOR, inter, tc } from "../theme";
import { INTRO_TITLE } from "../generated/timeline";

const LETTERS = "QDAP".split("");

// Typing reveal (char-by-char, 5-frame delay per char, blink cursor) —
// lands exactly as he says "It's called QDAP", instead of a spring-scale
// pop that used to show before the word was ever spoken.
export const IntroTitle: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame < INTRO_TITLE.start || frame > INTRO_TITLE.end + 20) return null;

  const age = frame - INTRO_TITLE.start;
  const revealedCount = Math.min(LETTERS.length, Math.floor(age / 5) + 1);
  const typingDone = age >= LETTERS.length * 5;
  const cursorOn = !typingDone && Math.floor(age / 8) % 2 === 0;

  const opacity = interpolate(frame, [INTRO_TITLE.end, INTRO_TITLE.end + 20], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tagOpacity = typingDone
    ? interpolate(age, [LETTERS.length * 5, LETTERS.length * 5 + 12], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 260, opacity }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <div
          style={{
            fontFamily: tc,
            fontWeight: 800,
            fontSize: 96,
            color: COLOR.ink,
            letterSpacing: 2,
            textShadow: "0 4px 24px rgba(0,0,0,0.25)",
            display: "flex",
          }}
        >
          {LETTERS.map((ch, i) => (
            <span key={i} style={{ opacity: i < revealedCount ? 1 : 0 }}>
              {ch}
            </span>
          ))}
          <span style={{ opacity: cursorOn ? 1 : 0, color: COLOR.terracotta }}>▌</span>
        </div>
        <div
          style={{
            fontFamily: inter,
            fontWeight: 600,
            fontSize: 26,
            color: COLOR.terracotta,
            letterSpacing: 3,
            textTransform: "uppercase",
            opacity: tagOpacity,
          }}
        >
          Tax-Smart Retirement Saving
        </div>
      </div>
    </AbsoluteFill>
  );
};
