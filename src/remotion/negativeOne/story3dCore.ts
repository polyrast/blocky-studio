// Shared data helpers for the 3D rebuild of Negative One.
import { looks } from "../../engine/looks";
import type { Shot } from "./shots";
import { WORDS } from "./timeline";

export type V3 = [number, number, number];
export type Overlay = {
  top?: string;
  sub?: string;
  shout?: string;
  shoutColor?: string;
  chips?: string[];
  stats?: { k: string; v: string; c?: string }[];
  title?: { name: string; pill: string; tagline: string };
};
export type ShotCore = Record<string, unknown> & { overlay?: Overlay };

// ---- cast -----------------------------------------------------------------
export const CAST3D: Record<string, any> = {
  boy: { skin: "#eab38a", hair: { style: "sidePart", color: "#3b2b2b" }, outfit: { torso: { kind: "varsity", color: "#2f8f9c", strip: "#f2ead8", trim: "#1b5a66" }, sleeves: { color: "#2f8f9c" }, legs: { color: "#24304f", shoes: "#f4f0e8" } } },
  leo: { skin: "#c98b5e", hair: { style: "spikyTop", color: "#2e251f" }, outfit: { torso: { kind: "varsity", color: "#2f7a4e", strip: "#ffd75e", trim: "#f2ead8" }, sleeves: { color: "#2f7a4e" }, legs: { color: "#2b3a67", shoes: "#f2f0ee" } } },
  marcus: { skin: "#9c6a48", hair: { style: "spikyTop", color: "#1c1716" }, outfit: { torso: { kind: "varsity", color: "#b8202e", strip: "#f2cf62", trim: "#1b1324" }, sleeves: { color: "#b8202e" }, legs: { color: "#241c26", shoes: "#0e0d12" } } },
  coach: { skin: "#e8b088", hair: { style: "bald", color: "#3a2a1e" }, outfit: { torso: { kind: "plaid", color: "#1f4f78", color2: "#f2ead8" }, sleeves: { color: "#1f4f78", length: 0.5 }, legs: { color: "#1f2a44", length: 0.6, shoes: "#f2f0ee" } } },
  kid12: { skin: "#f3c9a2", hair: { style: "bob", color: "#b07b3e" }, outfit: { torso: { kind: "plain", color: "#5d7fb8" }, sleeves: { color: "#5d7fb8" }, legs: { color: "#2b3a67", shoes: "#f2f0ee" } } },
  kid12b: { skin: "#eab38a", hair: { style: "sidePart", color: "#5c3b28" }, outfit: { torso: { kind: "plain", color: "#3b5a8c" }, sleeves: { color: "#3b5a8c" }, legs: { color: "#3a3448", shoes: "#e8e2d8" } } },
  zeroKid: { skin: "#eab38a", hair: { style: "sidePart", color: "#5c3b28" }, outfit: { torso: { kind: "plain", color: "#8c98ab" }, sleeves: { color: "#8c98ab" }, legs: { color: "#4a5468", shoes: "#c8ccd4" } } },
  kid50: { skin: "#c98b5e", hair: { style: "spikyTop", color: "#2e251f" }, outfit: { torso: { kind: "varsity", color: "#b8202e", strip: "#ffd75e", trim: "#f2ead8" }, sleeves: { color: "#b8202e" }, legs: { color: "#2b3a67", shoes: "#f2f0ee" } } },
  kid50b: { skin: "#9c6a48", hair: { style: "beanie", color: "#d9c08a" }, outfit: { torso: { kind: "varsity", color: "#1f4f78", strip: "#8fd3ff", trim: "#f2ead8" }, sleeves: { color: "#1f4f78" }, legs: { color: "#1f2a44", shoes: "#f2f0ee" } } },
  kid34: { skin: "#eab38a", hair: { style: "curly", color: "#5c3b28" }, outfit: { torso: { kind: "plain", color: "#3f7a5a" }, sleeves: { color: "#3f7a5a" }, legs: { color: "#2b3a67", shoes: "#f2f0ee" } } },
  principal: { skin: "#d9b896", hair: { style: "bald", color: "#6a6660" }, outfit: { torso: { kind: "coat", color: "#2b2438", trim: "#c8a44a" }, sleeves: { color: "#2b2438" }, legs: { color: "#1a1624", shoes: "#0e0d12" } } },
  teacher1: { skin: "#eab38a", hair: { style: "bob", color: "#5c3b28" }, outfit: { torso: { kind: "plain", color: "#5d7fb8" }, sleeves: { color: "#5d7fb8" }, legs: { color: "#3a3448", shoes: "#f2f0ee" } } },
  teacher2: { skin: "#c98b5e", hair: { style: "sidePart", color: "#1f2740" }, outfit: { torso: { kind: "stripes", color: "#8c3b48", color2: "#f2ead8", bands: 6 }, sleeves: { color: "#8c3b48" }, legs: { color: "#2b2a3a", shoes: "#e8e2d8" } } },
  teacher3: { skin: "#f3c9a2", hair: { style: "bun", color: "#b07b3e" }, outfit: { torso: { kind: "plain", color: "#3f7a5a" }, sleeves: { color: "#3f7a5a" }, legs: { color: "#2b3a67", shoes: "#f2f0ee" } } },
  teacher4: { skin: "#9c6a48", hair: { style: "beanie", color: "#d9c08a" }, outfit: { torso: { kind: "plain", color: "#7a5a9c" }, sleeves: { color: "#7a5a9c" }, legs: { color: "#2b2438", shoes: "#f2f0ee" } } },
};
export const CAST_TAGS: Record<string, [string, string]> = {
  boy: ["-1", "#ff4757"], leo: ["LV 34", "#86f7b8"], marcus: ["LV 88", "#ff4757"], coach: ["LV 17", "#ffd75e"],
  kid12: ["LV 12", "#ffd75e"], kid12b: ["LV 12", "#ffd75e"], zeroKid: ["LV 0", "#b8c4d8"], kid50: ["LV 50", "#8fd3ff"], kid50b: ["LV 50", "#8fd3ff"],
  kid34: ["LV 34", "#86f7b8"], principal: ["LV 90", "#c8a44a"],
  teacher1: ["LV 31", "#ffe8c0"], teacher2: ["LV 62", "#ffe8c0"], teacher3: ["LV 44", "#ffe8c0"], teacher4: ["LV 58", "#ffe8c0"],
};

