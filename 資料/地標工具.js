// 2026-12-24 v290：野外地標換 Tripo 模型的共用小工具（草原、森林共用）
// - 只換外觀：走路、碰撞、謎題、動畫都沿用原本的程式
// - 模型縮放到指定大小（非等比也可以），同一種東西 clone 共用幾何體和貼圖
import * as THREE from '../模型/three/build/three.module.js';
import { GLTFLoader } from '../模型/three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../模型/three/examples/jsm/libs/meshopt_decoder.module.js';

const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const V3 = THREE.Vector3;

// 讀一個模型（失敗就回傳 null，呼叫的地方會維持原本程式做的外觀）
export const load = path => new Promise(ok => loader.load(path, g => ok(g.scene), undefined, e => { console.warn('地標模型載入失敗', path, e); ok(null); }));
export const loadAll = async (dir, names) => Object.fromEntries((await Promise.all(names.map(n => load(`${dir}/${encodeURIComponent(n)}.glb`)))).map((m, i) => [names[i], m]));

export const prep = (m, cast = true) => { m.traverse(o => { if (o.isMesh) { o.castShadow = cast; o.receiveShadow = true; } }); return m; };

// 縮放成 寬 W × 高 H × 深 D（W 或 D 給 0 ＝ 跟高度等比）；yaw＝先把模型轉到正確朝向
// mid＝true：中心放在原點（給本來就以中心定位的方塊、圓柱用）；否則底部貼 0
export function fit(src, W, H, D = 0, yaw = 0, mid = false) {
  const m = src.clone(true); m.rotation.y = yaw; const w0 = new THREE.Group(); w0.add(m); w0.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(w0), sz = b.getSize(new V3()), c = b.getCenter(new V3());
  const k = H / sz.y, kx = W ? W / sz.x : k, kz = D ? D / sz.z : k;
  w0.scale.set(kx, k, kz); w0.position.set(-c.x * kx, (mid ? -c.y : -b.min.y) * k, -c.z * kz);
  const w = new THREE.Group(); w.add(w0); return prep(w);
}

// 把整個模型的材質套上「擋到鏡頭就溶掉」（頁面原本的 nearFade）
export const fade = (m, nearFade) => { if (!nearFade) return m; m.traverse(o => { if (o.isMesh) nearFade(o.material); }); return m; };

// v462：大拱門、城門、村民用柔和的半透明淡掉，不會變成一片小點
export const soft = (m, nearFade) => { m.traverse(o => { if (o.isMesh) for (const x of [].concat(o.material)) if (!x.userData.nearFade) x.userData.soft = 0; }); return fade(m, nearFade); };

export const hide = arr => arr.forEach(o => { if (o) o.visible = false; });
// 只藏網格子物件（群組裡另外掛的動物、特效群組不動）
export const hideMeshes = g => g.children.forEach(o => { if (o.isMesh) o.visible = false; });

// 解壓縮後的頂點可能是整數格式（量化），要轉成浮點數才能改形狀
export function floatGeo(o) {
  const geo = o.geometry.clone();
  for (const key of ['position', 'normal', 'uv']) { const at = geo.getAttribute(key); if (!at) continue; const out = new Float32Array(at.count * at.itemSize);
    for (let i = 0; i < at.count; i++) for (let c = 0; c < at.itemSize; c++) out[i * at.itemSize + c] = at.getComponent(i, c); geo.setAttribute(key, new THREE.BufferAttribute(out, at.itemSize)); }
  o.updateWorldMatrix(true, false); geo.applyMatrix4(o.matrixWorld); return geo;
}
export const firstMesh = root => { let r = null; root.traverse(o => { if (o.isMesh && !r) r = o; }); return r; };
