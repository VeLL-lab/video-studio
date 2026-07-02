import { Easing } from "remotion";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadTC } from "@remotion/google-fonts/NotoSansTC";

export const W = 1080;
export const H = 1920;

export const COLOR = {
  cream:     "#F2EBE0",
  creamDeep: "#E7DCC9",
  card:      "#FFFFFF",
  ink:       "#2A2620",
  inkSoft:   "#7A7060",
  terracotta:"#C4714A",
  orange:    "#E0552F",
  blue:      "#4D9EFF",
  line:      "rgba(42,38,32,0.10)",
  shadow:    "rgba(60,45,30,0.22)",
} as const;

export const NAV   = { h: 88 };
export const BRAND = { y: 1848, h: 64 };
export const PROG  = { y: 1912, h: 8  };

export const APPLE = Easing.bezier(0.25, 0.1, 0.25, 1.0);

const { fontFamily: _inter } = loadInter("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});
const { fontFamily: _tc } = loadTC("normal", {
  weights: ["500", "700", "800"],
  subsets: ["chinese-traditional", "latin"],
});

export const inter = _inter;
export const tc    = _tc;
