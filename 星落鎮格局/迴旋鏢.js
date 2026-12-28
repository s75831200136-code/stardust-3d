// ════════ 星輪迴旋鏢：裝備時 J 鍵／攻擊鈕丟出，飛出去會繞回來；能打靶、能把遠處的星光寶石帶回來 ════════
// 依賴主程式的 window.__G（scene、P、ground、BOXES、CIRCS、TICKS、toast、label、addGold、DUMMIES）、商店 window.__SHOP、弓箭 window.__BOW（星靶）
import * as THREE from 'three';
import { playPay } from '../資料/背包.js';
import { GLTFLoader } from '../模型/three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../模型/three/examples/jsm/libs/meshopt_decoder.module.js';

const G = window.__G;
const { scene, P, ground, BOXES, CIRCS, TICKS, toast, label } = G;
const ID = '星輪迴旋鏢';
const on = () => window.__SHOP?.equipped === ID;
(window.__ATK_LABELS ||= {})[ID] = '🌀 丟出';

// ── 星光寶石：放在走不到的地方（小溪上空、南大道高空、溪邊高處），只能用迴旋鏢拿 ──
const SAVE_KEY = 'stardust3d-gems-v1';
const got = new Set((() => { try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || []; } catch { return []; } })());
const GEMS = [];
const gemMat = new THREE.MeshLambertMaterial({ color: 0x7ce8ff, emissive: 0x1a6a8a });
[['溪上寶石', 37, -30, 1.4], ['高空寶石', 0, 24, 6.2], ['溪橋寶石', 37, 30, 1.4]].forEach(([id, x, z, h]) => {
  if (got.has(id)) return;
  const g = new THREE.Group(); g.position.set(x, ground(x, z) + h, z);
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), gemMat); gem.scale.y = 1.5; g.add(gem);
  const halo = new THREE.PointLight(0x7ce8ff, 10, 6); g.add(halo);
  scene.add(g); GEMS.push({ id, g, x, z, y: g.position.y, taken: false });
});
const saveGems = () => localStorage.setItem(SAVE_KEY, JSON.stringify([...got]));

// ── 迴旋鏢模型（飛行用；手上那把在飛的時候藏起來） ──
const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
let proto = null;
loader.load(`../模型/武器/遊戲用/${encodeURIComponent(ID)}.glb`, gl => {
  const m = gl.scene; m.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(m), sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3());
  const k = 0.9 / Math.max(sz.x, sz.y, sz.z); m.scale.setScalar(k); m.position.set(-c.x * k, -c.y * k, -c.z * k);
  // 讓最扁的那一面躺平（旋轉軸朝上）
  const flat = sz.x <= sz.y && sz.x <= sz.z ? 'x' : sz.z <= sz.y ? 'z' : 'y';
  const p = new THREE.Group(); p.add(m);
  if (flat === 'x') m.rotation.z = Math.PI / 2; else if (flat === 'z') m.rotation.x = Math.PI / 2;
  proto = p;
}, undefined, () => {});
function makeFlyer() {
  if (proto) return proto.clone(true);
  const g = new THREE.Group();   // 模型還沒載到時的備用外觀
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.06, 0.18), new THREE.MeshLambertMaterial({ color: 0xc9a227 }));
  const b2 = blade.clone(); b2.rotation.y = Math.PI / 2; g.add(blade, b2); return g;
}

