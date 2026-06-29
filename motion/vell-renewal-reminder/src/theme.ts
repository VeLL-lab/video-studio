import { loadFont as loadTC } from "@remotion/google-fonts/NotoSansTC";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { Easing } from "remotion";

export const tc = loadTC("normal", {
  weights: ["500", "700", "800"],
  subsets: ["chinese-traditional", "latin"],
}).fontFamily;
export const inter = loadInter("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
}).fontFamily;

export const W = 1080;
export const H = 1920;
export const FPS = 30;

export const COLOR = {
  cream: "#F2EBE0",
  creamDeep: "#E7DCC9",
  card: "#FFFFFF",
  cardAlt: "#F8F4ED",
  ink: "#2A2620",
  inkSoft: "#7A7060",
  terracotta: "#C4714A",
  orange: "#E0552F",
  alert: "#E85D4A",
  good: "#4F9D69",
  bad: "#CF5448",
  dark: "#0D1117",
  line: "rgba(42,38,32,0.10)",
  shadow: "rgba(60,45,30,0.22)",
} as const;

// Pinned chrome — these zones never move
export const NAV        = { h: 88 };
export const COMPLIANCE = { y: 1824, h: 88 };
export const PROGRESS   = { y: 1912, h: 8  };

// Apple-style easing — smooth, no overshoot
export const APPLE = Easing.bezier(0.25, 0.1, 0.25, 1.0);

export const RAINBOW =
  "linear-gradient(90deg,#E0552F,#E8A13C,#5FA86B,#4D9EFF,#8C6BD8)";
