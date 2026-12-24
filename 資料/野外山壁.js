// 2026-12-24 v291：三張野外地圖的山壁岩殼＋遠山（佇列 F）
// 山壁：自動找出地形上「陡到走不上去」的地方（四周山壁、草原北邊懸崖、森林懸崖高台、山谷峽谷兩岸與鷹王之巔），
//       沿著山腳貼上 3 種共用的 Tripo 岩壁模組（正面朝下坡、頂端剛好在崖邊下面一點，不會伸到上面能走的地方）
// - 高度、碰撞照舊由程式的 H(x, z) 決定：岩壁只是外殼，不改地形
// - 同一種岩壁用 InstancedMesh 一次畫完（依方位分 4 塊，看不到的那塊整塊不畫）；不投影子
// - 擋在鏡頭和勇者之間會溶掉（頁面原本的 nearFade）
// 遠山：地圖外 2～3 座，共用 2 個低面數模型；霧太近的地圖（森林）不吃霧、改成往天空色淡掉
import * as THREE from '../模型/three/build/three.module.js';
import { loadAll, floatGeo, firstMesh } from './地標工具.js';

const V3 = THREE.Vector3;

// 把模型烤成「單位方塊」：正面（+X）在 x＝0、背面在 x＝−1；y 0～1；z −0.5～0.5
function unitGeo(root) { const m = firstMesh(root); if (!m) return null; const g = floatGeo(m); g.computeBoundingBox(); let b = g.boundingBox, s = b.getSize(new V3());
  if (s.z < s.x) { g.rotateY(Math.PI / 2); g.computeBoundingBox(); b = g.boundingBox; s = b.getSize(new V3()); }   /* 長邊轉到 z（石柱那塊是沿 x 排的） */
  g.translate(-b.max.x, -b.min.y, -(b.min.z + b.max.z) / 2); g.scale(1 / s.x, 1 / s.y, 1 / s.z); g.computeVertexNormals(); g.computeBoundingSphere(); return { geo: g, mat: m.material }; }

