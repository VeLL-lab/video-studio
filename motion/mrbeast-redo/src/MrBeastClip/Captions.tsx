import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import captionsData from "../../public/captions.json";
import { COLOR, inter } from "../theme";
import { FOOTAGE_END, INTRO_OUT } from "../generated/timeline";

interface Cap { text: string; startMs: number; endMs: number; }
const captions = captionsData as Cap[];

const SUPPRESS: Array<[number, number]> = [
  [0, INTRO_OUT + 8],
  [FOOTAGE_END, Infinity],
];

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (SUPPRESS.some(([a, b]) => frame >= a && frame < b)) return null;

  const ms = (frame / fps) * 1000;
  const active = captions.find((c) => ms >= c.startMs && ms < c.endMs);
  if (!active) return null;

  const dur = active.endMs - active.startMs;
  const opacity = dur < 200
    ? 1
    : interpolate(ms, [active.startMs, active.startMs + 80, active.endMs - 60, active.endMs], [0, 1, 1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  const progress = dur < 200
    ? 1
    : interpolate(ms, [active.startMs, active.endMs], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  const chars = active.text.split("");
  const highlightedCount = progress * chars.length;

  return (
    <div style={{ position: "absolute", bottom: 90, left: 40, right: 40, textAlign: "center", pointerEvents: "none", opacity }}>
      <div style={{ display: "inline-block", background: "rgba(30,32,38,0.88)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: "10px 28px" }}>
        <span style={{ fontFamily: inter, fontSize: 48, fontWeight: 700, lineHeight: 1.4 }}>
          {chars.map((char, i) => (
            <span key={i} style={{ color: i < highlightedCount ? COLOR.terracotta : "#FFFFFF" }}>
              {char}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
};
