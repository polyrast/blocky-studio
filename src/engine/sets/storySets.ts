// 3D maps for Negative One: Roblox-style town with bakery and fences, cozy bedroom,
// sewer cave, colosseum arena, school gym, locker hallway and school rooftop with sirens.
import * as THREE from "three";
import { rng } from "../core/rng";
import { makeCanvas, noiseCanvas, toTexture } from "../tex/textures";
import { fieldFromCanvas, reliefMaterial, rubbleMaterial } from "../tex/relief";
import { vfx, type Vfx } from "../vfx";

const shadowed = <T extends THREE.Object3D>(o: T): T => { o.traverse((c) => { c.castShadow = true; c.receiveShadow = true; }); return o; };
const std = (color: string, o: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, ...o });
const box = (w: number, h: number, d: number, mat: THREE.Material | THREE.Material[], x: number, y: number, z: number, parent: THREE.Object3D) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
};
const labelTexture = (lines: string[], fg: string, bg: string, w = 512, h = 192, border = "rgba(0,0,0,0)", font = 92) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d")!;
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  if (border !== "rgba(0,0,0,0)") { g.strokeStyle = border; g.lineWidth = Math.max(8, h * 0.07); g.strokeRect(4, 4, w - 8, h - 8); }
  g.textAlign = "center"; g.textBaseline = "middle";
  const lh = h / lines.length;
  lines.forEach((l, i) => {
    g.font = `900 ${Math.min(font, 900 / Math.max(4, l.length) * 5.2)}px "CaptionFont", "Arial Black", sans-serif`;
    g.lineJoin = "round"; g.lineWidth = 10; g.strokeStyle = "rgba(16,10,8,0.55)";
    g.strokeText(l, w / 2, lh * i + lh * 0.54);
    g.fillStyle = fg; g.fillText(l, w / 2, lh * i + lh * 0.54);
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
const skyPaneTexture = (top = "#8fb8ea", mid = "#cfe4f7", bottom = "#e8d8bc") => {
  const c = document.createElement("canvas"); c.width = 64; c.height = 128;
  const g = c.getContext("2d")!; const grd = g.createLinearGradient(0, 0, 0, 128);
  grd.addColorStop(0, top); grd.addColorStop(0.62, mid); grd.addColorStop(0.64, bottom); grd.addColorStop(1, "#b8a588");
  g.fillStyle = grd; g.fillRect(0, 0, 64, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};

// ================================================================ TOWN + BAKERY
export const buildTownBakery = (scene: THREE.Scene, p: Record<string, unknown>, seed: number): Vfx[] => {
  const r = rng(seed + 11);
  const cob = rubbleMaterial({ seed: seed + 3, light: "#c9a67e", dark: "#967253", mortar: "#5a4232", repeat: [28, 28], size: 512, cells: 14, aspect: 1.5, joint: 0.11, strength: 2.1, variation: 1.15 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), cob.material);
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  const house = (x: number, z: number, w: number, d: number, h: number, wall: string, wallDark: string, roof: string, rotY = 0, lit = 0.7) => {
    const g = new THREE.Group();
    const wallC = noiseCanvas({ size: 512, seed: Math.floor(x * 7 + z * 3 + 40), dark: wallDark, light: wall, baseCells: 18, octaves: 4, contrast: 1.25, grain: 0.35 });
    const wallMat = new THREE.MeshStandardMaterial({ map: toTexture(wallC, [Math.max(1, Math.round(w / 6)), Math.max(1, Math.round(h / 6))]), roughness: 0.92 });
    const body = box(w, h, d, wallMat, 0, h / 2, 0, g);
    body.castShadow = true; body.receiveShadow = true;
    // roof: four-sided hip roof + chimney
    const roofMesh = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.72, 4.2, 4), std(roof, { roughness: 0.85 }));
    roofMesh.position.y = h + 2.1; roofMesh.rotation.y = Math.PI / 4; roofMesh.castShadow = true; g.add(roofMesh);
    box(1.2, 2.6, 1.2, std("#6f5a4c"), (r() - 0.5) * w * 0.4, h + 3.4, (r() - 0.5) * d * 0.3, g);
    // trim band
    box(w + 0.25, 0.4, d + 0.25, std("#e8dbc4"), 0, h - 0.2, 0, g);
    // front (+Z) windows and door
    const winMat = () => new THREE.MeshStandardMaterial({ color: r() < lit ? "#ffd88a" : "#2c2e3e", emissive: r() < lit ? "#ffb85c" : "#000000", emissiveIntensity: r() < lit ? 0.55 : 0, roughness: 0.35 });
    const cols = Math.max(2, Math.floor(w / 3.6));
    for (let i = 0; i < cols; i++) {
      const wx = -w / 2 + (i + 0.5) * (w / cols);
      for (let row = 0; row < 2; row++) {
        const wy = h * (row === 0 ? 0.38 : 0.72);
        const frame = box(1.85, 2.15, 0.16, std("#f0e8d8"), wx, wy, d / 2 + 0.06, g);
        void frame;
        box(1.4, 1.7, 0.18, winMat(), wx, wy, d / 2 + 0.12, g);
        box(0.1, 1.7, 0.2, std("#e0d4bc"), wx, wy, d / 2 + 0.14, g);
        box(1.4, 0.1, 0.2, std("#e0d4bc"), wx, wy, d / 2 + 0.14, g);
      }
    }
    box(1.7, 3.0, 0.22, std("#5a3c2a"), w * 0.22, 1.5, d / 2 + 0.12, g);
    const doorKnob = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), std("#e8c45c", { metalness: 0.5, roughness: 0.4 }));
    doorKnob.position.set(w * 0.22 + 0.45, 1.6, d / 2 + 0.26); g.add(doorKnob);
    g.position.set(x, 0, z); g.rotation.y = rotY;
    scene.add(shadowed(g)); return g;
  };

  // back row and flanking town houses
  house(-8.2, -22, 10.5, 8, 12.5, "#e6cfa6", "#bfa576", "#9a4a40", 0);
  house(1.8, -24.5, 9, 8, 14, "#d9c6b2", "#a9927c", "#5a6e86", 0);
  house(10.6, -21.5, 9.5, 8, 11.5, "#e3c59c", "#b79770", "#8a4038", 0);
  house(-14.6, -8.5, 11, 9, 11, "#dcc8ae", "#ad9980", "#7a4a40", Math.PI / 2, 0.5);
  house(15.2, -9.5, 11, 9, 10.5, "#e2cfb2", "#b49c7e", "#7a5a44", -Math.PI / 2, 0.5);

  // ---- bakery storefront
  const bake = new THREE.Group();
  const cream = noiseCanvas({ size: 512, seed: seed + 20, dark: "#d9b98a", light: "#f5e2be", baseCells: 12, octaves: 4, contrast: 1.15, grain: 0.25 });
  const plaster = new THREE.MeshStandardMaterial({ map: toTexture(cream, [2, 2]), roughness: 0.92 });
  box(12.5, 8.6, 8.2, plaster, 0, 4.3, 0, bake);
  // timber frame
  for (const sx of [-6.0, 0, 6.0]) box(0.42, 8.6, 0.5, std("#5a3a24", { roughness: 0.8 }), sx, 4.3, 4.12, bake);
  box(12.5, 0.45, 0.5, std("#5a3a24", { roughness: 0.8 }), 0, 8.5, 4.12, bake);
  // roof
  const roofM = new THREE.Mesh(new THREE.ConeGeometry(9.2, 4.4, 4), std("#8a3c34", { roughness: 0.85 }));
  roofM.position.y = 10.8; roofM.rotation.y = Math.PI / 4; roofM.castShadow = true; bake.add(roofM);
  // chimney
  box(1.2, 3.2, 1.2, std("#8a6a56"), -4.6, 11.8, -1.2, bake);
  // striped awning
  const awn = new THREE.Group();
  for (let i = 0; i < 14; i++) {
    const slat = box(0.9, 0.12, 2.6, std(i % 2 ? "#f2eadc" : "#c33a32"), -6.0 + i * 0.92, 5.55, 5.2, awn);
    slat.rotation.x = 0.34;
  }
  box(12.8, 0.3, 0.3, std("#5a3a24"), 0, 5.2, 6.35, awn);
  bake.add(awn);
  // sign board
  const signMat = new THREE.MeshStandardMaterial({ map: labelTexture(["BAKERY"], "#fff4d8", "#5a3220", 640, 180, "#e8c45c", 120), roughness: 0.8 });
  box(6.6, 1.5, 0.22, signMat, 0, 7.15, 4.26, bake);
  // display window with warm light and bread
  const winMat = new THREE.MeshStandardMaterial({ map: skyPaneTexture("#ffd98a", "#ffe6b0", "#c98d54"), emissive: "#ffb85c", emissiveIntensity: 0.55, roughness: 0.3 });
  box(5.2, 2.6, 0.16, winMat, -2.8, 3.55, 4.14, bake);
  box(5.7, 0.24, 0.42, std("#5a3a24"), -2.8, 2.2, 4.28, bake);
  box(5.7, 0.24, 0.42, std("#5a3a24"), -2.8, 4.92, 4.28, bake);
  box(0.22, 2.9, 0.42, std("#5a3a24"), -5.5, 3.55, 4.28, bake);
  box(0.22, 2.9, 0.42, std("#5a3a24"), -0.1, 3.55, 4.28, bake);
  const breadM = std("#c98a3a", { roughness: 0.8 });
  for (let i = 0; i < 6; i++) {
    const loaf = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), breadM);
    loaf.scale.set(1.5, 0.62, 0.75); loaf.position.set(-4.9 + i * 0.8, 2.55, 4.32); loaf.castShadow = true; bake.add(loaf);
  }
  // door
  box(2.2, 3.8, 0.22, std("#6a4128"), 3.4, 1.9, 4.16, bake);
  box(1.5, 2.4, 0.12, std("#9ad0e8", { emissive: "#3a8aa8", emissiveIntensity: 0.25, roughness: 0.2 }), 3.4, 2.2, 4.3, bake);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), std("#e8c45c", { metalness: 0.5, roughness: 0.35 }));
  knob.position.set(2.55, 1.7, 4.32); bake.add(knob);
  // upper windows
  for (const wx of [-4.4, -1.4, 1.5, 4.4]) {
    box(1.5, 1.7, 0.16, std("#f0e4cc"), wx, 6.85, 4.14, bake);
    box(1.1, 1.3, 0.18, std("#3a3f56", { roughness: 0.3 }), wx, 6.85, 4.2, bake);
  }
  // flower boxes
  for (const wx of [-4.2, -1.2]) {
    box(2.4, 0.45, 0.55, std("#6a4128"), wx, 2.05, 4.4, bake);
    for (let k = 0; k < 5; k++) { const fl = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), std(k % 2 ? "#e85a6a" : "#ffd75e")); fl.position.set(wx - 0.9 + k * 0.45, 2.42, 4.48); bake.add(fl); }
  }
  bake.position.set(4.6, 0, -13.2);
  scene.add(shadowed(bake));

  // wooden picket fences
  const fenceMat = std("#b58a58", { roughness: 0.9 });
  const fence = (x0: number, x1: number, z: number) => {
    const g = new THREE.Group();
    const n = Math.round((x1 - x0) / 0.62);
    for (let i = 0; i <= n; i++) {
      const px = x0 + ((x1 - x0) * i) / n;
      box(0.26, 1.7, 0.14, fenceMat, px, 0.85, 0, g);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.26, 4), fenceMat); tip.position.set(px, 1.83, 0); tip.rotation.y = Math.PI / 4; g.add(tip);
    }
    box(x1 - x0, 0.18, 0.12, fenceMat, (x0 + x1) / 2, 0.5, 0.06, g);
    box(x1 - x0, 0.18, 0.12, fenceMat, (x0 + x1) / 2, 1.25, 0.06, g);
    g.position.z = z; scene.add(shadowed(g));
  };
  fence(-11.5, -6.2, -1.2); fence(11.4, 16.2, -1.6); fence(-3.4, -1.4, -6.6);

  // trees
  const tree = (x: number, z: number, s: number) => {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.45 * s, 0.62 * s, 3.2 * s, 8), std("#6e4a32"));
    trunk.position.y = 1.6 * s; g.add(trunk);
    for (const [dx, dy, dz, rr] of [[0, 4.2, 0, 2.0], [-1.2, 5.2, 0.2, 1.5], [1.15, 5.0, -0.2, 1.6], [0.2, 6.0, 0.3, 1.35]] as const) {
      const leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(rr * s, 1), std("#4f8a4e", { roughness: 0.95 }));
      leaf.position.set(dx * s, dy * s, dz * s); g.add(leaf);
    }
    g.position.set(x, 0, z); scene.add(shadowed(g));
  };
  tree(-10.2, -3.6, 1.15); tree(12.2, -5.2, 1.0); tree(-2.6, -8.4, 0.85);

  // street lamps
  for (const [x, z] of [[-6.2, 2.2], [10.8, 1.8], [1.2, -7.2]] as const) {
    const g = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 5.4, 8), std("#2c2a30", { metalness: 0.4, roughness: 0.5 })); pole.position.y = 2.7; g.add(pole);
    const lamp = box(0.72, 0.72, 0.72, new THREE.MeshStandardMaterial({ color: "#ffe7a8", emissive: "#ffcf6a", emissiveIntensity: 1.2, roughness: 0.3 }), 0, 5.55, 0, g);
    void lamp;
    box(0.95, 0.14, 0.95, std("#2c2a30"), 0, 5.98, 0, g);
    g.position.set(x, 0, z); scene.add(shadowed(g));
  }
  // crates and barrels by the bakery
  box(1.3, 1.3, 1.3, std("#a87a4a"), 11.2, 0.65, -8.8, scene);
  box(1.0, 1.0, 1.0, std("#8a623c"), 11.3, 1.8, -8.8, scene);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 1.5, 14), std("#7a5232")); barrel.position.set(-2.0, 0.75, -9.0); barrel.castShadow = true; scene.add(barrel);
  box(2.5, 0.5, 1.0, std("#8a623c"), -7.4, 0.25, -7.0, scene); // bench
  // steam from bakery chimney
  const fx: Vfx[] = [];
  const ch = vfx.get("steam")({ pos: [0.0, 11.8, -14.4], count: 10, spread: 2.2, rise: 6, size: 2.4, opacity: 0.35, period: 100 }, seed + 7);
  scene.add(ch.object); fx.push(ch);
  return fx;
};

