// ════════ 星爆炸彈：裝備時 J 鍵／攻擊鈕往前丟，引信 2 秒後爆炸；能炸開裂岩（底下藏寶）、打星靶、震稻草人 ════════
// 依賴主程式的 window.__G（scene、P、ground、BOXES、CIRCS、TICKS、toast、label、addGold、DUMMIES）、商店 window.__SHOP、弓箭 window.__BOW（星靶）
// 小朋友友善：炸彈不會傷到勇者，只會把勇者輕輕推開
import * as THREE from 'three';
import { GLTFLoader } from '../模型/three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../模型/three/examples/jsm/libs/meshopt_decoder.module.js';

const G = window.__G;
const { scene, P, ground, CIRCS, TICKS, toast, label } = G;
const ID = '星爆炸彈';
const on = () => window.__SHOP?.equipped === ID;
(window.__ATK_LABELS ||= {})[ID] = '💣 丟炸彈';
const FUSE = 2.0, RADIUS = 3.6;

// ── 裂岩：有裂縫、會發光的大石頭，擋住底下的寶藏；只有炸彈炸得開 ──
const SAVE_KEY = 'stardust3d-rocks-v1';
const broken = new Set((() => { try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || []; } catch { return []; } })());
const saveRocks = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify([...broken])); } catch {} };
const rockMat = new THREE.MeshLambertMaterial({ color: 0x6b6258, flatShading: true });
const crackMat = new THREE.MeshBasicMaterial({ color: 0xffa040 });
const ROCKS = [];
[['西牆裂岩', -55, 10], ['東牆裂岩', 52, 12], ['東南裂岩', 45, 48]].forEach(([id, x, z]) => {
  if (broken.has(id)) return;
  const g = new THREE.Group(); const y = ground(x, z); g.position.set(x, y, z);
  const body = new THREE.Mesh(new THREE.DodecahedronGeometry(1.6, 1), rockMat); body.scale.set(1.15, 0.85, 1); body.position.y = 1.1; body.castShadow = true; g.add(body);
  for (let i = 0; i < 5; i++) {   // 發光的裂縫
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9 + Math.random() * 0.6, 0.06), crackMat);
    const a = i / 5 * Math.PI * 2 + 0.3; c.position.set(Math.sin(a) * 1.72, 1.1 + (Math.random() - 0.5) * 0.4, Math.cos(a) * 1.6);
    c.rotation.set((Math.random() - 0.5) * 0.8, a, (Math.random() - 0.5) * 0.9); g.add(c);
  }
  const glow = new THREE.PointLight(0xff9a40, 3, 4); glow.position.y = 1.2; g.add(glow);
  scene.add(g);
  const circ = { x, z, r: 1.9 }; CIRCS.push(circ);
  ROCKS.push({ id, g, x, z, y, circ, glow });
});
label('💣 有裂縫的石頭…用炸彈試試！', -48, 4, 10, '#ffb060', 0.7);

// ── 炸彈模型 ──
const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
let proto = null;
loader.load(`../模型/武器/遊戲用/${encodeURIComponent(ID)}.glb`, gl => {
  const m = gl.scene; m.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(m), sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3());
  const k = 0.7 / Math.max(sz.x, sz.y, sz.z); m.scale.setScalar(k); m.position.set(-c.x * k, -c.y * k, -c.z * k);
  const p = new THREE.Group(); p.add(m); proto = p;
}, undefined, () => {});
function makeBomb() {
  const g = new THREE.Group();
  if (proto) g.add(proto.clone(true));
  else g.add(new THREE.Mesh(new THREE.SphereGeometry(0.33, 16, 12), new THREE.MeshLambertMaterial({ color: 0x1a2a5a })));
  const spark = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffe070 }));
  spark.position.y = 0.42; g.add(spark);
  const light = new THREE.PointLight(0xffc040, 4, 3); light.position.y = 0.45; g.add(light);
  return { g, spark, light };
}

// ── 爆炸特效：火光球＋衝擊環＋火花 ──
const FX = [];
const fxMat = () => new THREE.MeshBasicMaterial({ color: 0xffd070, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
function boomFx(pos) {
  const ball = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), fxMat()); ball.position.copy(pos);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.8, 1.1, 40), fxMat()); ring.rotation.x = -Math.PI / 2; ring.position.set(pos.x, ground(pos.x, pos.z) + 0.08, pos.z);
  ring.material.color.set(0x7ce8ff);
  const flash = new THREE.PointLight(0xffb050, 60, 18); flash.position.copy(pos).y += 1;
  const sparks = [];
  for (let i = 0; i < 24; i++) {
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.12), fxMat()); s.position.copy(pos);
    if (i % 3 === 0) s.material.color.set(0x9af4ff);
    const a = Math.random() * Math.PI * 2, up = 3 + Math.random() * 5, sp = 4 + Math.random() * 5;
    sparks.push({ m: s, v: new THREE.Vector3(Math.cos(a) * sp, up, Math.sin(a) * sp) }); scene.add(s);
  }
  scene.add(ball, ring, flash);
  FX.push({ ball, ring, flash, sparks, t: 0 });
}

