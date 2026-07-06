import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, H, W, inter } from "../theme";
import { OUTRO_FROM } from "../generated/timeline";

// Topical CTA only — no name/role/contact/QR. This is found footage, not a DAJA AI
// client (see production-brief.md), so the usual personal contact-card outro is
// replaced with a subject-matter CTA per the user's explicit decision (2026-07-06).
// Cream background, no frozen video — DAJA AI identity stays on the persistent BrandBar.
export const OutroSection: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < OUTRO_FROM) return null;
  const local = frame - OUTRO_FROM;

  const reveal = interpolate(local, [8, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });
  const r1 = interpolate(local, [8, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });
  const r2 = interpolate(local, [20, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });
  const r3 = interpolate(local, [32, 52], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });
  const lineW = interpolate(local, [8, 28], [0, 220], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });

  const kickerReveal = interpolate(local, [4, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 88,
        width: W,
        height: H - 88 - 72,
        background: COLOR.cream,
        opacity: reveal,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 260,
          width: W,
          textAlign: "center",
          opacity: kickerReveal,
        }}
      >
        <span style={{ fontFamily: inter, fontSize: 15, fontWeight: 700, letterSpacing: 6, color: COLOR.terracotta, textTransform: "uppercase" }}>
          One More Thing
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 420,
          width: W,
          opacity: r1,
          transform: `translateY(${(1 - r1) * 20}px)`,
          textAlign: "center",
          fontFamily: inter,
          fontSize: 68,
          fontWeight: 800,
          color: COLOR.ink,
          lineHeight: 1.15,
          padding: "0 90px",
        }}
      >
        WHAT'S YOUR<br />
        <span style={{ color: COLOR.terracotta }}>DREAM WATCH?</span>
      </div>

      <div style={{ position: "absolute", left: (W - 220) / 2, top: 760, width: lineW, height: 3, borderRadius: 2, background: `linear-gradient(90deg, ${COLOR.terracotta}, ${COLOR.orange})` }} />

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 812,
          width: W,
          textAlign: "center",
          opacity: r2,
          transform: `translateY(${(1 - r2) * 16}px)`,
          fontFamily: inter,
          fontSize: 26,
          fontWeight: 500,
          color: COLOR.inkSoft,
        }}
      >
        Tell us in the comments
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 930,
          width: W,
          display: "flex",
          justifyContent: "center",
          opacity: r3,
          transform: `translateY(${(1 - r3) * 14}px)`,
        }}
      >
        <div
          style={{
            background: COLOR.terracotta,
            color: "#FFFFFF",
            fontFamily: inter,
            fontSize: 30,
            fontWeight: 800,
            letterSpacing: 2,
            padding: "22px 56px",
            borderRadius: 40,
          }}
        >
          COMMENT BELOW
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 1260,
          width: W,
          textAlign: "center",
          opacity: r3,
        }}
      >
        <span style={{ fontFamily: inter, fontSize: 14, fontWeight: 600, color: "rgba(122,112,96,0.55)", letterSpacing: 3, textTransform: "uppercase" }}>
          Style Study · Not Sponsored
        </span>
      </div>
    </div>
  );
};
