import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { Easing } from "remotion";

export const inter = loadInter("normal", {
  weights: ["300", "400", "600", "700", "800", "900"],
  subsets: ["latin"],
}).fontFamily;

export const W = 1080;
export const H = 1920;
export const FPS = 30;

// xiaojin dark mode palette
export const COLOR = {
  bg: "#0D1117",
  blue: "#4D9EFF",
  white: "#FFFFFF",
  terracotta: "#C4714A",
  cardBorder: "rgba(255,255,255,0.14)",
  cardShadow: "0 8px 48px rgba(0,0,0,0.72), 0 2px 12px rgba(0,0,0,0.5)",
  pillBg: "rgba(0,0,0,0.55)",
  dimOverlay: "rgba(13,17,23,0.38)",
} as const;

// Apple cubic ease — smooth landing, no overshoot
export const APPLE = Easing.bezier(0.25, 0.1, 0.25, 1.0);
// Spring-like ease for card entrances
export const ENTER = Easing.bezier(0.22, 1.0, 0.36, 1.0);
// Snappy ease for impact beats
export const SLAM = Easing.bezier(0.16, 1, 0.3, 1);