// ── 丟炸彈：往前拋 5 公尺，落地後滾一下停住 ──
const BOMBS = [];
function throwIt() {
  if (BOMBS.length) return;   // 一次只能有一顆
  const fx = Math.sin(P.yaw), fz = Math.cos(P.yaw);
  const b = makeBomb(); b.g.position.set(P.x + fx * 0.7, P.y + 1.5, P.z + fz * 0.7); scene.add(b.g);
  b.v = new THREE.Vector3(fx * 5.5, 4.5, fz * 5.5); b.t = 0; b.rest = false;
  BOMBS.push(b);
  const held = window.__SHOP?.held; if (held) held.visible = false;
}
function explode(b) {
  const p = b.g.position.clone(); scene.remove(b.g);
  const held = window.__SHOP?.held; if (held) held.visible = true;
  boomFx(p);
  // 炸開裂岩
  for (const R of ROCKS) if (!broken.has(R.id) && Math.hypot(R.x - p.x, R.z - p.z) < RADIUS + 1.6) {
    broken.add(R.id); saveRocks();
    const i = CIRCS.indexOf(R.circ); if (i >= 0) CIRCS.splice(i, 1);
    R.dying = 0; R.glow.intensity = 0;
    G.addGold(20); toast(`💥 裂岩炸開了！裡面藏著寶藏 💰 +20（${broken.size}/3）`);
  }
  // 星靶
  for (const T of window.__BOW?.TARGETS || []) if (T.alive && Math.hypot(T.x - p.x, T.z - p.z) < RADIUS) {
    T.alive = false; T.back = 15; T.spin = 1; G.addGold(5); toast('🎯 炸到星靶！💰 +5'); }
  // 稻草人
  for (const d of G.DUMMIES || []) if (Math.hypot(d.x - p.x, d.z - p.z) < RADIUS) d.wob = 1.5;
  // 勇者太近就輕輕推開（不扣血）
  const dx = P.x - p.x, dz = P.z - p.z, dd = Math.hypot(dx, dz);
  if (dd < RADIUS && dd > 0.01) { push.set(dx / dd, 0, dz / dd).multiplyScalar((RADIUS - dd) * 1.6); pushT = 0.25; toast('💨 哇！離炸彈遠一點！'); }
}
const push = new THREE.Vector3(); let pushT = 0;

TICKS.push((t, dt) => {
  // 炸彈飛行與引信
  for (let i = BOMBS.length - 1; i >= 0; i--) {
    const b = BOMBS[i]; b.t += dt; const p = b.g.position;
    if (!b.rest) {
      b.v.y -= 14 * dt; p.addScaledVector(b.v, dt); b.g.rotation.x += dt * 6;
      const gy = ground(p.x, p.z) + 0.35;
      if (p.y <= gy) { p.y = gy; if (Math.abs(b.v.y) > 2.5) { b.v.y *= -0.35; b.v.x *= 0.5; b.v.z *= 0.5; } else { b.rest = true; } }
      for (const c of CIRCS) { const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz); if (c.r > 0 && d < c.r + 0.3) { p.x = c.x + dx / d * (c.r + 0.3); p.z = c.z + dz / d * (c.r + 0.3); b.v.x *= -0.3; b.v.z *= -0.3; } }
    }
    // 引信越燒越快閃
    const left = FUSE + 0.6 - b.t, blink = Math.sin(b.t * (8 + (FUSE - Math.max(0, left)) * 14)) > 0;
    b.spark.visible = blink; b.light.intensity = blink ? 5 : 1;
    const sw = 1 + (left < 0.6 ? (0.6 - left) * 0.5 : 0); b.g.scale.setScalar(sw);
    if (b.t >= FUSE + 0.6) { BOMBS.splice(i, 1); explode(b); }
  }
  // 爆炸特效
  for (let i = FX.length - 1; i >= 0; i--) {
    const f = FX[i]; f.t += dt; const k = f.t / 0.7;
    f.ball.scale.setScalar(0.5 + k * RADIUS); f.ball.material.opacity = Math.max(0, 0.9 - k * 1.2);
    f.ring.scale.setScalar(1 + k * RADIUS * 1.2); f.ring.material.opacity = Math.max(0, 0.9 - k);
    f.flash.intensity = Math.max(0, 60 * (1 - k * 2));
    for (const s of f.sparks) { s.v.y -= 12 * dt; s.m.position.addScaledVector(s.v, dt); s.m.rotation.x += dt * 8; s.m.material.opacity = Math.max(0, 1 - k); }
    if (k >= 1.2) { scene.remove(f.ball, f.ring, f.flash); f.sparks.forEach(s => scene.remove(s.m)); FX.splice(i, 1); }
  }
  // 裂岩碎掉：縮小下沉
  for (const R of ROCKS) if (R.dying !== undefined && R.g.parent) {
    R.dying += dt; R.g.scale.setScalar(Math.max(0.01, 1 - R.dying * 1.6)); R.g.rotation.y += dt * 4;
    if (R.dying > 0.65) scene.remove(R.g);
  }
  // 被炸飛的推力
  if (pushT > 0) { pushT -= dt; P.x += push.x * dt * 4; P.z += push.z * dt * 4; }
  // 裂縫光呼吸
  for (const R of ROCKS) if (!broken.has(R.id)) R.glow.intensity = 2 + Math.sin(t * 3 + R.x) * 1.2;
});

// ── 接管 J 鍵與攻擊鈕 ──
const btn = document.getElementById('slash');
addEventListener('keydown', e => { if (e.code === 'KeyJ' && on() && !e.repeat) { e.stopImmediatePropagation(); throwIt(); } }, true);
btn?.addEventListener('click', e => { if (on()) { e.stopImmediatePropagation(); throwIt(); } }, true);
window.__BOMB = { throwIt, ROCKS, BOMBS };
