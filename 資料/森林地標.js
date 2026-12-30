// 2026-12-24 v290：迷霧森林的地標、小物件換 Tripo 模型（佇列 B）
// 空心老樹（星紋碎片移進樹洞裡）、裂晶石林的水晶 ×35（含數字水晶謎題）、發光香菇、霧燈 ×3、獵人小屋、存檔石座、
// 獅王巢穴的焦黑岩刺、出口拱門（跟草原共用）、路標
// 只換外觀；碰撞、謎題、任務都照原本的程式。模型載入失敗就維持原本的樣子
// 頁面那邊：迷霧森林/index.html 把要換的物件收進 LM（只在原本那幾行裡改，行數不變）
import * as THREE from '../模型/three/build/three.module.js';
import { loadAll, load, fit, fade, soft, hide, hideMeshes, floatGeo, firstMesh } from './地標工具.js';

const Q = Math.PI / 2;   // 這批 Tripo 模型正面朝 +X
const V3 = THREE.Vector3;

// 模型裡所有頂點（世界座標）
function verts(root) { const out = []; root.updateMatrixWorld(true); const v = new V3();
  root.traverse(o => { if (!o.isMesh) return; const p = o.geometry.attributes.position; for (let i = 0; i < p.count; i++) out.push(v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).clone()); }); return out; }

