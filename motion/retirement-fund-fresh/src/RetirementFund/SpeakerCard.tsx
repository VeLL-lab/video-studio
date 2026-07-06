import { AbsoluteFill, OffthreadVideo, staticFile, interpolate, useCurrentFrame } from "remotion";
import { COLOR, INTRO, WORKFLOW, APPLE } from "../theme";
import { OUTRO_FROM, S_SCHEDULE } from "../generated/timeline";

const TRANS = 20;

function ease(t: number) {
  return APPLE(Math.max(0, Math.min(1, t)));
}

// modeValue: 0 = Intro, 1 = Workflow. Finds which schedule segment `frame`
// falls in, then blends from the *previous* segment's mode over TRANS frames
// starting at the current segment's frame. Segments are always spaced far
// more than TRANS frames apart, so the previous transition is always fully
// settled (exactly 0 or 1) by the time the next one starts.
function modeValueAt(frame: number): number {
  let idx = 0;
  for (let i = 0; i < S_SCHEDULE.length; i++) {
    if (frame >= S_SCHEDULE[i].frame) idx = i;
  }
  const current = S_SCHEDULE[idx];
  const prevMode = idx > 0 ? S_SCHEDULE[idx - 1].mode : current.mode;
  const t = ease((frame - current.frame) / TRANS);
  const from = prevMode === "workflow" ? 1 : 0;
  const to = current.mode === "workflow" ? 1 : 0;
  return from + (to - from) * t;
}

// Intro objPos=50: source ratio 478/850=0.562 is within 0.5% of the card's
// 0.565 ratio, so cover-fit needs essentially no vertical nudge. Confirmed via
// still render at frame 30 (see out/calib_intro.png).
// Workflow objPos=50: despite Workflow's 1000x900 card (ratio 1.11) cropping
// far more aggressively than Intro's 0.565 ratio, objPos=50 still centers
// face+chest correctly for this source — confirmed via still at frame 320
// (see out/calib_workflow.png). Face sits ~50% from card top with shoulders
// visible; not within the usual 20-40% guideline but nothing is cut off, so
// left as-is rather than forcing a value that would crop the chin or hairline.

export const SpeakerCard: React.FC = () => {
  const frame = useCurrentFrame();

  const t = modeValueAt(frame);

  const x = INTRO.x + (WORKFLOW.x - INTRO.x) * t;
  const y = INTRO.y + (WORKFLOW.y - INTRO.y) * t;
  const w = INTRO.w + (WORKFLOW.w - INTRO.w) * t;
  const h = INTRO.h + (WORKFLOW.h - INTRO.h) * t;
  const objPct = INTRO.objPos + (WORKFLOW.objPos - INTRO.objPos) * t;

  const outroOpacity = interpolate(frame, [OUTRO_FROM, OUTRO_FROM + 20], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: outroOpacity }}>
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: w,
          height: h,
          borderRadius: 24,
          border: "5px solid #FFFFFF",
          overflow: "hidden",
          boxShadow: `0 24px 60px ${COLOR.shadow}, 0 0 0 1px rgba(255,255,255,0.5) inset`,
        }}
      >
        <OffthreadVideo
          src={staticFile("source.mp4")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: `50% ${objPct}%`,
            filter: "contrast(1.05) brightness(1.02) saturate(1.04)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(20,12,6,0.22) 0%, rgba(20,12,6,0) 30%)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
