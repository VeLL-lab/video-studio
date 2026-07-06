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
  ink: "#2A2620",
  inkSoft: "#7A7060",
  terracotta: "#C4714A",
  orange: "#E0552F",
  blue: "#4D9EFF",
  good: "#4F9D69",
  bad: "#CF5448",
  line: "rgba(42,38,32,0.10)",
  shadow: "rgba(60,45,30,0.22)",
} as const;

// Pinned chrome zones — content MUST NOT enter these (compose-director.md)
export const NAV = { h: 88 }; // ChapterNav top 88px
export const BRAND = { y: 1848, h: 64 }; // BrandBar
export const PROG = { y: 1912, h: 8 }; // ProgressBar (rainbow)

// SpeakerCard — Dominant mode is the only mode used in this build (see
// scripts/README note in timeline.ts: this video has no framework/mechanism
// section that needs full-canvas graphic space, so Workflow mode is unused).
export const DOMINANT = { x: 60, y: 100, w: 960, h: 1700 }; // bottom=1800, ratio 0.565

export const APPLE = Easing.bezier(0.25, 0.1, 0.25, 1.0);

export const RAINBOW =
  "linear-gradient(90deg,#C4714A,#E0552F,#4F9D69,#4D9EFF,#8C6BD8)";