// ================================================================ BEDROOM
export const buildBedroom = (scene: THREE.Scene, _p: Record<string, unknown>, seed: number): Vfx[] => {
  const r = rng(seed + 31);
  // wood floor
  const fc = makeCanvas(512, 512), fg = fc.ctx;
  fg.fillStyle = "#8a5c3a"; fg.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 8; i++) { fg.fillStyle = i % 2 ? "#7a5032" : "#946440"; fg.fillRect(0, i * 64, 512, 60); fg.fillStyle = "#5e3e28"; fg.fillRect(0, i * 64 + 60, 512, 4); fg.fillRect(((i * 137) % 512), i * 64, 4, 60); }
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(34, 34), new THREE.MeshStandardMaterial({ map: toTexture(fc.canvas, [2, 2]), roughness: 0.7 }));
  floor.rotation.x = -Math.PI / 2; floor.position.z = 1; floor.receiveShadow = true; scene.add(floor);
  // rug
  const rugC = makeCanvas(256), rg = rugC.ctx;
  rg.fillStyle = "#3e6a8e"; rg.fillRect(0, 0, 256, 180);
  rg.strokeStyle = "#f2c95e"; rg.lineWidth = 10; rg.strokeRect(12, 12, 232, 156);
  rg.fillStyle = "#f2c95e"; rg.fillRect(100, 62, 56, 56);
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(7.0, 5.0), new THREE.MeshStandardMaterial({ map: toTexture(rugC.canvas), roughness: 0.95 }));
  rug.rotation.x = -Math.PI / 2; rug.position.set(0.2, 0.02, 0.4); rug.receiveShadow = true; scene.add(rug);
  // back wall: wallpaper with stripes + wainscot
  const wc = makeCanvas(512, 512), wg = wc.ctx;
  wg.fillStyle = "#a9c4b6"; wg.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 16; i++) { wg.fillStyle = i % 2 ? "rgba(255,255,255,0.12)" : "rgba(40,80,70,0.08)"; wg.fillRect(i * 32, 0, 16, 512); }
  for (let i = 0; i < 6; i++) { wg.fillStyle = "rgba(255,255,255,0.35)"; wg.beginPath(); wg.arc(40 + (i % 3) * 90, 60 + Math.floor(i / 3) * 120, 5, 0, 7); wg.fill(); }
  const wallpaper = new THREE.MeshStandardMaterial({ map: toTexture(wc.canvas, [4, 2]), roughness: 0.95 });
  const back = box(22.5, 11.5, 0.5, wallpaper, 0, 5.75, -8.0, scene);
  back.receiveShadow = true;
  box(22.5, 2.4, 0.65, std("#6a4a32", { roughness: 0.75 }), 0, 1.2, -7.85, scene);
  box(22.5, 0.28, 0.75, std("#f0e4cc"), 0, 2.46, -7.8, scene);
  const sideMat = std("#98b8aa", { roughness: 0.95 });
  box(0.5, 11.5, 20, sideMat, -11.25, 5.75, 1.5, scene);
  box(0.5, 11.5, 20, sideMat, 11.25, 5.75, 1.5, scene);
  // ceiling with beams
  const ceil = box(23, 0.4, 20, std("#e6d8c4"), 0, 11.5, 1.5, scene); ceil.receiveShadow = true;
  for (const z of [-6.5, -2.5, 1.5, 5.5]) box(23, 0.35, 0.4, std("#7a5638"), 0, 11.1, z, scene);
  // window on back wall (right of center)
  const win = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 3.8), new THREE.MeshBasicMaterial({ map: skyPaneTexture(), fog: false }));
  win.position.set(5.0, 6.9, -7.72); scene.add(win);
  for (const [w, h, x, y] of [[4.8, 0.28, 5.0, 8.95], [4.8, 0.28, 5.0, 4.85], [0.28, 4.2, 2.65, 6.9], [0.28, 4.2, 7.35, 6.9], [0.14, 3.8, 5.0, 6.9], [4.2, 0.14, 5.0, 6.9]] as const) box(w, h, 0.3, std("#f4ead8"), x, y, -7.62, scene);
  box(0.75, 4.5, 0.5, std("#c85a62", { roughness: 0.95 }), 2.05, 6.9, -7.4, scene);
  box(0.75, 4.5, 0.5, std("#c85a62", { roughness: 0.95 }), 7.95, 6.9, -7.4, scene);
  // curtains rod
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 7.2, 8), std("#d8c8a8")); rod.rotation.z = Math.PI / 2; rod.position.set(5.0, 9.25, -7.4); scene.add(rod);

  // bed (left) head against back wall
  const bedX = -5.0, bedZ = -4.4;
  box(4.4, 0.7, 6.3, std("#6a4a32"), bedX, 0.55, bedZ, scene);
  box(4.4, 1.9, 0.45, std("#6a4a32"), bedX, 1.45, -7.35, scene);
  box(4.0, 0.55, 5.7, std("#f2eadc", { roughness: 0.95 }), bedX, 1.1, bedZ + 0.05, scene);
  box(4.05, 0.38, 3.7, std("#c8453c", { roughness: 0.95 }), bedX, 1.5, bedZ + 0.95, scene);
  box(4.1, 0.16, 0.5, std("#f4e6b8"), bedX, 1.46, bedZ - 1.05, scene);
  const pillow = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.55, 1.35), std("#fff8ec", { roughness: 1 }));
  pillow.position.set(bedX, 1.65, bedZ - 2.2); pillow.rotation.x = 0.12; pillow.castShadow = true; scene.add(pillow);
  // teddy-ish toy on bed
  const toy = new THREE.Group();
  for (const [dx, dy, dz, rr] of [[0, 0.55, 0, 0.55], [0, 1.25, 0, 0.42], [-0.36, 1.55, 0, 0.17], [0.36, 1.55, 0, 0.17]] as const) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(rr, 12, 10), std("#b07a4a")); s.position.set(dx, dy, dz); toy.add(s);
  }
  toy.position.set(bedX - 0.9, 1.9, bedZ - 1.1); toy.rotation.y = 0.4; scene.add(shadowed(toy));

  // desk (right)
  const deskX = 4.7, deskZ = -5.7;
  box(5.0, 0.3, 2.1, std("#b8865a"), deskX, 3.1, deskZ, scene);
  for (const sx of [-2.2, 2.2]) for (const sz of [-0.85, 0.85]) box(0.25, 3.0, 0.25, std("#8a623c"), deskX + sx, 1.5, deskZ + sz, scene);
  box(1.7, 0.9, 1.8, std("#8a623c"), deskX + 1.3, 2.45, deskZ, scene);
  const drawerKnob = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), std("#e8c45c", { metalness: 0.5 })); drawerKnob.position.set(deskX + 1.3, 2.5, deskZ + 0.93); scene.add(drawerKnob);
  // desk lamp with warm point light
  box(0.75, 0.12, 0.75, std("#2c2a34"), deskX - 1.5, 3.32, deskZ - 0.3, scene);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.5, 8), std("#2c2a34")); stem.position.set(deskX - 1.5, 4.05, deskZ - 0.3); scene.add(stem);
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.7, 16, 1, true), new THREE.MeshStandardMaterial({ color: "#ffd98a", emissive: "#ffb85c", emissiveIntensity: 0.9, side: THREE.DoubleSide, roughness: 0.6 }));
  shade.position.set(deskX - 1.5, 4.7, deskZ - 0.3); scene.add(shade);
  const lampLight = new THREE.PointLight("#ffc27a", 22, 18, 2); lampLight.position.set(deskX - 1.5, 4.4, deskZ + 0.2); scene.add(lampLight);
  // books and cup
  for (let i = 0; i < 4; i++) box(0.55, 0.16 + i * 0.02, 0.42, std(["#3b5a8c", "#8c3b48", "#3f7a5a", "#a86a32"][i]), deskX + 1.2, 3.35 + i * 0.17, deskZ - 0.55, scene);
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.5, 12), std("#f2eadc")); cup.position.set(deskX + 0.2, 3.5, deskZ + 0.2); scene.add(cup);
  // chair
  const chair = new THREE.Group();
  box(1.3, 0.2, 1.3, std("#3e6a8e"), 0, 1.9, 0, chair);
  box(1.3, 1.5, 0.2, std("#3e6a8e"), 0, 2.8, 0.55, chair);
  for (const sx of [-0.5, 0.5]) for (const sz of [-0.5, 0.5]) box(0.16, 1.9, 0.16, std("#2c2a34"), sx, 0.95, sz, chair);
  chair.position.set(deskX - 0.6, 0, deskZ + 1.9); chair.rotation.y = Math.PI + 0.25; scene.add(shadowed(chair));

  // bookshelf right wall
  const shelf = new THREE.Group();
  box(3.6, 7.2, 0.6, std("#7a5638"), 0, 3.6, 0, shelf);
  for (let s = 0; s < 3; s++) {
    box(3.3, 0.14, 0.75, std("#5e4028"), 0, 1.6 + s * 1.75, 0.2, shelf);
    for (let b = 0; b < 7; b++) {
      const bh = 0.85 + r() * 0.35;
      box(0.3, bh, 0.55, std(["#c8453c", "#3b5a8c", "#e8c45c", "#3f7a5a", "#8c3b7a", "#e07b3a"][Math.floor(r() * 6)]), -1.4 + b * 0.44, 1.67 + s * 1.75 + bh / 2, 0.28, shelf);
    }
  }
  shelf.position.set(9.0, 0, -3.2); shelf.rotation.y = -Math.PI / 2; scene.add(shadowed(shelf));

  // posters and bunting on the back wall
  const poster = (x: number, y: number, w: number, h: number, txt: string, bg: string, fg: string) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: labelTexture([txt], fg, bg, 400, 400, "#f4ead8", 110), roughness: 0.9 }));
    m.position.set(x, y, -7.7); scene.add(m);
  };
  poster(-1.6, 7.1, 1.9, 2.2, "LV", "#3b5a8c", "#ffd75e");
  poster(-0.2, 8.7, 1.4, 1.0, "GO", "#b8202e", "#fff4d8");
  // bunting triangles
  for (let i = 0; i < 12; i++) {
    const x = -7.5 + i * 1.25, y = 10.2 - Math.sin((i / 11) * Math.PI) * 0.9;
    const tri = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.62, 3), std(["#ffd75e", "#e85a6a", "#3e8a9a", "#f2eadc"][i % 4]));
    tri.rotation.z = Math.PI; tri.rotation.y = Math.PI / 2; tri.position.set(x, y, -7.55); scene.add(tri);
  }
  // toy blocks on the floor
  for (let i = 0; i < 4; i++) box(0.75, 0.75, 0.75, std(["#c8453c", "#3b5a8c", "#e8c45c", "#3f7a5a"][i]), -2.2 + (i % 2) * 0.85, 0.38 + Math.floor(i / 2) * 0.76, 3.2 + (i % 2) * 0.1, scene);
  // backpack by the desk
  box(1.2, 1.5, 0.7, std("#2f7a6a"), deskX + 2.4, 0.75, deskZ + 1.6, scene);
  // warm ceiling light
  const ceilLight = new THREE.PointLight("#ffe2b8", 34, 34, 2); ceilLight.position.set(0, 9.8, 1.0); scene.add(ceilLight);
  return [];
};

