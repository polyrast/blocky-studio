// Scene-level art helpers shared by the school and fight scene files.
import React from "react";
import { INK, clamp01, hash, range } from "./ui";
import { WORDS } from "./timeline";

export type VariantProps = {
  v: string;
  frame: number;
  f0: number;
  f1: number;
  p: number;
  t: number;
};

/** Deterministic mouth openness for the narrator at time t (seconds). */
export const mouthAt = (t: number, seed = 0): number => {
  for (let i = 0; i < WORDS.length; i++) {
    const w = WORDS[i];
    if (t >= w.t && t <= w.end) {
      const u = (t - w.t) / Math.max(0.04, w.end - w.t);
      return 0.35 + 0.65 * Math.abs(Math.sin(u * Math.PI * 2.2 + seed + i * 0.3));
    }
    if (w.t > t) break;
  }
  return 0;
};

/** Word timing helpers by index (edited timeline). */
export const wT = (i: number) => WORDS[i].t;
export const wE = (i: number) => WORDS[i].end;

export const Label: React.FC<{
  x: number;
  y: number;
  text: string;
  size?: number;
  color?: string;
  stroke?: string;
  strokeWidth?: number;
  rotate?: number;
  opacity?: number;
  align?: "start" | "middle" | "end";
  weight?: number;
  letterSpacing?: number;
  scaleX?: number;
}> = ({ x, y, text, size = 54, color = "#fff6e0", stroke = INK, strokeWidth, rotate = 0, opacity = 1, align = "middle", weight = 900, letterSpacing = 0, scaleX = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scaleX} 1)`} opacity={opacity}>
    <text
      x={0}
      y={0}
      textAnchor={align}
      fontFamily="'CaptionFont', 'Arial Black', Arial, sans-serif"
      fontWeight={weight}
      fontSize={size}
      fill={color}
      stroke={stroke}
      strokeWidth={strokeWidth ?? Math.max(4, size * 0.11)}
      paintOrder="stroke fill"
      letterSpacing={letterSpacing}
    >
      {text}
    </text>
  </g>
);

export const SmallTag: React.FC<{ x: number; y: number; text: string; color?: string; bg?: string; rotate?: number; size?: number; opacity?: number }> = ({ x, y, text, color = "#1b1324", bg = "#ffd75e", rotate = 0, size = 26, opacity = 1 }) => {
  const w = Math.max(70, text.length * size * 0.68 + 34);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`} opacity={opacity}>
      <rect x={-w / 2} y={-size * 0.9} width={w} height={size * 1.75} rx={size * 0.42} fill={bg} stroke={INK} strokeWidth={5} />
      <text x={0} y={0} textAnchor="middle" dominantBaseline="central" fontFamily="'CaptionFont', Arial, sans-serif" fontWeight={900} fontSize={size} fill={color} letterSpacing={1}>
        {text}
      </text>
    </g>
  );
};

/** Radial ground cracks. */
export const GroundCracks: React.FC<{ x: number; y: number; r?: number; seed?: number; color?: string; opacity?: number; width?: number; squash?: number }> = ({ x, y, r = 220, seed = 1, color = "#2a1c30", opacity = 0.85, width = 8, squash = 0.34 }) => (
  <g transform={`translate(${x} ${y}) scale(1 ${squash})`} opacity={opacity}>
    {range(11).map((i) => {
      const a = (i / 11) * Math.PI * 2 + hash(i, seed) * 0.5;
      const len = r * (0.55 + hash(i + 8, seed) * 0.65);
      const pts: string[] = ["0,0"];
      const seg = 4;
      for (let k = 1; k <= seg; k++) {
        const rr = (k / seg) * len;
        const off = (hash(i * 13 + k, seed) - 0.5) * len * 0.18 * (k / seg);
        pts.push(`${(Math.cos(a) * rr - Math.sin(a) * off).toFixed(1)},${(Math.sin(a) * rr + Math.cos(a) * off).toFixed(1)}`);
      }
      return <polyline key={i} points={pts.join(" ")} fill="none" stroke={color} strokeWidth={width * (0.5 + hash(i, seed + 3) * 0.8)} strokeLinejoin="bevel" strokeLinecap="round" />;
    })}
    <ellipse cx={0} cy={0} rx={r * 0.2} ry={r * 0.14} fill={color} opacity={0.45} />
  </g>
);

