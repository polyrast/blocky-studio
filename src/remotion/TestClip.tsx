// 10-second vertical test clip: one R6 character on a simple stage.
// 300 frames at 30 fps, 1080x1920. Every frame is a pure function of the frame number.
//   - fast hook: right arm snaps up on frame 2 with bigHappy
//   - three snap-and-hold pose swaps: pointUp (f2), shrugOut (f90), armsUp (f180)
//   - expression swaps every 18 to 30 frames (never held longer than about 1 second)
//   - slow camera push-in: 13.5 -> 11.9 studs (about 12 %) across the whole clip
import React from "react";
import { AbsoluteFill } from "remotion";
import { CanvasHost } from "./CanvasHost";
import { Captions, type Caption } from "./Captions";
import { ProgressBar } from "./ProgressBar";

const TEST_SHOTS = {
  fps: 30,
  width: 1080,
  height: 1920,
  shots: [
    {
      id: "r6_test_clip",
      frames: 300,
      set: "tabletPlaza",
      look: "DAY_COOL",
      shadow: { focus: [0, 3, 0], extent: 16 },
      actors: [
        {
          character: "pip",
          pos: [0, 0],
          yaw: 0,
          // Snap-and-hold poses. pointUp returns the arm by itself (hook), then two held poses.
          clips: [
            { clip: "pointUp", at: 2 },
            { clip: "shrugOut", at: 90 },
            { clip: "armsUp", at: 180 },
          ],
          faces: [
            { f: 0, v: "neutralTalk" },
            { f: 2, v: "bigHappy" },
            { f: 30, v: "laugh" },
            { f: 58, v: "dotSmile" },
            { f: 86, v: "smug" },
            { f: 114, v: "blank" },
            { f: 142, v: "worried" },
            { f: 170, v: "laugh" },
            { f: 198, v: "bigHappy" },
            { f: 226, v: "smug" },
            { f: 254, v: "hollowShock" },
            { f: 272, v: "deadpan" },
          ],
        },
      ],
      camera: {
        fov: 47,
        keys: [
          { f: 0, pos: [0, 4.4, 13.5], target: [0, 3.9, 0] },
          { f: 299, pos: [0, 4.3, 11.9], target: [0, 3.9, 0], ease: "linear" },
        ],
      },
    },
  ],
};

const CAPTIONS: Caption[] = [
  { w: "watch", f: 0 },
  { w: "this", f: 12 },
];

export const TestClip: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <CanvasHost program="reel" props={TEST_SHOTS} />
    <Captions captions={CAPTIONS} />
    <ProgressBar />
  </AbsoluteFill>
);