// ---- looks / environments -------------------------------------------------
const sky = (name: string, patch: Record<string, unknown> = {}) => ({ ...looks.get(name).sky, ...patch });
const lights = (name: string, patch: { hemi?: Record<string, unknown>; key?: Record<string, unknown> }) => {
  const l = looks.get(name).lights;
  return { hemi: { ...l.hemi, ...(patch.hemi ?? {}) }, key: { ...l.key, ...(patch.key ?? {}) } };
};

const TOWN_BASE = { set: "townBakery", look: "DAY_SUN", shadow: { focus: [0, 3, -5], extent: 28 } };
export const TOWN: ShotCore = { ...TOWN_BASE, lookOverrides: { fog: { color: "#cbd6e8", density: 0.0032 } } };
export const TOWN_WARM: ShotCore = { ...TOWN_BASE, shadow: { focus: [1, 3, -3], extent: 22 }, lookOverrides: { fog: { color: "#e2d0b8", density: 0.0032 } } };
export const TOWN_RED: ShotCore = {
  ...TOWN_BASE, shadow: { focus: [0, 3, -2], extent: 22 },
  lookOverrides: {
    sky: sky("DAY_SUN", { top: "#240810", horizon: "#6a1626", haze: "#4a1220", cloudLight: "#a84050", cloudDark: "#32101a", cloudCover: 0.35 }),
    fog: { color: "#3a0c18", density: 0.009 },
    lights: lights("DAY_SUN", { hemi: { sky: "#8a5a68", ground: "#3a1a24", intensity: 1.2 }, key: { color: "#ffd0c0", intensity: 2.5 } }),
  },
};
export const TOWN_BLUE: ShotCore = {
  ...TOWN_BASE, shadow: { focus: [0, 3, -2], extent: 22 },
  lookOverrides: {
    sky: sky("DAY_SUN", { top: "#16203a", horizon: "#2e4064", haze: "#3a4e78", cloudLight: "#7a96c0", cloudDark: "#202c48", cloudCover: 0.4 }),
    fog: { color: "#1b2640", density: 0.009 },
    lights: lights("DAY_SUN", { hemi: { sky: "#6a86b8", ground: "#1a2238", intensity: 1.25 }, key: { color: "#bfe6ff", intensity: 2.3 } }),
  },
};
export const TOWN_DARK: ShotCore = {
  ...TOWN_BASE, shadow: { focus: [0, 3, -2], extent: 22 },
  lookOverrides: {
    sky: sky("DAY_SUN", { top: "#1a0c2a", horizon: "#4a1a3a", haze: "#5a2440", cloudLight: "#9a4a6a", cloudDark: "#2a1030", cloudCover: 0.35 }),
    fog: { color: "#2a1028", density: 0.009 },
    lights: lights("DAY_SUN", { hemi: { sky: "#8a6aa8", ground: "#2a1a30", intensity: 1.15 }, key: { color: "#ffd0b0", intensity: 2.3 } }),
  },
};

