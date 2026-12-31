// Fight scene 3D shots in the colosseum arena.
import { COL, COL_DARK, COL_RED, COL_COSMIC, COL_GOLD, COL_PURPLE, A, cam, sh, rumble, crowd, colCrowd, wf, finalize, type Overlay } from "./story3dCore";
import type { Shot } from "./shots";

type Built = { shot: any; overlay?: Overlay };
type B = (d: Shot) => Built;

export const FIGHT: Record<string, B> = {
  "fight:poster": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL, {
      actors: [
        A({ c: "boy", x: -2.6, z: 1.2, yaw: 14, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "grittedAngry"]], clips: [[0, "ready"]], talk: false }, f),
        A({ c: "marcus", x: 2.4, z: 0.4, yaw: -14, scale: 1.12, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.55), "laugh"]], clips: [[0, "knuckles"]], talk: false }, f),
      ],
      camera: cam([0.4, 6.2, 23], [0, 4.8, -2], f, { push: 0.12, orbit: 8, fov: 46 }),
      crowds: colCrowd(71, 18),
      vfx: [{ type: "dust", pos: [0, 0.2, 0.3], start: 2, dur: 34, spread: 4, count: 14, opacity: 0.45 }],
    }, { top: "FRIDAY'S MATCH", sub: "MANDATORY BOXING · COURTYARD · 3PM", chips: ["BOY  -1", "MARCUS  LV 88"] });
  },
  "fight:courtyard": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL, {
      shadow: { focus: [0, 3, -3], extent: 36 },
      actors: [
        A({ c: "boy", x: -2.4, z: 1.2, yaw: 10, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "grittedAngry"]], clips: [[0, "ready"]], talk: false }, f),
        A({ c: "marcus", x: 2.3, z: 0.6, yaw: -10, scale: 1.1, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.55), "laugh"]], talk: false }, f),
      ],
      camera: cam([0.2, 6.4, 24], [0, 4.6, -2], f, { push: 0.12, orbit: -8, whip: 1, fov: 47 }),
      crowds: colCrowd(73, 22),
      vfx: [{ type: "energy", pos: [2.3, 7.5, 0.4], radius: 2.0, color: "#ff5160", n: 6, start: 0 }],
    }, { top: "THE COURTYARD", sub: "3 PM · THE WHOLE SCHOOL IS HERE" });
  },
  "fight:circle": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_DARK, {
      shadow: { focus: [0, 2, 0], extent: 30 },
      actors: [
        A({ c: "boy", x: -1.1, z: 0.2, yaw: 80, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "worried"]], talk: false }, f),
        A({ c: "marcus", x: 1.3, z: 0.5, yaw: -80, scale: 1.12, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.55), "laugh"]], talk: false }, f),
      ],
      camera: cam([0.2, 19.5, 13.5], [0, 2.2, 0.2], f, { push: 0.14, orbit: 6, fov: 48 }),
      crowds: colCrowd(75, 28, true),
      vfx: [{ type: "dust", pos: [0, 0.2, 0.2], start: 0, dur: 40, spread: 5, count: 16, opacity: 0.4 }],
    }, { top: "THE WHOLE SCHOOL", sub: "FORMED A CIRCLE" });
  },
  "fight:enter": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_RED, {
      shadow: { focus: [0, 3, -2], extent: 32 },
      actors: [
        A({ c: "boy", x: -2.5, z: 1.2, yaw: 12, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "grittedAngry"]], clips: [[0, "ready"]], talk: false }, f),
        A({ c: "marcus", x: 2.4, z: 0.6, yaw: -12, scale: 1.12, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.55), "deadpan"]], talk: false }, f),
      ],
      camera: cam([0.2, 5.6, 20], [0, 4.8, -2.5], f, { push: 0.12, orbit: -7, whip: -1, fov: 47 }),
      crowds: colCrowd(77, 22),
      vfx: [{ type: "energy", pos: [0, 7.4, -1], radius: 3.2, color: "#ffe27a", n: 9, start: 0 }],
    }, { top: "FRIDAY · 3PM", sub: "MANDATORY", chips: ["-1  VS  88"] });
  },
  "fight:knuckles": (d) => {
    const f = d.f1 - d.f0, hit = 8;
    return finalize(d.scene + ":" + d.v, f, COL, {
      shadow: { focus: [0, 3, 0], extent: 16 },
      actors: [A({ c: "marcus", x: 0, z: 0.4, yaw: 0, scale: 1.18, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.35), "grittedAngry"], [Math.round(f * 0.65), "laugh"], [Math.round(f * 0.85), "smug"]], clips: [[0, "knuckles"]], talk: false }, f)],
      camera: cam([0.3, 3.6, 10.8], [0, 5.0, 0.2], f, { push: 0.09, orbit: 7, shake: [sh(hit, 0.6, 10)] }),
      vfx: [
        { type: "burst", pos: [0, 4.2, 0.9], start: hit, dur: 12, size: 3.4, color: "#fff2b0" },
        { type: "shockwave", pos: [0, 4.2, 0.9], start: hit, dur: 14, size: 4.2, color: "#ffe27a" },
        { type: "dust", pos: [0, 0.2, 0.4], start: hit, dur: 24, spread: 2.2, count: 10 },
      ],
      crowds: colCrowd(79, 16),
    }, { shout: "CRACK! CRACK!", shoutColor: "#ffd75e", top: "CRACK! CRACK!", sub: "KNUCKLES FIRST" });
  },
  "fight:laugh": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_RED, {
      shadow: { focus: [0, 3, 0], extent: 20 },
      actors: [
        A({ c: "marcus", x: 1.4, z: 0.3, yaw: -6, scale: 1.2, face: "laugh", faces: [[0, "laugh"], [Math.round(f * 0.55), "smug"], [Math.round(f * 0.8), "laugh"]], clips: [[0, "laughBody"]], talk: false }, f),
        A({ c: "boy", x: -2.8, z: 1.2, yaw: 12, face: "worried", faces: [[0, "worried"], [Math.round(f * 0.55), "deadpan"]], talk: false }, f),
      ],
      camera: cam([0.2, 4.0, 12.8], [0.2, 4.9, 0], f, { push: 0.11, orbit: 8 }),
      crowds: colCrowd(81, 18),
      vfx: [{ type: "energy", pos: [1.4, 7.6, 0.2], radius: 2.4, color: "#ffe27a", n: 7, start: 0 }],
    }, { shout: "AND LAUGHED", shoutColor: "#ffe8a0", top: "AND LAUGHED", sub: "AT THE -1" });
  },
  "fight:onePercent": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL, {
      actors: [
        A({ c: "boy", x: -2.3, z: 1.2, yaw: 10, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "worried"]], talk: false }, f),
        A({ c: "marcus", x: 1.9, z: 0.4, yaw: -12, scale: 1.12, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.55), "laugh"]], clips: [[0, "pointR"]], talk: true }, f),
      ],
      camera: cam([0.2, 4.4, 14.6], [0.2, 4.8, 0], f, { push: 0.11, orbit: -7 }),
      crowds: colCrowd(83, 18),
      vfx: [{ type: "number", pos: [2.2, 8.0, -1.4], text: "1%", color: "#ffd75e", glow: "#ffb02e", size: 2.8, rotate: 4, start: 0 }, { type: "energy", pos: [2.2, 7.8, -1.2], radius: 2.0, color: "#ffe27a", n: 6, start: 0 }],
    }, { top: "DON'T WORRY", sub: "HE SAID. SMILING.", chips: ["ONLY 1%"] });
  },
  "fight:percent": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL, {
      actors: [A({ c: "marcus", x: 0.4, z: 0.4, yaw: 0, scale: 1.18, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.5), "laugh"], [Math.round(f * 0.82), "smug"]], talk: false }, f)],
      camera: cam([0.5, 4.6, 10.6], [0.4, 5.2, 0.3], f, { push: 0.08, orbit: -5 }),
      vfx: [{ type: "number", pos: [2.6, 8.1, -1.8], text: "1%", color: "#ffd75e", glow: "#ffb02e", size: 3.2, rotate: -4, start: 0 }, { type: "burst", pos: [2.6, 8.1, -1.5], start: 4, dur: 18, size: 4, color: "#ffe27a" }],
      crowds: colCrowd(85, 12),
    }, { shout: "ONLY 1%", shoutColor: "#ffd75e", top: "ONLY 1%", sub: "HE SAID. SMILING." });
  },
  "fight:bell": (d) => {
    const f = d.f1 - d.f0, hit = 2;
    return finalize(d.scene + ":" + d.v, f, COL, {
      shadow: { focus: [0, 4, -2], extent: 28 },
      actors: [
        A({ c: "boy", x: -2.8, z: 1.2, yaw: 10, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "worried"]], talk: false }, f),
        A({ c: "marcus", x: 2.7, z: 0.8, yaw: -10, scale: 1.1, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.55), "deadpan"]], talk: false }, f),
      ],
      camera: cam([0, 4.8, 17.5], [0, 5.6, -1], f, { push: 0.1, orbit: 6, shake: [sh(hit, 0.75, 14)] }),
      vfx: [
        { type: "bell", pos: [0, 8.4, -2.2], size: 1.15, ring: 1 },
        { type: "shockwave", pos: [0, 8.2, -2.0], start: hit, dur: 18, size: 9, color: "#ffe27a" },
        { type: "shockwave", pos: [0, 8.2, -2.0], start: hit, dur: 22, size: 6, color: "#ffffff", opacity: 0.7 },
        { type: "burst", pos: [0, 8.2, -2.0], start: hit, dur: 14, size: 4.5, color: "#ffe27a" },
      ],
      crowds: colCrowd(87, 18),
    }, { shout: "DING!", shoutColor: "#ffe27a", top: "DING!", sub: "THE BELL RANG" });
  },
  "fight:guard": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL, {
      actors: [
        A({ c: "boy", x: -1.7, z: 1.1, yaw: 10, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "blank"]], clips: [[0, "pockets"]], talk: false }, f),
        A({ c: "marcus", x: 2.2, z: 0.3, yaw: -12, scale: 1.12, face: "grittedAngry", faces: [[0, "grittedAngry"], [Math.round(f * 0.5), "smug"]], clips: [[0, "windupR"]], talk: false }, f),
      ],
      camera: cam([0.2, 4.2, 13.8], [0.2, 4.6, 0], f, { push: 0.1, orbit: 7 }),
      crowds: colCrowd(89, 18),
      vfx: [{ type: "energy", pos: [2.4, 6.4, 0.2], radius: 2.2, color: "#ff8d9e", n: 6, start: 0 }],
    }, { top: "DIDN'T EVEN GUARD", sub: "NO POINT · MY STATS WERE -1" });
  },
  "fight:stats": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_DARK, {
      shadow: { focus: [0.5, 3, 0], extent: 20 },
      actors: [A({ c: "boy", x: 1.3, z: 0.8, yaw: -6, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "worried"]], clips: [[0, "pockets"]], talk: true }, f)],
      camera: cam([0.6, 4.4, 12.4], [0.7, 4.4, 0.3], f, { push: 0.12, orbit: -5 }),
      crowds: colCrowd(91, 10),
      vfx: [
        { type: "energy", pos: [1.3, 4.6, 0.8], radius: 2.2, color: "#6ff2e2", n: 6, start: 0 },
        { type: "number", pos: [2.9, 8.0, -1.2], text: "-1", color: "#ff5160", glow: "#ff2038", size: 2.2, jitter: true, start: 0 },
      ],
    }, { top: "MY STATS", sub: "WOULDN'T DO ANYTHING", stats: [{ k: "STRENGTH", v: "-1", c: "#ff6172" }, { k: "SPEED", v: "-1", c: "#ff6172" }, { k: "LUCK", v: "-1", c: "#ff6172" }] });
  },
  "fight:windup": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL, {
      shadow: { focus: [1, 3, 0], extent: 20 },
      actors: [
        A({ c: "boy", x: -3.1, z: 1.3, yaw: 10, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "worried"]], talk: false }, f),
        A({ c: "marcus", x: 1.5, z: 0.4, yaw: -12, scale: 1.14, face: "grittedAngry", faces: [[0, "grittedAngry"], [Math.round(f * 0.55), "smug"]], clips: [[0, "windupR"]], talk: false }, f),
      ],
      camera: cam([0.8, 2.7, 11.0], [1.0, 4.9, 0], f, { push: 0.1, orbit: -8, fov: 48, shake: [rumble(0, f)] }),
      crowds: colCrowd(93, 18),
      vfx: [{ type: "energy", pos: [2.1, 5.4, 0.4], radius: 2.6, color: "#ff8d9e", n: 9, start: 0 }, { type: "dust", pos: [1.5, 0.2, 0.4], start: 0, dur: 40, spread: 3, count: 12, opacity: 0.4 }],
    }, { top: "WINDING UP", sub: "HUGE RIGHT HOOK", shout: "WINDING UP", shoutColor: "#ffd75e" });
  },
  "fight:hook": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL, {
      actors: [
        A({ c: "boy", x: -2.8, z: 1.2, yaw: 10, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "blank"]], talk: false }, f),
        A({ c: "marcus", x: 1.2, z: 0.3, yaw: -30, scale: 1.14, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.55), "laugh"]], clips: [[0, "hookR"]], talk: true }, f),
      ],
      camera: cam([0.4, 3.8, 12.4], [0.4, 4.7, 0.2], f, { push: 0.1, orbit: 10, shake: [sh(6, 0.55, 10)] }),
      crowds: colCrowd(95, 18),
      vfx: [
        { type: "energy", pos: [0.2, 4.8, 0.8], radius: 2.6, color: "#ffd75e", n: 9, start: 4 },
        { type: "burst", pos: [-0.2, 4.6, 0.9], start: 6, dur: 12, size: 3.2, color: "#fff2b0", gain: 1.2 },
        { type: "dust", pos: [1.2, 0.2, 0.4], start: 4, dur: 24, spread: 2.6, count: 10, opacity: 0.45 },
      ],
    }, { shout: "SWOOSH!", shoutColor: "#ffd75e", top: "SWOOSH!", sub: "SMILING AT THE CROWD" });
  },
  "fight:eyes": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_DARK, {
      shadow: { focus: [0, 3, 0], extent: 12 },
      actors: [A({ c: "boy", x: 0, z: 0.7, yaw: 0, scale: 1.12, face: "grittedAngry", faces: [[0, "grittedAngry"], [Math.round(f * 0.5), "angryFrown"], [Math.round(f * 0.8), "grittedAngry"]], talk: false }, f)],
      camera: cam([0, 4.6, 7.4], [0, 4.9, 0.7], f, { push: 0.08, orbit: 4, fov: 44 }),
      crowds: colCrowd(97, 10),
      vfx: [{ type: "energy", pos: [0, 4.9, 0.7], radius: 2.2, color: "#bfe6ff", n: 8, start: 0 }],
    }, { top: "PURE INSTINCT", sub: "NO TIME TO THINK" });
  },
  "fight:swing": (d) => {
    const f = d.f1 - d.f0, hit = 10;
    return finalize(d.scene + ":" + d.v, f, COL, {
      actors: [
        A({ c: "boy", x: -1.7, z: 0.9, yaw: 74, face: "grittedAngry", faces: [[0, "grittedAngry"], [Math.round(f * 0.55), "blank"]], clips: [[0, "swingL"]], talk: false }, f),
        A({ c: "marcus", x: 1.9, z: 0.4, yaw: -10, scale: 1.1, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.5), "laugh"]], clips: [[0, "laughBody"]], talk: false }, f),
      ],
      camera: cam([0.2, 4.2, 12.8], [0.2, 4.6, 0], f, { push: 0.1, orbit: -8, shake: [sh(hit, 0.4, 10)] }),
      crowds: colCrowd(99, 18),
      vfx: [
        { type: "energy", pos: [0.2, 4.6, 0.6], radius: 2.4, color: "#bfe6ff", n: 8, start: 4 },
        { type: "dust", pos: [-1.4, 0.2, 0.8], start: hit, dur: 24, spread: 2.4, count: 10, opacity: 0.45 },
      ],
    }, { shout: "SWUNG!", shoutColor: "#bfe6ff", top: "SWUNG!", sub: "LEFT HAND · FULL FORCE" });
  },
  "fight:miss": (d) => {
    const f = d.f1 - d.f0, hit = 6;
    return finalize(d.scene + ":" + d.v, f, COL, {
      actors: [
        A({ c: "boy", x: -1.9, z: 0.9, yaw: 74, face: "blank", faces: [[0, "grittedAngry"], [hit, "blank"], [Math.round(f * 0.7), "worried"]], clips: [[0, "swingL"]], talk: true }, f),
        A({ c: "marcus", x: 2.1, z: 0.4, yaw: -10, scale: 1.1, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.55), "laugh"]], talk: false }, f),
      ],
      camera: cam([0.4, 3.6, 12.0], [0.4, 4.6, 0.2], f, { push: 0.1, orbit: 9 }),
      crowds: colCrowd(101, 18),
      vfx: [
        { type: "burst", pos: [0.9, 4.5, 0.6], start: hit, dur: 14, size: 3.0, color: "#8fd3ff" },
        { type: "shockwave", pos: [0.9, 4.5, 0.6], start: hit, dur: 16, size: 3.6, color: "#bfe6ff" },
        { type: "dust", pos: [0.6, 0.2, 0.5], start: hit, dur: 22, spread: 2.0, count: 8, opacity: 0.35, color: "#bfe6ff" },
      ],
    }, { shout: "MISSED!", shoutColor: "#bfe6ff", top: "MISSED!", sub: "COMPLETELY" });
  },
  "fight:wait": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_DARK, {
      shadow: { focus: [0, 3, 0], extent: 14 },
      actors: [A({ c: "boy", x: -0.2, z: 1.1, yaw: 20, face: "blank", faces: [[0, "blank"], [Math.round(f * 0.45), "worried"], [Math.round(f * 0.75), "deadpan"]], clips: [[0, "swingL"]], talk: true }, f)],
      camera: cam([0, 4.0, 9.0], [0, 4.6, 0.5], f, { push: 0.12, orbit: -5, fov: 44 }),
      crowds: [{ ...crowd(6, [-9, -9, 9, -6], { seed: 103, mood: "ooh" }) }],
      vfx: [{ type: "dust", pos: [-0.2, 0.2, 1.0], start: 0, dur: 36, spread: 1.8, count: 8, opacity: 0.3, color: "#bfe6ff" }],
    }, { top: "WAIT...", sub: "NO.", shout: "WAIT...", shoutColor: "#ffffff" });
  },
  "fight:air": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_DARK, {
      actors: [
        A({ c: "boy", x: -2.0, z: 1.0, yaw: 55, face: "grittedAngry", faces: [[0, "grittedAngry"], [Math.round(f * 0.55), "blank"]], clips: [[0, "swingL"]], talk: false }, f),
        A({ c: "marcus", x: 2.0, z: 0.4, yaw: -10, scale: 1.1, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.55), "worried"]], talk: false }, f),
      ],
      camera: cam([0.2, 4.0, 13.0], [0.1, 4.7, 0.2], f, { push: 0.1, orbit: 7 }),
      crowds: colCrowd(105, 14),
      vfx: [
        { type: "energy", pos: [0.2, 4.7, 0.4], radius: 2.2, color: "#bfe6ff", n: 8, start: 2 },
        { type: "shockwave", pos: [0.2, 4.7, 0.4], start: 4, dur: 18, size: 3.6, color: "#bfe6ff", opacity: 0.7 },
      ],
    }, { top: "DIDN'T MISS THE AIR", sub: "SOMETHING WAS THERE" });
  },
  "fight:space": (d) => {
    const f = d.f1 - d.f0, hit = 4;
    return finalize(d.scene + ":" + d.v, f, COL_DARK, {
      shadow: { focus: [0.2, 3, 0], extent: 14 },
      actors: [
        A({ c: "boy", x: -1.4, z: 1.0, yaw: 58, face: "grittedAngry", faces: [[0, "grittedAngry"], [hit + 4, "blank"]], clips: [[0, "swingL"]], talk: false }, f),
        A({ c: "marcus", x: 1.9, z: 0.3, yaw: -14, scale: 1.1, face: "blank", faces: [[0, "blank"], [Math.round(f * 0.6), "worried"]], talk: false }, f),
      ],
      camera: cam([0.3, 4.5, 8.6], [0.3, 4.8, 0.3], f, { push: 0.07, orbit: -4, fov: 43, shake: [sh(hit, 0.45, 8)] }),
      crowds: colCrowd(107, 10),
      vfx: [
        { type: "energy", pos: [0.4, 4.6, 0.4], radius: 2.0, color: "#bfe6ff", n: 9, start: 0 },
        { type: "shockwave", pos: [0.4, 4.6, 0.4], start: hit, dur: 18, size: 3.8, color: "#ffffff" },
        { type: "burst", pos: [0.4, 4.6, 0.4], start: hit, dur: 14, size: 2.8, color: "#bfe6ff" },
      ],
    }, { top: "THE SPACE ITSELF", sub: "RIGHT IN FRONT OF HIS CHEST" });
  },
  "fight:chest": (d) => {
    const f = d.f1 - d.f0, hit = 6;
    return finalize(d.scene + ":" + d.v, f, COL_DARK, {
      shadow: { focus: [0.4, 3, 0], extent: 12 },
      actors: [
        A({ c: "boy", x: -1.2, z: 1.0, yaw: 62, face: "grittedAngry", faces: [[0, "grittedAngry"], [hit + 2, "blank"]], clips: [[0, "swingL"]], talk: false }, f),
        A({ c: "marcus", x: 1.8, z: 0.3, yaw: -14, scale: 1.1, face: "worried", faces: [[0, "worried"], [hit, "hollowShock"]], talk: false }, f),
      ],
      camera: cam([0.3, 4.5, 8.0], [0.3, 4.8, 0.3], f, { push: 0.07, orbit: 5, fov: 43, shake: [sh(hit, 0.6, 10)] }),
      crowds: colCrowd(109, 10),
      vfx: [
        { type: "energy", pos: [0.4, 4.6, 0.4], radius: 2.2, color: "#bfe6ff", n: 9, start: 0 },
        { type: "burst", pos: [0.4, 4.6, 0.4], start: hit, dur: 14, size: 3.4, color: "#ffffff", gain: 1.8 },
        { type: "shockwave", pos: [0.4, 4.6, 0.4], start: hit, dur: 20, size: 4.6, color: "#bfe6ff" },
      ],
    }, { top: "SOMETHING SNAPPED?", sub: "NOT THE AIR. THE SPACE." });
  },
  "fight:something": (d) => {
    const f = d.f1 - d.f0, hit = 4;
    return finalize(d.scene + ":" + d.v, f, COL_COSMIC, {
      shadow: { focus: [0.4, 3, 0], extent: 14 },
      actors: [
        A({ c: "boy", x: -1.7, z: 1.0, yaw: 58, face: "grittedAngry", faces: [[0, "grittedAngry"], [Math.round(f * 0.55), "blank"]], clips: [[0, "swingL"]], talk: false }, f),
        A({ c: "marcus", x: 1.7, z: 0.2, yaw: -14, scale: 1.12, face: "hollowShock", faces: [[0, "hollowShock"], [Math.round(f * 0.55), "scream"]], talk: false }, f),
      ],
      camera: cam([0.3, 4.3, 9.6], [0.3, 4.8, 0.2], f, { push: 0.08, orbit: -6, fov: 44, shake: [sh(hit, 0.5, 10)] }),
      crowds: colCrowd(111, 12),
      vfx: [
        { type: "energy", pos: [0.4, 4.7, 0.4], radius: 2.4, color: "#ffe27a", n: 10, start: 0 },
        { type: "burst", pos: [0.4, 4.7, 0.4], start: hit, dur: 16, size: 4.4, color: "#fff2b0", gain: 1.9 },
        { type: "shockwave", pos: [0.4, 4.7, 0.4], start: hit, dur: 20, size: 5.6, color: "#ffe27a" },
      ],
    }, { top: "SOMETHING...", sub: "SOMETHING SNAPPED" });
  },
  "fight:snapped": (d) => {
    const f = d.f1 - d.f0, hit = wf(d, 239);
    return finalize(d.scene + ":" + d.v, f, COL_RED, {
      shadow: { focus: [0.2, 3, 0], extent: 16 },
      actors: [
        A({ c: "boy", x: -1.8, z: 1.0, yaw: 58, face: "grittedAngry", faces: [[0, "grittedAngry"], [hit + 2, "blank"]], clips: [[0, "swingL"]], talk: false }, f),
        A({ c: "marcus", x: 1.8, z: 0.3, yaw: -14, scale: 1.1, face: "hollowShock", faces: [[0, "hollowShock"], [hit, "scream"]], talk: false }, f),
      ],
      camera: cam([0.2, 2.9, 10.0], [0.2, 4.8, 0.2], f, { push: 0.07, orbit: 5, fov: 46, shake: [sh(hit, 1.3, 16)] }),
      crowds: colCrowd(113, 16),
      vfx: [
        { type: "energy", pos: [0.3, 4.7, 0.3], radius: 2.2, color: "#fff2b0", n: 9, start: Math.max(0, hit - 2) },
        { type: "burst", pos: [0.3, 4.7, 0.3], start: Math.max(0, hit - 2), dur: 18, size: 4.2, color: "#fff6d8", gain: 1.5 },
        { type: "shockwave", pos: [0.3, 4.7, 0.3], start: Math.max(0, hit - 2), dur: 20, size: 6.5, color: "#ffffff", gain: 1.5 },
        { type: "shockwave", pos: [0.3, 4.7, 0.3], start: Math.max(0, hit - 1), dur: 22, size: 4.6, color: "#ffe27a" },
        { type: "dust", pos: [0.3, 0.2, 0.3], start: Math.max(0, hit - 2), dur: 28, spread: 5, count: 20 },
      ],
    }, { shout: "SNAP!", shoutColor: "#ffe27a", top: "SNAP!", sub: "THE SPACE IN FRONT OF HIS CHEST" });
  },
  "fight:negative": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_COSMIC, {
      shadow: { focus: [0, 3, 0], extent: 16 },
      actors: [A({ c: "boy", x: 0, z: 0.8, yaw: 0, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "smug"]], talk: true }, f)],
      camera: cam([0.2, 3.6, 11.2], [0, 4.7, 0.4], f, { push: 0.11, orbit: -7 }),
      vfx: [
        { type: "number", pos: [0, 8.2, -1.3], text: "-1", color: "#ff5160", glow: "#ff2038", size: 3.6, jitter: true, start: 0 },
        { type: "energy", pos: [0, 7.8, -1.0], radius: 2.8, color: "#ffb3bd", n: 9, start: 0 },
        { type: "shockwave", pos: [0, 7.8, -1.0], start: 2, dur: 20, size: 7, color: "#ff8d9e" },
      ],
      crowds: colCrowd(115, 12),
    }, { top: "DIDN'T MEAN WEAK", sub: "WEAK? CROSS THAT OUT", chips: ["WEAK?  ✕"] });
  },
  "fight:meant": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_COSMIC, {
      shadow: { focus: [0, 3, 0], extent: 16 },
      actors: [A({ c: "boy", x: 0, z: 0.8, yaw: 0, face: "smug", faces: [[0, "deadpan"], [Math.round(f * 0.4), "smug"], [Math.round(f * 0.75), "bigHappy"]], clips: [[2, "openHand"]], talk: true }, f)],
      camera: cam([0.2, 3.3, 10.4], [0, 4.8, 0.4], f, { push: 0.12, orbit: 7 }),
      vfx: [
        { type: "number", pos: [0, 8.2, -1.3], text: "-1", color: "#ffd75e", glow: "#ff5160", size: 3.6, jitter: true, start: 0 },
        { type: "energy", pos: [0, 7.8, -1.0], radius: 3.0, color: "#ffe27a", n: 10, start: 0 },
        { type: "shockwave", pos: [0, 7.8, -1.0], start: 2, dur: 22, size: 8, color: "#ffe27a" },
        { type: "burst", pos: [0, 7.8, -1.0], start: 4, dur: 18, size: 5.5, color: "#ffe27a" },
      ],
      crowds: colCrowd(117, 12),
    }, { shout: "INVERTED", shoutColor: "#ffe27a", top: "IT MEANT...", sub: "INVERTED" });
  },
  "fight:inverted": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_COSMIC, {
      shadow: { focus: [0, 3, 0], extent: 18 },
      actors: [
        A({ c: "boy", x: 0, z: 0.5, yaw: 0, face: "smug", faces: [[0, "smug"], [Math.round(f * 0.55), "bigHappy"]], clips: [[0, "shrug"]], talk: true }, f),
      ],
      camera: cam([0, 3.9, 11.5], [0, 4.5, 0.3], f, { push: 0.09, orbit: 5, roll: 180 }),
      crowds: colCrowd(119, 14),
      vfx: [
        { type: "energy", pos: [0, 5.0, 0.3], radius: 3.0, color: "#ffe27a", n: 10, start: 0 },
        { type: "shockwave", pos: [0, 4.8, 0.3], start: 0, dur: 22, size: 9, color: "#ffe27a" },
        { type: "burst", pos: [0, 7.4, 0], start: 2, dur: 16, size: 4.5, color: "#fff2b0" },
      ],
    }, { shout: "INVERTED", shoutColor: "#ffe27a", top: "INVERTED", sub: "PUSH DOWN = PULL UP" });
  },
  "fight:every": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_COSMIC, {
      shadow: { focus: [0, 3, 0], extent: 18 },
      actors: [
        A({ c: "boy", x: -2.0, z: 0.9, yaw: 58, face: "grittedAngry", faces: [[Math.round(f * 0.6), "grittedAngry"]], clips: [[0, "swingL"]], talk: true }, f),
        A({ c: "marcus", x: 1.7, z: 0.2, yaw: -10, scale: 1.1, face: "hollowShock", faces: [[0, "hollowShock"], [Math.round(f * 0.55), "scream"]], clips: [[0, "float"], [2, "liftOff"]], talk: false }, f),
      ],
      camera: cam([0.2, 4.0, 12.2], [0.1, 4.7, 0.2], f, { push: 0.1, orbit: -7 }),
      crowds: colCrowd(121, 16),
      vfx: [
        { type: "energy", pos: [1.7, 5.4, 0.2], radius: 2.6, color: "#ffe27a", n: 10, start: 0 },
        { type: "shockwave", pos: [1.7, 4.6, 0.2], start: 6, dur: 20, size: 5, color: "#ffe27a" },
        { type: "dust", pos: [1.7, 0.2, 0.2], start: 4, dur: 28, spread: 3.2, count: 14 },
      ],
    }, { top: "EVERY MUSCLE · EVERY OUNCE", sub: "PUSHING DOWN → PULLING UP" });
  },
  "fight:pull": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_COSMIC, {
      shadow: { focus: [0, 3, 0], extent: 18 },
      actors: [
        A({ c: "boy", x: -2.3, z: 0.9, yaw: 58, face: "grittedAngry", faces: [[0, "grittedAngry"], [Math.round(f * 0.55), "smug"]], clips: [[0, "punchR"]], talk: true }, f),
        A({ c: "marcus", x: 1.7, z: 0.2, yaw: -10, scale: 1.1, face: "hollowShock", faces: [[0, "hollowShock"], [Math.round(f * 0.5), "scream"]], clips: [[0, "float"], [0, "liftOff"]], talk: false }, f),
      ],
      camera: cam([0.2, 3.4, 11.6], [0.2, 4.8, 0.2], f, { push: 0.1, orbit: 8, fov: 46 }),
      crowds: colCrowd(123, 16),
      vfx: [
        { type: "energy", pos: [1.4, 5.2, 0.2], radius: 2.8, color: "#ffe27a", n: 10, start: 0 },
        { type: "shockwave", pos: [1.7, 1.4, 0.2], start: 4, dur: 20, size: 4.5, color: "#ffe27a" },
        { type: "dust", pos: [1.7, 0.2, 0.2], start: 2, dur: 30, spread: 3.4, count: 16 },
      ],
    }, { top: "STOPPED PUSHING DOWN...", sub: "AND STARTED PULLING" });
  },
  "fight:pulling": (d) => {
    const f = d.f1 - d.f0, hit = 4;
    return finalize(d.scene + ":" + d.v, f, COL_COSMIC, {
      shadow: { focus: [0.4, 3, 0], extent: 16 },
      actors: [
        A({ c: "boy", x: -2.1, z: 1.0, yaw: 62, face: "grittedAngry", faces: [[0, "grittedAngry"], [Math.round(f * 0.55), "smug"]], clips: [[0, "swingL"]], talk: false }, f),
        A({ c: "marcus", x: 1.4, z: 0.3, yaw: -12, scale: 1.1, face: "scream", faces: [[0, "hollowShock"], [Math.round(f * 0.3), "scream"]], clips: [[0, "float"], [0, "liftOff"]], talk: false }, f),
      ],
      camera: cam([0.4, 2.7, 10.8], [0.5, 5.0, 0.2], f, { push: 0.09, orbit: -7, fov: 46, shake: [sh(hit, 0.55, 10)] }),
      crowds: colCrowd(125, 16),
      vfx: [
        { type: "energy", pos: [0.8, 5.0, 0.3], radius: 2.8, color: "#ffe27a", n: 11, start: 0 },
        { type: "burst", pos: [0.5, 4.8, 0.3], start: hit, dur: 14, size: 4.0, color: "#fff2b0", gain: 1.5 },
        { type: "shockwave", pos: [0.8, 4.8, 0.3], start: hit, dur: 18, size: 5.0, color: "#ffe27a" },
        { type: "dust", pos: [1.4, 0.2, 0.2], start: 2, dur: 28, spread: 3.2, count: 14 },
      ],
    }, { shout: "PULLING!", shoutColor: "#ffe27a", top: "PULLING!", sub: "UP OFF THE CONCRETE" });
  },
};
