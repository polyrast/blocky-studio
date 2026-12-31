// Ending scene group: launch, skylight crash, dead silence, expelled, minus crack/peel, white symbol, roof sirens, title.
import React from "react";
import { Boy, Coach, CrowdRows, Marcus, SirenUnit, Student } from "./characters";
import { CosmicBg, CourtyardBg, RadianceBg, RoofBg, SchoolYardBg, SkyBg } from "./backgrounds";
import { GlitchBars, INK, Lightning, Shockwave, Sparkles, SpeedLines, Vignette, clamp01, easeOut, lerp, range } from "./ui";
import { Cloud, FloatingNumber, LightRays, hash } from "./ui";
import { EnergyArcs, GroundCracks, HitBurst, Label, Plate, SmallTag, SpaceCrackWeb, ThoughtBubble, VariantProps, WindStreaks, mouthAt } from "./sceneUtils";

// ------------------------------------------------------------------ glowing unknown symbol
export const SymbolGlyph: React.FC<{ x: number; y: number; r: number; rotate?: number; frame?: number; opacity?: number; color?: string; gold?: string; scale?: number }> = ({ x, y, r, rotate = 0, frame = 0, opacity = 1, color = "#ffffff", gold = "#ffe27a", scale = 1 }) => {
  const s = r / 240;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s * scale})`} opacity={opacity}>
      <circle r={250} fill="#fffbe8" opacity={0.18} />
      <circle r={185} fill="#fff8d8" opacity={0.28} />
      <circle r={240} fill="none" stroke={color} strokeWidth={12} opacity={0.9} />
      <circle r={216} fill="none" stroke={gold} strokeWidth={5} strokeDasharray="28 16" strokeDashoffset={-(frame || 0) * 1.4} opacity={0.9} />
      <polygon points="0,-300 212,0 0,300 -212,0" fill="none" stroke={color} strokeWidth={10} strokeLinejoin="round" />
      {/* inverted numeral one inside an eye */}
      <path d="M0 -178 Q106 -70 0 52 Q-106 -70 0 -178 Z" fill="#161029" stroke={color} strokeWidth={10} strokeLinejoin="round" />
      <circle cx={0} cy={-64} r={40} fill={gold} stroke={color} strokeWidth={8} />
      <ellipse cx={0} cy={-64} rx={13} ry={30} fill="#161029" />
      <circle cx={-12} cy={-76} r={9} fill={color} />
      {/* vertical spine + serifs + split minus */}
      <path d="M0 -276 L0 276" stroke={color} strokeWidth={14} strokeLinecap="round" />
      <path d="M-60 276 L60 276 M0 -276 L-42 -214" stroke={color} strokeWidth={14} strokeLinecap="round" />
      <path d="M-86 84 L-26 84 M26 84 L86 84" stroke={gold} strokeWidth={14} strokeLinecap="round" />
      {/* orbiting marks */}
      {range(6).map((i) => {
        const a = (i / 6) * Math.PI * 2 + (frame || 0) * 0.02;
        return <circle key={i} cx={Math.cos(a) * 300} cy={Math.sin(a) * 300} r={11} fill={i % 2 ? gold : color} stroke={INK} strokeWidth={4} />;
      })}
    </g>
  );
};

// ------------------------------------------------------------------ red minus sign (split / peel)
const MinusSign: React.FC<{ x: number; y: number; s?: number; split?: number; peel?: number; frame?: number; glow?: number }> = ({ x, y, s = 1, split = 0, peel = 0, frame = 0, glow = 1 }) => {
  const h = 120, w = 240; // half width
  const jag = [-60, -38, -52, -30, -46, -28, -40]; // jagged seam y positions
  const jl = jag.map((yy, i) => `${(i % 2 ? -14 : 12) - 2},${yy}`).join(" ");
  const leftHalf = `M${-w} ${-h / 2} L-12 ${-h / 2} L${jl} L-12 ${h / 2} L${-w} ${h / 2} Z`;
  const rightHalf = `M${w} ${-h / 2} L12 ${-h / 2} L${jl} L12 ${h / 2} L${w} ${h / 2} Z`;
  const gap = split * 46;
  const lRot = -peel * 34;
  const rRot = peel * 34;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse rx={340} ry={150} fill="#ff3048" opacity={0.25 * glow} />
      <ellipse rx={260} ry={110} fill="#ff7b8b" opacity={0.3 * glow} />
      {/* left half */}
      <g transform={`translate(${-gap} ${-peel * 30}) rotate(${lRot} ${-w} ${h / 2}) translate(${-peel * 50} 0)`} opacity={1 - peel * 0.75}>
        <path d={leftHalf} fill="#ff4757" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
        <path d={`M${-w + 22} ${-h / 2 + 22} L-34 ${-h / 2 + 22}`} stroke="#ffb3bd" strokeWidth={12} strokeLinecap="round" opacity={0.8} />
        <path d={`M${-w + 20} ${h / 2 - 24} L-38 ${h / 2 - 24}`} stroke="#9a1428" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
      </g>
      {/* right half */}
      <g transform={`translate(${gap} ${-peel * 30}) rotate(${rRot} ${w} ${h / 2}) translate(${peel * 50} 0)`} opacity={1 - peel * 0.75}>
        <path d={rightHalf} fill="#ff4757" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
        <path d={`M${w - 22} ${-h / 2 + 22} L34 ${-h / 2 + 22}`} stroke="#ffb3bd" strokeWidth={12} strokeLinecap="round" opacity={0.8} />
        <path d={`M${w - 20} ${h / 2 - 24} L38 ${h / 2 - 24}`} stroke="#9a1428" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
      </g>
      {/* crack lightning at seam */}
      {split > 0.05 && peel < 0.75 ? (
        <g opacity={(1 - peel) * split}>
          <Lightning x0={4} y0={-h / 2 - 70} x1={-6} y1={h / 2 + 70} seed={frame} color="#fffbe8" width={11} />
          <Lightning x0={-12} y0={-h / 2 - 40} x1={-2} y1={h / 2 + 40} seed={frame + 3} color="#ffe27a" width={6} />
          <circle r={70 + split * 50} fill="#fffbe8" opacity={0.35 * split} />
        </g>
      ) : null}
      {/* light leaking through the seam */}
      {peel > 0.1 ? (
        <g opacity={Math.min(1, peel * 1.2)}>
          <polygon points={`-30,${-h / 2 - 20} 30,${-h / 2 - 20} ${70 + peel * 110},${h / 2 + 80} ${-70 - peel * 110},${h / 2 + 80}`} fill="#fffbe8" opacity={0.75} />
          <polygon points={`-12,${-h / 2} 12,${-h / 2} ${30 + peel * 70},${h / 2 + 40} ${-30 - peel * 70},${h / 2 + 40}`} fill="#ffffff" />
        </g>
      ) : null}
    </g>
  );
};

// ------------------------------------------------------------------ giant cartoon hand grabbing gravity
const GravityHand: React.FC<{ x: number; y: number; s?: number; yank?: number }> = ({ x, y, s = 1, yank = 0 }) => (
  <g transform={`translate(${x + yank * 160} ${y}) rotate(${-18 + yank * 24}) scale(${s})`}>
    {/* gauntlet forearm */}
    <path d="M150 -320 L420 -450 L470 -250 L230 -120 Z" fill="#5a3c9e" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
    <path d="M210 -300 L390 -386" stroke="#b99bff" strokeWidth={12} strokeLinecap="round" opacity={0.6} />
    {/* palm */}
    <path d="M-120 20 Q-140 -150 20 -190 Q170 -200 210 -30 Q230 130 60 180 Q-110 200 -120 20 Z" fill="#7a5ad0" stroke={INK} strokeWidth={12} />
    {/* fingers curling around */}
    {[
      [-104, -126, -30, 118, 390],
      [-44, -158, 8, 130, 360],
      [22, -166, 46, 132, 340],
      [88, -146, 82, 122, 310],
    ].map(([fx, fy, rot, len, w], i) => (
      <g key={i} transform={`translate(${fx} ${fy}) rotate(${rot})`}>
        <rect x={-w / 2} y={0} width={w} height={len} rx={w / 2} fill="#8f6fe0" stroke={INK} strokeWidth={11} />
        <path d={`M-${w * 0.18} 26 V${len - 40}`} stroke="#c9b0ff" strokeWidth={8} strokeLinecap="round" opacity={0.55} />
      </g>
    ))}
    {/* thumb */}
    <g transform="translate(150 70) rotate(58)">
      <rect x={-52} y={0} width={104} height={200} rx={52} fill="#8f6fe0" stroke={INK} strokeWidth={11} />
    </g>
    {/* knuckle lines */}
    <path d="M-80 -20 Q-20 -70 60 -54" fill="none" stroke="#c9b0ff" strokeWidth={8} opacity={0.5} strokeLinecap="round" />
  </g>
);

const GravityCollar: React.FC<{ x: number; y: number; s?: number; frame: number; glow?: number }> = ({ x, y, s = 1, frame, glow = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={150} fill="#ffe27a" opacity={0.16 * glow} />
    <circle r={96} fill="#0b0718" stroke="#ffe27a" strokeWidth={12} />
    <text y={14} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={34} fill="#ffe27a">GRAVITY</text>
    <ellipse rx={150} ry={54} fill="none" stroke="#bfe6ff" strokeWidth={16} transform="rotate(-16)" />
    <ellipse rx={150} ry={54} fill="none" stroke="#ffe27a" strokeWidth={7} strokeDasharray="26 18" strokeDashoffset={frame * 4} transform="rotate(22)" />
  </g>
);

// ------------------------------------------------------------------ ending scenes
export const EndingScene: React.FC<VariantProps> = ({ v, frame, f0, p, t }) => {
  const m = mouthAt(t);
  const lf = frame - f0;

  if (v === "88" || v === "once" || v === "twice") {
    const flick = 0.7 + 0.3 * Math.abs(Math.sin(frame * 0.7));
    const dimOne = v === "once" ? 0.16 : 1;
    return (
      <g>
        <SchoolYardBg frame={frame} mood="cool" rays={false} />
        <rect x={0} y={0} width={1080} height={1920} fill="#2a0710" opacity={0.62} />
        <Marcus x={540} y={3050} s={3.25} pose="loom" expr="blank" number=" " numberOpacity={0} frame={frame} />
        {/* giant 88 with one digit dimmed on ONCE */}
        <g transform={`translate(540 ${510 + Math.sin(frame / 9) * 5}) rotate(-2) scale(${v === "once" ? 1 + p * 0.05 : 1})`}>
          <ellipse rx={380} ry={240} fill="#ff2038" opacity={0.25} />
          <text x={-120} y={70} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={280} fill="#ff4757" stroke={INK} strokeWidth={22} paintOrder="stroke fill" opacity={flick}>
            8
          </text>
          <text x={130} y={70} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={280} fill="#ff4757" stroke={INK} strokeWidth={22} paintOrder="stroke fill" opacity={dimOne * (v === "twice" ? flick : 1)}>
            8
          </text>
          {v === "once" ? (
            <g opacity={0.9}>
              <path d="M20 -110 L220 -110 M20 60 L220 60" stroke="#ffe27a" strokeWidth={10} strokeLinecap="round" />
              <path d="M120 -140 L120 90" stroke="#ffe27a" strokeWidth={8} strokeDasharray="14 12" />
            </g>
          ) : null}
        </g>
        <Sparkles frame={frame} x={540} y={510} radius={340} n={16} color="#ff7b8b" size={13} seed={4} />
        <GlitchBars frame={frame} color="#ff3b5c" opacity={0.28} n={6} />
        <Plate x={540} y={250} w={v === "88" ? 560 : 330} h={104} lines={[v === "88" ? "MARCUS'S 88" : v === "once" ? "ONCE." : "TWICE."]} color="#ffb3bd" bg="#1b1324" size={54} rotate={-2} />
        {v === "once" ? (
          <g>
            <Label x={850} y={1180} text="BLINK" size={52} color="#ffe27a" rotate={8} />
            <path d="M850 1210 Q900 1260 850 1310" fill="none" stroke="#ffe27a" strokeWidth={8} strokeLinecap="round" />
          </g>
        ) : null}
        {v === "twice" ? (
          <g>
            {[0, 1].map((i) => (
              <g key={i} transform={`translate(${170 + i * 50} ${1140 + i * 70})`} opacity={0.5 + 0.5 * Math.abs(Math.sin(frame / 3 + i))}>
                <circle r={30 + i * 8} fill="none" stroke="#ffe27a" strokeWidth={8} />
              </g>
            ))}
            <SmallTag x={200} y={1010} text="BLINK BLINK" bg="#ffe27a" rotate={-5} size={28} />
          </g>
        ) : null}
        <Vignette opacity={0.55} color="#2a0710" />
      </g>
    );
  }

  if (v === "lift") {
    return (
      <g>
        <CourtyardBg frame={frame} silent />
        <rect x={0} y={0} width={1080} height={1920} fill="#0b0e1e" opacity={0.28} />
        <SpeedLines cx={540} cy={1700} r0={280} r1={1300} n={34} seed={31} color="#bfe6ff" opacity={0.3} />
        {/* Marcus lifting off, feet above the cracked concrete */}
        {[0, 1, 2].map((i) => (
          <ellipse key={i} cx={540} cy={1760 + i * 10} rx={250 - i * 60} ry={54 - i * 12} fill="none" stroke="#fff2b0" strokeWidth={8} opacity={0.35 - i * 0.08} />
        ))}
        <ellipse cx={540} cy={1770} rx={190} ry={34} fill="#0e0a18" opacity={0.4} />
        <GroundCracks x={540} y={1770} r={330} seed={12} width={10} />
        <g transform={`translate(0 ${-Math.min(70, p * 90)})`}>
          <Marcus x={540} y={1620} s={2.0} pose="float" expr="shocked" mouth={1} number=" " numberOpacity={0} frame={frame} />
          <FloatingNumber x={540} y={500} text="88" color="#ff4757" glow="#ff2038" size={110} frame={frame} seed={88} glitch />
        </g>
        {/* dust puffs at the sneakers */}
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${420 + i * 80} ${1740 - (i % 2) * 20})`} opacity={0.7}>
            <circle r={34 + (i % 3) * 12} fill="#e9dcc8" opacity={0.6} />
            <circle cx={24} cy={-14} r={24} fill="#f4ead8" opacity={0.7} />
          </g>
        ))}
        <Label x={540} y={300} text="SNEAKERS LEFT" size={72} color="#ffe27a" rotate={-3} />
        <Label x={540} y={382} text="THE CONCRETE" size={72} color="#ffe27a" rotate={-3} />
        <EnergyArcs frame={frame} x={540} y={1400} r={260} color="#ffe27a" n={7} seed={17} />
        <Vignette opacity={0.5} />
      </g>
    );
  }

  if (v === "nopunch") {
    return (
      <g>
        <CosmicBg frame={frame} pull={0.35} />
        <rect x={0} y={0} width={1080} height={1920} fill="#2a1450" opacity={0.18} />
        <g transform={`translate(850 ${1400 + Math.sin(frame / 9) * 10}) rotate(6)`}>
          <Marcus x={0} y={0} s={1.45} pose="float" expr="shocked" mouth={1} number=" " numberOpacity={0} frame={frame} />
          <FloatingNumber x={0} y={-640} text="88" color="#ff4757" glow="#ff2038" size={90} frame={frame} seed={88} glitch />
        </g>
        <circle cx={360} cy={1350} r={310} fill="#ffe27a" opacity={0.18} />
        <circle cx={360} cy={1350} r={220} fill="#fffbe8" opacity={0.22} />
        <Boy x={360} y={1980} s={2.35} pose="openHand" expr="neutral" mouth={m} frame={frame} />
        <Sparkles frame={frame} x={630} y={850} radius={180} n={12} color="#fff2b0" size={11} seed={6} />
        <Plate x={540} y={280} w={680} h={104} lines={["I DIDN'T PUNCH HIM"]} color="#ffe27a" bg="#1b1324" size={48} rotate={-2} />
        <WindStreaks frame={frame} y={1100} color="#bfe6ff" opacity={0.25} seed={8} n={5} />
      </g>
    );
  }

  if (v === "grab" || v === "yank") {
    const yank = v === "yank" ? clamp01(p * 1.6) : 0;
    return (
      <g>
        <CosmicBg frame={frame} pull={1} turbulence={0.5 + yank * 0.5} />
        <rect x={0} y={0} width={1080} height={1920} fill="#2a1450" opacity={0.2} />
        {v === "yank" ? <SpeedLines cx={900} cy={760} r0={200} r1={1500} n={44} seed={28} color="#ffe27a" opacity={0.45} /> : null}
        {/* Marcus dragged along */}
        <g transform={`translate(${yank * 40} ${yank * 40}) rotate(${10 + yank * 34} 820 1260)`}>
          <Marcus x={820} y={1600} s={1.5} pose="float" expr="shocked" mouth={1} number=" " numberOpacity={0} frame={frame} />
          <FloatingNumber x={820} y={740} text="88" color="#ff4757" glow="#ff2038" size={90} frame={frame} seed={88} glitch />
        </g>
        {/* glowing collar and giant hand */}
        <GravityCollar x={yank > 0.2 ? 640 + yank * 160 : 600} y={760 - yank * 30} s={0.9} frame={frame} glow={1} />
        <GravityHand x={yank > 0.2 ? 700 + yank * 160 : 680} y={520 - yank * 20} s={0.95} yank={yank} />
        {/* tether from collar to Marcus */}
        <path d={`M${680 + yank * 160} 780 Q${840 + yank * 20} 980 840 1240`} fill="none" stroke="#ffe27a" strokeWidth={14} strokeDasharray="28 18" strokeDashoffset={-frame * 12} strokeLinecap="round" opacity={0.75} />
        {yank > 0.1 ? (
          <g>
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${700 + i * 24} ${640 - i * 36} Q${920 + i * 18} ${560 - i * 30} ${1040} ${540 - i * 20}`} fill="none" stroke="#fff2b0" strokeWidth={16 - i * 3} strokeLinecap="round" opacity={0.5 - i * 0.1} />
            ))}
            <Label x={310} y={560} text="YANK!" size={110} color="#ffe27a" rotate={-8} />
          </g>
        ) : null}
        <Boy x={170} y={1990} s={1.55} pose="swing" expr="determined" mouth={0} frame={frame} />
        <Plate x={540} y={280} w={v === "yank" ? 560 : 820} h={104} lines={[v === "yank" ? "YANKED SIDEWAYS" : "GRABBED GRAVITY BY THE COLLAR"]} color="#ffe27a" bg="#1b1324" size={v === "yank" ? 54 : 36} rotate={-2} />
        <EnergyArcs frame={frame} x={760 + yank * 120} y={780} r={220} color="#bfe6ff" n={7} seed={19} />
        <Sparkles frame={frame} x={760 + yank * 120} y={780} radius={280} n={18} color="#fff2b0" size={13} seed={10} />
      </g>
    );
  }

  if (v === "sideways") {
    const pass = clamp01(p * 1.2);
    return (
      <g>
        <CosmicBg frame={frame} pull={1} turbulence={1} />
        <rect x={0} y={0} width={1080} height={1920} fill="#2a1450" opacity={0.2} />
        {/* horizontal speed lines */}
        {range(34).map((i) => {
          const y = 260 + (i / 34) * 1400;
          const len = 200 + (i % 5) * 90;
          const x = ((frame * (40 + (i % 7) * 16) + i * 170) % 1500) - 250;
          return <line key={i} x1={x} y1={y} x2={x + len} y2={y} stroke="#ffe27a" strokeWidth={6 + (i % 4) * 3} opacity={0.45} strokeLinecap="round" />;
        })}
        {/* Marcus swung almost horizontal */}
        <g transform={`translate(${lerp(780, 560, pass)} 1020) rotate(${-82 + pass * 40})`}>
          <Marcus x={0} y={260} s={1.55} pose="launch" expr="shocked" mouth={1} number=" " numberOpacity={0} frame={frame} />
          <FloatingNumber x={0} y={-610} text="88" color="#ff4757" glow="#ff2038" size={90} frame={frame} seed={88} glitch />
        </g>
        <GravityCollar x={960} y={520} s={0.7} frame={frame} glow={0.8} />
        <path d="M520 900 Q760 780 980 600" fill="none" stroke="#ffe27a" strokeWidth={16} strokeDasharray="36 22" strokeDashoffset={-frame * 16} strokeLinecap="round" opacity={0.75} />
        <Label x={420} y={400} text="SIDEWAYS!" size={118} color="#ffe27a" rotate={-6} />
        <Shockwave cx={820} cy={1100} r={180 + pass * 420} width={14} color="#bfe6ff" opacity={(1 - pass) * 0.8} />
        <WindStreaks frame={frame} y={1600} color="#bfe6ff" opacity={0.35} seed={9} n={7} />
        <Sparkles frame={frame} x={700} y={1100} radius={360} n={16} color="#fff2b0" size={12} seed={11} />
      </g>
    );
  }

  if (v === "launch" || v === "rocket") {
    if (v === "rocket") {
      return (
        <g>
          <defs>
            <linearGradient id="sky-rocket" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#9fd8ff" />
              <stop offset="0.55" stopColor="#57a5e6" />
              <stop offset="1" stopColor="#2a4f9c" />
            </linearGradient>
            <linearGradient id="comet-g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.25" stopColor="#ffe27a" />
              <stop offset="0.6" stopColor="#ff8a3d" />
              <stop offset="1" stopColor="#ff3b52" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x={0} y={0} width={1080} height={1920} fill="url(#sky-rocket)" />
          <circle cx={200} cy={350} r={200} fill="#fff7d6" opacity={0.4} />
          <circle cx={200} cy={350} r={100} fill="#fffbe8" opacity={0.9} />
          {/* vertical speed lines */}
          {range(38).map((i) => {
            const x = (i / 38) * 1080 + ((i * 47) % 40);
            const len = 180 + (i % 5) * 110;
            const y = ((frame * (70 + (i % 6) * 22) + i * 260) % 2100) - 200;
            return <line key={i} x1={x} y1={y} x2={x} y2={y + len} stroke="#ffffff" strokeWidth={5 + (i % 3) * 3} opacity={0.5} strokeLinecap="round" />;
          })}
          {/* comet trail under Marcus */}
          <path d="M390 1450 Q540 1500 690 1450 L840 2100 L240 2100 Z" fill="url(#comet-g)" opacity={0.9} />
          <path d="M470 1470 Q540 1500 610 1470 L660 2100 L420 2100 Z" fill="#fffbe8" opacity={0.75} />
          <g transform={`translate(${540} ${1240 - passShift(lf, 58) * 54})`}>
            <Marcus x={0} y={0} s={1.5} pose="launch" expr="shocked" mouth={1} number=" " numberOpacity={0} frame={frame} />
            <EnergyArcs frame={frame} x={0} y={-300} r={280} color="#fff2b0" n={8} seed={21} />
            <Sparkles frame={frame} x={0} y={-320} radius={240} n={18} color="#fff2b0" size={14} seed={12} />
          </g>
          <Shockwave cx={540} cy={1400} r={180 + p * 420} width={16} color="#fffbe8" opacity={(1 - p) * 0.9} />
          <Shockwave cx={540} cy={1400} r={260 + p * 620} width={9} color="#ffe27a" opacity={(1 - p) * 0.7} />
          <Label x={540} y={380} text="WHOOSH!" size={170} color="#fffbe8" rotate={-6} />
          <Label x={540} y={480} text="LIKE A BOTTLE ROCKET" size={42} color="#ffe27a" rotate={-3} />
        </g>
      );
    }
    // launch prep + blastoff
    const blast = clamp01((p - 0.42) * 2.2);
    return (
      <g>
        <SkyBg frame={frame} />
        <rect x={0} y={0} width={1080} height={1920} fill="#1b1324" opacity={0.25 + blast * 0.15} />
        <SpeedLines cx={600} cy={1700} r0={240} r1={1500} n={44} seed={33} color="#ffe27a" opacity={0.45} />
        <GroundCracks x={600} y={1740} r={380} seed={15} width={11} />
        <SpaceCrackWeb x={600} y={1700} r={300 + blast * 120} opacity={0.85} progress={0.4 + blast * 0.6} seed={13} color="#fffbe8" />
        {blast > 0.05 ? (
          <g opacity={blast}>
            <path d="M470 1740 Q600 1760 730 1740 L860 2000 L340 2000 Z" fill="#ffe27a" opacity={0.75} />
            <path d="M530 1750 Q600 1760 670 1750 L720 2000 L480 2000 Z" fill="#ffffff" opacity={0.85} />
            <Shockwave cx={600} cy={1700} r={160 + blast * 560} width={18} color="#fffbe8" opacity={(1 - blast) * 0.95 + 0.15} />
            <Shockwave cx={600} cy={1700} r={260 + blast * 760} width={10} color="#ffe27a" opacity={(1 - blast) * 0.75 + 0.1} />
            <Label x={560} y={420} text="LAUNCH!" size={160} color="#ffe27a" rotate={-6} opacity={blast} />
          </g>
        ) : null}
        <g transform={`translate(0 ${-blast * 240})`}>
          <Marcus x={600} y={1760} s={1.65} pose="launch" expr="shocked" mouth={1} number=" " numberOpacity={0} frame={frame} />
          <FloatingNumber x={600} y={620} text="88" color="#ff4757" glow="#ff2038" size={110} frame={frame} seed={88} glitch />
          <EnergyArcs frame={frame} x={600} y={1300} r={300} color="#ffe27a" n={9} seed={22} />
        </g>
        <Boy x={200} y={1890} s={1.3} pose="punch" expr="determined" mouth={0} frame={frame} />
        <Sparkles frame={frame} x={600} y={1600} radius={420} n={24} color="#fff2b0" size={14} seed={13} />
        <Vignette opacity={0.4} />
      </g>
    );
  }

  if (v === "skylight") {
    const hit = clamp01(p * 2.4);
    const hole = clamp01(p * 1.5);
    const up = clamp01(p * 1.4);
    return (
      <g>
        <SkyBg frame={frame} hole={hole} />
        <SpeedLines cx={540} cy={1300} r0={200} r1={1500} n={48} seed={35} color="#ffffff" opacity={0.55} />
        {/* glass explosion */}
        <HitBurst x={540} y={1290} r={210 + hit * 360} color="#d6f3ff" seed={22} opacity={clamp01(hit * 1.4)} />
        <Shockwave cx={540} cy={1290} r={100 + hit * 640} width={20} color="#ffffff" opacity={(1 - hit) * 0.9 + 0.1} />
        <Shockwave cx={540} cy={1290} r={180 + hit * 460} width={10} color="#bfe6ff" opacity={(1 - hit) * 0.7 + 0.1} />
        {range(26).map((i) => {
          const a = (i / 26) * Math.PI * 2 + (i % 3) * 0.3;
          const rr = 80 + hit * (260 + (i % 5) * 100);
          const x = 540 + Math.cos(a) * rr;
          const y = 1290 + Math.sin(a) * rr * 0.8 + hit * 60;
          const sz = 22 + (i % 4) * 18;
          return <polygon key={i} points={`${x},${y - sz} ${x + sz},${y + sz * 0.5} ${x - sz * 0.8},${y + sz * 0.6}`} fill="#d6f3ff" stroke="#5b8ca8" strokeWidth={4} opacity={clamp01(hit * 1.5)} transform={`rotate(${a * 60 + hit * 220} ${x} ${y})`} />;
        })}
        {/* Marcus bursting up through the skylight */}
        <g transform={`translate(0 ${-up * 380})`} opacity={1 - clamp01((p - 0.82) * 4)}>
          <Marcus x={540} y={1520} s={1.35} pose="launch" expr="shocked" mouth={1} number=" " numberOpacity={0} frame={frame} />
          <FloatingNumber x={540} y={670} text="88" color="#ff4757" glow="#ff2038" size={86} frame={frame} seed={88} glitch />
          <path d={`M430 1540 Q540 1560 650 1540 L720 1900 L360 1900 Z`} fill="#ffe27a" opacity={0.5 * (1 - p * 0.4)} />
        </g>
        <Label x={540} y={380} text="CRASH!" size={170} color="#fffbe8" rotate={-6} opacity={clamp01(1 - Math.abs(p - 0.32) * 2.6) + 0.2} />
        <Plate x={540} y={270} w={560} h={92} lines={["FIBERGLASS SKYLIGHT"]} color="#bfe6ff" bg="#1b1324" size={36} rotate={2} />
        <Sparkles frame={frame} x={540} y={1290} radius={400} n={20} color="#d6f3ff" size={13} seed={14} />
      </g>
    );
  }

  if (v === "clouds") {
    const tw = 0.45 + 0.55 * Math.abs(Math.sin(frame / 7));
    return (
      <g>
        <SkyBg frame={frame} sunset twinkle={tw * clamp01(p * 2)} />
        {/* tiny comet dot far up in the clouds */}
        <g transform="translate(660 520)">
          <circle r={90} fill="#fff6c8" opacity={0.25 * tw} />
          <circle r={30} fill="#ffffff" opacity={0.9 * clamp01(p * 3)} />
          <path d="M-10 16 L-30 120 L0 90 L20 130 L10 18 Z" fill="#ffe27a" opacity={0.5} />
          <Sparkles frame={frame} x={0} y={0} radius={130} n={10} color="#fffbe8" size={10} seed={15} />
        </g>
        <Cloud x={860} y={680} s={0.9} fill="#fff6ea" shade="#d9a8b0" opacity={0.85} />
        <Label x={540} y={330} text="VANISHED" size={110} color="#fffbe8" rotate={-3} />
        <Label x={540} y={420} text="INTO THE CLOUDS" size={54} color="#ffe27a" />
        <WindStreaks frame={frame} y={1000} color="#ffffff" opacity={0.2} seed={12} n={4} />
      </g>
    );
  }

  if (v === "silent") {
    return (
      <g>
        <CourtyardBg frame={frame} silent showSkylight={false} />
        {/* hole in the skylight */}
        <path d="M360 610 Q420 540 520 560 L610 520 L700 590 L720 650 L400 650 Z" fill="#0b0718" stroke={INK} strokeWidth={9} />
        <polygon points="470,585 560,565 650,600 590,860 520,860" fill="#fffbe8" opacity={0.32} />
        <LightRays x={560} y={590} angle={90} spread={34} length={1200} color="#fffbe8" opacity={0.28} n={3} />
        <CrowdRows y={1790} rows={2} perRow={7} frame={frame} numbers expression="shock" opacity={0.92} seed={61} />
        <Boy x={390} y={1840} s={2.05} pose="stand" expr="deadpan" mouth={0} frame={frame} />
        <FloatingNumber x={390} y={560} text="-1" color="#ff4757" glow="#ff2e4d" size={96} frame={frame} seed={4} />
        <WindStreaks frame={frame} y={1500} color="#ffffff" opacity={0.3} seed={14} n={6} />
        {range(7).map((i) => (
          <g key={i} transform={`translate(${hash(i, 3) * 1080} ${1200 + hash(i + 4, 3) * 500 + ((frame * 2 + i * 40) % 80)}) rotate(${hash(i, 7) * 180 + frame * 2})`}>
            <rect x={-16} y={-11} width={32} height={22} fill="#fff3da" stroke={INK} strokeWidth={4} opacity={0.85} />
          </g>
        ))}
        <Plate x={540} y={250} w={520} h={100} lines={["DEAD SILENT"]} color="#bfe6ff" bg="#1b1324" size={54} rotate={-2} />
        <Vignette opacity={0.55} />
      </g>
    );
  }

  if (v === "silentClose") {
    return (
      <g>
        <CourtyardBg frame={frame} silent />
        <rect x={0} y={0} width={1080} height={1920} fill="#0b0e1e" opacity={0.25} />
        <Student x={180} y={1790} s={2.15} skin="#eab38a" hair="#5c3b28" shirt="#8c3b48" expression="shock" frame={frame} />
        <Student x={420} y={1760} s={2.35} skin="#c98b5e" hair="#1f2740" shirt="#3b5a8c" expression="shock" frame={frame} />
        <Student x={670} y={1770} s={2.25} skin="#f3c9a2" hair="#b07b3e" shirt="#3f7a5a" expression="shock" frame={frame} flip />
        <Student x={900} y={1800} s={2.05} skin="#9c6a48" hair="#3b2b2b" shirt="#7a5a9c" expression="shock" frame={frame} />
        <Boy x={460} y={2190} s={1.9} pose="stand" expr="deadpan" mouth={0} frame={frame} />
        <FloatingNumber x={460} y={900} text="-1" color="#ff4757" glow="#ff2e4d" size={90} frame={frame} seed={4} />
        {[
          [280, 1120],
          [760, 1060],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <ellipse rx={86} ry={56} fill="#fff8ea" stroke={INK} strokeWidth={8} />
            <circle cx={-40} cy={56} r={16} fill="#fff8ea" stroke={INK} strokeWidth={7} />
            <text y={16} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={54} fill={INK}>...</text>
          </g>
        ))}
        {range(5).map((i) => (
          <ellipse key={i} cx={hash(i, 6) * 1080} cy={1300 + hash(i + 5, 6) * 420} rx={12} ry={5} fill="#e58a4c" opacity={0.7} transform={`rotate(${hash(i, 2) * 180} ${hash(i, 6) * 1080} ${1300 + hash(i + 5, 6) * 420})`} />
        ))}
        <WindStreaks frame={frame} y={1450} color="#ffffff" opacity={0.25} seed={17} n={5} />
        <Vignette opacity={0.55} />
      </g>
    );
  }

  if (v === "expelled" || v === "instead") {
    if (v === "instead") {
      const glow = clamp01(p * 1.6);
      return (
        <g>
          <CosmicBg frame={frame} pull={0.25} />
          <rect x={0} y={0} width={1080} height={1920} fill="#1b1324" opacity={0.38} />
          <Sparkles frame={frame} x={540} y={620} radius={320} n={18 + Math.floor(p * 10)} color="#fff2b0" size={12} seed={16} />
          <Boy x={540} y={2000} s={2.3} pose="stand" expr="neutral" mouth={m} frame={frame} />
          <FloatingNumber x={540} y={610} text="-1" color="#ff5160" glow="#ff2038" size={250} frame={frame} seed={5} glitch rotate={-3} opacity={0.55 + 0.45 * Math.abs(Math.sin(frame / 3))} />
          <Shockwave cx={540} cy={610} r={180 + glow * 300} width={11} color="#ffe27a" opacity={0.5 * (1 - p * 0.7)} />
          <Plate x={540} y={250} w={420} h={104} lines={["INSTEAD,"]} color="#ffe27a" bg="#1b1324" size={60} rotate={-2} />
          <Vignette opacity={0.5} />
        </g>
      );
    }
    return (
      <g>
        <SchoolYardBg frame={frame} mood="pale" rays={false} />
        <rect x={0} y={0} width={1080} height={1920} fill="#1b1324" opacity={0.25} />
        <CrowdRows y={1870} rows={1} perRow={6} frame={frame} numbers={false} expression="squint" opacity={0.35} seed={66} />
        {/* principal silhouette */}
        <g transform="translate(860 1780)" opacity={0.75}>
          <circle cx={0} cy={-470} r={76} fill="#2b2438" />
          <path d="M-120 0 Q-140 -360 -70 -420 Q0 -470 70 -420 Q140 -360 120 0 Z" fill="#2b2438" />
          <rect x={-86} y={-500} width={172} height={30} rx={6} fill="#1b1324" />
          <circle cx={-30} cy={-466} r={20} fill="none" stroke="#8f8aa8" strokeWidth={7} />
          <circle cx={30} cy={-466} r={20} fill="none" stroke="#8f8aa8" strokeWidth={7} />
          <path d="M-10 -466 H10" stroke="#8f8aa8" strokeWidth={7} />
        </g>
        <Boy x={430} y={1880} s={2.3} pose="sheepish" expr="worried" mouth={m} sweat frame={frame} />
        <FloatingNumber x={430} y={610} text="-1" color="#ff4757" glow="#ff2e4d" size={100} frame={frame} seed={4} glitch />
        <ThoughtBubble x={700} y={620} w={480} h={270} text="EXPELLED?" sub="PRINCIPAL'S OFFICE" opacity={0.95} />
        <Plate x={300} y={260} w={500} h={96} lines={["I THOUGHT I'D JUST GET..."]} color="#bfe6ff" bg="#1b1324" size={29} rotate={-2} />
        <Vignette opacity={0.5} />
      </g>
    );
  }

  if (v === "flicker") {
    const fl = Math.abs(Math.sin(frame / 2.6));
    return (
      <g>
        <defs>
          <linearGradient id="flicker-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a1c4a" />
            <stop offset="0.55" stopColor="#3a1a34" />
            <stop offset="1" stopColor="#0b0718" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1080} height={1920} fill="url(#flicker-bg)" />
        <SpeedLines cx={540} cy={760} r0={340} r1={1500} n={40} seed={37} color="#ff8d9e" opacity={0.25} />
        <circle cx={540} cy={760} r={380} fill="#ff2038" opacity={0.16 + 0.12 * fl} />
        <FloatingNumber x={540} y={760} text="-1" color={frame % 5 < 2 ? "#ffffff" : "#ff5160"} glow={frame % 5 < 2 ? "#ffe27a" : "#ff2038"} size={340} frame={frame} seed={5} glitch rotate={-3} opacity={0.35 + 0.65 * fl} scale={0.94 + 0.08 * fl} />
        <GlitchBars frame={frame} seed={41} color="#ff3b5c" opacity={0.5} n={12} />
        <GlitchBars frame={frame + 5} seed={43} color="#bfe6ff" opacity={0.35} n={8} />
        <EnergyArcs frame={frame} x={540} y={760} r={320} color="#ffe27a" n={7} seed={24} opacity={0.35 + 0.5 * fl} />
        <Sparkles frame={frame} x={540} y={760} radius={330} n={16} color="#ffe27a" size={12} seed={17} />
        <Boy x={540} y={2460} s={2.2} pose="lookUp" expr="awe" mouth={0} frame={frame} />
        <Plate x={540} y={250} w={480} h={104} lines={["IT FLICKERED"]} color="#ffb3bd" bg="#1b1324" size={48} rotate={-2} />
        <Vignette opacity={0.55} />
      </g>
    );
  }

  if (v === "minus" || v === "crack" || v === "peel") {
    const split = v === "minus" ? 0 : v === "crack" ? clamp01(p * 1.5) : 1;
    const peel = v === "peel" ? clamp01(p * 1.25) : 0;
    const light = v === "peel" ? clamp01(p * 1.3) : 0;
    return (
      <g>
        <defs>
          <radialGradient id="minus-bg" cx="50%" cy="48%" r="68%">
            <stop offset="0%" stopColor={v === "peel" ? "#fffbe8" : "#4a1a2e"} />
            <stop offset="40%" stopColor={v === "peel" ? "#ffe9a8" : "#2a1024"} />
            <stop offset="100%" stopColor="#0b0718" />
          </radialGradient>
        </defs>
        <rect x={0} y={0} width={1080} height={1920} fill="url(#minus-bg)" />
        {v === "peel" ? <rect x={0} y={0} width={1080} height={1920} fill="#fffbe8" opacity={light * 0.45} /> : null}
        <SpeedLines cx={540} cy={840} r0={320} r1={1500} n={38} seed={39} color={v === "peel" ? "#ffe27a" : "#ff8d9e"} opacity={0.28} />
        {/* spotlight */}
        <ellipse cx={540} cy={840} rx={520} ry={330} fill={v === "peel" ? "#fffbe8" : "#ff4757"} opacity={0.12 + peel * 0.2} />
        <MinusSign x={540} y={840} s={1.55 + (v === "minus" ? p * 0.08 : 0)} split={split} peel={peel} frame={frame} glow={1} />
        {v === "peel" ? (
          <g opacity={light}>
            {range(14).map((i) => {
              const a = (i / 14) * Math.PI * 2 + 0.2;
              return <polygon key={i} points={`540,840 ${540 + Math.cos(a - 0.09) * 1000},${840 + Math.sin(a - 0.09) * 1000} ${540 + Math.cos(a + 0.09) * 1000},${840 + Math.sin(a + 0.09) * 1000}`} fill="#fffbe8" opacity={0.3} />;
            })}
            <Sparkles frame={frame} x={540} y={840} radius={420} n={26} color="#fffbe8" size={16} seed={18} />
          </g>
        ) : null}
        {v === "crack" ? (
          <g>
            <polyline points="80,820 250,780 360,860 520,840 560,800 700,840 820,790 1000,830" fill="none" stroke="#fffbe8" strokeWidth={12} strokeLinejoin="bevel" strokeLinecap="round" opacity={Math.floor(frame / 2) % 2 ? 0.4 : 0.9} />
            <Lightning x0={90} y0={840} x1={990} y1={840} seed={Math.floor(frame / 2)} color="#fffbe8" width={12} opacity={split * 0.9} />
            <HitBurst x={540} y={840} r={90 + split * 150} color="#fffbe8" seed={25} opacity={split * 0.85} />
            <Label x={540} y={330} text="CRACK!" size={150} color="#fffbe8" rotate={-5} opacity={clamp01((split - 0.2) * 2)} />
          </g>
        ) : null}
        <Plate x={540} y={250} w={v === "minus" ? 560 : 420} h={104} lines={[v === "minus" ? "THE RED MINUS SIGN" : v === "crack" ? "CRACKED IN HALF" : "PEELED AWAY"]} color={v === "peel" ? "#ffe27a" : "#ffb3bd"} bg="#1b1324" size={v === "minus" ? 40 : 50} rotate={-2} />
        {v === "peel" ? (
          <g opacity={clamp01(p * 2)}>
            {range(8).map((i) => (
              <path key={i} d={`M${220 + i * 90} ${1240 + (i % 3) * 26} q18 -34 36 0 q18 34 36 0`} fill="none" stroke="#ffe27a" strokeWidth={8} strokeLinecap="round" opacity={0.65} />
            ))}
          </g>
        ) : null}
        <Vignette opacity={0.5} color={v === "peel" ? "#5a3a1b" : "#05030a"} />
      </g>
    );
  }

  if (v === "behind" || v === "hundred") {
    const hundred = v === "hundred";
    const reveal = clamp01(p * 1.8);
    return (
      <g>
        <RadianceBg frame={frame} reveal={0.35 + reveal * 0.65} />
        <rect x={0} y={0} width={1080} height={1920} fill="#1b1324" opacity={0.22} />
        <g transform={`translate(540 840) scale(${0.75 + reveal * 0.35})`} opacity={0.5 + reveal * 0.5}>
          <SymbolGlyph x={0} y={0} r={250} rotate={Math.sin(frame / 20) * 3} frame={frame} color="#ffffff" gold="#ffe27a" />
        </g>
        {/* ghost numerals crossed out */}
        {!hundred ? (
          <g transform="translate(260 1080) rotate(-8)">
            <FloatingNumber x={0} y={0} text="1" color="#ffe27a" glow="#ffb02e" size={190} frame={frame} seed={1} />
            <line x1={-120} y1={0} x2={120} y2={-16} stroke="#b8202e" strokeWidth={24} strokeLinecap="round" />
            <text x={0} y={150} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={52} fill="#ffe27a" stroke={INK} strokeWidth={8} paintOrder="stroke fill">NOT A ONE</text>
          </g>
        ) : (
          <g transform="translate(780 1080) rotate(6)">
            <FloatingNumber x={0} y={0} text="100" color="#ffe27a" glow="#ffb02e" size={190} frame={frame} seed={1} />
            <line x1={-150} y1={0} x2={150} y2={-16} stroke="#b8202e" strokeWidth={24} strokeLinecap="round" />
            <text x={0} y={150} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={52} fill="#ffe27a" stroke={INK} strokeWidth={8} paintOrder="stroke fill">OR A HUNDRED</text>
          </g>
        )}
        <Lightning x0={540} y0={300} x1={540} y1={1560} seed={Math.floor(frame / 3)} color="#fffbe8" width={12} opacity={0.55 + reveal * 0.3} />
        <Sparkles frame={frame} x={540} y={840} radius={430} n={26} color="#fffbe8" size={15} seed={19} />
        <Plate x={540} y={250} w={hundred ? 420 : 360} h={98} lines={[hundred ? "OR A HUNDRED" : "BEHIND IT..."]} color="#1b1324" bg="#fffbe8" size={44} rotate={-2} />
      </g>
    );
  }

  if (v === "symbol" || v === "teachers" || v === "radiance") {
    if (v === "teachers") {
      const pulses = 0.75 + 0.25 * Math.abs(Math.sin(frame / 6));
      return (
        <g>
          <RadianceBg frame={frame} reveal={0.8} />
          <rect x={0} y={0} width={1080} height={1920} fill="#1b1324" opacity={0.22} />
          <SymbolGlyph x={540} y={470} r={200} rotate={Math.sin(frame / 18) * 4} frame={frame} />
          {/* four teachers staring, glasses reflecting the glyph */}
          {[
            [170, 1810, "#eab38a", "#5c3b28", "#5d7fb8"],
            [420, 1770, "#c98b5e", "#1f2740", "#8c3b48"],
            [680, 1770, "#f3c9a2", "#b07b3e", "#3f7a5a"],
            [930, 1810, "#9c6a48", "#d9c08a", "#7a5a9c"],
          ].map(([x, y, skin, hair, shirt], i) => (
            <g key={i}>
              <Student x={x as number} y={y as number} s={1.95} skin={skin as string} hair={hair as string} shirt={shirt as string} expression="shock" frame={frame} />
              {/* glasses + reflection */}
              <g transform={`translate(${x as number} ${(y as number) - 380})`} stroke={INK} strokeWidth={8} fill="#fff8e018">
                <circle cx={-48} cy={0} r={38} fill="#fffbe8" fillOpacity={0.35} />
                <circle cx={48} cy={0} r={38} fill="#fffbe8" fillOpacity={0.35} />
                <path d="M-10 0 H10" />
                <circle cx={-48} cy={0} r={16} fill="#ffffff" stroke="#ffe27a" strokeWidth={5} opacity={pulses} />
                <circle cx={48} cy={0} r={16} fill="#ffffff" stroke="#ffe27a" strokeWidth={5} opacity={pulses} />
              </g>
              <g fill="#9fe3ff" stroke={INK} strokeWidth={4}>
                <path d={`M${(x as number) + 60} ${(y as number) - 520} q-14 30 2 36 q18 -8 -2 -36 Z`} />
              </g>
            </g>
          ))}
          <Plate x={540} y={250} w={640} h={98} lines={["NONE OF THE TEACHERS"]} color="#1b1324" bg="#fffbe8" size={42} rotate={-2} />
          <Label x={540} y={1400} text="HAD EVER SEEN BEFORE" size={42} color="#1b1324" stroke="#fffbe8" strokeWidth={7} />
          <Sparkles frame={frame} x={540} y={470} radius={300} n={18} color="#fffbe8" size={13} seed={20} />
        </g>
      );
    }
    const big = v === "radiance";
    return (
      <g>
        <RadianceBg frame={frame} reveal={1} />
        <SpeedLines cx={540} cy={840} r0={300} r1={1600} n={46} seed={41} color="#ffffff" opacity={0.5} />
        <circle cx={540} cy={840} r={big ? 420 : 380} fill="#fffbe8" opacity={0.35} />
        <SymbolGlyph x={540} y={840} r={big ? 300 : 270} rotate={frame * 0.5} frame={frame} scale={0.92 + 0.08 * Math.sin(frame / 8)} />
        {range(7).map((i) => (
          <Lightning key={i} x0={540} y0={840} x1={540 + Math.cos((i / 7) * 6.28 + frame * 0.05) * 900} y1={840 + Math.sin((i / 7) * 6.28 + frame * 0.05) * 1000} seed={i + Math.floor(frame / 3)} color="#fffbe8" width={9} opacity={0.7} />
        ))}
        <Shockwave cx={540} cy={840} r={260 + ((frame * 9) % 700)} width={12} color="#fffbe8" opacity={0.55} />
        <Shockwave cx={540} cy={840} r={180 + ((frame * 12 + 300) % 700)} width={8} color="#ffe27a" opacity={0.5} />
        <Sparkles frame={frame} x={540} y={840} radius={460} n={30} color="#fffbe8" size={17} seed={21} />
        {big ? null : <Label x={540} y={250} text="A GLOWING WHITE SYMBOL" size={52} color="#1b1324" stroke="#fffbe8" strokeWidth={8} rotate={-2} />}
        <Vignette opacity={0.28} color="#5a3a1b" />
      </g>
    );
  }

  if (v === "roofCut" || v === "roofScream" || v === "finale") {
    const scream = v !== "roofCut";
    const active = v === "roofCut" ? clamp01(0.35 + p * 0.9) : 1;
    const alert = scream ? 1 : clamp01(p * 1.2);
    const boom = v === "finale" ? clamp01(1 - Math.abs(p - 0.3) / 0.24) : 0;
    const pulse = 0.75 + 0.25 * Math.abs(Math.sin(frame / 3));
    return (
      <g>
        <RoofBg frame={frame} alert={alert} />
        {/* three black sirens on the roof */}
        {[
          [170, 1240, 1.28, 0],
          [540, 1160, 1.55, 1.4],
          [900, 1240, 1.28, 2.6],
        ].map(([x, y, s, ph], i) => (
          <SirenUnit key={i} x={x as number} y={y as number} s={s as number} frame={frame} active={active} phase={ph as number} tilt={scream ? Math.sin(frame / 4 + i) * 5 : 0} />
        ))}
        {/* crossing red search beams */}
        {scream ? (
          <g>
            <polygon points="540,1060 0,170 420,0" fill="#ff2e4a" opacity={0.18 * pulse} />
            <polygon points="540,1060 1080,300 1080,720" fill="#ff3b52" opacity={0.16 * pulse} />
            <polygon points="540,1060 80,1920 380,1920" fill="#ffb3bd" opacity={0.14 * pulse} />
          </g>
        ) : null}
        {boom > 0.05 ? (
          <g opacity={boom}>
            <SpeedLines cx={540} cy={900} r0={260} r1={1500} n={60} seed={43} color="#ffffff" opacity={0.85} width={12} />
            <Shockwave cx={540} cy={940} r={180 + (1 - boom) * 620} width={22} color="#ffffff" opacity={0.85} />
            <Shockwave cx={540} cy={940} r={120 + (1 - boom) * 380} width={14} color="#ff4757" opacity={0.8} />
            <rect x={0} y={0} width={1080} height={1920} fill="#ff2e4a" opacity={0.25 * boom} />
          </g>
        ) : null}
        {scream ? (
          <g>
            {[0, 1, 2, 3].map((i) => {
              const a = (i / 4) * Math.PI * 2 + frame / 14;
              return <Lightning key={i} x0={540} y0={560} x1={540 + Math.cos(a) * 820} y1={560 + Math.sin(a) * 780} seed={i + Math.floor(frame / 2)} color="#ff8d9e" width={12} opacity={0.75} />;
            })}
            <Label x={540} y={v === "finale" ? 420 : 360} text={v === "finale" ? "ALL AT ONCE!" : "SCREECH!"} size={v === "finale" ? 96 : 124} color="#ffb3bd" rotate={-5} />
            <Label x={540} y={520} text="EVERY BLACK SIREN" size={50} color="#fff2d8" rotate={-3} />
          </g>
        ) : (
          <g>
            <Plate x={520} y={350} w={660} h={100} lines={["ON THE SCHOOL ROOF"]} color="#ffb3bd" bg="#1b1324" size={46} rotate={-2} />
            <Label x={540} y={480} text="BLACK SIRENS" size={80} color="#ff5160" rotate={-4} />
          </g>
        )}
        {v === "roofCut" ? (
          <g>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${[170, 540, 900][i]} ${[660, 560, 660][i]})`} opacity={clamp01(p * 3 - i * 0.4)}>
                <text textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={64} fill="#ffe27a" stroke={INK} strokeWidth={9} paintOrder="stroke fill">!</text>
              </g>
            ))}
          </g>
        ) : null}
        <Vignette opacity={0.55} color="#120818" />
      </g>
    );
  }

  // final title card
  const pulse = 0.7 + 0.3 * Math.abs(Math.sin(frame / 7));
  return (
    <g>
      <defs>
        <radialGradient id="title-bg" cx="50%" cy="44%" r="72%">
          <stop offset="0%" stopColor="#3a1230" />
          <stop offset="55%" stopColor="#190b20" />
          <stop offset="100%" stopColor="#05030a" />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={1920} fill="url(#title-bg)" />
      {range(30).map((i) => (
        <circle key={i} cx={hash(i, 77) * 1080} cy={hash(i + 40, 77) * 1920} r={1.5 + hash(i + 5, 77) * 3} fill="#ffb3bd" opacity={0.3 + 0.5 * Math.abs(Math.sin(frame / 8 + i))} />
      ))}
      <SpeedLines cx={540} cy={800} r0={300} r1={1500} n={40} seed={45} color="#ff8d9e" opacity={0.22} />
      <SymbolGlyph x={540} y={760} r={250} rotate={Math.sin(frame / 14) * 3} frame={frame} />
      <Label x={540} y={1080} text="NEGATIVE ONE" size={112} color="#fffbe8" rotate={-3} />
      <g transform="translate(540 1186)">
        <rect x={-160} y={-34} width={320} height={68} rx={34} fill="#b8202e" stroke={INK} strokeWidth={8} opacity={0.6 + 0.4 * pulse} />
        <text y={14} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={34} fill="#fffbe8" letterSpacing={6}>EVERY SIREN</text>
      </g>
      <Sparkles frame={frame} x={540} y={760} radius={430} n={26} color="#ffe27a" size={14} seed={22} />
      <Label x={540} y={1480} text="SCREAMING AT ONCE" size={36} color="#ffb3bd" rotate={-2} opacity={0.85} />
      <Vignette opacity={0.55} color="#05030a" />
    </g>
  );
};


const passShift = (lf: number, dur: number) => clamp01(lf / Math.max(1, dur));