// ================================================================ SEWER CAVE
export const buildSewerCave = (scene: THREE.Scene, _p: Record<string, unknown>, seed: number): Vfx[] => {
  const r = rng(seed + 41);
  const wet = rubbleMaterial({ seed: seed + 5, light: "#4a6a66", dark: "#263c3e", mortar: "#101c20", repeat: [24, 24], size: 512, cells: 10, joint: 0.15, strength: 2.6, variation: 1.0 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), wet.material);
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  const rockMat = (s: number) => rubbleMaterial({ seed: seed + s, light: "#5a6a68", dark: "#2a383a", mortar: "#0e181a", repeat: [1.5, 1.5], size: 512, cells: 8, joint: 0.16, strength: 3.2, variation: 1.2 }).material;
  const wallMat = rockMat(11), wallMat2 = rockMat(17);
  // back wall with central tunnel opening
  box(16, 15, 4, wallMat, -12.5, 7.5, -16.5, scene);
  box(16, 15, 4, wallMat, 12.5, 7.5, -16.5, scene);
  box(10, 6, 4, wallMat, 0, 12, -16.5, scene);
  // stone ring around the tunnel mouth
  const ring = new THREE.Mesh(new THREE.TorusGeometry(4.0, 0.75, 10, 26), wallMat2);
  ring.position.set(0, 4.0, -15.0); scene.add(shadowed(ring));
  const tunnel = new THREE.Mesh(new THREE.CircleGeometry(3.7, 32), new THREE.MeshBasicMaterial({ color: "#061014", fog: false }));
  tunnel.position.set(0, 4.0, -14.6); scene.add(tunnel);
  // side rock walls with boulders
  for (const sx of [-1, 1]) {
    box(4, 13, 34, sx < 0 ? wallMat2 : wallMat, sx * 13.2, 6.5, -2, scene);
    for (let i = 0; i < 4; i++) {
      const b = new THREE.Mesh(new THREE.IcosahedronGeometry(2.0 + r() * 1.2, 1), wallMat2);
      b.position.set(sx * (11.0 + r() * 1.4), 1.2 + r() * 1.2, -11 + i * 3.4 + r() * 1.2);
      b.scale.set(1.2, 0.9, 1.3); scene.add(shadowed(b));
    }
  }
  // uneven ceiling slabs
  for (const [x, y, z, w] of [[-8, 13.4, -8, 6], [0, 14.2, -11, 7], [8, 13.6, -7, 6], [-5, 14.6, 1, 5], [6, 14.2, 3, 5]] as const) {
    const slab = box(w, 2.4, 7, wallMat, x, y, z, scene); slab.rotation.z = (r() - 0.5) * 0.25;
  }
  // sewer pipes along back wall and right wall
  const pipeMat = new THREE.MeshStandardMaterial({ color: "#385054", roughness: 0.45, metalness: 0.55 });
  const pipe = (rad: number, len: number, x: number, y: number, z: number, axis: "x" | "y" | "z") => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, len, 14), pipeMat);
    m.position.set(x, y, z);
    if (axis === "x") m.rotation.z = Math.PI / 2; else if (axis === "z") m.rotation.x = Math.PI / 2;
    m.castShadow = true; scene.add(m);
    for (let k = -Math.floor(len / 3); k <= Math.floor(len / 3); k++) {
      const collar = new THREE.Mesh(new THREE.TorusGeometry(rad + 0.08, 0.14, 8, 16), pipeMat);
      collar.position.set(x + (axis === "x" ? k * 3 : 0), y + (axis === "y" ? k * 3 : 0), z + (axis === "z" ? k * 3 : 0));
      if (axis === "x") collar.rotation.y = Math.PI / 2; else if (axis === "z") collar.rotation.x = Math.PI / 2;
      scene.add(collar);
    }
  };
  pipe(0.55, 28, 0, 10.4, -14.2, "x");
  pipe(0.38, 26, -11.2, 8.2, -1, "z");
  pipe(0.32, 8, 9.4, 7.2, -12.6, "y");
  pipe(0.45, 12, 8.2, 5.2, -9.0, "z");
  // valve wheel on right pipe
  const valve = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.12, 8, 20), std("#a83a34", { metalness: 0.3, roughness: 0.5 }));
  valve.position.set(8.2, 5.2, -9.0); valve.rotation.y = Math.PI / 2; scene.add(valve);
  for (let k = 0; k < 3; k++) { const sp = box(1.4, 0.08, 0.08, std("#a83a34"), 8.2, 5.2, -9.0, scene); sp.rotation.x = k * Math.PI / 3; }
  // water channel on the left with animated water
  box(1.2, 0.55, 40, std("#3a4c4e", { roughness: 0.85 }), -6.9, 0.28, -1, scene);
  box(1.2, 0.55, 40, std("#3a4c4e", { roughness: 0.85 }), -2.5, 0.28, -1, scene);
  const water = vfx.get("water")({ pos: [-4.7, 0.18, -1], size: [4.4, 44], deep: "#0f4a44", light: "#2f8a6a", line: "#9fe0c8", lineAmount: 0.45, foamAmount: 0.1, flow: 0.6 }, seed + 3);
  scene.add(water.object);
  // stone bridge over the channel
  box(5.6, 0.35, 2.2, std("#5c6a64"), -4.7, 0.75, 2.6, scene);
  // central round platform
  const plat = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.7, 0.3, 32), std("#516664", { roughness: 0.85 }));
  plat.position.set(0.8, 0.15, 0.6); plat.receiveShadow = true; scene.add(plat);
  const platRing = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.12, 8, 40), std("#7adad0", { emissive: "#3ab8b0", emissiveIntensity: 0.55, roughness: 0.4 }));
  platRing.rotation.x = Math.PI / 2; platRing.position.set(0.8, 0.32, 0.6); scene.add(platRing);
  // glowing cyan crystals
  const crystalMat = new THREE.MeshStandardMaterial({ color: "#7fe8e0", emissive: "#36c8c0", emissiveIntensity: 1.1, roughness: 0.25 });
  for (const [x, y, z, s] of [[6.2, 1.0, -2.2, 1.0], [7.0, 0.8, -3.1, 0.7], [6.6, 0.9, -9.4, 0.8], [-9.2, 1.2, -6.0, 1.1], [-8.7, 0.9, -4.9, 0.6]] as const) {
    const c = new THREE.Mesh(new THREE.ConeGeometry(0.55 * s, 2.4 * s, 5), crystalMat);
    c.position.set(x, y, z); c.rotation.z = (x > 0 ? -1 : 1) * 0.22; c.castShadow = true; scene.add(c);
  }
  const cLight = new THREE.PointLight("#4ad8d0", 26, 24, 2); cLight.position.set(5.8, 2.4, -2.4); scene.add(cLight);
  const cLight2 = new THREE.PointLight("#36b8b0", 18, 22, 2); cLight2.position.set(-8.2, 2.6, -5.2); scene.add(cLight2);
  // warm lantern by the tunnel
  const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.75, 0.55), new THREE.MeshStandardMaterial({ color: "#ffd98a", emissive: "#ffb85c", emissiveIntensity: 1.2 }));
  lantern.position.set(-3.8, 7.4, -12.6); scene.add(lantern);
  const lLight = new THREE.PointLight("#ffb85c", 12, 16, 2); lLight.position.set(-3.8, 7.0, -12.2); scene.add(lLight);
  // hanging chains
  for (const x of [-2.4, 3.4]) {
    for (let k = 0; k < 5; k++) {
      const link = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 6, 10), pipeMat);
      link.position.set(x, 12.2 - k * 0.48, -5.5); link.rotation.y = k % 2 ? 0 : Math.PI / 2; scene.add(link);
    }
  }
  return [water];
};