export default async function ({ scene, H, W, nearFade, SKYC, excl = [], minFoot = -99, tint = 0xffffff, far = {}, seed = 7, spacing = 5.5 }) {
  const L = await loadAll('../模型/野外共用', ['岩壁_層岩', '岩壁_石柱', '岩壁_石堆', '遠山_連峰', '遠山_尖峰']);
  let sd = seed * 7919 + 13; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const t0 = performance.now();

  // ── 1. 找陡坡：每 1.5 公尺取樣一次坡度 ──
  const E = 0.5, grad = (x, z) => { const gx = (H(x + E, z) - H(x - E, z)) / (2 * E), gz = (H(x, z + E) - H(x, z - E)) / (2 * E); return [gx, gz, Math.hypot(gx, gz)]; };
  const cand = [];
  for (let x = -W + 1; x < W - 1; x += 1.5) for (let z = -W + 1; z < W - 1; z += 1.5) { const [, , s] = grad(x, z); if (s > 2.2) cand.push([x + (rnd() - 0.5), z + (rnd() - 0.5)]); }
  for (let i = cand.length - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [cand[i], cand[j]] = [cand[j], cand[i]]; }
  const blocked = (x, z) => excl.some(e => typeof e === 'function' ? e(x, z) : Math.hypot(x - e[0], z - e[1]) < e[2]);

  // ── 2. 每個陡坡點：往下坡走到山腳、往上坡走到崖邊，量出岩壁高度和水平深度 ──
  const cell = new Map(), key = (x, z) => `${Math.floor(x / spacing)},${Math.floor(z / spacing)}`, near = (x, z) => {
    const cx = Math.floor(x / spacing), cz = Math.floor(z / spacing);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const p of cell.get(`${cx + i},${cz + j}`) || []) if (Math.hypot(p.fx - x, p.fz - z) < spacing) return true; return false; };
  const out = [];
  for (const [x, z] of cand) { const [gx, gz, s] = grad(x, z), nx = -gx / s, nz = -gz / s;   // n＝下坡方向（岩壁正面朝這邊）
    let fx = x, fz = z, k = 0; for (; k < 60; k++) { if (grad(fx, fz)[2] < 1.1) break; fx += nx * 0.25; fz += nz * 0.25; } if (k >= 60) continue;
    let tx = x, tz = z; for (k = 0; k < 60; k++) { if (grad(tx, tz)[2] < 1.1) break; tx -= nx * 0.25; tz -= nz * 0.25; } if (k >= 60) continue;
    const hf = H(fx, fz), ht = H(tx, tz), wh = ht - hf, run = Math.hypot(tx - fx, tz - fz);
    if (wh < 2.8 || hf < minFoot || Math.abs(fx) > W - 1 || Math.abs(fz) > W - 1) continue;
    if (blocked(fx, fz) || blocked((fx + tx) / 2, (fz + tz) / 2) || near(fx, fz)) continue;
    // 兩端檢查：岩壁頂端兩側的地面不能比頂端低太多（山路切口、坡道旁會變成一塊方塊凸出來）→ 先縮窄，還是不行就不放
    let ww = spacing * 1.5; const ok = w => [-1, 1].every(e => H(tx - nz * e * w / 2, tz + nx * e * w / 2) > ht - 1.2 && H(fx - nz * e * w / 2, fz + nx * e * w / 2) < ht - 1.5);
    if (!ok(ww)) { ww = spacing * 0.8; if (!ok(ww)) continue; }
    const r = rnd(), p = { fx, fz, nx, nz, hf, wh, run, ww, t: r < 0.5 ? 0 : r < 0.85 ? 2 : 1 };   /* 層岩 50%、石堆 35%、石柱 15%（石柱之間有縫，少用） */ out.push(p); const kk = key(fx, fz); (cell.get(kk) || cell.set(kk, []).get(kk)).push(p); }

  // ── 3. 擺岩壁：正面貼山腳（往牆裡退 0.25），底部埋進地面 0.6，頂端在崖邊下面 0.15 ──
  const KIND = ['岩壁_層岩', '岩壁_石柱', '岩壁_石堆'], col = new THREE.Color(tint);
  const units = KIND.map(n => L[n] && unitGeo(L[n]));
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new V3(0, 1, 0), meshes = [];
  units.forEach((u, ti) => { if (!u) return; const mat = u.mat.clone(); mat.color.multiply(col); if (ti === 1) mat.color.multiplyScalar(1.35);   /* 石柱貼圖偏暗 */ if (nearFade) nearFade(mat);
    for (let quad = 0; quad < 4; quad++) {   // 依方位分 4 塊
      const list = out.filter(p => (units[p.t] ? p.t : units.findIndex(Boolean)) === ti && (((Math.atan2(p.fz, p.fx) + Math.PI) / (Math.PI / 2)) | 0) % 4 === quad); if (!list.length) continue;
      const im = new THREE.InstancedMesh(u.geo, mat, list.length);
      list.forEach((p, i) => { q.setFromAxisAngle(up, Math.atan2(-p.nz, p.nx) + (rnd() - 0.5) * 0.1);
        m4.compose(new V3(p.fx - p.nx * 0.25, p.hf - 0.6, p.fz - p.nz * 0.25), q, new V3(p.run + 0.8, p.wh + 0.45, p.ww * (0.9 + rnd() * 0.2))); im.setMatrixAt(i, m4); });
      im.castShadow = false; im.receiveShadow = true; im.computeBoundingSphere(); scene.add(im); meshes.push(im); } });

  // ── 4. 遠山：地圖外圍，共用 2 個模型 ──
  const mtn = [L['遠山_連峰'], L['遠山_尖峰']], R = far.R || 240, sky = new THREE.Color(SKYC ?? 0xbfd8ff), mtnMeshes = [];
  (far.at || [[-0.6, 1], [0.9, 0], [2.4, 1]]).forEach(([ang, which], i) => { const src = mtn[which] || mtn[0]; if (!src) return;
    const g = src.clone(true), b = new THREE.Box3().setFromObject(g), sz = b.getSize(new V3()), hh = (far.h || 90) * (0.85 + 0.3 * ((i * 37 % 10) / 10)), k = hh / sz.y;
    g.scale.setScalar(k); g.position.set(Math.cos(ang) * R, (far.y ?? -6) - b.min.y * k, Math.sin(ang) * R); g.rotation.y = -ang + Math.PI / 2 + i;
    g.traverse(o => { if (!o.isMesh) return; o.castShadow = o.receiveShadow = false; const m = o.material.clone();
      if (far.fog === false) { m.fog = false; const a = far.mix ?? 0.55; m.color.setScalar(1 - a); m.emissive = sky.clone().multiplyScalar(a); } o.material = m; o.frustumCulled = true; });
    scene.add(g); mtnMeshes.push(g); });

  window.__V291 = { walls: out, meshes, mtnMeshes, ms: Math.round(performance.now() - t0) };   // 除錯用
}
