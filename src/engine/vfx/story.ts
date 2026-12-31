// Story effects for Negative One: anime impact flashes, shockwave rings, dust, floating numbers,
// the red minus sign, the white symbol, the gym punch bag, dodgeball, bell, picnic table and skylight.
// Every effect is stateless: what it shows at frame f is a pure function of (f, seed, params).
import * as THREE from "three";
import { vfx } from "./index";
import { hash01 } from "../core/rng";
import { softDiscTexture } from "../tex/textures";

let _disc: THREE.Texture | null = null;
const disc = () => (_disc ??= softDiscTexture(128, 0.03));

const starCache: THREE.Texture[] = [];
const starTex = (variant = 0) => {
  const v = variant % 4;
  if (starCache[v]) return starCache[v];
  const S = 256, c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d")!;
  g.translate(S / 2, S / 2);
  const grad = g.createRadialGradient(0, 0, 0, 0, 0, S * 0.3);
  grad.addColorStop(0, "rgba(255,255,255,1)"); grad.addColorStop(0.45, "rgba(255,255,255,0.8)"); grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad; g.fillRect(-S / 2, -S / 2, S, S);
  const rays = 10 + v * 2;
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2 + v * 0.3;
    const len = S * (i % 2 ? 0.4 : 0.47), w = S * 0.035;
    const grd = g.createLinearGradient(0, 0, Math.cos(a) * len, Math.sin(a) * len);
    grd.addColorStop(0, "rgba(255,255,255,0.95)"); grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd;
    g.beginPath(); g.moveTo(Math.cos(a + 1.57) * w, Math.sin(a + 1.57) * w); g.lineTo(Math.cos(a) * len, Math.sin(a) * len); g.lineTo(Math.cos(a - 1.57) * w, Math.sin(a - 1.57) * w); g.closePath(); g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return (starCache[v] = t);
};

const ringCache: THREE.Texture[] = [];
const ringTex = (variant = 0) => {
  if (ringCache[variant]) return ringCache[variant];
  const S = 256, c = document.createElement("canvas"); c.width = c.height = S;
  const g = c.getContext("2d")!;
  g.strokeStyle = "rgba(255,255,255,1)"; g.lineWidth = variant ? 7 : 13;
  g.beginPath(); g.arc(S / 2, S / 2, S * 0.4, 0, Math.PI * 2); g.stroke();
  if (variant) { g.setLineDash([22, 16]); g.lineWidth = 5; g.beginPath(); g.arc(S / 2, S / 2, S * 0.34, 0, Math.PI * 2); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return (ringCache[variant] = t);
};

const additiveSprite = (map: THREE.Texture, color: string, gain = 1) =>
  new THREE.SpriteMaterial({ map, color: new THREE.Color(color).multiplyScalar(gain), blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, fog: false, toneMapped: false });

const range01 = (v: any, u: number, def: number) => (Array.isArray(v) ? v[0] + (v[1] - v[0]) * u : typeof v === "number" ? v : def);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

// ---------------------------------------------------------------- shockwave ring (camera-facing)
vfx.add("shockwave", (p) => {
  const start = p.start ?? 0, dur = p.dur ?? 18, max = p.size ?? 6, gain = p.gain ?? 1.2;
  const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(p.color ?? "#ffffff").multiplyScalar(gain), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false, depthTest: false, fog: false, toneMapped: false });
  const mesh = new THREE.Mesh(new THREE.RingGeometry(0.89, 1, 64), mat);
  mesh.position.set(...((p.pos ?? [0, 4, 0]) as [number, number, number]));
  mesh.renderOrder = 700;
  return {
    object: mesh,
    update: (f, cam) => {
      const u = (f - start) / dur;
      if (u < 0 || u > 1) { mesh.visible = false; return; }
      mesh.visible = true;
      const e = 1 - Math.pow(1 - u, 2.2);
      mesh.scale.setScalar(0.3 + max * 0.48 * e);
      mat.opacity = (1 - u) * (p.opacity ?? 0.9);
      mesh.quaternion.copy(cam.quaternion);
    },
  };
});

