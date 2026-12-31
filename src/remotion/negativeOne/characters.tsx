// 2D/2.5D anime-cartoon characters: the narrator (boy), Marcus, Leo, Coach, students.
// All characters use local coordinates with feet at (0, 0) and draw upward in negative Y.
import React from "react";
import { FloatingNumber, INK, hash, range } from "./ui";

type BoyPose =
  | "stand"
  | "lookUp"
  | "ready"
  | "punch"
  | "swing"
  | "openHand"
  | "sheepish"
  | "point"
  | "pockets"
  | "shrug";

type BoyExpr = "neutral" | "deadpan" | "wide" | "happy" | "worried" | "shout" | "determined" | "closed" | "smug" | "awe";

const boyArms: Record<BoyPose, { l: [number, number]; r: [number, number] }> = {
  stand: { l: [-92, -190], r: [92, -190] },
  lookUp: { l: [-92, -190], r: [92, -190] },
  ready: { l: [-64, -360], r: [64, -360] },
  punch: { l: [-105, -240], r: [208, -340] },
  swing: { l: [-95, -220], r: [236, -310] },
  openHand: { l: [-92, -190], r: [118, -470] },
  sheepish: { l: [-92, -190], r: [48, -480] },
  point: { l: [-92, -190], r: [186, -330] },
  pockets: { l: [-66, -250], r: [66, -250] },
  shrug: { l: [-150, -260], r: [150, -260] },
};

