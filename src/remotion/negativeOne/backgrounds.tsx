// Rich 2D/2.5D illustrated backgrounds for the Negative One short.
// All art is deterministic SVG; frame is used only for atmosphere motion (light, dust, flags).
import React from "react";
import { Cloud, INK, LightRays, SkyGradient, Vignette, hash, range } from "./ui";

// ------------------------------------------------------------------ shared texture defs
const BrickDefs: React.FC<{ id: string; base?: string; line?: string }> = ({ id, base = "#b8603f", line = "#7c3524" }) => (
  <defs>
    <pattern id={id} width={92} height={46} patternUnits="userSpaceOnUse">
      <rect width={92} height={46} fill={base} />
      <path d="M0 0 H92 M0 23 H92 M0 0 V23 M46 0 V23 M23 23 V46 M69 23 V46" stroke={line} strokeWidth={3} opacity={0.55} />
      <rect x={4} y={4} width={38} height={15} fill="#ffffff" opacity={0.06} />
    </pattern>
  </defs>
);

// ------------------------------------------------------------------ town / school yard (intro)
export const SchoolYardBg: React.FC<{ frame: number; mood?: "warm" | "cool" | "pale"; rays?: boolean; flat?: boolean }> = ({ frame, mood = "warm", rays = true, flat = false }) => {
  const palettes = {
    warm: ["#ffcf8a", "#ff9e6b", "#7b4a78"],
    cool: ["#a9d6ff", "#6aa6e8", "#405a9e"],
    pale: ["#e9d7c8", "#c59b8d", "#6b4c63"],
  } as const;
  const sky = palettes[mood];
  const paletteShift = mood === "pale" ? 0.4 : 1;
  const t = frame / 30;
  return (
    <g>
      <SkyGradient id="yard-sky" colors={[sky[0], sky[1], sky[2]] as [string, string, string]} />
      <rect x={0} y={0} width={1080} height={1920} fill="url(#yard-sky)" />
      {/* sun */}
      <circle cx={820} cy={380} r={330} fill="#fff0b8" opacity={0.25 * paletteShift} />
      <circle cx={820} cy={380} r={200} fill="#fff5cf" opacity={0.4 * paletteShift} />
      <circle cx={820} cy={380} r={112} fill="#fffbe8" opacity={0.95} />
      {/* clouds */}
      <Cloud x={210 + Math.sin(t * 0.05) * 16} y={290} s={1.05} fill="#fff1dc" shade="#f2bc9c" />
      <Cloud x={640 + Math.cos(t * 0.04) * 18} y={210} s={0.72} fill="#fff6e8" shade="#f3c6a8" opacity={0.85} />
      <Cloud x={430} y={560} s={0.55} fill="#ffeeda" shade="#e8b191" opacity={0.6} />
      {/* far town silhouette */}
      <g opacity={0.55}>
        <path d="M0 1010 L0 840 L80 840 L80 760 L150 720 L220 760 L220 860 L300 860 L300 790 L370 780 L370 880 L450 880 L450 800 L520 800 L520 850 L610 850 L610 710 L690 660 L770 710 L770 830 L860 830 L860 770 L930 770 L930 820 L1080 820 L1080 1010 Z" fill="#4b2a4e" />
      </g>
      {/* town buildings with soul */}
      <g>
        {/* left bakery */}
        <g>
          <rect x={-40} y={790} width={300} height={310} fill="#f3ddb8" stroke={INK} strokeWidth={8} />
          <path d="M-58 796 L110 690 L278 796 Z" fill="#8d3a34" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <rect x={190} y={650} width={46} height={110} fill="#7a4738" stroke={INK} strokeWidth={7} />
          <path d="M196 646 Q196 618 226 612 Q244 628 238 646 Z" fill="#ffe3a8" opacity={0.55} />
          <rect x={22} y={1000} width={88} height={100} fill="#5d3324" stroke={INK} strokeWidth={7} />
          <path d="M22 1000 L66 940 L110 1000 Z" fill="#c46a3a" stroke={INK} strokeWidth={6} />
          <rect x={130} y={930} width={104} height={82} fill="#ffdf8c" stroke={INK} strokeWidth={7} />
          <path d="M182 930 V1012 M130 971 H234" stroke={INK} strokeWidth={5} />
          <g>
            <rect x={8} y={860} width={188} height={40} rx={8} fill="#fff0d0" stroke={INK} strokeWidth={7} />
            <text x={102} y={890} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={30} fill="#8d3a34">BAKERY</text>
            {range(3).map((i) => (
              <g key={i} transform={`translate(${40 + i * 54} 846)`}>
                <ellipse cx={0} cy={0} rx={24} ry={12} fill="#e5a24e" stroke={INK} strokeWidth={5} />
                <path d="M-12 -2 L12 -2 M-7 -8 L-3 4 M2 -8 L6 4" stroke="#8a4d1e" strokeWidth={3} />
              </g>
            ))}
            {[0, 1].map((i) => (
              <path key={i} d={`M${64 + i * 64} 836 q${Math.sin(t * 1.3 + i) * 9} -22 0 -42 q${-Math.sin(t * 1.3 + i) * 8} 22 0 42`} fill="#fff8ea" opacity={0.5} />
            ))}
          </g>
          {/* flour sacks */}
          <g stroke={INK} strokeWidth={6}>
            <path d="M-22 1060 Q-42 1110 -10 1118 L34 1118 Q58 1108 34 1062 Z" fill="#e8d8b8" />
            <text x={8} y={1098} textAnchor="middle" fontFamily="'CaptionFont', sans-serif" fontWeight={800} fontSize={18} fill="#8d3a34">FLOUR</text>
          </g>
        </g>
        {/* mid half-timbered houses */}
        <g>
          <rect x={250} y={830} width={230} height={270} fill="#f4e2c2" stroke={INK} strokeWidth={8} />
          <path d="M238 836 L365 720 L492 836 Z" fill="#7a4036" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <path d="M262 960 H470 M262 1040 H470 M310 840 V1090 M410 840 V1090 M310 960 L360 900 L410 960 M360 900 V1090" stroke="#6a3a2a" strokeWidth={8} fill="none" />
          <rect x={326} y={990} width={64} height={68} fill="#ffdf8c" stroke={INK} strokeWidth={6} />
          <rect x={292} y={880} width={44} height={48} fill="#ffdf8c" stroke={INK} strokeWidth={5} />
          <rect x={388} y={880} width={44} height={48} fill="#ffdf8c" stroke={INK} strokeWidth={5} />
        </g>
        <g>
          <rect x={470} y={870} width={190} height={240} fill="#e8c9a5" stroke={INK} strokeWidth={8} />
          <path d="M458 876 L565 792 L672 876 Z" fill="#5f3d63" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <rect x={526} y={960} width={72} height={76} fill="#ffdf8c" stroke={INK} strokeWidth={6} />
          <path d="M562 960 V1036 M526 998 H598" stroke={INK} strokeWidth={4} />
        </g>
        {/* clothesline between houses */}
        <path d="M250 870 Q360 940 470 880" fill="none" stroke={INK} strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => {
          const x = 282 + i * 47;
          const y = 895 + Math.sin((i / 3) * Math.PI) * 22;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(t * 1.5 + i) * 5})`}>
              <path d="M-14 0 L14 0 L18 36 L4 36 L0 22 L-4 36 L-18 36 Z" fill={["#f7f0e0", "#e46c5a", "#6fa8d8", "#f2c14e"][i]} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            </g>
          );
        })}
        {/* flags/bunting */}
        <path d="M490 820 Q620 880 770 830" fill="none" stroke={INK} strokeWidth={4} />
        {range(7).map((i) => {
          const x = 520 + i * 34;
          const y = 842 + Math.sin((i / 6) * Math.PI) * 30;
          return <path key={i} d={`M${x - 13} ${y} L${x + 13} ${y} L${x} ${y + 34}`} fill={["#e4523c", "#ffd05e", "#4a9f8a", "#f0ead8"][i % 4]} stroke={INK} strokeWidth={3} />;
        })}
        {/* right school building */}
        <g>
          <rect x={650} y={760} width={470} height={360} fill="#b8603f" stroke={INK} strokeWidth={9} />
          <rect x={650} y={760} width={470} height={360} fill="url(#yard-brick)" />
          <BrickDefs id="yard-brick" />
          <rect x={632} y={738} width={506} height={36} fill="#e9d2b2" stroke={INK} strokeWidth={8} />
          <path d="M742 738 V1120 M890 738 V1120 M1030 738 V1120" stroke="#d9c0a0" strokeWidth={12} opacity={0.5} />
          {/* clock */}
          <circle cx={890} cy={846} r={44} fill="#fff3da" stroke={INK} strokeWidth={8} />
          <circle cx={890} cy={846} r={34} fill="none" stroke={INK} strokeWidth={3} />
          <path d="M890 846 L890 820 M890 846 L912 856" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          {/* windows */}
          {[690, 800, 940, 1020].map((x, i) => (
            <g key={i}>
              <rect x={x} y={930} width={54} height={78} rx={6} fill="#ffe29a" stroke={INK} strokeWidth={6} />
              <path d={`M${x + 27} 930 V1008 M${x} 968 H${x + 54}`} stroke={INK} strokeWidth={4} />
            </g>
          ))}
          {/* double door */}
          <rect x={820} y={1030} width={140} height={90} rx={6} fill="#6b3a2a" stroke={INK} strokeWidth={8} />
          <path d="M890 1030 V1120" stroke={INK} strokeWidth={6} />
          <path d="M820 1030 Q890 990 960 1030" fill="none" stroke={INK} strokeWidth={8} />
          {/* school banner */}
          <path d="M660 1050 L660 1120 L700 1104 L740 1120 L740 1050 Z" fill="#e44d3c" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <text x={700} y={1092} textAnchor="middle" transform="rotate(90 700 1092)" fontFamily="'CaptionFont', sans-serif" fontWeight={900} fontSize={20} fill="#fff3da">SCHOOL</text>
        </g>
        {/* trees */}
        {[
          [140, 1110, 1.15],
          [590, 1110, 1.0],
          [990, 1105, 1.05],
        ].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M-16 0 L-10 -150 L10 -150 L16 0 Z" fill="#5c3a26" stroke={INK} strokeWidth={7} />
            <circle cx={-42} cy={-190} r={62} fill="#3f7d4e" stroke={INK} strokeWidth={8} />
            <circle cx={34} cy={-210} r={70} fill="#4e9760" stroke={INK} strokeWidth={8} />
            <circle cx={0} cy={-260} r={60} fill="#65b06f" stroke={INK} strokeWidth={8} />
            <path d="M-38 -248 Q-14 -282 16 -266 M-44 -206 Q-18 -232 10 -220" fill="none" stroke="#a6e0a0" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
          </g>
        ))}
      </g>
      {/* cobblestone ground */}
      <g>
        <defs>
          <pattern id="yard-cobble" width={150} height={84} patternUnits="userSpaceOnUse" patternTransform="skewX(-10)">
            <rect width={150} height={84} fill="#8c7668" />
            <rect x={6} y={6} width={64} height={32} rx={12} fill="#a38a78" stroke="#5e4c44" strokeWidth={3} />
            <rect x={80} y={6} width={62} height={32} rx={12} fill="#9b8271" stroke="#5e4c44" strokeWidth={3} />
            <rect x={-30} y={46} width={64} height={32} rx={12} fill="#96806f" stroke="#5e4c44" strokeWidth={3} />
            <rect x={44} y={46} width={64} height={32} rx={12} fill="#a88f7c" stroke="#5e4c44" strokeWidth={3} />
            <rect x={118} y={46} width={64} height={32} rx={12} fill="#947b6a" stroke="#5e4c44" strokeWidth={3} />
            <path d="M26 20 l10 6 l-5 9 M110 20 l-9 5 M70 62 l8 4 l-4 8" stroke="#5e4c44" strokeWidth={2} fill="none" opacity={0.7} />
          </pattern>
          <linearGradient id="yard-ground-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5b3b45" stopOpacity="0.55" />
            <stop offset="0.35" stopColor="#5b3b45" stopOpacity="0" />
            <stop offset="1" stopColor="#2a1c30" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <rect x={0} y={1086} width={1080} height={834} fill="url(#yard-cobble)" />
        <rect x={0} y={1086} width={1080} height={834} fill="url(#yard-ground-fade)" />
        <path d="M0 1092 Q540 1064 1080 1092 L1080 1140 Q540 1110 0 1140 Z" fill="#6f5b50" opacity={0.75} />
      </g>
      {/* sunbeams */}
      {rays ? <LightRays x={830} y={330} angle={128} spread={48} length={1500} color="#fff0b8" opacity={mood === "pale" ? 0.14 : 0.24} n={6} /> : null}
      {/* flower pots + bench details */}
      <g stroke={INK} strokeWidth={6}>
        <path d="M60 1660 L104 1660 L96 1712 L68 1712 Z" fill="#b8583e" />
        <circle cx={82} cy={1640} r={26} fill="#e86d84" />
        <circle cx={62} cy={1652} r={16} fill="#f2a04c" />
        <circle cx={104} cy={1650} r={14} fill="#8ed17a" />
        <rect x={880} y={1590} width={180} height={22} rx={8} fill="#b97a42" />
        <rect x={898} y={1612} width={16} height={60} fill="#7c4c2c" />
        <rect x={1026} y={1612} width={16} height={60} fill="#7c4c2c" />
      </g>
      {/* fallen leaves */}
      {range(7).map((i) => (
        <ellipse key={i} cx={hash(i, 3) * 1080} cy={1180 + hash(i + 8, 3) * 500} rx={9} ry={4} fill={["#e58a4c", "#c9513c", "#f2c14e"][i % 3]} transform={`rotate(${hash(i, 9) * 180} ${hash(i, 3) * 1080} ${1180 + hash(i + 8, 3) * 500})`} opacity={0.8} />
      ))}
      {flat ? null : <Vignette opacity={0.42} />}
    </g>
  );
};

// ------------------------------------------------------------------ gym interior
export const GymBg: React.FC<{ frame: number; dim?: number; sunbeams?: boolean }> = ({ frame, dim = 0, sunbeams = true }) => {
  const t = frame / 30;
  return (
    <g>
      <SkyGradient id="gym-wall" colors={["#f3e1bd", "#d7c09a", "#8a745f"] as [string, string, string]} />
      <rect x={0} y={0} width={1080} height={1920} fill="url(#gym-wall)" />
      {/* back wall panels */}
      <rect x={0} y={0} width={1080} height={1250} fill="#c9ae86" opacity={0.5} />
      <path d="M0 520 H1080 M0 820 H1080 M0 1100 H1080" stroke="#a98d65" strokeWidth={6} opacity={0.6} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={60 + i * 210} y={130} width={120} height={330} rx={10} fill="#3e5b7a" stroke={INK} strokeWidth={10} />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={60 + i * 210} y={130} width={120} height={330} rx={10} fill="#8fc3e8" opacity={0.7} />
          <path d={`M${120 + i * 210} 130 V460 M${60 + i * 210} 295 H${180 + i * 210}`} stroke={INK} strokeWidth={8} />
          <path d={`M${70 + i * 210} 150 L${170 + i * 210} 290`} stroke="#fff8e0" strokeWidth={12} opacity={0.35} />
        </g>
      ))}
      {sunbeams ? (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <polygon key={i} points={`${60 + i * 210},460 ${180 + i * 210},460 ${420 + i * 190},1500 ${140 + i * 190},1500`} fill="#fff2c4" opacity={0.14 + 0.03 * Math.sin(t + i)} />
          ))}
          <LightRays x={320} y={100} angle={74} spread={40} length={1500} color="#fff4cf" opacity={0.22} n={5} />
        </g>
      ) : null}
      {/* wall bars / climbing ropes */}
      <g stroke={INK} strokeWidth={8}>
        <rect x={940} y={560} width={110} height={560} fill="none" />
        {range(7).map((i) => (
          <line key={i} x1={940} y1={640 + i * 68} x2={1050} y2={640 + i * 68} strokeWidth={6} />
        ))}
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${60 + i * 34} 0 Q${56 + i * 34 + Math.sin(t * 0.8 + i) * 6} 300 ${64 + i * 34} 610`} fill="none" strokeWidth={5} stroke="#8a6a44" />
        ))}
      </g>
      {/* basketball hoop */}
      <g transform="translate(870 470)">
        <rect x={-78} y={-20} width={156} height={110} rx={8} fill="#f3efe2" stroke={INK} strokeWidth={9} />
        <rect x={-26} y={28} width={52} height={40} fill="none" stroke="#d9433a" strokeWidth={7} />
        <path d="M-40 90 Q0 140 40 90" fill="none" stroke="#d9433a" strokeWidth={9} />
        <path d="M-40 90 L-26 150 M0 92 L0 158 M40 90 L26 150 M-26 150 Q0 164 26 150" fill="none" stroke="#f3efe2" strokeWidth={5} />
        <path d="M78 20 Q180 30 260 0" fill="none" stroke={INK} strokeWidth={10} />
      </g>
      {/* coach chalkboard / banner */}
      <g transform="translate(60 620)">
        <rect x={0} y={0} width={330} height={170} rx={8} fill="#435a4a" stroke={INK} strokeWidth={10} />
        <text x={165} y={62} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={40} fill="#f7ecd0">GYM</text>
        <text x={165} y={108} textAnchor="middle" fontFamily="'CaptionFont', sans-serif" fontWeight={700} fontSize={24} fill="#f7ecd0" opacity={0.85}>RULE #1: NO QUITTING</text>
        <text x={165} y={140} textAnchor="middle" fontFamily="'CaptionFont', sans-serif" fontWeight={700} fontSize={22} fill="#f2c14e" opacity={0.9}>RULE #2: SEE RULE #1</text>
      </g>
      {/* floor */}
      <defs>
        <linearGradient id="gym-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c98e52" />
          <stop offset="0.5" stopColor="#b57641" />
          <stop offset="1" stopColor="#7b4a2c" />
        </linearGradient>
        <pattern id="gym-planks" width={150} height={58} patternUnits="userSpaceOnUse" patternTransform="skewX(-24)">
          <rect width={150} height={58} fill="none" />
          <path d="M0 0 H150 M0 29 H150 M0 58 H150 M40 0 V29 M110 29 V58" stroke="#8b5a34" strokeWidth={3} opacity={0.55} />
        </pattern>
      </defs>
      <rect x={0} y={1180} width={1080} height={740} fill="url(#gym-floor)" />
      <rect x={0} y={1180} width={1080} height={740} fill="url(#gym-planks)" />
      {/* court lines */}
      <g fill="none" stroke="#fff4dc" strokeWidth={12} opacity={0.85}>
        <path d="M-60 1500 Q540 1390 1140 1500" />
        <ellipse cx={540} cy={1700} rx={330} ry={110} />
        <path d="M0 1820 Q540 1680 1080 1820" opacity={0.5} />
      </g>
      <rect x={0} y={1180} width={1080} height={90} fill="#3a2a24" opacity={0.35} />
      {/* wall mats + bench */}
      <g stroke={INK} strokeWidth={8}>
        <rect x={-40} y={1240} width={300} height={130} rx={12} fill="#3d6f8e" />
        <path d="M20 1240 V1370 M100 1240 V1370 M180 1240 V1370" strokeWidth={5} />
        <rect x={780} y={1270} width={270} height={34} rx={10} fill="#b97a42" />
        <rect x={806} y={1304} width={18} height={72} fill="#7c4c2c" />
        <rect x={1006} y={1304} width={18} height={72} fill="#7c4c2c" />
      </g>
      {/* hanging chain point for the bag (bag drawn separately) */}
      <rect x={790} y={0} width={18} height={190} fill="#4a4a58" stroke={INK} strokeWidth={6} />
      <circle cx={799} cy={196} r={20} fill="#6a6a78" stroke={INK} strokeWidth={7} />
      {dim > 0 ? <rect x={0} y={0} width={1080} height={1920} fill="#1b1324" opacity={dim} /> : null}
      <Vignette opacity={0.5} />
    </g>
  );
};

