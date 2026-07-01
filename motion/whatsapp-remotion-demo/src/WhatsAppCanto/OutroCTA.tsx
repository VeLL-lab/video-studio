import React from "react";
import { Freeze, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, OffthreadVideo } from "remotion";
import { COLOR, inter, tc } from "../theme";
import { CONTACT, FOOTAGE_END } from "../generated/timeline";

export const OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < FOOTAGE_END) return null;

  const age = frame - FOOTAGE_END;
  const bgP  = spring({ frame: age,                    fps, config: { damping: 28, stiffness: 80 } });
  const cardP = spring({ frame: Math.max(0, age - 10), fps, config: { damping: 22, stiffness: 100 } });
  const pillP = spring({ frame: Math.max(0, age - 22), fps, config: { damping: 20, stiffness: 120 } });

  const bgOpacity  = interpolate(bgP,  [0, 1], [0, 1]);
  const cardY      = interpolate(cardP, [0, 1], [50, 0]);
  const cardOp     = interpolate(cardP, [0, 1], [0, 1]);
  const pillY      = interpolate(pillP, [0, 1], [30, 0]);
  const pillOp     = interpolate(pillP, [0, 1], [0, 1]);

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* Freeze frame — hold last frame of source throughout the outro */}
      <Freeze frame={FOOTAGE_END - 3}>
        <OffthreadVideo
          src={staticFile("source.mp4")}
          volume={0}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 25%",
            filter: "brightness(0.40) saturate(0.5)",
          }}
        />
      </Freeze>

      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `rgba(13,17,23,${0.60 * bgOpacity})`,
        }}
      />

      {/* Name card */}
      <div
        style={{
          position: "absolute",
          bottom: 240,
          left: 60,
          right: 60,
          opacity: cardOp,
          transform: `translateY(${cardY}px)`,
        }}
      >
        <div
          style={{
            background: "rgba(242,235,224,0.96)",
            borderRadius: 20,
            padding: "28px 36px 32px",
            boxShadow: "0 20px 60px rgba(0,0,0,0.40)",
          }}
        >
          <div
            style={{
              fontFamily: tc,
              fontSize: 44,
              fontWeight: 800,
              color: COLOR.ink,
              marginBottom: 4,
              lineHeight: 1,
            }}
          >
            {CONTACT.name}
          </div>
          <div style={{ height: 1.5, background: COLOR.line, margin: "14px 0" }} />
          <div
            style={{
              fontFamily: inter,
              fontSize: 15,
              fontWeight: 600,
              color: COLOR.terracotta,
              letterSpacing: "0.12em",
              textTransform: "uppercase" as const,
            }}
          >
            {CONTACT.role}
          </div>
        </div>
      </div>

      {/* CTA pill */}
      <div
        style={{
          position: "absolute",
          bottom: 140,
          left: 60,
          right: 60,
          display: "flex",
          justifyContent: "center",
          opacity: pillOp,
          transform: `translateY(${pillY}px)`,
        }}
      >
        <div
          style={{
            background: COLOR.terracotta,
            borderRadius: 50,
            padding: "18px 52px",
            fontFamily: inter,
            fontSize: 20,
            fontWeight: 700,
            color: "#FFFFFF",
            letterSpacing: "0.05em",
            boxShadow: `0 8px 32px rgba(196,113,74,0.45)`,
          }}
        >
          WhatsApp 聯絡我 →
        </div>
      </div>
    </div>
  );
};