export default async function ({ scene, H, LM, SIGNS, SAVE, CRYS_ALL, NUM_CRYS, SHROOMS, LAMPS, FRAG, nearFade }) {
  const L = await loadAll('../模型/迷霧森林/地標', ['空心老樹', '紫水晶', '發光香菇', '霧燈', '獵人小屋', '存檔石座', '焦黑岩刺']);
  const [arch, signM] = await Promise.all([load('../模型/晨星草原/地標/石拱門.glb'), load(`../模型/風鳴山谷/${encodeURIComponent('木牌')}.glb`)]);
  window.__V290F = { LM, L };   // 除錯用

  // ── 空心老樹：樹洞朝 +X（原本的碎片就在樹的東邊）；用射線找出樹洞最深的高度，把碎片放進洞口裡 ──
  if (L['空心老樹'] && LM.hollow) { const T = LM.hollow, f = fade(fit(L['空心老樹'], 0, 9.5, 0, 0), nearFade); f.position.set(T.x, T.y - 0.15, T.z); scene.add(f); hide(T.old);
    f.updateMatrixWorld(true); const rc = new THREE.Raycaster(); let best = null, mouth = -1e9;
    for (let h = 0.6; h < 4.5; h += 0.15) { rc.set(new V3(T.x + 14, T.y + h, T.z), new V3(-1, 0, 0)); const hit = rc.intersectObject(f, true)[0]; if (!hit) continue;
      const hx = hit.point.x; mouth = Math.max(mouth, hx); if (!best || hx < best.x) best = { x: hx, h }; }
    if (best && FRAG && mouth - best.x > 0.4) {   // 真的有凹進去的洞才搬；碎片放在洞裡、離洞口不超過 2.4（勇者走得到、按得到）
      const px = Math.max(best.x + 0.45, T.x + 1.2), py = T.y + best.h;
      FRAG.position.set(Math.min(px, T.x + 2.6), py, T.z); FRAG.userData.y = py; FRAG.userData.light?.position.copy(FRAG.position); }
    T.hole = best; T.mouth = mouth; }

  // ── 裂晶石林：裝飾水晶共用一份模型（自己發一點紫光）；5 根數字水晶各自一份材質，點亮／熄滅照原本的程式改亮度 ──
  const cm = L['紫水晶'] && firstMesh(L['紫水晶']);
  if (cm && CRYS_ALL) { const base = cm.material.clone(); base.emissive = new THREE.Color(0x6a3ad0); base.emissiveMap = base.map; base.emissiveIntensity = 0.55;
    const num = new Map((NUM_CRYS || []).map(c => [c.g, c]));
    CRYS_ALL.forEach((g, i) => { const h = g.children[0]?.scale.y || 4, f = fit(L['紫水晶'], h * 0.48, h * 1.05, h * 0.48, i * 2.4);   /* 寬度收窄：貼近原本的碰撞圈，勇者不會走進水晶裡 */ const c = num.get(g);
      let mat = base; if (c) { mat = base.clone(); mat.emissiveIntensity = c.mat.emissiveIntensity; c.mat = mat; }
      f.traverse(o => { if (o.isMesh) o.material = mat; }); f.position.y = -0.2; hideMeshes(g); g.add(f); }); }

  // ── 發光香菇：原本一個點 3 朵 → 換成 1 叢 3 朵的模型（實例化，一次畫完）──
  const sm = L['發光香菇'] && firstMesh(L['發光香菇']);
  if (sm && SHROOMS) { const ci = SHROOMS, si = ci.userData.stem, geo = floatGeo(sm); geo.computeBoundingBox(); const b = geo.boundingBox, sz = b.getSize(new V3()), k = 1 / sz.y;
    geo.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2); geo.scale(k, k, k);
    const mat = sm.material.clone(); mat.emissive = new THREE.Color(0x5ad8d0); mat.emissiveMap = mat.map; mat.emissiveIntensity = 0.7;
    const n = Math.ceil(ci.count / 3), im = new THREE.InstancedMesh(geo, mat, n), m4 = new THREE.Matrix4(), sc = new THREE.Matrix4().makeScale(1.25, 1.1, 1.25); let j = 0;
    for (let i = 0; i < ci.count; i += 3) { ci.getMatrixAt(i, m4); m4.multiply(sc); m4.elements[13] -= 0.02; im.setMatrixAt(j++, m4); }
    im.count = j; im.computeBoundingSphere(); scene.add(im); ci.visible = false; if (si) si.visible = false; }

  // ── 霧燈 ×3：木桿＋吊燈籠；原本的燈泡（點亮任務用的材質）縮小後掛進燈籠裡 ──
  if (L['霧燈'] && LAMPS) LAMPS.forEach((Lm, i) => { if (!Lm.g) return; const g = Lm.g, f = fit(L['霧燈'], 0, 3.6, 0, -Q + i * 0.0);
    g.add(f); g.updateMatrixWorld(true);
    // 找燈籠：桿子在最底下的位置；燈籠＝上半部離桿子最遠的那一團
    const vs = verts(f).map(v => g.worldToLocal(v)), lo = vs.filter(v => v.y < 0.4), px = lo.reduce((a, v) => a + v.x, 0) / (lo.length || 1), pz = lo.reduce((a, v) => a + v.z, 0) / (lo.length || 1);
    const up = vs.filter(v => v.y > 1.6 && v.y < 3.3), far = Math.max(...up.map(v => Math.hypot(v.x - px, v.z - pz))), lamp = up.filter(v => Math.hypot(v.x - px, v.z - pz) > far * 0.7);
    const c = lamp.reduce((a, v) => a.add(v), new V3()).multiplyScalar(1 / (lamp.length || 1));
    g.children.forEach(o => { if (o.isMesh) { if (o.material === Lm.mat) { o.position.copy(c); o.scale.setScalar(0.62); } else o.visible = false; } });
    if (Lm.lt) Lm.lt.position.copy(c); });

  // ── 獵人小屋（門朝西，跟原本一樣）──
  if (L['獵人小屋'] && LM.hut) { const U = LM.hut, f = fit(L['獵人小屋'], 7.8, 6.9, 7.4, Math.PI); f.position.set(U.x - 0.6, U.y - 0.05, U.z); scene.add(f); hide(U.old); }

  // ── 存檔石座（上面的星星照舊會轉）──
  if (L['存檔石座'] && SAVE && SAVE.old) { const o = SAVE.old, f = fit(L['存檔石座'], 2.4, 2.7, 2.4, 0.4); f.position.set(o.position.x, o.position.y - 1.3, o.position.z); scene.add(f); o.visible = false; }

  // ── 獅王巢穴的焦黑岩刺 ×N ──
  if (L['焦黑岩刺'] && LM.den) LM.den.forEach(([m, h], i) => { const f = fit(L['焦黑岩刺'], 2.7, h + 0.5, 2.7, i * 1.9); f.position.set(m.position.x, m.position.y - h / 2, m.position.z); f.rotation.z = m.rotation.z * 0.6; scene.add(f); m.visible = false; });

  // ── 往更深森林的出口拱門（跟草原同一個模型）──
  if (arch && LM.arch) { const A = LM.arch, f = soft(fit(arch, 19.5, 12.5, 3.6, Q), nearFade); f.position.set(A.x, A.y - 0.1, A.z); scene.add(f); hide(A.old); }

  // ── v293（佇列 D）：分岔口的倒木（獨角仙照樣在上面爬）、懸崖觀景點的木欄杆、墨色詩碑林的大詩碑（缺字謎題是頭上的字牌，不受影響）──
  const D3 = await loadAll('../模型/迷霧森林/地標', ['倒木', '觀景欄杆', '大詩碑']);
  const longFit = (src, W, H, D, yaw = 0) => { const b = new THREE.Box3().setFromObject(src), s = b.getSize(new V3()), r = Math.abs(Math.sin(yaw)) > 0.7, sx = r ? s.z : s.x, sz = r ? s.x : s.z;
    return fit(src, W, H, D, (sx > sz) === (W >= D) ? yaw : yaw + Q); };   // 長邊對上原本物件的長邊
  if (D3['倒木'] && LM.log) { const f = longFit(D3['倒木'], 4.8, 1.12, 1.2); f.position.y = -0.06;   /* 高度對上原本圓木（獨角仙爬在頂上約 1 公尺） */ LM.log.g.add(f); LM.log.g.children.forEach(o => { if (o.isMesh && [].concat(o.material).some(m => LM.log.mats.includes(m))) o.visible = false; }); }
  if (D3['觀景欄杆'] && LM.rail) { const R = LM.rail, f = longFit(D3['觀景欄杆'], 0.6, 1.25, 6.2); f.position.set(R.x, R.y, R.z); scene.add(f); hide(R.old); }
  if (D3['大詩碑'] && LM.big) { const G = LM.big, f = fade(fit(D3['大詩碑'], 6.0, 6.6, 2.0, -Q), nearFade); f.position.set(G.x, G.y - 0.1, G.z); scene.add(f); hide(G.old); }

  // ── 路標 ×5 ──
  if (signM) SIGNS.forEach(s => { if (!s.g) return; const f = fit(signM, 0, 2.4, 0, -Q); hideMeshes(s.g); s.g.add(f); });
}
