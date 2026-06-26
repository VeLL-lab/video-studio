import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  cancelRender,
  continueRender,
  delayRender,
  Sequence,
  staticFile,
  watchStaticFile,
} from "remotion";
import { Caption, createTikTokStyleCaptions } from "@remotion/captions";
import { TIMELINE } from "../generated/timeline";
import { CaptionPage } from "./CaptionPage";

const SWITCH_CAPTIONS_EVERY_MS = 900;
const CAPTIONS_FILE = staticFile("captions.json");

const isInSuppressWindow = (startMs: number) => {
  const startS = startMs / 1000;
  return TIMELINE.suppressWindows.some(([a, b]) => startS >= a && startS < b);
};

export const CaptionsLayer: React.FC = () => {
  const [captions, setCaptions] = useState<Caption[]>([]);
  const [handle] = useState(() => delayRender("loading captions.json"));

  const fetchCaptions = useCallback(async () => {
    try {
      const res = await fetch(CAPTIONS_FILE);
      const data = (await res.json()) as Caption[];
      setCaptions(data);
      continueRender(handle);
    } catch (e) {
      cancelRender(e);
    }
  }, [handle]);

  useEffect(() => {
    fetchCaptions();
    const c = watchStaticFile(CAPTIONS_FILE, () => fetchCaptions());
    return () => c.cancel();
  }, [fetchCaptions]);

  const { pages } = useMemo(
    () =>
      createTikTokStyleCaptions({
        combineTokensWithinMilliseconds: SWITCH_CAPTIONS_EVERY_MS,
        captions,
      }),
    [captions],
  );

  return (
    <>
      {pages.map((page, index) => {
        if (isInSuppressWindow(page.startMs)) {
          return null;
        }

        const nextPage = pages[index + 1] ?? null;
        const fps = TIMELINE.fps;
        const startFrame = Math.round((page.startMs / 1000) * fps);
        const endFrame = Math.min(
          nextPage ? Math.round((nextPage.startMs / 1000) * fps) : Infinity,
          startFrame + Math.round((SWITCH_CAPTIONS_EVERY_MS / 1000) * fps),
        );
        const durationInFrames = endFrame - startFrame;
        if (durationInFrames <= 0) {
          return null;
        }

        return (
          <Sequence key={index} from={startFrame} durationInFrames={durationInFrames}>
            <CaptionPage page={page} />
          </Sequence>
        );
      })}
    </>
  );
};
