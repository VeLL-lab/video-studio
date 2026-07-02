import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadTC } from "@remotion/google-fonts/NotoSansTC";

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
  line:       "rgba(42,38,32,0.10)",
  shadow:     "rgba(60,45,30,0.22)",
} as const;

// Pinned chrome zones — content MUST NOT enter these
export const NAV   = { h: 88 };
export const BRAND = { y: 1848, h: 64 };
export const PROG  = { y: 1912, h: 8  };

export const { fontFamily: inter } = loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const { fontFamily: tc } = loadTC("normal", {
  weights: ["500", "700", "800"],
  subsets: ["chinese-traditional", "latin"],
});
