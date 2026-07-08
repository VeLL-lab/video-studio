import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { Easing } from "remotion";

// English-only content — no Noto Sans TC loaded (same as iman-watches/chris-quote).
export const inter = loadInter("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
}).fontFamily;

export const W = 1080;
export const H = 1920;
export const FPS = 30;

// MrBeast brand palette (user-requested departure from the standard cream/terracotta
// system, per this being a found-footage "style study" piece, not a DAJA AI client) —
// red/yellow instead of terracotta/orange, cream background kept. Every component reads
// COLOR.terracotta/COLOR.orange rather than hardcoded hex, so this swap is the only edit
// needed to re-skin the whole build.
export const COLOR = {
  cream: "#F2EBE0",
  creamDeep: "#E7DCC9",
  card: "#FFFFFF",
  cardAlt: "#F8F4ED",
  ink: "#2A2620",
  inkSoft: "#7A7060",
  terracotta: "#FF3B30", // MrBeast red (was #C4714A)
  orange: "#FFD400", // MrBeast yellow (was #E0552F)
  good: "#4F9D69",
  bad: "#CF5448",
  dark: "#0D1117",
  line: "rgba(42,38,32,0.10)",
  shadow: "rgba(60,45,30,0.22)",
  // Dark-mode background text — user requested the background go from cream to
  // near-black (COLOR.dark) too, on top of the earlier red/yellow accent swap. `ink`/
  // `inkSoft` stay dark-toned on purpose: they're still used for text INSIDE the white
  // InfoCards (Ideation/Budget), which stayed white ("white cards floating on black for
  // max contrast" — the option the user picked), so they can't be flipped globally.
  // These two are for anything rendered directly on the base AbsoluteFill background
  // instead (ChapterNav, BrandBar, TimelineSection labels, OutroSection).
  bgText: "#F2EBE0", // the old cream bg color, reused as light text on the new dark bg
  bgTextSoft: "rgba(242,235,224,0.55)",
  lineOnDark: "rgba(255,255,255,0.12)", // COLOR.line was tuned for a light bg — invisible on black
} as const;

export const NAV   = { h: 88 };
export const BRAND = { y: 1848, h: 64 };
export const PROG  = { y: 1912, h: 8 };

// SpeakerCard — cover-fit (source ratio 0.5625 matches card ratio 0.565, like chris-quote)
// WITH the Dominant/Workflow mode schedule (like iman-watches) — this build needs both.
export const DOMINANT = { x: 60, y: 100, w: 960, h: 1700 }; // bottom=1800, ratio 0.565
// y=1120 (not the canonical 1200) — bottom=1651, NOT 1731. QA caught the canonical
// position's bottom edge overlapping a 2-line caption's top edge (caption bottom fixed
// at 1830; a 2-line 48px caption's top sits ~1676, well inside a 1200-1731 pip). Nudged
// up ~80px so the pip clears captions with margin even at 2 lines. w/h unchanged (ratio
// 0.565 preserved) — only the position moved.
export const WORKFLOW = { x: 740, y: 1120, w: 300, h: 531 }; // bottom=1651, ratio 0.565

export const APPLE = Easing.bezier(0.25, 0.1, 0.25, 1.0);

export const RAINBOW =
  "linear-gradient(90deg,#E0552F,#E8A13C,#5FA86B,#4D9EFF,#8C6BD8)";