// ================================================================ COLOSSEUM ARENA
export const buildColosseum = (scene: THREE.Scene, _p: Record<string, unknown>, seed: number): Vfx[] => {
  const r = rng(seed + 51);
  const sandC = noiseCanvas({ size: 512, seed: seed + 2, dark: "#b58e5e", light: "#e6c894", baseCells: 20, octaves: 5, contrast: 1.3, grain: 0.45 });
  const sand = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), new THREE.MeshStandardMaterial({ map: toTexture(sandC, [16, 16]), roughness: 1 }));
  sand.rotation.x = -Math.PI / 2; sand.receiveShadow = true; scene.add(sand);
  // arena center ring marks
  for (const [rad, col, w] of [[8.6, "#8a3a30", 0.35], [5.4, "#f0dcb0", 0.22]] as const) {
    const m = new THREE.Mesh(new THREE.RingGeometry(rad - w, rad, 64), new THREE.MeshStandardMaterial({ color: col, roughness: 0.95, side: THREE.DoubleSide }));
    m.rotation.x = -Math.PI / 2; m.position.set(0, 0.02, 0); scene.add(m);
  }
  const stoneMats = [0, 1, 2].map((k) => rubbleMaterial({ seed: seed + 20 + k, light: "#d9b888", dark: "#a17f56", mortar: "#5a402a", repeat: [2, 1.5], size: 512, cells: 9, aspect: 1.6, joint: 0.13, strength: 3.1, variation: 1.1 }).material);
  const stoneDark = rubbleMaterial({ seed: seed + 30, light: "#b08c62", dark: "#7a5c3e", mortar: "#3e2c1e", repeat: [2, 2], size: 512, cells: 8, aspect: 1.8, joint: 0.13, strength: 3.0, variation: 1.1 }).material;
  const C = { x: 0, z: -3 }, R = 31;
  const wallH = 11;
  // wall segments leaving the camera side open (angles 100..440 degrees around +Z=90 skipped)
  const N = 26;
  for (let i = 0; i < N; i++) {
    const a = ((118 + (i / (N - 1)) * 304) * Math.PI) / 180;
    const x = C.x + Math.cos(a) * R, z = C.z + Math.sin(a) * R;
    const w = 8.4;
    const body = box(w, wallH, 3.2, stoneMats[i % 3], x, wallH / 2, z, scene);
    body.rotation.y = -a - Math.PI / 2;
    // dark arch opening panel facing inward
    const archC = makeCanvas(128, 192), ag = archC.ctx;
    ag.fillStyle = "#1c130e"; ag.fillRect(0, 0, 128, 192);
    ag.fillStyle = "#0a0706"; ag.beginPath(); ag.moveTo(22, 192); ag.lineTo(22, 88); ag.arc(64, 88, 42, Math.PI, 0); ag.lineTo(106, 192); ag.closePath(); ag.fill();
    const arch = new THREE.Mesh(new THREE.PlaneGeometry(5.0, 6.6), new THREE.MeshStandardMaterial({ map: toTexture(archC.canvas), roughness: 0.95 }));
    arch.position.set(C.x + Math.cos(a) * (R - 1.7), 3.6, C.z + Math.sin(a) * (R - 1.7));
    arch.rotation.y = Math.atan2(-Math.cos(a), -Math.sin(a));
    scene.add(arch);
    // pillar in front of every other segment
    if (i % 2 === 0) {
      const px = C.x + Math.cos(a) * (R - 3.1), pz = C.z + Math.sin(a) * (R - 3.1);
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.82, wallH + 0.4, 14), stoneDark);
      col.position.set(px, wallH / 2, pz); col.castShadow = true; col.receiveShadow = true; scene.add(col);
      box(1.9, 0.5, 1.9, stoneDark, px, wallH + 0.2, pz, scene);
      box(2.0, 0.5, 2.0, stoneDark, px, 0.25, pz, scene);
    }
    // upper tiered seating blocks
    for (let tier = 0; tier < 3; tier++) {
      const rr = R + 5.2 + tier * 3.2;
      const t = box(8.8, 1.4, 3.2, stoneMats[(i + tier) % 3], C.x + Math.cos(a) * rr, wallH + 2.2 + tier * 2.1, C.z + Math.sin(a) * rr, scene);
      t.rotation.y = -a - Math.PI / 2;
      t.receiveShadow = true;
    }
    // top merlons
    const m = box(2.6, 2.2, 3.4, stoneDark, x, wallH + 1.1, z, scene);
    m.rotation.y = -a - Math.PI / 2;
    void r;
  }
  // massive outer ring (backdrop above seating)
  const outer = new THREE.Mesh(new THREE.CylinderGeometry(R + 16, R + 17, 3, 40, 1, true, 0.5, Math.PI * 2 - 1.0), stoneDark);
  outer.position.set(C.x, wallH + 9.5, C.z); outer.castShadow = true; scene.add(outer);
  // grand gate at the back centre
  const gateA = (-90 * Math.PI) / 180;
  const gx = C.x + Math.cos(gateA) * (R - 0.2), gz = C.z + Math.sin(gateA) * (R - 0.2);
  box(7.6, 1.0, 3.8, stoneDark, gx, 8.0, gz, scene);
  box(1.1, 8.4, 3.8, stoneDark, gx - 3.6, 4.2, gz, scene);
  box(1.1, 8.4, 3.8, stoneDark, gx + 3.6, 4.2, gz, scene);
  const gate = new THREE.Mesh(new THREE.PlaneGeometry(6.0, 7.6), new THREE.MeshBasicMaterial({ color: "#0c0806", fog: false }));
  gate.position.set(gx, 3.9, gz + 2.0); scene.add(gate);
  const barsM = std("#2a2018", { metalness: 0.5, roughness: 0.5 });
  for (let k = -2; k <= 2; k++) box(0.18, 7.4, 0.18, barsM, gx + k * 1.15, 3.9, gz + 2.15, scene);
  for (let k = 1; k <= 3; k++) box(5.6, 0.18, 0.18, barsM, gx, k * 2.0, gz + 2.15, scene);
  // red banners with gold emblem on wall
  const bannerTex = labelTexture(["88"], "#ffe27a", "#b01c1c", 256, 512, "#e8b040", 150);
  const bannerM = new THREE.MeshStandardMaterial({ map: bannerTex, roughness: 0.9, side: THREE.DoubleSide });
  for (const ang of [150, 205, 245, 295, 335, 30]) {
    const a = (ang * Math.PI) / 180;
    const b = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 6.6), bannerM);
    b.position.set(C.x + Math.cos(a) * (R - 2.0), 6.8, C.z + Math.sin(a) * (R - 2.0));
    b.rotation.y = Math.atan2(-Math.cos(a), -Math.sin(a));
    scene.add(b);
  }
  // braziers along the wall and at the entrance
  const fireFx: Vfx[] = [];
  const pedestalM = std("#6a5440", { roughness: 0.95 });
  const ironM = new THREE.MeshStandardMaterial({ color: "#1c1816", roughness: 0.55, metalness: 0.55 });
  const braziers: [number, number][] = [];
  for (let i = 0; i < 8; i++) {
    const a = ((130 + i * 37) * Math.PI) / 180;
    braziers.push([C.x + Math.cos(a) * (R - 7.0), C.z + Math.sin(a) * (R - 7.0)]);
  }
  braziers.push([-10.5, 9.0], [10.5, 9.0]);
  braziers.forEach(([x, z], i) => {
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.85, 2.2, 8), pedestalM); base.position.y = 1.1; g.add(base);
    const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.95, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), ironM);
    bowl.scale.y = 0.6; bowl.position.y = 2.55; g.add(bowl);
    g.position.set(x, 0, z); scene.add(shadowed(g));
    const fl = vfx.get("flame")({ pos: [x, 2.5, z], size: 1.5, light: i >= braziers.length - 2 ? 10 : 0 }, seed + i * 13);
    scene.add(fl.object); fireFx.push(fl);
  });
  // corner-style tall banners on poles near the camera sides
  for (const sx of [-1, 1]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 9, 8), std("#6e5540")); pole.position.set(sx * 13.5, 4.5, 6); scene.add(pole);
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 4.6), bannerM); flag.position.set(sx * 12.2, 6.8, 6); flag.rotation.y = sx * 0.25; scene.add(flag);
  }
  return fireFx;
};

