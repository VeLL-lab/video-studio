import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, H, W, inter, tc } from "../theme";
import { OUTRO_FROM } from "../generated/timeline";
import { COMPLIANCE as C } from "../generated/compliance";

// 5-second sign-off: card has faded out, recap reminder + agent sign-off.
export const OutroSection: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < OUTRO_FROM) return null;

  const local = frame - OUTRO_FROM;

  const reveal = interpolate(local, [10, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

  const r1 = interpolate(local, [10, 35], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });
  const r2 = interpolate(local, [25, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });
  const r3 = interpolate(local, [40, 65], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });
  const r4 = interpolate(local, [55, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });
  const r5 = interpolate(local, [70, 95], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });

  // Count 0 → 30 as the days-left pill enters
  const daysCount = Math.round(
    interpolate(local, [40, 75], [0, 30], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: W,
        height: H,
        background: COLOR.cream,
        opacity: reveal,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 88,
          width: W,
          height: 1736,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 40,
        }}
      >
        {/* Reminder label pill */}
        <div
          style={{
            opacity: r1,
            transform: `translateY(${(1 - r1) * 20}px)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              background: COLOR.terracotta,
              color: "#FFF",
              fontFamily: inter,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 5,
              padding: "10px 36px",
              borderRadius: 40,
            }}
          >
            保單續期提醒
          </div>
          <span style={{ fontFamily: inter, fontSize: 14, letterSpacing: 5, color: COLOR.inkSoft, fontWeight: 600 }}>
            POLICY RENEWAL REMINDER
          </span>
        </div>

        {/* Due date — big */}
        <div
          style={{
            opacity: r2,
            transform: `translateY(${(1 - r2) * 20}px)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
          }}
        >
          <span style={{ fontFamily: inter, fontSize: 120, fontWeight: 800, color: COLOR.ink, lineHeight: 1, letterSpacing: -3 }}>
            28 JUL
          </span>
          <span style={{ fontFamily: inter, fontSize: 44, fontWeight: 700, color: COLOR.inkSoft, letterSpacing: 3 }}>
            2025
          </span>
        </div>

        {/* Days left pill — counting */}
        <div
          style={{
            opacity: r3,
            transform: `translateY(${(1 - r3) * 16}px)`,
            background: COLOR.bad,
            color: "#FFFFFF",
            fontFamily: inter,
            fontSize: 36,
            fontWeight: 800,
            padding: "16px 52px",
            borderRadius: 50,
            letterSpacing: 1,
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <span style={{ fontSize: 20 }}>⬤</span>
          <span>尚餘 {daysCount} 天</span>
        </div>

        {/* Divider */}
        <div style={{ opacity: r3, width: 280, height: 1, background: COLOR.line }} />

        {/* Agent CTA */}
        <div
          style={{
            opacity: r4,
            transform: `translateY(${(1 - r4) * 16}px)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
          }}
        >
          <span style={{ fontFamily: tc, fontSize: 64, fontWeight: 800, color: COLOR.ink, lineHeight: 1 }}>
            立即聯絡大衛
          </span>
          <span style={{ fontFamily: inter, fontSize: 14, letterSpacing: 5, fontWeight: 700, color: COLOR.inkSoft }}>
            CONTACT DAVID NOW
          </span>
        </div>

        {/* WhatsApp chip — big */}
        <div
          style={{
            opacity: r5,
            transform: `translateY(${(1 - r5) * 14}px)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              background: COLOR.good,
              color: "#FFFFFF",
              fontFamily: inter,
              fontSize: 42,
              fontWeight: 700,
              padding: "20px 60px",
              borderRadius: 20,
              boxShadow: "0 10px 36px rgba(79,157,105,0.34)",
              letterSpacing: 1,
            }}
          >
            {C.whatsapp}
          </div>
          <span style={{ fontFamily: tc, fontSize: 26, fontWeight: 500, color: COLOR.inkSoft }}>
            {C.agentNameZh} · {C.agentNameEn}
          </span>
        </div>
      </div>
    </div>
  );
};