// ---------------------------------------------------------------- crisp impact star burst
vfx.add("burst", (p, seed) => {
  const start = p.start ?? 0, dur = p.dur ?? 14, size = (p.size ?? 5) * 0.52, gain = (p.gain ?? 1.6) * 0.85;
  const g = new THREE.Group();
  g.position.set(...((p.pos ?? [0, 5, 0]) as [number, number, number]));
  const core = new THREE.Sprite(additiveSprite(starTex(seed), p.color ?? "#fff2b4", gain));
  const hot = new THREE.Sprite(additiveSprite(disc(), "#ffffff", gain * 1.1));
  g.add(core, hot);
  g.renderOrder = 800;
  core.renderOrder = 801; hot.renderOrder = 802;
  return {
    object: g,
    update: (f) => {
      const u = (f - start) / dur;
      if (u < 0 || u > 1) { g.visible = false; return; }
      g.visible = true;
      const e = 1 - Math.pow(1 - u, 3), k = (0.35 + 0.65 * e) * size;
      core.scale.setScalar(k * 1.15);
      hot.scale.setScalar(k * 0.55);
      core.material.opacity = (1 - u) * (p.opacity ?? 1) * 0.9;
      hot.material.opacity = (1 - u) * 0.75;
      core.material.rotation = Math.floor(f / 2) * 0.7 + seed;
    },
  };
});

// ---------------------------------------------------------------- dust puffs near the ground
vfx.add("dust", (p, seed) => {
  const start = p.start ?? 0, dur = p.dur ?? 26, n = p.count ?? 14, spread = p.spread ?? 2.6, rise = p.rise ?? 1.5, size = p.size ?? 0.9;
  const at: [number, number, number] = p.pos ?? [0, 0.2, 0];
  const g = new THREE.Group();
  g.position.set(...at);
  const puffs = Array.from({ length: n }, (_, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: disc(), color: new THREE.Color(p.color ?? "#f0e4cf"), transparent: true, opacity: 0, depthWrite: false, fog: false }));
    g.add(s);
    return { s, a: hash01(i * 3 + 1, seed) * Math.PI * 2, sp: 0.4 + hash01(i * 3 + 2, seed), sz: 0.55 + hash01(i * 3 + 3, seed) * 0.8, delay: hash01(i * 7 + 5, seed) * 0.25 };
  });
  return {
    object: g,
    update: (f) => {
      for (const q of puffs) {
        const u = (f - start) / dur - q.delay;
        if (u < 0 || u > 1) { q.s.visible = false; continue; }
        q.s.visible = true;
        const e = 1 - Math.pow(1 - u, 2);
        const rad = spread * q.sp * (0.15 + 0.85 * e);
        q.s.position.set(Math.cos(q.a) * rad, 0.15 + rise * q.sp * e, Math.sin(q.a) * rad);
        q.s.scale.setScalar(size * q.sz * (0.55 + 0.9 * e));
        q.s.material.opacity = Math.sin(Math.PI * Math.min(1, u * 1.15)) * (p.opacity ?? 0.62);
      }
    },
  };
});