export const ROOM: ShotCore = {
  set: "bedroom", look: "INTERIOR_NEUTRAL", shadow: { focus: [0, 3, -1], extent: 16 },
  lookOverrides: {
    fog: { color: "#e2d4c2", density: 0.0002 },
    lights: lights("INTERIOR_NEUTRAL", { hemi: { sky: "#f4eadc", ground: "#8a7a6a", intensity: 2.0 }, key: { color: "#fff0dc", intensity: 2.3, from: [0.5, 0.8, 0.9], shadow: true } }),
    post: { toneMapping: "none", exposure: 1, bloom: { strength: 0.2, radius: 0.6, threshold: 1.0 }, ao: { radius: 1.2, intensity: 1.1 }, grade: { saturation: 1.02, contrast: 1.0, lift: [0, 0, 0], gain: [1.04, 1.0, 0.94], gamma: 1, vignette: 0 } },
  },
};

export const SEWER: ShotCore = {
  set: "sewerCave", look: "RAIN_OVERCAST", shadow: { focus: [0, 3, -2], extent: 18 },
  lookOverrides: {
    sky: sky("RAIN_OVERCAST", { top: "#0a1c24", horizon: "#12303a", haze: "#163a44", cloudCover: 0.2 }),
    fog: { color: "#0c2630", density: 0.022 },
    lights: lights("RAIN_OVERCAST", { hemi: { sky: "#6aa8b0", ground: "#0e1c22", intensity: 1.25 }, key: { color: "#8fe8e8", intensity: 1.5, from: [0.35, 0.85, 0.8], shadow: true } }),
  },
};
export const SEWER_COLD: ShotCore = {
  ...SEWER,
  lookOverrides: {
    ...(SEWER.lookOverrides as object),
    fog: { color: "#0a1a30", density: 0.022 },
    lights: lights("RAIN_OVERCAST", { hemi: { sky: "#6a90c8", ground: "#0c1626", intensity: 1.25 }, key: { color: "#bfe6ff", intensity: 1.7, from: [0.35, 0.85, 0.8], shadow: true } }),
  },
};