// ================================================================ SCHOOL GYM
export const buildGymHall = (scene: THREE.Scene, _p: Record<string, unknown>, seed: number): Vfx[] => {
  // court floor
  const c = makeCanvas(1024, 1024), g = c.ctx;
  g.fillStyle = "#c89052"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 32; i++) { g.fillStyle = i % 2 ? "rgba(255,235,200,0.10)" : "rgba(80,45,20,0.10)"; g.fillRect(0, i * 32, 1024, 30); }
  g.strokeStyle = "rgba(90,55,25,0.35)"; g.lineWidth = 3;
  for (let i = 0; i <= 32; i++) { g.beginPath(); g.moveTo(0, i * 32); g.lineTo(1024, i * 32); g.stroke(); }
  g.strokeStyle = "#fff8e8"; g.lineWidth = 10; g.strokeRect(70, 70, 884, 884);
  g.beginPath(); g.moveTo(70, 512); g.lineTo(954, 512); g.stroke();
  g.beginPath(); g.arc(512, 512, 130, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = "#b8202e"; g.lineWidth = 12; g.strokeRect(70, 300, 180, 424); g.strokeRect(774, 300, 180, 424);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(34, 34), new THREE.MeshStandardMaterial({ map: toTexture(c.canvas), roughness: 0.55 }));
  floor.rotation.x = -Math.PI / 2; floor.position.z = 1; floor.receiveShadow = true; scene.add(floor);

  // brick walls
  const brick = rubbleMaterial({ seed: seed + 3, light: "#c98f6a", dark: "#9c5f44", mortar: "#5e3a2c", repeat: [9, 4.5], size: 512, cells: 12, joint: 0.14, strength: 2.2, variation: 1.0, courses: { rows: 18, width: [2.2, 4.2], rowVar: 0.12, joint: 0.12, round: 0.18, wobble: 0.06 } }).material;
  box(34, 12.5, 0.7, brick, 0, 6.25, -13.2, scene).receiveShadow = true;
  const sideMat = rubbleMaterial({ seed: seed + 5, light: "#d8c8b4", dark: "#b09c84", mortar: "#7a6a5a", repeat: [5, 2.5], size: 512, cells: 14, joint: 0.1, strength: 1.6, variation: 0.8 }).material;
  box(0.7, 12.5, 30, sideMat, -16.8, 6.25, 1.2, scene);
  box(0.7, 12.5, 30, sideMat, 16.8, 6.25, 1.2, scene);
  // wainscot band
  for (const [w, d, x, z] of [[34, 0.2, 0, -12.8], [0.2, 30, 16.3, 1.2], [0.2, 30, -16.3, 1.2]] as const) box(w, 2.4, d === 0.2 ? 0.4 : d, std("#f0e4d0"), x, 1.2, z, scene);
  // ceiling with beams and lights
  const ceil = box(34, 0.4, 30, std("#d8cfc4"), 0, 12.4, 1.2, scene);
  void ceil;
  for (const z of [-10, -5, 0, 5, 10]) box(34, 0.35, 0.45, std("#8a6e58"), 0, 12.1, z, scene);
  for (const x of [-9, 0, 9]) for (const z of [-6, 3]) {
    box(4.4, 0.12, 0.7, new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#fff6dc", emissiveIntensity: 1.2 }), x, 12.0, z, scene);
  }
  for (const x of [-8, 8]) { const pl = new THREE.PointLight("#fff0d8", 26, 30, 2); pl.position.set(x, 10.5, 2); scene.add(pl); }
  // banners
  const b1 = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 5.4), new THREE.MeshStandardMaterial({ map: labelTexture(["EAGLES"], "#ffe27a", "#1f4f78", 512, 640, "#e8c45c", 120), roughness: 0.9, side: THREE.DoubleSide }));
  b1.position.set(-10.5, 8.2, -12.7); scene.add(b1);
  const b2 = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 5.4), new THREE.MeshStandardMaterial({ map: labelTexture(["GYM"], "#fff4d8", "#b8202e", 512, 640, "#ffe27a", 170), roughness: 0.9, side: THREE.DoubleSide }));
  b2.position.set(10.5, 8.2, -12.7); scene.add(b2);
  // basketball hoop on the back wall
  const hoop = new THREE.Group();
  box(3.0, 2.0, 0.22, std("#f4f0e8"), 0, 0, 0, hoop);
  box(1.5, 1.0, 0.24, std("#c8202c"), 0, 0, 0.02, hoop);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.08, 8, 22), std("#e05a24", { roughness: 0.5 }));
  rim.rotation.x = Math.PI / 2; rim.position.set(0, -0.85, 1.25); hoop.add(rim);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const n = box(0.04, 0.95, 0.04, std("#f4f0e8"), Math.cos(a) * 0.62, -1.35, 1.25 + Math.sin(a) * 0.62, hoop);
    n.rotation.z = Math.cos(a) * 0.22; n.rotation.x = Math.sin(a) * 0.22;
  }
  hoop.position.set(4.6, 9.2, -12.3); scene.add(shadowed(hoop));
  // wall bars on the left wall
  for (let i = 0; i < 5; i++) {
    const x = -15.8 + i * 0.5;
    box(0.16, 7.4, 0.16, std("#e8c45c"), x, 5.0, -5.0, scene);
  }
  for (let k = 0; k < 11; k++) box(2.3, 0.14, 0.14, std("#c98f52"), -14.8, 2.2 + k * 0.6, -5.0, scene);
  // climbing ropes
  for (const x of [11.5, 13.2, 14.6]) {
    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 8.4, 8), std("#b89a6a")); rope.position.set(x, 8.0, -6.4); scene.add(rope);
    for (let k = 0; k < 3; k++) { const knot = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), std("#8a6e4a")); knot.position.set(x, 5.0 + k * 1.8, -6.4); scene.add(knot); }
  }
  // bench on the right
  box(4.2, 0.35, 1.2, std("#b8865a"), 11.6, 1.4, 1.4, scene);
  for (const sx of [-1.7, 1.7]) { box(0.2, 1.3, 0.2, std("#6a4a32"), 11.6 + sx, 0.7, 0.95, scene); box(0.2, 1.3, 0.2, std("#6a4a32"), 11.6 + sx, 0.7, 1.85, scene); }
  // shelf with balls
  for (let i = 0; i < 3; i++) { const ball = new THREE.Mesh(new THREE.SphereGeometry(0.5, 14, 10), std(["#d8702e", "#3b5a8c", "#c8453c"][i])); ball.position.set(-9.0 + i * 1.15, 0.5, -10.4); ball.castShadow = true; scene.add(ball); }
  void g;
  return [];
};

