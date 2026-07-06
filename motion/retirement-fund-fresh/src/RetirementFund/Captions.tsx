import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, inter } from "../theme";
import { OUTRO_FROM } from "../generated/timeline";
import captionsData from "../generated/captions.json";

type Caption = {
  text: string;
  startMs: number;
  endMs: number;
};

const captions = captionsData as Caption[];

// Was gated on INTRO_TITLE.end (90), which happened to suppress the first
// three caption phrases entirely — an artifact of the old QDAP title timing,
// not an intentional design choice. A small fixed lead-in is all that's
// needed (matches vell-renewal-fresh's SUPPRESS_INTRO_UNTIL convention).
const SUPPRESS_INTRO_UNTIL = 15;

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (frame / fps) * 1000;

  if (frame < SUPPRESS_INTRO_UNTIL || frame >= OUTRO_FROM) return null;

  const active = captions.find((c) => ms >= c.startMs && ms < c.endMs);
  if (!active) return null;

  const dur = active.endMs - active.startMs;
  const chars = active.text.split("");
  const progress =
    dur < 200
      ? 1
      : Math.max(0, Math.min(1, (ms - active.startMs) / dur));
  const highlightedCount = Math.floor(progress * chars.length);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          bottom: 90,
          left: 40,
          right: 40,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            background: "rgba(42,38,32,0.82)",
            borderRadius: 12,
            padding: "10px 28px",
            maxWidth: 900,
          }}
        >
          <span
            style={{
              fontFamily: inter,
              fontWeight: 700,
              fontSize: 40,
              textAlign: "center",
              lineHeight: 1.25,
            }}
          >
            {chars.map((ch, i) => (
              <span
                key={i}
                style={{ color: i < highlightedCount ? COLOR.terracotta : "#FFFFFF" }}
              >
                {ch}
              </span>
            ))}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
