// Ending 3D shots: the 88, gravity lift, launch, skylight, dead silence, minus peel, white symbol, rooftop sirens, title.
import { COL_RED, COL_COSMIC, COL_GOLD, COL_DARK, COL_PURPLE, SKY, ROOF, ROOF_RED, ROOF_DARK, TOWN_WARM, A, cam, sh, rumble, crowd, colCrowd, wf, finalize, type Overlay } from "./story3dCore";
import type { Shot } from "./shots";

type Built = { shot: any; overlay?: Overlay };
type B = (d: Shot) => Built;

export const ENDING: Record<string, B> = {
  "ending:88": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_RED, {
      shadow: { focus: [0, 3, 0], extent: 14 },
      actors: [A({ c: "marcus", x: 0, z: 0.3, yaw: 0, scale: 1.2, tag: null, face: "blank", faces: [[0, "blank"], [Math.round(f * 0.55), "worried"]], talk: false }, f)],
      camera: cam([0, 4.9, 9.0], [0, 5.6, 0.2], f, { push: 0.08, orbit: -5 }),
      vfx: [
        { type: "number", pos: [0, 8.7, -1.2], text: "88", color: "#ff4757", glow: "#ff2038", size: 3.4, jitter: true, start: 0 },
        { type: "energy", pos: [0, 8.4, -1.0], radius: 2.4, color: "#ff5160", n: 8, start: 0 },
      ],
      crowds: [],
    }, { top: "MARCUS'S 88", sub: "THE NUMBER HOVERING OVER HIM" });
  },
  "ending:once": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_RED, {
      shadow: { focus: [0, 3, 0], extent: 14 },
      actors: [A({ c: "marcus", x: 0, z: 0.3, yaw: 0, scale: 1.2, tag: null, face: "worried", faces: [[0, "worried"], [Math.round(f * 0.5), "blank"]], talk: false }, f)],
      camera: cam([0.2, 4.9, 8.8], [0, 5.6, 0.2], f, { push: 0.08, orbit: 5 }),
      vfx: [
        { type: "number", pos: [0, 8.7, -1.2], text: "88", color: "#ff4757", glow: "#ff2038", size: 3.4, jitter: true, dimSecond: true, start: 0 },
        { type: "burst", pos: [1.2, 8.7, -1.0], start: 4, dur: 14, size: 2.8, color: "#ffe27a" },
        { type: "energy", pos: [0, 8.4, -1.0], radius: 2.4, color: "#ff5160", n: 8, start: 0 },
      ],
      crowds: [],
    }, { top: "ONCE.", sub: "ONE DIGIT BLINKED" });
  },
  "ending:twice": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_RED, {
      shadow: { focus: [0, 3, 0], extent: 14 },
      actors: [A({ c: "marcus", x: 0, z: 0.3, yaw: 0, scale: 1.2, tag: null, face: "hollowShock", faces: [[0, "hollowShock"], [Math.round(f * 0.6), "scream"]], talk: false }, f)],
      camera: cam([0.2, 4.9, 9.0], [0, 5.6, 0.2], f, { push: 0.08, orbit: -5, shake: [rumble(0, f)] }),
      vfx: [
        { type: "number", pos: [0, 8.7, -1.2], text: "88", color: "#ff4757", glow: "#ff2038", size: 3.4, jitter: true, flicker: 1, start: 0 },
        { type: "energy", pos: [0, 8.4, -1.0], radius: 2.6, color: "#ff5160", n: 9, start: 0 },
        { type: "shockwave", pos: [0, 8.4, -1.0], start: 4, dur: 18, size: 6, color: "#ff8d9e" },
      ],
      crowds: [],
    }, { top: "TWICE.", sub: "BOTH DIGITS BLINKED" });
  },
  "ending:lift": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_RED, {
      shadow: { focus: [0, 3, 0], extent: 16 },
      actors: [A({ c: "marcus", x: 0, z: 0.3, yaw: 0, scale: 1.1, face: "scream", faces: [[0, "hollowShock"], [3, "scream"], [Math.round(f * 0.7), "scream"]], clips: [[0, "float"], [0, "liftOff"]], talk: false }, f)],
      camera: cam([0.2, 2.2, 11.6], [0, 4.7, 0.2], f, { push: 0.1, orbit: 7, fov: 48 }),
      vfx: [
        { type: "dust", pos: [0, 0.2, 0.3], start: 0, dur: 34, spread: 4.2, count: 22 },
        { type: "shockwave", pos: [0, 0.5, 0.3], start: 0, dur: 22, size: 5, color: "#ffe27a" },
        { type: "energy", pos: [0, 4.6, 0.3], radius: 2.8, color: "#ffe27a", n: 10, start: 0 },
      ],
      crowds: colCrowd(131, 12),
    }, { top: "SNEAKERS LEFT THE CONCRETE", sub: "HE'S LIFTING OFF" });
  },
  "ending:nopunch": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_COSMIC, {
      shadow: { focus: [0, 3, 0], extent: 18 },
      actors: [
        A({ c: "boy", x: -1.6, z: 1.0, yaw: 12, face: "neutralTalk", faces: [[0, "neutralTalk"], [Math.round(f * 0.45), "smug"], [Math.round(f * 0.8), "bigHappy"]], clips: [[0, "openHand"]], talk: true }, f),
        A({ c: "marcus", x: 1.5, z: 0.2, yaw: -10, scale: 1.1, face: "hollowShock", faces: [[0, "hollowShock"], [Math.round(f * 0.55), "scream"]], clips: [[0, "float"], [0, "liftOff"]], talk: false }, f),
      ],
      camera: cam([0.2, 3.4, 12.0], [0.1, 4.9, 0.2], f, { push: 0.1, orbit: 8, fov: 46 }),
      crowds: colCrowd(133, 14),
      vfx: [
        { type: "energy", pos: [-1.6, 4.6, 0.9], radius: 2.2, color: "#ffe27a", n: 7, start: 0 },
        { type: "energy", pos: [1.5, 5.4, 0.2], radius: 2.4, color: "#ffe27a", n: 7, start: 0 },
        { type: "dust", pos: [1.5, 0.2, 0.2], start: 2, dur: 30, spread: 3, count: 12 },
      ],
    }, { top: "I DIDN'T PUNCH HIM", sub: "I OPENED MY HAND" });
  },
  "ending:grab": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_COSMIC, {
      shadow: { focus: [0.5, 3, 0], extent: 18 },
      actors: [
        A({ c: "boy", x: -2.2, z: 1.0, yaw: 36, face: "grittedAngry", faces: [[0, "grittedAngry"], [Math.round(f * 0.55), "smug"]], clips: [[0, "pointR"]], talk: false }, f),
        A({ c: "marcus", x: 1.4, z: -0.2, yaw: 0, scale: 1.1, face: "hollowShock", faces: [[0, "hollowShock"], [Math.round(f * 0.5), "scream"]], clips: [[0, "float"], [0, "liftOff"]], talk: false }, f),
      ],
      camera: cam([0.2, 3.0, 13.0], [0.2, 5.4, -0.2], f, { push: 0.1, orbit: -8, fov: 47 }),
      crowds: colCrowd(135, 14),
      vfx: [
        { type: "energy", pos: [0.4, 6.2, -0.4], radius: 3.0, color: "#ffe27a", n: 10, start: 0 },
        { type: "shockwave", pos: [0.6, 6.0, -0.3], start: 2, dur: 22, size: 7, color: "#ffe27a" },
      ],
    }, { top: "GRABBED GRAVITY BY THE COLLAR", sub: "NOT WITH A PUNCH" });
  },
  "ending:yank": (d) => {
    const f = d.f1 - d.f0, hit = 4;
    return finalize(d.scene + ":" + d.v, f, COL_COSMIC, {
      shadow: { focus: [0.5, 3, 0], extent: 18 },
      actors: [
        A({ c: "boy", x: -2.2, z: 1.0, yaw: 40, face: "grittedAngry", faces: [[0, "grittedAngry"], [Math.round(f * 0.55), "smug"]], clips: [[0, "pullR"]], talk: false }, f),
        A({ c: "marcus", x: 1.4, z: -0.2, yaw: 0, scale: 1.1, face: "scream", faces: [[0, "hollowShock"], [Math.round(f * 0.4), "scream"]], clips: [[0, "float"], [0, "liftOff"], [0, "liftOff"]], talk: false }, f),
      ],
      camera: cam([0.2, 2.8, 12.6], [0.3, 5.6, -0.2], f, { push: 0.09, orbit: 9, fov: 47, whip: 1, shake: [sh(hit, 0.7, 12)] }),
      crowds: colCrowd(137, 14),
      vfx: [
        { type: "energy", pos: [0.3, 6.4, -0.4], radius: 3.2, color: "#ffe27a", n: 11, start: 0 },
        { type: "burst", pos: [0.3, 6.4, -0.2], start: hit, dur: 14, size: 4.4, color: "#fff2b0" },
        { type: "shockwave", pos: [0.3, 6.4, -0.3], start: hit, dur: 18, size: 7, color: "#ffe27a" },
        { type: "dust", pos: [1.4, 0.2, -0.1], start: hit, dur: 28, spread: 3.8, count: 16 },
      ],
    }, { shout: "YANK!", shoutColor: "#ffe27a", top: "YANKED SIDEWAYS", sub: "YANK!" });
  },
  "ending:sideways": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_COSMIC, {
      shadow: { focus: [0.5, 3, 0], extent: 18 },
      actors: [
        A({ c: "boy", x: -2.4, z: 1.0, yaw: 40, face: "grittedAngry", faces: [[0, "grittedAngry"], [Math.round(f * 0.55), "smug"]], clips: [[0, "pullR"]], talk: false }, f),
        A({ c: "marcus", x: 1.4, z: 0.0, yaw: 0, scale: 1.1, face: "scream", faces: [[0, "scream"], [Math.round(f * 0.6), "hollowShock"]], clips: [[0, "float"], [0, "liftOff"], [0, "rocketRise"]], talk: false }, f),
      ],
      camera: cam([0.2, 3.8, 12.4], [0.2, 5.4, 0], f, { push: 0.08, orbit: -8, roll: 72, shake: [sh(0, 0.6, 10)] }),
      crowds: colCrowd(139, 14),
      vfx: [
        { type: "energy", pos: [0.4, 6.4, 0], radius: 3.2, color: "#ffe27a", n: 11, start: 0 },
        { type: "burst", pos: [0.6, 6.0, 0], start: 2, dur: 16, size: 4.6, color: "#bfe6ff" },
        { type: "shockwave", pos: [0.6, 6.0, 0], start: 2, dur: 20, size: 8, color: "#bfe6ff" },
        { type: "dust", pos: [1.4, 0.2, 0], start: 2, dur: 28, spread: 4, count: 16 },
      ],
    }, { shout: "SIDEWAYS!", shoutColor: "#ffe27a", top: "SIDEWAYS!", sub: "HE SWUNG LIKE A TOY" });
  },
  "ending:launch": (d) => {
    const f = d.f1 - d.f0, hit = wf(d, 293);
    return finalize(d.scene + ":" + d.v, f, COL_COSMIC, {
      shadow: { focus: [0.5, 3, 0], extent: 20 },
      actors: [
        A({ c: "boy", x: -2.6, z: 1.0, yaw: 38, face: "grittedAngry", faces: [[0, "grittedAngry"], [hit + 4, "smug"]], clips: [[0, "swingL"]], talk: false }, f),
        A({ c: "marcus", x: 1.7, z: 0.0, yaw: 0, scale: 1.12, face: "scream", faces: [[0, "hollowShock"], [hit, "scream"], [Math.round(f * 0.8), "scream"]], clips: [[0, "float"], [0, "launchUp"]], talk: false }, f),
      ],
      camera: cam([0.2, 2.0, 11.4], [0.7, 5.4, 0], f, { push: 0.08, orbit: -6, fov: 48, shake: [sh(hit, 1.4, 18)] }),
      crowds: colCrowd(141, 18),
      vfx: [
        { type: "energy", pos: [1.7, 5.2, 0.2], radius: 3.0, color: "#ffe27a", n: 12, start: Math.max(0, hit - 2) },
        { type: "burst", pos: [1.7, 5.0, 0.2], start: Math.max(0, hit - 2), dur: 18, size: 7, color: "#fff2b0", gain: 2.1 },
        { type: "shockwave", pos: [1.7, 4.8, 0.2], start: Math.max(0, hit - 2), dur: 20, size: 10, color: "#ffffff", gain: 1.8 },
        { type: "shockwave", pos: [1.7, 1.0, 0.2], start: Math.max(0, hit - 2), dur: 24, size: 12, color: "#ffe27a" },
        { type: "dust", pos: [1.7, 0.2, 0.2], start: Math.max(0, hit - 2), dur: 32, spread: 5.5, count: 24 },
      ],
    }, { shout: "LAUNCH!", shoutColor: "#ffe27a", top: "LAUNCH!", sub: "STRAIGHT UP" });
  },
  "ending:rocket": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, SKY, {
      shadow: { focus: [0, 8, -2], extent: 26 },
      actors: [A({ c: "marcus", x: 0, z: 0.3, yaw: 0, scale: 1.12, face: "scream", faces: [[0, "scream"], [Math.round(f * 0.6), "hollowShock"]], clips: [[0, "rocketRise"]], talk: false }, f)],
      camera: cam([0, 1.6, 12.0], [0, 11.5, -1.5], f, { push: 0.06, orbit: 5, fov: 50, shake: [rumble(0, f)] }),
      crowds: [],
      vfx: [
        { type: "energy", pos: [0, 7.5, 0.2], radius: 2.8, color: "#ffe27a", n: 10, start: 0 },
        { type: "burst", pos: [0, 5.5, 0.2], start: 0, dur: 22, size: 5.5, color: "#fff2b0" },
        { type: "shockwave", pos: [0, 2.0, 0.2], start: 0, dur: 22, size: 9, color: "#ffffff" },
        { type: "cloud", pos: [5.5, 14.5, -7], size: 7, dark: 0.05, glow: 0.35, rain: 0 },
        { type: "cloud", pos: [-6, 17, -10], size: 8, dark: 0.05, glow: 0.35, rain: 0 },
      ],
    }, { shout: "WHOOSH!", shoutColor: "#fffbe8", top: "LIKE A BOTTLE ROCKET", sub: "WHOOSH!" });
  },
  "ending:skylight": (d) => {
    const f = d.f1 - d.f0, hit = Math.max(1, wf(d, 305) - 2);
    return finalize(d.scene + ":" + d.v, f, SKY, {
      setParams: { active: 0 }, shadow: { focus: [0, 6, -2], extent: 22 },
      actors: [A({ c: "marcus", x: 0, z: 0.2, yaw: 0, scale: 1.05, face: "scream", faces: [[0, "scream"], [Math.round(f * 0.6), "scream"]], clips: [[0, "rocketRise"]], talk: false }, f)],
      camera: cam([0, 1.9, 12.4], [0, 6.8, -1.2], f, { push: 0.07, orbit: -6, fov: 49, shake: [sh(hit, 1.2, 16)] }),
      crowds: [],
      vfx: [
        { type: "skylight", pos: [0, 6.8, -1.6], width: 4.4, height: 2.9, crash: hit },
        { type: "burst", pos: [0, 6.8, -1.2], start: hit, dur: 18, size: 8, color: "#d6f3ff", gain: 2.1 },
        { type: "shockwave", pos: [0, 6.8, -1.2], start: hit, dur: 20, size: 11, color: "#ffffff", gain: 1.8 },
        { type: "shockwave", pos: [0, 6.8, -1.2], start: hit + 1, dur: 24, size: 7, color: "#bfe6ff" },
        { type: "dust", pos: [0, 0.4, 0.2], start: hit, dur: 28, spread: 5, count: 20, color: "#d6f3ff" },
        { type: "energy", pos: [0, 6.0, -0.8], radius: 2.8, color: "#ffe27a", n: 10, start: Math.max(0, hit - 2) },
      ],
    }, { shout: "CRASH!", shoutColor: "#ffe27a", top: "FIBERGLASS SKYLIGHT", sub: "CRASH!" });
  },
  "ending:clouds": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, SKY, {
      setParams: { active: 0 }, shadow: { focus: [0, 10, -4], extent: 30 },
      actors: [],
      camera: cam([1.5, 4.0, 17.0], [0, 12.5, -9], f, { push: 0.1, orbit: 6, fov: 48 }),
      crowds: [],
      vfx: [
        { type: "cloud", pos: [0, 13.2, -8.5], size: 8, dark: 0.05, glow: 0.38, rain: 0 },
        { type: "cloud", pos: [-7.5, 11.5, -11], size: 6, dark: 0.08, glow: 0.32, rain: 0 },
        { type: "cloud", pos: [7.5, 15.5, -12], size: 7, dark: 0.06, glow: 0.35, rain: 0 },
        { type: "burst", pos: [0.8, 14.8, -10], start: 2 + Math.floor(f * 0.1), dur: 14, size: 3.0, color: "#fffbe8", gain: 1.8 },
        { type: "steam", pos: [0.5, 12.5, -9], count: 8, spread: 2.5, rise: 4, size: 2.4, opacity: 0.35, color: "#fff6e0", period: 70 },
      ],
    }, { top: "VANISHED", sub: "INTO THE CLOUDS" });
  },
  "ending:silent": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_DARK, {
      shadow: { focus: [0, 3, -2], extent: 34 },
      actors: [A({ c: "boy", x: -2.0, z: 1.2, yaw: 8, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "smug"]], clips: [[0, "pockets"]], talk: false }, f)],
      camera: cam([0.2, 6.0, 22.5], [0, 4.8, -3], f, { push: 0.12, orbit: -8, fov: 47 }),
      crowds: colCrowd(145, 24, true),
      vfx: [
        { type: "dust", pos: [0, 0.3, 0], start: 0, dur: 50, spread: 7, count: 18, opacity: 0.35, color: "#d6e4f2" },
        { type: "steam", pos: [0, 8.5, -12], count: 6, spread: 3, rise: 5, size: 2.6, opacity: 0.18, color: "#dfe8f2", period: 90 },
      ],
    }, { top: "DEAD SILENT", sub: "NOBODY SAID A WORD" });
  },
  "ending:silentClose": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_DARK, {
      shadow: { focus: [0, 3, 0], extent: 20 },
      actors: [
        A({ c: "kid12", x: -4.0, z: 0.4, yaw: 8, face: "hollowShock", faces: [[0, "hollowShock"], [Math.round(f * 0.55), "blank"]], talk: false }, f),
        A({ c: "teacher1", x: -1.8, z: 0.2, yaw: 4, face: "blank", faces: [[0, "blank"], [Math.round(f * 0.55), "hollowShock"]], talk: false }, f),
        A({ c: "teacher2", x: 0.6, z: 0.2, yaw: 0, face: "hollowShock", faces: [[0, "hollowShock"], [Math.round(f * 0.55), "scream"]], talk: false }, f),
        A({ c: "kid50", x: 3.0, z: 0.4, yaw: -6, face: "blank", faces: [[0, "blank"], [Math.round(f * 0.55), "worried"]], talk: false }, f),
        A({ c: "boy", x: 0.2, z: 2.0, yaw: 0, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.55), "smug"]], clips: [[0, "pockets"]], talk: false }, f),
      ],
      camera: cam([0.2, 4.6, 15.4], [0.0, 4.9, 0.4], f, { push: 0.12, orbit: 6, fov: 45 }),
      crowds: colCrowd(147, 12),
      vfx: [{ type: "steam", pos: [0, 7.5, -9], count: 5, spread: 3, rise: 5, size: 2.4, opacity: 0.16, color: "#dfe8f2", period: 90 }],
    }, { top: "DEAD SILENT", sub: "EVEN THE TEACHERS FROZE" });
  },
  "ending:expelled": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, TOWN_WARM, {
      shadow: { focus: [0, 3, 0], extent: 22 },
      actors: [
        A({ c: "boy", x: -1.6, z: 1.0, yaw: 14, face: "worried", faces: [[0, "worried"], [Math.round(f * 0.5), "nervous"], [Math.round(f * 0.8), "worried"]], clips: [[0, "shrug"]], talk: true }, f),
        A({ c: "principal", x: 2.1, z: 0.4, yaw: -12, face: "angryFrown", faces: [[0, "angryFrown"], [Math.round(f * 0.55), "deadpan"]], clips: [[0, "pockets"]], talk: false }, f),
      ],
      camera: cam([0.2, 4.4, 13.4], [0.2, 4.7, 0.3], f, { push: 0.11, orbit: -7 }),
      crowds: [crowd(6, [-9, -8, 9, -4], { seed: 151, mood: "ooh" })],
      vfx: [{ type: "dust", pos: [-1.6, 0.2, 1.0], start: 4, dur: 26, spread: 1.8, count: 8, opacity: 0.3 }],
    }, { top: "I THOUGHT I'D JUST GET...", sub: "EXPELLED?", chips: ["EXPELLED?"] });
  },
  "ending:instead": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_COSMIC, {
      shadow: { focus: [0, 3, 0], extent: 16 },
      actors: [A({ c: "boy", x: 0, z: 0.8, yaw: 0, face: "worried", faces: [[0, "worried"], [Math.round(f * 0.45), "smug"], [Math.round(f * 0.78), "bigHappy"]], talk: true }, f)],
      camera: cam([0.2, 3.8, 10.2], [0, 4.7, 0.4], f, { push: 0.12, orbit: 6 }),
      vfx: [
        { type: "number", pos: [0, 8.1, -1.3], text: "-1", color: "#ff5160", glow: "#ff2038", size: 3.4, jitter: true, flicker: 1, start: 0 },
        { type: "energy", pos: [0, 7.8, -1.0], radius: 2.8, color: "#ffe27a", n: 9, start: 0 },
        { type: "shockwave", pos: [0, 7.8, -1.0], start: 4, dur: 20, size: 6.5, color: "#ffe27a" },
      ],
      crowds: colCrowd(153, 10),
    }, { top: "INSTEAD,", sub: "MY NUMBER FLICKERED", shout: "INSTEAD,", shoutColor: "#ffe27a" });
  },
  "ending:flicker": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_PURPLE, {
      shadow: { focus: [0, 3, 0], extent: 16 },
      actors: [A({ c: "boy", x: 0, z: 0.9, yaw: 0, face: "bigHappy", faces: [[0, "bigHappy"], [Math.round(f * 0.4), "hollowShock"], [Math.round(f * 0.7), "bigHappy"]], clips: [[0, "lookUp"]], talk: true }, f)],
      camera: cam([0.2, 3.4, 10.4], [0, 4.9, 0.3], f, { push: 0.12, orbit: -7, shake: [rumble(0, f)] }),
      vfx: [
        { type: "number", pos: [0, 8.1, -1.3], text: "-1", color: "#ff5160", glow: "#ff2038", size: 3.6, jitter: true, flicker: 1, start: 0 },
        { type: "energy", pos: [0, 7.8, -1.0], radius: 3.0, color: "#ffe27a", n: 10, start: 0 },
        { type: "burst", pos: [0, 7.8, -1.0], start: Math.round(f * 0.35), dur: 18, size: 5.2, color: "#ffe27a" },
        { type: "shockwave", pos: [0, 7.8, -1.0], start: Math.round(f * 0.35), dur: 20, size: 8, color: "#ffb3bd" },
      ],
      crowds: [],
    }, { top: "IT FLICKERED", sub: "THE RED NUMBER WAS CHANGING" });
  },
  "ending:minus": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_DARK, {
      shadow: { focus: [0, 4, 0], extent: 18 },
      actors: [A({ c: "boy", x: 0, z: 1.8, yaw: 0, scale: 0.95, face: "bigHappy", faces: [[0, "bigHappy"], [Math.round(f * 0.55), "hollowShock"]], clips: [[0, "lookUp"]], talk: false }, f)],
      camera: cam([0.2, 4.2, 12.4], [0, 5.4, 0.2], f, { push: 0.1, orbit: 5, fov: 46 }),
      vfx: [
        { type: "minus", pos: [0, 7.8, -1.8], size: 1.05, rot: -4, split: 0, peel: 0 },
        { type: "energy", pos: [0, 7.8, -1.6], radius: 2.2, color: "#ff5160", n: 8, start: 0 },
      ],
      crowds: [],
    }, { top: "THE RED MINUS SIGN", sub: "SITTING IN FRONT OF THE -1" });
  },
  "ending:crack": (d) => {
    const f = d.f1 - d.f0, hit = Math.round(f * 0.42);
    return finalize(d.scene + ":" + d.v, f, COL_DARK, {
      shadow: { focus: [0, 4, 0], extent: 16 },
      actors: [A({ c: "boy", x: 0, z: 1.9, yaw: 0, scale: 0.95, face: "hollowShock", faces: [[0, "hollowShock"], [Math.round(f * 0.55), "bigHappy"]], clips: [[0, "lookUp"]], talk: false }, f)],
      camera: cam([0.2, 4.0, 11.4], [0, 5.6, 0.1], f, { push: 0.09, orbit: -6, fov: 46, shake: [sh(hit, 0.9, 14)] }),
      vfx: [
        { type: "minus", pos: [0, 7.8, -1.8], size: 1.05, rot: -4, split: [0, 1], peel: 0, start: 0, dur: Math.max(8, f - 4) },
        { type: "energy", pos: [0, 7.8, -1.6], radius: 2.2, color: "#ffd75e", n: 8, start: hit },
        { type: "burst", pos: [0, 7.8, -1.6], start: hit, dur: 16, size: 3.6, color: "#fffbe8", gain: 1.5 },
        { type: "shockwave", pos: [0, 7.8, -1.6], start: hit, dur: 18, size: 6, color: "#ffe27a" },
      ],
      crowds: [],
    }, { shout: "CRACK!", shoutColor: "#fffbe8", top: "CRACKED IN HALF", sub: "CRACK!" });
  },
  "ending:peel": (d) => {
    const f = d.f1 - d.f0, hit = Math.round(f * 0.35);
    return finalize(d.scene + ":" + d.v, f, COL_GOLD, {
      shadow: { focus: [0, 4, 0], extent: 18 },
      actors: [A({ c: "boy", x: 0, z: 1.9, yaw: 0, scale: 0.95, face: "bigHappy", faces: [[0, "hollowShock"], [hit, "bigHappy"], [Math.round(f * 0.75), "scream"]], clips: [[0, "lookUp"]], talk: false }, f)],
      camera: cam([0.2, 4.0, 11.6], [0, 5.8, 0], f, { push: 0.11, orbit: 7, fov: 46 }),
      vfx: [
        { type: "minus", pos: [0, 7.8, -1.8], size: 1.5, rot: -4, split: 1, peel: [0, 1], start: 0, dur: Math.max(8, f - 2) },
        { type: "symbol", pos: [0, 7.9, -2.8], size: 4.2, start: hit + 2, rotate: -2 },
        { type: "burst", pos: [0, 7.8, -1.8], start: hit, dur: 22, size: 8, color: "#fffbe8", gain: 2.2 },
        { type: "shockwave", pos: [0, 7.8, -1.8], start: hit, dur: 22, size: 10, color: "#ffe27a" },
        { type: "energy", pos: [0, 7.8, -1.8], radius: 3.2, color: "#ffe27a", n: 10, start: hit },
        { type: "dust", pos: [0, 0.3, 1.6], start: hit, dur: 26, spread: 3, count: 12, color: "#fff6d8" },
      ],
      crowds: [],
    }, { top: "PEELED AWAY", sub: "SOMETHING WAS BEHIND IT" });
  },
  "ending:behind": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_GOLD, {
      shadow: { focus: [0, 4, 0], extent: 22 },
      actors: [A({ c: "boy", x: 0, z: 2.0, yaw: 0, scale: 0.95, face: "bigHappy", faces: [[0, "bigHappy"], [Math.round(f * 0.5), "hollowShock"]], clips: [[0, "lookUp"]], talk: false }, f)],
      camera: cam([0.2, 4.6, 13.2], [0, 5.6, 0], f, { push: 0.11, orbit: -6, fov: 46 }),
      vfx: [
        { type: "symbol", pos: [0, 8.0, -2.6], size: 5.0, start: 0 },
        { type: "number", pos: [-2.5, 5.2, 0.4], text: "1", color: "#c8bca8", glow: "#fff2c8", size: 2.2, rotate: -8, start: 0 },
        { type: "energy", pos: [0, 8.0, -2.4], radius: 3.6, color: "#fff2c8", n: 10, start: 0 },
      ],
      crowds: [],
    }, { top: "BEHIND IT...", sub: "NOT A ONE", chips: ["1  ✕"] });
  },
  "ending:hundred": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_GOLD, {
      shadow: { focus: [0, 4, 0], extent: 22 },
      actors: [A({ c: "boy", x: 0, z: 2.0, yaw: 0, scale: 0.95, face: "bigHappy", faces: [[0, "bigHappy"], [Math.round(f * 0.5), "scream"]], clips: [[0, "lookUp"]], talk: false }, f)],
      camera: cam([-0.2, 4.6, 13.4], [0, 5.6, 0], f, { push: 0.11, orbit: 6, fov: 46 }),
      vfx: [
        { type: "symbol", pos: [0, 8.0, -2.6], size: 5.2, start: 0, rotate: 2 },
        { type: "number", pos: [2.6, 5.2, 0.4], text: "100", color: "#c8bca8", glow: "#fff2c8", size: 2.4, rotate: 6, start: 0 },
        { type: "energy", pos: [0, 8.0, -2.4], radius: 3.8, color: "#fff2c8", n: 11, start: 0 },
      ],
      crowds: [],
    }, { top: "OR A HUNDRED", sub: "NOT A ONE · NOT A HUNDRED", chips: ["1  ✕", "100  ✕"] });
  },
  "ending:symbol": (d) => {
    const f = d.f1 - d.f0, hit = Math.max(0, wf(d, 347) - 2);
    return finalize(d.scene + ":" + d.v, f, COL_GOLD, {
      shadow: { focus: [0, 4, -2], extent: 26 },
      actors: [A({ c: "boy", x: 0, z: 2.2, yaw: 0, scale: 0.95, face: "bigHappy", faces: [[0, "bigHappy"], [Math.round(f * 0.5), "hollowShock"], [Math.round(f * 0.8), "bigHappy"]], clips: [[0, "lookUp"]], talk: true }, f)],
      camera: cam([0.2, 4.6, 13.8], [0, 6.0, -0.4], f, { push: 0.11, orbit: 6, fov: 46, shake: [sh(hit, 0.7, 14)] }),
      vfx: [
        { type: "symbol", pos: [0, 8.4, -2.8], size: 4.8, start: hit, rotate: 0 },
        { type: "energy", pos: [0, 8.4, -2.6], radius: 2.7, color: "#ffe27a", n: 9, start: hit },
        { type: "burst", pos: [0, 8.4, -2.4], start: hit, dur: 20, size: 4.2, color: "#fffbe8", gain: 1.4 },
        { type: "shockwave", pos: [0, 8.4, -2.4], start: hit, dur: 22, size: 7.5, color: "#ffffff", gain: 1.4 },
        { type: "shockwave", pos: [0, 8.4, -2.4], start: hit + 2, dur: 24, size: 5.5, color: "#ffe27a" },
      ],
      crowds: [],
    }, { top: "A GLOWING WHITE SYMBOL", sub: "NONE OF THE TEACHERS HAD SEEN IT" });
  },
  "ending:teachers": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, COL_GOLD, {
      shadow: { focus: [0, 4, 0], extent: 26 },
      actors: [
        A({ c: "teacher1", x: -4.3, z: 0.4, yaw: 8, face: "hollowShock", faces: [[0, "hollowShock"], [Math.round(f * 0.5), "scream"]], talk: false }, f),
        A({ c: "teacher2", x: -1.5, z: 0.2, yaw: 3, face: "blank", faces: [[0, "blank"], [Math.round(f * 0.5), "hollowShock"]], talk: false }, f),
        A({ c: "teacher3", x: 1.4, z: 0.2, yaw: -3, face: "hollowShock", faces: [[0, "hollowShock"], [Math.round(f * 0.5), "blank"]], talk: false }, f),
        A({ c: "teacher4", x: 4.2, z: 0.4, yaw: -8, face: "scream", faces: [[0, "scream"], [Math.round(f * 0.5), "hollowShock"]], talk: false }, f),
        A({ c: "boy", x: 0, z: 2.4, yaw: 0, scale: 0.9, face: "bigHappy", faces: [[0, "bigHappy"], [Math.round(f * 0.55), "smug"]], clips: [[0, "lookUp"]], talk: true }, f),
      ],
      camera: cam([0.2, 4.8, 17.6], [0, 5.2, 0.2], f, { push: 0.11, orbit: -6, fov: 46 }),
      vfx: [
        { type: "symbol", pos: [0, 9.0, -2.8], size: 4.8, start: 0 },
        { type: "energy", pos: [0, 9.0, -2.6], radius: 3.6, color: "#ffe27a", n: 10, start: 0 },
        { type: "burst", pos: [0, 9.0, -2.4], start: Math.round(f * 0.5), dur: 18, size: 5, color: "#fffbe8" },
        { type: "dust", pos: [0, 0.3, 0.5], start: 4, dur: 34, spread: 4.5, count: 14, color: "#fff6d8" },
      ],
      crowds: [],
    }, { top: "NONE OF THE TEACHERS", sub: "HAD EVER SEEN BEFORE" });
  },
  "ending:radiance": (d) => {
    const f = d.f1 - d.f0, hit = 0;
    return finalize(d.scene + ":" + d.v, f, COL_GOLD, {
      shadow: { focus: [0, 4, -2], extent: 28 },
      actors: [],
      camera: cam([0, 2.4, 14.4], [0, 7.0, -1.5], f, { push: 0.12, orbit: 8, fov: 48, shake: [sh(hit, 0.9, 18), rumble(0, f)] }),
      motionBlur: "off",
      vfx: [
        { type: "symbol", pos: [0, 8.2, -2.8], size: 4.8, start: 0, rotate: 0 },
        { type: "energy", pos: [0, 8.2, -2.6], radius: 2.8, color: "#fffbe8", n: 10, start: 0 },
        { type: "energy", pos: [0, 8.2, -2.4], radius: 2.2, color: "#ffe27a", n: 8, start: 0 },
        { type: "burst", pos: [0, 8.2, -2.4], start: hit, dur: 24, size: 3.2, color: "#fffbe8", gain: 1.2 },
        { type: "shockwave", pos: [0, 8.2, -2.4], start: hit, dur: 22, size: 8.0, color: "#ffffff", gain: 1.4 },
        { type: "shockwave", pos: [0, 8.2, -2.4], start: 6, dur: 22, size: 6.0, color: "#ffe27a" },
      ],
      crowds: [],
    }, { top: "RADIANCE", sub: "THE WHITE SYMBOL FILLED THE ARENA" });
  },
  "ending:roofCut": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, ROOF, {
      setParams: { active: 0.75 }, shadow: { focus: [0, 3, -2], extent: 24 },
      actors: [A({ c: "boy", x: -2.4, z: 1.2, yaw: 10, face: "deadpan", faces: [[0, "deadpan"], [Math.round(f * 0.5), "worried"], [Math.round(f * 0.8), "hollowShock"]], talk: false }, f)],
      camera: cam([0.2, 5.4, 18.5], [0, 5.6, -2.0], f, { push: 0.12, orbit: -7, whip: 1, fov: 47 }),
      crowds: [],
      vfx: [{ type: "dust", pos: [0, 0.2, 0], start: 2, dur: 34, spread: 4.5, count: 14, opacity: 0.35 }],
    }, { top: "ON THE SCHOOL ROOF", chips: ["3 BLACK SIRENS"] });
  },
  "ending:roofScream": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, ROOF_RED, {
      setParams: { active: 1 }, shadow: { focus: [0, 3, -2], extent: 24 },
      actors: [A({ c: "boy", x: -3.0, z: 1.4, yaw: 12, face: "hollowShock", faces: [[0, "hollowShock"], [Math.round(f * 0.55), "grittedAngry"]], clips: [[4, "cover"]], talk: false }, f)],
      camera: cam([0.2, 2.8, 16.2], [0, 5.6, -2.4], f, { push: 0.1, orbit: 7, fov: 48, shake: [rumble(0, f), sh(4, 0.55, 10)] }),
      motionBlur: "off",
      crowds: [],
      vfx: [
        { type: "burst", pos: [-5.4, 5.4, -2.0], start: 0, dur: 14, size: 1.9, color: "#ffb3bd", gain: 1.4 },
        { type: "burst", pos: [0, 5.4, -4.0], start: 3, dur: 14, size: 1.9, color: "#ffb3bd", gain: 1.4 },
        { type: "burst", pos: [5.4, 5.4, -2.0], start: 6, dur: 14, size: 1.9, color: "#ffb3bd", gain: 1.4 },
        { type: "energy", pos: [0, 7.0, -3.0], radius: 1.6, color: "#ff3048", n: 7, start: 0 },
      ],
    }, { shout: "SCREECH!", shoutColor: "#ffb3bd", top: "EVERY BLACK SIREN", sub: "SCREAMING" });
  },
  "ending:finale": (d) => {
    const f = d.f1 - d.f0, hit = wf(d, 376);
    return finalize(d.scene + ":" + d.v, f, ROOF_RED, {
      setParams: { active: 1 }, shadow: { focus: [0, 3, -2], extent: 24 },
      actors: [A({ c: "boy", x: -2.9, z: 1.4, yaw: 12, face: "grittedAngry", faces: [[0, "grittedAngry"], [Math.round(f * 0.55), "hollowShock"]], clips: [[0, "cover"]], talk: false }, f)],
      camera: cam([0.2, 2.6, 15.0], [0, 6.0, -2.2], f, { push: 0.1, orbit: -8, fov: 48, roll: -3, shake: [sh(hit, 0.9, 12), rumble(0, f)] }),
      motionBlur: "off",
      crowds: [],
      vfx: [
        { type: "energy", pos: [0, 7.2, -3.0], radius: 2.4, color: "#ff3048", n: 9, start: 0 },
        { type: "burst", pos: [0, 6.4, -3.0], start: hit, dur: 20, size: 3.8, color: "#ffb3bd", gain: 1.5 },
        { type: "shockwave", pos: [0, 6.4, -3.0], start: hit, dur: 22, size: 6.5, color: "#ffffff", gain: 1.5 },
        { type: "shockwave", pos: [0, 6.4, -3.0], start: hit + 1, dur: 24, size: 4.6, color: "#ff3048" },
        { type: "dust", pos: [0, 0.2, -1], start: 2, dur: 34, spread: 5, count: 16, opacity: 0.4 },
      ],
    }, { shout: "ALL AT ONCE!", shoutColor: "#ffb3bd", top: "EVERY SIREN", sub: "AT THE EXACT SAME TIME" });
  },
  "ending:title": (d) => {
    const f = d.f1 - d.f0;
    return finalize(d.scene + ":" + d.v, f, ROOF_DARK, {
      setParams: { active: 1 }, shadow: { focus: [0, 3, -2], extent: 24 },
      actors: [],
      camera: cam([0, 5.2, 18.5], [0, 6.2, -2.2], f, { push: 0.1, orbit: 5, fov: 47, shake: [rumble(0, f)] }),
      crowds: [],
      vfx: [
        { type: "symbol", pos: [0, 10.3, -2.8], size: 4.0, start: 0, rotate: 0 },
        { type: "energy", pos: [0, 10.3, -2.6], radius: 2.3, color: "#ffe27a", n: 8, start: 0 },
        { type: "shockwave", pos: [0, 10.3, -2.4], start: Math.max(0, wf(d, 376) - 2), dur: 22, size: 6.5, color: "#ffffff" },
      ],
    }, { title: { name: "NEGATIVE ONE", pill: "EVERY SIREN", tagline: "SCREAMING AT ONCE" } });
  },
};
