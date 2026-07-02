import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, inter } from "../theme";
import { S_CONTACT, FOOTAGE_END, BEAT_WHATSAPP, BEAT_QR } from "../generated/timeline";

const CONTENT_TOP = 1040;

export const ContactSection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < S_CONTACT || frame >= FOOTAGE_END) return null;

  const age = frame - S_CONTACT;
  const exitP = interpolate(frame, [FOOTAGE_END - 20, FOOTAGE_END], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const HEADER = "CONTACT DAVID";
  const charsDone = Math.min(age / 3, HEADER.length);

  const qIn = spring({ frame: age, fps, config: { damping: 14, stiffness: 200 } });

  const waAge = Math.max(0, frame - BEAT_WHATSAPP);
  const waIn  = spring({ frame: waAge, fps, config: { damping: 14, stiffness: 220 } });
  const showWA = frame >= BEAT_WHATSAPP;

  const qrAge = Math.max(0, frame - BEAT_QR);
  const qrIn  = spring({ frame: qrAge, fps, config: { damping: 14, stiffness: 200 } });
  const showQR = frame >= BEAT_QR;

  const pillAge = Math.max(0, frame - (BEAT_QR + 30));
  const pillIn  = spring({ frame: pillAge, fps, config: { damping: 16, stiffness: 160 } });
  const showPill = frame >= BEAT_QR + 30;

  return (
    <div style={{
      position: "absolute", top: CONTENT_TOP, left: 40, right: 40,
      opacity: 1 - exitP, pointerEvents: "none",
    }}>
      {/* Typing header */}
      <div style={{ fontFamily: inter, fontSize: 15, fontWeight: 700, letterSpacing: 4, color: COLOR.terracotta, textTransform: "uppercase", marginBottom: 16 }}>
        {HEADER.split("").map((ch, i) => (
          <span key={i} style={{ opacity: i < charsDone ? 1 : 0 }}>{ch}</span>
        ))}
        <span style={{ opacity: charsDone < HEADER.length ? (Math.floor(frame / 8) % 2 === 0 ? 1 : 0) : 0 }}>▌</span>
      </div>

      {/* Question */}
      <div style={{
        fontFamily: inter, fontSize: 38, fontWeight: 800, color: COLOR.ink, lineHeight: 1.25, marginBottom: 20,
        opacity: qIn, transform: `scale(${0.88 + 0.12 * qIn})`, transformOrigin: "left center",
      }}>
        Have questions? I'm{" "}
        <span style={{ color: COLOR.terracotta }}>here for you.</span>
      </div>

      {/* WhatsApp card */}
      {showWA && (
        <div style={{
          opacity: waIn, transform: `translateX(${(1 - waIn) * -40}px)`,
          marginBottom: 14,
          background: "rgba(13,17,23,0.86)", borderRadius: 20,
          padding: "20px 24px", boxShadow: "0 8px 32px rgba(0,0,0,0.32)",
          display: "flex", alignItems: "center", gap: 18,
        }}>
          <span style={{ fontSize: 44, flexShrink: 0 }}>💬</span>
          <div>
            <div style={{ fontFamily: inter, fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.5)", letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>
              WhatsApp Me Directly
            </div>
            <div style={{ fontFamily: inter, fontSize: 22, fontWeight: 800, color: "#FFFFFF" }}>
              I'll get back right away
            </div>
          </div>
        </div>
      )}

      {/* QR card with actual QR image */}
      {showQR && (
        <div style={{
          opacity: qrIn, transform: `translateX(${(1 - qrIn) * -40}px)`,
          marginBottom: 14,
          background: "#FFFFFF", borderRadius: 20,
          border: "1.5px solid rgba(42,38,32,0.08)",
          boxShadow: "0 8px 32px rgba(60,45,30,0.11)",
          padding: "20px 24px",
          display: "flex", alignItems: "center", gap: 20,
        }}>
          {/* QR code image */}
          <div style={{
            width: 120, height: 120, borderRadius: 12, overflow: "hidden",
            background: "#FFFFFF", flexShrink: 0,
            border: "1px solid rgba(42,38,32,0.10)",
            padding: 4,
          }}>
            <Img src={staticFile("qr.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: inter, fontSize: 12, fontWeight: 600, color: COLOR.inkSoft, letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>
              Scan to Chat on WhatsApp
            </div>
            <div style={{ fontFamily: inter, fontSize: 22, fontWeight: 800, color: COLOR.ink }}>
              Opens instantly
            </div>
            <div style={{ fontFamily: inter, fontSize: 16, fontWeight: 500, color: COLOR.inkSoft, marginTop: 4 }}>
              David Lee · Pacific Life
            </div>
          </div>
        </div>
      )}

      {/* Mandatory terracotta CTA pill */}
      {showPill && (
        <div style={{
          opacity: pillIn, transform: `translateY(${(1 - pillIn) * 20}px)`,
          background: COLOR.terracotta, borderRadius: 50,
          padding: "30px 0",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <span style={{ fontFamily: inter, fontSize: 30, fontWeight: 800, color: "#FFFFFF" }}>
            WhatsApp David Now 📲
          </span>
        </div>
      )}
    </div>
  );
};
