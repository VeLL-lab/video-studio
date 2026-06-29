import { useCurrentFrame, useVideoConfig } from "remotion";
import { createTikTokStyleCaptions, Caption } from "@remotion/captions";
import captionsData from "../generated/captions.json";
import { COLOR, W, inter } from "../theme";
import { INTRO_OUT } from "../generated/timeline";

const captions = captionsData as Caption[];
const { pages } = createTikTokStyleCaptions({
  captions,
  combineTokensWithinMilliseconds: 1100,
});

// Captions sit above the compliance bar (y=1720) with a dark pill — readable on any background.
const CAP_Y = 1720;
const CAP_W = 960;

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < INTRO_OUT) return null;

  const ms = (frame / fps) * 1000;
  const page = pages.find((p) => ms >= p.startMs && ms < p.startMs + p.durationMs);
  if (!page) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: (W - CAP_W) / 2,
        top: CAP_Y,
        width: CAP_W,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: "rgba(13,17,23,0.72)",
          borderRadius: 14,
          padding: "14px 28px",
          maxWidth: CAP_W,
          textAlign: "center",
          lineHeight: 1.3,
        }}
      >
        {page.tokens.map((tok, i) => {
          const on = ms >= tok.fromMs && ms < tok.toMs;
          return (
            <span
              key={i}
              style={{
                fontFamily: inter,
                fontSize: 42,
                fontWeight: 700,
                color: on ? COLOR.orange : "#FFFFFF",
              }}
            >
              {tok.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
