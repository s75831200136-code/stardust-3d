// ════════ 星落之盾：裝備時「按住」J 鍵／攻擊鈕舉盾，前方出現星光護罩；星砲台的星球彈打到護罩會反彈回去 ════════
// 依賴主程式的 window.__G（scene、P、ground、CIRCS、TICKS、toast、label、addGold）與商店 window.__SHOP
// 小朋友友善：沒擋到只會被輕輕推開，不扣血
import * as THREE from 'three';
import { playPay } from '../資料/背包.js';
import { GLTFLoader } from '../模型/three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../模型/three/examples/jsm/libs/meshopt_decoder.module.js';

const G = window.__G;
const { scene, P, ground, CIRCS, TICKS, toast, label } = G;
const ID = '星落之盾';
const on = () => window.__SHOP?.equipped === ID;
(window.__ATK_LABELS ||= {})[ID] = '🛡 按住舉盾';

// ── 舉盾時的外觀：盾移到胸前＋半透明星光護罩 ──
const front = new THREE.Group(); front.visible = false; scene.add(front);
const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
loader.load(`../模型/武器/遊戲用/${encodeURIComponent(ID)}.glb`, gl => {
  const m = gl.scene; m.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(m), sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3());
  const k = 1.0 / Math.max(sz.x, sz.y, sz.z); m.scale.setScalar(k); m.position.set(-c.x * k, -c.y * k, -c.z * k);
  const thin = sz.x <= sz.y && sz.x <= sz.z ? 'x' : sz.z <= sz.y ? 'z' : 'y';   // 讓盾面朝前
  const p = new THREE.Group(); p.add(m); if (thin === 'x') p.rotation.y = Math.PI / 2; else if (thin === 'y') p.rotation.x = Math.PI / 2;
  p.position.set(0, 1.35, 0.75); front.add(p);
}, undefined, () => {});
const domeMat = new THREE.MeshBasicMaterial({ color: 0x7ce8ff, transparent: true, opacity: 0.22, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false });
const dome = new THREE.Mesh(new THREE.SphereGeometry(1.5, 24, 12, -Math.PI / 2.6, Math.PI / 1.3, Math.PI * 0.12, Math.PI * 0.62), domeMat);
dome.position.y = 1.2; front.add(dome);
const rim = new THREE.PointLight(0x7ce8ff, 6, 5); rim.position.set(0, 1.4, 1); front.add(rim);

let blocking = false, flashT = 0;
const setBlock = v => {
  if (v && !on()) return;
  blocking = v; front.visible = v;
  const held = window.__SHOP?.held; if (held) held.visible = !v;
};

// ── 星砲台：勇者靠近就慢慢射星球彈；舉盾擋下會反彈，打回砲台 +10 金幣 ──
const CX = -25, CZ = -32, CY = ground(CX, CZ);
const tower = new THREE.Group(); tower.position.set(CX, CY, CZ); scene.add(tower);
const stoneM = new THREE.MeshLambertMaterial({ color: 0x5a6478, flatShading: true });
const goldM = new THREE.MeshLambertMaterial({ color: 0xc9a227 });
const base = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.4, 1.4, 8), stoneM); base.position.y = 0.7; base.castShadow = true;
const head = new THREE.Group(); head.position.y = 1.9;
const ball = new THREE.Mesh(new THREE.SphereGeometry(0.75, 16, 12), stoneM);
const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.4, 1.2, 12).rotateX(Math.PI / 2), goldM); barrel.position.z = 0.75;
const eye = new THREE.Mesh(new THREE.CircleGeometry(0.24, 16), new THREE.MeshBasicMaterial({ color: 0xffb040 })); eye.position.z = 1.36;
head.add(ball, barrel, eye); tower.add(base, head);
const tLight = new THREE.PointLight(0xffb040, 4, 6); tLight.position.y = 2.2; tower.add(tLight);
CIRCS.push({ x: CX, z: CZ, r: 1.4 });
label('🛡 星砲台：舉盾把星球彈回去！', CX, 4.2, CZ, '#7ce8ff', 0.7);