/** Sharp impact star + action lines. */
export const HitBurst: React.FC<{ x: number; y: number; r: number; color?: string; stroke?: string; seed?: number; opacity?: number; n?: number; width?: number }> = ({ x, y, r, color = "#fff8d0", stroke = INK, seed = 1, opacity = 1, n = 14, width = 8 }) => (
  <g transform={`translate(${x} ${y})`} opacity={opacity}>
    {range(n).map((i) => {
      const a = (i / n) * Math.PI * 2 + (hash(i, seed) - 0.5) * 0.25;
      const inner = r * (0.35 + hash(i + 4, seed) * 0.25);
      const outer = r * (0.8 + hash(i + 9, seed) * 0.5);
      return <polygon key={i} points={`${Math.cos(a) * inner},${Math.sin(a) * inner} ${Math.cos(a + 0.07) * outer},${Math.sin(a + 0.07) * outer} ${Math.cos(a - 0.07) * outer},${Math.sin(a - 0.07) * outer}`} fill={i % 3 === 0 ? color : stroke} opacity={0.8} />;
    })}
    <circle cx={0} cy={0} r={r * 0.28} fill={color} stroke={stroke} strokeWidth={width * 0.8} />
  </g>
);

/** Punching bag hanging in the gym. */
export const PunchBag: React.FC<{
  x?: number;
  topY?: number;
  floorY?: number;
  drop?: number; // 0..1 bag pulled down
  stretch?: number; // extra length
  swing?: number; // rotation degrees
  bolts?: number; // 0..1 shows floor bolts
  cracks?: number; // 0..1 floor cracks
  dim?: number;
  label?: string;
}> = ({ x = 830, topY = 210, floorY = 1420, drop = 0, stretch = 0, swing = 0, bolts = 0, cracks = 0, dim = 0, label = "25" }) => {
  const chainLen = 330 + drop * 260;
  const bodyH = 500 + stretch * 360;
  const bodyW = 170;
  const top = topY + chainLen;
  const bottom = Math.min(floorY - 26, top + bodyH);
  const h = Math.max(240, bottom - top);
  return (
    <g transform={`rotate(${swing} ${x} ${topY})`}>
      {/* chain */}
      {range(9).map((i) => (
        <ellipse key={i} cx={x} cy={topY + (chainLen / 9) * (i + 0.5)} rx={9} ry={18} fill="none" stroke="#4a4a58" strokeWidth={8} />
      ))}
      <circle cx={x} cy={top} r={22} fill="#6a6a78" stroke={INK} strokeWidth={7} />
      {/* bag body */}
      <g opacity={1 - dim * 0.4}>
        <rect x={x - bodyW / 2} y={top + 18} width={bodyW} height={h} rx={bodyW * 0.32} fill="#b23a3f" stroke={INK} strokeWidth={11} />
        <rect x={x - bodyW / 2} y={top + 18} width={bodyW * 0.32} height={h} rx={bodyW * 0.2} fill="#7a222b" opacity={0.75} />
        <rect x={x - bodyW / 2 + 14} y={top + 46} width={bodyW - 28} height={30} rx={8} fill="#efe1c4" stroke={INK} strokeWidth={5} />
        <rect x={x - bodyW / 2 + 14} y={bottom - 74} width={bodyW - 28} height={30} rx={8} fill="#efe1c4" stroke={INK} strokeWidth={5} />
        <text x={x} y={top + h * 0.52} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={56} fill="#fff2d8" stroke={INK} strokeWidth={6} paintOrder="stroke fill" transform={`rotate(-4 ${x} ${top + h * 0.52})`}>
          {label}
        </text>
        <path d={`M${x + bodyW * 0.2} ${top + 60} Q${x + bodyW * 0.38} ${top + h * 0.5} ${x + bodyW * 0.22} ${bottom - 50}`} fill="none" stroke="#ffffff" strokeWidth={10} opacity={0.22} strokeLinecap="round" />
      </g>
      {/* floor anchor / bolts */}
      {bolts > 0
        ? [-95, -32, 32, 95].map((dx, i) => {
            const bx = x + dx, by = floorY - 12;
            const s = clamp01((bolts * 4 - i) / 1);
            return (
              <g key={i} opacity={s} transform={`translate(${bx} ${by}) scale(${0.6 + s * 0.4})`}>
                <ellipse cx={0} cy={8} rx={34} ry={12} fill="#3a2f3e" opacity={0.6} />
                <path d="M-20 -10 L20 -10 L14 14 L-14 14 Z" fill="#9ea4b8" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
                <path d="M-12 -2 H12" stroke={INK} strokeWidth={5} />
                <path d="M-10 -10 L-10 -26 M10 -10 L10 -26" stroke={INK} strokeWidth={6} strokeLinecap="round" />
              </g>
            );
          })
        : null}
      {cracks > 0 ? <GroundCracks x={x} y={floorY} r={260 + cracks * 120} seed={5} opacity={cracks} width={9} /> : null}
    </g>
  );
};

