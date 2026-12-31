// Minimal bottom progress bar. Strictly synced to the current frame:
// fill width = (frame / durationInFrames) * 100%. Anchored at the very bottom edge,
// inside a small safe margin, so it never crosses characters or captions.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

/** Small bottom margin in px at 1920 px frame height. */
export const BOTTOM_SAFE_ZONE = 28;
export const BAR_GAP = 0;
export const BAR_HEIGHT = 12;
export const BAR_SIDE_MARGIN = 36;

export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pct = Math.min(100, Math.max(0, (frame / durationInFrames) * 100));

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
        background: "rgba(255, 255, 255, 0.26)",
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
