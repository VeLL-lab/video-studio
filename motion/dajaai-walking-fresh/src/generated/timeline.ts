// dajaai-walking-fresh — timeline constants
// Source: 478×850 portrait walking video, 34.94s clean cut @ 25fps
export const FPS           = 25;
export const FOOTAGE_END   = 874;   // 34.94s × 25
export const OUTRO_FROM    = 874;
export const TOTAL_FRAMES  = 950;

export const INTRO_OUT = 65;        // IntroTitle exits at 2.6s

// Chapter section starts
export const S_INTRO    = 0;
export const S_WORKFLOW = 90;       // 3.6s — 想同大家分享
export const S_CTA      = 782;      // 31.3s — 你覺得

// Beat frames (keyword - 50 offset)
export const BEAT_CONCEPT   =  90;  // topic reveal
export const BEAT_WHATSAPP  = 234;  // 10.84s → (10.84-2.08)×25 - 50 = 169 … anchor at actual speech ~284f, pull 50 = 234
export const BEAT_AGENT     = 377;  // 19.16s → clean 17.08s × 25 - 50 = 377
export const BEAT_AVATAR    = 439;  // 21.64s → clean 19.56s × 25 - 50 = 439
export const BEAT_UPLOAD    = 586;  // 27.52s → clean 25.44s × 25 - 50 = 586

// Summary & completion beats
export const BEAT_SUMMARY   = 636;  // BEAT_UPLOAD + 50

export const CHAPTERS = [
  { zh: "AI 道師",     en: "INTRO",    frame: S_INTRO    },
  { zh: "數字人工作流", en: "WORKFLOW", frame: S_WORKFLOW },
  { zh: "你呢？",      en: "YOUR TURN",frame: S_CTA      },
] as const;

export const CONTACT = {
  name: "Dickson Lee",
  role: "AI EDUCATOR · DAJA AI",
};
