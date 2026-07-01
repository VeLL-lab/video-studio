// Designed overlay timeline for Dickson's WhatsApp AI demo (Cantonese channel).
// Frames @ 25fps. Word-beat frames derived from captions.json (startMs ÷ 1000 × 25):
//   f168 classroom · f232 students · f422 kingdom · f556 joy
//   f751 "AI avatars" · f865 "mouth movements" · f1023 "video editing"
export const FPS           = 25;
export const FOOTAGE_END   = 1379; // 55.16s × 25
export const TOTAL_FRAMES  = 1459; // + 3.2s outro
export const OUTRO_FROM    = 1379;
export const INTRO_OUT     = 86;   // intro overlay exits; ChapterNav fades in

export const CHAPTERS = [
  { zh: "詩朗讀",  en: "THE POEM",    at: 109  },
  { zh: "AI虛擬人", en: "AI AVATAR",  at: 566  },
  { zh: "AI工具",  en: "AI TOOLS",    at: 712  },
  { zh: "AI協作",  en: "COLLABORATE", at: 1022 },
] as const;

// Section frame boundaries
export const POEM_START   = 109;
export const POEM_END     = 566;
export const AVATAR_START = 566;
export const AVATAR_END   = 712;
export const TOOLS_START  = 712;
export const TOOLS_END    = 1022;
export const COLLAB_START = 1022;

// Word-beat frames for synced reveals
export const POEM_KW = {
  classroom: 168,
  students:  232,
  kingdom:   422,
  joy:       556,
} as const;

// Stagger starts for tool card reveals
export const TOOL_BEATS = [750, 800, 860] as const;

export const CONTACT = {
  name: "Dickson Lee",
  role: "DAJA AI  ·  AI Educator",
};