export const Boy: React.FC<{
  x: number;
  y: number;
  s?: number;
  pose?: BoyPose;
  expr?: BoyExpr;
  mouth?: number;
  flip?: boolean;
  rim?: string;
  glowHand?: string;
  shadow?: boolean;
  tilt?: number;
  sweat?: boolean;
  glitch?: boolean;
  frame?: number;
}> = ({ x, y, s = 1, pose = "stand", expr = "neutral", mouth = 0, flip = false, rim = "#9be8ff", glowHand, shadow = true, tilt = 0, sweat = false, glitch = false }) => {
  const arms = boyArms[pose];
  const L: [number, number] = [-72, -318], R: [number, number] = [72, -318];
  const armColor = "#2f8f9c", armShade = "#1f6b78", skin = "#f6c9a0", skinShade = "#e3a77c";
  const headTilt = pose === "lookUp" ? -10 : pose === "sheepish" ? 8 : 0;
  const armPath = (sh: number[], hand: number[], bend = 1) => {
    const mx = (sh[0] + hand[0]) / 2 + (sh[0] < 0 ? -22 : 22) * bend + (Math.abs(hand[1] - sh[1]) < 40 ? 0 : (sh[0] < 0 ? 14 : -14));
    const my = (sh[1] + hand[1]) / 2 + 14;
    return `M${sh[0]} ${sh[1]} Q${mx} ${my} ${hand[0]} ${hand[1]}`;
  };
  const eyes = (() => {
    if (expr === "happy" || expr === "closed") {
      return (
        <g stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round">
          <path d="M-44 -424 Q-28 -442 -12 -424" />
          <path d="M12 -424 Q28 -442 44 -424" />
        </g>
      );
    }
    const wide = expr === "wide" || expr === "awe" || expr === "shout";
    const lid = expr === "deadpan" ? 0.52 : expr === "smug" ? 0.6 : 1;
    const rx = wide ? 20 : 16, ry = wide ? 24 : 20;
    return (
      <g>
        {[-28, 28].map((ex, i) => (
          <g key={i}>
            <ellipse cx={ex} cy={-424} rx={rx} ry={ry} fill="#fffdf5" stroke={INK} strokeWidth={6} />
            <ellipse cx={ex + (expr === "worried" ? (i ? 4 : -4) : 0)} cy={-420 + (expr === "worried" ? 4 : 0)} rx={wide ? 9 : 11} ry={wide ? 12 : 13} fill="#27767b" />
            <ellipse cx={ex + (expr === "worried" ? (i ? 4 : -4) : 0)} cy={-418 + (expr === "worried" ? 4 : 0)} rx={wide ? 4 : 6} ry={wide ? 6 : 7} fill="#12101c" />
            <circle cx={ex + 4} cy={-430} r={wide ? 4 : 5} fill="#ffffff" />
            <path d={`M${ex - rx} -424 Q${ex} ${-424 - ry * lid - 2} ${ex + rx} -424`} fill="#f6c9a0" stroke="none" opacity={expr === "deadpan" || expr === "smug" ? 1 : 0} />
            {expr === "deadpan" || expr === "smug" ? <line x1={ex - rx} y1={-424} x2={ex + rx} y2={-424} stroke={INK} strokeWidth={7} /> : null}
          </g>
        ))}
        {expr === "wide" || expr === "awe" ? (
          <g fill="#ffffff" opacity={0.9}>
            <circle cx={-36} cy={-416} r={2.5} />
            <circle cx={20} cy={-416} r={2.5} />
          </g>
        ) : null}
      </g>
    );
  })();
  const brows = (() => {
    const colour = INK;
    switch (expr) {
      case "worried":
        return <g stroke={colour} strokeWidth={8} strokeLinecap="round"><path d="M-46 -456 L-16 -464" /><path d="M16 -464 L46 -456" /></g>;
      case "determined":
      case "shout":
        return <g stroke={colour} strokeWidth={9} strokeLinecap="round"><path d="M-48 -458 L-14 -448" /><path d="M14 -448 L48 -458" /></g>;
      case "deadpan":
        return <g stroke={colour} strokeWidth={8} strokeLinecap="round"><path d="M-44 -450 L-14 -450" /><path d="M14 -450 L44 -450" /></g>;
      case "smug":
        return <g stroke={colour} strokeWidth={8} strokeLinecap="round"><path d="M-46 -452 L-14 -460" /><path d="M14 -456 L46 -450" /></g>;
      case "awe":
        return <g stroke={colour} strokeWidth={7} strokeLinecap="round"><path d="M-46 -462 Q-30 -472 -14 -462" /><path d="M14 -462 Q30 -472 46 -462" /></g>;
      default:
        return <g stroke={colour} strokeWidth={8} strokeLinecap="round"><path d="M-46 -456 L-14 -460" /><path d="M14 -460 L46 -456" /></g>;
    }
  })();
  const mouthEl = (() => {
    const mo = Math.max(0, Math.min(1, mouth));
    if (expr === "shout") {
      return <ellipse cx={0} cy={-382} rx={22 + mo * 9} ry={10 + mo * 16} fill="#7c2635" stroke={INK} strokeWidth={7} />;
    }
    if (mo > 0.12) {
      return (
        <g>
          <ellipse cx={0} cy={-380} rx={15 + mo * 6} ry={4 + mo * 15} fill="#7c2635" stroke={INK} strokeWidth={6} />
          {expr === "happy" ? <rect x={-9} y={-385} width={18} height={5} rx={2} fill="#fff8ee" /> : null}
        </g>
      );
    }
    if (expr === "happy") return <path d="M-22 -386 Q0 -362 22 -386" fill="#7c2635" stroke={INK} strokeWidth={7} strokeLinejoin="round" />;
    if (expr === "wide" || expr === "awe") return <ellipse cx={0} cy={-380} rx={9} ry={11} fill="#7c2635" stroke={INK} strokeWidth={6} />;
    if (expr === "smug") return <path d="M-16 -382 Q6 -368 24 -386" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />;
    if (expr === "deadpan") return <line x1={-16} y1={-380} x2={16} y2={-380} stroke={INK} strokeWidth={7} strokeLinecap="round" />;
    if (expr === "worried") return <path d="M-18 -376 Q-8 -386 0 -378 Q8 -370 18 -382" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
    return <path d="M-14 -382 Q0 -370 16 -382" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />;
  })();

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${tilt})`}>
      {shadow ? <ellipse cx={0} cy={8} rx={118} ry={22} fill="#0e0a18" opacity={0.28} /> : null}
      {/* legs */}
      <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
        <rect x={-48} y={-160} width={44} height={150} rx={14} fill="#2b3158" />
        <rect x={4} y={-160} width={44} height={150} rx={14} fill="#252a4d" />
        {/* sneakers */}
        <path d="M-62 -22 Q-74 -2 -52 2 L-10 2 Q2 -2 -4 -22 Z" fill="#ff8a3d" />
        <path d="M2 -22 Q-6 -2 14 2 L58 2 Q70 -2 58 -22 Z" fill="#ff8a3d" />
        <rect x={-56} y={-14} width={42} height={7} rx={3} fill="#fff2dc" stroke="none" />
        <rect x={4} y={-14} width={48} height={7} rx={3} fill="#fff2dc" stroke="none" />
      </g>
      {/* back arm */}
      <path d={armPath(L, arms.l, -1)} fill="none" stroke={INK} strokeWidth={58} strokeLinecap="round" />
      <path d={armPath(L, arms.l, -1)} fill="none" stroke={armShade} strokeWidth={44} strokeLinecap="round" />
      <circle cx={arms.l[0]} cy={arms.l[1]} r={24} fill={skin} stroke={INK} strokeWidth={8} />
      {/* torso hoodie */}
      <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
        <path d="M-82 -332 Q-94 -250 -70 -148 L70 -148 Q94 -250 82 -332 Q0 -356 -82 -332 Z" fill={armColor} />
        <path d="M-82 -332 Q-94 -250 -70 -148 L-24 -148 Q-46 -250 -38 -340 Z" fill={armShade} opacity={0.75} />
        <path d="M-44 -350 Q0 -310 44 -350 Q30 -376 0 -378 Q-30 -376 -44 -350 Z" fill="#e9d6b8" />
        <line x1={0} y1={-336} x2={0} y2={-150} stroke={INK} strokeWidth={6} />
        <path d="M-14 -260 L8 -292 L-2 -292 L16 -322 L4 -270 L14 -270 Z" fill="#ffd75e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-70 -188 Q0 -168 70 -188 L66 -150 Q0 -132 -66 -150 Z" fill="#247a87" />
      </g>
      {/* front arm */}
      <path d={armPath(R, arms.r, 1)} fill="none" stroke={INK} strokeWidth={58} strokeLinecap="round" />
      <path d={armPath(R, arms.r, 1)} fill="none" stroke={armColor} strokeWidth={44} strokeLinecap="round" />
      <circle cx={arms.r[0]} cy={arms.r[1]} r={25} fill={skin} stroke={INK} strokeWidth={8} />
      {glowHand ? (
        <g>
          <circle cx={arms.r[0]} cy={arms.r[1]} r={64} fill={glowHand} opacity={0.35} />
          <circle cx={arms.r[0]} cy={arms.r[1]} r={38} fill={glowHand} opacity={0.5} />
        </g>
      ) : null}
      {/* head */}
      <g transform={`rotate(${headTilt} 0 -400)`}>
        {/* ears */}
        <circle cx={-68} cy={-414} r={16} fill={skinShade} stroke={INK} strokeWidth={8} />
        <circle cx={68} cy={-414} r={16} fill={skinShade} stroke={INK} strokeWidth={8} />
        {/* face */}
        <path d="M-70 -428 Q-72 -362 -42 -342 Q0 -322 42 -342 Q72 -362 70 -428 Q68 -484 0 -486 Q-68 -484 -70 -428 Z" fill={skin} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        {/* cheek shade + rim */}
        <path d="M38 -462 Q66 -440 66 -404 Q62 -364 40 -346 Q52 -392 38 -462 Z" fill={skinShade} opacity={0.55} />
        <path d="M50 -470 Q72 -444 64 -398" fill="none" stroke={rim} strokeWidth={7} strokeLinecap="round" opacity={0.8} />
        {/* hair */}
        <path d="M-78 -424 Q-98 -470 -66 -512 L-52 -546 L-34 -512 L-16 -566 L6 -522 L34 -560 L42 -516 L74 -536 L68 -496 Q80 -464 72 -430 Q64 -474 42 -480 Q18 -464 0 -486 Q-22 -462 -48 -480 Q-68 -470 -78 -424 Z" fill="#222b4d" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <path d="M-54 -512 Q-30 -532 -8 -512" fill="none" stroke="#5a79c9" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
        <path d="M26 -526 Q44 -512 54 -494" fill="none" stroke="#5a79c9" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
        {eyes}
        {brows}
        {/* nose */}
        <path d="M2 -408 Q-4 -396 4 -394" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        {/* blush */}
        <ellipse cx={-46} cy={-388} rx={12} ry={6} fill="#f58d82" opacity={0.45} />
        <ellipse cx={46} cy={-388} rx={12} ry={6} fill="#f58d82" opacity={0.45} />
        {mouthEl}
        {sweat ? (
          <g>
            <path d="M58 -458 Q48 -438 60 -432 Q74 -436 58 -458 Z" fill="#9fe3ff" stroke={INK} strokeWidth={4} />
            <path d="M74 -410 Q66 -396 76 -390 Q88 -396 74 -410 Z" fill="#9fe3ff" stroke={INK} strokeWidth={4} />
          </g>
        ) : null}
      </g>
      {glitch ? (
        <g>
          <rect x={-120} y={-470} width={240} height={14} fill="#ff3b5c" opacity={0.65} />
          <rect x={-90} y={-390} width={200} height={9} fill="#4ee6ff" opacity={0.65} />
        </g>
      ) : null}
    </g>
  );
};

// ------------------------------------------------------------------ Marcus (Lv. 88 bully)
type MarcusPose = "loom" | "laugh" | "knuckles" | "windup" | "hook" | "shocked" | "float" | "launch" | "point" | "hidden";
type MarcusExpr = "smug" | "laugh" | "grit" | "shocked" | "blank" | "smile";

const marcusFist = (pose: MarcusPose) => {
  switch (pose) {
    case "windup":
      return { l: [-150, -300] as [number, number], r: [-170, -520] as [number, number] };
    case "hook":
      return { l: [-140, -350] as [number, number], r: [120, -420] as [number, number] };
    case "knuckles":
      return { l: [-56, -440] as [number, number], r: [56, -440] as [number, number] };
    case "laugh":
      return { l: [-130, -320] as [number, number], r: [100, -400] as [number, number] };
    case "shocked":
      return { l: [-200, -560] as [number, number], r: [200, -560] as [number, number] };
    case "float":
    case "launch":
      return { l: [-180, -400] as [number, number], r: [180, -400] as [number, number] };
    case "point":
      return { l: [-130, -320] as [number, number], r: [190, -470] as [number, number] };
    default:
      return { l: [-130, -270] as [number, number], r: [130, -270] as [number, number] };
  }
};

export const Marcus: React.FC<{
  x: number;
  y: number;
  s?: number;
  pose?: MarcusPose;
  expr?: MarcusExpr;
  mouth?: number;
  flip?: boolean;
  rim?: string;
  number?: string;
  numberColor?: string;
  numberGlow?: string;
  numberSize?: number;
  numberOffset?: number;
  numberOpacity?: number;
  numberGlitch?: boolean;
  frame?: number;
  tint?: string;
  tintOpacity?: number;
}> = ({ x, y, s = 1, pose = "loom", expr = "smug", mouth = 0, flip = false, rim = "#ffd0a0", number = "88", numberColor = "#ff4757", numberGlow = "#ff2e4d", numberSize = 110, numberOffset = 0, numberOpacity = 1, numberGlitch = false, frame = 0, tint, tintOpacity = 0 }) => {
  const { l, r } = marcusFist(pose);
  const L: [number, number] = [-128, -500], R: [number, number] = [128, -500];
  const skin = "#c98b5e", skinShade = "#a56b43", jacket = "#b8202e", jacketShade = "#8a1522", sleeve = "#f1e3cf";
  const armPath = (sh: [number, number], hand: [number, number]) => {
    const mx = (sh[0] + hand[0]) / 2 + (sh[0] < 0 ? -36 : 36);
    const my = (sh[1] + hand[1]) / 2 + 8;
    return `M${sh[0]} ${sh[1]} Q${mx} ${my} ${hand[0]} ${hand[1]}`;
  };
  const mo = Math.max(0, Math.min(1, mouth));
  const headTilt = pose === "laugh" ? -14 : expr === "shocked" ? 8 : 0;
  const eyesEl = (() => {
    if (expr === "shocked") {
      return (
        <g>
          {[-34, 34].map((ex, i) => (
            <g key={i}>
              <circle cx={ex} cy={-610} r={24} fill="#fffdf5" stroke={INK} strokeWidth={7} />
              <circle cx={ex} cy={-610} r={5} fill="#1b1324" />
            </g>
          ))}
        </g>
      );
    }
    if (expr === "laugh") {
      return <g stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round"><path d="M-52 -606 Q-34 -628 -16 -606" /><path d="M16 -606 Q34 -628 52 -606" /></g>;
    }
    if (expr === "blank") {
      return (
        <g>
          {[-34, 34].map((ex, i) => (
            <g key={i}>
              <ellipse cx={ex} cy={-612} rx={20} ry={18} fill="#fffdf5" stroke={INK} strokeWidth={7} />
              <circle cx={ex} cy={-612} r={7} fill="#3b6c36" />
              <circle cx={ex} cy={-612} r={3} fill="#12101c" />
            </g>
          ))}
        </g>
      );
    }
    return (
      <g>
        {[-34, 34].map((ex, i) => (
          <g key={i}>
            <ellipse cx={ex} cy={-610} rx={19} ry={15} fill="#fffdf5" stroke={INK} strokeWidth={7} />
            <circle cx={ex - 4} cy={-610} r={8} fill="#3b6c36" />
            <circle cx={ex - 4} cy={-610} r={3.5} fill="#12101c" />
            <circle cx={ex - 7} cy={-615} r={3} fill="#ffffff" />
            <line x1={ex - 20} y1={-620} x2={ex + 20} y2={-620} stroke={INK} strokeWidth={7} />
          </g>
        ))}
      </g>
    );
  })();
  const mouthEl = (() => {
    if (expr === "shocked") return <ellipse cx={0} cy={-562} rx={24} ry={22 + mo * 18} fill="#5a1a25" stroke={INK} strokeWidth={8} />;
    if (expr === "laugh" || mo > 0.12) {
      return (
        <g>
          <path d={`M-42 -576 Q0 ${-538 + mo * 22} 42 -576 Q0 -562 -42 -576 Z`} fill="#5a1a25" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <path d="M-34 -574 L34 -574 L30 -562 L-30 -562 Z" fill="#fff8ee" />
          <ellipse cx={0} cy={-556 + mo * 8} rx={16} ry={8 + mo * 8} fill="#c2404e" />
        </g>
      );
    }
    if (expr === "grit") return <path d="M-34 -570 L34 -570 L26 -550 L-26 -550 Z" fill="#fff8ee" stroke={INK} strokeWidth={8} strokeLinejoin="round" />;
    if (expr === "smile") return <path d="M-34 -578 Q0 -548 38 -580" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />;
    return <path d="M-36 -576 Q-6 -552 42 -586" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />;
  })();

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={8} rx={210} ry={34} fill="#0e0a18" opacity={0.3} />
      {/* legs */}
      <g stroke={INK} strokeWidth={11} strokeLinejoin="round">
        <rect x={-92} y={-250} width={74} height={238} rx={20} fill="#242842" />
        <rect x={18} y={-250} width={74} height={238} rx={20} fill="#1e223a" />
        <path d="M-126 -36 Q-146 -2 -108 4 L-24 4 Q-4 -6 -12 -36 Z" fill="#f3ead7" />
        <path d="M12 -36 Q-2 -6 24 4 L108 4 Q136 -2 118 -36 Z" fill="#f3ead7" />
        <rect x={-118} y={-22} width={92} height={10} rx={4} fill={jacket} stroke="none" />
        <rect x={22} y={-22} width={92} height={10} rx={4} fill={jacket} stroke="none" />
      </g>
      {/* back arm */}
      <path d={armPath(L, l)} fill="none" stroke={INK} strokeWidth={92} strokeLinecap="round" />
      <path d={armPath(L, l)} fill="none" stroke={sleeve} strokeWidth={74} strokeLinecap="round" />
      <circle cx={l[0]} cy={l[1]} r={44} fill={skin} stroke={INK} strokeWidth={11} />
      {/* torso */}
      <g stroke={INK} strokeWidth={11} strokeLinejoin="round">
        <path d="M-166 -500 Q-184 -360 -122 -232 L122 -232 Q184 -360 166 -500 Q0 -534 -166 -500 Z" fill={jacket} />
        <path d="M-166 -500 Q-184 -360 -122 -232 L-52 -232 Q-112 -360 -104 -520 Z" fill={jacketShade} opacity={0.85} />
        <path d="M-66 -516 Q0 -450 66 -516 L44 -542 Q0 -520 -44 -542 Z" fill={sleeve} />
        <line x1={0} y1={-500} x2={0} y2={-232} stroke={INK} strokeWidth={8} />
        <circle cx={72} cy={-408} r={52} fill={sleeve} />
        <text x={72} y={-390} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={74} fill={jacket} stroke={INK} strokeWidth={4} paintOrder="stroke fill">M</text>
        <path d="M-120 -250 L120 -250" stroke={sleeve} strokeWidth={14} />
      </g>
      {/* front arm */}
      <path d={armPath(R, r)} fill="none" stroke={INK} strokeWidth={92} strokeLinecap="round" />
      <path d={armPath(R, r)} fill="none" stroke={sleeve} strokeWidth={74} strokeLinecap="round" />
      <circle cx={r[0]} cy={r[1]} r={46} fill={skin} stroke={INK} strokeWidth={11} />
      {pose === "knuckles" ? (
        <g stroke={INK} strokeWidth={8} strokeLinecap="round">
          <path d="M-24 -468 L24 -468" stroke="#f6c9a0" strokeWidth={5} />
          <path d="M-30 -452 L30 -452" stroke="#f6c9a0" strokeWidth={5} />
        </g>
      ) : null}
      {/* head */}
      <g transform={`rotate(${headTilt} 0 -590)`}>
        <ellipse cx={-92} cy={-598} rx={18} ry={24} fill={skinShade} stroke={INK} strokeWidth={10} />
        <ellipse cx={92} cy={-598} rx={18} ry={24} fill={skinShade} stroke={INK} strokeWidth={10} />
        <path d="M-96 -622 Q-100 -548 -58 -530 Q0 -504 58 -530 Q100 -548 96 -622 Q94 -690 0 -696 Q-94 -690 -96 -622 Z" fill={skin} stroke={INK} strokeWidth={11} strokeLinejoin="round" />
        <path d="M52 -684 Q94 -652 84 -566 Q74 -536 50 -526 Q70 -606 52 -684 Z" fill={skinShade} opacity={0.55} />
        <path d="M70 -682 Q96 -646 84 -586" fill="none" stroke={rim} strokeWidth={8} opacity={0.75} strokeLinecap="round" />
        {/* flat-top blonde hair */}
        <path d="M-102 -652 L-108 -724 Q-104 -760 0 -764 Q104 -760 108 -724 L102 -652 Q78 -692 40 -684 Q0 -704 -40 -684 Q-78 -692 -102 -652 Z" fill="#f2cf62" stroke={INK} strokeWidth={11} strokeLinejoin="round" />
        <path d="M-70 -742 Q0 -756 72 -738" fill="none" stroke="#fff0a8" strokeWidth={7} opacity={0.8} strokeLinecap="round" />
        {/* brows */}
        {expr === "shocked" ? (
          <g stroke={INK} strokeWidth={11} strokeLinecap="round"><path d="M-64 -662 Q-42 -684 -16 -666" /><path d="M16 -666 Q42 -684 64 -662" /></g>
        ) : (
          <g stroke={INK} strokeWidth={13} strokeLinecap="round"><path d="M-66 -654 L-12 -634" /><path d="M12 -634 L66 -654" /></g>
        )}
        {eyesEl}
        <path d="M4 -592 Q14 -578 2 -574" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        {mouthEl}
        {/* jaw shadow */}
        <path d="M-40 -544 Q0 -522 40 -544" fill="none" stroke={skinShade} strokeWidth={5} opacity={0.6} />
      </g>
      {tint ? <rect x={-240} y={-760} width={480} height={780} fill={tint} opacity={tintOpacity} /> : null}
      <FloatingNumber x={0} y={-848 + numberOffset} text={number} color={numberColor} glow={numberGlow} size={numberSize} opacity={numberOpacity} frame={frame} glitch={numberGlitch} seed={88} rotate={-2} />
    </g>
  );
};

// ------------------------------------------------------------------ Leo (Lv. 34, flips a picnic table)
export const Leo: React.FC<{ x: number; y: number; s?: number; pose?: "stand" | "lift" | "flip"; expr?: "smile" | "grin" | "strain"; mouth?: number; frame?: number }> = ({ x, y, s = 1, pose = "stand", expr = "smile", mouth = 0, frame = 0 }) => {
  const skin = "#e8b088", skinShade = "#c98c62", hoodie = "#4caf6e", hoodieShade = "#358a52";
  const arms = pose === "lift" ? { l: [-90, -300] as [number, number], r: [90, -300] as [number, number] } : pose === "flip" ? { l: [-70, -430] as [number, number], r: [70, -430] as [number, number] } : { l: [-90, -190] as [number, number], r: [90, -190] as [number, number] };
  const mo = Math.max(0, Math.min(1, mouth));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={8} rx={140} ry={24} fill="#0e0a18" opacity={0.28} />
      <g stroke={INK} strokeWidth={10} strokeLinejoin="round">
        <rect x={-58} y={-180} width={52} height={170} rx={16} fill="#33406b" />
        <rect x={6} y={-180} width={52} height={170} rx={16} fill="#2b365c" />
        <path d="M-76 -30 Q-88 -2 -62 4 L-14 4 Q-2 -4 -6 -30 Z" fill="#6fd3ff" />
        <path d="M2 -30 Q-8 -4 16 4 L66 4 Q82 -2 68 -30 Z" fill="#6fd3ff" />
        <path d="M-100 -400 Q-114 -290 -82 -170 L82 -170 Q114 -290 100 -400 Q0 -430 -100 -400 Z" fill={hoodie} />
        <path d="M-100 -400 Q-114 -290 -82 -170 L-24 -170 Q-54 -290 -44 -412 Z" fill={hoodieShade} opacity={0.8} />
        <path d="M-46 -408 Q0 -364 46 -408 Q30 -436 0 -438 Q-30 -436 -46 -408 Z" fill="#f7e8c8" />
        <text x={0} y={-275} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={48} fill="#fff4d8" stroke={INK} strokeWidth={6} paintOrder="stroke fill">34</text>
      </g>
      <path d={`M${-96} -380 Q${-110} -300 ${arms.l[0]} ${arms.l[1]}`} fill="none" stroke={INK} strokeWidth={64} strokeLinecap="round" />
      <path d={`M${-96} -380 Q${-110} -300 ${arms.l[0]} ${arms.l[1]}`} fill="none" stroke={hoodieShade} strokeWidth={48} strokeLinecap="round" />
      <circle cx={arms.l[0]} cy={arms.l[1]} r={26} fill={skin} stroke={INK} strokeWidth={9} />
      <path d={`M96 -380 Q110 -300 ${arms.r[0]} ${arms.r[1]}`} fill="none" stroke={INK} strokeWidth={64} strokeLinecap="round" />
      <path d={`M96 -380 Q110 -300 ${arms.r[0]} ${arms.r[1]}`} fill="none" stroke={hoodie} strokeWidth={48} strokeLinecap="round" />
      <circle cx={arms.r[0]} cy={arms.r[1]} r={26} fill={skin} stroke={INK} strokeWidth={9} />
      <g transform="rotate(-4 0 -470)">
        <circle cx={-76} cy={-470} r={16} fill={skinShade} stroke={INK} strokeWidth={9} />
        <circle cx={76} cy={-470} r={16} fill={skinShade} stroke={INK} strokeWidth={9} />
        <ellipse cx={0} cy={-474} rx={78} ry={80} fill={skin} stroke={INK} strokeWidth={10} />
        <path d="M44 -530 Q84 -494 66 -438 Q52 -506 44 -530 Z" fill={skinShade} opacity={0.5} />
        {/* curly hair */}
        <path d="M-86 -492 Q-104 -548 -60 -568 Q-48 -606 -6 -590 Q34 -616 62 -578 Q100 -566 88 -516 Q62 -532 42 -516 Q14 -536 -14 -514 Q-44 -532 -86 -492 Z" fill="#7b4a2d" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <path d="M-52 -562 Q-30 -580 -8 -566 M28 -580 Q48 -574 60 -552" fill="none" stroke="#a9683e" strokeWidth={6} strokeLinecap="round" />
        {expr === "grin" || expr === "strain" ? (
          <g stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round"><path d="M-48 -486 Q-30 -500 -14 -486" /><path d="M14 -486 Q30 -500 48 -486" /></g>
        ) : (
          <g>
            {[-28, 28].map((ex, i) => (
              <g key={i}>
                <ellipse cx={ex} cy={-488} rx={15} ry={18} fill="#fffdf5" stroke={INK} strokeWidth={6} />
                <circle cx={ex} cy={-484} r={9} fill="#3f7d3a" />
                <circle cx={ex} cy={-484} r={4} fill="#12101c" />
                <circle cx={ex + 4} cy={-492} r={4} fill="#fff" />
              </g>
            ))}
          </g>
        )}
        {mo > 0.15 || expr === "grin" ? (
          <path d={`M-30 -454 Q0 ${-420 + mo * 12} 30 -454 Q0 -444 -30 -454 Z`} fill="#6b2531" stroke={INK} strokeWidth={7} />
        ) : (
          <path d="M-24 -454 Q0 -432 28 -458" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        )}
      </g>
      <FloatingNumber x={0} y={-626} text="34" color="#86f7b8" glow="#35d47c" size={84} frame={frame} seed={34} rotate={3} />
      {expr === "strain" ? (
        <g fill="#9fe3ff" stroke={INK} strokeWidth={4}>
          <path d="M100 -520 Q88 -496 102 -490 Q118 -496 100 -520 Z" />
          <path d="M-100 -500 Q-112 -478 -98 -472 Q-82 -478 -100 -500 Z" />
        </g>
      ) : null}
    </g>
  );
};

// ------------------------------------------------------------------ Coach
export const Coach: React.FC<{ x: number; y: number; s?: number; pose?: "stand" | "strain" | "defeat"; strain?: number; mouth?: number }> = ({ x, y, s = 1, pose = "stand", strain = 0, mouth = 0 }) => {
  const skin = "#d9a377", polo = "#2f6db3", poloShade = "#22508a";
  const pulling = pose === "strain";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={8} rx={150} ry={26} fill="#0e0a18" opacity={0.28} />
      <g stroke={INK} strokeWidth={10} strokeLinejoin="round">
        <rect x={-66} y={-180} width={56} height={170} rx={16} fill="#30364f" />
        <rect x={8} y={-180} width={56} height={170} rx={16} fill="#272c42" />
        <rect x={-82} y={-22} width={66} height={30} rx={12} fill="#e9e3cf" />
        <rect x={12} y={-22} width={72} height={30} rx={12} fill="#e9e3cf" />
        <path d="M-120 -430 Q-134 -310 -96 -180 L96 -180 Q134 -310 120 -430 Q0 -462 -120 -430 Z" fill={polo} />
        <path d="M-120 -430 Q-134 -310 -96 -180 L-34 -180 Q-64 -310 -56 -442 Z" fill={poloShade} opacity={0.8} />
        <path d="M-36 -450 L0 -404 L36 -450 Z" fill="#e9e3cf" />
      </g>
      {/* arms: straining forward toward ball on floor/held */}
      {pulling ? (
        <g transform={`rotate(${-8 - strain * 10} 0 -420)`}>
          <path d="M-108 -400 Q-60 -230 10 -140" fill="none" stroke={INK} strokeWidth={78} strokeLinecap="round" />
          <path d="M-108 -400 Q-60 -230 10 -140" fill="none" stroke={polo} strokeWidth={60} strokeLinecap="round" />
          <path d="M108 -400 Q60 -230 -10 -140" fill="none" stroke={INK} strokeWidth={78} strokeLinecap="round" />
          <path d="M108 -400 Q60 -230 -10 -140" fill="none" stroke={polo} strokeWidth={60} strokeLinecap="round" />
          <circle cx={10} cy={-136} r={34} fill={skin} stroke={INK} strokeWidth={10} />
          <circle cx={-10} cy={-136} r={34} fill={skin} stroke={INK} strokeWidth={10} />
        </g>
      ) : (
        <g>
          <path d="M-110 -400 Q-140 -300 -112 -220" fill="none" stroke={INK} strokeWidth={70} strokeLinecap="round" />
          <path d="M-110 -400 Q-140 -300 -112 -220" fill="none" stroke={polo} strokeWidth={54} strokeLinecap="round" />
          <circle cx={-112} cy={-218} r={28} fill={skin} stroke={INK} strokeWidth={9} />
          <path d="M110 -400 Q140 -300 112 -220" fill="none" stroke={INK} strokeWidth={70} strokeLinecap="round" />
          <path d="M110 -400 Q140 -300 112 -220" fill="none" stroke={polo} strokeWidth={54} strokeLinecap="round" />
          <circle cx={112} cy={-218} r={28} fill={skin} stroke={INK} strokeWidth={9} />
        </g>
      )}
      <g>
        <ellipse cx={0} cy={-516} rx={82} ry={86} fill={skin} stroke={INK} strokeWidth={11} />
        <path d="M50 -580 Q88 -534 66 -466 Q56 -540 50 -580 Z" fill="#b98154" opacity={0.55} />
        {/* cap */}
        <path d="M-88 -562 Q-92 -640 0 -646 Q92 -640 88 -562 Z" fill="#1d3f6e" stroke={INK} strokeWidth={11} />
        <path d="M-88 -566 Q-140 -560 -146 -538 Q-90 -540 -56 -554 Z" fill="#1d3f6e" stroke={INK} strokeWidth={11} strokeLinejoin="round" />
        <circle cx={0} cy={-640} r={9} fill="#ffd75e" stroke={INK} strokeWidth={5} />
        {/* eyes (strained) */}
        {pulling ? (
          <g stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round"><path d="M-50 -532 L-20 -522 L-48 -512" /><path d="M50 -532 L20 -522 L48 -512" /></g>
        ) : (
          <g>
            {[-30, 30].map((ex, i) => (
              <g key={i}>
                <ellipse cx={ex} cy={-530} rx={16} ry={15} fill="#fffdf5" stroke={INK} strokeWidth={6} />
                <circle cx={ex} cy={-528} r={7} fill="#3d5e7a" />
                <circle cx={ex} cy={-528} r={3} fill="#12101c" />
              </g>
            ))}
          </g>
        )}
        <g stroke={INK} strokeWidth={11} strokeLinecap="round"><path d="M-56 -558 L-16 -552" /><path d="M16 -552 L56 -558" /></g>
        {/* mustache + mouth */}
        <path d="M-38 -482 Q-16 -500 0 -486 Q16 -500 38 -482 Q16 -468 0 -476 Q-16 -468 -38 -482 Z" fill="#3a2a22" stroke={INK} strokeWidth={6} />
        {pulling ? (
          <g>
            <ellipse cx={0} cy={-462} rx={18} ry={10 + Math.min(10, strain * 12)} fill="#6b2531" stroke={INK} strokeWidth={6} />
            <path d="M42 -470 Q56 -488 66 -466" fill="none" stroke={INK} strokeWidth={6} />
            <rect x={-16} y={-478} width={32} height={10} rx={4} fill="#fff8ee" stroke={INK} strokeWidth={4} />
          </g>
        ) : (
          <path d="M-16 -464 Q0 -454 16 -464" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        )}
        {/* whistle */}
        <path d="M-2 -490 L-2 -462" stroke="#e8e8e8" strokeWidth={5} />
        <ellipse cx={0} cy={-456} rx={15} ry={11} fill="#e8e8e8" stroke={INK} strokeWidth={6} />
        <circle cx={8} cy={-456} r={4} fill={INK} />
      </g>
      {pulling ? (
        <g>
          {[0, 1, 2, 3].map((i) => {
            const a = -2.4 + i * 0.28;
            return (
              <path key={i} d={`M${Math.cos(a) * 190} ${-520 + Math.sin(a) * 190} q12 -16 0 -34`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
            );
          })}
          <g fill="#9fe3ff" stroke={INK} strokeWidth={4}>
            <path d="M88 -610 Q74 -584 90 -576 Q108 -584 88 -610 Z" />
            <path d="M-98 -580 Q-112 -556 -96 -548 Q-78 -556 -98 -580 Z" />
            <path d="M124 -520 Q112 -498 126 -492 Q140 -498 124 -520 Z" />
          </g>
        </g>
      ) : null}
      {pose === "defeat" ? (
        <g>
          <path d="M-110 -400 Q-150 -310 -120 -232" fill="none" stroke={INK} strokeWidth={70} strokeLinecap="round" />
          <path d="M-110 -400 Q-150 -310 -120 -232" fill="none" stroke={polo} strokeWidth={54} strokeLinecap="round" />
          <path d="M110 -400 Q150 -310 120 -232" fill="none" stroke={INK} strokeWidth={70} strokeLinecap="round" />
          <path d="M110 -400 Q150 -310 120 -232" fill="none" stroke={polo} strokeWidth={54} strokeLinecap="round" />
        </g>
      ) : null}
    </g>
  );
};

// ------------------------------------------------------------------ generic student bust (crowd)
export const Student: React.FC<{
  x: number;
  y: number;
  s?: number;
  skin?: string;
  hair?: string;
  shirt?: string;
  num?: string;
  numColor?: string;
  expression?: "smile" | "shock" | "squint" | "ooh" | "neutral" | "grin";
  frame?: number;
  flip?: boolean;
  numOpacity?: number;
}> = ({ x, y, s = 1, skin = "#eab38a", hair = "#3b2b2b", shirt = "#5d7fb8", num, numColor = "#ffd75e", expression = "smile", frame = 0, flip = false, numOpacity = 0.95 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-92 0 Q-98 -110 -62 -150 Q0 -178 62 -150 Q98 -110 92 0 Z" fill={shirt} stroke={INK} strokeWidth={9} />
    <path d="M-46 -146 Q0 -112 46 -146 L30 -168 Q0 -150 -30 -168 Z" fill="#fff3dc" opacity={0.85} />
    <circle cx={0} cy={-196} r={58} fill={skin} stroke={INK} strokeWidth={9} />
    <path d="M-58 -204 Q-66 -262 0 -268 Q66 -262 58 -204 Q46 -238 24 -232 Q0 -248 -24 -232 Q-46 -238 -58 -204 Z" fill={hair} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    {expression === "shock" || expression === "ooh" ? (
      <g>
        {[-22, 22].map((ex, i) => (
          <g key={i}>
            <circle cx={ex} cy={-202} r={12} fill="#fffdf5" stroke={INK} strokeWidth={5} />
            <circle cx={ex} cy={-202} r={3.5} fill={INK} />
          </g>
        ))}
        <ellipse cx={0} cy={-166} rx={expression === "shock" ? 13 : 9} ry={expression === "shock" ? 16 : 10} fill="#6b2531" stroke={INK} strokeWidth={5} />
      </g>
    ) : expression === "squint" ? (
      <g stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round">
        <path d="M-34 -200 L-14 -200" /><path d="M14 -200 L34 -200" />
        <path d="M-12 -170 Q0 -164 12 -170" />
      </g>
    ) : (
      <g>
        {[-22, 22].map((ex, i) => (
          <g key={i}>
            <ellipse cx={ex} cy={-200} rx={9} ry={11} fill="#fffdf5" stroke={INK} strokeWidth={4} />
            <circle cx={ex} cy={-199} r={4.5} fill="#2f5f66" />
          </g>
        ))}
        <path d="M-14 -170 Q0 -158 14 -170" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      </g>
    )}
    {num ? <FloatingNumber x={0} y={-304} text={num} color={numColor} glow={numColor} size={54} frame={frame} seed={x + y} opacity={numOpacity} /> : null}
  </g>
);

// ------------------------------------------------------------------ crowd rows with numbers (silhouetted depth)
export const CrowdRows: React.FC<{
  y?: number;
  rows?: number;
  perRow?: number;
  frame?: number;
  opacity?: number;
  numbers?: boolean;
  expression?: "smile" | "shock" | "squint" | "ooh" | "neutral" | "grin";
  seed?: number;
  colors?: string[];
}> = ({ y = 1620, rows = 2, perRow = 7, frame = 0, opacity = 1, numbers = true, expression = "smile", seed = 5, colors = ["#3b5a8c", "#8c3b48", "#3f7a5a", "#7a5a9c", "#a86a32"] }) => {
  const skins = ["#eab38a", "#c98b5e", "#f3c9a2", "#9c6a48", "#d9a377"];
  const hairs = ["#2e251f", "#5c3b28", "#b07b3e", "#1f2740", "#6b3a2a", "#d9c08a"];
  const items: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < perRow; c++) {
      const k = r * perRow + c;
      const x = ((c + 0.5) / perRow) * 1180 - 50 + (r % 2) * 40 + (hash(k, seed) - 0.5) * 50;
      const yy = y - r * 150 + (hash(k + 40, seed) - 0.5) * 16;
      const sc = 0.72 + r * 0.08 + hash(k + 9, seed) * 0.08;
      items.push(
        <Student key={k} x={x} y={yy} s={sc} skin={skins[Math.floor(hash(k + 3, seed) * skins.length)]} hair={hairs[Math.floor(hash(k + 7, seed) * hairs.length)]} shirt={colors[Math.floor(hash(k + 11, seed) * colors.length)]} num={numbers ? String([12, 18, 23, 34, 41, 50, 7, 29, 36, 44][Math.floor(hash(k + 21, seed) * 10)]) : undefined} numColor={["#ffd75e", "#7dffb2", "#8fd3ff", "#ff9f6e"][Math.floor(hash(k + 25, seed) * 4)]} expression={expression} frame={frame} flip={hash(k + 13, seed) > 0.5} numOpacity={0.8} />,
      );
    }
  }
  return <g opacity={opacity}>{items}</g>;
};

// ------------------------------------------------------------------ top-down circle of students
export const CrowdCircle: React.FC<{
  cx?: number;
  cy?: number;
  rx?: number;
  ry?: number;
  n?: number;
  frame?: number;
  expression?: "shock" | "smile" | "ooh";
  seed?: number;
}> = ({ cx = 540, cy = 1220, rx = 440, ry = 210, n = 22, frame = 0, expression = "ooh", seed = 9 }) => {
  const shirts = ["#3b5a8c", "#8c3b48", "#3f7a5a", "#7a5a9c", "#a86a32", "#c8b04a"];
  const skins = ["#eab38a", "#c98b5e", "#f3c9a2", "#9c6a48"];
  const hairs = ["#2e251f", "#5c3b28", "#b07b3e", "#1f2740", "#d9c08a"];
  const order = range(n).sort((a, b) => Math.sin((a / n) * Math.PI * 2) - Math.sin((b / n) * Math.PI * 2));
  return (
    <g>
      {order.map((i) => {
        const a = (i / n) * Math.PI * 2;
        const x = cx + Math.cos(a) * rx;
        const y = cy + Math.sin(a) * ry;
        const sc = 0.62 + (Math.sin(a) + 1) * 0.08;
        return (
          <g key={i}>
            <ellipse cx={x} cy={y + 46 * sc} rx={92 * sc} ry={44 * sc} fill="#0e0a18" opacity={0.25} />
            <Student x={x} y={y + 80 * sc} s={sc} skin={skins[i % skins.length]} hair={hairs[(i + 2) % hairs.length]} shirt={shirts[i % shirts.length]} num={String([12, 34, 50, 27, 19, 41][i % 6])} numColor={["#ffd75e", "#7dffb2", "#8fd3ff"][i % 3]} expression={expression} frame={frame} flip={Math.cos(a) < 0} numOpacity={0.75} />
          </g>
        );
      })}
    </g>
  );
};

// ------------------------------------------------------------------ picnic table (Leo flip)
export const PicnicTable: React.FC<{ x: number; y: number; s?: number; rotate?: number; translateY?: number; broken?: boolean }> = ({ x, y, s = 1, rotate = 0, translateY = 0, broken = false }) => (
  <g transform={`translate(${x} ${y + translateY}) rotate(${rotate}) scale(${s})`}>
    <g stroke={INK} strokeWidth={10} strokeLinejoin="round">
      <rect x={-190} y={-86} width={380} height={34} rx={8} fill="#b97a42" />
      <rect x={-190} y={-86} width={380} height={12} rx={5} fill="#d99a5e" stroke="none" />
      <rect x={-160} y={-26} width={320} height={24} rx={7} fill="#a86a36" />
      <path d="M-150 -60 L-110 60 L-84 60 L-118 -60 Z" fill="#8d5a33" />
      <path d="M150 -60 L110 60 L84 60 L118 -60 Z" fill="#8d5a33" />
      {broken ? (
        <g>
          <path d="M-40 -60 L-8 -100 L18 -52 Z" fill="#d99a5e" />
          <path d="M30 -60 L60 -24 L86 -58 Z" fill="#d99a5e" />
        </g>
      ) : null}
      <path d="M-160 -74 Q-120 -92 -80 -76" fill="none" stroke="#f2c58f" strokeWidth={6} strokeLinecap="round" />
    </g>
  </g>
);

// ------------------------------------------------------------------ dodgeball
export const Dodgeball: React.FC<{ x: number; y: number; r?: number; dent?: number; angle?: number; lines?: boolean }> = ({ x, y, r = 60, dent = 0, angle = 0, lines = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <ellipse cx={0} cy={r * 0.92} rx={r * 1.05} ry={r * 0.26} fill="#0e0a18" opacity={0.3} />
    <circle cx={0} cy={0} r={r} fill="#e8433f" stroke={INK} strokeWidth={Math.max(5, r * 0.09)} />
    <path d={`M-${r} 0 Q0 ${r * 0.35 + dent} ${r} 0`} fill="none" stroke="#fff2e0" strokeWidth={Math.max(4, r * 0.1)} />
    <path d={`M0 -${r} Q${r * 0.35 + dent} 0 0 ${r}`} fill="none" stroke="#fff2e0" strokeWidth={Math.max(4, r * 0.1)} />
    <ellipse cx={-r * 0.32} cy={-r * 0.34} rx={r * 0.3} ry={r * 0.16} fill="#ffffff" opacity={0.35} transform={`rotate(-30 -${r * 0.32} -${r * 0.34})`} />
    {dent > 0 ? (
      <g stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={0.8}>
        <path d={`M-${r * 0.3} -${r * 0.5} q${r * 0.08} ${r * 0.14} -${r * 0.08} ${r * 0.24}`} />
        <path d={`M${r * 0.36} -${r * 0.36} q-${r * 0.08} ${r * 0.14} ${r * 0.06} ${r * 0.22}`} />
      </g>
    ) : null}
    {lines ? (
      <g>
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={r * 0.8} y1={-r * 0.5 + i * r * 0.3} x2={r * 1.55} y2={-r * 0.62 + i * r * 0.32} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        ))}
      </g>
    ) : null}
  </g>
);

// ------------------------------------------------------------------ black alarm siren on the school roof
export const SirenUnit: React.FC<{
  x: number;
  y: number;
  s?: number;
  frame?: number;
  active?: number;
  phase?: number;
  tilt?: number;
}> = ({ x, y, s = 1, frame = 0, active = 1, phase = 0, tilt = 0 }) => {
  const pulse = Math.abs(Math.sin(frame * 0.55 + phase));
  const spin = Math.sin(frame * 0.5 + phase) * 22 * active;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* pole + base */}
      <rect x={-22} y={-10} width={44} height={150} fill="#141420" stroke={INK} strokeWidth={8} />
      <path d="M-70 140 L70 140 L52 162 L-52 162 Z" fill="#0a0a12" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <g transform={`rotate(${tilt})`}>
        {/* speaker horn */}
        <g transform={`translate(0 -70) rotate(${spin})`}>
          <path d="M-84 -44 L-118 -82 L-118 52 L-84 14 Z" fill="#101018" stroke={INK} strokeWidth={9} strokeLinejoin="round" opacity={0.25} />
          <path d="M-94 -64 L-150 -116 L-150 86 L-94 34 Z" fill="#15151f" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <ellipse cx={-150} cy={-15} rx={20} ry={102} fill="#242434" stroke={INK} strokeWidth={10} />
          <ellipse cx={-150} cy={-15} rx={11} ry={78} fill="#07070c" />
          <path d="M-88 -64 Q0 -110 88 -64 L88 44 Q0 92 -88 44 Z" fill="#0f0f18" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <path d="M-58 -54 Q0 -86 58 -54" fill="none" stroke="#4b4b63" strokeWidth={8} strokeLinecap="round" />
          <circle cx={0} cy={-8} r={12} fill={active > 0.5 ? "#ff3048" : "#4b1b24"} stroke={INK} strokeWidth={5} />
          {active > 0.2 ? <circle cx={0} cy={-8} r={22} fill="#ff3048" opacity={0.35 * pulse} /> : null}
        </g>
      </g>
      {active > 0.2 ? (
        <g>
          {[0, 1, 2].map((k) => {
            const rr = 170 + ((frame * 8 + k * 90 + phase * 60) % 270);
            const op = (1 - (rr - 170) / 270) * 0.55 * active;
            return <circle key={k} cx={0} cy={-140} r={rr} fill="none" stroke="#ff3b52" strokeWidth={10} opacity={op} />;
          })}
          <path d="M-160 -110 L-430 -260 L-430 30 L-160 -80 Z" fill="#ff2e4a" opacity={0.18 + 0.12 * pulse} />
          <path d="M-170 -90 L-320 -176 L-320 -28 L-170 -44 Z" fill="#fff0f0" opacity={0.24 * pulse} />
        </g>
      ) : null}
    </g>
  );
};
