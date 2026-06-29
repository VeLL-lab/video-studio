import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, H, W, inter, tc } from "../theme";
import { CLUSTERS } from "../generated/timeline";
import { ShieldGraphic } from "./ShieldGraphic";

// Card position: bottom-right pip (x=700, y=1380, w=350, h=420, bottom=1800)
// Content fills the upper zone (y=88–1370) via absolute positioning.
// Each figure appears ONLY when spoken (transcript beats from timeline.ts comments):
//   HK$1.5M spoken at f418 → local 13. Reveal at local 18.
//   HK$8,400 spoken at f498 → local 93. Reveal at local 90.

const CLUSTER = CLUSTERS.find((c) => c.id === "coverage")!;

export const CoverageSection: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - CLUSTER.start;

  const labelReveal = interpolate(local, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });
  // HK$1.5M — reveal right on the spoken beat (f418 → local 13)
  const amountReveal = interpolate(local, [18, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });
  // HK$8,400 — only reveal when spoken (f498 → local 93)
  const premiumReveal = interpolate(local, [90, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

  // Counting animations — numbers roll up to final values as they enter
  const amountCount = interpolate(local, [18, 58], [0, 1.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const premiumCount = local >= 88
    ? interpolate(local, [90, 135], [0, 8400], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;
  const premiumFmt = new Intl.NumberFormat("en-US").format(Math.round(premiumCount / 100) * 100);

  const exitStart = CLUSTER.end - CLUSTER.start - 16;
  const exitOpacity = interpolate(local, [exitStart, exitStart + 16], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: W,
        height: H,
        background: COLOR.dark,
        opacity: exitOpacity,
      }}
    >
      {/* Section label — vertically centered in available zone (y=88–1370) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 360,
          width: W,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          opacity: labelReveal,
          transform: `translateY(${(1 - labelReveal) * 18}px)`,
        }}
      >
        <span style={{ fontFamily: inter, fontSize: 14, letterSpacing: 7, fontWeight: 700, color: COLOR.terracotta }}>
          YOUR COVERAGE
        </span>
        <span style={{ fontFamily: tc, fontSize: 50, fontWeight: 800, color: "#FFFFFF", lineHeight: 1 }}>
          你的保障
        </span>
      </div>

      {/* Shield graphic */}
      <div
        style={{
          position: "absolute",
          left: (W - 220) / 2,
          top: 500,
          opacity: labelReveal,
        }}
      >
        <ShieldGraphic localFrame={local} />
      </div>

      {/* Sum insured — appears on spoken beat */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 800,
          width: W,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          opacity: amountReveal,
          transform: `translateY(${(1 - amountReveal) * 18}px)`,
        }}
      >
        <span
          style={{
            fontFamily: inter,
            fontSize: 116,
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1,
            letterSpacing: -2,
            textShadow: "0 4px 40px rgba(196,113,74,0.20)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          HK${amountCount.toFixed(1)}M
        </span>
        <span style={{ fontFamily: tc, fontSize: 24, fontWeight: 500, color: "rgba(242,235,224,0.50)", letterSpacing: 1 }}>
          保額 / Sum Insured
        </span>
      </div>

      {/* Annual premium — only mount + show when spoken (local ≥ 88) */}
      {local >= 88 && (
        <>
          <div
            style={{
              position: "absolute",
              left: W / 2 - 100,
              top: 968,
              width: 200,
              height: 1,
              background: "rgba(255,255,255,0.12)",
              opacity: premiumReveal,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 1010,
              width: W,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
              opacity: premiumReveal,
              transform: `translateY(${(1 - premiumReveal) * 16}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <span style={{ fontFamily: inter, fontSize: 64, fontWeight: 800, color: COLOR.terracotta, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
                HK${premiumFmt}
              </span>
              <span style={{ fontFamily: tc, fontSize: 28, fontWeight: 500, color: "rgba(242,235,224,0.45)" }}>
                / 年
              </span>
            </div>
            <span style={{ fontFamily: tc, fontSize: 22, color: "rgba(242,235,224,0.40)" }}>
              年繳保費
            </span>
          </div>
        </>
      )}
    </div>
  );
};
