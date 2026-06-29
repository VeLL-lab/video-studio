import { OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import { APPLE, COLOR } from "../theme";

// === Scene positions: [frame, x, y, w, h] ===
// Card is a free-floating element — travels the full 1080×1920 canvas.
// Chrome boundaries: NAV(0–88) off-limits top; COMPLIANCE(1824+) off-limits bottom.
const SCENES = [
  //         frame    x     y    w     h
  // Intro: near-full-screen, face fills the frame
  [    0,    60,   104,  960, 1100 ],
  [   86,    60,   104,  960, 1100 ],
  // → Renewal: bottom-CENTER — symmetrical under the centered calendar
  [  130,   300,  1240,  480,  560 ],  // center-x=540, bottom=1800
  [  388,   300,  1240,  480,  560 ],
  // → Coverage: bottom-RIGHT pip (dark canvas wraps around it)
  [  430,   700,  1380,  350,  420 ],  // bottom=1800, right=1050
  [  698,   700,  1380,  350,  420 ],
  // → Lapse: TOP-CENTER portrait (WARNING + consequences flow below)
  [  740,   290,   104,  500,  580 ],  // center-x=540, bottom=684 — portrait shows body
  [ 1048,   290,   104,  500,  580 ],
  // → Contact: TOP-CENTER portrait (QR + CTA sit in lower 60%)
  [ 1090,   290,   104,  500,  620 ],  // center-x=540, bottom=724
  [ 1348,   290,   104,  500,  620 ],
] as const;

// Opacity: dips slightly during card travel (smooth arc, no bubbly scale).
// Fades fully out at frame 1348→1388 for the outro sign-off.
const KF_OP_F = [
     0,   86,   97,  108,  119,  130,
   388,  399,  409,  419,  430,
   698,  709,  719,  729,  740,
  1048, 1059, 1069, 1079, 1090,
  1348, 1388,
];
const KF_OP_V = [
  1.00, 1.00, 0.90, 0.82, 0.90, 1.00,
  1.00, 0.90, 0.82, 0.90, 1.00,
  1.00, 0.90, 0.82, 0.90, 1.00,
  1.00, 0.90, 0.82, 0.90, 1.00,
  1.00, 0.00,
];

export const SpeakerCard: React.FC = () => {
  const frame = useCurrentFrame();

  const frames = SCENES.map((s) => s[0]);
  const opts = {
    extrapolateLeft: "clamp" as const,
    extrapolateRight: "clamp" as const,
    easing: APPLE,
  };

  const cx = interpolate(frame, frames, SCENES.map((s) => s[1]), opts);
  const cy = interpolate(frame, frames, SCENES.map((s) => s[2]), opts);
  const cw = interpolate(frame, frames, SCENES.map((s) => s[3]), opts);
  const ch = interpolate(frame, frames, SCENES.map((s) => s[4]), opts);

  const cardOpacity = interpolate(frame, KF_OP_F, KF_OP_V, opts);

  // First-frame entrance: rises into position
  const enter = interpolate(frame, [0, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

  return (
    <div
      style={{
        position: "absolute",
        left: cx,
        top: cy,
        width: cw,
        height: ch,
        opacity: enter * cardOpacity,
        transform: `translateY(${(1 - enter) * 90}px)`,
        borderRadius: 28,
        overflow: "hidden",
        boxShadow: [
          `0 36px 90px ${COLOR.shadow}`,
          `0 12px 32px rgba(60,45,30,0.20)`,
          `inset 0 1.5px 0 rgba(255,255,255,0.52)`,
        ].join(", "),
        border: "5px solid #FFFFFF",
        background: "#000",
      }}
    >
      <OffthreadVideo
        src={staticFile("source.mp4")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 35%",
          filter: "contrast(1.06) brightness(0.95) saturate(1.06)",
        }}
      />
      {/* Top scrim */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(20,12,6,0.30) 0%, rgba(20,12,6,0) 32%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
