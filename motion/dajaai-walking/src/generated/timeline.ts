// Auto-generated timeline constants for dajaai-walking
// Source: raw_demo1/dajaai2.mp4 (478×850, 39s)
// Clean cut: 0→4.44s + 6.52→33.38s + 35.26→38.9s = 34.94s
// FPS: 25

export const FPS = 25;

export const FOOTAGE_END  = 874;   // 34.94s × 25 = 873.5 → 874
export const OUTRO_FROM   = 874;   // outro starts at footage end
export const TOTAL_FRAMES = 950;   // 874 + 76 outro

export const INTRO_OUT = 65;       // intro title exits at 2.6s

// Chapter boundaries (absolute frame numbers)
export const S_TOPIC_AT    =  90;  // 3.6s: 想同大家分享
export const S_CTA_AT      = 782;  // 31.3s: 你覺得 (gap-adjusted)

// Keyword beat frames (gap-adjusted, at 25fps)
// clean_frame = (orig_s - 2.08) × 25 for words in seg 2
export const BEAT_CONCEPT   =  90;  // concept reveal starts with topic section
export const BEAT_WHATSAPP  = 284;  // orig 13.46s → clean 11.38s → 284f
export const BEAT_AGENT     = 427;  // orig 19.16s → clean 17.08s → 427f
export const BEAT_AVATAR    = 489;  // orig 21.64s → clean 19.56s → 489f
export const BEAT_UPLOAD    = 636;  // orig 27.52s → clean 25.44s → 636f

export const CHAPTERS = [
  { zh: "AI 道師",    en: "INTRO",    at: 0         },
  { zh: "數字人工作流", en: "WORKFLOW", at: S_TOPIC_AT },
  { zh: "你呢？",     en: "YOUR TURN", at: S_CTA_AT  },
] as const;

export const CONTACT = {
  name: "Dickson Lee",
  role: "AI EDUCATOR · DAJA AI",
};