// ---------------------------------------------------------------- big floating number / word in 3D
const textCache = new Map<string, THREE.CanvasTexture>();
const textTex = (text: string, color: string, glow: string, dimSecond: boolean) => {
  const key = text + "|" + color + "|" + glow + "|" + dimSecond;
  const hit = textCache.get(key);
  if (hit) return hit;
  const W = 640, H = 320, c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d")!;
  g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `900 ${text.length > 3 ? 146 : text.length > 2 ? 180 : 216}px "CaptionFont", "Arial Black", sans-serif`;
  g.lineJoin = "round";
  g.shadowColor = glow; g.shadowBlur = 36;
  g.lineWidth = 30; g.strokeStyle = "rgba(10,6,18,0.95)";
  g.strokeText(text, W / 2, H / 2 + 6);
  g.shadowBlur = 16; g.fillStyle = color;
  g.fillText(text, W / 2, H / 2 + 6);
  if (dimSecond && text.length >= 2) {
    g.shadowBlur = 0;
    g.globalCompositeOperation = "source-over";
    g.fillStyle = "rgba(24,10,28,0.78)";
    g.fillText(text[text.length - 1], W * 0.72, H / 2 + 6);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  textCache.set(key, t);
  return t;
};
vfx.add("number", (p) => {
  const text = String(p.text ?? "-1"), color = p.color ?? "#ff5160", glow = p.glow ?? "#ff2038";
  const size = p.size ?? 3.4, start = p.start ?? 0, jitter = !!p.jitter, flicker = p.flicker ?? 0;
  const mat = new THREE.SpriteMaterial({ map: textTex(text, color, glow, !!p.dimSecond), transparent: true, depthTest: false, depthWrite: false, fog: false, toneMapped: false });
  const s = new THREE.Sprite(mat);
  s.position.set(...((p.pos ?? [0, 7, 0]) as [number, number, number]));
  s.scale.set(size * 2, size, 1);
  s.renderOrder = 850;
  const baseX = s.position.x;
  return {
    object: s,
    update: (f) => {
      const u = (f - start) / 7;
      if (u < 0) { s.visible = false; return; }
      s.visible = true;
      const pop = u >= 1 ? 1 : Math.sin(Math.min(1, u) * Math.PI * 0.5);
      const sc = 0.75 + 0.25 * pop;
      const pulse = 1 + 0.03 * Math.sin(f / 5 + (p.pulse ?? 0));
      s.scale.set(size * 2 * sc * pulse, size * sc * pulse, 1);
      if (jitter) s.position.x = baseX + (hash01(Math.floor(f / 2) * 17 + 3, 41) - 0.5) * 0.28;
      const fl = flicker ? Math.abs(Math.sin(f * 0.7 + 0.3)) : 1;
      mat.opacity = (p.opacity ?? 1) * Math.max(0.25, fl);
      mat.rotation = (p.rotate ?? 0) * Math.PI / 180 + (jitter ? (hash01(Math.floor(f / 2), 91) - 0.5) * 0.04 : 0);
    },
  };
});

// ---------------------------------------------------------------- energy arcs / orbiting sparks
vfx.add("energy", (p, seed) => {
  const r = p.radius ?? 2.4, color = p.color ?? "#ffe27a", n = p.n ?? 8, start = p.start ?? -1000;
  const at: [number, number, number] = p.pos ?? [0, 5, 0];
  const g = new THREE.Group();
  g.position.set(...at);
  const ringMat = additiveSprite(ringTex(1), color, 0.55);
  const ring = new THREE.Sprite(ringMat);
  ring.scale.setScalar(r * 1.55);
  g.add(ring);
  const sparks = Array.from({ length: n }, (_, i) => {
    const s = new THREE.Sprite(additiveSprite(starTex(i), color, 1.2));
    s.scale.setScalar(0.28 + 0.2 * hash01(i + 17, seed));
    g.add(s);
    return { s, i };
  });
  const halo = new THREE.Sprite(additiveSprite(disc(), color, 0.22));
  halo.scale.setScalar(r * 2.0);
  g.add(halo);
  return {
    object: g,
    update: (f) => {
      if (f < start) { g.visible = false; return; }
      g.visible = true;
      const t = f * 0.11 + seed;
      ringMat.rotation = t * 0.7;
      sparks.forEach(({ s, i }) => {
        const a = (i / n) * Math.PI * 2 + t;
        const rr = r * (0.9 + 0.18 * Math.sin(f * 0.3 + i));
        s.position.set(Math.cos(a) * rr, Math.sin(a * 1.7 + i) * rr * 0.35, Math.sin(a) * rr * 0.65);
        s.material.rotation = f * 0.2 + i;
        s.material.opacity = 0.65 + 0.35 * Math.abs(Math.sin(f * 0.25 + i));
      });
      halo.material.opacity = 0.1 + 0.06 * Math.abs(Math.sin(f * 0.16 + seed));
    },
  };
});

// ---------------------------------------------------------------- picnic table (lifted / flipped)
vfx.add("picnicTable", (p) => {
  const g = new THREE.Group();
  const lift = p.lift ?? 0, flip = p.flip ?? 0, broken = p.broken ?? 0;
  g.position.set(...((p.pos ?? [2.2, 0, 0]) as [number, number, number]));
  g.rotation.y = ((p.rot ?? 0) * Math.PI) / 180;
  const body = new THREE.Group();
  g.add(body);
  const wood = new THREE.MeshStandardMaterial({ color: "#b8864e", roughness: 0.75 });
  const woodDark = new THREE.MeshStandardMaterial({ color: "#7a5530", roughness: 0.85 });
  const add = (w: number, h: number, d: number, x: number, y: number, z: number, m: THREE.Material = wood, parent: THREE.Group = body) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    mesh.position.set(x, y, z); mesh.castShadow = mesh.receiveShadow = true; parent.add(mesh); return mesh;
  };
  add(3.4, 0.24, 1.5, 0, 2.1, 0); // top
  add(3.4, 0.2, 0.55, 0, 1.25, 1.15); // front bench
  add(3.4, 0.2, 0.55, 0, 1.25, -1.15); // back bench
  for (const sx of [-1.25, 1.25]) {
    const legA = add(0.22, 2.1, 0.22, sx, 1.05, 0.6, woodDark);
    legA.rotation.x = 0.32;
    const legB = add(0.22, 2.1, 0.22, sx, 1.05, -0.6, woodDark);
    legB.rotation.x = -0.32;
    add(0.2, 0.2, 1.7, sx, 1.25, 0, woodDark);
  }
  body.position.y = lift * 2.6;
  body.rotation.z = flip * 2.2;
  body.rotation.x = flip * 0.7;
  g.rotation.z = flip * -0.35;
  if (broken > 0) {
    body.position.y -= broken * 0.25;
    body.rotation.z += broken * 0.35;
  }
  return { object: g, update: () => {} };
});

