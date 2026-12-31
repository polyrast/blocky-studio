// Negative One: full 142.67 s vertical short (1080x1920, 30 fps, 4280 frames).
// True 3D Roblox-style animation rendered by the studio Three.js engine (reel program) + one-word captions,
// safe-zone overlay cards, impact flashes, progress bar and the pre-mixed voice/SFX track.
// Every output value is a pure function of the current frame.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CanvasHost } from "./CanvasHost";
import { Captions, useCaptionFont, type Caption } from "./Captions";
import { ProgressBar } from "./ProgressBar";
import { WORDS, FRAMES } from "./negativeOne/timeline";
import { SHOTS } from "./negativeOne/shots";
import { STORY3D, overlayAt } from "./negativeOne/story3d";
import type { Overlay } from "./negativeOne/story3dCore";

const FONT = '"CaptionFont", "Arial Black", Arial, Helvetica, sans-serif';
const W = 1080;

const hash01 = (n: number, seed = 0) => {
  let h = (n | 0) ^ (seed * 0x9e3779b9);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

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

// ---------------------------------------------------------------- overlay cards (all inside safe margins)
const fitSize = (text: string, big: number, min: number) => Math.max(min, Math.min(big, Math.floor(940 / Math.max(1, text.length * 0.62))));
const OverlayCards: React.FC<{ ov: Overlay }> = ({ ov }) => {
  if (ov.title) {
    return (
      <div style={{ position: "absolute", left: 60, right: 60, top: 850, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, pointerEvents: "none" }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 112, lineHeight: 1, color: "#fffbe8", WebkitTextStroke: "10px #120a1e", paintOrder: "stroke fill", textShadow: "0 6px 0 #120a1e, 0 0 26px rgba(255,226,122,0.55)", letterSpacing: 1, whiteSpace: "nowrap" }}>
          {ov.title.name}
        </div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 32, letterSpacing: 5, color: "#fffbe8", background: "#b8202e", border: "4px solid #120a1e", borderRadius: 40, padding: "10px 32px" }}>
          {ov.title.pill}
        </div>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 34, color: "#ffb3bd", WebkitTextStroke: "5px #120a1e", paintOrder: "stroke fill", whiteSpace: "nowrap" }}>
          {ov.title.tagline}
        </div>
      </div>
    );
  }
  if (!ov.top && !ov.sub && !ov.shout && !ov.chips?.length && !ov.stats?.length) return null;
  const norm = (s: string) => s.replace(/[^A-Za-z0-9]/g, "").toLowerCase();
  const showTop = !!ov.top && !(ov.shout && norm(ov.top) === norm(ov.shout));
  const topSize = showTop && ov.top ? fitSize(ov.top, 54, 34) : 40;
  const shoutSize = ov.shout ? fitSize(ov.shout, 98, 56) : 0;
  return (
    <>
      {(showTop || ov.sub || ov.chips?.length) ? (
        <div style={{ position: "absolute", left: 54, right: 54, top: 132, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, pointerEvents: "none" }}>
          {showTop && ov.top ? (
            <div style={{ maxWidth: 940, padding: "18px 34px", borderRadius: 26, background: "rgba(10,7,20,0.84)", border: "3px solid rgba(255,255,255,0.22)", fontFamily: FONT, fontWeight: 900, fontSize: topSize, lineHeight: 1.08, color: "#fff6dc", textAlign: "center", textShadow: "0 3px 0 rgba(0,0,0,0.55)", whiteSpace: "nowrap" }}>
              {ov.top}
            </div>
          ) : null}
          {ov.sub ? (
            <div style={{ maxWidth: 900, padding: "9px 24px", borderRadius: 18, background: "rgba(10,7,20,0.72)", border: "2px solid rgba(255,226,122,0.45)", fontFamily: FONT, fontWeight: 800, fontSize: 29, lineHeight: 1.1, color: "#ffe8a0", textAlign: "center", whiteSpace: "nowrap" }}>
              {ov.sub}
            </div>
          ) : null}
          {ov.chips?.length ? (
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10, maxWidth: 900 }}>
              {ov.chips.map((c, i) => (
                <div key={i} style={{ padding: "8px 20px", borderRadius: 18, background: "rgba(10,7,20,0.8)", border: "2px solid rgba(255,255,255,0.28)", fontFamily: FONT, fontWeight: 900, fontSize: 27, color: "#fff6dc", whiteSpace: "nowrap" }}>
                  {c}
                </div>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
      {ov.shout ? (
        <div style={{ position: "absolute", left: 40, right: 40, top: 352, display: "flex", justifyContent: "center", pointerEvents: "none" }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: shoutSize, lineHeight: 1, color: ov.shoutColor ?? "#ffe27a", WebkitTextStroke: `${Math.max(7, Math.round(shoutSize * 0.1))}px #120a1e`, paintOrder: "stroke fill", textShadow: "0 7px 0 rgba(0,0,0,0.45)", letterSpacing: 1, whiteSpace: "nowrap", transform: "rotate(-2.5deg)" }}>
            {ov.shout}
          </div>
        </div>
      ) : null}
      {ov.stats?.length ? (
        <div style={{ position: "absolute", left: 44, top: 860, width: 336, display: "flex", flexDirection: "column", gap: 14, pointerEvents: "none" }}>
          {ov.stats.map((s, i) => (
            <div key={i} style={{ background: "rgba(8,14,24,0.9)", border: "3px solid rgba(111,242,226,0.75)", borderRadius: 18, padding: "12px 18px 14px", display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 23, letterSpacing: 2, color: "#9ff5e8" }}>{s.k}</div>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, lineHeight: 1.05, color: s.c ?? "#ffffff", textShadow: "0 3px 0 rgba(0,0,0,0.5)" }}>{s.v}</div>
            </div>
          ))}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- impact frames
const LightningLines: React.FC<{ count?: number; seed?: number; color?: string; width?: number; center?: [number, number]; inner?: number; outer?: number }> = ({ count = 12, seed = 1, color = "#111111", width = 12, center = [540, 800], inner = 0, outer = 950 }) => {
  const frame = useCurrentFrame();
  const frameKey = Math.floor(frame / 2);
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2 + 0.22 + (hash01(i + 17, seed) - 0.5) * 0.25;
        const pts: string[] = [];
        const segs = 5;
        for (let k = 0; k <= segs; k++) {
          const r = inner + ((outer - inner) * k) / segs;
          const jitter = (hash01(i * 31 + k * 7 + frameKey * 13, seed) - 0.5) * (k === 0 ? 0 : 90);
          const perp = a + Math.PI / 2;
          pts.push(`${center[0] + Math.cos(a) * r + Math.cos(perp) * jitter},${center[1] + Math.sin(a) * r + Math.sin(perp) * jitter}`);
        }
        return <polyline key={i} points={pts.join(" ")} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="bevel" opacity={0.78 + 0.22 * hash01(i + frameKey, seed)} />;
      })}
    </g>
  );
};
const SpeedLines: React.FC<{ seed?: number; color?: string; count?: number; opacity?: number }> = ({ seed = 1, color = "#ffffff", count = 48, opacity = 0.7 }) => {
  const frame = useCurrentFrame();
  const frameKey = Math.floor(frame / 2);
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2 + (hash01(i, seed) - 0.5) * 0.08 + frame * 0.01;
        const r0 = 300 + hash01(i + 5, seed) * 120;
        const r1 = 1300 + hash01(i + 9, seed) * 500;
        const w = 5 + hash01(i + 3 + frameKey, seed) * 9;
        const x0 = 540 + Math.cos(a) * r0, y0 = 900 + Math.sin(a) * r0;
        const x1 = 540 + Math.cos(a) * r1, y1 = 900 + Math.sin(a) * r1;
        return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={color} strokeWidth={w} strokeLinecap="round" />;
      })}
    </g>
  );
};
const ImpactOverlay: React.FC<{ mode: "snap" | "launch"; local: number }> = ({ mode, local }) => {
  const fade = Math.max(0, 1 - local / 6);
  if (mode === "snap") {
    return (
      <svg width={W} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <rect x={0} y={0} width={1080} height={1920} fill="#fffdf2" opacity={0.12 + 0.3 * fade} />
        <LightningLines count={14} seed={21} color="#111111" width={14} outer={1150} />
        <circle cx={540} cy={800} r={70 + local * 55} fill="#fffdf2" opacity={0.5 * fade} />
        <rect x={22} y={22} width={1036} height={1876} fill="none" stroke="#ffffff" strokeWidth={16} opacity={0.55 * fade} />
      </svg>
    );
  }
  return (
    <svg width={W} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <SpeedLines seed={31} color="#ffffff" count={64} opacity={0.7} />
      <rect x={0} y={0} width={1080} height={1920} fill="none" stroke="#ffffff" strokeWidth={30} opacity={0.85 * fade} />
    </svg>
  );
};

