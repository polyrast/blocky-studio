import json
d=json.load(open("production/timeline.json"))
out=["// Generated from production/timeline.json by production/gen_timeline_ts.py",
     "export const FPS = 30;",
     f"export const FRAMES = {d['frames']};",
     f"export const DURATION = {d['duration']};",
     "export type Word = { w: string; t: number; end: number };",
     "export const WORDS: Word[] = " + json.dumps(d["words"], ensure_ascii=False) + ";",
     "export const W = (i: number) => WORDS[i].t;",
     "export const WE = (i: number) => WORDS[i].end;",
     "export const F = (sec: number) => Math.round(sec * FPS);",
     ""]
open("src/remotion/negativeOne/timeline.ts","w").write("\n".join(out))
print("wrote timeline.ts")