// ---------------------------------------------------------------- punch bag (hanging / heavier / bolted)
vfx.add("punchbag", (p) => {
  const g = new THREE.Group();
  const drop = p.drop ?? 0, stretch = p.stretch ?? 0, bolts = p.bolts ?? 0;
  const [x, z] = (p.pos ?? [2.4, 0.2]) as [number, number];
  g.position.set(x, 0, z);
  const bag = new THREE.Group();
  g.add(bag);
  const red = new THREE.MeshStandardMaterial({ color: p.color ?? "#a8202c", roughness: 0.62 });
  const redDark = new THREE.MeshStandardMaterial({ color: "#6e121c", roughness: 0.7 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: "#2a2430", roughness: 0.8 });
  const bagH = 3.3 + stretch * 0.6;
  const bagBottom = 2.0 - drop;
  const bagTop = bagBottom + bagH;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.78, bagH, 18), red);
  body.position.y = bagBottom + bagH / 2;
  body.castShadow = body.receiveShadow = true;
  bag.add(body);
  for (const y of [bagBottom + bagH * 0.18, bagTop - bagH * 0.18]) {
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.22, 18), redDark);
    band.position.y = y; band.castShadow = true; bag.add(band);
  }
  const capBot = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.72, 0.18, 18), redDark);
  capBot.position.y = bagBottom + 0.05; bag.add(capBot);
  const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.2, 18), redDark);
  capTop.position.y = bagTop - 0.02; bag.add(capTop);
  const ropeLen = Math.max(0.8, 12.5 - bagTop);
  const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, ropeLen, 8), ropeMat);
  rope.position.y = bagTop + ropeLen / 2; g.add(rope);
  // bolts plate
  if (bolts > 0) {
    const plate = new THREE.Group();
    g.add(plate);
    const steel = new THREE.MeshStandardMaterial({ color: "#4a4e5a", roughness: 0.4, metalness: 0.6 });
    const discPlate = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.5, 0.16, 20), steel);
    discPlate.position.y = 0.08; discPlate.receiveShadow = true; plate.add(discPlate);
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + Math.PI / 4;
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.42, 8), steel);
      b.position.set(Math.cos(a) * 1.05, 0.28, Math.sin(a) * 1.05); b.castShadow = true; plate.add(b);
      const nut = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.36), steel);
      nut.position.set(Math.cos(a) * 1.05, 0.5, Math.sin(a) * 1.05); plate.add(nut);
    }
    plate.visible = bolts >= 0.5;
  }
  // cracks on the floor when heavy
  if ((p.cracks ?? 0) > 0) {
    const cm = new THREE.MeshBasicMaterial({ color: "#17111a", transparent: true, opacity: 0.75 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3;
      const cr = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.02, 0.09), cm);
      cr.position.set(Math.cos(a) * 0.95, 0.03, Math.sin(a) * 0.95);
      cr.rotation.y = -a;
      g.add(cr);
    }
  }
  const swing = p.swing ?? 0;
  return {
    object: g,
    update: (f) => {
      const a = ((swing * Math.sin(f / 9)) * Math.PI) / 180;
      bag.rotation.z = a;
      rope.rotation.z = a * 0.4;
    },
  };
});

