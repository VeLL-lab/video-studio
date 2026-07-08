// Line-art SVG icons — deliberately NOT emoji, per the "professional, no emojis" brief
// (same convention as mrbeast-clip/iman-watches/chris-quote).

export const CoinIcon: React.FC<{ size?: number; color?: string }> = ({ size = 24, color = "#FFFFFF" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" />
    <circle cx="12" cy="12" r="5.5" stroke={color} strokeWidth="1.4" />
    <path d="M12 8.5V15.5M9.8 10.2h4.4M9.8 13.8h4.4" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

export const BookIcon: React.FC<{ size?: number; color?: string }> = ({ size = 24, color = "#FFFFFF" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5C4.7 20 4 19.3 4 18.5V5.5Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5V5.5Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);

export const BillIcon: React.FC<{ size?: number; color?: string }> = ({ size = 24, color = "#FFFFFF" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="2.5" y="6.5" width="19" height="11" rx="1.6" stroke={color} strokeWidth="1.6" />
    <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.4" />
    <path d="M5.5 9v6M18.5 9v6" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const BarIcon: React.FC<{ size?: number; color?: string }> = ({ size = 24, color = "#FFFFFF" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M5 17.5 6.5 7h11L19 17.5H5Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M7.7 17.5 8.8 9.3M16.3 17.5 15.2 9.3" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

export const CrossIcon: React.FC<{ size?: number; color?: string }> = ({ size = 20, color = "#FFFFFF" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="1.8" />
    <path d="M8.5 8.5 15.5 15.5M15.5 8.5 8.5 15.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);
