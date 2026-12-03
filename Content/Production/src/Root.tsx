import React from "react";
import { Composition, Folder } from "remotion";
import "./brand/fonts";
import { VIDEO } from "./brand/tokens";
import { BlackFridayLadder } from "./creatives/bf-ladder/BlackFridayLadder";
import { BlackFridaySet } from "./creatives/bf-set/BlackFridaySet";
import { BogoLastDay } from "./creatives/bogo-last-day/BogoLastDay";
import { WEEKEND40_IDS, Weekend40 } from "./creatives/weekend40/Weekend40";
import { BogoPair } from "./creatives/bogo-pair/BogoPair";
import { BogoTonight } from "./creatives/bogo-tonight/BogoTonight";
import { Heritage } from "./creatives/heritage/Heritage";
import { ProductAd } from "./creatives/product/ProductAd";
import {
  YEAR_IN_REVIEW_FRAMES,
  YearInReview,
} from "./creatives/year-in-review/YearInReview";

/**
 * Formanova video compositions. Every ad is 1080x1920, 30 fps, 450 frames
 * (exactly 15.000 s), matching the declared deliverable specification; the
 * 2026 year-in-review Reel runs 720 frames (24.000 s).
 */
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Year-in-Review-2026-12">
        <Composition
          id="YearInReview2026"
          component={YearInReview}
          width={VIDEO.width}
          height={VIDEO.height}
          fps={VIDEO.fps}
          durationInFrames={YEAR_IN_REVIEW_FRAMES}
          defaultProps={{ audio: true, showSafeZones: false }}
        />
      </Folder>
      <Folder name="Weekend-40-2026-11">
        {WEEKEND40_IDS.map((id) => (
          <Composition
            key={id}
            id={id}
            component={Weekend40}
            width={VIDEO.width}
            height={VIDEO.height}
            fps={VIDEO.fps}
            durationInFrames={VIDEO.durationInFrames}
            defaultProps={{ variant: id, audio: true, showSafeZones: false }}
          />
        ))}
      </Folder>
      <Folder name="Buy-1-Get-1-2026-11">
        <Composition
          id="BogoTonight"
          component={BogoTonight}
          width={VIDEO.width}
          height={VIDEO.height}
          fps={VIDEO.fps}
          durationInFrames={VIDEO.durationInFrames}
          defaultProps={{ audio: true, showSafeZones: false }}
        />
        <Composition
          id="BogoPair"
          component={BogoPair}
          width={VIDEO.width}
          height={VIDEO.height}
          fps={VIDEO.fps}
          durationInFrames={VIDEO.durationInFrames}
          defaultProps={{ audio: true, showSafeZones: false }}
        />
        <Composition
          id="BogoLastDay"
          component={BogoLastDay}
          width={VIDEO.width}
          height={VIDEO.height}
          fps={VIDEO.fps}
          durationInFrames={VIDEO.durationInFrames}
          defaultProps={{ audio: true, showSafeZones: false }}
        />
      </Folder>
      <Folder name="Black-Friday-2026-11">
        <Composition
          id="BlackFridayLadder"
          component={BlackFridayLadder}
          width={VIDEO.width}
          height={VIDEO.height}
          fps={VIDEO.fps}
          durationInFrames={VIDEO.durationInFrames}
          defaultProps={{ audio: true, showSafeZones: false }}
        />
        <Composition
          id="BlackFridaySet"
          component={BlackFridaySet}
          width={VIDEO.width}
          height={VIDEO.height}
          fps={VIDEO.fps}
          durationInFrames={VIDEO.durationInFrames}
          defaultProps={{ audio: true, showSafeZones: false }}
        />
      </Folder>
      <Folder name="Sales-Launch-2026-10">
        <Composition
          id="Heritage"
          component={Heritage}
          width={VIDEO.width}
          height={VIDEO.height}
          fps={VIDEO.fps}
          durationInFrames={VIDEO.durationInFrames}
          defaultProps={{ audio: true, showSafeZones: false }}
        />
        <Composition
          id="ProductAd"
          component={ProductAd}
          width={VIDEO.width}
          height={VIDEO.height}
          fps={VIDEO.fps}
          durationInFrames={VIDEO.durationInFrames}
          defaultProps={{ audio: true, showSafeZones: false }}
        />
      </Folder>
    </>
  );
};
