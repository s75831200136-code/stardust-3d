// ════════ 星弦弓：裝備弓時，J 鍵／攻擊鈕改成射箭；練習場的星靶射中給金幣 ════════
// 依賴主程式的 window.__G（scene、P、ground、BOXES、CIRCS、TICKS、toast、label、addGold、DUMMIES）與商店 window.__SHOP
import * as THREE from 'three';
import { playPay } from '../資料/背包.js';
import { GLTFLoader } from '../模型/three/examples/jsm/loaders/GLTFLoader.js';

const G = window.__G;
const { scene, P, ground, BOXES, CIRCS, TICKS, toast, label } = G;
const bowOn = () => window.__SHOP?.equipped === '星弦弓';

// ── 箭的外觀：金色箭身＋青色發光箭頭＋拖尾 ──
const shaftGeo = new THREE.CylinderGeometry(0.025, 0.025, 1.0, 6).rotateX(Math.PI / 2);
const tipGeo = new THREE.ConeGeometry(0.07, 0.22, 8).rotateX(Math.PI / 2).translate(0, 0, 0.6);
const finGeo = new THREE.BoxGeometry(0.16, 0.01, 0.16).translate(0, 0, -0.45);
const shaftMat = new THREE.MeshLambertMaterial({ color: 0xc9a227 });
const tipMat = new THREE.MeshBasicMaterial({ color: 0x9af4ff });
const finMat = new THREE.MeshLambertMaterial({ color: 0x1a3a7a });
const trailMat = new THREE.MeshBasicMaterial({ color: 0x7ce8ff, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false });
const trailGeo = new THREE.CylinderGeometry(0.0, 0.06, 2.2, 6, 1, true).rotateX(-Math.PI / 2).translate(0, 0, -1.3);
function makeArrow() {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(shaftGeo, shaftMat), new THREE.Mesh(tipGeo, tipMat));
  const f1 = new THREE.Mesh(finGeo, finMat), f2 = f1.clone(); f2.rotation.z = Math.PI / 2; g.add(f1, f2);
  const tr = new THREE.Mesh(trailGeo, trailMat); g.add(tr); g.userData.trail = tr;
  return g;
}

// ── 星靶練習場（南大道東側、稻草人旁邊）：射中 +5 金幣，15 秒後重新出現 ──
const TARGETS = [];
const ringTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  [['#c53030', 62], ['#faf7f2', 50], ['#1a3a5c', 38], ['#faf7f2', 26], ['#c9a227', 14]].forEach(([col, r]) => { g.fillStyle = col; g.beginPath(); g.arc(64, 64, r, 0, 7); g.fill(); });
  g.fillStyle = '#7ce8ff'; g.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = i % 2 ? 4 : 11; g.lineTo(64 + Math.sin(a) * rr, 64 - Math.cos(a) * rr); } g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
for (const [x, z, h] of [[16, 23, 2.2], [19, 29, 3.6], [16.5, 35, 2.8]]) {
  const g = new THREE.Group(); g.position.set(x, ground(x, z) + h, z);
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.75, 32), new THREE.MeshBasicMaterial({ map: ringTex, side: THREE.DoubleSide }));
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.06, 8, 32), new THREE.MeshLambertMaterial({ color: 0xc9a227, emissive: 0x3a2a00 }));
  g.add(face, rim); g.rotation.y = -Math.PI / 2;   // 靶面朝西（道路）
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, h - 0.7, 6), new THREE.MeshLambertMaterial({ color: 0x4a3a2a }));
  post.position.set(x, ground(x, z) + (h - 0.7) / 2, z); post.castShadow = true; scene.add(post, g);
  TARGETS.push({ g, x, z, y: g.position.y, h, alive: true, back: 0, spin: 0 });
}
label('🏹 星靶練習場', 17.5, 6, 29, '#7ce8ff', 0.8);

