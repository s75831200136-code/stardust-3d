// ════════ ⏳ 精神時光屋的入口（v449）：星落鎮住宅高台的時鐘石門，三座城鎮的冒險手冊「🎯 弱點特訓」也能去 ════════
import { go, prefetch } from './過場.js';
const BACK = 'stardust3d-chamber-back', FROM = { 石語城: ['../石語城/', 'shiyu'], 潮汐港: ['../潮汐港/', 'harbor'] };
export function enter() {   // 記住從哪裡來，離開時回到同一座城鎮
  const here = Object.keys(FROM).find(k => decodeURIComponent(location.pathname).includes(k));
  try { here ? sessionStorage.setItem(BACK, JSON.stringify({ u: FROM[here] })) : sessionStorage.removeItem(BACK); } catch {}
  go('../時光屋/', 'chamber');
}
export const X = -58.5, Z = -31.5;   // 位置；門朝東，對著石階上來的路
export async function mount(G) {
  const { scene, camera, ground, ACTS, MINIS, CIRCS, P, TICKS } = G, [THREE, T] = await Promise.all([import('../模型/three/build/three.module.js'), import('./地標工具.js')]), y = ground(X, Z);
  CIRCS.push({ x: X, z: Z, r: 2.6 });
  ACTS.push({ x: X + 4, z: Z, r: 3, btn: '⏳ 進入精神時光屋', act: enter });
  MINIS.push((c, t) => { c.font = '22px "Segoe UI Emoji","Apple Color Emoji",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.beginPath(); c.arc(t(X), t(Z), 15, 0, 7); c.fillStyle = '#e8f0ff'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = '#27407c'; c.stroke(); c.fillStyle = '#000'; c.fillText('⏳', t(X), t(Z) + 1); });
  // 樣子：星門石環（星落遺跡同一個模型）中間放一面發光的大時鐘，指針慢慢轉
  const g = new THREE.Group(); g.position.set(X, y, Z); g.rotation.y = Math.PI / 2; scene.add(g); G.label?.('⏳ 精神時光屋', X, y + 8.4, Z);
  const tex = f => { const c = document.createElement('canvas'); c.width = c.height = 256; f(c.getContext('2d')); const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; return x; };
  const plate = (map, r, z, o) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 40), new THREE.MeshBasicMaterial({ map, transparent: true, side: THREE.DoubleSide, depthWrite: false, ...o })); m.position.set(0, CY, z); g.add(m); return m; };
  plate(tex(c => { const r = c.createRadialGradient(128, 128, 10, 128, 128, 128); r.addColorStop(0, '#ffffff'); r.addColorStop(0.6, '#cfe2ff'); r.addColorStop(1, '#6f9af0'); c.fillStyle = r; c.fillRect(0, 0, 256, 256); c.translate(128, 128); c.strokeStyle = '#27407c'; c.lineCap = 'round'; for (let i = 0; i < 12; i++) { c.lineWidth = i % 3 ? 5 : 10; c.beginPath(); c.moveTo(0, -112); c.lineTo(0, i % 3 ? -98 : -88); c.stroke(); c.rotate(Math.PI / 6); } }), CR, 0, { opacity: 0.94 });
  const hand = (len, w) => plate(tex(c => { c.translate(128, 128); c.strokeStyle = '#d08a10'; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 14); c.lineTo(0, -len); c.stroke(); c.fillStyle = '#d08a10'; c.beginPath(); c.arc(0, 0, 13, 0, 7); c.fill(); }), CR, 0.03), h = hand(52, 12), n = hand(84, 7); n.position.z = 0.05;
  // 鏡頭在石門後面、勇者在前面：石門變淡，才看得到勇者
  const mats = [], soft = () => { const c = camera.position, k = (c.x - X) / (c.x - P.x || 1e-6); return k > 0 && k < 1 && Math.abs(c.z + (P.z - c.z) * k - Z) < 3.6; }; g.traverse(o => { if (o.isMesh) mats.push([o.material, o.material.opacity]); }); let on = false;
  let pre = 0; TICKS.push(t => { const d = Math.hypot(P.x - X, P.z - Z); g.visible = d < 110; if (d < 60) { n.rotation.z = -t * 0.8; h.rotation.z = -t * 0.07; const s = soft(); if (s !== on) { on = s; for (const [m, v] of mats) { m.opacity = s ? 0.22 : v; if (m.userData.solid) { m.transparent = s; m.needsUpdate = true; } } } } if (!pre && d < 14) { pre = 1; prefetch('../時光屋/'); } });
  const m = await T.load('../模型/星落遺跡/星門石環.glb'); if (m) { const r = T.fit(m, 0, 6.6, 0, YAW); r.traverse(o => { if (o.isMesh) { o.material.userData.solid = 1; mats.push([o.material, 1]); } }); on = false; g.add(r); }
}
const YAW = Math.PI / 2, CY = 3.4, CR = 2.1;