/** Crackling aura arcs around a point. */
export const EnergyArcs: React.FC<{ frame: number; x: number; y: number; r?: number; color?: string; n?: number; seed?: number; opacity?: number; width?: number }> = ({ frame, x, y, r = 160, color = "#fff2a8", n = 5, seed = 2, opacity = 0.9, width = 6 }) => {
  const step = Math.floor(frame / 2);
  return (
    <g opacity={opacity}>
      {range(n).map((i) => {
        const a0 = hash(step + i * 3, seed) * Math.PI * 2;
        const a1 = a0 + 0.9 + hash(step + i, seed + 1) * 1.2;
        const rr = r * (0.7 + hash(step + i * 7, seed + 2) * 0.55);
        const pts: string[] = [];
        const seg = 5;
        for (let k = 0; k <= seg; k++) {
          const a = a0 + ((a1 - a0) * k) / seg;
          const jr = rr + (hash(step * 3 + i * 9 + k, seed + 3) - 0.5) * r * 0.24;
          pts.push(`${(x + Math.cos(a) * jr).toFixed(1)},${(y + Math.sin(a) * jr).toFixed(1)}`);
        }
        return <polyline key={i} points={pts.join(" ")} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="bevel" strokeLinecap="round" />;
      })}
    </g>
  );
};

/** Shattered-space web (jagged concentric cracks). */
export const SpaceCrackWeb: React.FC<{ x: number; y: number; r: number; opacity?: number; seed?: number; color?: string; progress?: number }> = ({ x, y, r, opacity = 1, seed = 3, color = "#fff8e0", progress = 1 }) => {
  const n = 13;
  const radii = [0.28, 0.55, 0.85];
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      {radii.map((rr, ri) => {
        if (progress < rr) return null;
        const pts: string[] = [];
        const m = 22;
        for (let i = 0; i <= m; i++) {
          const a = (i / m) * Math.PI * 2;
          const jr = r * rr * (0.86 + hash(i + ri * 31, seed) * 0.3);
          pts.push(`${(Math.cos(a) * jr).toFixed(1)},${(Math.sin(a) * jr).toFixed(1)}`);
        }
        return <polygon key={ri} points={pts.join(" ")} fill={ri === 1 ? "#0b0718" : "none"} stroke={color} strokeWidth={ri === 1 ? 10 : 7} strokeLinejoin="bevel" opacity={ri === 1 ? 0.85 : 1} />;
      })}
      {range(n).map((i) => {
        if (progress < 0.15) return null;
        const a = (i / n) * Math.PI * 2 + hash(i, seed + 2) * 0.2;
        const pts: string[] = [];
        const seg = 6;
        for (let k = 0; k <= seg; k++) {
          const rr = (k / seg) * r * (0.95 + hash(i + k * 3, seed) * 0.15);
          const off = (hash(i * 7 + k, seed + 5) - 0.5) * r * 0.12 * (k / seg);
          pts.push(`${(Math.cos(a) * rr - Math.sin(a) * off).toFixed(1)},${(Math.sin(a) * rr + Math.cos(a) * off).toFixed(1)}`);
        }
        return <polyline key={i} points={pts.join(" ")} fill="none" stroke={color} strokeWidth={5 + hash(i, seed + 1) * 4} strokeLinejoin="bevel" strokeLinecap="round" />;
      })}
    </g>
  );
};

