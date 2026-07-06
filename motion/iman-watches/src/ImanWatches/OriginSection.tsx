import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, W, inter } from "../theme";
import { CLUSTERS, BEATS } from "../generated/timeline";
import { WatchIcon, PinIcon } from "./icons";

const CLUSTER = CLUSTERS.find((c) => c.id === "origin")!;
const PANEL_W = 820;

function useReveal(frame: number, at: number) {
  return interpolate(frame, [at, at + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });
}

// Positioned in the lower band of the Dominant-mode card (y~1250-1750) — this sits
// over the blurred letterbox atmosphere below the visible contain-fit video strip,
// never over the subject's face (see SpeakerCard.tsx contain-fit math).
export const OriginSection: React.FC = () => {
  const frame = useCurrentFrame();

  const titleReveal = useReveal(frame, CLUSTER.start);
  const ageReveal = useReveal(frame, BEATS.age8);
  const timexReveal = useReveal(frame, BEATS.timex);
  const priceReveal = useReveal(frame, BEATS.price15);
  const locationReveal = useReveal(frame, BEATS.location);

  const ageCount = Math.round(
    interpolate(frame, [BEATS.age8, BEATS.age8 + 20], [0, 8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );
  const priceCount = Math.round(
    interpolate(frame, [BEATS.price15, BEATS.price15 + 20], [0, 15], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const exitStart = CLUSTER.end - 24;
  const exitOpacity = interpolate(frame, [exitStart, CLUSTER.end], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rows = [
    { reveal: ageReveal, label: "AGE", value: `${ageCount}`, tone: COLOR.terracotta },
    { reveal: timexReveal, label: "BRAND", value: "TIMEX", tone: "#FFFFFF" },
    { reveal: priceReveal, label: "PRICE", value: `£${priceCount}`, tone: COLOR.terracotta },
    { reveal: locationReveal, label: "PURCHASED", value: "ARGOS, LONDON", tone: "#FFFFFF" },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: (W - PANEL_W) / 2,
        top: 1250,
        width: PANEL_W,
        opacity: exitOpacity,
        background: "rgba(13,17,23,0.86)",
        borderRadius: 16,
        padding: "22px 28px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.32)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          opacity: titleReveal,
          marginBottom: 14,
        }}
      >
        <WatchIcon size={22} color={COLOR.terracotta} />
        <span style={{ fontFamily: inter, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: COLOR.terracotta }}>
          FIRST WATCH
        </span>
      </div>

      {rows.map((row) => (
        <div
          key={row.label}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "rgba(255,255,255,0.06)",
            borderRadius: 10,
            padding: "14px 18px",
            marginBottom: 8,
            opacity: row.reveal,
            transform: `translateX(${(1 - row.reveal) * -32}px)`,
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: inter, fontSize: 15, fontWeight: 600, letterSpacing: 2, color: "rgba(255,255,255,0.55)" }}>
            {row.label === "PURCHASED" && <PinIcon size={16} color="rgba(255,255,255,0.55)" />}
            {row.label}
          </span>
          <span style={{ fontFamily: inter, fontSize: 26, fontWeight: 800, color: row.tone, fontVariantNumeric: "tabular-nums" }}>
            {row.value}
          </span>
        </div>
      ))}
    </div>
  );
};
