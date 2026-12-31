// Animation clips as keyframe data (degrees, frames at 30 fps) and a seekable evaluator.
// Conventions: shoulderPitch 0 = arm down, 90 = forward, 180 = up; shoulderRoll 0 = against body, 90 = straight out;
// hipPitch + = leg forward; headYaw + = to the left of the character; headPitch + = down; torsoPitch + = lean forward.
// Timings measured on the reference (reconstruction report D, section 8); rig-space angles are estimates.
import { evalTrack, Key } from "../core/ease";
import { Registry } from "../core/registry";

export type Pose = Record<string, number>;
export type Clip = { loop?: boolean; period?: number; tracks: Record<string, Key[]> };

export const clips = new Registry<Clip>("clip");
const both = (name: string, keys: Key[]) => ({ ["L." + name]: keys, ["R." + name]: keys });

clips.add("rest", { tracks: {} });
clips.add("shrugOut", { tracks: both("shoulderRoll", [{ f: 0, v: 0 }, { f: 2, v: 40, ease: "backOut" }, { f: 3, v: 42 }, { f: 15, v: 35, ease: "settle" }]) });
clips.add("wave", {
  tracks: {
    "R.shoulderPitch": [{ f: 0, v: 0 }, { f: 3, v: 165, ease: "snap" }, { f: 26, v: 165 }, { f: 28, v: 0, ease: "snap" }],
    "R.shoulderRoll": [{ f: 0, v: 0 }, { f: 3, v: 72, ease: "snap" }, { f: 8.75, v: 24, ease: "sine" }, { f: 14.5, v: 72, ease: "sine" }, { f: 20.25, v: 24, ease: "sine" }, { f: 26, v: 72, ease: "sine" }, { f: 28, v: 0, ease: "snap" }],
  },
});
clips.add("handUpQuick", { tracks: { "R.shoulderPitch": [{ f: 0, v: 0 }, { f: 2, v: 120, ease: "snap" }], "R.shoulderRoll": [{ f: 0, v: 0 }, { f: 2, v: 15, ease: "snap" }] } });
clips.add("pointUp", {
  tracks: {
    "R.shoulderPitch": [{ f: 0, v: 0 }, { f: 2, v: 135, ease: "snap" }, { f: 3, v: 145, ease: "backOut" }, { f: 5, v: 140 }, { f: 18, v: 140 }, { f: 20, v: 0, ease: "snap" }],
    "R.shoulderRoll": [{ f: 0, v: 0 }, { f: 3, v: 20, ease: "snap" }, { f: 18, v: 20 }, { f: 20, v: 0, ease: "snap" }],
  },
});
clips.add("armsUp", { tracks: { ...both("shoulderPitch", [{ f: 0, v: 0 }, { f: 2, v: 160, ease: "backOut" }]), ...both("shoulderRoll", [{ f: 0, v: 0 }, { f: 2, v: 20, ease: "snap" }]) } });
clips.add("castForward", { tracks: { "R.shoulderPitch": [{ f: 0, v: 0 }, { f: 7, v: 95, ease: "snap" }, { f: 9, v: 90 }], torsoPitch: [{ f: 0, v: 0 }, { f: 9, v: 0 }, { f: 11, v: -10, ease: "snap" }] } });
clips.add("castUpBoth", { tracks: { ...both("shoulderPitch", [{ f: 0, v: 0 }, { f: 4, v: 150, ease: "snap" }]), ...both("shoulderRoll", [{ f: 0, v: 0 }, { f: 4, v: 25, ease: "snap" }]) } });
clips.add("reachForward", { tracks: { "R.shoulderPitch": [{ f: 0, v: 0 }, { f: 3, v: 62, ease: "snap" }] } }); // arm held forward and down, as in S24
clips.add("presentPlate", { tracks: { "R.shoulderPitch": [{ f: 0, v: 0 }, { f: 14, v: 80, ease: "smooth" }] } });
clips.add("cheerLoop", {
  loop: true, period: 12,
  tracks: {
    "L.shoulderPitch": [{ f: 0, v: 150 }, { f: 6, v: 175, ease: "sine" }, { f: 12, v: 150, ease: "sine" }],
    "R.shoulderPitch": [{ f: 0, v: 175 }, { f: 6, v: 150, ease: "sine" }, { f: 12, v: 175, ease: "sine" }],
    ...both("shoulderRoll", [{ f: 0, v: 20 }]),
    rootY: [{ f: 0, v: 0 }, { f: 3, v: 0.15, ease: "sine" }, { f: 6, v: 0, ease: "sine" }, { f: 9, v: 0.15, ease: "sine" }, { f: 12, v: 0, ease: "sine" }],
  },
});
clips.add("walk", {
  loop: true, period: 20,
  tracks: {
    "L.shoulderPitch": [{ f: 0, v: -30 }, { f: 10, v: 30, ease: "sine" }, { f: 20, v: -30, ease: "sine" }],
    "R.shoulderPitch": [{ f: 0, v: 30 }, { f: 10, v: -30, ease: "sine" }, { f: 20, v: 30, ease: "sine" }],
    "L.hipPitch": [{ f: 0, v: 35 }, { f: 10, v: -35, ease: "sine" }, { f: 20, v: 35, ease: "sine" }],
    "R.hipPitch": [{ f: 0, v: -35 }, { f: 10, v: 35, ease: "sine" }, { f: 20, v: -35, ease: "sine" }],
  },
});
clips.add("runLeaning", {
  loop: true, period: 14,
  tracks: {
    torsoPitch: [{ f: 0, v: 28 }], ...both("shoulderPitch", [{ f: 0, v: -40 }]), headPitch: [{ f: 0, v: -25 }],
    "L.hipPitch": [{ f: 0, v: 55 }, { f: 7, v: -55, ease: "sine" }, { f: 14, v: 55, ease: "sine" }],
    "R.hipPitch": [{ f: 0, v: -55 }, { f: 7, v: 55, ease: "sine" }, { f: 14, v: -55, ease: "sine" }],
  },
});
// ---- story clips: every pose snaps in 2-4 frames and holds (no idle motion) ----
clips.add("punchR", { tracks: { "R.shoulderPitch": [{ f: 0, v: 0 }, { f: 2, v: 96, ease: "snap" }, { f: 4, v: 92 }], "R.shoulderRoll": [{ f: 0, v: 0 }, { f: 2, v: 6, ease: "snap" }], "L.shoulderPitch": [{ f: 0, v: 0 }, { f: 2, v: -26, ease: "snap" }], torsoPitch: [{ f: 0, v: 0 }, { f: 2, v: 9, ease: "snap" }] } });
clips.add("punchL", { tracks: { "L.shoulderPitch": [{ f: 0, v: 0 }, { f: 2, v: 100, ease: "snap" }, { f: 4, v: 95 }], "L.shoulderRoll": [{ f: 0, v: 0 }, { f: 2, v: 10, ease: "snap" }], "R.shoulderPitch": [{ f: 0, v: 0 }, { f: 2, v: -26, ease: "snap" }], torsoPitch: [{ f: 0, v: 0 }, { f: 2, v: 10, ease: "snap" }] } });
clips.add("swingL", { tracks: { "L.shoulderPitch": [{ f: 0, v: 0 }, { f: 2, v: 104, ease: "snap" }, { f: 4, v: 98 }], "L.shoulderRoll": [{ f: 0, v: 0 }, { f: 2, v: 32, ease: "snap" }], "R.shoulderPitch": [{ f: 0, v: 0 }, { f: 2, v: -32, ease: "snap" }], torsoPitch: [{ f: 0, v: 0 }, { f: 2, v: 16, ease: "snap" }], "L.hipPitch": [{ f: 0, v: 0 }, { f: 2, v: 14, ease: "snap" }] } });
clips.add("windupR", { tracks: { "R.shoulderPitch": [{ f: 0, v: 0 }, { f: 3, v: -52, ease: "snap" }], "R.shoulderRoll": [{ f: 0, v: 0 }, { f: 3, v: 62, ease: "snap" }], "L.shoulderPitch": [{ f: 0, v: 0 }, { f: 3, v: 72, ease: "snap" }], "L.shoulderRoll": [{ f: 0, v: 0 }, { f: 3, v: 14, ease: "snap" }], torsoPitch: [{ f: 0, v: 0 }, { f: 3, v: -12, ease: "snap" }], headYaw: [{ f: 0, v: 0 }, { f: 3, v: -14, ease: "snap" }] } });
clips.add("hookR", { tracks: { "R.shoulderPitch": [{ f: 0, v: -20 }, { f: 2, v: 88, ease: "snap" }], "R.shoulderRoll": [{ f: 0, v: 55 }, { f: 2, v: 67, ease: "snap" }], "L.shoulderPitch": [{ f: 0, v: 20 }, { f: 2, v: -30, ease: "snap" }], torsoPitch: [{ f: 0, v: -8 }, { f: 2, v: 14, ease: "snap" }], torsoYaw: [{ f: 0, v: 0 }] } });
clips.add("pullR", { tracks: { "R.shoulderPitch": [{ f: 0, v: 96 }, { f: 5, v: 96 }, { f: 7, v: 28, ease: "snap" }], "L.shoulderPitch": [{ f: 0, v: 72 }, { f: 5, v: 72 }, { f: 7, v: 32, ease: "snap" }], "R.shoulderRoll": [{ f: 0, v: 0 }, { f: 7, v: 20, ease: "snap" }], "L.shoulderRoll": [{ f: 0, v: 0 }, { f: 7, v: 18, ease: "snap" }], torsoPitch: [{ f: 0, v: 8 }, { f: 5, v: 8 }, { f: 7, v: -14, ease: "snap" }] } });
clips.add("guardUp", { tracks: { ...both("shoulderPitch", [{ f: 0, v: 0 }, { f: 3, v: 86, ease: "snap" }]), ...both("shoulderRoll", [{ f: 0, v: 0 }, { f: 3, v: 14, ease: "snap" }]), torsoPitch: [{ f: 0, v: 0 }, { f: 3, v: 6, ease: "snap" }] } });
clips.add("knuckles", { tracks: { ...both("shoulderPitch", [{ f: 0, v: 0 }, { f: 3, v: 58, ease: "snap" }]), ...both("shoulderRoll", [{ f: 0, v: 0 }, { f: 3, v: 34, ease: "snap" }]), torsoPitch: [{ f: 0, v: 0 }, { f: 3, v: 8, ease: "snap" }], headPitch: [{ f: 0, v: 0 }, { f: 3, v: 8, ease: "snap" }] } });
clips.add("pockets", { tracks: { ...both("shoulderPitch", [{ f: 0, v: 0 }, { f: 2, v: -10, ease: "snap" }]), ...both("shoulderRoll", [{ f: 0, v: 0 }, { f: 2, v: 6, ease: "snap" }]) } });
clips.add("shrug", { tracks: { ...both("shoulderPitch", [{ f: 0, v: 0 }, { f: 2, v: 18, ease: "snap" }]), ...both("shoulderRoll", [{ f: 0, v: 0 }, { f: 2, v: 46, ease: "backOut" }]), headRoll: [{ f: 0, v: 0 }, { f: 2, v: 6, ease: "snap" }] } });
clips.add("openHand", { tracks: { ...both("shoulderPitch", [{ f: 0, v: 0 }, { f: 2, v: 48, ease: "snap" }]), ...both("shoulderRoll", [{ f: 0, v: 0 }, { f: 2, v: 64, ease: "snap" }]) } });
clips.add("pointR", { tracks: { "R.shoulderPitch": [{ f: 0, v: 0 }, { f: 2, v: 96, ease: "snap" }], "R.shoulderRoll": [{ f: 0, v: 0 }, { f: 2, v: 8, ease: "snap" }], torsoPitch: [{ f: 0, v: 0 }, { f: 2, v: 4, ease: "snap" }] } });
clips.add("laughBody", { tracks: { torsoPitch: [{ f: 0, v: 0 }, { f: 2, v: -11, ease: "snap" }], ...both("shoulderPitch", [{ f: 0, v: 0 }, { f: 2, v: 32, ease: "snap" }]), ...both("shoulderRoll", [{ f: 0, v: 0 }, { f: 2, v: 28, ease: "snap" }]), headPitch: [{ f: 0, v: 0 }, { f: 2, v: -10, ease: "snap" }] } });
clips.add("lookUp", { tracks: { headPitch: [{ f: 0, v: -20, ease: "snap" }, { f: 2, v: -20 }] } });
clips.add("cower", { tracks: { torsoPitch: [{ f: 0, v: 0 }, { f: 2, v: 16, ease: "snap" }], headPitch: [{ f: 0, v: 0 }, { f: 2, v: 12, ease: "snap" }], ...both("shoulderPitch", [{ f: 0, v: 0 }, { f: 2, v: 42, ease: "snap" }]) } });
clips.add("strain", { tracks: { torsoPitch: [{ f: 0, v: -16 }, { f: 2, v: -22, ease: "snap" }], ...both("shoulderPitch", [{ f: 0, v: 84 }, { f: 3, v: 94, ease: "snap" }]), ...both("shoulderRoll", [{ f: 0, v: 14 }]), "L.hipPitch": [{ f: 0, v: 22 }], "R.hipPitch": [{ f: 0, v: -18 }] } });
clips.add("cover", { tracks: { ...both("shoulderPitch", [{ f: 0, v: 0 }, { f: 2, v: 72, ease: "snap" }]), torsoPitch: [{ f: 0, v: 0 }, { f: 2, v: 10, ease: "snap" }], headPitch: [{ f: 0, v: 0 }, { f: 2, v: 8, ease: "snap" }] } });
clips.add("float", { tracks: { torsoPitch: [{ f: 0, v: 0 }, { f: 3, v: -34, ease: "snap" }], ...both("shoulderPitch", [{ f: 0, v: 0 }, { f: 3, v: 30, ease: "snap" }]), ...both("shoulderRoll", [{ f: 0, v: 0 }, { f: 3, v: 72, ease: "snap" }]), "L.hipPitch": [{ f: 0, v: 0 }, { f: 3, v: 22, ease: "snap" }], "R.hipPitch": [{ f: 0, v: 0 }, { f: 3, v: -18, ease: "snap" }] } });
clips.add("liftOff", { tracks: { rootY: [{ f: 0, v: 0 }, { f: 12, v: 1.2, ease: "easeOutQuad" }, { f: 60, v: 1.5, ease: "linear" }] } });
clips.add("launchUp", { tracks: { rootY: [{ f: 0, v: 0 }, { f: 18, v: 6, ease: "easeInQuad" }, { f: 60, v: 11, ease: "linear" }], torsoPitch: [{ f: 0, v: -30 }, { f: 4, v: -62, ease: "snap" }], ...both("shoulderPitch", [{ f: 0, v: 0 }, { f: 3, v: 150, ease: "snap" }]), ...both("shoulderRoll", [{ f: 0, v: 0 }, { f: 3, v: 26, ease: "snap" }]), "L.hipPitch": [{ f: 0, v: 0 }, { f: 3, v: -18, ease: "snap" }], "R.hipPitch": [{ f: 0, v: 0 }, { f: 3, v: 24, ease: "snap" }] } });
clips.add("rocketRise", { tracks: { rootY: [{ f: 0, v: 2 }, { f: 60, v: 12, ease: "linear" }], torsoPitch: [{ f: 0, v: -62 }], ...both("shoulderPitch", [{ f: 0, v: 150 }]), ...both("shoulderRoll", [{ f: 0, v: 26 }]), "L.hipPitch": [{ f: 0, v: -18 }], "R.hipPitch": [{ f: 0, v: 24 }] } });
clips.add("ready", { tracks: { ...both("shoulderPitch", [{ f: 0, v: 0 }, { f: 2, v: 42, ease: "snap" }]), ...both("shoulderRoll", [{ f: 0, v: 0 }, { f: 2, v: 22, ease: "snap" }]), "L.hipPitch": [{ f: 0, v: 0 }, { f: 2, v: 12, ease: "snap" }], "R.hipPitch": [{ f: 0, v: 0 }, { f: 2, v: -12, ease: "snap" }], torsoPitch: [{ f: 0, v: 0 }, { f: 2, v: 6, ease: "snap" }] } });

/** pose of a clip at local frame f (frames since the clip started). Pure and seekable. */
export const evalClip = (id: string, f: number): Pose => {
  const c = clips.get(id);
  const lf = c.loop && c.period ? ((f % c.period) + c.period) % c.period : f;
  const pose: Pose = {};
  for (const [name, keys] of Object.entries(c.tracks)) pose[name] = evalTrack(keys, lf);
  return pose;
};
