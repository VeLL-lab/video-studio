import { interpolate } from "remotion";
import { APPLE, COLOR } from "../theme";

export const ShieldGraphic: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const scale = interpolate(localFrame, [0, 26], [0.86, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });
  const opacity = interpolate(localFrame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

  return (
    <svg
      width={220}
      height={262}
      viewBox="0 0 200 238"
      style={{
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: "center center",
        overflow: "visible",
      }}
    >
      {/* Outer shield */}
      <path
        d="M 100,6 C 152,6 194,28 194,28 L 194,136 C 194,190 100,232 100,232 C 100,232 6,190 6,136 L 6,28 C 6,28 48,6 100,6 Z"
        fill="none"
        stroke={COLOR.terracotta}
        strokeWidth="5.5"
        strokeLinejoin="round"
      />
      {/* Inner decorative inset — subtle depth */}
      <path
        d="M 100,22 C 145,22 178,40 178,40 L 178,136 C 178,178 100,212 100,212 C 100,212 22,178 22,136 L 22,40 C 22,40 55,22 100,22 Z"
        fill="none"
        stroke={COLOR.terracotta}
        strokeWidth="1.8"
        strokeLinejoin="round"
        opacity={0.4}
      />
      {/* Centre checkmark — clean, no fill */}
      <polyline
        points="68,118 90,142 136,92"
        fill="none"
        stroke={COLOR.terracotta}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.85}
      />
    </svg>
  );
};
