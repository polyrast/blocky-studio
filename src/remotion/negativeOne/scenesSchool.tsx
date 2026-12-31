// School-side scenes: intro/town, Leo, the negative-one reveal, refund, glitch, gym, Marcus, lockers.
import React from "react";
import { Boy, Coach, CrowdRows, Dodgeball, Leo, Marcus, PicnicTable, Student } from "./characters";
import { GymBg, LockerHallBg, SchoolYardBg } from "./backgrounds";
import { GlitchBars, INK, Shockwave, Sparkles, SpeedLines, Vignette, clamp01, easeOut, hash, range } from "./ui";
import { FloatingNumber, LightRays } from "./ui";
import { GroundCracks, HitBurst, Label, Plate, PunchBag, SmallTag, ThoughtBubble, VariantProps, WindStreaks, mouthAt } from "./sceneUtils";

// ------------------------------------------------------------------ intro / numbers / birthday / Leo
export const IntroScene: React.FC<VariantProps> = ({ v, frame, p, t }) => {
  const m = mouthAt(t);
  const mood = v === "birthday" ? "warm" : v === "twelve" || v === "fifty" ? "warm" : "warm";
  return (
    <g>
      <SchoolYardBg frame={frame} mood={mood} rays />
      {v === "world" ? (
        <g>
          {/* glowing numbers drifting above the school yard */}
          <FloatingNumber x={170} y={560} text="12" color="#ffd75e" glow="#ffb02e" size={74} frame={frame} seed={1} />
          <FloatingNumber x={350} y={430} text="50" color="#8fd3ff" glow="#42a8ff" size={92} frame={frame} seed={2} />
          <FloatingNumber x={760} y={520} text="34" color="#86f7b8" glow="#35d47c" size={82} frame={frame} seed={3} />
          <FloatingNumber x={930} y={700} text="23" color="#ffa46e" glow="#ff6c3b" size={64} frame={frame} seed={4} />
          <CrowdRows y={1790} rows={1} perRow={5} frame={frame} numbers expression="smile" colors={["#3b5a8c", "#8c3b48", "#3f7a5a", "#7a5a9c", "#a86a32"]} />
          <Boy x={250} y={1770} s={1.7} pose="lookUp" expr="awe" mouth={m} frame={frame} />
          <Sparkles frame={frame} x={540} y={460} radius={430} n={16} color="#fff2b0" size={11} />
          <Plate x={330} y={210} w={470} h={104} lines={["A STRENGTH NUMBER"]} color="#ffe8a0" size={40} rotate={-2} opacity={0.95} />
        </g>
      ) : null}
      {v === "floating" ? (
        <g>
          <Student x={220} y={1730} s={1.95} skin="#eab38a" hair="#3b2b2b" shirt="#3b5a8c" num="12" numColor="#ffd75e" expression="smile" frame={frame} />
          <Student x={540} y={1700} s={2.1} skin="#c98b5e" hair="#5c3b28" shirt="#8c3b48" num="50" numColor="#8fd3ff" expression="ooh" frame={frame} />
          <Student x={850} y={1735} s={1.95} skin="#f3c9a2" hair="#b07b3e" shirt="#3f7a5a" num="34" numColor="#86f7b8" expression="smile" frame={frame} flip />
          <Sparkles frame={frame} x={540} y={760} radius={480} n={22} color="#fff2b0" size={13} />
          <Label x={540} y={300} text="EVERYONE GETS ONE" size={60} color="#fff4cf" rotate={-2} />
          <Label x={540} y={370} text="ON THEIR TENTH BIRTHDAY" size={34} color="#ffe6a0" />
        </g>
      ) : null}
      {v === "glowing" ? (
        <g>
          <Student x={540} y={2060} s={3.1} skin="#eab38a" hair="#3b2b2b" shirt="#3b5a8c" num="12" numColor="#ffd75e" expression="ooh" frame={frame} />
          <FloatingNumber x={540} y={650} text="12" color="#ffe27a" glow="#ffae2e" size={260} frame={frame} seed={12} rotate={-3} />
          <Sparkles frame={frame} x={540} y={650} radius={360} n={26} color="#fff7c4" size={18} />
          <SpeedLines cx={540} cy={650} r0={280} r1={900} n={26} color="#fff2b0" opacity={0.3} seed={4} />
        </g>
      ) : null}
      {v === "birthday" ? (
        <g>
          {/* balloons */}
          {[
            [-370, 900, "#e4523c"],
            [350, 840, "#ffd05e"],
            [-280, 640, "#4a9f8a"],
            [400, 1120, "#7a5a9c"],
          ].map(([dx, yy, c], i) => (
            <g key={i} transform={`translate(${540 + (dx as number)} ${yy as number}) rotate(${Math.sin(frame / 20 + i) * 4})`}>
              <path d="M0 76 Q10 190 -10 280" fill="none" stroke={INK} strokeWidth={4} />
              <ellipse cx={0} cy={0} rx={58} ry={74} fill={c as string} stroke={INK} strokeWidth={8} />
              <ellipse cx={-18} cy={-24} rx={16} ry={22} fill="#ffffff" opacity={0.28} />
            </g>
          ))}
          <Boy x={540} y={1800} s={2.2} pose="lookUp" expr="awe" mouth={m} frame={frame} />
          {/* party hat */}
          <g transform="translate(540 650) rotate(-8)">
            <path d="M-60 40 L0 -120 L60 40 Z" fill="#ffd75e" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
            <path d="M-34 -16 H34 M-48 14 H48" stroke="#e4523c" strokeWidth={8} />
            <circle cx={0} cy={-126} r={16} fill="#e4523c" stroke={INK} strokeWidth={7} />
          </g>
          <FloatingNumber x={760} y={560} text="10" color="#fff0a8" glow="#ffb02e" size={130} frame={frame} seed={10} rotate={8} />
          <Sparkles frame={frame} x={760} y={560} radius={170} n={14} color="#fff6c0" size={12} />
          <Plate x={540} y={230} w={470} h={90} lines={["HAPPY 10TH BIRTHDAY"]} color="#ffe8a0" size={34} rotate={-2} />
        </g>
      ) : null}
      {v === "twelve" ? (
        <g>
          <CrowdRows y={1830} rows={1} perRow={6} frame={frame} numbers={false} expression="smile" seed={8} />
          <Student x={360} y={1800} s={2.35} skin="#eab38a" hair="#5c3b28" shirt="#5d7fb8" num="12" numColor="#ffd75e" expression="smile" frame={frame} />
          <Student x={760} y={1810} s={2.1} skin="#c98b5e" hair="#1f2740" shirt="#3f7a5a" num="12" numColor="#ffd75e" expression="smile" frame={frame} flip />
          <Sparkles frame={frame} x={360} y={880} radius={220} n={12} color="#fff2b0" size={11} />
          <Plate x={540} y={270} w={400} h={92} lines={["MOST KIDS: 12"]} color="#ffe8a0" size={42} rotate={-2} />
        </g>
      ) : null}
      {v === "fifty" ? (
        <g>
          <LightRays x={540} y={-100} angle={90} spread={70} length={1500} color="#ffe27a" opacity={0.28} n={7} />
          <Student x={210} y={1820} s={2.2} skin="#c98b5e" hair="#2e251f" shirt="#b8202e" num="50" numColor="#8fd3ff" expression="grin" frame={frame} />
          <Student x={540} y={1770} s={2.55} skin="#eab38a" hair="#d9c08a" shirt="#1f4f78" num="50" numColor="#8fd3ff" expression="ooh" frame={frame} />
          <Student x={860} y={1820} s={2.2} skin="#9c6a48" hair="#3b2b2b" shirt="#b8202e" num="50" numColor="#8fd3ff" expression="grin" frame={frame} flip />
          {/* varsity letter patches + flex lines */}
          {[210, 540, 860].map((x, i) => (
            <g key={i} transform={`translate(${x} ${i === 1 ? 1320 : 1360})`}>
              <circle r={38} fill="#f1e3cf" stroke={INK} strokeWidth={6} />
              <text y={14} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={44} fill="#b8202e">V</text>
            </g>
          ))}
          <Plate x={540} y={270} w={460} h={92} lines={["VARSITY KIDS: 50"]} color="#bfe6ff" size={40} rotate={2} />
        </g>
      ) : null}
    </g>
  );
};