const COL_BASE = { set: "colosseum", look: "DAY_SUN", shadow: { focus: [0, 3, -2], extent: 36 } };
export const COL: ShotCore = {
  ...COL_BASE,
  lookOverrides: {
    fog: { color: "#e6d4b4", density: 0.0014 },
    lights: lights("DAY_SUN", { key: { color: "#fff0dc", intensity: 3.1 } }),
  },
};
export const COL_DARK: ShotCore = {
  ...COL_BASE, shadow: { focus: [0, 3, -1], extent: 22 },
  lookOverrides: {
    sky: sky("DAY_SUN", { top: "#1c2238", horizon: "#3a4664", haze: "#4a5678", cloudLight: "#8a98c0", cloudDark: "#242c44", cloudCover: 0.5 }),
    fog: { color: "#1b2238", density: 0.01 },
    lights: lights("DAY_SUN", { hemi: { sky: "#6a7eb0", ground: "#1a2038", intensity: 1.25 }, key: { color: "#bfe6ff", intensity: 2.5 } }),
  },
};
export const COL_RED: ShotCore = {
  ...COL_BASE, shadow: { focus: [0, 3, -1], extent: 22 },
  lookOverrides: {
    sky: sky("DAY_SUN", { top: "#240810", horizon: "#6a1626", haze: "#4a1220", cloudLight: "#a84050", cloudDark: "#32101a", cloudCover: 0.35 }),
    fog: { color: "#3a0c18", density: 0.008 },
    lights: lights("DAY_SUN", { hemi: { sky: "#8a5a68", ground: "#3a1a24", intensity: 1.2 }, key: { color: "#ffd0c0", intensity: 2.6 } }),
  },
};
export const COL_COSMIC: ShotCore = {
  ...COL_BASE, shadow: { focus: [0, 3, -1], extent: 24 },
  lookOverrides: {
    sky: sky("DAY_SUN", { top: "#160a32", horizon: "#4a2470", haze: "#5a2e88", cloudLight: "#b07ae0", cloudDark: "#2a1450", cloudCover: 0.55 }),
    fog: { color: "#2a1450", density: 0.008 },
    lights: lights("DAY_SUN", { hemi: { sky: "#8a6ad0", ground: "#1a1030", intensity: 1.3 }, key: { color: "#ffe0b0", intensity: 2.6 } }),
  },
};
export const COL_GOLD: ShotCore = {
  ...COL_BASE, shadow: { focus: [0, 4, -2], extent: 28 },
  lookOverrides: {
    sky: sky("DAY_SUN", { top: "#f4e2a8", horizon: "#fff6dc", haze: "#fff2c8", cloudLight: "#fffbe8", cloudDark: "#e6d4a8", cloudCover: 0.35 }),
    fog: { color: "#fff2d0", density: 0.0035 },
    lights: lights("DAY_SUN", { hemi: { sky: "#fffbe8", ground: "#c8b088", intensity: 1.8 }, key: { color: "#fff6dc", intensity: 3.4, from: [-0.3, 0.85, 0.6] } }),
  },
};
export const COL_PURPLE: ShotCore = {
  ...COL_BASE, shadow: { focus: [0, 3, -1], extent: 24 },
  lookOverrides: {
    sky: sky("DAY_SUN", { top: "#2a1248", horizon: "#6a2a7a", haze: "#7a3a88", cloudLight: "#c07ae0", cloudDark: "#341858", cloudCover: 0.45 }),
    fog: { color: "#3a1a5a", density: 0.006 },
    lights: lights("DAY_SUN", { hemi: { sky: "#9a78d8", ground: "#24143a", intensity: 1.3 }, key: { color: "#ffe2c0", intensity: 2.7 } }),
  },
};
export const SKY: ShotCore = {
  set: "roofTop", setParams: { active: 0 }, look: "DAY_SUN", shadow: { focus: [0, 8, -4], extent: 30 },
  lookOverrides: {
    sky: sky("DAY_SUN", { top: "#2a6ac8", horizon: "#9fd8ff", haze: "#cfeaff", cloudLight: "#ffffff", cloudDark: "#b0c4dc", cloudCover: 0.7 }),
    fog: { color: "#b8d8f2", density: 0.0012 },
    lights: lights("DAY_SUN", { hemi: { sky: "#eaf4ff", ground: "#8a94a8", intensity: 1.35 }, key: { color: "#fff6e8", intensity: 3.0 } }),
  },
};
export const GYM: ShotCore = {
  set: "gymHall", look: "INTERIOR_NEUTRAL", shadow: { focus: [0, 3, 0], extent: 18 },
  lookOverrides: {
    fog: { color: "#d8c8b4", density: 0.0012 },
    lights: lights("INTERIOR_NEUTRAL", { hemi: { sky: "#fff2e2", ground: "#9a8270", intensity: 1.95 }, key: { color: "#fff0dc", intensity: 2.1, from: [0.4, 0.8, 0.8], shadow: true } }),
    post: { toneMapping: "none", exposure: 1, bloom: { strength: 0.22, radius: 0.6, threshold: 1.0 }, ao: { radius: 1.2, intensity: 1.1 }, grade: { saturation: 1.03, contrast: 1.0, lift: [0, 0, 0], gain: [1.04, 1.0, 0.94], gamma: 1, vignette: 0 } },
  },
};
export const GYM_DARK: ShotCore = {
  ...GYM,
  lookOverrides: {
    ...(GYM.lookOverrides as object),
    fog: { color: "#3a3040", density: 0.008 },
    lights: lights("INTERIOR_NEUTRAL", { hemi: { sky: "#b0a0c0", ground: "#3a2c40", intensity: 1.25 }, key: { color: "#ffd8c0", intensity: 2.2, from: [0.4, 0.8, 0.8], shadow: true } }),
  },
};
export const LOCKERS: ShotCore = {
  set: "lockerHall", look: "INTERIOR_NEUTRAL", shadow: { focus: [0, 3, 0], extent: 14 },
  lookOverrides: {
    fog: { color: "#d0d4d8", density: 0.001 },
    lights: lights("INTERIOR_NEUTRAL", { hemi: { sky: "#eef4fa", ground: "#7a8a98", intensity: 1.9 }, key: { color: "#f4f8ff", intensity: 1.9, from: [0.4, 0.8, 0.9], shadow: true } }),
    post: { toneMapping: "none", exposure: 1, bloom: { strength: 0.2, radius: 0.6, threshold: 1.0 }, ao: { radius: 1.2, intensity: 1.1 }, grade: { saturation: 1.0, contrast: 1.0, lift: [0, 0, 0], gain: [1.0, 1.0, 1.02], gamma: 1, vignette: 0 } },
  },
};
export const LOCKERS_RED: ShotCore = {
  ...LOCKERS,
  lookOverrides: {
    ...(LOCKERS.lookOverrides as object),
    sky: sky("INTERIOR_NEUTRAL", { top: "#2a0a16", horizon: "#5a1424", haze: "#5a1424" }),
    fog: { color: "#4a1020", density: 0.009 },
    lights: lights("INTERIOR_NEUTRAL", { hemi: { sky: "#b06a78", ground: "#3a1a24", intensity: 1.3 }, key: { color: "#ffb8c0", intensity: 2.2, from: [0.4, 0.8, 0.9], shadow: true } }),
  },
};
const ROOF_SKY = { top: "#1a0b2a", horizon: "#5a2440", haze: "#6a2c4a", cloudLight: "#a84a68", cloudDark: "#2a1030", cloudCover: 0.45 };
export const ROOF: ShotCore = {
  set: "roofTop", setParams: { active: 1 }, look: "DUSK_MAGENTA", shadow: { focus: [0, 3, -2], extent: 24 },
  lookOverrides: {
    sky: sky("DUSK_MAGENTA", ROOF_SKY),
    fog: { color: "#3a1a3a", density: 0.007 },
    lights: lights("DUSK_MAGENTA", { hemi: { sky: "#8a6aa8", ground: "#1a1028", intensity: 1.15 }, key: { color: "#ffc0a0", intensity: 2.0, from: [-0.3, 0.7, 0.8], shadow: true } }),
  },
};
export const ROOF_RED: ShotCore = {
  ...ROOF, setParams: { active: 1 },
  lookOverrides: {
    sky: sky("DUSK_MAGENTA", { top: "#12040c", horizon: "#521222", haze: "#641a2c", cloudLight: "#b8344a", cloudDark: "#260812", cloudCover: 0.55 }),
    fog: { color: "#240a14", density: 0.0055 },
    lights: lights("DUSK_MAGENTA", { hemi: { sky: "#9a5466", ground: "#1c0812", intensity: 1.0 }, key: { color: "#ffd0c4", intensity: 1.9, from: [-0.3, 0.7, 0.8], shadow: true } }),
  },
};
export const ROOF_DARK: ShotCore = {
  ...ROOF,
  lookOverrides: {
    sky: sky("DUSK_MAGENTA", { top: "#100818", horizon: "#3a1430", haze: "#4a1a3a", cloudLight: "#7a2e4e", cloudDark: "#1a0a20", cloudCover: 0.4 }),
    fog: { color: "#1e0c26", density: 0.008 },
    lights: lights("DUSK_MAGENTA", { hemi: { sky: "#6a4a88", ground: "#120a1c", intensity: 1.05 }, key: { color: "#ffb49a", intensity: 1.9, from: [-0.3, 0.7, 0.8], shadow: true } }),
  },
};

