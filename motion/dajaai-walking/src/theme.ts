import { loadFont as loadTC } from "@remotion/google-fonts/NotoSansTC";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { Easing } from "remotion";

export const tc = loadTC("normal", {
  weights: ["500", "700", "800"],
  subsets: ["chinese-traditional", "latin"],
}).fontFamily;
export const inter = loadInter("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin"],
}).fontFamily;

export const W = 1080;
export const H = 1920;

export const COLOR = {
  cream:      "#F2EBE0",
  creamDeep:  "#E7DCC9",
  card:       "#FFFFFF",
  ink:        "#2A2620",
  inkSoft:    "#7A7060",
  terracotta: "#C4714A",
  orange:     "#E0552F",
  blue:       "#4D9EFF",
  cyan:       "#3DE0FF",
  lime:       "#E4FF7E",
  good:       "#4F9D69",
  bad:        "#CF5448",
  alert:      "#E85D4A",
  dark:       "#0D1117",
  line:       "rgba(42,38,32,0.10)",
  shadow:     "rgba(60,45,30,0.22)",
} as const;

// Pinned chrome zones — content must not enter these
export const NAV   = { h: 88 };
export const BRAND = { y: 1848, h: 64 };
export const PROG  = { y: 1912, h: 8  };

export const APPLE  = Easing.bezier(0.25, 0.1, 0.25, 1.0);
export const ENTER  = Easing.bezier(0.22, 1.0, 0.36, 1.0);

export const RAINBOW =
  "linear-gradient(90deg,#4D9EFF,#3DE0FF,#9B59FF,#FF6B9D,#FFB800,#E4FF7E)";
