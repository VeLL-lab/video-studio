import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { APPLE, COLOR, H, W, inter, tc } from "../theme";
import { QR_FROM } from "../generated/timeline";
import { COMPLIANCE as C } from "../generated/compliance";

// Card position: top-center (x=190, y=140, w=700, h=560, bottom=700)
// All content lives in the lower canvas (y:740→1800) — QR is BELOW the card.

export const ContactSection: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < QR_FROM) return null;

  const local = frame - QR_FROM;
  const reveal = interpolate(local, [0, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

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
      {/* Content zone: lower canvas below the top-center card (card bottom=700) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 740,
          width: W,
          height: 1060, // 740→1800, stays above compliance
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
          transform: `translateY(${(1 - reveal) * 24}px)`,
        }}
      >
        {/* Heading */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <span style={{ fontFamily: tc, fontSize: 52, fontWeight: 800, color: COLOR.terracotta, lineHeight: 1 }}>
            聯絡我
          </span>
          <span style={{ fontFamily: inter, fontSize: 14, letterSpacing: 7, fontWeight: 700, color: COLOR.inkSoft }}>
            CONTACT ME
          </span>
        </div>

        {/* QR code */}
        <div
          style={{
            width: 300,
            height: 300,
            borderRadius: 20,
            overflow: "hidden",
            background: "#FFFFFF",
            border: `3px solid rgba(42,38,32,0.08)`,
            boxShadow: "0 12px 40px rgba(60,45,30,0.12)",
          }}
        >
          <Img src={staticFile("qr.png")} style={{ width: "100%", height: "100%" }} />
        </div>

        <span style={{ fontFamily: tc, fontSize: 40, fontWeight: 800, color: COLOR.ink, lineHeight: 1 }}>
          WhatsApp 聯絡我
        </span>

        {/* Phone chip */}
        <div
          style={{
            background: COLOR.good,
            color: "#FFFFFF",
            fontFamily: inter,
            fontSize: 40,
            fontWeight: 700,
            padding: "18px 52px",
            borderRadius: 20,
            boxShadow: "0 10px 36px rgba(79,157,105,0.36)",
          }}
        >
          {C.whatsapp}
        </div>

        <span style={{ fontFamily: tc, fontSize: 22, fontWeight: 500, color: COLOR.inkSoft }}>
          {C.agentNameZh} · {C.agentNameEn}
        </span>
      </div>
    </div>
  );
};