// ---- actor helper ---------------------------------------------------------
export type ActorOpts = {
  c: string; x: number; z: number; yaw?: number; tag?: string | null; tagColor?: string; scale?: number;
  face?: string; faces?: [number, string][]; clips?: [number, string][]; talk?: boolean | [number, number][]; look?: [number, number]; blink?: boolean;
};
const ALT: Record<string, string> = {
  neutralTalk: "mouthSmall", mouthSmall: "neutralTalk", deadpan: "smug", smug: "deadpan", worried: "neutralTalk", blank: "worried",
  bigHappy: "dotSmile", laugh: "bigHappy", angryTalk: "grittedAngry", angryFrown: "angryTalk", hollowShock: "scream", scream: "hollowShock",
  nervous: "worried", grittedAngry: "angryFrown", happyArcs: "dotSmile", dotSmile: "happyArcs", disgust: "deadpan",
};
export const A = (o: ActorOpts, frames: number): Record<string, unknown> => {
  const tagInfo = CAST_TAGS[o.c];
  const tag = o.tag === null ? undefined : o.tag ?? tagInfo?.[0];
  const tagColor = o.tagColor ?? (o.tag !== undefined ? tagInfo?.[1] : tagInfo?.[1]);
  const faceList: { f: number; v: string }[] = [];
  const first = o.face ?? "neutralTalk";
  faceList.push({ f: 0, v: first });
  for (const [f, v] of o.faces ?? []) faceList.push({ f, v });
  faceList.sort((a, b) => a.f - b.f);
  // never hold one expression longer than about a second: add a swap if only one face is given
  if (faceList.length === 1 && frames >= 30) faceList.push({ f: Math.round(frames * 0.58), v: ALT[first] ?? "neutralTalk" });
  const talk: [number, number][] | undefined = o.talk === true ? [[0, frames - 1]] : Array.isArray(o.talk) ? o.talk : undefined;
  return {
    character: o.c, pos: [o.x, o.z], yaw: o.yaw ?? 0,
    ...(tag !== undefined ? { tag } : {}), ...(tag !== undefined && tagColor ? { tagColor } : {}),
    ...(o.scale ? { scale: o.scale } : {}),
    ...(o.clips?.length ? { clips: o.clips.map(([at, clip]) => ({ clip, at })) } : {}),
    faces: faceList,
    ...(talk ? { talk } : {}), ...(o.look ? { look: o.look } : {}), ...(o.blink === false ? { blink: false } : {}),
    contactShadow: 0.65,
  };
};

