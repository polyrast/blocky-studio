// Floating 3D level tag: a camera-facing billboard sprite above a character's head.
// It is drawn once to a canvas and shown with THREE.Sprite, so it always faces the camera and is never mirrored.
import * as THREE from "three";

const cache = new Map<string, THREE.CanvasTexture>();

export const levelTagTexture = (text: string, color: string): THREE.CanvasTexture => {
  const key = text + "|" + color;
  const hit = cache.get(key);
  if (hit) return hit;
  const W = 512, H = 224;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, W, H);
  // rounded dark glass pill
  const x = 20, y = 22, w = W - 40, h = H - 44, r = 62;
  g.beginPath();
  g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
  g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r);
  g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath();
  g.fillStyle = "rgba(12,7,24,0.88)";
  g.fill();
  g.lineWidth = 12;
  g.strokeStyle = color;
  g.shadowColor = color;
  g.shadowBlur = 26;
  g.stroke();
  g.shadowBlur = 0;
  g.lineWidth = 3;
  g.strokeStyle = "rgba(255,255,255,0.35)";
  g.beginPath();
  g.moveTo(x + 22, y + 10); g.lineTo(x + w - 22, y + 10);
  g.stroke();
  // text
  g.font = `900 ${text.length > 5 ? 92 : 122}px "CaptionFont", "Arial Black", sans-serif`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.lineJoin = "round";
  g.lineWidth = 16;
  g.strokeStyle = "rgba(8,4,16,0.95)";
  g.strokeText(text, W / 2, H / 2 + 8);
  g.fillStyle = color;
  g.shadowColor = color;
  g.shadowBlur = 12;
  g.fillText(text, W / 2, H / 2 + 8);
  g.shadowBlur = 0;
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  cache.set(key, t);
  return t;
};

export const makeLevelTag = (text: string, color = "#ffd75e") => {
  const mat = new THREE.SpriteMaterial({
    map: levelTagTexture(text, color),
    transparent: true,
    depthTest: false,
    depthWrite: false,
    fog: false,
    toneMapped: false,
  });
  const s = new THREE.Sprite(mat);
  s.scale.set(2.7, 1.18, 1);
  s.renderOrder = 900;
  return s;
};
