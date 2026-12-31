// Negative One: full 142.67 s vertical short (1080x1920, 30 fps, 4280 frames).
// Pure 2D/2.5D SVG art (no WebGL) + edited voice/SFX mix + one-word captions + progress bar.
// Every output value is a pure function of the current frame.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Captions, type Caption } from "./Captions";
import { ProgressBar } from "./ProgressBar";
import { IntroScene, LeoScene, BoyRevealScene, ZeroWeakScene, RefundScene, GlitchScene, GymScene, MarcusScene, LockersScene } from "./negativeOne/scenesSchool";
import { FightScene } from "./negativeOne/scenesFight";
import { EndingScene } from "./negativeOne/scenesEnding";
import { SHOTS, shotAt } from "./negativeOne/shots";
import { WORDS, FRAMES } from "./negativeOne/timeline";
import { INK, SpeedLines, clamp, clamp01, hash, shake } from "./negativeOne/ui";

// ---------------------------------------------------------------- captions
const NAMES = ["Leo", "Marcus"];
const capWord = (raw: string) => {
  const clean = raw.replace(/[^A-Za-z0-9'’-]/g, "").replace(/’/g, "'");
  const low = clean.toLowerCase();
  const name = NAMES.find((n) => n.toLowerCase() === low);
  if (name) return name;
  if (low === "i" || low.startsWith("i'")) return "I" + low.slice(1);
  return low;
};
const CAPTIONS: Caption[] = WORDS.map((w) => ({ w: capWord(w.w), f: Math.round(w.t * 30) }));

// ---------------------------------------------------------------- scene dispatcher
const renderScene = (scene: string, props: { v: string; frame: number; f0: number; f1: number; p: number; t: number }) => {
  switch (scene) {
    case "intro":
      return <IntroScene {...props} />;
    case "leo":
      return <LeoScene {...props} />;
    case "boyReveal":
      return <BoyRevealScene {...props} />;
    case "zeroWeak":
      return <ZeroWeakScene {...props} />;
    case "refund":
      return <RefundScene {...props} />;
    case "glitch":
      return <GlitchScene {...props} />;
    case "gym":
      return <GymScene {...props} />;
    case "marcus":
      return <MarcusScene {...props} />;
    case "lockers":
      return <LockersScene {...props} />;
    case "fight":
      return <FightScene {...props} />;
    case "ending":
      return <EndingScene {...props} />;
    default:
      return null;
  }
};

export const NegativeOne: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const { shot, index } = shotAt(frame);
  const dur = Math.max(1, shot.f1 - shot.f0);
  const p = clamp01((frame - shot.f0) / dur);
  const t = frame / 30;

  // ---- camera: slow push-in + per-shot zoom/pan + deterministic impact shake
  const zoomBase = 1.015 + p * 0.05 + (shot.zoom ? (shot.zoom - 1) * (0.35 + p * 0.65) : 0);
  const panX = (shot.pan ?? 0) * (0.35 + p * 0.65) + (hash(index, 4) - 0.5) * 16;
  const panY = (shot.panY ?? 0) * (0.35 + p * 0.65) + (hash(index + 9, 4) - 0.5) * 12;
  const rot = Math.sin(frame / 50 + index) * 0.5 + (hash(index, 7) - 0.5) * 1.2;

  // whip pan at the start of selected shots
  const whipOffset = shot.whip ? Math.sign(shot.whip) * Math.pow(1 - Math.min(1, p / 0.07), 2) * 260 : 0;

  // impact shake windows (deterministic decay)
  const impactWindows: { start: number; len: number; amp: number; seed: number }[] = [
    { start: Math.round(WORDS[239].t * 30), len: 22, amp: 30, seed: 3 }, // snapped
    { start: Math.round(WORDS[293].t * 30), len: 24, amp: 34, seed: 5 }, // launched
    { start: Math.round(WORDS[305].t * 30), len: 20, amp: 24, seed: 7 }, // skylight crash
    { start: Math.round(WORDS[347].t * 30), len: 18, amp: 20, seed: 9 }, // symbol reveal
    { start: Math.round(WORDS[376].t * 30), len: 16, amp: 18, seed: 11 }, // title boom
    { start: Math.round(WORDS[118].t * 30), len: 10, amp: 10, seed: 13 }, // Marcus hit
    { start: Math.round(WORDS[178].t * 30), len: 12, amp: 10, seed: 15 }, // bell
    { start: Math.round(WORDS[43].t * 30), len: 12, amp: 14, seed: 17 }, // negative reveal
  ];
  let shAmp = 0, shSeed = 1;
  for (const w of impactWindows) {
    if (frame >= w.start && frame < w.start + w.len) {
      const k = 1 - (frame - w.start) / w.len;
      if (w.amp * k > shAmp) {
        shAmp = w.amp * k * k;
        shSeed = w.seed;
      }
    }
  }
  const sh = shake(frame, shAmp, shSeed, 2.2);

  // impact frame filters: 0.2 s black-and-white / inverted freeze frames
  const snapStart = Math.round(WORDS[239].t * 30);
  const launchStart = Math.round(WORDS[293].t * 30);
  const skylightStart = Math.round(WORDS[305].t * 30);
  const symbolStart = Math.round(WORDS[347].t * 30);
  let filter = "none";
  let flash = 0;
  if (frame >= snapStart && frame < snapStart + 6) {
    filter = "grayscale(1) contrast(1.85) brightness(1.02)";
    flash = frame === snapStart ? 0.35 : 0;
  } else if (frame >= launchStart && frame < launchStart + 6) {
    filter = "invert(1) saturate(1.7) contrast(1.35)";
    flash = frame === launchStart ? 0.35 : 0;
  } else if (frame >= skylightStart && frame < skylightStart + 3) {
    flash = 0.55;
  } else if (frame >= symbolStart && frame < symbolStart + 3) {
    flash = 0.75;
  }
  // quick glitch flashes on the negative reveal
  if (frame >= Math.round(WORDS[43].t * 30) && frame < Math.round(WORDS[43].t * 30) + 6) {
    flash = Math.max(flash, frame % 2 === 0 ? 0.35 : 0.1);
  }

  // camera transform about screen center
  const cam = `translate(${540 + panX + whipOffset + sh.x} ${960 + panY + sh.y}) rotate(${rot + sh.r}) scale(${zoomBase}) translate(-540 -960)`;

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ filter }}>
        <svg width={width} height={height} viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0 }}>
          <g transform={cam}>{renderScene(shot.scene, { v: shot.v, frame, f0: shot.f0, f1: shot.f1, p, t })}</g>
          {/* impact speed-line overlay for the launch window */}
          {frame >= launchStart && frame < launchStart + 6 ? (
            <g opacity={0.85}>
              <SpeedLines cx={540} cy={960} r0={300} r1={1700} n={70} seed={frame} color="#ffffff" opacity={0.7} width={11} />
              <rect x={0} y={0} width={1080} height={1920} fill="none" stroke="#ffffff" strokeWidth={26} />
            </g>
          ) : null}
          {/* cinematic vignette on every shot (light) */}
          <defs>
            <radialGradient id="global-vig" cx="50%" cy="48%" r="76%">
              <stop offset="62%" stopColor="#05030a" stopOpacity="0" />
              <stop offset="100%" stopColor="#05030a" stopOpacity="0.42" />
            </radialGradient>
          </defs>
          <rect x={0} y={0} width={1080} height={1920} fill="url(#global-vig)" pointerEvents="none" />
        </svg>
      </AbsoluteFill>
      {flash > 0 ? <AbsoluteFill style={{ background: "#fff8e8", opacity: flash, pointerEvents: "none" }} /> : null}
      {/* subtle top/bottom safe-zone gradient behind captions */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 620, background: "linear-gradient(to top, rgba(6,4,12,0.72), rgba(6,4,12,0))", pointerEvents: "none" }} />
      <Captions captions={CAPTIONS} />
      <ProgressBar />
      <Audio src={staticFile("mix.mp3")} />
    </AbsoluteFill>
  );
};

export const NEGATIVE_ONE_META = { frames: FRAMES, shots: SHOTS.length, ink: INK };
