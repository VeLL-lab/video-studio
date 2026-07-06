import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, W, inter } from "../theme";
import { CLUSTERS, BEATS } from "../generated/timeline";
import { WatchIcon } from "./icons";

const CLUSTER = CLUSTERS.find((c) => c.id === "collection")!;

// Workflow-mode section: the SpeakerCard has shrunk to the bottom-right corner pip
// (x=740-1040, y=1200-1731), freeing the rest of the canvas for this milestone
// timeline. Stays on the brand's cream background (not a dark full-bleed panel) for
// visual continuity with the rest of the build.
export const CollectionSection: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - CLUSTER.start;

  const titleReveal = interpolate(local, [4, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });
  const age8Reveal = interpolate(local, [10, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });

  const age18Local = BEATS.age18 - CLUSTER.start;
  const age18Reveal = interpolate(local, [age18Local, age18Local + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });
  const lineWidth = interpolate(local, [age18Local, age18Local + 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });

  const rolexLocal = BEATS.rolex - CLUSTER.start;
  const rolexReveal = interpolate(local, [rolexLocal, rolexLocal + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });

  const countLocal = BEATS.count50 - CLUSTER.start;
  const countReveal = interpolate(local, [countLocal, countLocal + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });
  const count = Math.round(
    interpolate(local, [countLocal, countLocal + 40], [0, 50], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const exitOpacity = interpolate(local, [CLUSTER.end - CLUSTER.start - 20, CLUSTER.end - CLUSTER.start], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const LINE_X0 = 160;
  const LINE_X1 = 880;
  const TICK8_X = LINE_X0 + 60;
  const TICK18_X = LINE_X0 + (LINE_X1 - LINE_X0) * 0.62;

  // Connector fills the gap between the "18" tick landing and the count-up reveal
  // (local ~43 -> ~164, ~4s) — without this the graphic goes dead while the speaker
  // says "so... at this point I've probably owned", violating the no-dead-gap rule.
  // Continuously animating (not a static line) so it reads as an active visual event.
  const connectorStart = age18Local + 24;
  const connectorDraw = interpolate(local, [connectorStart, countLocal], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const connectorTop = 700;
  const connectorBottom = 880;
  const connectorOpacity = interpolate(local, [connectorStart, connectorStart + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const chevronBounce = Math.sin((local / 16) * Math.PI * 2) * 6;

  return (
    <div style={{ position: "absolute", inset: 0, opacity: exitOpacity }}>
      {/* Kicker */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 220,
          width: W,
          textAlign: "center",
          opacity: titleReveal,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
        }}
      >
        <WatchIcon size={20} color={COLOR.terracotta} />
        <span style={{ fontFamily: inter, fontSize: 16, fontWeight: 700, letterSpacing: 4, color: COLOR.terracotta, textTransform: "uppercase" }}>
          The Collection Grows
        </span>
      </div>

      {/* Timeline base line */}
      <div style={{ position: "absolute", left: LINE_X0, top: 640, width: LINE_X1 - LINE_X0, height: 2, background: COLOR.line }} />
      {/* Progress line: age8 -> age18, draws in when 18 is revealed */}
      <div
        style={{
          position: "absolute",
          left: TICK8_X,
          top: 639,
          width: (TICK18_X - TICK8_X) * lineWidth,
          height: 4,
          background: COLOR.terracotta,
          borderRadius: 2,
        }}
      />

      {/* Tick: age 8 — number/dot/sublabel each get an explicit, buffer-verified
          y-range (not stacked in one flowing div) after the number's line-height
          collided with the dot in QA: "TI[dot]EX" instead of "TIMEX" below it. */}
      <div style={{ position: "absolute", left: TICK8_X - 40, top: 584, width: 80, textAlign: "center", opacity: age8Reveal }}>
        <span style={{ fontFamily: inter, fontSize: 34, fontWeight: 800, color: COLOR.ink }}>8</span>
      </div>
      <div style={{ position: "absolute", left: TICK8_X - 8, top: 632, width: 16, height: 16, borderRadius: 8, background: COLOR.terracotta, border: "3px solid " + COLOR.cream, opacity: age8Reveal }} />
      <div style={{ position: "absolute", left: TICK8_X - 40, top: 656, width: 80, textAlign: "center", opacity: age8Reveal }}>
        <span style={{ fontFamily: inter, fontSize: 12, fontWeight: 600, color: COLOR.inkSoft, letterSpacing: 1 }}>TIMEX</span>
      </div>

      {/* Tick: age 18 — same explicit-offset structure as tick 8 */}
      <div style={{ position: "absolute", left: TICK18_X - 50, top: 584, width: 100, textAlign: "center", opacity: age18Reveal, transform: `translateY(${(1 - age18Reveal) * 14}px)` }}>
        <span style={{ fontFamily: inter, fontSize: 34, fontWeight: 800, color: COLOR.ink }}>18</span>
      </div>
      <div style={{ position: "absolute", left: TICK18_X - 9, top: 631, width: 18, height: 18, borderRadius: 9, background: COLOR.terracotta, border: "3px solid " + COLOR.cream, opacity: age18Reveal, transform: `scale(${0.6 + age18Reveal * 0.4})` }} />
      <div style={{ position: "absolute", left: TICK18_X - 50, top: 656, width: 100, textAlign: "center", opacity: rolexReveal }}>
        <span style={{ fontFamily: inter, fontSize: 12, fontWeight: 600, color: COLOR.inkSoft, letterSpacing: 1 }}>FIRST ROLEX</span>
      </div>

      {/* Connector: fills the local~43->164 gap with a continuously-animating flow
          from the "18" tick down to the count-up, instead of a static hold. */}
      <div
        style={{
          position: "absolute",
          left: W / 2 - 1,
          top: connectorTop,
          width: 2,
          height: (connectorBottom - connectorTop) * connectorDraw,
          background: `linear-gradient(180deg, ${COLOR.terracotta}, rgba(196,113,74,0.15))`,
          opacity: connectorOpacity,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: W / 2 - 10,
          top: connectorBottom - 10 + chevronBounce * connectorDraw,
          width: 0,
          height: 0,
          borderLeft: "10px solid transparent",
          borderRight: "10px solid transparent",
          borderTop: `12px solid ${COLOR.terracotta}`,
          opacity: connectorOpacity * connectorDraw,
        }}
      />

      {/* Today / count-up */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 920,
          width: W,
          textAlign: "center",
          opacity: countReveal,
          transform: `translateY(${(1 - countReveal) * 20}px)`,
        }}
      >
        <span
          style={{
            fontFamily: inter,
            fontSize: 140,
            fontWeight: 800,
            color: COLOR.ink,
            lineHeight: 1,
            letterSpacing: -3,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {count}+
        </span>
        <div style={{ marginTop: 8 }}>
          <span style={{ fontFamily: inter, fontSize: 20, fontWeight: 600, color: COLOR.inkSoft, letterSpacing: 3, textTransform: "uppercase" }}>
            Watches Owned Today
          </span>
        </div>
      </div>
    </div>
  );
};
