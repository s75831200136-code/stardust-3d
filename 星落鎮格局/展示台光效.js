// ════════ 武器展示台光效：依稀有度發光（傳說＝金、史詩＝紫、稀有＝藍）════════
// 每件武器：台面旋轉魔法陣＋光柱＋往上飄的星屑；傳說級多三顆繞著武器轉的小星星；頭上掛名牌
// 位置對應 index.html 的 WEAPON_SHOW（兩座展示台，z = 42.2）
import * as THREE from 'three';

const G = window.__G;
const { scene, ground, TICKS, label } = G;
const RANK = { '傳說': 0xffb020, '史詩': 0xc07cff, '稀有': 0x5ad0ff };
const ITEMS = [
  { id: '星落之劍', x: -53.6, h: 2.4, rank: '傳說' },
  { id: '星落之盾', x: -50.6, h: 1.9, rank: '史詩' },
  { id: '星弦弓', x: -42.4, h: 2.4, rank: '傳說' },
  { id: '星輪迴旋鏢', x: -39.6, h: 1.6, rank: '史詩' },
  { id: '星爆炸彈', x: -36.8, h: 1.2, rank: '稀有' }
];
const Z = 42.2;

// ── 貼圖：魔法陣、光柱漸層、星點（用 canvas 畫，不用外部圖） ──
function circleTex() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.translate(128, 128); g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 6;
  for (const [r, w] of [[120, 4], [104, 2], [70, 2.5]]) { g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.stroke(); }
  g.lineWidth = 2.5; g.beginPath();   // 八芒星
  for (let i = 0; i <= 8; i++) { const a = i * Math.PI * 3 / 4; const p = [Math.sin(a) * 104, -Math.cos(a) * 104]; i ? g.lineTo(...p) : g.moveTo(...p); } g.stroke();
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; g.beginPath(); g.arc(Math.sin(a) * 112, -Math.cos(a) * 112, i % 3 ? 2 : 4, 0, Math.PI * 2); g.fill(); }   // 符文點
  for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 4; g.save(); g.rotate(a); g.fillRect(-3, -70, 6, 18); g.restore(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function beamTex() {
  const c = document.createElement('canvas'); c.width = 4; c.height = 128; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.7, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0.9)');
  g.fillStyle = gr; g.fillRect(0, 0, 4, 128); return new THREE.CanvasTexture(c);
}
function dotTex() {
  const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d');
  const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, '#fff'); gr.addColorStop(0.3, 'rgba(255,255,255,0.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c);
}
const CIRCLE = circleTex(), BEAM = beamTex(), DOT = dotTex();
const add = (color, map, opacity = 1) => new THREE.MeshBasicMaterial({ color, map, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });

const FX = [];
ITEMS.forEach((it, i) => {
  const col = RANK[it.rank], top = ground(it.x, Z) + 1.03;
  const g = new THREE.Group(); g.position.set(it.x, top, Z); scene.add(g);
  // 台面魔法陣（兩層反向轉）
  const c1 = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), add(col, CIRCLE, 0.95)); c1.rotation.x = -Math.PI / 2;
  const c2 = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.15), add(0xffffff, CIRCLE, 0.5)); c2.rotation.x = -Math.PI / 2; c2.position.y = 0.01;
  // 光柱
  const beamH = it.h + 2.2;
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, beamH, 24, 1, true), add(col, BEAM, 0.55)); beam.position.y = beamH / 2;
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, beamH * 0.8, 12, 1, true), add(0xffffff, BEAM, 0.35)); core.position.y = beamH * 0.4;
  g.add(c1, c2, beam, core);
  // 往上飄的星屑
  const N = it.rank === '傳說' ? 40 : 26, pos = new Float32Array(N * 3), seed = [];
  for (let k = 0; k < N; k++) { const a = Math.random() * Math.PI * 2, r = 0.2 + Math.random() * 0.55; seed.push({ a, r, y: Math.random() * beamH, s: 0.5 + Math.random() * 0.9 }); }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: col, map: DOT, size: 0.2, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  g.add(pts);
  // 傳說級：三顆繞著武器轉的小星星
  const orbs = [];
  if (it.rank === '傳說') for (let k = 0; k < 3; k++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: DOT, color: 0xfff0b0, blending: THREE.AdditiveBlending, depthWrite: false })); s.scale.setScalar(0.45); g.add(s); orbs.push(s);
  }
  // 名牌
  const W = window.__SHOP?.GOODS?.find(q => q.id === it.id);
  label(`${it.rank}・${W?.name || it.id}`, it.x, top + it.h + 1.05, Z, '#' + col.toString(16).padStart(6, '0'), 0.42);
  FX.push({ it, c1, c2, beam, core, pts, pos, seed, beamH, orbs, ph: i * 1.7 });
});

TICKS.push((t, dt) => {
  for (const f of FX) {
    f.c1.rotation.z += dt * 0.6; f.c2.rotation.z -= dt * 1.1;
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.2 + f.ph);
    f.c1.material.opacity = 0.65 + pulse * 0.35; f.beam.material.opacity = 0.35 + pulse * 0.3; f.core.material.opacity = 0.2 + pulse * 0.25;
    f.beam.scale.x = f.beam.scale.z = 1 + pulse * 0.06;
    for (let k = 0; k < f.seed.length; k++) {
      const s = f.seed[k]; s.y += dt * s.s; if (s.y > f.beamH) s.y = 0;
      const a = s.a + t * 0.8; f.pos[k * 3] = Math.cos(a) * s.r; f.pos[k * 3 + 1] = s.y; f.pos[k * 3 + 2] = Math.sin(a) * s.r;
    }
    f.pts.geometry.attributes.position.needsUpdate = true;
    f.orbs.forEach((o, k) => { const a = t * 1.6 + k * Math.PI * 2 / 3; o.position.set(Math.cos(a) * 0.85, 1.0 + f.it.h / 2 + Math.sin(t * 2 + k) * 0.5, Math.sin(a) * 0.85); });
  }
});
window.__SHOWCASE = FX;