// ---- camera helper --------------------------------------------------------
const rot = (p: V3, t: V3, deg: number, s: number): V3 => {
  const a = (deg * Math.PI) / 180, dx = (p[0] - t[0]) * s, dz = (p[2] - t[2]) * s, dy = (p[1] - t[1]) * s;
  return [t[0] + dx * Math.cos(a) - dz * Math.sin(a), t[1] + dy, t[2] + dx * Math.sin(a) + dz * Math.cos(a)];
};
export type CamOpts = { push?: number; orbit?: number; fov?: number; whip?: number; roll?: number; shake?: any[] };
export const cam = (pos: V3, target: V3, frames: number, o: CamOpts = {}) => {
  const end = rot(pos, target, o.orbit ?? 0, 1 - (o.push ?? 0.12));
  const keys: any[] = [];
  if (o.whip) {
    const s = o.whip;
    keys.push({ f: -1, pos: [pos[0] + s * 6, pos[1], pos[2]], target: [target[0] + s * 6.5, target[1], target[2]] });
    keys.push({ f: 5, pos, target, ease: "easeOutCubic" });
    keys.push({ f: frames - 1, pos: end, target, ease: "linear" });
  } else {
    keys.push({ f: 0, pos, target });
    keys.push({ f: frames - 1, pos: end, target, ease: "linear" });
  }
  return {
    fov: o.fov ?? 47, keys,
    ...(o.shake?.length ? { shake: o.shake } : {}), ...(o.roll ? { roll: o.roll } : {}),
  };
};
export const sh = (f0: number, amp = 0.6, len = 10, decay = 0.75, mode: "alt" | "random" = "alt") => ({ f0, f1: f0 + len, ampDeg: [amp, amp], mode, decay });
export const rumble = (f0 = 0, len = 40) => ({ f0, f1: f0 + len, ampDeg: [0.04, 0.35], mode: "alt" as const, bursts: 2 });
export const wf = (def: Shot, wi: number) => Math.max(0, Math.round(WORDS[wi].t * 30) - def.f0);

export const crowd = (count: number, area: [number, number, number, number], o: Record<string, unknown> = {}) => ({
  palette: "fire", count, area, facing: 0, cheer: 0.2, seed: 3, mood: "calm", ...o,
});
export const colCrowd = (seed: number, count = 14, ring = false) => {
  if (!ring) return [{ ...crowd(count, [-14, -16, 14, -9], { palette: "fire", cheer: 0.25, seed, mood: "ooh" }) }];
  return [
    { ...crowd(Math.ceil(count * 0.55), [-13, -16, 13, -9], { palette: "fire", cheer: 0.25, seed, mood: "ooh" }) },
    { ...crowd(Math.ceil(count * 0.22), [-17, -9, -12, 5], { palette: "water", facing: 90, cheer: 0.2, seed: seed + 1, mood: "ooh" }) },
    { ...crowd(Math.ceil(count * 0.22), [12, -9, 17, 5], { palette: "water", facing: -90, cheer: 0.2, seed: seed + 2, mood: "ooh" }) },
  ];
};

// transform non-enumerable overlay out of the shot spec
export const finalize = (id: string, frames: number, env: ShotCore, body: Record<string, unknown>, overlay?: Overlay) => {
  const { overlay: _ov, ...envRest } = env;
  return { shot: { id, frames, ...envRest, ...body }, overlay };
};
