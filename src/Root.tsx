import React from "react";
import { Composition } from "remotion";
import { TestClip } from "./remotion/TestClip";
import { NegativeOne } from "./remotion/NegativeOne";
import { FRAMES } from "./remotion/negativeOne/timeline";

export const Root: React.FC = () => (
  <>
    <Composition
      id="TestClip"
      component={TestClip}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="NegativeOne"
      component={NegativeOne}
      durationInFrames={FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
  </>
);
