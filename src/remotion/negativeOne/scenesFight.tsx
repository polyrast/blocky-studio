// Fight scene group: Friday boxing match, wind-up, miss, space snap, inversion, gravity pull.
import React from "react";
import { Boy, CrowdCircle, CrowdRows, Marcus, Student } from "./characters";
import { CosmicBg, CourtyardBg } from "./backgrounds";
import { GlitchBars, INK, Lightning, Shockwave, Sparkles, SpeedLines, Vignette, clamp01, easeOut, lerp, range } from "./ui";
import { FloatingNumber, LightRays } from "./ui";
import { EnergyArcs, GroundCracks, HitBurst, Label, Plate, SmallTag, SpaceCrackWeb, VariantProps, WindStreaks, mouthAt } from "./sceneUtils";

const Bell: React.FC<{ x: number; y: number; s?: number; ring?: number; frame: number }> = ({ x, y, s = 1, ring = 0.5, frame }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(frame * 2.2) * 7 * (1 - ring * 0.4)})`}>
    <circle cx={0} cy={-330} r={44} fill="none" stroke={INK} strokeWidth={12} />
    <path d="M-44 -330 Q-44 -270 0 -260 Q44 -270 44 -330" fill="none" stroke={INK} strokeWidth={12} />
    <path d="M-170 160 Q-160 -40 -96 -200 Q-56 -290 0 -300 Q56 -290 96 -200 Q160 -40 170 160 Z" fill="#f2b93d" stroke={INK} strokeWidth={13} strokeLinejoin="round" />
    <path d="M-108 120 Q-92 -70 -40 -206" fill="none" stroke="#fff2a8" strokeWidth={20} opacity={0.65} strokeLinecap="round" />
    <path d="M-190 160 L190 160 L170 220 L-170 220 Z" fill="#c98a24" stroke={INK} strokeWidth={13} strokeLinejoin="round" />
    <ellipse cx={0} cy={226} rx={48} ry={34} fill="#e5a62e" stroke={INK} strokeWidth={12} />
    <circle cx={0} cy={170} r={36} fill="#8a5a18" stroke={INK} strokeWidth={10} />
    <path d="M0 170 L30 250" stroke={INK} strokeWidth={14} strokeLinecap="round" />
  </g>
);

export const FightScene: React.FC<VariantProps> = ({ v, frame, f0, p, t }) => {
  const m = mouthAt(t);
  const lf = frame - f0;

  if (v === "poster") {
    return (
      <g>
        <CourtyardBg frame={frame} />
        <rect x={0} y={0} width={1080} height={1920} fill="#1b1324" opacity={0.45} />
        <g transform="translate(540 900) rotate(-3)">
          <rect x={-330} y={-430} width={660} height={860} fill="#f7ecd2" stroke={INK} strokeWidth={12} />
          <rect x={-306} y={-406} width={612} height={812} fill="none" stroke={INK} strokeWidth={5} strokeDasharray="16 10" />
          <rect x={-100} y={-470} width={200} height={50} fill="#e8d8b8" stroke={INK} strokeWidth={7} transform="rotate(-4)" />
          <text x={0} y={-300} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={96} fill="#b8202e" stroke={INK} strokeWidth={9} paintOrder="stroke fill">FRIDAY</text>
          <text x={0} y={-214} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={54} fill="#1b1324">MANDATORY</text>
          <text x={0} y={-150} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={64} fill="#1b1324">BOXING MATCH</text>
          <line x1={-250} y1={-110} x2={250} y2={-110} stroke={INK} strokeWidth={7} />
          {/* silhouettes */}
          <g transform="translate(-130 110)">
            <circle cx={0} cy={-70} r={58} fill="#2f6f8a" stroke={INK} strokeWidth={8} />
            <path d="M-70 120 Q-90 0 -56 -26 Q0 -60 56 -26 Q90 0 70 120 Z" fill="#2f6f8a" stroke={INK} strokeWidth={8} />
            <path d="M-24 -110 L-40 -150 L-8 -128 L10 -166 L24 -122 Z" fill="#222b4d" stroke={INK} strokeWidth={7} />
            <text y={-10} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={52} fill="#ff4757" stroke={INK} strokeWidth={6} paintOrder="stroke fill">-1</text>
          </g>
          <text x={0} y={90} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={76} fill="#b8202e" stroke={INK} strokeWidth={8} paintOrder="stroke fill">VS</text>
          <g transform="translate(140 110)">
            <circle cx={0} cy={-110} r={72} fill="#b8202e" stroke={INK} strokeWidth={9} />
            <path d="M-100 130 Q-120 -10 -80 -50 Q0 -96 80 -50 Q120 -10 100 130 Z" fill="#b8202e" stroke={INK} strokeWidth={9} />
            <path d="M-62 -176 L-68 -232 L0 -240 L68 -232 L62 -176 Z" fill="#f2cf62" stroke={INK} strokeWidth={8} />
            <path d="M-24 -20 L-54 70 M24 -20 L54 70" stroke={INK} strokeWidth={10} strokeLinecap="round" />
            <text y={-152} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={64} fill="#ff4757" stroke={INK} strokeWidth={7} paintOrder="stroke fill">88</text>
          </g>
          <g transform="translate(0 350) rotate(-5)">
            <rect x={-230} y={-44} width={460} height={88} rx={10} fill="none" stroke="#b8202e" strokeWidth={9} />
            <text x={0} y={16} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={44} fill="#b8202e">COURTYARD · 3PM</text>
          </g>
          <g transform="translate(210 300) rotate(10)" opacity={0.85}>
            <circle r={92} fill="none" stroke="#b8202e" strokeWidth={9} />
            <circle r={74} fill="none" stroke="#b8202e" strokeWidth={4} />
            <text y={-8} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={32} fill="#b8202e">MANDATORY</text>
            <text y={26} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={28} fill="#b8202e">ATTEND</text>
          </g>
        </g>
        <Label x={540} y={260} text="FRIDAY'S MATCH" size={62} color="#ffe8a0" rotate={-2} />
      </g>
    );
  }

  if (v === "courtyard") {
    return (
      <g>
        <CourtyardBg frame={frame} />
        <CrowdRows y={1790} rows={2} perRow={7} frame={frame} numbers expression="ooh" opacity={0.95} seed={41} />
        <Marcus x={740} y={1800} s={1.55} pose="loom" expr="smug" numberSize={88} frame={frame} />
        <Boy x={330} y={1790} s={1.75} pose="ready" expr="deadpan" mouth={m} frame={frame} />
        <Label x={540} y={250} text="THE COURTYARD" size={70} color="#fff2d8" rotate={-2} />
      </g>
    );
  }

  if (v === "circle") {
    return (
      <g>
        <CourtyardBg frame={frame} />
        <rect x={0} y={0} width={1080} height={1920} fill="#1b1324" opacity={0.35} />
        <ellipse cx={540} cy={1200} rx={390} ry={190} fill="#c9b39c" stroke={INK} strokeWidth={12} opacity={0.85} />
        <ellipse cx={540} cy={1200} rx={340} ry={158} fill="none" stroke="#b8202e" strokeWidth={8} strokeDasharray="22 16" opacity={0.75} />
        {/* fighters from above */}
        <g transform="translate(440 1170) rotate(-18)">
          <ellipse cx={0} cy={20} rx={46} ry={30} fill="#0e0a18" opacity={0.3} />
          <circle r={50} fill="#2f8f9c" stroke={INK} strokeWidth={8} />
          <circle cx={0} cy={-22} r={30} fill="#222b4d" stroke={INK} strokeWidth={7} />
        </g>
        <g transform="translate(650 1180) rotate(14)">
          <ellipse cx={0} cy={26} rx={66} ry={38} fill="#0e0a18" opacity={0.3} />
          <circle r={68} fill="#b8202e" stroke={INK} strokeWidth={9} />
          <circle cx={0} cy={-30} r={40} fill="#f2cf62" stroke={INK} strokeWidth={8} />
        </g>
        <CrowdCircle cx={540} cy={1200} rx={430} ry={215} n={22} frame={frame} expression="ooh" seed={9} />
        <FloatingNumber x={440} y={960} text="-1" color="#ff4757" glow="#ff2e4d" size={76} frame={frame} seed={4} />
        <FloatingNumber x={660} y={900} text="88" color="#ff4757" glow="#ff2e4d" size={88} frame={frame} seed={88} />
        <Label x={540} y={280} text="THE WHOLE SCHOOL" size={62} color="#fff2d8" rotate={-2} />
        <Label x={540} y={360} text="FORMED A CIRCLE" size={54} color="#ffe8a0" />
      </g>
    );
  }

  if (v === "enter") {
    return (
      <g>
        <CourtyardBg frame={frame} redSunset />
        <CrowdRows y={1830} rows={2} perRow={7} frame={frame} numbers expression="ooh" opacity={0.85} seed={44} />
        <Marcus x={760} y={1780} s={1.75} pose="loom" expr="smug" numberSize={92} frame={frame} />
        <Boy x={300} y={1790} s={1.95} pose="stand" expr="deadpan" mouth={m} frame={frame} />
        <g transform="translate(540 760)">
          <ellipse rx={92} ry={62} fill="#ffd75e" stroke={INK} strokeWidth={10} />
          <text y={24} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={72} fill="#b8202e" stroke={INK} strokeWidth={7} paintOrder="stroke fill">VS</text>
        </g>
        <Label x={540} y={260} text="FRIDAY · 3PM" size={64} color="#fff2d8" rotate={-2} />
      </g>
    );
  }

  if (v === "knuckles") {
    const crack = clamp01(1 - Math.abs(p - 0.4) / 0.35);
    return (
      <g>
        <CourtyardBg frame={frame} />
        <rect x={0} y={0} width={1080} height={1920} fill="#2a0710" opacity={0.35} />
        <Marcus x={540} y={2640} s={3.0} pose="knuckles" expr="smug" number=" " numberOpacity={0} frame={frame} />
        <FloatingNumber x={540} y={230} text="88" color="#ff4757" glow="#ff2038" size={140} frame={frame} seed={88} rotate={-2} />
        <HitBurst x={540} y={1320} r={130 + crack * 130} color="#fff2b0" seed={6} opacity={0.35 + crack * 0.65} />
        <Sparkles frame={frame} x={540} y={1320} radius={230} n={14} color="#ffd75e" size={13} seed={5} />
        <Label x={540} y={470} text="CRACK! CRACK!" size={84} color="#ffd75e" rotate={-4} />
        <SpeedLines cx={540} cy={1320} r0={150} r1={800} n={24} seed={8} color="#ff8d9e" opacity={0.35} />
      </g>
    );
  }

  if (v === "laugh") {
    return (
      <g>
        <CourtyardBg frame={frame} />
        <rect x={0} y={0} width={1080} height={1920} fill="#2a0710" opacity={0.28} />
        <Marcus x={540} y={2680} s={2.85} pose="laugh" expr="laugh" mouth={0.9} number=" " numberOpacity={0} frame={frame} />
        <FloatingNumber x={540} y={240} text="88" color="#ff4757" glow="#ff2038" size={140} frame={frame} seed={88} rotate={-3} />
        {[
          [230, 630, -14, "HA"],
          [850, 580, 12, "HA"],
          [180, 900, -8, "HA"],
          [900, 860, 9, "HA"],
        ].map(([x, y, r, txt], i) => (
          <Label key={i} x={x as number} y={y as number} text={txt as string} size={72 + i * 8} color="#ffe27a" rotate={r as number} opacity={0.9 - i * 0.12} />
        ))}
        <Boy x={190} y={1980} s={1.35} pose="stand" expr="worried" mouth={0} frame={frame} />
        <Plate x={540} y={360} w={480} h={96} lines={["AND LAUGHED"]} color="#ffe8a0" bg="#1b1324" size={44} rotate={-2} />
      </g>
    );
  }

  if (v === "onePercent" || v === "percent") {
    const close = v === "percent";
    return (
      <g>
        <CourtyardBg frame={frame} />
        <CrowdRows y={1830} rows={2} perRow={7} frame={frame} numbers expression="ooh" opacity={close ? 0.4 : 0.8} seed={47} />
        <Marcus x={close ? 610 : 720} y={close ? 2520 : 1800} s={close ? 2.8 : 1.75} pose="point" expr="smug" number=" " numberOpacity={0} frame={frame} />
        {!close ? <FloatingNumber x={720} y={520} text="88" color="#ff4757" glow="#ff2038" size={88} frame={frame} seed={88} /> : null}
        <Boy x={close ? 130 : 280} y={close ? 1970 : 1810} s={close ? 1.5 : 1.8} pose="stand" expr="deadpan" mouth={close ? 0 : m} frame={frame} />
        {/* glowing 1% orb / gauge */}
        <g transform={`translate(${close ? 760 : 800} ${close ? 780 : 720})`}>
          <circle r={close ? 190 : 150} fill="#1b1324" opacity={0.65} stroke="#ffd75e" strokeWidth={10} />
          <circle r={close ? 160 : 124} fill="none" stroke="#3a2f3e" strokeWidth={20} />
          <path d={`M0 ${-(close ? 160 : 124)} A${close ? 160 : 124} ${close ? 160 : 124} 0 0 1 ${(close ? 160 : 124) * Math.sin(0.0628 * Math.PI)} ${-(close ? 160 : 124) * Math.cos(0.0628 * Math.PI)}`} fill="none" stroke="#ff4757" strokeWidth={20} strokeLinecap="round" />
          <FloatingNumber x={0} y={0} text="1%" color="#ffd75e" glow="#ffb02e" size={close ? 150 : 112} frame={frame} seed={1} />
          <Sparkles frame={frame} x={0} y={0} radius={close ? 250 : 190} n={12} color="#ffe27a" size={10} seed={3} />
        </g>
        {close ? (
          <g>
            <Label x={540} y={330} text="ONLY 1%" size={110} color="#ffd75e" rotate={-4} />
            <Plate x={540} y={440} w={430} h={70} lines={["HE SAID. SMILING."]} color="#ffe8a0" bg="#1b1324" size={30} rotate={2} />
          </g>
        ) : (
          <Plate x={520} y={280} w={520} h={100} lines={["DON'T WORRY"]} color="#ffe8a0" bg="#1b1324" size={52} rotate={-2} />
        )}
        <LightRays x={close ? 760 : 800} y={close ? 780 : 720} angle={90} spread={50} length={900} color="#ffe27a" opacity={0.22} n={4} />
      </g>
    );
  }

  if (v === "bell") {
    const ring = p;
    return (
      <g>
        <CourtyardBg frame={frame} />
        <CrowdRows y={1830} rows={1} perRow={6} frame={frame} numbers expression="ooh" opacity={0.6} seed={49} />
        <Bell x={540} y={920} s={1.05} ring={ring} frame={frame} />
        <Shockwave cx={540} cy={780} r={220 + ring * 560} width={16} color="#ffe27a" opacity={(1 - ring) * 0.9} />
        <Shockwave cx={540} cy={780} r={140 + ring * 360} width={9} color="#ffffff" opacity={(1 - ring) * 0.7} />
        <SpeedLines cx={540} cy={780} r0={260} r1={1100} n={34} seed={7} color="#ffe27a" opacity={(1 - ring) * 0.6} />
        <Boy x={240} y={1810} s={1.7} pose="stand" expr="deadpan" frame={frame} />
        <Marcus x={840} y={1810} s={1.55} pose="loom" expr="smug" numberSize={84} frame={frame} />
        <FloatingNumber x={240} y={770} text="-1" color="#ff4757" glow="#ff2e4d" size={74} frame={frame} seed={4} />
        <Label x={540} y={330} text="DING!" size={132} color="#ffe27a" rotate={-6} opacity={clamp01(1 - ring * 0.5)} />
      </g>
    );
  }

  if (v === "guard") {
    return (
      <g>
        <CourtyardBg frame={frame} />
        <CrowdRows y={1830} rows={2} perRow={7} frame={frame} numbers expression="ooh" opacity={0.8} seed={51} />
        <Marcus x={820} y={1810} s={1.7} pose="windup" expr="grit" numberSize={88} frame={frame} />
        <Boy x={390} y={1850} s={2.35} pose="stand" expr="deadpan" mouth={m} frame={frame} />
        <FloatingNumber x={390} y={560} text="-1" color="#ff4757" glow="#ff2e4d" size={108} frame={frame} seed={4} glitch />
        <Plate x={540} y={280} w={540} h={100} lines={["DIDN'T EVEN GUARD"]} color="#bfe6ff" bg="#1b1324" size={42} rotate={-2} />
        <g opacity={0.85}>
          <path d="M300 1020 Q250 1060 290 1100" fill="none" stroke="#bfe6ff" strokeWidth={7} strokeDasharray="12 10" strokeLinecap="round" />
        </g>
      </g>
    );
  }

  if (v === "stats") {
    return (
      <g>
        <CourtyardBg frame={frame} />
        <rect x={0} y={0} width={1080} height={1920} fill="#0f1626" opacity={0.45} />
        <CrowdRows y={1850} rows={1} perRow={6} frame={frame} numbers={false} expression="ooh" opacity={0.35} seed={53} />
        <Boy x={540} y={1980} s={2.2} pose="pockets" expr="deadpan" mouth={m} frame={frame} />
        <FloatingNumber x={540} y={640} text="-1" color="#ff5160" glow="#ff2038" size={280} frame={frame} seed={4} glitch rotate={-3} />
        {/* stat bars */}
        <g transform="translate(90 1000)">
          {[
            ["STRENGTH", "-1"],
            ["SPEED", "-1"],
            ["LUCK", "-1"],
          ].map(([k, val], i) => (
            <g key={i} transform={`translate(0 ${i * 86})`}>
              <rect x={0} y={0} width={430} height={56} rx={10} fill="#0b1626" stroke="#6ff2e2" strokeWidth={5} opacity={0.92} />
              <text x={18} y={38} fontFamily="'CaptionFont', sans-serif" fontWeight={800} fontSize={28} fill="#9ff5e8">{k}</text>
              <rect x={300} y={14} width={100} height={28} rx={6} fill="#3a1420" stroke="#ff4757" strokeWidth={4} />
              <text x={352} y={38} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={30} fill="#ff6172">{val}</text>
            </g>
          ))}
        </g>
        <Plate x={760} y={590} w={340} h={90} lines={["WOULDN'T DO ANYTHING"]} color="#bfe6ff" bg="#1b1324" size={24} rotate={3} />
      </g>
    );
  }

  if (v === "windup") {
    const shake = Math.sin(frame * 2.4) * 4;
    return (
      <g>
        <CourtyardBg frame={frame} />
        <CrowdRows y={1850} rows={2} perRow={7} frame={frame} numbers expression="ooh" opacity={0.8} seed={56} />
        <g transform={`translate(${shake} 0)`}>
          <Marcus x={720} y={1930} s={2.15} pose="windup" expr="grit" number=" " numberOpacity={0} frame={frame} />
          <FloatingNumber x={720} y={340} text="88" color="#ff4757" glow="#ff2038" size={130} frame={frame} seed={88} glitch rotate={-3} />
          <EnergyArcs frame={frame} x={360} y={820} r={150} color="#ffd75e" n={6} seed={5} />
          <path d="M660 760 Q420 640 220 820" fill="none" stroke="#ffd75e" strokeWidth={14} strokeDasharray="40 26" strokeDashoffset={frame * 12} strokeLinecap="round" opacity={0.8} />
          <SpeedLines cx={540} cy={900} r0={360} r1={1300} n={36} seed={12} color="#ff8d9e" opacity={0.35} />
        </g>
        <Boy x={190} y={1850} s={1.65} pose="stand" expr="deadpan" mouth={0} frame={frame} />
        <FloatingNumber x={190} y={800} text="-1" color="#ff4757" glow="#ff2e4d" size={72} frame={frame} seed={4} />
        <Label x={540} y={270} text="WINDING UP" size={76} color="#ffd75e" rotate={-4} />
        <Label x={540} y={1100} text="HUGE RIGHT HOOK" size={46} color="#fff2d8" rotate={-3} />
      </g>
    );
  }

  if (v === "hook") {
    return (
      <g>
        <CourtyardBg frame={frame} />
        <rect x={0} y={0} width={1080} height={1920} fill="#2a0710" opacity={0.18} />
        <CrowdRows y={1850} rows={2} perRow={7} frame={frame} numbers expression="ooh" opacity={0.85} seed={58} />
        <Marcus x={720} y={1910} s={2.1} pose="hook" expr="smug" mouth={0.7} number=" " numberOpacity={0} frame={frame} />
        <FloatingNumber x={760} y={340} text="88" color="#ff4757" glow="#ff2038" size={130} frame={frame} seed={88} rotate={-3} />
        {/* motion smear arcs from his fist */}
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${620 - i * 26} ${1120 - i * 30} Q${380 - i * 20} ${900 + i * 16} ${130 - i * 10} ${1040 + i * 26}`} fill="none" stroke="#fff2b0" strokeWidth={20 - i * 4} strokeLinecap="round" opacity={0.55 - i * 0.1} />
        ))}
        <SpeedLines cx={520} cy={1000} r0={280} r1={1200} n={30} seed={14} color="#fff2b0" opacity={0.35} />
        <Boy x={230} y={1850} s={1.65} pose="stand" expr="deadpan" mouth={0} frame={frame} />
        <FloatingNumber x={230} y={810} text="-1" color="#ff4757" glow="#ff2e4d" size={72} frame={frame} seed={4} />
        <Label x={480} y={300} text="SWOOSH!" size={96} color="#ffd75e" rotate={-6} />
        <SmallTag x={200} y={580} text="SMILING AT THE CROWD" bg="#ffe8a0" rotate={-4} size={26} />
      </g>
    );
  }

  if (v === "eyes") {
    return (
      <g>
        <CowardDark frame={frame} />
        <Boy x={540} y={2860} s={4.0} pose="stand" expr="determined" mouth={0} frame={frame} />
        <SpeedLines cx={540} cy={1050} r0={420} r1={1500} n={40} seed={9} color="#bfe6ff" opacity={0.3} />
        <ellipse cx={540} cy={1050} rx={640} ry={280} fill="none" stroke="#bfe6ff" strokeWidth={8} opacity={0.45} strokeDasharray="34 26" />
        <Label x={540} y={250} text="PURE INSTINCT" size={74} color="#bfe6ff" rotate={-2} />
        <Vignette opacity={0.65} color="#05030a" />
      </g>
    );
  }

  if (v === "swing") {
    return (
      <g>
        <CourtyardBg frame={frame} />
        <CrowdRows y={1850} rows={2} perRow={7} frame={frame} numbers expression="ooh" opacity={0.75} seed={60} />
        <Marcus x={830} y={1850} s={1.85} pose="laugh" expr="smug" numberSize={88} frame={frame} />
        <Boy x={390} y={1810} s={2.15} pose="swing" expr="determined" mouth={m} frame={frame} />
        <FloatingNumber x={390} y={560} text="-1" color="#ff4757" glow="#ff2e4d" size={90} frame={frame} seed={4} />
        {/* swing arc */}
        <path d="M330 1230 Q560 900 920 1050" fill="none" stroke="#bfe6ff" strokeWidth={26} strokeLinecap="round" opacity={0.5} />
        <path d="M420 1380 Q720 960 1010 1120" fill="none" stroke="#ffffff" strokeWidth={10} strokeLinecap="round" opacity={0.55} />
        <SpeedLines cx={760} cy={1150} r0={200} r1={900} n={26} seed={10} color="#bfe6ff" opacity={0.35} />
        <Label x={480} y={300} text="SWUNG!" size={92} color="#bfe6ff" rotate={-5} />
      </g>
    );
  }

  if (v === "miss") {
    const pass = clamp01(p * 1.3);
    return (
      <g>
        <CourtyardBg frame={frame} />
        <CrowdRows y={1850} rows={2} perRow={7} frame={frame} numbers expression="ooh" opacity={0.85} seed={61} />
        <Marcus x={800} y={1870} s={1.85} pose="laugh" expr="smug" numberSize={88} frame={frame} />
        <Boy x={350} y={1830} s={2.15} pose="swing" expr="wide" mouth={m} frame={frame} />
        <FloatingNumber x={350} y={560} text="-1" color="#ff4757" glow="#ff2e4d" size={90} frame={frame} seed={4} />
        <path d={`M290 1260 Q${520 + pass * 140} 830 ${880 + pass * 120} 1040`} fill="none" stroke="#ffffff" strokeWidth={20} strokeLinecap="round" opacity={0.4 * (1 - p)} />
        {/* air puff at the miss */}
        <g transform={`translate(${890 + pass * 80} ${1040 - pass * 30})`} opacity={0.8}>
          <circle r={46} fill="none" stroke="#bfe6ff" strokeWidth={10} opacity={0.6} />
          <circle r={88} fill="none" stroke="#bfe6ff" strokeWidth={6} opacity={0.35} />
        </g>
        {range(5).map((i) => (
          <path key={i} d={`M${920 + i * 18} ${1020 - i * 26} l${34 + i * 8} ${-22 - i * 4}`} stroke="#bfe6ff" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
        ))}
        <Label x={510} y={300} text="MISSED!" size={124} color="#bfe6ff" rotate={-6} opacity={clamp01(p * 3)} />
        <SmallTag x={540} y={470} text="COMPLETELY" bg="#ffe8a0" rotate={-3} size={32} />
      </g>
    );
  }

  if (v === "wait") {
    return (
      <g>
        <CourtyardBg frame={frame} />
        <rect x={0} y={0} width={1080} height={1920} fill="#0b0e1e" opacity={0.55} />
        <CrowdRows y={1900} rows={1} perRow={6} frame={frame} numbers={false} expression="ooh" opacity={0.25} seed={63} />
        <Marcus x={860} y={1870} s={1.8} pose="laugh" expr="smug" numberSize={84} frame={frame} />
        <Boy x={430} y={1920} s={2.7} pose="swing" expr="wide" mouth={0} frame={frame} />
        <FloatingNumber x={430} y={420} text="-1" color="#ff4757" glow="#ff2e4d" size={96} frame={frame} seed={4} />
        <FrozenFrame frame={frame} />
        <Plate x={540} y={280} w={420} h={100} lines={["WAIT..."]} color="#ffffff" bg="#0b0e1e" size={62} rotate={-2} />
        <Plate x={540} y={400} w={300} h={86} lines={["NO."]} color="#ffd75e" bg="#0b0e1e" size={56} rotate={2} />
      </g>
    );
  }

  if (v === "air" || v === "space" || v === "chest") {
    const close = v === "space";
    const chest = v === "chest";
    const crackP = v === "air" ? 0.12 + p * 0.15 : v === "space" ? 0.25 + p * 0.4 : 0.5 + p * 0.5;
    const bx = chest ? 270 : 330;
    const by = chest ? 1840 : 1920;
    return (
      <g>
        <CourtyardBg frame={frame} />
        <rect x={0} y={0} width={1080} height={1920} fill="#0b0e1e" opacity={0.5} />
        <g transform={`scale(${chest ? 1.06 : close ? 1.12 : 1}) translate(${chest ? -30 : close ? -50 : 0} ${chest ? 0 : close ? -60 : 0})`}>
          <Marcus x={chest ? 780 : 900} y={chest ? 2150 : 2250} s={chest ? 2.5 : 2.35} pose="loom" expr={v === "air" ? "smug" : "shocked"} number=" " numberOpacity={0} frame={frame} />
          <Boy x={bx} y={by} s={2.15} pose="swing" expr="determined" mouth={0} frame={frame} />
          {/* the fist contact point */}
          <g>
            <SpaceCrackWeb x={chest ? 770 : close ? 940 : 900} y={chest ? 1120 : close ? 1170 : 1160} r={chest ? 260 : 200} opacity={0.4 + crackP * 0.6} progress={crackP} seed={4} />
            <circle cx={chest ? 770 : close ? 940 : 900} cy={chest ? 1120 : close ? 1170 : 1160} r={30 + crackP * 70} fill="#0b0718" opacity={0.7} />
            <EnergyArcs frame={frame} x={chest ? 770 : close ? 940 : 900} y={chest ? 1120 : close ? 1170 : 1160} r={160} color="#bfe6ff" n={6} seed={6} />
          </g>
        </g>
        <SpeedLines cx={chest ? 770 : 900} cy={1160} r0={200} r1={1100} n={34} seed={16} color="#bfe6ff" opacity={0.3} />
        <Label x={540} y={300} text={v === "air" ? "DIDN'T MISS THE AIR" : v === "space" ? "THE SPACE ITSELF" : "SOMETHING SNAPPED?"} size={v === "air" ? 46 : 54} color="#bfe6ff" rotate={-2} />
      </g>
    );
  }

  if (v === "something") {
    return (
      <g>
        <CourtyardBg frame={frame} />
        <rect x={0} y={0} width={1080} height={1920} fill="#1b0f26" opacity={0.62} />
        <g opacity={0.9}>
          <Marcus x={760} y={2250} s={2.45} pose="loom" expr="smug" number=" " numberOpacity={0} frame={frame} />
        </g>
        <Boy x={140} y={2000} s={2.2} pose="swing" expr="determined" mouth={0} frame={frame} />
        <SpaceCrackWeb x={560} y={1080} r={230} opacity={0.95} progress={0.25 + p * 0.75} seed={7} />
        <EnergyArcs frame={frame} x={560} y={1080} r={230} color="#fff2a8" n={8} seed={8} />
        <Shockwave cx={560} cy={1080} r={80 + p * 300} width={11} color="#bfe6ff" opacity={0.6 * (1 - p * 0.6)} />
        <SpeedLines cx={560} cy={1080} r0={180} r1={900} n={30} seed={18} color="#fff2a8" opacity={0.35} />
        <Plate x={540} y={260} w={500} h={104} lines={["SOMETHING..."]} color="#bfe6ff" bg="#1b1324" size={54} rotate={-2} />
        <Sparkles frame={frame} x={560} y={1080} radius={240} n={18} color="#fff2a8" size={12} seed={5} />
      </g>
    );
  }

  if (v === "snapped") {
    const blast = clamp01(p * 1.5);
    return (
      <g>
        <rect x={0} y={0} width={1080} height={1920} fill="#fffdf2" />
        <SpeedLines cx={540} cy={960} r0={260} r1={1700} n={64} seed={21} color="#111111" opacity={0.85} width={12} />
        {/* jagged black lightning */}
        {range(10).map((i) => {
          const a = (i / 10) * Math.PI * 2 + 0.2;
          return <Lightning key={i} x0={540} y0={960} x1={540 + Math.cos(a) * 900} y1={960 + Math.sin(a) * 1100} seed={i + 3} color="#111111" width={14} opacity={0.9} />;
        })}
        <SpaceCrackWeb x={540} y={960} r={330 + blast * 260} opacity={1} seed={9} color="#111111" progress={1} />
        <Shockwave cx={540} cy={960} r={180 + blast * 700} width={26} color="#111111" opacity={0.9} />
        <Shockwave cx={540} cy={960} r={100 + blast * 430} width={16} color="#ffffff" opacity={0.9} />
        <g transform={`translate(540 960) rotate(-6) scale(${0.8 + blast * 0.35})`}>
          <polygon points="0,-330 80,-120 310,-170 150,10 290,220 50,150 0,360 -50,150 -290,220 -150,10 -310,-170 -80,-120" fill="#ffe14d" stroke="#111111" strokeWidth={14} strokeLinejoin="round" />
          <text y={44} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={150} fill="#111111">SNAP!</text>
        </g>
        {/* Marcus shocked + boy fist in the middle of the blast */}
        <g opacity={0.92}>
          <Marcus x={860} y={2060} s={2.0} pose="shocked" expr="shocked" mouth={1} number=" " numberOpacity={0} frame={frame} tint="#000000" tintOpacity={0.0} />
        </g>
        <Boy x={170} y={1860} s={1.9} pose="swing" expr="determined" mouth={0} frame={frame} />
        <Label x={540} y={220} text="SNAP!" size={96} color="#111111" stroke="#fffdf2" rotate={-3} />
      </g>
    );
  }

  if (v === "negative" || v === "meant") {
    const meant = v === "meant";
    return (
      <g>
        <CosmicBg frame={frame} pull={0.3} />
        <rect x={0} y={0} width={1080} height={1920} fill={meant ? "#2a0a3a" : "#3a0a16"} opacity={0.45} />
        <Boy x={540} y={2020} s={2.2} pose="stand" expr={meant ? "wide" : "deadpan"} mouth={m} frame={frame} />
        <FloatingNumber x={540} y={640} text="-1" color="#ff5160" glow="#ff2038" size={330} frame={frame} seed={5} glitch rotate={meant ? Math.sin(frame / 4) * 5 : -3} scale={0.9 + p * 0.16} />
        <Shockwave cx={540} cy={640} r={260 + p * 380} width={12} color="#ff8d9e" opacity={(1 - p) * 0.7} />
        <EnergyArcs frame={frame} x={540} y={640} r={330} color="#ffb3bd" n={7} seed={11} />
        <Sparkles frame={frame} x={540} y={640} radius={360} n={20} color="#ff7b8b" size={14} seed={6} />
        <GlitchBars frame={frame} color="#ff3b5c" opacity={0.35} n={8} />
        {!meant ? (
          <>
            <Plate x={540} y={270} w={560} h={110} lines={["DIDN'T MEAN WEAK"]} color="#ffb3bd" bg="#1b1324" size={46} rotate={-2} />
            <g transform="translate(790 1090) rotate(-8)">
              <text textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={56} fill="#ffb3bd" stroke={INK} strokeWidth={8} paintOrder="stroke fill">WEAK?</text>
              <line x1={-130} y1={0} x2={130} y2={-12} stroke="#ff4757" strokeWidth={14} strokeLinecap="round" />
            </g>
          </>
        ) : (
          <>
            <Plate x={540} y={270} w={420} h={100} lines={["IT MEANT..."]} color="#ffe27a" bg="#1b1324" size={52} rotate={-2} />
            <Label x={540} y={1180} text="INVERTED" size={110} color="#ffe27a" rotate={-3} opacity={clamp01(p * 2.2)} />
          </>
        )}
      </g>
    );
  }

  if (v === "inverted") {
    return (
      <g>
        <g transform="rotate(180 540 960)">
          <CosmicBg frame={frame} invert={1} pull={1} />
          <g transform="translate(0 0)">
            <Boy x={540} y={800} s={2.2} pose="stand" expr="smug" mouth={0} frame={frame} />
          </g>
          <FloatingNumber x={540} y={1280} text="-1" color="#1b1324" glow="#ffffff" size={260} frame={frame} seed={5} rotate={-3} />
        </g>
        <Plate x={540} y={930} w={640} h={160} lines={["INVERTED"]} color="#ffe27a" bg="#1b1324" size={96} rotate={-6} opacity={clamp01(p * 2.2)} />
        <Label x={540} y={1110} text="PUSH DOWN = PULL UP" size={42} color="#1b1324" stroke="#ffe27a" strokeWidth={7} rotate={-2} opacity={clamp01((p - 0.35) * 2)} />
        <EnergyArcs frame={frame} x={540} y={960} r={330} color="#ffe27a" n={8} seed={14} />
        <SpeedLines cx={540} cy={960} r0={380} r1={1500} n={40} seed={23} color="#ffffff" opacity={0.35} />
      </g>
    );
  }

  if (v === "every") {
    return (
      <g>
        <CosmicBg frame={frame} pull={0.6 + p * 0.4} />
        <rect x={0} y={0} width={1080} height={1920} fill="#2a1450" opacity={0.25} />
        <Boy x={310} y={2040} s={2.35} pose="punch" expr="determined" mouth={m} frame={frame} />
        <EnergyArcs frame={frame} x={790} y={1240} r={190} color="#ffe27a" n={8} seed={15} />
        <Shockwave cx={790} cy={1240} r={80 + p * 170} width={10} color="#ffe27a" opacity={0.5 * (1 - p * 0.5)} />
        <Sparkles frame={frame} x={790} y={1240} radius={210} n={16} color="#fff2b0" size={12} seed={8} />
        {/* arrows flip from down to up */}
        {range(5).map((i) => {
          const x = 250 + i * 170;
          const up = p > 0.55;
          const y0 = up ? 1350 : 450;
          const y1 = up ? 800 : 1200;
          return (
            <g key={i} opacity={0.85}>
              <line x1={x} y1={y0} x2={x} y2={y1} stroke={up ? "#ffe27a" : "#8fd3ff"} strokeWidth={14} strokeLinecap="round" strokeDasharray="34 22" strokeDashoffset={(frame * 9 * (i % 2 ? 1 : -1)) % 56} />
              <path d={up ? `M${x - 32} ${y1 + 42} L${x} ${y1 - 16} L${x + 32} ${y1 + 42}` : `M${x - 32} ${y1 - 42} L${x} ${y1 + 16} L${x + 32} ${y1 - 42}`} fill="none" stroke={up ? "#ffe27a" : "#8fd3ff"} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })}
        <Plate x={540} y={270} w={560} h={104} lines={["EVERY MUSCLE · EVERY OUNCE"]} color="#ffe27a" bg="#1b1324" size={34} rotate={-2} />
        <Label x={540} y={1140} text={p > 0.55 ? "PULLING" : "PUSHING DOWN"} size={62} color={p > 0.55 ? "#ffe27a" : "#8fd3ff"} rotate={-3} />
      </g>
    );
  }

  // pull / pulling
  const pulling = v === "pulling";
  return (
    <g>
      <CosmicBg frame={frame} pull={1} turbulence={p} />
      <rect x={0} y={0} width={1080} height={1920} fill="#2a1450" opacity={0.2} />
      {/* Marcus being pulled up / forward */}
      <g transform={`rotate(${pulling ? -10 : -4 + Math.sin(frame / 6) * 3} 800 1280)`}>
        <Marcus x={pulling ? 830 : 780} y={pulling ? 1640 : 1720} s={pulling ? 1.65 : 1.5} pose="float" expr="shocked" mouth={1} number=" " numberOpacity={0} frame={frame} />
        <FloatingNumber x={pulling ? 830 : 780} y={pulling ? 700 : 800} text="88" color="#ff4757" glow="#ff2038" size={96} frame={frame} seed={88} glitch />
        <EnergyArcs frame={frame} x={pulling ? 830 : 780} y={pulling ? 1220 : 1300} r={220} color="#ffe27a" n={7} seed={16} />
      </g>
      <Boy x={250} y={1950} s={2.15} pose={pulling ? "swing" : "punch"} expr="determined" mouth={pulling ? 0 : m} frame={frame} />
      {/* energy tether from fist to Marcus */}
      <path d={`M${250 + 236 * 2.15} ${1950 - 310 * 2.15} Q540 760 ${pulling ? 790 : 730} ${pulling ? 1160 : 1240}`} fill="none" stroke="#ffe27a" strokeWidth={18} strokeDasharray="42 26" strokeDashoffset={-frame * 14} strokeLinecap="round" opacity={0.85} />
      <path d={pulling ? "M760 1160 Q540 780 430 900" : "M760 1240 Q520 820 380 920"} fill="none" stroke="#bfe6ff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
      {/* vortex arcs */}
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx={540} cy={1100} rx={360 - i * 60} ry={150 - i * 24} fill="none" stroke="#ffe27a" strokeWidth={8} strokeDasharray="50 38" strokeDashoffset={frame * (i % 2 ? 12 : -12)} opacity={0.4} transform={`rotate(${-12 + i * 8} 540 1100)`} />
      ))}
      <SpeedLines cx={540} cy={1000} r0={380} r1={1400} n={38} seed={25} color="#bfe6ff" opacity={0.3} />
      <Plate x={540} y={270} w={pulling ? 520 : 760} h={106} lines={[pulling ? "PULLING!" : "STOPPED PUSHING DOWN..."]} color="#ffe27a" bg="#1b1324" size={pulling ? 64 : 40} rotate={-2} />
      <Sparkles frame={frame} x={760} y={1180} radius={300} n={18} color="#fff2b0" size={13} seed={9} />
    </g>
  );
};

// helper dark background for close-up eyes
const CowardDark: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <defs>
      <linearGradient id="eye-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1d2b4a" />
        <stop offset="0.5" stopColor="#3a5a84" />
        <stop offset="1" stopColor="#0b1020" />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#eye-bg)" />
    <SpeedLines cx={540} cy={1050} r0={420} r1={1600} n={44} seed={3} color="#bfe6ff" opacity={0.22} />
  </g>
);

const FrozenFrame: React.FC<{ frame: number }> = ({ frame }) => (
  <g pointerEvents="none">
    {range(8).map((i) => (
      <rect key={i} x={0} y={i * 240} width={1080} height={3} fill="#ffffff" opacity={0.12} />
    ))}
    <rect x={28} y={28} width={1024} height={1864} fill="none" stroke="#ffffff" strokeWidth={10} opacity={0.5} />
    <Label x={1000} y={110} text="FREEZE" size={30} color="#ffffff" opacity={0.7} strokeWidth={5} />
  </g>
);
