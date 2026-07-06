// Line-art SVG icons — deliberately NOT emoji, per the "professional, no emojis" brief.
// Monochrome, stroke-based, sized/colored by the caller via props.

export const WatchIcon: React.FC<{ size?: number; color?: string }> = ({ size = 28, color = "#FFFFFF" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="7" stroke={color} strokeWidth="1.6" />
    <path d="M12 8.5V12L14.5 13.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9.5 3.5H14.5M9.5 20.5H14.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const PinIcon: React.FC<{ size?: number; color?: string }> = ({ size = 22, color = "#FFFFFF" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 21s7-6.6 7-11.6A7 7 0 1 0 5 9.4C5 14.4 12 21 12 21Z"
      stroke={color}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="9.4" r="2.4" stroke={color} strokeWidth="1.6" />
  </svg>
);

export const GemIcon: React.FC<{ size?: number; color?: string }> = ({ size = 26, color = "#FFFFFF" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M5 8.5 12 3l7 5.5-7 12.5-7-12.5Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M5 8.5h14M9 8.5 12 3l3 5.5M9 8.5l3 12.5 3-12.5" stroke={color} strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);
