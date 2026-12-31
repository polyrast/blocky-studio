// Minimal bottom progress bar. Strictly synced to the current frame:
// fill width = (frame / durationInFrames) * 100%. Sits fixed above the bottom safe zone.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

/** Bottom safe zone in px at 1920 px frame height (keeps clear of short-video UI). */
export const BOTTOM_SAFE_ZONE = 320;
/** Gap between the safe zone and the bar. */
export const BAR_GAP = 32;
export const BAR_HEIGHT = 10;
export const BAR_SIDE_MARGIN = 56;

export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pct = (frame / durationInFrames) * 100;

  return (
    <div
      data-component="ProgressBar"
      style={{
        position: "absolute",
        left: BAR_SIDE_MARGIN,
        right: BAR_SIDE_MARGIN,
        bottom: BOTTOM_SAFE_ZONE + BAR_GAP,
        height: BAR_HEIGHT,
        borderRadius: BAR_HEIGHT / 2,
        background: "rgba(255, 255, 255, 0.28)",
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: "100%",
          borderRadius: BAR_HEIGHT / 2,
          background: "#FFFFFF",
        }}
      />
    </div>
  );
};
