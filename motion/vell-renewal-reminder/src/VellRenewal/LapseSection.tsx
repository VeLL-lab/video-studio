import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, H, W, inter, tc } from "../theme";
import { CLUSTERS } from "../generated/timeline";

// Card position: top-CENTER portrait (x=290, y=104, w=500, h=580, bottom=684)
// All warning content flows below the card so the face never patches the headline.
// Impact statement centered between the red sweep line (y=895) and compliance (y=1824).

const CLUSTER = CLUSTERS.find((c) => c.id === "why")!;

const ITEMS = [
  { zh: "需重新核保",   en: "RE-UNDERWRITING REQUIRED" },
  { zh: "影響保障範圍", en: "COVERAGE MAY CHANGE"       },
  { zh: "保費或增加",   en: "PREMIUM MAY INCREASE"      },
];

// Consequences below card bottom (y=684), tighter spacing to leave room for impact statement
const Y_ITEMS = [960, 1060, 1160] as const;

const HEADER_AT = 0;
const LINE_AT   = 22;
const FIRST_AT  = 50;
const STEP      = 48;
// Impact at y=1270 ≈ midpoint between sweep (895) and compliance (1824) = 1360
const IMPACT_AT = FIRST_AT + 2 * STEP + 44; // ≈ local 190

export const LapseSection: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - CLUSTER.start;

  const headerIn = interpolate(local, [HEADER_AT, HEADER_AT + 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

  const linePct = interpolate(local, [LINE_AT, LINE_AT + 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

  const impactReveal = interpolate(local, [IMPACT_AT, IMPACT_AT + 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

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
      {/* WARNING badge — centered below card bottom (y=684) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 720,
          width: W,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 12,
          opacity: headerIn,
          transform: `translateY(${(1 - headerIn) * 18}px)`,
        }}
      >
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: COLOR.alert }} />
        <span style={{ fontFamily: inter, fontSize: 17, letterSpacing: 6, color: COLOR.alert, fontWeight: 700 }}>
          WARNING
        </span>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: COLOR.alert }} />
      </div>

      {/* "若保單斷保" — centered title below WARNING badge */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 762,
          width: W,
          textAlign: "center",
          opacity: headerIn,
          transform: `translateY(${(1 - headerIn) * 22}px)`,
          fontFamily: tc,
          fontSize: 80,
          fontWeight: 800,
          color: "#FFFFFF",
          lineHeight: 1.0,
          textShadow: "0 2px 28px rgba(232,93,74,0.22)",
        }}
      >
        若保單斷保
      </div>

      {/* Sweeping red line — full width below title */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 895,
          height: 3,
          width: `${linePct * (W - 120)}px`,
          background: COLOR.alert,
          borderRadius: 2,
        }}
      />

      {/* Consequence items — spread below sweep line, clear of impact statement */}
      {ITEMS.map((item, i) => {
        const reveal = interpolate(
          local,
          [FIRST_AT + i * STEP, FIRST_AT + i * STEP + 22],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE }
        );
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 60,
              top: Y_ITEMS[i],
              width: W - 120,
              opacity: reveal,
              transform: `translateX(${(1 - reveal) * -44}px)`,
              display: "flex",
              alignItems: "center",
              gap: 26,
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: COLOR.alert,
                flexShrink: 0,
              }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <span style={{ fontFamily: tc, fontSize: 60, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.05 }}>
                {item.zh}
              </span>
              <span style={{ fontFamily: inter, fontSize: 17, letterSpacing: 2, fontWeight: 600, color: "rgba(255,255,255,0.38)" }}>
                {item.en}
              </span>
            </div>
          </div>
        );
      })}

      {/* Impact statement — centered between sweep line (895) and compliance (1824) ≈ y=1270 */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 1270,
          width: W,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          opacity: impactReveal,
          transform: `translateY(${(1 - impactReveal) * 28}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, width: W - 120 }}>
          <div style={{ flex: 1, height: 1, background: `${COLOR.alert}44` }} />
          <div style={{ width: 8, height: 8, background: COLOR.alert, borderRadius: "50%" }} />
          <div style={{ flex: 1, height: 1, background: `${COLOR.alert}44` }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <span style={{
            fontFamily: tc,
            fontSize: 88,
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 0.95,
            textAlign: "center",
            textShadow: `0 4px 40px ${COLOR.alert}33`,
          }}>
            保障不應
          </span>
          <span style={{
            fontFamily: tc,
            fontSize: 88,
            fontWeight: 800,
            color: COLOR.terracotta,
            lineHeight: 0.95,
            textAlign: "center",
          }}>
            有缺口
          </span>
        </div>

        <span style={{
          fontFamily: inter,
          fontSize: 15,
          letterSpacing: 4,
          fontWeight: 700,
          color: "rgba(255,255,255,0.28)",
        }}>
          YOUR COVERAGE MUST NEVER LAPSE
        </span>
      </div>
    </div>
  );
};