// ------------------------------------------------------------------ locker hallway
export const LockerHallBg: React.FC<{ frame: number; flash?: number }> = ({ frame, flash = 0 }) => {
  const t = frame / 30;
  return (
    <g>
      <SkyGradient id="hall-bg" colors={["#6e8f8a", "#47636b", "#26333f"] as [string, string, string]} />
      <rect x={0} y={0} width={1080} height={1920} fill="url(#hall-bg)" />
      {/* ceiling + lights */}
      <path d="M0 0 L1080 0 L760 300 L320 300 Z" fill="#e8dcc2" stroke={INK} strokeWidth={10} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={430 + i * 15} y={36 + i * 70} width={180 - i * 30} height={26} rx={8} fill="#fff4c4" stroke={INK} strokeWidth={6} opacity={0.95} />
      ))}
      {/* floor perspective */}
      <path d="M320 1500 L760 1500 L1080 1920 L0 1920 Z" fill="#d6c8ae" />
      <path d="M320 1500 L760 1500 L1080 1920 L0 1920 Z" fill="url(#hall-tiles)" />
      <defs>
        <pattern id="hall-tiles" width={110} height={76} patternUnits="userSpaceOnUse" patternTransform="skewX(-18)">
          <path d="M0 0 H110 M0 0 V76 M0 76 H110" stroke="#a99a83" strokeWidth={4} fill="none" opacity={0.65} />
          <rect x={8} y={8} width={44} height={26} fill="#ffffff" opacity={0.12} />
        </pattern>
      </defs>
      {/* back wall door + window */}
      <rect x={380} y={820} width={320} height={680} fill="#3a4a58" stroke={INK} strokeWidth={10} />
      <rect x={440} y={900} width={200} height={230} rx={10} fill="#8fc3e8" stroke={INK} strokeWidth={10} />
      <path d="M540 900 V1130 M440 1015 H640" stroke={INK} strokeWidth={8} />
      <path d="M470 920 L600 1080" stroke="#fff8e0" strokeWidth={10} opacity={0.35} />
      <rect x={480} y={1220} width={120} height={260} fill="#c98e52" stroke={INK} strokeWidth={8} />
      <circle cx={578} cy={1360} r={10} fill="#f2c14e" stroke={INK} strokeWidth={4} />
      {/* lockers left wall */}
      <g>
        <path d="M40 320 L330 390 L330 1500 L40 1830 Z" fill="#2f6f7a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        {[0, 1, 2, 3, 4, 5].map((r) => (
          <g key={r}>
            {[0, 1, 2].map((c) => {
              const x0 = 40 + c * 96 + r * 4, x1 = x0 + 96;
              const yTop = 320 + (x0 - 40) * 0.24 + 0;
              const top = 350 + c * 46;
              const bot = 1420 + c * 46;
              const persp = 0.7 + c * 0.15;
              return (
                <g key={c} opacity={0.95}>
                  <path d={`M${50 + (c * 280) / 3} ${350 + c * 44} L${40 + ((c + 1) * 280) / 3} ${360 + (c + 1) * 44} L${40 + ((c + 1) * 280) / 3} ${1700 - c * 46} L${50 + (c * 280) / 3} ${1660 - c * 46} Z`} fill={c % 2 ? "#2d6c78" : "#327985"} stroke={INK} strokeWidth={7} />
                  <g transform={`translate(${54 + c * 90} ${360 + c * 44})`}>
                    <g opacity={0.9 * persp}>
                      {[0, 1, 2, 3, 4].map((v) => (
                        <line key={v} x1={8} y1={70 + v * 13} x2={56} y2={74 + v * 13} stroke={INK} strokeWidth={5} />
                      ))}
                    </g>
                  </g>
                </g>
              );
            })}
          </g>
        ))}
      </g>
      {/* lockers right wall */}
      <g>
        <path d="M1040 320 L750 390 L750 1500 L1040 1830 Z" fill="#8a3b37" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        {range(3).map((c) => (
          <path key={c} d={`M${1030 - (c * 280) / 3} ${350 + c * 44} L${1040 - ((c + 1) * 280) / 3} ${360 + (c + 1) * 44} L${1040 - ((c + 1) * 280) / 3} ${1700 - c * 46} L${1030 - (c * 280) / 3} ${1660 - c * 46} Z`} fill={c % 2 ? "#813431" : "#9a443d"} stroke={INK} strokeWidth={7} />
        ))}
        {range(3).map((c) => (
          <g key={c} transform={`translate(${950 - c * 90} ${370 + c * 44})`} opacity={0.7 - c * 0.15}>
            {[0, 1, 2, 3, 4].map((v) => (
              <line key={v} x1={0} y1={70 + v * 13} x2={48} y2={74 + v * 13} stroke={INK} strokeWidth={5} />
            ))}
          </g>
        ))}
      </g>
      {/* posters */}
      <g transform="translate(430 700) rotate(-4)">
        <rect x={-90} y={-70} width={180} height={140} fill="#f2e1bc" stroke={INK} strokeWidth={8} />
        <text x={0} y={-24} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={28} fill="#b8202e">FRIDAY</text>
        <text x={0} y={10} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={26} fill="#1b1324">BOXING</text>
        <text x={0} y={42} textAnchor="middle" fontFamily="'CaptionFont', sans-serif" fontWeight={700} fontSize={18} fill="#1b1324">COURTYARD · ALL WELCOME</text>
      </g>
      {/* light cone + dust */}
      <polygon points="470,70 610,70 860,1500 220,1500" fill="#fff3c4" opacity={0.1 + 0.02 * Math.sin(t * 1.2)} />
      {flash > 0 ? <rect x={0} y={0} width={1080} height={1920} fill="#ffe8dd" opacity={flash * 0.65} /> : null}
      <Vignette opacity={0.55} />
    </g>
  );
};

