// Shot list for Negative One. Hard cuts every 29-60 frames (< 2 s) across all 4280 frames.
// Boundaries come from the edited voice timeline in production/timeline.json.
import { FPS, FRAMES, WORDS } from "./timeline";

export type SceneKey = "intro" | "leo" | "boyReveal" | "zeroWeak" | "refund" | "glitch" | "gym" | "marcus" | "lockers" | "fight" | "ending";

export type Shot = {
  f0: number;
  f1: number;
  scene: SceneKey;
  v: string;
  /** camera zoom multiplier applied on top of the slow push-in */
  zoom?: number;
  /** horizontal pan in px */
  pan?: number;
  /** vertical pan in px */
  panY?: number;
  /** add a whip-pan at the shot start */
  whip?: number;
  /** free-form label for debugging */
  note?: string;
};

type Def = [endSec: number, scene: SceneKey, v: string, opts?: Partial<Pick<Shot, "zoom" | "pan" | "panY" | "whip" | "note">>];

const DEFS: Def[] = [
  [1.30, "intro", "world", { zoom: 1.04, note: "In my world" }],
  [2.70, "intro", "floating", { zoom: 1.0, pan: -20, whip: 1 }],
  [4.54, "intro", "glowing", { zoom: 1.04 }],
  [5.62, "intro", "birthday", { zoom: 1.0, pan: 24 }],
  [7.00, "intro", "twelve", { zoom: 1.03 }],
  [8.90, "intro", "fifty", { zoom: 1.02, pan: -26 }],
  [10.16, "leo", "leo", { zoom: 1.03 }],
  [11.54, "leo", "lift", { zoom: 1.05 }],
  [13.40, "leo", "flip", { zoom: 1.0, pan: 18 }],
  [14.80, "boyReveal", "got", { zoom: 1.02 }],
  [16.70, "boyReveal", "negative", { zoom: 1.05 }],
  [18.60, "boyReveal", "notZero", { zoom: 1.02 }],
  [20.30, "zeroWeak", "weak", { zoom: 1.03 }],
  [21.95, "refund", "system", { zoom: 1.02 }],
  [23.25, "refund", "arms", { zoom: 1.06, pan: 20 }],
  [24.33, "refund", "receipt", { zoom: 1.02 }],
  [25.60, "glitch", "class", { zoom: 1.03 }],
  [27.20, "glitch", "visual", { zoom: 1.06 }],
  [28.90, "gym", "wide", { zoom: 1.02, pan: -20 }],
  [30.60, "gym", "punch", { zoom: 1.05, panY: 30 }],
  [32.20, "gym", "noSwing", { zoom: 1.02 }],
  [33.70, "gym", "heavier", { zoom: 1.04 }],
  [35.70, "gym", "bolted", { zoom: 1.03 }],
  [37.20, "gym", "coach", { zoom: 1.04, pan: 24 }],
  [38.90, "gym", "coachPull", { zoom: 1.06, pan: -12 }],
  [40.30, "gym", "dodgeball", { zoom: 1.04 }],
  [41.60, "marcus", "target", { zoom: 1.0, whip: -1 }],
  [43.40, "marcus", "loom", { zoom: 1.04, panY: 30 }],
  [44.95, "marcus", "red88", { zoom: 1.06 }],
  [46.70, "marcus", "forehead", { zoom: 1.04, pan: -20 }],
  [48.30, "lockers", "shove", { zoom: 1.03 }],
  [49.90, "lockers", "slam", { zoom: 1.06, pan: 24 }],
  [51.40, "lockers", "flash", { zoom: 1.03 }],
  [52.90, "fight", "poster", { zoom: 1.02 }],
  [54.50, "fight", "courtyard", { zoom: 1.0, whip: 1 }],
  [56.20, "fight", "circle", { zoom: 1.05 }],
  [57.15, "fight", "enter", { zoom: 1.02, pan: -20 }],
  [58.95, "fight", "knuckles", { zoom: 1.06, panY: 26 }],
  [60.40, "fight", "laugh", { zoom: 1.03 }],
  [62.20, "fight", "onePercent", { zoom: 1.04, pan: 18 }],
  [63.90, "fight", "percent", { zoom: 1.06, panY: 24 }],
  [64.70, "fight", "bell", { zoom: 1.02 }],
  [66.30, "fight", "guard", { zoom: 1.03, pan: -18 }],
  [67.90, "fight", "stats", { zoom: 1.05 }],
  [69.85, "fight", "windup", { zoom: 1.03, pan: 18 }],
  [71.70, "fight", "hook", { zoom: 1.05, pan: -22 }],
  [73.30, "fight", "eyes", { zoom: 1.08 }],
  [74.85, "fight", "swing", { zoom: 1.03, pan: 20 }],
  [76.60, "fight", "miss", { zoom: 1.04, pan: -18 }],
  [78.60, "fight", "wait", { zoom: 1.05 }],
  [80.10, "fight", "air", { zoom: 1.04, pan: 16 }],
  [81.85, "fight", "space", { zoom: 1.07, pan: -14 }],
  [83.80, "fight", "chest", { zoom: 1.04 }],
  [84.42, "fight", "something", { zoom: 1.07 }],
  [85.90, "fight", "snapped", { zoom: 1.04, whip: 0 }],
  [87.80, "fight", "negative", { zoom: 1.03 }],
  [89.20, "fight", "meant", { zoom: 1.05, pan: -18 }],
  [90.40, "fight", "inverted", { zoom: 1.05 }],
  [92.20, "fight", "every", { zoom: 1.03, pan: 18 }],
  [93.70, "fight", "pull", { zoom: 1.02 }],
  [95.60, "fight", "pulling", { zoom: 1.05, pan: -20 }],
  [97.60, "ending", "88", { zoom: 1.05 }],
  [99.20, "ending", "once", { zoom: 1.04, pan: 16 }],
  [100.70, "ending", "twice", { zoom: 1.06, pan: -16 }],
  [102.40, "ending", "lift", { zoom: 1.03 }],
  [103.90, "ending", "nopunch", { zoom: 1.04, pan: 16 }],
  [105.50, "ending", "grab", { zoom: 1.03, pan: -18 }],
  [107.00, "ending", "yank", { zoom: 1.05, whip: 1 }],
  [108.60, "ending", "sideways", { zoom: 1.06, whip: 1 }],
  [110.20, "ending", "launch", { zoom: 1.04 }],
  [111.30, "ending", "rocket", { zoom: 1.02, panY: -24 }],
  [113.30, "ending", "skylight", { zoom: 1.0, panY: 22 }],
  [114.90, "ending", "clouds", { zoom: 1.04, pan: -12 }],
  [116.70, "ending", "silent", { zoom: 1.02, whip: -1 }],
  [118.40, "ending", "silentClose", { zoom: 1.05, pan: 18 }],
  [120.10, "ending", "expelled", { zoom: 1.03 }],
  [121.90, "ending", "instead", { zoom: 1.04, pan: -16 }],
  [123.60, "ending", "flicker", { zoom: 1.06 }],
  [125.40, "ending", "minus", { zoom: 1.07, panY: 10 }],
  [127.20, "ending", "crack", { zoom: 1.08 }],
  [128.60, "ending", "peel", { zoom: 1.05, pan: 14 }],
  [130.20, "ending", "behind", { zoom: 1.02 }],
  [131.90, "ending", "hundred", { zoom: 1.05, pan: -14 }],
  [133.80, "ending", "symbol", { zoom: 1.03 }],
  [135.40, "ending", "teachers", { zoom: 1.04, pan: 16 }],
  [137.10, "ending", "radiance", { zoom: 1.06, pan: -14 }],
  [138.70, "ending", "roofCut", { zoom: 1.0, whip: 1 }],
  [140.40, "ending", "roofScream", { zoom: 1.04, pan: 14 }],
  [141.70, "ending", "finale", { zoom: 1.06 }],
  [142.667, "ending", "title", { zoom: 1.02 }],
];