// ---------------------------------------------------------------- foam dodgeball
vfx.add("dodgeball", (p) => {
  const g = new THREE.Group();
  const r = p.radius ?? 1.35;
  const [x, z] = (p.pos ?? [1.2, 0.2]) as [number, number];
  g.position.set(x, 0, z);
  const mat = new THREE.MeshStandardMaterial({ color: p.color ?? "#ff8b57", roughness: 0.95 });
  const dark = new THREE.MeshStandardMaterial({ color: "#d95a34", roughness: 0.9 });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 20), mat);
  ball.position.y = r * 0.92;
  ball.scale.set(1, (p.dent ? 0.86 : 0.95), 1);
  ball.castShadow = ball.receiveShadow = true;
  g.add(ball);
  for (let i = 0; i < 3; i++) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(r * 1.002, r * 0.045, 8, 40), dark);
    band.position.y = r * 0.92;
    band.rotation.set(Math.PI / 2 + (i - 1) * 0.62, i * 0.7, 0);
    g.add(band);
  }
  const mat2 = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.05, r * 1.12, 0.12, 24), new THREE.MeshStandardMaterial({ color: "#4a2b20", roughness: 0.95 }));
  mat2.position.y = 0.06; mat2.receiveShadow = true; g.add(mat2);
  if (p.tap) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: disc(), color: "#ffd75e", transparent: true, opacity: 0.95, depthWrite: false, depthTest: false, fog: false }));
    s.position.set(-r * 0.72, r * 1.05, r * 0.9); s.scale.setScalar(r * 0.7); g.add(s);
    const s2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: disc(), color: "#8a3a2a", transparent: true, opacity: 0.75, depthWrite: false, fog: false }));
    s2.position.set(-r * 0.72, r * 1.05, r * 0.92); s2.scale.setScalar(r * 0.42); g.add(s2);
  }
  return { object: g, update: () => {} };
});

