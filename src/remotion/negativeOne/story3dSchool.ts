// School-side 3D shots: town, Leo, reveal, refund, glitch, gym, Marcus, lockers.
import { TOWN, TOWN_WARM, TOWN_RED, TOWN_BLUE, TOWN_DARK, ROOM, SEWER, SEWER_COLD, GYM, GYM_DARK, LOCKERS, LOCKERS_RED, A, cam, sh, rumble, crowd, finalize, type Overlay } from "./story3dCore";
import type { Shot } from "./shots";

type Built = { shot: any; overlay?: Overlay };
type B = (d: Shot) => Built;

export const SCHOOL: Record<string, B> = {
  // ============================================================ INTRO / TOWN
  "intro:world": (d) => {
    const f = d.f1 - d.f0;
    const overlay: Overlay = { top: "A STRENGTH NUMBER", sub: "FLOATING ABOVE EVERY HEAD" };
    return finalize(d.scene + ":" + d.v, f, TOWN, {
      shadow: { focus: [0, 3, -8], extent: 34 },
      actors: [
        A({ c: "boy", x: -1.6, z: 3.4, yaw: 0, face: "bigHappy", faces: [[Math.round(f * 0.6), "bigHappy"]], clips: [[0, "lookUp"]] }, f),
        A({ c: "kid12", x: -5.2, z: -3.6, yaw: 12, face: "happyArcs", talk: false }, f),
        A({ c: "kid50", x: 2.1, z: -5.2, yaw: 0, face: "dotSmile" }, f),
        A({ c: "kid34", x: 5.6, z: -3.2, yaw: -10, face: "bigHappy" }, f),
      ],
      camera: cam([0.6, 7.2, 23], [0, 4.6, -2.5], f, { push: 0.13, fov: 46, orbit: 4 }),
      crowds: [crowd(10, [-11, -15, 11, -8], { seed: 4, mood: "calm", cheer: 0.2 }), crowd(4, [-9, -7, -6, -6], { seed: 6, mood: "calm" })],
      vfx: [],
    }, overlay);
  },
  "intro:floating": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, TOWN_WARM, {
      shadow: { focus: [0, 3, -1], extent: 18 },
      actors: [
        A({ c: "kid12", x: -2.7, z: 0.1, yaw: 12, face: "bigHappy", faces: [[0, "bigHappy"], [Math.round(f * 0.55), "dotSmile"]], talk: false }, f),
        A({ c: "kid50b", x: 0.1, z: 0.0, yaw: 0, face: "mouthSmall", faces: [[0, "mouthSmall"], [Math.round(f * 0.55), "bigHappy"]] }, f),
        A({ c: "kid34", x: 2.8, z: 0.2, yaw: -12, face: "happyArcs", talk: false }, f),
      ],
      camera: cam([0.2, 4.7, 12.8], [0, 4.4, 0], f, { push: 0.12, orbit: 6 }),
      vfx: [{ type: "energy", pos: [0.1, 6.3, 0], radius: 2.0, color: "#ffe27a", n: 6, start: 2 }],
      crowds: [crowd(6, [-9, -7, 9, -3.5], { seed: 9, mood: "calm" })],
    }, { top: "EVERYONE GETS ONE", sub: "ON THEIR 10TH BIRTHDAY" });
  },
  "intro:glowing": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, TOWN_WARM, {
      shadow: { focus: [0, 3, 0], extent: 14 },
      actors: [A({ c: "kid12", x: 0, z: 0.2, yaw: 0, face: "mouthSmall", faces: [[0, "mouthSmall"], [Math.round(f * 0.55), "bigHappy"]], clips: [[0, "lookUp"]], talk: false }, f)],
      camera: cam([0.7, 4.9, 8.6], [0, 4.9, 0.2], f, { push: 0.09, orbit: 8 }),
      vfx: [{ type: "energy", pos: [0, 6.4, 0.2], radius: 2.0, color: "#ffd75e", n: 9, start: 0 }, { type: "burst", pos: [0, 6.4, 0], start: 2, dur: 18, size: 4.4, color: "#ffe8a0" }],
      crowds: [],
    }, { top: "LEVEL 12", sub: "GLOWING ABOVE THEIR HEAD" });
  },
  "intro:birthday": (d) => {
    const f = d.f1 - d.f0;
    const balloons: any[] = [];
    for (const [x, y, z, c] of [[-2.6, 7.4, -1.2, "#e4523c"], [2.7, 7.8, -1.4, "#ffd05e"], [-3.3, 8.6, -2.6, "#4a9f8a"], [3.4, 8.4, -2.8, "#7a5a9c"]] as const) {
      balloons.push({ shape: "cyl", pos: [x, y - 0.9, z], size: [0.03, 2.2], color: "#f2eadc" });
      balloons.push({ shape: "cyl", pos: [x, y, z], size: [0.62, 0.9], color: c, glow: 0.15 });
    }
    // birthday cake on a crate in front of the bakery
    balloons.push({ shape: "cyl", pos: [0.9, 1.0, 0.5], size: [1.1, 0.6], color: "#f4ead8" });
    balloons.push({ shape: "cyl", pos: [0.9, 1.5, 0.5], size: [0.85, 0.45], color: "#e88aa0" });
    balloons.push({ shape: "cyl", pos: [0.9, 2.0, 0.5], size: [0.08, 0.55], color: "#ffd75e", glow: 0.6 });
    return finalize(d.scene + ":" + d.v, f, TOWN_WARM, {
      shadow: { focus: [0, 3, 0], extent: 16 },
      actors: [A({ c: "boy", x: -0.9, z: 1.2, yaw: 0, scale: 0.95, face: "bigHappy", faces: [[0, "bigHappy"], [Math.round(f * 0.62), "worried"]], clips: [[0, "lookUp"]], talk: true }, f)],
      camera: cam([0.2, 4.6, 12.4], [0, 4.3, 0.6], f, { push: 0.12, orbit: -5 }),
      vfx: [{ type: "props", items: balloons }],
      crowds: [crowd(5, [-8, -7, 8, -3], { seed: 12, mood: "calm", cheer: 0.2 })],
    }, { top: "HAPPY 10TH BIRTHDAY", sub: "CAKE · BALLOONS · BIG DAY" });
  },
  "intro:twelve": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, TOWN, {
      shadow: { focus: [0, 3, 0], extent: 16 },
      actors: [
        A({ c: "kid12", x: -2.1, z: 0.2, yaw: 10, face: "happyArcs", faces: [[0, "happyArcs"], [Math.round(f * 0.55), "bigHappy"]], talk: false }, f),
        A({ c: "kid12b", x: 2.2, z: 0.0, yaw: -10, face: "dotSmile", faces: [[0, "dotSmile"], [Math.round(f * 0.55), "laugh"]], talk: false }, f),
      ],
      camera: cam([0, 4.6, 13.4], [0, 4.4, 0], f, { push: 0.11, orbit: -6 }),
      crowds: [crowd(5, [-8, -7, 8, -3.5], { seed: 15, mood: "calm" })],
      vfx: [{ type: "burst", pos: [-2.1, 6.8, 0], start: 4, dur: 18, size: 2.4, color: "#ffe27a" }],
    }, { top: "MOST KIDS: 12", sub: "A NICE NORMAL NUMBER" });
  },
  "intro:fifty": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, TOWN_WARM, {
      shadow: { focus: [0, 3, 0], extent: 20 },
      actors: [
        A({ c: "kid50", x: -3.0, z: 0.1, yaw: 14, face: "bigHappy", talk: false }, f),
        A({ c: "kid50b", x: 0.1, z: 0.0, yaw: 0, face: "mouthSmall", faces: [[0, "mouthSmall"], [Math.round(f * 0.5), "bigHappy"]], clips: [[2, "armsUp"]], talk: false }, f),
        A({ c: "kid50", x: 3.1, z: 0.2, yaw: -14, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.55), "bigHappy"]] }, f),
      ],
      camera: cam([0.1, 4.9, 15.5], [0, 4.7, 0], f, { push: 0.13, orbit: 6 }),
      crowds: [crowd(8, [-10, -9, 10, -4], { seed: 18, mood: "ooh" })],
      vfx: [{ type: "energy", pos: [0.1, 7.0, -1.2], radius: 3.2, color: "#8fd3ff", n: 8, start: 0 }],
    }, { top: "VARSITY KIDS: 50", sub: "BIG NUMBERS · BIG ENERGY" });
  },

  // ============================================================ LEO
  "leo:leo": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, TOWN_WARM, {
      shadow: { focus: [0, 3, 0], extent: 16 },
      actors: [A({ c: "leo", x: 0.2, z: 0.3, yaw: 4, face: "bigHappy", faces: [[0, "bigHappy"], [Math.round(f * 0.55), "smug"]], clips: [[2, "wave"]], talk: true }, f)],
      camera: cam([0.4, 4.6, 11.0], [0.2, 4.6, 0.3], f, { push: 0.12, orbit: 5 }),
      crowds: [crowd(6, [-8, -7, 8, -3.5], { seed: 21, mood: "calm" })],
      vfx: [],
    }, { top: "LEO", sub: "LV 34 · BEST FRIEND" });
  },
  "leo:lift": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, TOWN_WARM, {
      shadow: { focus: [1, 3, 0], extent: 16 },
      actors: [A({ c: "leo", x: -1.6, z: 0.3, yaw: 14, face: "grittedAngry", faces: [[0, "grittedAngry"], [Math.round(f * 0.6), "bigHappy"]], clips: [[0, "castUpBoth"]], talk: true }, f)],
      camera: cam([0.2, 4.2, 12.6], [0.2, 4.8, 0], f, { push: 0.12, orbit: -5 }),
      vfx: [{ type: "picnicTable", pos: [1.3, 0, 0], rot: 72, lift: 1 }],
      crowds: [crowd(6, [-8, -7, 8, -3.5], { seed: 23, mood: "ooh", cheer: 0.4 })],
    }, { top: "LIFTS EASY", sub: "A WHOLE PICNIC TABLE" });
  },
  "leo:flip": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, TOWN_WARM, {
      shadow: { focus: [1, 3, 0], extent: 18 },
      actors: [A({ c: "leo", x: -2.2, z: 0.4, yaw: 28, face: "grittedAngry", faces: [[0, "grittedAngry"], [Math.round(f * 0.25), "bigHappy"], [Math.round(f * 0.72), "scream"]], clips: [[0, "castUpBoth"]], talk: false }, f)],
      camera: cam([0.4, 2.3, 12.0], [0.6, 4.4, 0], f, { push: 0.1, orbit: 12, fov: 48, shake: [sh(24, 0.7, 12)] }),
      vfx: [
        { type: "picnicTable", pos: [1.6, 0, 0.2], rot: 40, lift: 1, flip: 1, broken: 1 },
        { type: "burst", pos: [1.6, 1.6, 0.2], start: 24, dur: 16, size: 5, color: "#ffe27a" },
        { type: "shockwave", pos: [1.6, 2.0, 0.2], start: 24, dur: 18, size: 6, color: "#ffe8a0" },
        { type: "dust", pos: [1.6, 0.2, 0.2], start: 22, dur: 28, spread: 4, count: 18 },
      ],
      crowds: [crowd(8, [-9, -7, 9, -3.8], { seed: 25, mood: "ooh", cheer: 0.35 })],
    }, { shout: "FLIP!", shoutColor: "#ffd75e", top: "ONE TRY", sub: "THE TABLE LOST" });
  },

  // ============================================================ BOY REVEAL
  "boyReveal:got": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, ROOM, {
      actors: [A({ c: "boy", x: -0.6, z: 0.4, yaw: 0, tag: "?", tagColor: "#ffd75e", face: "worried", faces: [[0, "worried"], [Math.round(f * 0.5), "blank"], [Math.round(f * 0.8), "worried"]], clips: [[0, "shrug"]], talk: true }, f)],
      camera: cam([0.2, 4.4, 11.2], [-0.4, 4.4, 0.3], f, { push: 0.12, orbit: -6 }),
      vfx: [{ type: "burst", pos: [-0.6, 6.9, 0.2], start: 2, dur: 22, size: 2.6, color: "#ffd75e" }],
      crowds: [],
    }, { top: "I GOT...", sub: "NOTHING YET. JUST A QUESTION MARK." });
  },
  "boyReveal:negative": (d) => {
    const f = d.f1 - d.f0;
    const hit = Math.round(f * 0.28);
    return finalize(d.scene + ":" + d.v, f, TOWN_RED, {
      shadow: { focus: [0, 3, 0], extent: 16 },
      actors: [A({ c: "boy", x: 0, z: 0.5, yaw: 0, face: "hollowShock", faces: [[0, "hollowShock"], [Math.round(f * 0.42), "scream"], [Math.round(f * 0.75), "worried"]], talk: true }, f)],
      camera: cam([0.3, 3.4, 10.8], [0, 4.9, 0.3], f, { push: 0.12, orbit: -8, shake: [sh(hit, 0.8, 14)] }),
      vfx: [
        { type: "number", pos: [0, 8.0, -1.2], text: "-1", color: "#ff5160", glow: "#ff2038", size: 3.6, jitter: true, start: 0 },
        { type: "shockwave", pos: [0, 7.6, -1], start: hit, dur: 18, size: 7, color: "#ff9aa8" },
        { type: "burst", pos: [0, 8.0, -1], start: hit, dur: 14, size: 6, color: "#ffd75e", gain: 1.8 },
        { type: "energy", pos: [0, 7.4, -0.8], radius: 2.6, color: "#ff5160", n: 9, start: hit },
        { type: "dust", pos: [0, 0.2, 0.5], start: hit + 2, dur: 26, spread: 3, color: "#ff8d9e", count: 12 },
      ],
      crowds: [crowd(5, [-8, -7, 8, -3.8], { seed: 31, mood: "ooh" })],
    }, { shout: "NEGATIVE ONE", shoutColor: "#ff6172", top: "NEGATIVE ONE", sub: "NOT WHAT ANYONE EXPECTED" });
  },
  "boyReveal:notZero": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, TOWN_BLUE, {
      shadow: { focus: [0, 3, 0], extent: 18 },
      actors: [
        A({ c: "zeroKid", x: -2.2, z: 0.4, yaw: 12, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "worried"]], talk: false }, f),
        A({ c: "boy", x: 2.2, z: 0.4, yaw: -12, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "smug"]], talk: true }, f),
      ],
      camera: cam([0, 4.5, 13.2], [0, 4.5, 0], f, { push: 0.11, orbit: 5 }),
      vfx: [{ type: "energy", pos: [2.2, 6.5, 0], radius: 1.8, color: "#ff5160", n: 5, start: 0 }],
      crowds: [crowd(5, [-8, -7, 8, -3.6], { seed: 33, mood: "calm" })],
    }, { top: "NOT ZERO", sub: "ZERO = JUST WEAK", chips: ["ZERO: JUST WEAK", "NEGATIVE ONE: A REFUND"] });
  },

  // ============================================================ ZERO WEAK
  "zeroWeak:weak": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, TOWN_BLUE, {
      shadow: { focus: [0, 3, 0], extent: 14 },
      actors: [A({ c: "zeroKid", x: 0, z: 0.4, yaw: 0, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.52), "worried"]], clips: [[0, "shrug"]], talk: false }, f)],
      camera: cam([0, 4.5, 11.0], [0, 4.4, 0.3], f, { push: 0.12, orbit: -7 }),
      crowds: [crowd(4, [-8, -7, 8, -4], { seed: 35, mood: "calm" })],
      vfx: [{ type: "dust", pos: [0, 0.2, 0.4], start: 4, dur: 26, spread: 1.6, count: 8, opacity: 0.35, color: "#c8d4e6" }],
    }, { top: "ZERO MEANS", sub: "JUST WEAK" });
  },

  // ============================================================ REFUND AUDIT (sewer)
  "refund:system": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, SEWER, {
      shadow: { focus: [0, 3, 0], extent: 16 },
      actors: [A({ c: "boy", x: 0.9, z: 0.4, yaw: 0, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "smug"]], clips: [[0, "shrug"]], talk: true }, f)],
      camera: cam([1.8, 3.9, 12.0], [0.4, 4.4, 0.2], f, { push: 0.12, orbit: 10, fov: 44 }),
      vfx: [
        { type: "energy", pos: [0.9, 4.4, 0.4], radius: 2.8, color: "#6ff2e2", n: 8, start: 0 },
        { type: "shockwave", pos: [0.9, 4.4, 0.3], start: 0, dur: 20, size: 7, color: "#6ff2e2" },
      ],
      crowds: [],
    }, { top: "SYSTEM AUDIT", sub: "SCANNING ARMS... VALUE: -1", stats: [{ k: "SCAN", v: "ARMS", c: "#6ff2e2" }, { k: "VALUE", v: "-1", c: "#ff6172" }, { k: "OWED", v: "1 REFUND", c: "#ffd75e" }] });
  },
  "refund:arms": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, SEWER, {
      shadow: { focus: [0, 3, 0], extent: 14 },
      actors: [A({ c: "boy", x: 0.6, z: 0.4, yaw: 0, face: "worried", faces: [[Math.round(f * 0.42), "deadpan"], [Math.round(f * 0.72), "smug"]], clips: [[0, "openHand"]], talk: true }, f)],
      camera: cam([1.6, 4.0, 9.0], [0.5, 4.4, 0.2], f, { push: 0.1, orbit: -14, fov: 43 }),
      vfx: [
        { type: "energy", pos: [0.6, 4.0, 0.4], radius: 2.2, color: "#6ff2e2", n: 7, start: 0 },
        { type: "burst", pos: [0.6, 3.6, 0.5], start: 6, dur: 16, size: 2.8, color: "#6ff2e2" },
      ],
      crowds: [],
    }, { top: "SCAN: ARMS", sub: "VALUE: -1", stats: [{ k: "SCANNED", v: "ARMS", c: "#6ff2e2" }, { k: "VALUE", v: "-1", c: "#ff6172" }] });
  },
  "refund:receipt": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, SEWER, {
      shadow: { focus: [0, 3, 0], extent: 16 },
      actors: [A({ c: "boy", x: -1.9, z: 1.0, yaw: 16, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.55), "bigHappy"]], clips: [[0, "shrug"]], talk: true }, f)],
      camera: cam([0.7, 4.2, 12.4], [0.3, 4.6, 0], f, { push: 0.11, orbit: 7, fov: 45 }),
      vfx: [
        { type: "number", pos: [1.2, 7.6, -1.2], text: "REFUND", color: "#fff4d8", glow: "#ffd75e", size: 2.8, rotate: -2, start: 0 },
        { type: "burst", pos: [1.2, 6.4, -1], start: 4, dur: 20, size: 4, color: "#ffd75e" },
        { type: "dust", pos: [1.2, 0.3, 0], start: 4, dur: 26, spread: 2.4, color: "#ffe8a0", count: 10 },
      ],
      crowds: [],
    }, { top: "OWED TO: ME", sub: "1 REFUND · -1 STRENGTH", stats: [{ k: "REFUND", v: "OWED", c: "#ffd75e" }, { k: "STRENGTH", v: "-1", c: "#ff6172" }] });
  },

  // ============================================================ GLITCH / CLASS
  "glitch:class": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, TOWN, {
      shadow: { focus: [0, 3, 0], extent: 20 },
      actors: [
        A({ c: "boy", x: -2.6, z: 0.6, yaw: 8, face: "worried", faces: [[0, "worried"], [Math.round(f * 0.55), "deadpan"]], talk: false }, f),
        A({ c: "kid34", x: 0.5, z: 0.2, yaw: 4, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "smug"]], talk: false }, f),
        A({ c: "kid50", x: 3.3, z: 0.4, yaw: -8, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.55), "deadpan"]], talk: false }, f),
      ],
      camera: cam([0.2, 4.7, 14.6], [0.2, 4.5, 0], f, { push: 0.1, orbit: -5 }),
      crowds: [crowd(7, [-11, -9, 11, -4.5], { seed: 41, mood: "ooh" })],
      vfx: [{ type: "dust", pos: [-2.6, 0.3, 0.6], start: 0, dur: 30, spread: 1.8, count: 8, opacity: 0.35, color: "#bfe6ff" }],
    }, { top: "JUST A VISUAL GLITCH?", sub: "THAT'S WHAT EVERYONE THOUGHT" });
  },
  "glitch:visual": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, TOWN_BLUE, {
      shadow: { focus: [0, 3, 0], extent: 16 },
      actors: [A({ c: "boy", x: 0, z: 0.5, yaw: 0, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.4), "smug"], [Math.round(f * 0.75), "worried"]], clips: [[0, "lookUp"]], talk: true }, f)],
      camera: cam([0.2, 3.3, 10.2], [0, 4.9, 0.2], f, { push: 0.13, orbit: 8, shake: [rumble(0, f)] }),
      vfx: [
        { type: "number", pos: [0, 8.1, -1.2], text: "-1", color: "#ff5160", glow: "#ff2038", size: 3.6, jitter: true, start: 0 },
        { type: "energy", pos: [0, 7.6, -1], radius: 2.8, color: "#4ee6ff", n: 10, start: 0 },
        { type: "burst", pos: [0, 8.0, -1], start: Math.round(f * 0.5), dur: 16, size: 5, color: "#8fd3ff" },
        { type: "shockwave", pos: [0, 7.8, -1], start: 4, dur: 20, size: 7, color: "#4ee6ff" },
      ],
      crowds: [],
    }, { shout: "VISUAL GLITCH?", shoutColor: "#bfe6ff", top: "VISUAL GLITCH?", sub: "OR SOMETHING ELSE?" });
  },

  // ============================================================ GYM
  "gym:wide": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, GYM, {
      actors: [
        A({ c: "boy", x: -2.0, z: 0.6, yaw: 8, face: "worried", faces: [[0, "worried"], [Math.round(f * 0.55), "neutralTalk"]], talk: true }, f),
        A({ c: "coach", x: -4.4, z: 1.4, yaw: 24, face: "angryTalk", faces: [[0, "angryTalk"], [Math.round(f * 0.55), "neutralTalk"]], talk: false }, f),
      ],
      camera: cam([0.2, 5.2, 18.5], [0, 4.4, 0], f, { push: 0.1, orbit: 5 }),
      vfx: [{ type: "punchbag", pos: [2.6, 0.3], drop: 0, stretch: 0, swing: 0 }],
      crowds: [crowd(5, [-9, -10, 9, -6], { palette: "water", seed: 47, mood: "calm" })],
    }, { top: "GYM CLASS", sub: "HANGING BAG · 25 KG" });
  },
  "gym:punch": (d) => {
    const f = d.f1 - d.f0, hit = 8;
    return finalize(d.scene + ":" + d.v, f, GYM, {
      actors: [A({ c: "boy", x: -1.6, z: 0.6, yaw: 78, face: "grittedAngry", faces: [[0, "grittedAngry"], [hit + 4, "blank"], [Math.round(f * 0.7), "hollowShock"]], clips: [[0, "punchR"]], talk: false }, f)],
      camera: cam([0.3, 2.7, 10.2], [1.0, 4.3, 0.2], f, { push: 0.08, orbit: -10, fov: 46, shake: [sh(hit, 0.9, 14)] }),
      vfx: [
        { type: "punchbag", pos: [2.6, 0.3], drop: 0, stretch: 0, swing: 0 },
        { type: "burst", pos: [2.45, 3.6, 0.5], start: hit, dur: 14, size: 5.2, color: "#fff2b0" },
        { type: "shockwave", pos: [2.45, 3.6, 0.5], start: hit, dur: 16, size: 5.0, color: "#fff6d8" },
        { type: "dust", pos: [2.3, 0.2, 0.3], start: hit, dur: 24, spread: 2.2, count: 10 },
      ],
      crowds: [],
    }, { shout: "PUNCH!", shoutColor: "#ffd75e", top: "PUNCH!", sub: "DIRECT HIT" });
  },
  "gym:noSwing": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, GYM, {
      actors: [A({ c: "boy", x: -2.0, z: 0.5, yaw: 20, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "worried"]], talk: true }, f)],
      camera: cam([0.4, 4.4, 12.8], [0.5, 4.6, 0], f, { push: 0.11, orbit: 6 }),
      vfx: [
        { type: "punchbag", pos: [2.4, 0.2], drop: 0, stretch: 0, swing: 0 },
        { type: "energy", pos: [2.4, 7.6, 0.2], radius: 1.4, color: "#bfe6ff", n: 5, start: 0 },
      ],
      crowds: [crowd(4, [-9, -10, 9, -6], { palette: "water", seed: 49, mood: "calm" })],
    }, { top: "SWING: 0°", sub: "DIDN'T SWING BACK", stats: [{ k: "SWING", v: "0°", c: "#bfe6ff" }, { k: "MASS", v: "+25 KG", c: "#ff6172" }] });
  },
  "gym:heavier": (d) => {
    const f = d.f1 - d.f0, hit = 6;
    return finalize(d.scene + ":" + d.v, f, GYM, {
      actors: [A({ c: "boy", x: -2.8, z: 0.6, yaw: 16, face: "hollowShock", faces: [[0, "hollowShock"], [Math.round(f * 0.55), "blank"]], talk: true }, f)],
      camera: cam([-0.4, 3.0, 12.6], [0.8, 4.6, 0], f, { push: 0.1, orbit: -6, shake: [sh(hit, 0.7, 14)] }),
      vfx: [
        { type: "punchbag", pos: [2.2, 0.2], drop: 1.9, stretch: 1.4, cracks: 1, swing: 0 },
        { type: "shockwave", pos: [2.2, 0.5, 0.2], start: hit, dur: 20, size: 6, color: "#ffd75e" },
        { type: "dust", pos: [2.2, 0.25, 0.2], start: hit, dur: 28, spread: 3.4, count: 16 },
        { type: "burst", pos: [2.2, 2.6, 0.2], start: hit, dur: 16, size: 4, color: "#ff8d9e" },
      ],
      crowds: [],
    }, { shout: "HEAVIER", shoutColor: "#ff6172", top: "HEAVIER", sub: "IT DROPPED LOWER" });
  },
  "gym:bolted": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, GYM, {
      actors: [A({ c: "boy", x: -2.9, z: 0.5, yaw: 14, face: "blank", faces: [[0, "blank"], [Math.round(f * 0.5), "hollowShock"]], talk: true }, f)],
      camera: cam([0.2, 4.3, 13.8], [0.4, 4.4, 0], f, { push: 0.1, orbit: 6 }),
      vfx: [
        { type: "punchbag", pos: [2.2, 0.2], drop: 2.4, stretch: 0.3, bolts: 1, cracks: 1, swing: 0 },
        { type: "burst", pos: [2.2, 0.3, 0.2], start: 2, dur: 14, size: 3.2, color: "#ffe8a0" },
        { type: "shockwave", pos: [2.2, 0.4, 0.2], start: 2, dur: 18, size: 5, color: "#ffd75e" },
        { type: "burst", pos: [1.4, 0.3, 0.6], start: 12, dur: 12, size: 2.2, color: "#ffe8a0" },
        { type: "dust", pos: [2.2, 0.2, 0.2], start: 2, dur: 24, spread: 2.6, count: 12 },
      ],
      crowds: [crowd(4, [-9, -10, 9, -6], { palette: "water", seed: 51, mood: "ooh" })],
    }, { top: "BOLTED TO THE FLOOR", sub: "CLANK · CLANK · CLANK" });
  },
  "gym:coach": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, GYM, {
      actors: [
        A({ c: "coach", x: 1.0, z: 0.7, yaw: -8, face: "grittedAngry", faces: [[0, "grittedAngry"], [Math.round(f * 0.55), "scream"]], clips: [[0, "strain"]], talk: false }, f),
        A({ c: "boy", x: -3.6, z: 1.3, yaw: 18, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "smug"]], talk: true }, f),
      ],
      camera: cam([-0.4, 4.2, 13.6], [0.1, 4.4, 0.5], f, { push: 0.1, orbit: 6 }),
      vfx: [{ type: "dodgeball", pos: [2.5, 0.3], radius: 1.45, dent: 0.4 }],
      crowds: [crowd(4, [-9, -10, 9, -6], { palette: "water", seed: 53, mood: "ooh" })],
    }, { top: "FOAM DODGEBALL", sub: "STUCK TO THE FLOOR" });
  },
  "gym:coachPull": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, GYM, {
      actors: [
        A({ c: "coach", x: 0.7, z: 0.7, yaw: -12, face: "grittedAngry", faces: [[0, "grittedAngry"], [Math.round(f * 0.42), "scream"], [Math.round(f * 0.75), "angryFrown"]], clips: [[0, "strain"], [8, "cower"]], talk: false }, f),
        A({ c: "boy", x: -3.4, z: 1.2, yaw: 16, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "smug"]], talk: false }, f),
      ],
      camera: cam([-0.6, 3.8, 12.6], [0.2, 4.6, 0.5], f, { push: 0.1, orbit: -8, shake: [sh(8, 0.7, 12)] }),
      vfx: [
        { type: "dodgeball", pos: [2.5, 0.3], radius: 1.45, dent: 0.8 },
        { type: "burst", pos: [0.7, 4.6, 0.7], start: 8, dur: 14, size: 4.2, color: "#ff8d9e" },
        { type: "dust", pos: [0.4, 0.2, 0.8], start: 8, dur: 22, spread: 2.2, count: 10 },
      ],
      crowds: [],
    }, { shout: "TWANG!", shoutColor: "#ff6172", top: "PULLED A MUSCLE", sub: "THE BALL DIDN'T MOVE" });
  },
  "gym:dodgeball": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, GYM_DARK, {
      actors: [
        A({ c: "boy", x: -1.8, z: 1.0, yaw: 26, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "smug"]], clips: [[2, "pointR"]], talk: true }, f),
        A({ c: "coach", x: -4.2, z: 1.8, yaw: 30, face: "worried", faces: [[0, "worried"], [Math.round(f * 0.55), "angryFrown"]], clips: [[0, "cower"]], talk: false }, f),
      ],
      camera: cam([0.2, 3.6, 11.2], [0.5, 4.0, 0.4], f, { push: 0.09, orbit: -7 }),
      vfx: [
        { type: "dodgeball", pos: [2.3, 0.4], radius: 1.5, dent: 0.7, tap: 1 },
        { type: "burst", pos: [1.3, 2.2, 0.6], start: 6, dur: 20, size: 2.6, color: "#ffe27a", gain: 1.2 },
      ],
      crowds: [],
    }, { top: "BARELY TAPPED", sub: "ONE TINY TAP" });
  },

  // ============================================================ MARCUS
  "marcus:target": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, TOWN_DARK, {
      shadow: { focus: [1, 3, 0], extent: 22 },
      actors: [
        A({ c: "boy", x: -2.2, z: 1.0, yaw: 8, face: "worried", faces: [[0, "worried"], [Math.round(f * 0.55), "nervous"]], talk: false }, f),
        A({ c: "marcus", x: 2.4, z: -1.2, yaw: -8, scale: 1.08, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.55), "deadpan"]], talk: false }, f),
      ],
      camera: cam([0.4, 4.2, 14.2], [0.4, 4.8, 0], f, { push: 0.1, orbit: 8, whip: 1 }),
      crowds: [crowd(8, [-11, -10, 11, -5], { seed: 61, mood: "ooh" })],
      vfx: [{ type: "energy", pos: [2.4, 7.4, -1.0], radius: 2.0, color: "#ff5160", n: 6, start: 0 }],
    }, { shout: "A TARGET", shoutColor: "#ffb3bd", top: "A TARGET", sub: "MARCUS · LV 88" });
  },
  "marcus:loom": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, TOWN_DARK, {
      shadow: { focus: [0, 3, 0], extent: 22 },
      actors: [
        A({ c: "boy", x: -2.5, z: 1.0, yaw: 8, face: "worried", faces: [[0, "worried"], [Math.round(f * 0.55), "blank"]], talk: false }, f),
        A({ c: "marcus", x: 1.9, z: 0.0, yaw: -14, scale: 1.14, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.5), "laugh"], [Math.round(f * 0.78), "smug"]], clips: [[0, "laughBody"]], talk: false }, f),
      ],
      camera: cam([-0.4, 2.8, 12.0], [0.2, 5.2, 0], f, { push: 0.1, orbit: -9, fov: 48 }),
      crowds: [crowd(8, [-11, -10, 11, -5], { seed: 63, mood: "ooh" })],
      vfx: [{ type: "dust", pos: [1.9, 0.2, 0.2], start: 2, dur: 30, spread: 2.6, count: 10, opacity: 0.4 }],
    }, { top: "MARCUS", sub: "THE GUY WITH 88" });
  },
  "marcus:red88": (d) => {
    const f = d.f1 - d.f0, hit = 2;
    return finalize(d.scene + ":" + d.v, f, TOWN_RED, {
      shadow: { focus: [0, 3, 0], extent: 18 },
      actors: [A({ c: "marcus", x: 0, z: 0.2, yaw: 0, scale: 1.22, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.42), "laugh"], [Math.round(f * 0.75), "deadpan"]], clips: [[0, "laughBody"]], talk: false }, f)],
      camera: cam([0.2, 4.3, 10.6], [0, 5.5, 0], f, { push: 0.09, orbit: 5, shake: [sh(hit, 0.75, 12)] }),
      vfx: [
        { type: "shockwave", pos: [0, 7.4, -1], start: hit, dur: 18, size: 4.6, color: "#ff8d9e" },
        { type: "burst", pos: [0, 7.4, -1], start: hit, dur: 14, size: 3.0, color: "#ffb3bd" },
        { type: "energy", pos: [0, 7.2, -0.8], radius: 2.0, color: "#ff5160", n: 7, start: 0 },
      ],
      crowds: [crowd(6, [-11, -10, 11, -5], { seed: 65, mood: "ooh" })],
    }, { top: "LV 88", sub: "BRIGHT RED" });
  },
  "marcus:forehead": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, TOWN_RED, {
      shadow: { focus: [0, 3, 0], extent: 14 },
      actors: [A({ c: "marcus", x: 0, z: 0.2, yaw: 0, scale: 1.2, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.35), "angryFrown"], [Math.round(f * 0.65), "smug"], [Math.round(f * 0.82), "deadpan"]], talk: false }, f)],
      camera: cam([0.2, 5.0, 8.8], [0, 6.0, 0.2], f, { push: 0.08, orbit: -5 }),
      vfx: [{ type: "number", pos: [2.3, 8.7, -1.4], text: "88", color: "#ff4757", glow: "#ff2038", size: 2.2, jitter: true, start: 0 }],
      crowds: [],
    }, { top: "OVER HIS FOREHEAD", sub: "LV 88 · ALWAYS THERE" });
  },

  // ============================================================ LOCKERS
  "lockers:shove": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, LOCKERS, {
      actors: [
        A({ c: "marcus", x: -2.2, z: 0.8, yaw: 34, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.55), "laugh"]], clips: [[0, "hookR"]], talk: false }, f),
        A({ c: "boy", x: 1.5, z: 0.8, yaw: -24, face: "worried", faces: [[0, "worried"], [Math.round(f * 0.38), "hollowShock"], [Math.round(f * 0.7), "worried"]], clips: [[4, "cower"]], talk: false }, f),
      ],
      camera: cam([0.2, 4.0, 12.2], [0.3, 4.4, 0.4], f, { push: 0.1, orbit: 8, shake: [sh(7, 0.6, 10)] }),
      vfx: [{ type: "dust", pos: [1.4, 0.2, 0.8], start: 7, dur: 22, spread: 2.2, count: 12 }, { type: "burst", pos: [0.7, 4.0, 0.8], start: 7, dur: 12, size: 2.4, color: "#ffe8a0", gain: 1.2 }],
      crowds: [],
    }, { shout: "PUSHED", shoutColor: "#ffd75e", top: "PUSHED", sub: "INTO THE LOCKERS" });
  },
  "lockers:slam": (d) => {
    const f = d.f1 - d.f0, hit = 5;
    return finalize(d.scene + ":" + d.v, f, LOCKERS, {
      actors: [
        A({ c: "marcus", x: -2.6, z: 0.4, yaw: 0, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.55), "laugh"]], talk: false }, f),
        A({ c: "boy", x: 1.9, z: 0.4, yaw: 0, face: "worried", faces: [[0, "worried"], [hit, "hollowShock"], [Math.round(f * 0.7), "nervous"]], clips: [[4, "cower"]], talk: false }, f),
      ],
      camera: cam([0.6, 3.8, 11.8], [0.6, 4.4, 0.2], f, { push: 0.1, orbit: -8, shake: [sh(hit, 0.85, 12)] }),
      vfx: [
        { type: "burst", pos: [2.7, 4.2, -0.4], start: hit, dur: 14, size: 4.6, color: "#fff2b0" },
        { type: "shockwave", pos: [2.6, 4.2, -0.4], start: hit, dur: 16, size: 5.0, color: "#fff6d8" },
        { type: "dust", pos: [2.3, 0.2, 0.2], start: hit, dur: 24, spread: 2.4, count: 12 },
      ],
      crowds: [],
    }, { shout: "BAM!", shoutColor: "#ffd75e", top: "TWO YEARS", sub: "OF LOCKER SLAMS" });
  },
  "lockers:flash": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, LOCKERS_RED, {
      actors: [
        A({ c: "boy", x: -2.0, z: 0.6, yaw: 10, face: "worried", faces: [[0, "worried"], [Math.round(f * 0.35), "hollowShock"], [Math.round(f * 0.7), "deadpan"]], talk: false }, f),
        A({ c: "marcus", x: 2.3, z: 0.2, yaw: -12, face: "smug", faces: [[Math.round(f * 0.42), "deadpan"], [Math.round(f * 0.75), "laugh"]], clips: [[0, "pointR"]], talk: false }, f),
      ],
      camera: cam([1.0, 3.8, 12.6], [0.2, 4.8, -0.4], f, { push: 0.1, orbit: 7, shake: [rumble(0, f)] }),
      vfx: [
        { type: "number", pos: [0, 8.2, -1.6], text: "-1", color: "#ff5160", glow: "#ff2038", size: 3.4, jitter: true, start: 0 },
        { type: "shockwave", pos: [0, 7.8, -1.2], start: 2, dur: 18, size: 6, color: "#ff8d9e" },
        { type: "burst", pos: [0, 8.0, -1.2], start: 2, dur: 14, size: 4.6, color: "#ffb3bd" },
      ],
      crowds: [],
    }, { top: "TWO YEARS OF THIS", sub: "JUST TO WATCH MY NUMBER FLASH RED" });
  },
};
