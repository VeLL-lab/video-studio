import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { Easing } from "remotion";

// English-only content — no Noto Sans TC loaded (same as iman-watches).
export const inter = loadInter("normal", {
  weights: ["500", "600", "700", "800"],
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
  good: "#4F9D69",
  bad: "#CF5448",
  dark: "#0D1117",
  line: "rgba(42,38,32,0.10)",
  shadow: "rgba(60,45,30,0.22)",
} as const;

export const NAV   = { h: 88 };
export const BRAND = { y: 1848, h: 64 };
export const PROG  = { y: 1912, h: 8 };

// SpeakerCard — Dominant mode only in this build (no Workflow mode; see scene-plan.md
// "No Workflow mode in this build" — nothing here needs full-canvas graphic space).
export const DOMINANT = { x: 60, y: 100, w: 960, h: 1700 }; // bottom=1800, ratio 0.565

export const APPLE = Easing.bezier(0.25, 0.1, 0.25, 1.0);

export const RAINBOW =
  "linear-gradient(90deg,#E0552F,#E8A13C,#5FA86B,#4D9EFF,#8C6BD8)";
