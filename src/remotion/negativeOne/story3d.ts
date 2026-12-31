// Builds the complete 90-shot 3D story for Negative One from the school/fight/ending builders.
import { SHOTS } from "./shots";
import { CAST3D, type Overlay } from "./story3dCore";
import { SCHOOL } from "./story3dSchool";
import { FIGHT } from "./story3dFight";
import { ENDING } from "./story3dEnding";

const BUILDERS: Record<string, (d: any) => { shot: any; overlay?: Overlay }> = { ...SCHOOL, ...FIGHT, ...ENDING };

const shots: any[] = [];
const overlays: (Overlay | undefined)[] = [];
const starts: number[] = [];
let total = 0;

for (const d of SHOTS) {
  const key = d.scene + ":" + d.v;
  const fn = BUILDERS[key];
  if (!fn) throw new Error(`No 3D builder for shot "${key}"`);
  const built = fn(d);
  if (built.shot.id !== key) throw new Error(`Shot id mismatch: ${built.shot.id} vs ${key}`);
  shots.push(built.shot);
  overlays.push(built.overlay);
  starts.push(total);
  total += built.shot.frames;
}

if (total !== 4280) throw new Error(`3D story length is ${total}, expected 4280`);

/** Ready for the engine's `reel` program. */
export const STORY3D = { fps: 30 as const, width: 1080, height: 1920, cast: CAST3D, shots };

/** Overlay for the current global frame (pure function of the frame). */
export const overlayAt = (frame: number): { overlay?: Overlay; index: number; start: number; end: number } => {
  let i = starts.length - 1;
  while (i > 0 && starts[i] > frame) i--;
  const s = starts[i];
  return { overlay: overlays[i], index: i, start: s, end: s + shots[i].frames };
};

export const STORY_SHOTS = shots;
export const STORY_STARTS = starts;
