import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

// Shared beat-visibility + entrance/exit-spring helper for on-card graphics.
// One consistent motion language for every graphic in this build: spring
// scale+fade in, quick linear fade out. Same config everywhere so every
// element "appears the same way" rather than each having its own bespoke feel.
const SPRING_CONFIG = { damping: 14, stiffness: 220 };

export function useBeat(beat: { start: number; end: number }, exitFrames = 10) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const visible = frame >= beat.start && frame <= beat.end + exitFrames;
  const age = Math.max(0, frame - beat.start);
  const enter = spring({ frame: age, fps, config: SPRING_CONFIG });
  const exitOpacity = interpolate(frame, [beat.end, beat.end + exitFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return { frame, fps, visible, age, enter, exitOpacity };
}
