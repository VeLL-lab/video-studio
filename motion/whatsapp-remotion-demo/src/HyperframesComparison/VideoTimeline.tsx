import React from "react";
import { OffthreadVideo, staticFile, useVideoConfig } from "remotion";
import {
  TransitionSeries,
  linearTiming,
  type TransitionPresentation,
} from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { TIMELINE } from "../generated/timeline";

// TransitionSeries borrows frames from both neighbors at every transition, so
// each cut bordering a transition gets its video trim extended by half the
// transition's length on that side -- this keeps the overall composition
// length identical to the EDL's original cut durations (verified by render).
const TRANSITION_FRAMES = 8;
const HALF = TRANSITION_FRAMES / 2;

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- presentations have unrelated prop shapes
const PRESENTATIONS: Array<() => TransitionPresentation<any>> = [
  () => fade(),
  () => slide({ direction: "from-right" }),
  () => wipe({ direction: "from-bottom" }),
];

export const VideoTimeline: React.FC = () => {
  const { fps } = useVideoConfig();
  const ranges = TIMELINE.ranges;

  return (
    <TransitionSeries>
      {ranges.map((range, i) => {
        const hasPrev = i > 0;
        const hasNext = i < ranges.length - 1;

        const frameStart = Math.round(range.outputStart * fps);
        const frameEnd = Math.round(range.outputEnd * fps);
        const baseDuration = frameEnd - frameStart;

        const extendBefore = hasPrev ? HALF : 0;
        const extendAfter = hasNext ? HALF : 0;
        const playedDuration = baseDuration + extendBefore + extendAfter;

        const sourceStartFrame = Math.max(
          0,
          Math.round(range.sourceStart * fps) - extendBefore,
        );
        const sourceEndFrame = sourceStartFrame + playedDuration;

        const elements = [
          <TransitionSeries.Sequence
            key={`seq-${range.beat}`}
            durationInFrames={playedDuration}
          >
            <OffthreadVideo
              src={staticFile("source.mp4")}
              trimBefore={sourceStartFrame}
              trimAfter={sourceEndFrame}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </TransitionSeries.Sequence>,
        ];

        if (hasNext) {
          elements.push(
            <TransitionSeries.Transition
              key={`trans-${range.beat}`}
              presentation={PRESENTATIONS[i % PRESENTATIONS.length]()}
              timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
            />,
          );
        }

        return elements;
      })}
    </TransitionSeries>
  );
};