// ---------------------------------------------------------------- glitch flash strips (deterministic)
const GlitchBars: React.FC<{ frame: number; color: string; opacity: number }> = ({ frame, color, opacity }) => (
  <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity }}>
    {Array.from({ length: 7 }, (_, i) => {
      const y = hash01(i * 3 + Math.floor(frame / 2) * 7, 5) * 1700 + 60;
      const h = 8 + hash01(i * 5 + Math.floor(frame / 2) * 11, 9) * 34;
      return <div key={i} style={{ position: "absolute", left: 0, width: 1080, top: y, height: h, background: color }} />;
    })}
  </div>
);

export const NegativeOne: React.FC = () => {
  const frame = useCurrentFrame();
  useVideoConfig();
  const fontReady = useCaptionFont();
  const { overlay } = overlayAt(frame);

  // ---- impact windows (global frames, same words as the audio mix)
  const snapStart = Math.round(WORDS[239].t * 30);
  const launchStart = Math.round(WORDS[293].t * 30);
  const skylightStart = Math.round(WORDS[305].t * 30);
  const symbolStart = Math.round(WORDS[347].t * 30);
  const titleStart = Math.round(WORDS[376].t * 30);
  const negStart = Math.round(WORDS[43].t * 30);

  let filter = "none";
  let flash = 0;
  let impact: "snap" | "launch" | null = null;
  if (frame >= snapStart && frame < snapStart + 6) {
    filter = "grayscale(1) contrast(1.85) brightness(1.02)";
    impact = "snap";
    flash = frame === snapStart ? 0.4 : 0;
  } else if (frame >= launchStart && frame < launchStart + 6) {
    filter = "invert(1) saturate(1.7) contrast(1.35)";
    impact = "launch";
    flash = frame === launchStart ? 0.35 : 0;
  } else if (frame >= skylightStart && frame < skylightStart + 3) {
    flash = 0.55;
  } else if (frame >= symbolStart && frame < symbolStart + 3) {
    flash = 0.75;
  } else if (frame >= titleStart && frame < titleStart + 4) {
    flash = frame === titleStart ? 0.45 : 0.18;
  }
  if (frame >= negStart && frame < negStart + 6) flash = Math.max(flash, frame % 2 === 0 ? 0.35 : 0.1);

  let glitchAt = 0;
  if ((frame >= negStart && frame < negStart + 10) || (frame >= skylightStart && frame < skylightStart + 14)) glitchAt = 1;

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ filter }}>
        {fontReady ? <CanvasHost program="reel" props={STORY3D as unknown as Record<string, unknown>} /> : null}
      </AbsoluteFill>
      {impact ? <ImpactOverlay mode={impact} local={frame - (impact === "snap" ? snapStart : launchStart)} /> : null}
      {flash > 0 ? <AbsoluteFill style={{ background: "#fff8e8", opacity: flash, pointerEvents: "none" }} /> : null}
      {glitchAt ? <GlitchBars frame={frame} color={frame >= skylightStart ? "#bfe6ff" : "#ff3b5c"} opacity={0.32} /> : null}
      {/* subtle top/bottom gradient behind captions (does not cover the progress bar area) */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 560, background: "linear-gradient(to top, rgba(6,4,12,0.66), rgba(6,4,12,0))", pointerEvents: "none" }} />
      {overlay ? <OverlayCards ov={overlay} /> : null}
      <Captions captions={CAPTIONS} />
      <ProgressBar />
      <Audio src={staticFile("mix.mp3")} />
    </AbsoluteFill>
  );
};

export const NEGATIVE_ONE_META = { frames: FRAMES, shots: SHOTS.length, storyShots: STORY3D.shots.length };