/** Thought bubble with text. */
export const ThoughtBubble: React.FC<{ x: number; y: number; w: number; h: number; text: string; sub?: string; opacity?: number; color?: string }> = ({ x, y, w, h, text, sub, opacity = 1, color = "#fff8ea" }) => (
  <g transform={`translate(${x} ${y})`} opacity={opacity}>
    <ellipse cx={0} cy={0} rx={w / 2} ry={h / 2} fill={color} stroke={INK} strokeWidth={9} />
    <circle cx={-w * 0.34} cy={h * 0.62} r={24} fill={color} stroke={INK} strokeWidth={8} />
    <circle cx={-w * 0.44} cy={h * 0.82} r={14} fill={color} stroke={INK} strokeWidth={7} />
    <text x={0} y={sub ? -10 : 14} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={h * 0.36} fill="#b8202e" stroke={INK} strokeWidth={6} paintOrder="stroke fill">
      {text}
    </text>
    {sub ? (
      <text x={0} y={h * 0.26} textAnchor="middle" fontFamily="'CaptionFont', sans-serif" fontWeight={800} fontSize={h * 0.16} fill={INK}>
        {sub}
      </text>
    ) : null}
  </g>
);

/** Neon glowing label plate. */
export const Plate: React.FC<{ x: number; y: number; w: number; h: number; lines: string[]; color?: string; bg?: string; rotate?: number; size?: number; opacity?: number }> = ({ x, y, w, h, lines, color = "#ffd75e", bg = "#1b1324", rotate = 0, size = 40, opacity = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate})`} opacity={opacity}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill={bg} stroke={color} strokeWidth={7} />
    <rect x={-w / 2 + 8} y={-h / 2 + 8} width={w - 16} height={h - 16} rx={10} fill="none" stroke={color} strokeWidth={2} opacity={0.45} />
    {lines.map((l, i) => (
      <text key={i} x={0} y={-h / 2 + h * ((i + 0.62) / lines.length)} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={size} fill={color} letterSpacing={1}>
        {l}
      </text>
    ))}
  </g>
);

/** Wind streaks. */
export const WindStreaks: React.FC<{ frame: number; y?: number; color?: string; opacity?: number; seed?: number; n?: number; horizontal?: boolean }> = ({ frame, y = 1500, color = "#ffffff", opacity = 0.35, seed = 4, n = 7, horizontal = true }) => {
  const t = frame / 30;
  return (
    <g opacity={opacity}>
      {range(n).map((i) => {
        const len = 120 + hash(i, seed) * 220;
        const yy = y + (hash(i + 5, seed) - 0.5) * 360;
        const xx = horizontal ? ((hash(i + 9, seed) * 1280 + t * (240 + hash(i + 4, seed) * 220)) % 1400) - 160 : 100 + hash(i + 9, seed) * 880;
        return horizontal ? <line key={i} x1={xx} y1={yy} x2={xx + len} y2={yy} stroke={color} strokeWidth={4 + hash(i + 3, seed) * 5} strokeLinecap="round" /> : <line key={i} x1={xx} y1={yy} x2={xx} y2={yy - len} stroke={color} strokeWidth={4 + hash(i + 3, seed) * 5} strokeLinecap="round" />;
      })}
    </g>
  );
};