const SHOTS = [];
const shotMat = new THREE.MeshBasicMaterial({ color: 0xffc860 });
const backMat = new THREE.MeshBasicMaterial({ color: 0x9af4ff });
let fireT = 2, dizzy = 0, hits = 0;
const push = new THREE.Vector3(); let pushT = 0;
function fire() {
  const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 1), shotMat);
  const from = new THREE.Vector3(CX, CY + 1.9, CZ), to = new THREE.Vector3(P.x, P.y + 1.3, P.z);
  const dir = to.sub(from).normalize(); m.position.copy(from).addScaledVector(dir, 1.4);
  const glow = new THREE.PointLight(0xffb040, 3, 3); m.add(glow);
  scene.add(m); SHOTS.push({ m, glow, v: dir.multiplyScalar(7), back: false, life: 5 });
}
const fwd = new THREE.Vector3();
TICKS.push((t, dt) => {
  // 舉盾外觀跟著勇者
  if (blocking && !on()) setBlock(false);
  front.position.set(P.x, P.y, P.z); front.rotation.y = P.yaw;
  flashT = Math.max(0, flashT - dt); domeMat.opacity = 0.22 + flashT * 1.2 + Math.sin(t * 6) * 0.04; rim.intensity = 6 + flashT * 40;
  // 砲台轉頭對準勇者
  const dx = P.x - CX, dz = P.z - CZ, d = Math.hypot(dx, dz);
  dizzy = Math.max(0, dizzy - dt);
  if (dizzy > 0) { head.rotation.y += dt * 9; eye.material.color.set(0x7ce8ff); }
  else { head.rotation.y = Math.atan2(dx, dz); eye.material.color.set(0xffb040); }
  tLight.intensity = d < 14 ? 4 + Math.sin(t * 5) * 2 : 1.5;
  if (d < 14 && d > 2.5 && dizzy <= 0) { fireT -= dt; if (fireT <= 0) { fireT = 2.6; fire(); } } else fireT = Math.min(fireT, 1.2);
  // 星球彈
  for (let i = SHOTS.length - 1; i >= 0; i--) {
    const S = SHOTS[i]; S.life -= dt; S.m.position.addScaledVector(S.v, dt); S.m.rotation.y += dt * 5;
    const p = S.m.position; let dead = S.life <= 0 || p.y < ground(p.x, p.z);
    if (!S.back) {
      const hx = p.x - P.x, hz = p.z - P.z, hy = p.y - (P.y + 1.2);
      if (Math.hypot(hx, hz) < 1.6 && Math.abs(hy) < 1.4) {
        fwd.set(Math.sin(P.yaw), 0, Math.cos(P.yaw));
        const facing = (hx * fwd.x + hz * fwd.z) / Math.max(0.01, Math.hypot(hx, hz));
        if (blocking && facing > 0.25) {   // 擋下：彈回砲台
          S.back = true; S.m.material = backMat; S.glow.color.set(0x7ce8ff); flashT = 0.35;
          S.v.set(CX - p.x, CY + 1.9 - p.y, CZ - p.z).normalize().multiplyScalar(13); S.life = 3;
          toast('🛡 擋住了！');
        } else if (Math.hypot(hx, hz) < 0.9) {   // 沒擋到：被輕輕推開
          dead = true; push.set(S.v.x, 0, S.v.z).normalize(); pushT = 0.3;
          toast(on() ? '💥 哎呀！按住 J 舉盾擋擋看！' : '💥 哎呀！去鐵叔那裡買盾牌來擋吧！');
        }
      }
    } else if (Math.hypot(p.x - CX, p.y - (CY + 1.9), p.z - CZ) < 1.1) {   // 打回砲台
      dead = true; dizzy = 4; hits++; toast('✨ 星球彈打回去了！砲台暈頭轉向 ' + playPay(G, 10));
    }
    if (dead) { scene.remove(S.m); SHOTS.splice(i, 1); }
  }
  if (pushT > 0) { pushT -= dt; P.x += push.x * dt * 8; P.z += push.z * dt * 8; }
});

// ── 按住 J 鍵／攻擊鈕舉盾，放開就收盾 ──
const btn = document.getElementById('slash');
addEventListener('keydown', e => { if (e.code === 'KeyJ' && on()) { e.stopImmediatePropagation(); if (!e.repeat) setBlock(true); } }, true);
addEventListener('keyup', e => { if (e.code === 'KeyJ' && blocking) { e.stopImmediatePropagation(); setBlock(false); } }, true);
btn?.addEventListener('pointerdown', e => { if (on()) { e.stopImmediatePropagation(); setBlock(true); } }, true);
for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) btn?.addEventListener(ev, () => { if (blocking) setBlock(false); }, true);
btn?.addEventListener('click', e => { if (on()) e.stopImmediatePropagation(); }, true);
addEventListener('blur', () => blocking && setBlock(false));
window.__SHIELD = { setBlock, SHOTS, get blocking() { return blocking; }, get dizzy() { return dizzy; }, fire };
