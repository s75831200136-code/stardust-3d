// 2026-12-24 v292：星落鎮的程式小物件換 Tripo 模型（佇列 C）
// 廣場攤位旁的木箱堆＋木桶＋麻布袋 ×4、路口花盆 ×8、廣場長椅 ×4、西區老水井、住宅高台雞舍、星靶練習場的箭桶（靶後面的稻草堆已經有稻草貼圖，不換）
// - 同一種東西用 InstancedMesh 一次畫完 → 繪製次數比原本少；小東西（木桶、麻布袋、花盆）不投影子，三角面才不會比原本多
// - 會動、能互動的部分都留著：井的轆轤／繩子／水桶、長椅上別人忘了的東西、雞蛋、貓、箭桶裡的箭
// - 碰撞照原本的程式（solidCirc／solidBox）；模型載入失敗就維持原本的樣子
// 頁面那邊：星落鎮格局/index.html 把要換的東西收進 TLM（bakeStatic 會回傳合併後的網格）
import * as THREE from '../模型/three/build/three.module.js';
import { loadAll, fit, floatGeo } from './地標工具.js';

const Q = Math.PI / 2;   // Tripo 模型正面朝 +X；轉 −90° 正面朝 +Z

// 把一個已縮放好的模型做成 InstancedMesh（每個網格一個，材質照用）；at = [[x, y, z, ry], …]
function inst(scene, src, at, shadow = true) { const out = []; src.updateMatrixWorld(true);
  src.traverse(o => { if (!o.isMesh) return; const g = floatGeo(o), im = new THREE.InstancedMesh(g, o.material, at.length), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1);
    at.forEach(([x, y, z, ry], i) => { q.setFromAxisAngle(up, ry); m4.compose(new THREE.Vector3(x, y, z), q, one); im.setMatrixAt(i, m4); });
    im.castShadow = shadow; im.receiveShadow = true; im.computeBoundingSphere(); scene.add(im); out.push(im); });
  return out; }
const hideAll = (list, keep = []) => (list || []).forEach(m => { if (!keep.includes(m.material)) m.visible = false; });
// 群組裡的本地座標 → 世界座標
/* 長邊對齊：模型本身哪邊比較長不一定，自動轉 90° 讓長邊對上原本物件的長邊 */
const fitL = (src, W, H, D, yaw = 0) => { const b = new THREE.Box3().setFromObject(src), s = b.getSize(new THREE.Vector3()), r = Math.abs(Math.sin(yaw)) > 0.7; const sx = r ? s.z : s.x, sz = r ? s.x : s.z;
  return fit(src, W, H, D, (sx > sz) === (W >= D) ? yaw : yaw + Q); };
const local = ([gx, gz, ry], lx, lz) => [gx + lx * Math.cos(ry) + lz * Math.sin(ry), gz - lx * Math.sin(ry) + lz * Math.cos(ry)];

export default async function ({ scene, TLM, ground }) {
  const L = await loadAll('../模型/星落鎮/小物件', ['木箱堆', '木桶', '麻布袋', '花盆', '長椅', '水井', '雞舍']);
  window.__V292 = { TLM, L };   // 除錯用

  // ── 廣場攤位旁：木箱堆＋木桶＋麻布袋（位置照原本群組裡的配置）──
  const C = TLM.crates;
  if (C && L['木箱堆'] && L['木桶'] && L['麻布袋']) {
    const ac = [], ab = [], as = [];
    C.at.forEach(g => { const [cx, cz] = local(g, 0.5, 0.05); ac.push([cx, 0, cz, g[2] + 0.1]);
      const [bx, bz] = local(g, -1.0, 0.3); ab.push([bx, 0, bz, g[2]]);
      const [sx, sz] = local(g, 0.4, 0.95); as.push([sx, 0, sz, g[2] + 0.6]); });
    if (TLM.arrowBarrel) { const [x, y, z] = TLM.arrowBarrel; ab.push([x, y, z, 0.4]); }
    inst(scene, fitL(L['木箱堆'], 2.0, 1.8, 1.1), ac);
    const barrels = inst(scene, fit(L['木桶'], 0.94, 1.15, 0.94, 0), ab, false);
    // 箭桶比較矮（0.9）→ 那一個另外壓扁
    if (TLM.arrowBarrel) barrels.forEach(im => { const m4 = new THREE.Matrix4(); im.getMatrixAt(ab.length - 1, m4); m4.multiply(new THREE.Matrix4().makeScale(0.9, 0.78, 0.9)); im.setMatrixAt(ab.length - 1, m4); im.instanceMatrix.needsUpdate = true; });
    inst(scene, fitL(L['麻布袋'], 0.8, 0.65, 0.7), as, false);
    hideAll(C.m); if (TLM.range) hideAll(TLM.range.m, TLM.range.keep);   /* 箭桶的桶身和鐵箍；稻草堆、箭留著 */ }

  // ── 路口花盆 ×8 ──
  if (TLM.pots && L['花盆']) { inst(scene, fit(L['花盆'], 1.15, 1.35, 1.15, 0), TLM.pots.at.map(([x, z], i) => [x, 0.04, z, i * 1.3]), false); hideAll(TLM.pots.m); }

  // ── 廣場長椅 ×4（椅子上別人忘了的東西留著）──
  if (TLM.bench && L['長椅']) { inst(scene, fit(L['長椅'], 1.9, 1.0, 0.75, -Q), TLM.bench.at.map(([x, z, ry]) => [x, 0, z, ry]));
    hideAll(TLM.bench.m.filter(m => TLM.bench.mats.includes(m.material))); }

  // ── 西區老水井（轆轤、繩子、水桶照舊會動）──
  if (TLM.well && L['水井']) { const W = TLM.well; inst(scene, fit(L['水井'], 2.8, 3.25, 2.8, Q), [[W.x, W.y, W.z, 0]]); hideAll(W.m); }

  // ── 住宅高台的雞舍（雞蛋另外一組，撿得到）──
  if (TLM.coop && L['雞舍']) { const K = TLM.coop; inst(scene, fit(L['雞舍'], 2.2, 2.3, 2.1, -Q), [[K.x, K.y, K.z, K.ry]]); hideAll(K.m, K.keep); }   /* 門口的稻草堆（撿雞蛋）留著 */

}
