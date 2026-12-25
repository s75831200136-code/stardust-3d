// 2026-12-25 v365：遠處小東西不畫（星落鎮最高的角度原本要畫 1,200 多次，大半是遠處的鈕扣、把手、小花盆）
// - 依「看起來多大」判斷：半徑 ÷ 離鏡頭距離 小於 K 就不畫；回來時要大一點才重新出現，不會在邊界閃
// - 影子的門檻高一點（SK）：遠處小東西的影子本來就糊成一片
// - 用 layers 開關，不碰 visible（遊戲自己會開關 visible，兩邊不能打架）
import * as THREE from '../模型/three/build/three.module.js';
export function thinOut({ scene, camera, skip = [], K = 0.009, SK = 0.02 }) {
  let list = [], at = 0, scanT = -1e9; const p = new THREE.Vector3(), c = new THREE.Vector3(), ST = { hidden: 0, noShadow: 0, total: 0 };
  const scan = () => { list = []; const go = o => { if (skip.includes(o)) return;
      if ((o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && o.frustumCulled || o.isSprite && o.material.sizeAttenuation !== false) && !o.userData.keep) { if (o.isMesh && !o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); list.push(o); }
      for (const k of o.children) go(k); }; go(scene); };
  const one = o => { const e = o.matrixWorld.elements, s = Math.sqrt(Math.max(e[0] * e[0] + e[1] * e[1] + e[2] * e[2], e[4] * e[4] + e[5] * e[5] + e[6] * e[6], e[8] * e[8] + e[9] * e[9] + e[10] * e[10]));
    let r; if (o.isSprite) { r = s * 0.5; p.set(e[12], e[13], e[14]); } else { const b = o.geometry.boundingSphere; if (!b) return; r = b.radius * s; p.copy(b.center).applyMatrix4(o.matrixWorld); }
    if (r > 6) return; const d = Math.max(1, p.distanceTo(c) - r), a = r / d, U = o.userData;
    if (U.thin) { if (a > K * 1.15) { o.layers.mask = U.thin; U.thin = 0; } } else if (a < K && r > 0 && o.layers.mask) { U.thin = o.layers.mask; o.layers.mask = 0; }
    if (U.thinS) { if (a > SK * 1.15) { o.castShadow = true; U.thinS = 0; } } else if (o.castShadow && a < SK) { o.castShadow = false; U.thinS = 1; } };
  const tick = () => { const now = performance.now(); if (now - scanT > 6000) { scanT = now; scan(); at = 0; }
    camera.getWorldPosition(c); const n = Math.ceil(list.length / 4); for (let i = 0; i < n && at < list.length; i++) one(list[at++]); if (at >= list.length) at = 0; };   // 分 4 次看完一輪，不會一次吃掉一格
  const all = () => { scan(); camera.getWorldPosition(c); list.forEach(one); };
  setInterval(tick, 90); ST.all = all; ST.count = () => ({ 全部: list.length, 不畫: list.filter(o => o.userData.thin).length, 不投影: list.filter(o => o.userData.thinS).length }); return window.__THIN = ST;
}