// ------------------------------------------------------------------ courtyard arena (boxing match)
export const CourtyardBg: React.FC<{ frame: number; silent?: boolean; showSkylight?: boolean; redSunset?: boolean }> = ({ frame, silent = false, showSkylight = true, redSunset = false }) => {
  const t = frame / 30;
  return (
    <g>
      <SkyGradient id="court-sky" colors={redSunset ? (["#ffb07a", "#e2635d", "#4b2c61"] as [string, string, string]) : (["#ffe0a6", "#ffb07a", "#7a4a7d"] as [string, string, string])} />
      <rect x={0} y={0} width={1080} height={1920} fill="url(#court-sky)" />
      <circle cx={180} cy={300} r={150} fill="#fff3c7" opacity={0.8} />
      <circle cx={180} cy={300} r={260} fill="#fff3c7" opacity={0.25} />
      <Cloud x={760 + Math.sin(t * 0.03) * 10} y={250} s={0.9} fill="#ffe9cc" shade="#eda67f" />
      <Cloud x={390} y={380} s={0.6} fill="#ffead2" shade="#e3a07a" opacity={0.75} />
      {/* school building back */}
      <g>
        <rect x={-40} y={600} width={1160} height={620} fill="#b35b3e" stroke={INK} strokeWidth={10} />
        <rect x={-40} y={600} width={1160} height={620} fill="url(#court-brick)" />
        <BrickDefs id="court-brick" />
        <rect x={-60} y={566} width={1200} height={46} fill="#ecd5b3" stroke={INK} strokeWidth={9} />
        {/* arches and windows */}
        {[80, 340, 600, 860].map((x, i) => (
          <g key={i}>
            <path d={`M${x} 1180 L${x} 830 Q${x + 80} 730 ${x + 160} 830 L${x + 160} 1180 Z`} fill="#4b3245" stroke={INK} strokeWidth={10} />
            <path d={`M${x + 26} 1180 L${x + 26} 850 Q${x + 80} 778 ${x + 134} 850 L${x + 134} 1180 Z`} fill="#ffdc93" stroke={INK} strokeWidth={7} />
            <path d={`M${x + 80} 850 V1180 M${x + 26} 980 H${x + 134}`} stroke={INK} strokeWidth={6} />
          </g>
        ))}
        {/* clock tower */}
        <g>
          <rect x={470} y={360} width={140} height={210} fill="#8f4634" stroke={INK} strokeWidth={10} />
          <path d="M450 362 L540 270 L630 362 Z" fill="#5f3d63" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <circle cx={540} cy={448} r={46} fill="#fff3da" stroke={INK} strokeWidth={9} />
          <path d="M540 448 L540 420 M540 448 L562 458" stroke={INK} strokeWidth={7} strokeLinecap="round" />
          <path d="M540 270 V218" stroke={INK} strokeWidth={8} />
          <path d="M540 218 L584 232 L540 248 Z" fill="#e44d3c" stroke={INK} strokeWidth={6} />
        </g>
        {/* fiberglass skylight dome */}
        {showSkylight ? (
          <g>
            <path d="M300 600 Q540 470 780 600 L780 660 L300 660 Z" fill="#bfe8f2" stroke={INK} strokeWidth={10} opacity={0.95} />
            <path d="M300 600 Q540 470 780 600" fill="none" stroke="#fff8e0" strokeWidth={8} opacity={0.75} />
            {range(5).map((i) => {
              const x = 340 + i * 92;
              return <line key={i} x1={x} y1={604 - Math.sin((i / 4) * Math.PI) * 28} x2={x} y2={660} stroke={INK} strokeWidth={5} opacity={0.75} />;
            })}
            <path d="M300 630 H780" stroke={INK} strokeWidth={6} opacity={0.8} />
          </g>
        ) : null}
        {/* banners */}
        <g transform="translate(70 670)">
          <path d="M0 0 H200 V110 L100 84 L0 110 Z" fill="#b8202e" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <text x={100} y={58} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={34} fill="#fff3da">FIGHT NIGHT</text>
        </g>
        <g transform="translate(830 670)">
          <path d="M0 0 H190 V110 L95 84 L0 110 Z" fill="#1f4f78" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <text x={95} y={58} textAnchor="middle" fontFamily="'CaptionFont', 'Arial Black', sans-serif" fontWeight={900} fontSize={30} fill="#fff3da">COURTYARD</text>
        </g>
      </g>
      {/* courtyard stone floor */}
      <defs>
        <pattern id="court-stone" width={170} height={92} patternUnits="userSpaceOnUse" patternTransform="skewX(-14)">
          <rect width={170} height={92} fill="#927c6e" />
          <path d="M0 0 H170 M0 46 H170 M0 92 H170 M0 0 V46 M85 0 V46 M42 46 V92 M128 46 V92" stroke="#5b4a42" strokeWidth={4} />
          <rect x={8} y={8} width={68} height={30} rx={6} fill="#a58e7d" opacity={0.6} />
          <rect x={94} y={54} width={66} height={30} rx={6} fill="#857061" opacity={0.7} />
          <path d="M22 24 l12 5 l-4 8 M120 68 l10 -5" stroke="#5b4a42" strokeWidth={2.5} fill="none" />
        </pattern>
        <linearGradient id="court-floor-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2638" stopOpacity="0.65" />
          <stop offset="0.3" stopColor="#3a2638" stopOpacity="0" />
          <stop offset="1" stopColor="#1d1324" stopOpacity="0.65" />
        </linearGradient>
      </defs>
      <rect x={0} y={1210} width={1080} height={710} fill="url(#court-stone)" />
      <rect x={0} y={1210} width={1080} height={710} fill="url(#court-floor-fade)" />
      {/* arena ring painted */}
      <ellipse cx={540} cy={1500} rx={430} ry={150} fill="none" stroke="#f2d9a8" strokeWidth={12} opacity={0.55} />
      <ellipse cx={540} cy={1500} rx={390} ry={132} fill="#f2d9a8" opacity={0.08} />
      {/* hanging banners on poles */}
      <g>
        <line x1={50} y1={0} x2={50} y2={700} stroke={INK} strokeWidth={8} />
        <path d="M54 120 H170 V260 H54 Z" fill="#e44d3c" stroke={INK} strokeWidth={7} />
        <text x={112} y={205} textAnchor="middle" fontFamily="'CaptionFont', sans-serif" fontWeight={900} fontSize={30} fill="#fff3da">GO!</text>
        <line x1={1030} y1={0} x2={1030} y2={700} stroke={INK} strokeWidth={8} />
        <path d="M910 150 H1026 V300 H910 Z" fill="#2f6db3" stroke={INK} strokeWidth={7} />
        <text x={968} y={240} textAnchor="middle" fontFamily="'CaptionFont', sans-serif" fontWeight={900} fontSize={28} fill="#fff3da">88</text>
      </g>
      <LightRays x={180} y={300} angle={65} spread={45} length={1600} color="#ffedbd" opacity={silent ? 0.2 : 0.26} n={5} />
      {silent ? <rect x={0} y={0} width={1080} height={1920} fill="#1b2030" opacity={0.22} /> : null}
      {!silent ? (
        <g opacity={0.8}>
          {range(3).map((i) => (
            <g key={i} transform={`translate(${860 + i * 50} ${340 + i * 26}) rotate(${Math.sin(t * 0.8 + i) * 6})`}>
              <path d="M0 0 Q30 -14 60 0 Q30 14 0 0 Z" fill="#f7ecd0" stroke={INK} strokeWidth={4} />
              <path d="M0 0 H60" stroke={INK} strokeWidth={3} />
            </g>
          ))}
        </g>
      ) : null}
      <Vignette opacity={0.5} />
    </g>
  );
};

