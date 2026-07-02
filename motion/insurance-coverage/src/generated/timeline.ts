// Beat anchors for the lifestyle-float floating text.
// All frames are on the CLEAN-CUT timeline @30fps (source already trimmed).
// Anchors land ON the spoken keyword; reveals start a few frames earlier so the
// slam coincides with the word (see CLAUDE.md lifestyle-float pacing).

export const FPS = 30;

// Clean source footage length (2297 frames = 76.57s).
export const FOOTAGE_END = 2297;
// Outro freeze-frame CTA holds after the footage.
export const OUTRO_FROM = FOOTAGE_END;
export const DURATION_IN_FRAMES = 2400; // 80.0s total (footage + 3.43s outro)

// Each beat: [enter, exit] in frames. Keyword frame noted in comment.
export const BEATS = {
  // "...diagnosed stage three." — stage@224, three@239
  stageThree: { enter: 212, exit: 372 },
  // "Are we going to be okay?" — Are@463, okay ends@537 (her question)
  okay: { enter: 450, exit: 580 },
  // "That call took 20 minutes" — 20@844, minutes@863
  minutes: { enter: 832, exit: 968 },
  // "the conversation we had two years earlier" — years@1012, earlier@1022
  yearsEarlier: { enter: 1004, exit: 1120 },
  // "and they're scared" — scared@1708
  scared: { enter: 1696, exit: 1812 },
  // "I can tell them they're covered." — covered@1790
  covered: { enter: 1780, exit: 1910 },
  // "just clarity." — clarity@2269 (final spoken beat, leads into outro)
  clarity: { enter: 2250, exit: FOOTAGE_END },
} as const;

// Contact / CTA shown on the outro freeze frame.
export const CONTACT = {
  name: "David Chan",
  role: "Pacific Life · Critical Illness",
  whatsapp: "wa.me/85298765432",
} as const;