// ---------------------------------------------------------------- golden bell
vfx.add("bell", (p) => {
  const g = new THREE.Group();
  g.position.set(...((p.pos ?? [0, 7.5, -1]) as [number, number, number]));
  const s = p.size ?? 1.0;
  const gold = new THREE.MeshStandardMaterial({ color: "#f2b93d", roughness: 0.35, metalness: 0.55 });
  const dark = new THREE.MeshStandardMaterial({ color: "#c98a24", roughness: 0.45, metalness: 0.5 });
  const prof: [number, number][] = [[0, -1.7], [1.25, -1.7], [1.45, -1.62], [1.42, -1.48], [1.15, -1.35], [0.95, -0.85], [0.72, -0.2], [0.4, 0.25], [0.2, 0.38], [0.2, 0.62], [0, 0.62]];
  const bell = new THREE.Group();
  const shell = new THREE.Mesh(new THREE.LatheGeometry(prof.map(([a, b]) => new THREE.Vector2(a * s, b * s)), 28), gold);
  shell.castShadow = true; bell.add(shell);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.28 * s, 0.12 * s, 8, 28), dark);
  rim.rotation.x = Math.PI / 2; rim.position.y = -1.68 * s; bell.add(rim);
  const clap = new THREE.Mesh(new THREE.SphereGeometry(0.3 * s, 14, 10), dark);
  clap.position.y = -1.78 * s; clap.scale.y = 0.85; bell.add(clap);
  const loop = new THREE.Mesh(new THREE.TorusGeometry(0.28 * s, 0.08 * s, 8, 16), dark);
  loop.position.y = 0.8 * s; bell.add(loop);
  const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 4 * s, 6), dark);
  rope.position.y = 3.8 * s; g.add(rope);
  g.add(bell);
  const halo = new THREE.Sprite(additiveSprite(disc(), "#ffd75e", 0.35));
  halo.scale.setScalar(6 * s); g.add(halo);
  return {
    object: g,
    update: (f) => {
      const amt = p.ring ?? 1;
      bell.rotation.z = Math.sin(f * 1.35) * 0.2 * amt;
      bell.position.x = Math.sin(f * 1.35) * 0.15 * amt;
    },
  };
});

// ---------------------------------------------------------------- red minus sign (split / peel)
vfx.add("minus", (p) => {
  const g = new THREE.Group();
  g.position.set(...((p.pos ?? [0, 6.2, -1]) as [number, number, number]));
  const size = p.size ?? 1.6;
  g.scale.setScalar(size);
  const start = p.start ?? 0, dur = p.dur ?? 30;
  const left = new THREE.Group(), right = new THREE.Group();
  g.add(left, right);
  const red = new THREE.MeshStandardMaterial({ color: "#ff4757", emissive: "#ff2038", emissiveIntensity: 0.7, roughness: 0.35 });
  const lightRed = new THREE.MeshStandardMaterial({ color: "#ffb3bd", emissive: "#ff6b7c", emissiveIntensity: 0.5, roughness: 0.4 });
  const mkHalf = (side: -1 | 1, parent: THREE.Group) => {
    const main = new THREE.Mesh(new THREE.BoxGeometry(1.88, 1.0, 0.42), red);
    main.position.x = side * 1.02; main.castShadow = true; parent.add(main);
    const hi = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.16, 0.46), lightRed);
    hi.position.set(side * 1.05, 0.3, 0); parent.add(hi);
    const lo = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.14, 0.46), new THREE.MeshStandardMaterial({ color: "#9a1428", roughness: 0.5 }));
    lo.position.set(side * 1.05, -0.32, 0); parent.add(lo);
  };
  mkHalf(-1, left); mkHalf(1, right);
  const halo = new THREE.Sprite(additiveSprite(disc(), "#ff3048", 0.5));
  halo.scale.set(8, 5, 1); halo.position.z = -0.6; g.add(halo);
  // growing light leak behind the seam
  const seam = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshBasicMaterial({ color: "#fffbe8", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false }));
  seam.position.z = -0.5; g.add(seam);
  return {
    object: g,
    update: (f) => {
      const u = (f - start) / dur;
      const split = range01(p.split, u, 0), peel = range01(p.peel, u, 0);
      g.rotation.y = ((p.rot ?? 0) * Math.PI) / 180;
      const gap = split * 0.42;
      left.position.set(-gap, -peel * 0.3, 0);
      right.position.set(gap, -peel * 0.3, 0);
      left.rotation.z = -peel * 0.55; right.rotation.z = peel * 0.55;
      left.visible = right.visible = peel < 0.92;
      halo.material.opacity = 0.45 + 0.3 * split;
      seam.material.opacity = Math.min(1, peel * 1.4) * 0.95 + split * 0.15;
      seam.scale.set(1, 0.4 + peel * 2.2 + split * 0.4, 1);
    },
  };
});