export const SHOTS: Shot[] = (() => {
  const out: Shot[] = [];
  let prev = 0;
  for (const [endSec, scene, v, opts] of DEFS) {
    const f1 = out.length === DEFS.length - 1 ? FRAMES : Math.round(endSec * FPS);
    out.push({ f0: prev, f1, scene, v, ...(opts ?? {}) });
    prev = f1;
  }
  return out;
})();

export const shotAt = (frame: number): { shot: Shot; index: number } => {
  for (let i = 0; i < SHOTS.length; i++) {
    if (frame >= SHOTS[i].f0 && frame < SHOTS[i].f1) return { shot: SHOTS[i], index: i };
  }
  return { shot: SHOTS[SHOTS.length - 1], index: SHOTS.length - 1 };
};

/** Global impact windows in frames (master timeline). */
export const IMPACTS = {
  snapped: { start: Math.round(WORDS[239].t * FPS), len: 6, mode: "bw" as const },
  launch: { start: Math.round(WORDS[293].t * FPS), len: 6, mode: "invert" as const },
  skylight: { start: Math.round(WORDS[305].t * FPS), len: 5, mode: "flash" as const },
  symbol: { start: Math.round(WORDS[347].t * FPS), len: 5, mode: "flash" as const },
  titleBoom: { start: Math.round(WORDS[376].t * FPS), len: 8, mode: "shake" as const },
};