// ── 射箭 ──
const ARROWS = [];
let cool = 0;
function aimTarget() {
  // 小朋友友善：前方 35° 內、30 公尺內最近的星靶／稻草人自動瞄準
  const fx = Math.sin(P.yaw), fz = Math.cos(P.yaw); let best = null, bd = 30;
  const cand = [...TARGETS.filter(t => t.alive).map(t => ({ x: t.x, y: t.y, z: t.z })), ...(G.DUMMIES || []).map(d => ({ x: d.x, y: ground(d.x, d.z) + 1.65, z: d.z }))];
  for (const c of cand) { const dx = c.x - P.x, dz = c.z - P.z, d = Math.hypot(dx, dz); if (d < 1 || d > bd) continue;
    if ((dx * fx + dz * fz) / d < Math.cos(35 * Math.PI / 180)) continue; best = c; bd = d; }
  return best;
}
// ── 拉弓動作（Tripo 生成，布衣／騎士鎧各一份）：按下先拉弓，放箭那一刻才射出 ──
const DRAW_TS = 2, RELEASE = 1.1 / DRAW_TS;   // 動作在 1.1 秒放箭；播 2 倍速 → 0.55 秒
const DRAW_CLIPS = {};
const gl = new GLTFLoader();
[['0', '勇者布衣_拉弓'], ['1', '勇者騎士鎧_拉弓']].forEach(([k, f]) =>
  gl.load(`../模型/角色/動作片段/${encodeURIComponent(f)}.glb`, g => { const c = g.animations[0]; if (c) { c.name = 'bowdraw'; DRAW_CLIPS[k] = c; } }, undefined, () => {}));
