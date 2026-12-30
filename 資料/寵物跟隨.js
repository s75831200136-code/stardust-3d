// ════════ 🐾 寵物夥伴跟著勇者走（v450）：九張地圖共用，由 畫面效果.js 的 mountFX 掛上 ════════
// - 走勇者剛剛走過的路（麵包屑），所以不會穿牆，過橋、上樓梯也對
// - 只有一隻，晚 2.5 秒才下載，不影響進地圖的速度；戰鬥中不計算
import * as THREE from '../模型/three/build/three.module.js';
import { GLTFLoader } from '../模型/three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../模型/three/examples/jsm/libs/meshopt_decoder.module.js';
import { ANIM, file, rig, tick } from './魔物動作.js';
import { state, petOf, stageOf, STAGES } from './寵物.js';
import { create as makeRide } from './騎寵物.js';
import { gait } from './寵物步態.js';

const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const GAP = 1.1, SIDE = 1.9;
export function mount({ scene, camera, P, H }) {
  if (window.__PET || !P) return; const root = new THREE.Group(), body = new THREE.Group(); root.add(body); root.visible = false; scene.add(root);
  const S = window.__PET = { root, name: '', stage: 0, A: null, err: '' }, trail = []; let spec = null, model = null, seq = 0, pose = null, scale = 1, joy = 0, still = 0, hop = 6, fly = 0, G = null, hip = null, h0 = null; const hv = new THREE.Vector3();
  const bub = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false })); bub.scale.set(0.7, 0.7, 1); bub.visible = false; root.add(bub);
  const icon = {}; const say = (c, t = 1.6) => { icon[c] ||= (() => { const v = document.createElement('canvas'); v.width = v.height = 96; const g = v.getContext('2d'); g.font = '70px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(c, 48, 52); const x = new THREE.CanvasTexture(v); x.colorSpace = THREE.SRGBColorSpace; return x; })(); bub.material.map = icon[c]; bub.material.needsUpdate = true; bub.userData.t = t; bub.visible = true; };
  // 閃亮夥伴：身邊繞著 10 顆小星星（一次畫完）
  const star = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(30), 3)), new THREE.PointsMaterial({ map: (() => { const v = document.createElement('canvas'); v.width = v.height = 64; const g = v.getContext('2d'), r = g.createRadialGradient(32, 32, 1, 32, 32, 30); r.addColorStop(0, '#fff'); r.addColorStop(0.25, '#ffffffcc'); r.addColorStop(1, '#ffffff00'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, k = i % 2 ? 6 : 31; g.lineTo(32 + Math.sin(a) * k, 32 - Math.cos(a) * k); } g.fill(); return new THREE.CanvasTexture(v); })(), size: 0.3, color: 0xffe89a, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending })); star.frustumCulled = false; star.visible = false; root.add(star);
  const drop = () => { if (!model) return; window.__RIDE?.toggle(false, 1); body.remove(model); S.A?.mixer.stopAllAction(); model.traverse(o => { if (o.isMesh) { o.geometry.dispose(); for (const m of [].concat(o.material)) { for (const k in m) if (m[k]?.isTexture) m[k].dispose(); m.dispose(); } o.skeleton?.dispose(); } }); G?.free(); G = null; hip = null; model = null; S.A = null; };
  const size = () => { const st = state(), i = stageOf(st.own[S.name]?.x | 0); S.stage = i; scale = STAGES[i].h; star.visible = i === STAGES.length - 1; };
  async function load() {
    const st = state(), n = st.on && st.own[st.on] ? st.on : ''; if (n === S.name) { if (n) size(); return; }
    S.name = n; const id = ++seq; drop(); root.visible = false; if (!n) return; spec = petOf(n); if (!spec) return;
    let g; try { g = await loader.loadAsync('../模型/' + (spec.src || '怪物3D/' + file(n)).split('/').map(encodeURIComponent).join('/') + '.glb'); } catch (e) { if (id === seq) { S.name = ''; S.err = String(e); } return; }   // 沒網路又沒存過：先不出現，下次再試
    if (id !== seq) return; if (spec.skin) try { (await import('./黑夜森林.js')).skinAll(g.scene, n); } catch {} if (id !== seq) return;
    const m = g.scene; m.rotation.y = spec.face; const w = new THREE.Group(); w.add(m); w.updateMatrixWorld(true); m.traverse(o => { if (o.isSkinnedMesh) { o.skeleton.update(); o.computeBoundingBox(); } if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.frustumCulled = !o.isSkinnedMesh; } });
    const b = new THREE.Box3().setFromObject(w), sz = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3()), k = 1 / Math.max(sz.y, 0.75 * Math.max(sz.x, sz.z));   // 統一成 1 公尺高；身體很長的用長度算
    w.scale.setScalar(k); w.position.set(-c.x * k, -b.min.y * k, -c.z * k); model = new THREE.Group(); model.add(w); body.add(model); S.A = ANIM.has(n) || spec.src ? rig(m, g.animations) : null; fly = spec.fly || 0; G = gait(n, model); hip = null; if (S.A && !S.A.quad) { m.traverse(o => { if (!hip && o.isBone && o.name === 'Hip') hip = o; }); h0 = null; } size(); pose = null; root.visible = true; say('💛', 2.2); RIDE.auto();
  }
  // 🐎 v458 騎寵物
  let sqv = 1; const RIDE = makeRide({ P, say, pet: { name: () => model ? S.name : '', root, body, model: () => model, sq: () => sqv, free: () => { pose = { x: root.position.x, y: P.y, z: root.position.z, yaw: P.yaw || 0 }; trail.length = 0; trail.push({ x: P.x, y: P.y, z: P.z }); } } });
  const busy = () => document.hidden || document.getElementById('battle')?.style.display === 'flex';
  let last = performance.now();
  const loop = now => { requestAnimationFrame(loop); const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!model || busy()) return;
    RIDE.check(); const rd = RIDE.m > 0; if (rd) { trail.length = 0; trail.push({ x: P.x, y: P.y, z: P.z }); pose = { x: P.x, y: P.y, z: P.z, yaw: P.yaw || 0 }; }
    const t = now / 1000, e = trail.at(-1), d0 = e ? Math.hypot(P.x - e.x, P.z - e.z) : 9;
    if (!pose || d0 > 8 || Math.hypot(P.x - pose.x, P.z - pose.z) > 16) { trail.length = 0; const bx = P.x - Math.cos(P.yaw || 0) * SIDE, bz = P.z + Math.sin(P.yaw || 0) * SIDE; trail.push({ x: P.x, y: P.y, z: P.z }); pose = { x: P.x, y: P.y, z: P.z, yaw: P.yaw || 0 }; if (H && Math.abs(H(bx, bz) - P.y) < 0.7) { pose.x = bx; pose.z = bz; } }   // 傳送、剛進地圖
    else if (d0 > 0.3) { trail.push({ x: P.x, y: P.y, z: P.z }); if (trail.length > 60) trail.shift(); }
    // 沿著腳印往回數 GAP 公尺，就是寵物要去的點
    let left = GAP, a = { x: P.x, y: P.y, z: P.z }, q = a; for (let i = trail.length - 1; i >= 0; i--) { const c = trail[i], l = Math.hypot(a.x - c.x, a.z - c.z); if (l >= left) { const k = left / l; q = { x: a.x + (c.x - a.x) * k, y: a.y + (c.y - a.y) * k, z: a.z + (c.z - a.z) * k }; left = 0; break; } left -= l; q = a = c; }
    if (left > GAP - 0.4) q = pose; else { const yaw = Math.atan2(P.x - q.x, P.z - q.z), sx = q.x - Math.cos(yaw) * SIDE, sz = q.z + Math.sin(yaw) * SIDE; if (H && !window.__blk?.(sx, sz, q.y + 0.3) && Math.abs(H(sx, sz) - q.y) < 0.5) q = { x: sx, y: H(sx, sz), z: sz }; }   // 走在旁邊一點，不擋住勇者
    const dx = q.x - pose.x, dz = q.z - pose.z, d = Math.hypot(dx, dz), v = d < 0.25 ? 0 : Math.min(d * 9, 18), step = Math.min(d, v * dt); if (d > 0.01) { pose.x += dx / d * step; pose.z += dz / d * step; } pose.y += (q.y - pose.y) * Math.min(1, dt * 12);
    const want = v > 0.6 ? Math.atan2(dx, dz) : Math.atan2(P.x - pose.x, P.z - pose.z); pose.yaw += Math.atan2(Math.sin(want - pose.yaw), Math.cos(want - pose.yaw)) * Math.min(1, dt * 8);
    const sp = rd ? (RIDE.v > 0.6 ? RIDE.v : 0) : v > 0.6 ? v : 0; still = sp ? 0 : still + dt; joy = Math.max(0, joy - dt); if (still > hop && !rd) { still = 0; hop = 7 + Math.random() * 8; joy = 1; say(['🎵', '💛', '❗', '😊'][Math.random() * 4 | 0]); }   // 站久了自己玩
    S.sp = sp; tick(S.A, null, sp, 3.5, dt, true); if (rd && sp > 8 && S.A?.quad) S.A.act.walk.timeScale = Math.min(3, S.A.act.walk.timeScale + dt * 6);   // 騎著跑：腳步再快一點
    if (hip) { const w = model.children[0]; hip.updateWorldMatrix(true, false); model.worldToLocal(hip.getWorldPosition(hv)); if (!h0) h0 = { x: hv.x, z: hv.z }; else { w.position.x -= hv.x - h0.x; w.position.z -= hv.z - h0.z; } }   // 兩足寵物的走路動作自帶位移，釘在原地才不會跑到勇者前面
    G?.step(dt, sp); body.scale.setScalar(body.scale.x + (scale * RIDE.size() - body.scale.x) * Math.min(1, dt * 3));
    const bounce = joy > 0 ? Math.abs(Math.sin(joy * Math.PI * 2)) * 0.35 : 0, walk = G ? G.y : S.A ? 0 : sp ? Math.abs(Math.sin(t * 9)) * 0.16 : 0, sq = S.A ? 0 : G ? Math.sin(t * 2.6) * 0.012 : Math.sin(t * (sp ? 18 : 2.6)) * (sp ? 0.05 : 0.025);
    body.position.y = bounce + walk + (fly ? fly + Math.sin(t * 2.4) * 0.12 : 0); model.scale.set(1 - sq, 1 + sq, 1 - sq); sqv = 1 + sq; if (!rd) { root.position.set(pose.x, pose.y, pose.z); body.rotation.y = pose.yaw; }
    root.visible = camera.position.distanceTo(root.position) > 1.9;   // 鏡頭貼太近就先藏起來
    if (bub.visible) { bub.userData.t -= dt; bub.position.y = body.position.y + scale + 0.45; bub.material.opacity = Math.min(1, bub.userData.t * 2); if (bub.userData.t <= 0) bub.visible = false; }
    if (star.visible) { const p = star.geometry.attributes.position; for (let i = 0; i < 10; i++) { const an = t * 0.9 + i * 0.628; p.setXYZ(i, Math.cos(an) * scale * 0.75, body.position.y + scale * (0.5 + 0.42 * Math.sin(t * 1.3 + i * 2.1)), Math.sin(an) * scale * 0.75); } p.needsUpdate = true; } };
  addEventListener('pet-change', e => { load(); if (e.detail?.fed) { joy = 2; say(e.detail.up ? '🎉' : '😋', 3); } });
  let told = 0; addEventListener('pet-fruit', () => { if (model && !busy() && performance.now() - told > 1500) { told = performance.now(); joy = 1; say('🍎'); } });
  setTimeout(load, 2500); requestAnimationFrame(loop);
}
