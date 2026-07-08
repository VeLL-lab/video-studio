import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, W, inter } from "../theme";
import { CLUSTERS, BEATS, Cluster } from "../generated/timeline";
import { CoinIcon, BookIcon, BillIcon } from "./icons";

type ChipIcon = React.FC<{ size?: number; color?: string }>;
type Chip = { cluster: Cluster; icon: ChipIcon; label: string };

const CHIPS: Chip[] = [
  { cluster: CLUSTERS.find((c) => c.id === "silverBadge")!, icon: CoinIcon, label: "SILVER" },
  { cluster: CLUSTERS.find((c) => c.id === "historyChip")!, icon: BookIcon, label: "HISTORY" },
  { cluster: CLUSTERS.find((c) => c.id === "fakeMoneyChip")!, icon: BillIcon, label: "FAKE MONEY?" },
  { cluster: CLUSTERS.find((c) => c.id === "toiletPaperChip")!, icon: BillIcon, label: "GOOD AS TOILET PAPER?" },
];

const PRICE_CLUSTER = CLUSTERS.find((c) => c.id === "price")!;

// Module-level component (not an inline IIFE) — qa-director.md flags
// {cond && (() => {...})()} as a confirmed multi-tab concurrent-renderer crash.
const ConceptChip: React.FC<{ chip: Chip }> = ({ chip }) => {
  const frame = useCurrentFrame();
  const local = frame - chip.cluster.start;
  const dur = chip.cluster.end - chip.cluster.start;
  const reveal = interpolate(local, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });
  const exit = interpolate(local, [dur - 14, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const Icon = chip.icon;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 1300,
        width: W,
        display: "flex",
        justifyContent: "center",
        opacity: reveal * exit,
        transform: `translateY(${(1 - reveal) * 16}px) scale(${0.9 + reveal * 0.1})`,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          background: COLOR.card,
          borderRadius: 20,
          padding: "22px 32px",
          boxShadow: "0 8px 32px rgba(60,45,30,0.16)",
        }}
      >
        <Icon size={46} color={COLOR.terracotta} />
        <span style={{ fontFamily: inter, fontSize: 24, fontWeight: 700, color: COLOR.ink }}>{chip.label}</span>
      </div>
    </div>
  );
};

// Concept chips build one at a time in the bottom letterbox band of the contain-fit
// Dominant card (y~1218-1800 is blurred fill, not the actual face — see SpeakerCard.tsx),
// then the $35 InfoCard (the section's one real data point, per the Data Display
// Analysis) holds through the rest of INTRO with two subtle pulses to keep pacing alive.
export const IntroSection: React.FC = () => {
  const frame = useCurrentFrame();

  const activeChip = CHIPS.find((c) => frame >= c.cluster.start && frame < c.cluster.end);

  const priceActive = frame >= PRICE_CLUSTER.start && frame < PRICE_CLUSTER.end;
  const priceReveal = interpolate(frame, [BEATS.price, BEATS.price + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });
  const priceExit = interpolate(frame, [PRICE_CLUSTER.end - 20, PRICE_CLUSTER.end], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const priceCount = Math.round(
    interpolate(frame, [BEATS.price, BEATS.price + 24], [0, 35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );
  const pulse1 = interpolate(frame, [BEATS.pricePulse1, BEATS.pricePulse1 + 10, BEATS.pricePulse1 + 20], [1, 1.06, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse2 = interpolate(frame, [BEATS.pricePulse2, BEATS.pricePulse2 + 10, BEATS.pricePulse2 + 20], [1, 1.06, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const priceScale = priceActive ? pulse1 * pulse2 : 1;

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {activeChip && <ConceptChip chip={activeChip} />}

      {priceActive && (
        <div
          style={{
            position: "absolute",
            left: (W - 700) / 2,
            top: 1350,
            width: 700,
            opacity: priceReveal * priceExit,
            transform: `translateY(${(1 - priceReveal) * 20}px) scale(${priceScale})`,
            background: "rgba(13,17,23,0.86)",
            borderRadius: 20,
            padding: "30px 36px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.32)",
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: inter, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: COLOR.terracotta, marginBottom: 10 }}>
            1 OZ SILVER TODAY
          </div>
          <div style={{ fontFamily: inter, fontSize: 76, fontWeight: 800, color: "#FFFFFF", fontVariantNumeric: "tabular-nums" }}>
            ${priceCount} US
          </div>
          <div style={{ fontFamily: inter, fontSize: 18, fontWeight: 600, color: "rgba(255,255,255,0.55)", marginTop: 6 }}>
            EVERYBODY CAN AFFORD THIS
          </div>
        </div>
      )}
    </div>
  );
};