// ================================================================ LOCKER HALLWAY
export const buildLockerHall = (scene: THREE.Scene, _p: Record<string, unknown>, seed: number): Vfx[] => {
  const r = rng(seed + 61);
  const c = makeCanvas(256, 256), g = c.ctx;
  g.fillStyle = "#d8d2c6"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#b8b2a8"; g.fillRect(0, 0, 128, 128); g.fillRect(128, 128, 128, 128);
  g.strokeStyle = "#8a857c"; g.lineWidth = 4; g.strokeRect(0, 0, 256, 256); g.beginPath(); g.moveTo(128, 0); g.lineTo(128, 256); g.moveTo(0, 128); g.lineTo(256, 128); g.stroke();
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(17, 52), new THREE.MeshStandardMaterial({ map: toTexture(c.canvas, [8, 24]), roughness: 0.5 }));
  floor.rotation.x = -Math.PI / 2; floor.position.z = 1; floor.receiveShadow = true; scene.add(floor);

  const wallM = std("#d9c9a8", { roughness: 0.95 });
  box(17, 10, 0.6, wallM, 0, 5, -14, scene);
  box(17, 10, 0.6, wallM, 0, 5, 23, scene);
  // lower wall band
  box(17, 2.2, 0.2, std("#7a8a9a"), 0, 1.1, -13.65, scene);
  // ceiling with strip lights
  box(17, 0.35, 40, std("#cfc8bc"), 0, 9.6, 4, scene);
  for (const z of [-10, -5.5, -1, 3.5, 8, 12]) {
    box(3.2, 0.1, 0.55, new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#fff6dc", emissiveIntensity: 1.3 }), 0, 9.4, z, scene);
  }
  for (const z of [-8, 1, 9]) { const pl = new THREE.PointLight("#fff2dc", 24, 24, 2); pl.position.set(0, 8.4, z); scene.add(pl); }

  // locker banks on both sides
  const lockerMat = std("#2f5f9e", { roughness: 0.55, metalness: 0.35 });
  const lockerMat2 = std("#264e84", { roughness: 0.55, metalness: 0.35 });
  const trim = std("#1c3558", { roughness: 0.5, metalness: 0.4 });
  const bank = (side: -1 | 1) => {
    const group = new THREE.Group();
    const x = side * 7.8;
    for (let i = 0; i < 9; i++) {
      const z = -11.2 + i * 1.62;
      box(0.9, 6.4, 1.5, i % 2 ? lockerMat : lockerMat2, 0, 3.2, z, group);
      // door seam frame, vents, handle, number plate
      box(0.08, 6.2, 1.42, trim, -side * 0.46, 3.2, z, group);
      box(0.05, 0.95, 0.85, std("#16243a", { roughness: 0.5 }), -side * 0.47, 1.25, z, group);
      for (let k = 0; k < 3; k++) box(0.07, 0.08, 0.72, std("#0e1a2c"), -side * 0.5, 5.0 + k * 0.22, z, group);
      box(0.12, 0.32, 0.12, std("#d8dce4", { metalness: 0.6, roughness: 0.3 }), -side * 0.53, 3.35, z + 0.48, group);
      box(0.06, 0.32, 0.55, std("#e8e2d2"), -side * 0.53, 5.55, z, group);
    }
    // top rail
    box(1.05, 0.2, 15.0, trim, 0, 6.5, -4.7, group);
    group.position.x = x;
    scene.add(shadowed(group));
  };
  bank(-1); bank(1);
  // bench in the middle
  box(2.0, 0.22, 14, std("#b8865a"), 0, 1.4, -4.5, scene);
  for (const z of [-10.5, -4.5, 1.5]) { box(0.22, 1.3, 0.22, std("#6a4a32"), -0.75, 0.7, z, scene); box(0.22, 1.3, 0.22, std("#6a4a32"), 0.75, 0.7, z, scene); }
  // school notice board and poster on the end wall
  const notice = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 2.6), new THREE.MeshStandardMaterial({ map: labelTexture(["SCHOOL NOTICE"], "#fff4d8", "#3a5a3e", 640, 320, "#e8c45c", 70), roughness: 0.9 }));
  notice.position.set(0, 6.7, -13.65); scene.add(notice);
  const poster = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.4), new THREE.MeshStandardMaterial({ map: labelTexture(["FRIDAY", "BOXING"], "#ffd75e", "#b8202e", 420, 560, "#1b1324", 70), roughness: 0.9 }));
  poster.position.set(-3.6, 5.0, 6.1); poster.rotation.y = Math.PI; scene.add(poster);
  // trash bin and water fountain
  const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.48, 1.4, 12), std("#3a4a5a")); bin.position.set(5.8, 0.7, 3.6); bin.castShadow = true; scene.add(bin);
  box(1.2, 0.8, 0.7, std("#c8d2dc", { metalness: 0.3, roughness: 0.4 }), -5.8, 1.3, 4.4, scene);
  void r;
  return [];
};