// ---------------------------------------------------------------- glowing white symbol
let symbolTex: THREE.Texture | null = null;
const makeSymbolTex = () => {
  if (symbolTex) return symbolTex;
  const W = 768, H = 768, c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d")!;
  g.translate(W / 2, H / 2);
  const white = "#fffdf2", gold = "#ffe27a";
  // halo
  const bg = g.createRadialGradient(0, 0, 20, 0, 0, 380);
  bg.addColorStop(0, "rgba(255,250,220,0.26)"); bg.addColorStop(0.55, "rgba(255,240,180,0.1)"); bg.addColorStop(1, "rgba(255,240,180,0)");
  g.fillStyle = bg; g.beginPath(); g.arc(0, 0, 380, 0, Math.PI * 2); g.fill();
  g.shadowColor = "#fff6d0"; g.shadowBlur = 16;
  g.lineJoin = "round"; g.lineCap = "round";
  // outer circles
  g.strokeStyle = white; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, 300, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = gold; g.lineWidth = 6; g.setLineDash([30, 18]); g.beginPath(); g.arc(0, 0, 272, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
  // diamond
  g.strokeStyle = white; g.lineWidth = 10; g.beginPath(); g.moveTo(0, -330); g.lineTo(242, 0); g.lineTo(0, 330); g.lineTo(-242, 0); g.closePath(); g.stroke();
  // eye with a numeral one
  g.fillStyle = "#221a4a"; g.strokeStyle = white; g.lineWidth = 10;
  g.beginPath(); g.moveTo(0, -184); g.quadraticCurveTo(112, -74, 0, 54); g.quadraticCurveTo(-112, -74, 0, -184); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = gold; g.beginPath(); g.arc(0, -66, 40, 0, Math.PI * 2); g.fill(); g.stroke();
  g.fillStyle = "#221a4a"; g.beginPath(); g.ellipse(0, -66, 12, 29, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = white; g.beginPath(); g.arc(-11, -78, 8, 0, Math.PI * 2); g.fill();
  // spine + split minus serifs
  g.strokeStyle = white; g.lineWidth = 14;
  g.beginPath(); g.moveTo(0, -312); g.lineTo(0, 312); g.stroke();
  g.beginPath(); g.moveTo(-62, 312); g.lineTo(62, 312); g.moveTo(0, -312); g.lineTo(-44, -248); g.stroke();
  g.strokeStyle = gold; g.lineWidth = 14;
  g.beginPath(); g.moveTo(-92, 96); g.lineTo(-28, 96); g.moveTo(28, 96); g.lineTo(92, 96); g.stroke();
  // orbiting marks
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.fillStyle = i % 2 ? gold : white;
    g.beginPath(); g.arc(Math.cos(a) * 352, Math.sin(a) * 352, 12, 0, Math.PI * 2); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  symbolTex = t;
  return t;
};
vfx.add("symbol", (p) => {
  const g = new THREE.Group();
  const at: [number, number, number] = p.pos ?? [0, 7, -2];
  g.position.set(...at);
  const size = p.size ?? 5.2, start = p.start ?? -1000;
  const mat = new THREE.SpriteMaterial({ map: makeSymbolTex(), transparent: true, depthTest: false, depthWrite: false, fog: false, toneMapped: false });
  const s = new THREE.Sprite(mat);
  s.scale.set(size, size, 1); s.renderOrder = 860;
  const halo = new THREE.Sprite(additiveSprite(disc(), "#fff4c8", 0.2));
  halo.scale.setScalar(size * 1.55); halo.renderOrder = 855;
  const ringA = new THREE.Sprite(additiveSprite(ringTex(0), "#fffbe8", 0.42));
  ringA.scale.setScalar(size * 1.3); ringA.renderOrder = 857;
  const ringB = new THREE.Sprite(additiveSprite(ringTex(1), "#ffe27a", 0.38));
  ringB.scale.setScalar(size * 1.08); ringB.renderOrder = 858;
  g.add(halo, ringA, ringB, s);
  return {
    object: g,
    update: (f) => {
      const u = (f - start) / 10;
      if (u < 0) { g.visible = false; return; }
      g.visible = true;
      const pop = u >= 1 ? 1 : Math.sin(Math.min(1, u) * Math.PI * 0.5);
      const pulse = 1 + 0.03 * Math.sin(f / 8);
      const sc = (0.6 + 0.4 * pop) * pulse * (p.scale ?? 1);
      s.scale.set(size * sc, size * sc, 1);
      halo.scale.setScalar(size * 1.55 * sc);
      ringA.scale.setScalar(size * 1.3 * sc);
      ringB.scale.setScalar(size * 1.08 * sc);
      mat.rotation = ((p.rotate ?? 0) * Math.PI) / 180 + Math.sin(f / 18) * 0.07;
      ringA.material.rotation = f * 0.012;
      ringB.material.rotation = -f * 0.02;
      halo.material.opacity = 0.12 + 0.06 * Math.abs(Math.sin(f / 6));
    },
  };
});

// ---------------------------------------------------------------- skylight (glass pane + frame + falling shards)
vfx.add("skylight", (p, seed) => {
  const g = new THREE.Group();
  const at: [number, number, number] = p.pos ?? [0, 6.4, -1.5];
  g.position.set(...at);
  const w = p.width ?? 4.2, h = p.height ?? 2.8, crash = p.crash ?? 4;
  const frameMat = new THREE.MeshStandardMaterial({ color: "#c8ccd6", roughness: 0.35, metalness: 0.65 });
  const addBar = (bw: number, bh: number, x: number, y: number) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.22), frameMat);
    m.position.set(x, y, 0); g.add(m);
  };
  addBar(w + 0.4, 0.2, 0, h / 2); addBar(w + 0.4, 0.2, 0, -h / 2);
  addBar(0.2, h, -w / 2, 0); addBar(0.2, h, w / 2, 0);
  addBar(0.12, h, 0, 0); addBar(w, 0.12, 0, 0);
  const glassMat = new THREE.MeshStandardMaterial({ color: "#bfe6ff", transparent: true, opacity: 0.42, roughness: 0.1, metalness: 0.1, side: THREE.DoubleSide });
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glassMat);
  glass.position.z = 0.02; g.add(glass);
  const shardMat = new THREE.MeshBasicMaterial({ color: "#d6f3ff", transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, fog: false });
  const shards = Array.from({ length: 22 }, (_, i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.45 + hash01(i * 5 + 1, seed) * 0.5, 0.35 + hash01(i * 5 + 2, seed) * 0.45), shardMat.clone());
    m.visible = false; g.add(m);
    return { m, a: hash01(i * 5 + 3, seed) * Math.PI * 2, sp: 0.6 + hash01(i * 5 + 4, seed), up: 0.4 + hash01(i * 5 + 5, seed), spin: 2 + hash01(i * 7, seed) * 4 };
  });
  return {
    object: g,
    update: (f) => {
      const u = f - crash;
      glass.visible = u < 0;
      glassMat.opacity = u < 0 ? 0.42 : 0;
      if (u < 0) { for (const s of shards) s.m.visible = false; return; }
      const t = Math.min(1, u / 26);
      for (const q of shards) {
        q.m.visible = t < 1;
        const dist = q.sp * (0.5 + 5.5 * t);
        q.m.position.set(Math.cos(q.a) * dist, Math.sin(q.a) * dist * 0.65 + q.up * u * 0.12 - 3.2 * t * t, 0.2 + Math.sin(q.a) * dist * 0.3);
        q.m.rotation.set(u * 0.17 * q.spin, u * 0.11 * q.spin, q.a);
        q.m.material.opacity = (1 - t) * 0.9;
      }
    },
  };
});

export const registerStoryVfx = () => {
  // effects register at import time above
};
