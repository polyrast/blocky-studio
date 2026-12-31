// Shared deterministic helpers and SVG art primitives for the Negative One short.
// Every value is a pure function of the current frame / local progress.
import React from "react";

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => clamp(v, 0, 1);
export const inv = (a: number, b: number, v: number) => clamp01((v - a) / (b - a));
export const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
export const easeIn = (t: number) => Math.pow(clamp01(t), 3);
export const easeInOut = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const easeOutBack = (t: number) => {
  const x = clamp01(t);
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
/** deterministic pseudo-random in [0,1) */
export const hash = (n: number, seed = 0) => {
  const x = Math.sin(n * 127.1 + seed * 311.7 + 0.173) * 43758.5453123;
  return x - Math.floor(x);
};
export const hash2 = (a: number, b: number, seed = 0) => hash(a * 57.31 + b * 17.17, seed);
/** deterministic shake offset */
export const shake = (frame: number, amp: number, seed = 0, speed = 2.1) => {
  const t = frame * speed;
  return {
    x: Math.sin(t * 1.31 + seed * 4.7) * amp + Math.sin(t * 2.77 + seed) * amp * 0.4,
    y: Math.cos(t * 1.73 + seed * 2.1) * amp + Math.sin(t * 3.11 + seed * 0.7) * amp * 0.35,
    r: Math.sin(t * 2.3 + seed * 5.1) * amp * 0.12,
  };
};
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export const INK = "#1b1324";

// ---------------------------------------------------------------- dust / atmosphere
export const Dust: React.FC<{
  frame: number;
  n?: number;
  seed?: number;
  color?: string;
  opacity?: number;
  drift?: number;
}> = ({ frame, n = 34, seed = 1, color = "#ffe6a8", opacity = 0.55, drift = 16 }) => {
  const t = frame / 30;
  return (
    <g pointerEvents="none">
      {range(n).map((i) => {
        const bx = hash(i, seed) * 1080;
        const by = hash(i + 50, seed) * 1920;
        const sp = 0.3 + hash(i + 100, seed) * 0.9;
        const x = ((bx + Math.sin(t * sp + i) * drift + t * 6 * (hash(i, seed + 3) - 0.5)) % 1080 + 1080) % 1080;
        const y = ((by - t * 9 * sp) % 1920 + 1920) % 1920;
        const r = 1.4 + hash(i + 7, seed) * 4.2;
        const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * (0.9 + sp) + i * 1.7));
        return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={opacity * tw} />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- light rays
export const LightRays: React.FC<{
  x: number;
  y: number;
  angle?: number;
  spread?: number;
  length?: number;
  color?: string;
  opacity?: number;
  n?: number;
}> = ({ x, y, angle = 90, spread = 60, length = 1400, color = "#fff3c4", opacity = 0.22, n = 5 }) => (
  <g pointerEvents="none" opacity={opacity}>
    {range(n).map((i) => {
      const a0 = ((angle - spread / 2 + (spread * i) / n - 1.5) * Math.PI) / 180;
      const a1 = ((angle - spread / 2 + (spread * (i + 0.55)) / n - 1.5) * Math.PI) / 180;
      const w = 1 - Math.abs(i / (n - 1) - 0.5) * 0.9;
      return (
        <polygon
          key={i}
          points={`${x},${y} ${x + Math.cos(a0) * length},${y + Math.sin(a0) * length} ${x + Math.cos(a1) * length},${y + Math.sin(a1) * length}`}
          fill={color}
          opacity={0.45 * w}
        />
      );
    })}
  </g>
);

// ---------------------------------------------------------------- speed lines
export const SpeedLines: React.FC<{
  cx?: number;
  cy?: number;
  r0?: number;
  r1?: number;
  n?: number;
  seed?: number;
  color?: string;
  opacity?: number;
  width?: number;
}> = ({ cx = 540, cy = 900, r0 = 320, r1 = 1600, n = 60, seed = 2, color = "#ffffff", opacity = 0.5, width = 7 }) => (
  <g pointerEvents="none" opacity={opacity}>
    {range(n).map((i) => {
      const a = (i / n) * Math.PI * 2 + hash(i, seed) * 0.08;
      const inner = r0 + hash(i + 10, seed) * 200;
      const outer = r1 + hash(i + 20, seed) * 250;
      const w = (hash(i + 30, seed) * 0.8 + 0.3) * width;
      const x0 = cx + Math.cos(a) * inner, y0 = cy + Math.sin(a) * inner;
      const x1 = cx + Math.cos(a) * outer, y1 = cy + Math.sin(a) * outer;
      const nx = Math.cos(a + Math.PI / 2) * w, ny = Math.sin(a + Math.PI / 2) * w;
      return <polygon key={i} points={`${x0},${y0} ${x1 + nx},${y1 + ny} ${x1 - nx},${y1 - ny}`} fill={color} />;
    })}
  </g>
);

// ---------------------------------------------------------------- shockwave
export const Shockwave: React.FC<{
  cx: number;
  cy: number;
  r: number;
  color?: string;
  width?: number;
  opacity?: number;
  squash?: number;
}> = ({ cx, cy, r, color = "#fff6d8", width = 12, opacity = 0.85, squash = 1 }) => (
  <g transform={`translate(${cx} ${cy}) scale(1 ${squash})`} opacity={opacity}>
    <circle r={Math.max(1, r)} fill="none" stroke={color} strokeWidth={width} />
    <circle r={Math.max(1, r * 0.78)} fill="none" stroke={color} strokeWidth={width * 0.35} opacity={0.55} />
  </g>
);

// ---------------------------------------------------------------- jagged lightning
export const Lightning: React.FC<{
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  seed?: number;
  color?: string;
  width?: number;
  opacity?: number;
  opacityFactor?: number;
}> = ({ x0, y0, x1, y1, seed = 1, color = "#fff8d0", width = 7, opacity = 0.9, opacityFactor = 1 }) => {
  const dx = x1 - x0, dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  const n = 9;
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const j = i === 0 || i === n ? 0 : (hash(i, seed) - 0.5) * 2 * (len * 0.055);
    pts.push(`${(x0 + dx * t + nx * j).toFixed(1)},${(y0 + dy * t + ny * j).toFixed(1)}`);
  }
  return (
    <g opacity={opacity * opacityFactor}>
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="bevel" strokeLinecap="round" />
      <polyline points={pts.join(" ")} fill="none" stroke="#ffffff" strokeWidth={width * 0.35} strokeLinejoin="bevel" strokeLinecap="round" />
    </g>
  );
};

// ---------------------------------------------------------------- sparkles
export const Sparkles: React.FC<{
  frame: number;
  x: number;
  y: number;
  radius?: number;
  n?: number;
  color?: string;
  seed?: number;
  size?: number;
}> = ({ frame, x, y, radius = 180, n = 12, color = "#fff3b0", seed = 3, size = 8 }) => {
  const t = frame / 30;
  return (
    <g pointerEvents="none">
      {range(n).map((i) => {
        const a = hash(i, seed) * Math.PI * 2 + t * (0.3 + hash(i + 4, seed) * 0.6);
        const rr = radius * (0.35 + hash(i + 8, seed) * 0.75);
        const px = x + Math.cos(a) * rr;
        const py = y + Math.sin(a) * rr * 0.8;
        const tw = 0.25 + 0.75 * Math.abs(Math.sin(t * (2 + hash(i + 12, seed) * 3) + i));
        const s = size * (0.4 + hash(i + 16, seed) * 0.8) * tw;
        return (
          <polygon
            key={i}
            points={`${px},${py - s * 2} ${px + s * 0.45},${py - s * 0.45} ${px + s * 2},${py} ${px + s * 0.45},${py + s * 0.45} ${px},${py + s * 2} ${px - s * 0.45},${py + s * 0.45} ${px - s * 2},${py} ${px - s * 0.45},${py - s * 0.45}`}
            fill={color}
            opacity={tw}
          />
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------- comic burst
const burstPoints = (r1: number, r2: number, spikes: number, seed = 0) => {
  const pts: string[] = [];
  for (let i = 0; i < spikes * 2; i++) {
    const a = (i / (spikes * 2)) * Math.PI * 2;
    const rr = i % 2 === 0 ? r1 * (0.82 + hash(i, seed) * 0.32) : r2 * (0.86 + hash(i + 5, seed) * 0.28);
    pts.push(`${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`);
  }
  return pts.join(" ");
};

export const ComicBurst: React.FC<{
  x: number;
  y: number;
  r: number;
  color?: string;
  stroke?: string;
  text?: string;
  sub?: string;
  textColor?: string;
  rotate?: number;
  seed?: number;
  scale?: number;
  fontScale?: number;
}> = ({ x, y, r, color = "#ffe14d", stroke = INK, text, sub, textColor = "#b3122b", rotate = -7, seed = 1, scale = 1, fontScale = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <polygon points={burstPoints(r, r * 0.74, 14, seed)} fill={color} stroke={stroke} strokeWidth={Math.max(4, r * 0.035)} strokeLinejoin="round" />
    <polygon points={burstPoints(r * 0.78, r * 0.62, 14, seed + 3)} fill="#fff8d8" opacity={0.55} />
    {text ? (
      <text
        x={0}
        y={sub ? -r * 0.06 : r * 0.1}
        textAnchor="middle"
        fontFamily="'CaptionFont', 'Arial Black', Arial, sans-serif"
        fontWeight={900}
        fontSize={r * 0.42 * fontScale}
        fill={textColor}
        stroke={INK}
        strokeWidth={r * 0.035}
        paintOrder="stroke fill"
        letterSpacing={-1}
      >
        {text}
      </text>
    ) : null}
    {sub ? (
      <text
        x={0}
        y={r * 0.26}
        textAnchor="middle"
        fontFamily="'CaptionFont', 'Arial Black', Arial, sans-serif"
        fontWeight={800}
        fontSize={r * 0.16 * fontScale}
        fill={INK}
      >
        {sub}
      </text>
    ) : null}
  </g>
);

// ---------------------------------------------------------------- glitch bars
export const GlitchBars: React.FC<{
  frame: number;
  seed?: number;
  color?: string;
  opacity?: number;
  n?: number;
  area?: [number, number, number, number];
}> = ({ frame, seed = 7, color = "#ff3b5c", opacity = 0.45, n = 10, area = [0, 0, 1080, 1920] }) => {
  const [ax, ay, aw, ah] = area;
  const step = Math.floor(frame / 2);
  return (
    <g pointerEvents="none" opacity={opacity}>
      {range(n).map((i) => {
        const y = ay + hash(step * 3 + i, seed) * ah;
        const h = 4 + hash(step + i * 9, seed) * 22;
        const x = ax + (hash(step * 5 + i, seed + 1) - 0.5) * aw * 0.3;
        const w = aw * (0.25 + hash(step + i, seed + 2) * 0.85);
        return <rect key={i} x={x} y={y} width={w} height={h} fill={color} />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- vignette
export const Vignette: React.FC<{ opacity?: number; color?: string }> = ({ opacity = 0.55, color = "#05030a" }) => (
  <g pointerEvents="none">
    <defs>
      <radialGradient id="vignette-g" cx="50%" cy="46%" r="72%">
        <stop offset="55%" stopColor={color} stopOpacity="0" />
        <stop offset="100%" stopColor={color} stopOpacity={opacity} />
      </radialGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#vignette-g)" />
  </g>
);

// ---------------------------------------------------------------- halftone dots overlay
export const Halftone: React.FC<{ opacity?: number; color?: string; size?: number; cy?: number }> = ({ opacity = 0.12, color = "#1b1324", size = 16, cy = 1920 }) => (
  <g pointerEvents="none" opacity={opacity}>
    <defs>
      <pattern id="halftone-p" width={size} height={size} patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
        <circle cx={size / 2} cy={size / 2} r={size * 0.17} fill={color} />
      </pattern>
      <linearGradient id="halftone-fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#fff" stopOpacity="1" />
      </linearGradient>
      <mask id="halftone-m">
        <rect x={0} y={0} width={1080} height={cy} fill="url(#halftone-fade)" />
      </mask>
    </defs>
    <rect x={0} y={0} width={1080} height={cy} fill="url(#halftone-p)" mask="url(#halftone-m)" />
  </g>
);

// ---------------------------------------------------------------- floating strength number
export const FloatingNumber: React.FC<{
  x: number;
  y: number;
  text: string;
  color?: string;
  glow?: string;
  size?: number;
  rotate?: number;
  opacity?: number;
  scale?: number;
  frame?: number;
  glitch?: boolean;
  seed?: number;
  label?: string;
}> = ({ x, y, text, color = "#ffd75e", glow = "#ffb02e", size = 86, rotate = 0, opacity = 1, scale = 1, frame = 0, glitch = false, seed = 1, label }) => {
  const jx = glitch ? Math.sin(frame * 2.7 + seed) * 5 : 0;
  const jy = glitch ? Math.cos(frame * 3.4 + seed) * 3 : 0;
  const bob = Math.sin(frame / 16 + seed) * 4;
  const gid = `fn-g-${seed}`;
  return (
    <g transform={`translate(${x + jx} ${y + bob + jy}) rotate(${rotate}) scale(${scale})`} opacity={opacity}>
      <defs>
        <radialGradient id={gid} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={glow} stopOpacity="0.85" />
          <stop offset="45%" stopColor={glow} stopOpacity="0.3" />
          <stop offset="100%" stopColor={glow} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={0} cy={0} rx={size * 1.75} ry={size * 1.35} fill={`url(#${gid})`} />
      <text
        x={0}
        y={0}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="'CaptionFont', 'Arial Black', Arial, sans-serif"
        fontWeight={900}
        fontSize={size}
        fill={color}
        stroke={INK}
        strokeWidth={Math.max(4, size * 0.11)}
        paintOrder="stroke fill"
        letterSpacing={-2}
      >
        {text}
      </text>
      <text
        x={0}
        y={-size * 0.06}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="'CaptionFont', 'Arial Black', Arial, sans-serif"
        fontWeight={900}
        fontSize={size}
        fill={color}
        opacity={0.55}
        letterSpacing={-2}
        style={{ mixBlendMode: "screen" }}
      >
        {text}
      </text>
      {label ? (
        <text x={0} y={size * 0.74} textAnchor="middle" fontFamily="'CaptionFont', Arial, sans-serif" fontWeight={800} fontSize={size * 0.2} fill={color} stroke={INK} strokeWidth={4} paintOrder="stroke fill">
          {label}
        </text>
      ) : null}
    </g>
  );
};

// ---------------------------------------------------------------- halftone gradient background helpers
export const SkyGradient: React.FC<{ id: string; colors: [string, string, string]; x1?: string; y1?: string; x2?: string; y2?: string }> = ({ id, colors, x1 = "0", y1 = "0", x2 = "0", y2 = "1" }) => (
  <defs>
    <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>
      <stop offset="0%" stopColor={colors[0]} />
      <stop offset="55%" stopColor={colors[1]} />
      <stop offset="100%" stopColor={colors[2]} />
    </linearGradient>
  </defs>
);

// illustration-style cloud
export const Cloud: React.FC<{ x: number; y: number; s?: number; fill?: string; opacity?: number; shade?: string }> = ({ x, y, s = 1, fill = "#fff4dc", opacity = 0.9, shade = "#f2c9a0" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
    <path d="M-150 40 C-170 5 -140 -35 -95 -30 C-80 -78 -10 -90 25 -48 C65 -80 135 -58 132 -5 C175 -5 185 40 148 48 Z" fill={shade} opacity={0.55} transform="translate(10 10)" />
    <path d="M-150 40 C-170 5 -140 -35 -95 -30 C-80 -78 -10 -90 25 -48 C65 -80 135 -58 132 -5 C175 -5 185 40 148 48 Z" fill={fill} />
  </g>
);

// roof / chimney silhouette helper used in town shots
export const CitySilhouette: React.FC<{ y?: number; color?: string; opacity?: number; seed?: number }> = ({ y = 980, color = "#6b3f52", opacity = 0.55, seed = 4 }) => {
  const hs = [150, 210, 120, 260, 180, 140, 220, 170, 250, 130, 190, 160];
  let x = -40;
  const pts: string[] = [];
  hs.forEach((h, i) => {
    const w = 90 + hash(i, seed) * 50;
    pts.push(`M${x} ${y} L${x} ${y - h} L${x + w * 0.2} ${y - h} L${x + w * 0.2} ${y - h - 24} L${x + w * 0.55} ${y - h - 24} L${x + w * 0.55} ${y - h} L${x + w * 0.78} ${y - h} L${x + w * 0.78} ${y - h - 14} L${x + w} ${y - h} L${x + w} ${y} Z`);
    x += w - 6;
  });
  return (
    <g opacity={opacity}>
      {pts.map((p, i) => (
        <path key={i} d={p} fill={color} />
      ))}
    </g>
  );
};
