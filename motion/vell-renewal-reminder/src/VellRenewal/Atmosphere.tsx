import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLOR, H, W, inter, tc } from "../theme";

// Faint scattered insurance terms — background texture, not information (~14% opacity).
const TERMS: { t: string; x: number; y: number; s: number; cjk?: boolean }[] = [
  { t: "保單", x: 60, y: 240, s: 30, cjk: true },
  { t: "renewal", x: 760, y: 300, s: 22 },
  { t: "保障", x: 880, y: 560, s: 34, cjk: true },
  { t: "premium", x: 70, y: 640, s: 20 },
  { t: "續期", x: 820, y: 900, s: 28, cjk: true },
  { t: "coverage", x: 50, y: 1020, s: 20 },
  { t: "保費", x: 900, y: 1180, s: 30, cjk: true },
  { t: "policy", x: 80, y: 1320, s: 22 },
  { t: "核保", x: 780, y: 1460, s: 26, cjk: true },
  { t: "protect", x: 120, y: 1520, s: 18 },
];

export const Atmosphere: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {TERMS.map((term, i) => {
        const drift = Math.sin((frame + i * 40) * 0.012) * 8;
        return (
          <span
            key={i}
            style={{
              position: "absolute",
              left: term.x,
              top: term.y + drift,
              fontFamily: term.cjk ? tc : inter,
              fontSize: term.s,
              fontWeight: 600,
              letterSpacing: term.cjk ? 1 : 2,
              color: COLOR.ink,
              opacity: 0.06,
              whiteSpace: "nowrap",
            }}
          >
            {term.t}
          </span>
        );
      })}
      {/* keep within frame bounds */}
      <div style={{ position: "absolute", width: W, height: H }} />
    </AbsoluteFill>
  );
};