export const LeoScene: React.FC<VariantProps> = ({ v, frame, p, t }) => {
  const m = mouthAt(t);
  const flipP = easeOut(clamp01(p * 1.15));
  const angle = v === "flip" ? -12 - flipP * 158 : v === "lift" ? -12 - p * 16 : 0;
  const ty = v === "flip" ? 40 - Math.sin(clamp01(p * 1.1) * Math.PI) * 250 - flipP * 100 : v === "lift" ? 20 - p * 70 : 0;
  return (
    <g>
      <SchoolYardBg frame={frame} mood="warm" rays />
      <CrowdRows y={1810} rows={1} perRow={6} frame={frame} numbers={false} expression="ooh" opacity={0.75} seed={11} />
      <Leo x={430} y={1790} s={2.05} pose={v === "leo" ? "stand" : v === "lift" ? "lift" : "flip"} expr={v === "flip" && p > 0.35 ? "strain" : "smile"} mouth={v === "flip" ? 0 : m} frame={frame} />
      <PicnicTable x={720} y={1450 + ty} s={1.35} rotate={angle} broken={v === "flip" && p > 0.8} />
      {v === "lift" ? (
        <g>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${620 + i * 34} ${1540 - i * 12} q28 -26 0 -52`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
          ))}
          <SmallTag x={790} y={1250} text="LIFTS EASY" color="#1b1324" bg="#ffd75e" rotate={6} size={30} />
        </g>
      ) : null}
      {v === "flip" ? (
        <g>
          <SpeedLines cx={690} cy={1250} r0={210} r1={900} n={30} color="#fff2b0" opacity={0.55 * Math.sin(clamp01(p * 1.6) * Math.PI)} seed={6} />
          {p > 0.72 ? <GroundCracks x={720} y={1680} r={260} seed={4} opacity={clamp01((p - 0.72) * 5)} /> : null}
          <HitBurst x={720} y={1660} r={250} color="#ffe27a" seed={7} opacity={clamp01((p - 0.78) * 6)} />
          <Label x={540} y={330} text="FLIP!" size={180} color="#ffd75e" rotate={-8} opacity={clamp01((p - 0.3) * 4)} />
        </g>
      ) : null}
      {v === "leo" ? (
        <g>
          <Plate x={300} y={260} w={390} h={160} lines={["LEO", "LV. 34"]} color="#86f7b8" size={52} rotate={-3} />
        </g>
      ) : null}
      <Sparkles frame={frame} x={430} y={600} radius={260} n={12} color="#fff2b0" size={10} />
    </g>
  );
};

// ------------------------------------------------------------------ negative one reveal / not zero
export const BoyRevealScene: React.FC<VariantProps> = ({ v, frame, p, t }) => {
  const m = mouthAt(t);
  if (v === "notZero") {
    return (
      <g>
        <defs>
          <linearGradient id="nz-bg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#6c7d99" />
            <stop offset="0.49" stopColor="#49566e" />
            <stop offset="0.51" stopColor="#7b1f2f" />
            <stop offset="1" stopColor="#3a0f1b" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1080} height={1920} fill="url(#nz-bg)" />
        <path d="M540 0 L552 1920" stroke={INK} strokeWidth={18} />
        <Student x={270} y={1700} s={2.1} skin="#eab38a" hair="#5c3b28" shirt="#6c7d99" num="0" numColor="#c8d4e6" expression="squint" frame={frame} />
        <Boy x={810} y={1710} s={2.15} pose="stand" expr="deadpan" mouth={0} frame={frame} />
        <FloatingNumber x={810} y={640} text="-1" color="#ff4757" glow="#ff2e4d" size={170} frame={frame} seed={3} rotate={-4} />
        <Label x={270} y={640} text="0" size={170} color="#d5e0f0" />
        <Label x={270} y={340} text="JUST WEAK" size={50} color="#d5e0f0" />
        <Label x={810} y={340} text="A REFUND" size={50} color="#ffb3bd" />
        <Label x={540} y={230} text="NOT ZERO" size={72} color="#fff4d8" rotate={-2} />
        <Vignette opacity={0.5} />
      </g>
    );
  }
  return (
    <g>
      <SchoolYardBg frame={frame} mood="pale" rays={v !== "negative"} />
      {v === "got" ? (
        <g>
          <CrowdRows y={1860} rows={1} perRow={6} frame={frame} numbers expression="neutral" opacity={0.35} seed={14} />
          <Boy x={540} y={1830} s={2.45} pose="stand" expr="worried" mouth={m} sweat frame={frame} />
          <g transform={`translate(540 ${690 + Math.sin(frame / 10) * 8})`} opacity={0.8}>
            <circle r={96} fill="none" stroke="#ffd75e" strokeWidth={10} strokeDasharray="28 20" strokeDashoffset={frame * 2} />
            <text y={38} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={120} fill="#ffd75e" stroke={INK} strokeWidth={10} paintOrder="stroke fill">
              ?
            </text>
          </g>
          <Label x={540} y={300} text="I GOT..." size={72} color="#fff2d8" rotate={-3} />
        </g>
      ) : (
        <g>
          <rect x={0} y={0} width={1080} height={1920} fill="#3a0c18" opacity={clamp01((p - 0.15) * 2) * 0.45} />
          <SpeedLines cx={540} cy={540} r0={360} r1={1500} n={44} seed={3} color="#ff8d9e" opacity={0.45} />
          <Boy x={540} y={1880} s={2.55} pose="stand" expr="wide" mouth={m} sweat frame={frame} />
          <FloatingNumber x={540} y={470 + Math.sin(frame / 8) * 4} text="-1" color="#ff5160" glow="#ff2038" size={270} frame={frame} seed={1} glitch rotate={-3} scale={0.82 + p * 0.25} />
          <Shockwave cx={540} cy={500} r={220 + p * 520} width={14} color="#ff9aa8" opacity={(1 - p) * 0.8} />
          <Shockwave cx={540} cy={500} r={150 + p * 360} width={8} color="#ffd75e" opacity={(1 - p) * 0.6} />
          <GlitchBars frame={frame} color="#ff3b5c" opacity={0.55} n={12} />
          <Sparkles frame={frame} x={540} y={500} radius={330} n={18} color="#ff6b7c" size={14} seed={2} />
          <Label x={540} y={190} text="NEGATIVE ONE" size={72} color="#ff6172" rotate={-3} />
          <GroundCracks x={540} y={1890} r={360} seed={2} opacity={0.55 * clamp01((p - 0.35) * 2)} />
          <Vignette opacity={0.5} color="#2a0710" />
        </g>
      )}
    </g>
  );
};

export const ZeroWeakScene: React.FC<VariantProps> = ({ v, frame, t }) => {
  return (
    <g>
      <SchoolYardBg frame={frame} mood="pale" rays={false} />
      <rect x={0} y={0} width={1080} height={1920} fill="#4a5468" opacity={0.28} />
      <Student x={540} y={1780} s={2.45} skin="#eab38a" hair="#5c3b28" shirt="#8c98ab" num="0" numColor="#c8d4e6" expression="squint" frame={frame} />
      {/* noodle arms */}
      {[-1, 1].map((side) => (
        <path key={side} d={`M${540 + side * 150} ${1430} q${side * 90} 60 ${side * 50} 150 q${-side * 40} 70 ${side * 40} 120`} fill="none" stroke="#eab38a" strokeWidth={46} strokeLinecap="round" />
      ))}
      {[-1, 1].map((side) => (
        <path key={side} d={`M${540 + side * 190} ${1680} q${side * 90} 60 ${side * 50} 150`} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" opacity={0} />
      ))}
      <Label x={540} y={300} text="ZERO MEANS" size={54} color="#dbe5f3" />
      <Label x={540} y={390} text="JUST WEAK" size={86} color="#c8d4e6" rotate={-2} />
      <g fill="#c8e6ff" stroke={INK} strokeWidth={5}>
        <path d="M760 1080 Q742 1120 762 1128 Q786 1120 760 1080 Z" />
      </g>
      <Vignette opacity={0.5} />
    </g>
  );
};

// ------------------------------------------------------------------ system audit / refund
export const RefundScene: React.FC<VariantProps> = ({ v, frame, p, t }) => {
  const m = t < 0 ? 0 : 0;
  return (
    <g>
      <defs>
        <linearGradient id="refund-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b2b3a" />
          <stop offset="0.5" stopColor="#0f4150" />
          <stop offset="1" stopColor="#07141f" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={1920} fill="url(#refund-bg)" />
      {/* system grid */}
      {range(12).map((i) => (
        <line key={i} x1={i * 100} y1={0} x2={i * 100} y2={1920} stroke="#3fe0d0" strokeWidth={2} opacity={0.09} />
      ))}
      {range(20).map((i) => (
        <line key={i} x1={0} y1={i * 100} x2={1080} y2={i * 100} stroke="#3fe0d0" strokeWidth={2} opacity={0.09} />
      ))}
      <g opacity={0.5}>
        {[0, 1, 2].map((i) => (
          <ellipse key={i} cx={540} cy={880} rx={430 - i * 80} ry={250 - i * 50} fill="none" stroke="#3fe0d0" strokeWidth={5} strokeDasharray="18 16" strokeDashoffset={frame * (i % 2 ? -3 : 3)} />
        ))}
      </g>
      <Plate x={540} y={230} w={460} h={100} lines={["SYSTEM AUDIT"]} color="#6ff2e2" bg="#062430" size={44} />
      {/* giant all-seeing system eye */}
      <g transform={`translate(540 540) scale(${v === "receipt" ? 0.8 : 1})`}>
        <path d="M-330 0 Q0 -230 330 0 Q0 230 -330 0 Z" fill="#0a3a48" stroke="#6ff2e2" strokeWidth={12} />
        <circle cx={0} cy={0} r={118} fill="#e9fff9" stroke="#6ff2e2" strokeWidth={10} />
        <circle cx={Math.sin(frame / 14) * 28} cy={0} r={62} fill="#1b8a86" stroke={INK} strokeWidth={7} />
        <circle cx={Math.sin(frame / 14) * 28} cy={0} r={28} fill="#04141c" />
        <circle cx={Math.sin(frame / 14) * 28 - 18} cy={-18} r={12} fill="#ffffff" />
        {range(8).map((i) => (
          <line key={i} x1={-330 + i * 94} y1={-8} x2={-330 + i * 94 - 26} y2={-90} stroke="#6ff2e2" strokeWidth={7} opacity={0.6} />
        ))}
      </g>
      {v === "system" ? (
        <g>
          {/* boy with skinny arms in a scanner beam */}
          <polygon points="540,820 900,1500 180,1500" fill="#6ff2e2" opacity={0.16 + 0.05 * Math.sin(frame / 6)} />
          <Boy x={540} y={1800} s={2.25} pose="shrug" expr="deadpan" mouth={mouthAt(t)} frame={frame} />
          <g fill="none" stroke="#6ff2e2" strokeWidth={6} strokeDasharray="10 8" strokeDashoffset={frame * 2}>
            <circle cx={540} cy={1320} r={140 + Math.sin(frame / 8) * 8} />
            <circle cx={540} cy={1320} r={198 + Math.sin(frame / 8) * 8} opacity={0.5} />
          </g>
          <Plate x={790} y={1050} w={310} h={120} lines={["SCAN: ARMS", "VALUE: -1"]} color="#6ff2e2" bg="#062430" size={30} rotate={4} />
          <SmallTag x={210} y={1090} text="OWED: 1 REFUND" color="#062430" bg="#ffd75e" rotate={-5} size={26} />
        </g>
      ) : (
        <g>
          {/* long receipt printing out */}
          <g transform={`translate(540 ${760 + Math.sin(frame / 10) * 4}) rotate(-2)`}>
            <path d="M-150 -230 L150 -230 L150 380 L130 360 L110 380 L90 360 L70 380 L50 360 L30 380 L10 360 L-10 380 L-30 360 L-50 380 L-70 360 L-90 380 L-110 360 L-130 380 L-150 360 Z" fill="#fff8e8" stroke={INK} strokeWidth={9} />
            <text x={0} y={-160} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={34} fill="#0f4150">SYSTEM RECEIPT</text>
            <line x1={-110} y1={-132} x2={110} y2={-132} stroke={INK} strokeWidth={4} strokeDasharray="10 8" />
            {range(5).map((i) => (
              <rect key={i} x={-108} y={-104 + i * 30} width={i === 4 ? 90 : 216} height={12} rx={5} fill="#0f4150" opacity={0.35} />
            ))}
            <text x={0} y={140} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={76} fill="#b8202e" stroke={INK} strokeWidth={7} paintOrder="stroke fill" transform={`scale(${0.8 + Math.min(1, p * 2) * 0.2})`}>
              REFUND
            </text>
            <text x={0} y={210} textAnchor="middle" fontFamily="'CaptionFont', sans-serif" fontWeight={800} fontSize={30} fill="#0f4150">OWED TO: ME</text>
            <text x={0} y={270} textAnchor="middle" fontFamily="'CaptionFont', sans-serif" fontWeight={900} fontSize={38} fill="#0f4150">-1 STRENGTH</text>
            <g fill="none" stroke={INK} strokeWidth={3}>
              {range(22).map((i) => (
                <line key={i} x1={-118 + i * 11} y1={300} x2={-118 + i * 11} y2={320 + (i % 3) * 8} />
              ))}
            </g>
          </g>
          {/* coins */}
          {range(6).map((i) => {
            const a = (i / 6) * Math.PI * 2 + frame / 30;
            const rr = 250 + ((frame * 5 + i * 40) % 130);
            return (
              <g key={i} transform={`translate(${540 + Math.cos(a) * rr} ${980 + Math.sin(a) * rr * 0.55}) rotate(${frame * 5 + i * 40})`}>
                <ellipse rx={34} ry={26} fill="#ffd75e" stroke={INK} strokeWidth={7} />
                <ellipse rx={18} ry={13} fill="none" stroke="#b8860b" strokeWidth={5} />
              </g>
            );
          })}
          <Boy x={200} y={1850} s={1.75} pose="shrug" expr="smug" mouth={0} frame={frame} />
          <Sparkles frame={frame} x={540} y={940} radius={340} n={14} color="#ffe27a" size={12} seed={5} />
        </g>
      )}
      <Vignette opacity={0.55} />
    </g>
  );
};

// ------------------------------------------------------------------ visual glitch / classmates
export const GlitchScene: React.FC<VariantProps> = ({ v, frame, p, t }) => {
  if (v === "class") {
    return (
      <g>
        <SchoolYardBg frame={frame} mood="cool" rays={false} />
        <CrowdRows y={1850} rows={1} perRow={6} frame={frame} numbers expression="squint" opacity={0.8} seed={17} />
        <Boy x={260} y={1800} s={1.95} pose="stand" expr="worried" mouth={0} frame={frame} />
        <FloatingNumber x={260} y={760} text="-1" color="#ff4757" glow="#ff2e4d" size={96} frame={frame} seed={9} glitch />
        <Student x={640} y={1830} s={2.0} skin="#eab38a" hair="#5c3b28" shirt="#5d7fb8" num="34" numColor="#ffd75e" expression="squint" frame={frame} />
        <Student x={870} y={1820} s={1.9} skin="#9c6a48" hair="#1f2740" shirt="#8c3b48" num="50" numColor="#8fd3ff" expression="squint" frame={frame} flip />
        <GlitchBars frame={frame} color="#4ee6ff" opacity={0.45} n={10} />
        <Plate x={540} y={250} w={560} h={110} lines={["JUST A VISUAL GLITCH?"]} color="#bfe6ff" size={36} rotate={-2} />
      </g>
    );
  }
  return (
    <g>
      <defs>
        <linearGradient id="vis-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b2238" />
          <stop offset="0.6" stopColor="#2e3a5c" />
          <stop offset="1" stopColor="#0b0e1a" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={1920} fill="url(#vis-bg)" />
      {range(18).map((i) => (
        <rect key={i} x={0} y={i * 54 + ((frame * 3) % 54)} width={1080} height={22} fill="#4ee6ff" opacity={0.06} />
      ))}
      <SpeedLines cx={540} cy={840} r0={340} r1={1400} n={36} seed={8} color="#4ee6ff" opacity={0.25} />
      <FloatingNumber x={540} y={840} text="-1" color="#ff5160" glow="#ff2038" size={340} frame={frame} seed={5} glitch rotate={-3} scale={1 + Math.sin(frame / 5) * 0.025} />
      <GlitchBars frame={frame} seed={11} color="#ff3b5c" opacity={0.55} n={14} />
      <GlitchBars frame={frame + 7} seed={13} color="#4ee6ff" opacity={0.4} n={8} />
      <Boy x={540} y={2060} s={2.3} pose="lookUp" expr="deadpan" mouth={0} frame={frame} />
      <Label x={540} y={270} text="VISUAL GLITCH?" size={70} color="#bfe6ff" rotate={-2} />
      <path d={`M${300} ${270} L${780} ${250}`} stroke="#ff4757" strokeWidth={12} opacity={clamp01((p - 0.55) * 4)} strokeLinecap="round" />
      <Vignette opacity={0.55} />
    </g>
  );
};

// ------------------------------------------------------------------ gym class
export const GymScene: React.FC<VariantProps> = ({ v, frame, f0, p, t }) => {
  const m = mouthAt(t);
  const lf = frame - f0;
  const strain = 0.35 + 0.45 * Math.abs(Math.sin(p * Math.PI * 3));
  if (v === "wide") {
    return (
      <g>
        <GymBg frame={frame} />
        <PunchBag x={830} topY={210} floorY={1420} />
        <Boy x={300} y={1790} s={1.95} pose="stand" expr="neutral" mouth={m} frame={frame} />
        <Coach x={130} y={1830} s={1.45} pose="stand" />
        <SmallTag x={830} y={1240} text="HANGING BAG · 25 KG" bg="#ffd75e" rotate={-3} size={26} />
        <Plate x={480} y={260} w={360} h={90} lines={["GYM CLASS"]} color="#ffe8a0" size={46} rotate={-2} />
      </g>
    );
  }
  if (v === "punch") {
    const hit = clamp01(1 - Math.abs(lf - 5) / 8);
    return (
      <g>
        <GymBg frame={frame} />
        <PunchBag x={830} topY={210} floorY={1420} swing={0} />
        <Boy x={470} y={1730} s={2.3} pose="punch" expr="determined" mouth={m} frame={frame} />
        <HitBurst x={925} y={985} r={130 + hit * 170} color="#fff2b0" seed={4} opacity={clamp01(hit * 1.4)} />
        <Shockwave cx={925} cy={985} r={80 + (5 - Math.abs(lf - 5)) * 40} width={14} color="#fff6d8" opacity={hit} />
        <SpeedLines cx={925} cy={985} r0={150} r1={800} n={26} seed={5} color="#fff2b0" opacity={hit * 0.7} />
        <Label x={540} y={300} text="PUNCH!" size={96} color="#ffd75e" rotate={-5} opacity={clamp01(1 - Math.abs(lf - 6) / 9)} />
      </g>
    );
  }
  if (v === "noSwing") {
    return (
      <g>
        <GymBg frame={frame} />
        <PunchBag x={830} topY={210} floorY={1420} swing={0} />
        <Boy x={430} y={1810} s={2.1} pose="stand" expr="deadpan" mouth={m} frame={frame} />
        <Plate x={830} y={720} w={250} h={130} lines={["SWING:", "0°"]} color="#bfe6ff" bg="#0b2b3a" size={40} rotate={4} />
        <path d="M830 580 Q830 360 830 300" fill="none" stroke="#bfe6ff" strokeWidth={8} strokeDasharray="14 12" />
        <Label x={540} y={290} text="DIDN'T SWING BACK" size={58} color="#fff2d8" rotate={-2} />
      </g>
    );
  }
  if (v === "heavier") {
    return (
      <g>
        <GymBg frame={frame} />
        <PunchBag x={830} topY={210} floorY={1420} drop={0.25 + p * 0.2} stretch={0.3 + p * 0.25} cracks={clamp01((p - 0.25) * 2)} />
        <Boy x={270} y={1810} s={1.9} pose="stand" expr="wide" mouth={m} frame={frame} />
        {[0, 1, 2].map((i) => (
          <g key={i} opacity={0.8}>
            <path d={`M${820 + i * 8} ${560 + i * 90 + p * 80} l-28 44 M${820 + i * 8} ${560 + i * 90 + p * 80} l28 44`} fill="none" stroke="#ff5160" strokeWidth={9} strokeLinecap="round" />
          </g>
        ))}
        <Label x={520} y={350} text="HEAVIER" size={120} color="#ff6172" rotate={-4} />
        <Shockwave cx={830} cy={1380} r={120 + p * 260} width={12} color="#ffd75e" opacity={(1 - p) * 0.7} />
      </g>
    );
  }
  if (v === "bolted") {
    return (
      <g>
        <GymBg frame={frame} />
        <PunchBag x={830} topY={210} floorY={1420} drop={0.62} stretch={0.22} bolts={clamp01(p * 3.2)} cracks={clamp01(p * 2)} />
        <Boy x={240} y={1810} s={1.85} pose="stand" expr="wide" mouth={m} frame={frame} />
        {[0, 1, 2, 3].map((i) => {
          const s = clamp01(p * 4 - i * 0.5);
          return (
            <g key={i} transform={`translate(${760 + (i % 2) * 140} ${1180 - Math.floor(i / 2) * 150}) rotate(${-12 + i * 8})`} opacity={s}>
              <ellipse rx={44} ry={18} fill="#fff2b0" opacity={0.5} />
              <text textAnchor="middle" y={10} fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={34} fill="#fff8d0" stroke={INK} strokeWidth={6} paintOrder="stroke fill">
                CLANK
              </text>
            </g>
          );
        })}
        <Plate x={520} y={300} w={760} h={110} lines={["BOLTED TO THE FLOOR"]} color="#ffb3bd" bg="#3a0f1b" size={52} rotate={-2} />
      </g>
    );
  }
  if (v === "coach" || v === "coachPull") {
    const pull = v === "coachPull";
    return (
      <g>
        <GymBg frame={frame} />
        <PunchBag x={830} topY={210} floorY={1420} drop={0.62} stretch={0.22} bolts={1} cracks={1} dim={0.35} />
        <Boy x={170} y={1810} s={1.5} pose="stand" expr="deadpan" mouth={pull ? 0 : m} frame={frame} />
        <Coach x={640} y={1800} s={1.75} pose="strain" strain={strain} mouth={0} />
        <Dodgeball x={657} y={1585} r={82} dent={0.4} angle={Math.sin(frame / 4) * 4} />
        <GroundCracks x={660} y={1676} r={190} seed={8} width={7} opacity={0.8} />
        {pull ? (
          <g>
            <HitBurst x={470} y={1160} r={80 + Math.sin(frame * 0.9) * 16} color="#ff6172" seed={9} />
            <Label x={410} y={1020} text="TWANG!" size={64} color="#ff6172" rotate={-10} />
          </g>
        ) : null}
        {[0, 1, 2].map((i) => (
          <g key={i} fill="#9fe3ff" stroke={INK} strokeWidth={5} opacity={0.9}>
            <path d={`M${760 + i * 26} ${1120 - i * 30} q-18 40 0 48 q24 -8 0 -48 Z`} />
          </g>
        ))}
        <Plate x={520} y={280} w={680} h={100} lines={[pull ? "PULLED A MUSCLE" : "FOAM DODGEBALL"]} color="#ffe8a0" bg="#1b1324" size={48} rotate={-2} />
        <SmallTag x={657} y={1730} text="STUCK" color="#1b1324" bg="#ffd75e" size={28} rotate={4} />
      </g>
    );
  }
  // dodgeball close-up
  return (
    <g>
      <GymBg frame={frame} />
      <rect x={0} y={0} width={1080} height={1920} fill="#1b1324" opacity={0.2} />
      <Coach x={150} y={1760} s={1.35} pose="defeat" />
      <Boy x={300} y={1830} s={1.9} pose="point" expr="deadpan" mouth={m} frame={frame} />
      <Dodgeball x={720} y={1420} r={150} dent={0.7} lines angle={-6} />
      <GroundCracks x={720} y={1570} r={280} seed={6} width={9} />
      {/* tiny tap handprint */}
      <g transform="translate(560 1330) rotate(-18)" fill="#ffd75e" stroke={INK} strokeWidth={5}>
        <ellipse cx={0} cy={0} rx={30} ry={40} />
        <circle cx={-26} cy={-30} r={12} />
        <circle cx={0} cy={-42} r={12} />
        <circle cx={26} cy={-30} r={12} />
      </g>
      <Plate x={540} y={300} w={560} h={100} lines={["BARELY TAPPED"]} color="#ffe8a0" bg="#1b1324" size={50} rotate={-2} />
      <HitBurst x={720} y={1420} r={250} color="#fff2b0" seed={3} opacity={0.45 + 0.25 * Math.sin(frame / 4)} />
    </g>
  );
};

// ------------------------------------------------------------------ Marcus intro
export const MarcusScene: React.FC<VariantProps> = ({ v, frame, p, t }) => {
  const m = mouthAt(t);
  if (v === "target") {
    return (
      <g>
        <SchoolYardBg frame={frame} mood="cool" rays />
        <rect x={0} y={0} width={1080} height={1920} fill="#1b1324" opacity={0.25} />
        <CrowdRows y={1830} rows={1} perRow={6} frame={frame} numbers expression="ooh" opacity={0.6} seed={21} />
        {/* looming shadow of Marcus on the wall */}
        <path d="M520 1180 Q500 760 620 600 Q700 500 800 560 Q930 620 920 900 L940 1180 Z" fill="#1b1324" opacity={0.55} />
        <FloatingNumber x={760} y={420} text="88" color="#ff4757" glow="#ff2e4d" size={140} frame={frame} seed={88} glitch />
        <Boy x={250} y={1800} s={1.95} pose="stand" expr="worried" mouth={m} frame={frame} />
        <Label x={540} y={300} text="A TARGET" size={100} color="#ffb3bd" rotate={-4} />
        <GlitchBars frame={frame} color="#ff3b5c" opacity={0.3} n={6} />
      </g>
    );
  }
  if (v === "loom") {
    return (
      <g>
        <SchoolYardBg frame={frame} mood="cool" rays={false} />
        <rect x={0} y={0} width={1080} height={1920} fill="#1b1324" opacity={0.22} />
        <CrowdRows y={1840} rows={1} perRow={6} frame={frame} numbers expression="ooh" opacity={0.75} seed={22} />
        <Marcus x={700} y={1820} s={1.72} pose="loom" expr="smug" numberSize={96} frame={frame} />
        <Boy x={220} y={1810} s={1.55} pose="stand" expr="worried" mouth={m} frame={frame} />
        <Label x={540} y={260} text="MARCUS" size={90} color="#ff5160" rotate={-3} />
        <GlitchBars frame={frame} color="#ff3b5c" opacity={0.2} n={5} />
      </g>
    );
  }
  if (v === "red88") {
    return (
      <g>
        <SchoolYardBg frame={frame} mood="cool" rays={false} />
        <rect x={0} y={0} width={1080} height={1920} fill="#2a0710" opacity={0.55} />
        <Marcus x={540} y={2660} s={2.8} pose="loom" expr="smug" number=" " numberOpacity={0} frame={frame} />
        <FloatingNumber x={540} y={360} text="88" color="#ff4757" glow="#ff2038" size={250} frame={frame} seed={88} glitch rotate={-2} scale={0.9 + p * 0.18} />
        <Shockwave cx={540} cy={360} r={200 + p * 340} width={12} color="#ff8d9e" opacity={(1 - p) * 0.65} />
        <Sparkles frame={frame} x={540} y={360} radius={330} n={20} color="#ff7b8b" size={16} seed={7} />
        <SpeedLines cx={540} cy={360} r0={260} r1={1200} n={34} seed={9} color="#ff3b52" opacity={0.3} />
        <SmallTag x={880} y={600} text="BRIGHT RED" color="#1b1324" bg="#ff5160" rotate={6} size={30} />
      </g>
    );
  }
  // forehead close-up
  return (
    <g>
      <SchoolYardBg frame={frame} mood="cool" rays={false} />
      <rect x={0} y={0} width={1080} height={1920} fill="#2a0710" opacity={0.5} />
      <Marcus x={540} y={3330} s={4.05} pose="loom" expr="smug" number=" " numberOpacity={0} frame={frame} />
      <FloatingNumber x={540} y={250 + Math.sin(frame / 9) * 6} text="88" color="#ff4757" glow="#ff2038" size={230} frame={frame} seed={88} glitch rotate={-2} />
      <GlitchBars frame={frame} color="#ff3b5c" opacity={0.3} n={6} />
      <Sparkles frame={frame} x={540} y={900} radius={380} n={12} color="#ff7b8b" size={10} seed={3} />
      <Label x={540} y={170} text="LV. 88" size={68} color="#ff6172" rotate={-3} />
    </g>
  );
};

// ------------------------------------------------------------------ locker hallway
export const LockersScene: React.FC<VariantProps> = ({ v, frame, p, t }) => {
  const m = mouthAt(t);
  if (v === "shove") {
    return (
      <g>
        <LockerHallBg frame={frame} />
        <CrowdRows y={1860} rows={1} perRow={5} frame={frame} numbers={false} expression="ooh" opacity={0.5} seed={31} />
        <Marcus x={310} y={1890} s={1.8} pose="hook" expr="smug" mouth={0} numberOpacity={0} frame={frame} />
        <FloatingNumber x={310} y={510} text="88" color="#ff4757" glow="#ff2e4d" size={84} frame={frame} seed={88} />
        <Boy x={620 + p * 50} y={1800} s={1.6} pose="stand" expr="worried" mouth={m} tilt={8 * p} frame={frame} />
        <SpeedLines cx={560} cy={1280} r0={180} r1={720} n={22} seed={4} color="#fff2b0" opacity={0.4} />
        <Label x={540} y={260} text="PUSHED" size={96} color="#ffd75e" rotate={-5} opacity={0.9} />
      </g>
    );
  }
  if (v === "slam") {
    const hit = clamp01(1 - Math.abs(p - 0.28) / 0.3);
    return (
      <g>
        <LockerHallBg frame={frame} flash={hit * 0.55} />
        <Marcus x={170} y={1880} s={1.9} pose="loom" expr="smug" number=" " numberOpacity={0} frame={frame} />
        <FloatingNumber x={170} y={470} text="88" color="#ff4757" glow="#ff2e4d" size={84} frame={frame} seed={88} />
        <Boy x={700} y={1860} s={1.75} pose="stand" expr="worried" mouth={0} tilt={-10} frame={frame} />
        <FloatingNumber x={700} y={640} text="-1" color="#ff4757" glow="#ff2e4d" size={92} frame={frame} seed={5} glitch />
        <HitBurst x={770} y={1120} r={150 + hit * 130} color="#fff2b0" seed={6} opacity={hit} />
        <Shockwave cx={770} cy={1120} r={90 + p * 280} width={12} color="#fff6d8" opacity={clamp01(1 - p) * 0.8} />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${780 + i * 20} ${900 - i * 70}) rotate(${-18 + i * 16})`}>
            <text fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={54} fill="#fff2b0" stroke={INK} strokeWidth={7} paintOrder="stroke fill">
              BAM!
            </text>
          </g>
        ))}
      </g>
    );
  }
  // flash red
  return (
    <g>
      <LockerHallBg frame={frame} flash={0.15 + 0.25 * Math.abs(Math.sin(frame / 3))} />
      <rect x={0} y={0} width={1080} height={1920} fill="#6b0f1e" opacity={0.35 + 0.2 * Math.abs(Math.sin(frame / 3))} />
      <Marcus x={860} y={1950} s={2.1} pose="point" expr="smug" number=" " numberOpacity={0} frame={frame} />
      <FloatingNumber x={540} y={760 + Math.sin(frame / 6) * 8} text="-1" color="#ff5160" glow="#ff2038" size={340} frame={frame} seed={2} glitch rotate={-3} />
      <GlitchBars frame={frame} seed={21} color="#ff3b5c" opacity={0.55} n={12} />
      <Sparkles frame={frame} x={540} y={760} radius={340} n={16} color="#ff7b8b" size={14} seed={4} />
      {/* flying calendar pages: two years */}
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 120 + i * 190 + Math.sin(frame / 8 + i) * 14;
        const y = 300 + (i % 2) * 90 + Math.cos(frame / 9 + i) * 10;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${-12 + i * 6})`}>
            <rect x={-52} y={-44} width={104} height={88} rx={6} fill="#fff3da" stroke={INK} strokeWidth={6} />
            <rect x={-52} y={-44} width={104} height={26} rx={6} fill="#b8202e" stroke={INK} strokeWidth={5} />
            <text y={14} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={26} fill={INK}>
              YR {i < 3 ? 1 : 2}
            </text>
          </g>
        );
      })}
      <Plate x={540} y={250} w={560} h={96} lines={["TWO YEARS OF THIS"]} color="#ffb3bd" bg="#3a0f1b" size={40} rotate={-2} />
      <Vignette opacity={0.5} color="#2a0710" />
    </g>
  );
};