const hooked = new WeakSet();
function playDraw() {
  const A = window.__heroAnim?.(); if (!A || A.busy || window.__heroLock) return false;
  const clip = DRAW_CLIPS[localStorage.getItem('stardust3d-outfit') || '0'] || DRAW_CLIPS['0']; if (!clip) return false;
  if (!A.act.bowdraw || A.act.bowdraw.getClip() !== clip) {
    const a = A.mixer.clipAction(clip); a.setLoop(THREE.LoopOnce); a.clampWhenFinished = true; a.timeScale = DRAW_TS; A.act.bowdraw = a;
  }
  if (!hooked.has(A.mixer)) { hooked.add(A.mixer); A.mixer.addEventListener('finished', e => { if (e.action === A.act.bowdraw) { A.busy = false; } }); }
  A.busy = true; A.cur = 'bowdraw'; A.act.bowdraw.reset().fadeIn(0.1).play();
  for (const k in A.act) if (k !== 'bowdraw' && A.act[k].isRunning()) A.act[k].fadeOut(0.1);
  return true;
}
let drawing = false;
function shoot() {
  if (cool > 0 || drawing) return;
  const tgt = aimTarget(); if (tgt) P.yaw = Math.atan2(tgt.x - P.x, tgt.z - P.z);
  if (!playDraw()) return fireArrow();
  drawing = true; cool = RELEASE + 0.45;
  setTimeout(() => { drawing = false; fireArrow(); }, RELEASE * 1000);
}
function fireArrow() {
  cool = Math.max(cool, 0.45);
  const tgt = aimTarget();
  const o = new THREE.Vector3(P.x + Math.sin(P.yaw) * 0.8, P.y + 1.5, P.z + Math.cos(P.yaw) * 0.8);
  let dir;
  if (tgt) { P.yaw = Math.atan2(tgt.x - P.x, tgt.z - P.z); o.set(P.x + Math.sin(P.yaw) * 0.8, P.y + 1.5, P.z + Math.cos(P.yaw) * 0.8);
    dir = new THREE.Vector3(tgt.x - o.x, tgt.y - o.y, tgt.z - o.z).normalize(); }
  else dir = new THREE.Vector3(Math.sin(P.yaw), 0.04, Math.cos(P.yaw)).normalize();
  const a = makeArrow(); a.position.copy(o); scene.add(a);
  ARROWS.push({ m: a, v: dir.multiplyScalar(42), life: 1.6, stuck: 0 });
}
const tmp = new THREE.Vector3(), prev = new THREE.Vector3(), seg = new THREE.Line3(), cp = new THREE.Vector3();
// 這一幀箭飛過的線段離某點多近（避免箭太快直接穿過靶）
const segDist = (x, y, z) => { seg.closestPointToPoint(cp.set(x, y, z), true, tmp2); return tmp2.distanceTo(cp); };
const tmp2 = new THREE.Vector3();
function hitWorld(p) {
  if (p.y < ground(p.x, p.z) + 0.05) return true;
  for (const b of BOXES) if (p.x > b.x0 && p.x < b.x1 && p.z > b.z0 && p.z < b.z1 && p.y < (b.y0 || 0) + 12) return true;
  for (const c of CIRCS) if (c.r > 0 && Math.hypot(p.x - c.x, p.z - c.z) < c.r && p.y < 8) return true;
  return false;
}
TICKS.push((t, dt) => {
  cool = Math.max(0, cool - dt);
  for (let i = ARROWS.length - 1; i >= 0; i--) {
    const A = ARROWS[i];
    if (A.stuck > 0) { A.stuck -= dt; if (A.stuck <= 0) { scene.remove(A.m); ARROWS.splice(i, 1); } continue; }
    A.v.y -= 6 * dt; prev.copy(A.m.position); tmp.copy(prev).addScaledVector(A.v, dt); seg.set(prev, tmp);
    A.m.lookAt(tmp); A.m.position.copy(tmp); A.life -= dt;
    let hit = false;
    for (const T of TARGETS) { if (!T.alive) continue;
      if (segDist(T.x, T.y, T.z) < 0.85) { hit = true; T.alive = false; T.back = 15; T.spin = 1;
        toast('🎯 命中！' + playPay(G, 5)); break; } }
    if (!hit) for (const d of G.DUMMIES || []) if (segDist(d.x, ground(d.x, d.z) + 1.6, d.z) < 0.9) { hit = true; d.wob = 1; toast('🎯 命中稻草人！'); break; }
    if (hit || hitWorld(tmp)) { A.stuck = 1.2; A.m.userData.trail.visible = false; continue; }
    if (A.life <= 0) { scene.remove(A.m); ARROWS.splice(i, 1); }
  }
  for (const T of TARGETS) {
    if (T.spin > 0) { T.spin = Math.max(0, T.spin - dt * 1.5); T.g.rotation.x += dt * 14 * T.spin; T.g.scale.setScalar(Math.max(0.01, T.spin)); }
    else if (!T.alive) { T.g.visible = false; T.back -= dt; if (T.back <= 0) { T.alive = true; T.g.visible = true; T.g.rotation.x = 0; T.g.scale.setScalar(1); } }
    else T.g.position.y = T.y + Math.sin(t * 1.4 + T.x) * 0.12;
  }
  // 攻擊鈕的字跟著裝備換
  const LBL = (window.__ATK_LABELS ||= {}); LBL['星弦弓'] = '🏹 射箭';
  const want = LBL[window.__SHOP?.equipped] || '⚔ 揮劍';
  if (slashBtn && slashBtn.textContent !== want) slashBtn.textContent = want;
});

// ── 接管 J 鍵與攻擊鈕：裝備弓時射箭，其他時候照原本揮劍 ──
const slashBtn = document.getElementById('slash');
addEventListener('keydown', e => { if (e.code === 'KeyJ' && bowOn() && !e.repeat) { e.stopImmediatePropagation(); shoot(); } }, true);
slashBtn?.addEventListener('click', e => { if (bowOn()) { e.stopImmediatePropagation(); shoot(); } }, true);
window.__BOW = { shoot, fireArrow, DRAW_CLIPS, TARGETS, ARROWS };