// ── 飛行：往前飛 16 公尺，前段減速，然後追著勇者飛回來 ──
const RANGE = 16, SPEED = 22;
let fly = null;
const setHeld = v => { const h = window.__SHOP?.held; if (h) h.visible = v; };
function throwIt() {
  if (fly) return;
  let fx = Math.sin(P.yaw), fz = Math.cos(P.yaw);
  // 自動瞄準：前方 40° 內最近的寶石或星靶
  const cands = [...GEMS.filter(g => !g.taken).map(g => ({ x: g.x, y: g.y, z: g.z })),
    ...(window.__BOW?.TARGETS || []).filter(t => t.alive).map(t => ({ x: t.x, y: t.y, z: t.z }))];
  let best = null, bd = RANGE + 2;
  for (const c of cands) { const dx = c.x - P.x, dz = c.z - P.z, d = Math.hypot(dx, dz); if (d < 1 || d > bd) continue;
    if ((dx * fx + dz * fz) / d < Math.cos(40 * Math.PI / 180)) continue; best = c; bd = d; }
  const m = makeFlyer(); const start = new THREE.Vector3(P.x + fx * 0.8, P.y + 1.4, P.z + fz * 0.8);
  let dir;
  if (best) { P.yaw = Math.atan2(best.x - P.x, best.z - P.z); dir = new THREE.Vector3(best.x - start.x, best.y - start.y, best.z - start.z); }
  else dir = new THREE.Vector3(Math.sin(P.yaw), 0, Math.cos(P.yaw));
  const dist = best ? Math.min(RANGE, dir.length() + 1.5) : RANGE; dir.normalize();
  m.position.copy(start); scene.add(m); setHeld(false);
  fly = { m, start, dir, dist, d: 0, back: false, carry: null, hitSet: new Set(), t: 0 };
}
function blocked(p) {
  if (p.y < ground(p.x, p.z) + 0.1) return true;
  for (const b of BOXES) if (p.x > b.x0 && p.x < b.x1 && p.z > b.z0 && p.z < b.z1 && p.y < (b.y0 || 0) + 12) return true;
  for (const c of CIRCS) if (c.r > 0 && Math.hypot(p.x - c.x, p.z - c.z) < c.r && p.y < 6) return true;
  return false;
}
const tmp = new THREE.Vector3();
TICKS.push((t, dt) => {
  for (const g of GEMS) if (!g.taken) { g.g.rotation.y += dt * 1.5; g.g.position.y = g.y + Math.sin(t * 2 + g.x) * 0.15; }
  if (!fly) return;
  const F = fly; F.t += dt; F.m.rotation.y += dt * 22;
  if (!F.back) {
    const sp = SPEED * Math.max(0.35, 1 - F.d / F.dist * 0.65);
    tmp.copy(F.m.position).addScaledVector(F.dir, sp * dt); F.d += sp * dt;
    if (blocked(tmp)) F.back = true; else F.m.position.copy(tmp);
    if (F.d >= F.dist) F.back = true;
  } else {
    const home = tmp.set(P.x, P.y + 1.4, P.z), to = home.sub(F.m.position), L = to.length();
    if (L < 0.9) {   // 接住
      scene.remove(F.m); setHeld(true);
      if (F.carry) { F.carry.g.parent?.remove(F.carry.g); got.add(F.carry.id); saveGems(); G.addGold(10); toast(`💎 拿到星光寶石！💰 +10（${got.size}/3）`); }
      fly = null; return;
    }
    F.m.position.addScaledVector(to.normalize(), Math.min(L, SPEED * 1.1 * dt));
  }
  const p = F.m.position;
  // 撿寶石（帶回來才算數）
  if (!F.carry) for (const g of GEMS) if (!g.taken && p.distanceTo(g.g.position) < 1.1) {
    g.taken = true; F.carry = g; F.m.add(g.g); g.g.position.set(0, 0.5, 0); F.back = true; break; }
  // 打星靶
  for (const T of window.__BOW?.TARGETS || []) if (T.alive && !F.hitSet.has(T) && Math.hypot(p.x - T.x, p.y - T.y, p.z - T.z) < 1.0) {
    F.hitSet.add(T); T.alive = false; T.back = 15; T.spin = 1; toast('🎯 迴旋鏢命中！' + playPay(G, 5)); }
  // 打稻草人
  for (const d of G.DUMMIES || []) if (!F.hitSet.has(d) && Math.hypot(p.x - d.x, p.z - d.z) < 0.9 && p.y < ground(d.x, d.z) + 2.6) { F.hitSet.add(d); d.wob = 1; }
  if (F.t > 6) { scene.remove(F.m); setHeld(true); if (F.carry) { F.carry.taken = false; scene.add(F.carry.g); F.carry.g.position.set(F.carry.x, F.carry.y, F.carry.z); } fly = null; }   // 保險：太久沒接到就收回
});

// ── 接管 J 鍵與攻擊鈕 ──
const btn = document.getElementById('slash');
addEventListener('keydown', e => { if (e.code === 'KeyJ' && on() && !e.repeat) { e.stopImmediatePropagation(); throwIt(); } }, true);
btn?.addEventListener('click', e => { if (on()) { e.stopImmediatePropagation(); throwIt(); } }, true);
label('💎 寶石在溪上、天上…用迴旋鏢拿！', 0, 8, 24, '#7ce8ff', 0.7);
window.__BOOM = { throwIt, GEMS, get fly() { return fly; } };