// ------------------------------------------------------------------ cosmic gravity void
export const CosmicBg: React.FC<{
  frame: number;
  pull?: number;
  invert?: number;
  turbulence?: number;
}> = ({ frame, pull = 0, invert = 0, turbulence = 0 }) => {
  const t = frame / 30;
  const starCol = invert > 0.5 ? "#1b1324" : "#fff6cf";
  return (
    <g>
      <defs>
        <radialGradient id="cosmic-g" cx="50%" cy="42%" r="72%">
          <stop offset="0%" stopColor={invert > 0.5 ? "#fff4d8" : "#5a3c9e"} />
          <stop offset="45%" stopColor={invert > 0.5 ? "#ffd9a0" : "#2c1a5e"} />
          <stop offset="100%" stopColor={invert > 0.5 ? "#f3a0a0" : "#0b0718"} />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={1920} fill="url(#cosmic-g)" />
      {/* swirl rings */}
      {range(7).map((i) => {
        const rr = 180 + i * 130 + Math.sin(t * 1.4 + i) * 14;
        const ry = rr * (0.35 + pull * 0.4);
        return <ellipse key={i} cx={540} cy={1050 - pull * 140} rx={rr} ry={ry} fill="none" stroke={invert > 0.5 ? "#ffffff" : "#b99bff"} strokeWidth={8 - i * 0.7} opacity={0.35 - i * 0.03} transform={`rotate(${t * 22 * (i % 2 ? 1 : -1)} 540 ${1050 - pull * 140})`} />;
      })}
      {/* stars */}
      {range(70).map((i) => {
        const x = hash(i, 21) * 1080, y = hash(i + 90, 21) * 1920;
        const tw = 0.3 + 0.7 * Math.abs(Math.sin(t * (1 + hash(i, 4) * 2) + i));
        return <circle key={i} cx={x} cy={y} r={1.5 + hash(i + 3, 21) * 3} fill={starCol} opacity={tw * 0.85} />;
      })}
      {/* giant gravity arrows: down (normal) and up (inverted) */}
      {range(6).map((i) => {
        const x = 130 + i * 168;
        const up = invert > 0.5;
        const y0 = up ? 1350 : 450;
        const y1 = up ? 750 : 1250;
        return (
          <g key={i} opacity={invert > 0.5 ? 0.55 : 0.3 + 0.15 * pull}>
            <line x1={x} y1={y0} x2={x} y2={y1} stroke={invert > 0.5 ? "#ffffff" : "#ffd75e"} strokeWidth={16} strokeLinecap="round" strokeDasharray="42 26" strokeDashoffset={(t * 80 * (i % 2 ? 1 : -1)) % 68} />
            <path d={up ? `M${x - 36} ${y1 + 46} L${x} ${y1 - 18} L${x + 36} ${y1 + 46}` : `M${x - 36} ${y1 - 46} L${x} ${y1 + 18} L${x + 36} ${y1 - 46}`} fill="none" stroke={invert > 0.5 ? "#ffffff" : "#ffd75e"} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })}
      {/* floating rocks */}
      {range(8).map((i) => {
        const a = (i / 8) * Math.PI * 2 + t * 0.25;
        const rr = 360 + (i % 3) * 80;
        const x = 540 + Math.cos(a) * rr;
        const y = (invert > 0.5 ? 720 : 1300) + ((i % 4) - 1.5) * 110 + Math.sin(a) * 40;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${a * 40})`}>
            <path d="M-28 -10 L-6 -30 L28 -12 L18 22 L-14 26 Z" fill={invert > 0.5 ? "#e7b8c8" : "#3a2b56"} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <path d="M-8 -22 L10 -12 L2 14" fill="none" stroke="#fff3c4" strokeWidth={3} opacity={0.5} />
          </g>
        );
      })}
      {turbulence > 0 ? (
        <g opacity={turbulence * 0.8}>
          {range(10).map((i) => (
            <circle key={i} cx={hash(i, 31) * 1080} cy={hash(i + 40, 31) * 1920} r={80 + hash(i, 9) * 140} fill="none" stroke="#fff0c0" strokeWidth={5} opacity={0.35} />
          ))}
        </g>
      ) : null}
      <Vignette opacity={0.55} color={invert > 0.5 ? "#4a1a2e" : "#05030a"} />
    </g>
  );
};

// ------------------------------------------------------------------ open sky (skylight crash / clouds)
export const SkyBg: React.FC<{ frame: number; hole?: number; twinkle?: number; sunset?: boolean }> = ({ frame, hole = 0, twinkle = 0, sunset = false }) => {
  const t = frame / 30;
  return (
    <g>
      <SkyGradient id="sky-bg" colors={sunset ? (["#ffcb8c", "#ff9666", "#5a4a9e"] as [string, string, string]) : (["#9fd8ff", "#57a5e6", "#2a4f9c"] as [string, string, string])} />
      <rect x={0} y={0} width={1080} height={1920} fill="url(#sky-bg)" />
      <circle cx={240} cy={320} r={220} fill="#fff7d6" opacity={0.5} />
      <circle cx={240} cy={320} r={110} fill="#fffbe8" opacity={0.95} />
      <Cloud x={760 + Math.sin(t * 0.04) * 14} y={430} s={1.25} fill="#fff4e4" shade="#d9a8b0" />
      <Cloud x={260 + Math.cos(t * 0.03) * 12} y={690} s={0.85} fill="#fff4e4" shade="#d9a8b0" opacity={0.85} />
      <Cloud x={600} y={880} s={1.1} fill="#fff6ea" shade="#d9a8b0" opacity={0.8} />
      <Cloud x={880} y={1090} s={0.75} fill="#fff4e4" shade="#d9a8b0" opacity={0.7} />
      {/* raggedly torn fiberglass skylight frame at the bottom */}
      {hole > 0 ? (
        <g>
          <path d={`M0 1920 L0 1500 L120 1560 L240 1480 L360 1580 L470 1500 Q540 ${1420 - hole * 60} 610 1500 L720 1580 L840 1480 L960 1560 L1080 1500 L1080 1920 Z`} fill="#8c6a5c" stroke={INK} strokeWidth={10} />
          <path d={`M0 1500 L160 1600 L320 1510 L470 1600 Q540 ${1530 - hole * 60} 610 1600 L760 1510 L920 1600 L1080 1500`} fill="none" stroke="#d9c3a8" strokeWidth={14} opacity={0.8} />
          {range(9).map((i) => {
            const x = i < 5 ? 60 + i * 105 : 560 + (i - 5) * 105;
            return <line key={i} x1={x} y1={1500 + Math.abs(i - 4) * 14} x2={x + 18} y2={1760} stroke="#6b4f45" strokeWidth={8} opacity={0.7} />;
          })}
          {/* shards */}
          {range(16).map((i) => {
            const x = 60 + hash(i, 51) * 960;
            const y = 1420 + hash(i + 30, 51) * 460;
            const rr = hash(i + 60, 51) * 360 + t * 50;
            const sx = 540 + Math.cos(hash(i, 52) * 6.28) * rr * (0.4 + hole);
            const sy = 1560 - rr * (0.3 + 0.5 * hole) + (rr * rr) * 0.0007;
            const sz = 12 + hash(i + 5, 51) * 34;
            return <polygon key={i} points={`${sx},${sy - sz} ${sx + sz * 0.8},${sy + sz * 0.4} ${sx - sz * 0.7},${sy + sz * 0.6}`} fill="#d6f3ff" stroke="#5b8ca8" strokeWidth={3} opacity={0.8} transform={`rotate(${rr * 2 + i * 40} ${sx} ${sy})`} />;
          })}
        </g>
      ) : null}
      {twinkle > 0 ? (
        <g opacity={twinkle}>
          <circle cx={660} cy={520} r={120} fill="#fff6c8" opacity={0.4} />
          <circle cx={660} cy={520} r={54} fill="#fffbe0" opacity={0.7} />
          <path d="M660 400 L674 494 L768 508 L674 522 L660 616 L646 522 L552 508 L646 494 Z" fill="#ffffff" stroke="#ffd75e" strokeWidth={5} />
          <circle cx={660} cy={520} r={20} fill="#ffffff" />
        </g>
      ) : null}
      <LightRays x={240} y={320} angle={60} spread={55} length={1600} color="#fff2c4" opacity={0.18} n={5} />
      <Vignette opacity={0.4} />
    </g>
  );
};

// ------------------------------------------------------------------ school roof at night with sirens
export const RoofBg: React.FC<{ frame: number; alert?: number }> = ({ frame, alert = 0 }) => {
  const t = frame / 30;
  return (
    <g>
      <SkyGradient id="roof-sky" colors={["#141a3a", "#2b1f4e", "#5b2c4d"] as [string, string, string]} />
      <rect x={0} y={0} width={1080} height={1920} fill="url(#roof-sky)" />
      {/* moon + clouds */}
      <circle cx={820} cy={330} r={130} fill="#fff2c8" opacity={0.18 + alert * 0.15} />
      <circle cx={820} cy={330} r={80} fill="#fff5d8" opacity={0.9} />
      <circle cx={800} cy={310} r={16} fill="#e5d6b0" opacity={0.4} />
      <circle cx={850} cy={360} r={11} fill="#e5d6b0" opacity={0.4} />
      <Cloud x={260 + Math.sin(t * 0.05) * 14} y={330} s={1.2} fill="#2b2e55" shade="#1b1a38" opacity={0.85} />
      <Cloud x={640} y={560} s={0.9} fill="#33315e" shade="#1b1a38" opacity={0.8} />
      <Cloud x={1000} y={240} s={0.8} fill="#2b2e55" shade="#1b1a38" opacity={0.7} />
      {range(50).map((i) => (
        <circle key={i} cx={hash(i, 61) * 1080} cy={hash(i + 80, 61) * 900} r={1 + hash(i + 3, 61) * 2.4} fill="#fff6d8" opacity={0.35 + 0.5 * Math.abs(Math.sin(t * 2 + i))} />
      ))}
      {/* alert red glow in sky */}
      {alert > 0 ? (
        <g opacity={alert}>
          <rect x={0} y={0} width={1080} height={1100} fill="#ff2e4a" opacity={0.1 + 0.08 * Math.abs(Math.sin(t * 4))} />
          {range(4).map((i) => (
            <polygon key={i} points={`0,${180 + i * 190} 1080,${70 + i * 210} 1080,${130 + i * 210} 0,${230 + i * 190}`} fill="#ff3b52" opacity={0.14 + 0.1 * Math.abs(Math.sin(t * 3 + i))} />
          ))}
        </g>
      ) : null}
      {/* distant city silhouette */}
      <g opacity={0.7}>
        <path d="M0 1180 L0 980 L70 980 L70 900 L140 900 L140 1000 L220 1000 L220 900 L260 860 L300 900 L300 980 L390 980 L390 880 L470 880 L470 1000 L560 1000 L560 920 L640 920 L640 840 L700 840 L700 960 L800 960 L800 900 L880 900 L880 990 L960 990 L960 910 L1080 910 L1080 1180 Z" fill="#17142b" />
        {range(22).map((i) => (
          <rect key={i} x={20 + hash(i, 71) * 1030} y={900 + hash(i + 9, 71) * 180} width={12} height={16} fill="#ffd75e" opacity={0.6 + 0.4 * (i % 2)} />
        ))}
      </g>
      {/* roof */}
      <path d="M0 1320 L360 1180 L720 1180 L1080 1320 L1080 1920 L0 1920 Z" fill="#3a2f3e" stroke={INK} strokeWidth={12} />
      <path d="M0 1320 L360 1180 L720 1180 L1080 1320" fill="none" stroke="#6a5868" strokeWidth={16} />
      <path d="M0 1510 H1080 M0 1700 H1080" stroke="#2a222e" strokeWidth={6} opacity={0.8} />
      <path d="M360 1180 L360 1920 M720 1180 L720 1920" stroke="#2a222e" strokeWidth={8} opacity={0.5} />
      {/* roof hatch, pipes, antenna */}
      <g stroke={INK} strokeWidth={8}>
        <rect x={80} y={1530} width={220} height={80} rx={8} fill="#1c1824" />
        <rect x={112} y={1556} width={80} height={34} rx={4} fill="#6a5868" />
        <path d="M860 1180 V820 M810 880 H910 M830 950 H890" strokeWidth={9} />
        <circle cx={860} cy={812} r={14} fill="#ff3b52" />
        <path d="M960 1200 L1040 1520" strokeWidth={12} />
        <circle cx={1010} cy={1210} r={20} fill="#c9b89c" />
        {/* water tank */}
        <rect x={-40} y={1210} width={200} height={180} rx={12} fill="#4a3a4c" />
        <path d="M-50 1210 L60 1150 L170 1210 Z" fill="#2e2438" />
      </g>
      {/* alert light beams from roof (sirens add their own) */}
      {alert > 0 ? <rect x={0} y={0} width={1080} height={1920} fill="#ff2e4a" opacity={0.06 + 0.06 * Math.abs(Math.sin(t * 4))} /> : null}
      <Vignette opacity={0.6} />
    </g>
  );
};

// ------------------------------------------------------------------ bright radiant void for the hidden symbol reveal
export const RadianceBg: React.FC<{ frame: number; reveal?: number }> = ({ frame, reveal = 1 }) => {
  const t = frame / 30;
  return (
    <g>
      <defs>
        <radialGradient id="radiance-g" cx="50%" cy="46%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="22%" stopColor="#fff8d8" />
          <stop offset="55%" stopColor="#ffd98a" />
          <stop offset="100%" stopColor="#7b4a8f" />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={1920} fill="#2b1a45" opacity={1 - reveal} />
      <rect x={0} y={0} width={1080} height={1920} fill="url(#radiance-g)" opacity={0.25 + reveal * 0.75} />
      {/* rotating rays */}
      <g transform={`translate(540 900) rotate(${t * 12})`} opacity={0.55}>
        {range(24).map((i) => {
          const a = (i / 24) * Math.PI * 2;
          const w = 0.055 + hash(i, 91) * 0.035;
          const len = 1250 + hash(i + 5, 91) * 220;
          return <polygon key={i} points={`0,0 ${Math.cos(a - w) * len},${Math.sin(a - w) * len} ${Math.cos(a + w) * len},${Math.sin(a + w) * len}`} fill={i % 2 ? "#fffbe8" : "#ffe7a0"} opacity={0.55} />;
        })}
      </g>
      {range(50).map((i) => (
        <circle key={i} cx={hash(i, 93) * 1080} cy={hash(i + 70, 93) * 1920} r={2 + hash(i + 8, 93) * 4} fill="#ffffff" opacity={0.4 + 0.5 * Math.abs(Math.sin(t * 2.4 + i))} />
      ))}
      <Vignette opacity={0.35} color="#3a1b55" />
    </g>
  );
};

// ------------------------------------------------------------------ plain dark backdrop with speed lines for impact shots
export const ImpactBg: React.FC<{ variant?: "bw" | "invert" | "red"; frame: number }> = ({ variant = "bw", frame }) => {
  const t = frame / 30;
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill={variant === "bw" ? "#f5f1e6" : variant === "invert" ? "#0b0718" : "#2a0a12"} />
      {range(26).map((i) => {
        const y = hash(i, 101) * 1920;
        const w = 300 + hash(i + 9, 101) * 900;
        const x = ((t * 900 * (hash(i + 4, 101) - 0.5) * 2) % 1300 + 1300) % 1300 - 100;
        return <rect key={i} x={x} y={y} width={w} height={2 + hash(i + 2, 101) * 6} fill={variant === "bw" ? "#111" : variant === "red" ? "#ff5a6e" : "#ffffff"} opacity={0.25 + hash(i + 5, 101) * 0.35} />;
      })}
    </g>
  );
};