// ================================================================ SCHOOL ROOFTOP + SIRENS
export const buildRoofTop = (scene: THREE.Scene, p: Record<string, unknown>, seed: number): Vfx[] => {
  const active = typeof p.active === "number" ? p.active : 1;
  const tar = noiseCanvas({ size: 512, seed: seed + 4, dark: "#3a3c48", light: "#666a78", baseCells: 26, octaves: 4, contrast: 1.3, grain: 0.55 });
  const roof = new THREE.Mesh(new THREE.PlaneGeometry(38, 32), new THREE.MeshStandardMaterial({ map: toTexture(tar, [6, 5]), roughness: 0.98 }));
  roof.rotation.x = -Math.PI / 2; roof.position.z = -3; roof.receiveShadow = true; scene.add(roof);
  // parapet walls
  const parM = std("#555462", { roughness: 0.95 });
  box(38, 2.3, 1.0, parM, 0, 1.15, -18.4, scene);
  box(1.0, 2.3, 32, parM, -18.4, 1.15, -3, scene);
  box(1.0, 2.3, 32, parM, 18.4, 1.15, -3, scene);
  box(38, 0.28, 1.2, std("#7a7888"), 0, 2.4, -18.4, scene);
  // AC units, vents and pipes
  for (const [x, z, s] of [[-8.5, -10, 1.0], [8.0, -9.4, 0.9], [11.5, -2.2, 0.7]] as const) {
    const g = new THREE.Group();
    box(4.0 * s, 2.4 * s, 2.8 * s, std("#8a8e98", { metalness: 0.35, roughness: 0.6 }), 0, 1.2 * s, 0, g);
    const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.85 * s, 0.85 * s, 0.14, 18), std("#2a2c34"));
    fan.rotation.x = Math.PI / 2; fan.position.set(0, 1.25 * s, 1.45 * s); g.add(fan);
    for (let k = 0; k < 4; k++) { const bl = box(1.35 * s, 0.14, 0.08, std("#555a66"), 0, 1.25 * s, 1.55 * s, g); bl.rotation.z = k * Math.PI / 4; }
    g.position.set(x, 0, z); scene.add(shadowed(g));
  }
  for (const [x, z] of [[-4.2, -11], [3.2, -12.4]] as const) {
    const v = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 1.8, 12), std("#5a5e6a", { metalness: 0.4, roughness: 0.5 })); v.position.set(x, 0.9, z); scene.add(shadowed(v));
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.85, 0.55, 12), std("#4a4e58")); cap.position.set(x, 2.05, z); scene.add(cap);
  }
  // water tank on legs at the right back
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, 3.2, 18), std("#7a6a58", { roughness: 0.85 })); tank.position.set(11.5, 4.8, -12); tank.castShadow = true; scene.add(tank);
  for (const [dx, dz] of [[-1.2, -1.2], [1.2, -1.2], [-1.2, 1.2], [1.2, 1.2]] as const) box(0.22, 3.2, 0.22, std("#4a4440"), 11.5 + dx, 1.6, -12 + dz, scene);
  // antenna mast
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.14, 9, 8), std("#8a8e98", { metalness: 0.5, roughness: 0.4 })); mast.position.set(-13.5, 4.5, -13.5); scene.add(mast);
  for (const y of [6.2, 7.3, 8.4]) box(2.2 - (8.4 - y) * 0.5, 0.08, 0.08, std("#8a8e98"), -13.5, y, -13.5, scene);
  // skylight housing frame at the back centre (glass itself is a shot VFX)
  box(5.2, 0.5, 3.6, std("#6a6e7a", { metalness: 0.3, roughness: 0.6 }), 0, 0.25, -6.8, scene);
  box(0.4, 0.65, 4.0, std("#c8ccd6", { metalness: 0.5, roughness: 0.4 }), -2.5, 0.45, -6.8, scene);
  box(0.4, 0.65, 4.0, std("#c8ccd6", { metalness: 0.5, roughness: 0.4 }), 2.5, 0.45, -6.8, scene);
  // distant city skyline
  const skyline = new THREE.Group();
  for (let i = 0; i < 16; i++) {
    const w = 5 + (i % 4) * 2.5, h = 10 + ((i * 7) % 5) * 5, x = -42 + i * 6.4, z = -46 - (i % 3) * 7;
    const b = box(w, h, 6, std("#2e3044", { roughness: 0.95 }), x, h / 2 - 8, z, skyline);
    b.receiveShadow = false;
    for (let k = 0; k < 3; k++) box(0.8, 0.8, 0.2, new THREE.MeshStandardMaterial({ color: "#ffd98a", emissive: "#ffcf6a", emissiveIntensity: 0.8 }), x - w * 0.25 + (k % 2) * w * 0.45, h * 0.4 - 6 + Math.floor(k / 2) * 2.4, z + 3.05, skyline);
  }
  scene.add(skyline);

  // ---- three black rooftop sirens
  const fx: Vfx[] = [];
  const sirenDefs: [number, number, number][] = [[-5.4, -2.4, 0], [0, -4.4, 1.4], [5.4, -2.4, 2.6]];
  sirenDefs.forEach(([x, z, phase], si) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    // pedestal pole
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 3.6, 10), std("#33343c", { metalness: 0.4, roughness: 0.6 })); pole.position.y = 1.8; g.add(pole);
    const head = new THREE.Group();
    head.position.y = 4.2;
    // housing
    const body = box(1.25, 1.0, 1.6, std("#1b1c22", { roughness: 0.45, metalness: 0.3 }), 0, 0, 0, head);
    void body;
    // black horn speaker facing forward (+Z)
    const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 1.05, 1.9, 16, 1, true), new THREE.MeshStandardMaterial({ color: "#101116", roughness: 0.5, metalness: 0.3, side: THREE.DoubleSide }));
    horn.rotation.x = Math.PI / 2; horn.position.set(0, 0.05, 1.6); horn.castShadow = true; head.add(horn);
    const hornInner = new THREE.Mesh(new THREE.CircleGeometry(0.95, 20), std("#050508", { roughness: 0.9 })); hornInner.position.set(0, 0.05, 2.56); head.add(hornInner);
    const driver = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 8), std("#262832", { metalness: 0.4, roughness: 0.4 })); driver.position.set(0, 0.05, 1.2); head.add(driver);
    // beacon dome
    const beaconMat = new THREE.MeshStandardMaterial({ color: "#a01018", emissive: "#ff2038", emissiveIntensity: 0.4 + active * 1.8, roughness: 0.25 });
    const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 0.55, 14), beaconMat); beacon.position.y = 0.85; head.add(beacon);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.44, 0.3, 14), std("#1b1c22")); cap.position.y = 1.25; head.add(cap);
    // red searchlight beams (additive cones)
    const beamMat = new THREE.MeshBasicMaterial({ color: "#ff3048", transparent: true, opacity: 0.1 * active, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false });
    for (const ang of [-0.34, 0.34]) {
      const beam = new THREE.Mesh(new THREE.ConeGeometry(1.4, 6.5, 16, 1, true), beamMat);
      beam.position.set(Math.sin(ang) * 3.0, 1.0, Math.cos(ang) * 3.0);
      beam.rotation.x = Math.PI / 2 + 0.1; beam.rotation.z = ang * 1.1;
      head.add(beam);
    }
    const light = new THREE.PointLight("#ff3048", 4 * active, 16, 2); light.position.set(0, 1.0, 0.8); head.add(light);
    g.add(head); g.traverse((o) => { if ((o as any).isMesh) { o.castShadow = true; } });
    scene.add(g);
    fx.push({
      object: g,
      update: (f) => {
        const t = f * 0.16 + phase;
        head.rotation.y = active > 0.05 ? Math.sin(t) * 0.75 + Math.sin(f * 0.37 + si) * 0.1 : 0.2;
        beaconMat.emissiveIntensity = 0.4 + active * (1.2 + 0.9 * Math.abs(Math.sin(f * 0.55 + si)));
        beaconMat.emissive.set(f % 6 < 3 ? "#ff2038" : "#ffd75e");
        beamMat.opacity = 0.07 * active + 0.04 * active * Math.abs(Math.sin(f * 0.4 + si));
        light.intensity = active * (3 + 2.5 * Math.abs(Math.sin(f * 0.5 + si)));
      },
    });
  });
  return fx;
};
