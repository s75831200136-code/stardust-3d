// 2026-12-24 v290：晨星草原的地標、小物件換 Tripo 模型（佇列 B）
// 風車、麥田、乾草堆、稻草人 ×2、古代石環（石柱 ×9、倒下的 ×2）、祭壇石柱 ×6、出口拱門、路標、踏腳石
// 只換外觀；碰撞、謎題、風車轉動、踏腳石浮出都照原本的程式。模型載入失敗就維持原本的樣子
// 頁面那邊：晨星草原/index.html 第 407 行起把要換的物件收進 LM（只在原本那幾行裡改，行數不變）
import * as THREE from '../模型/three/build/three.module.js';
import { loadAll, load, fit, fade, soft, hide, hideMeshes, floatGeo, firstMesh } from './地標工具.js';

const Q = Math.PI / 2;   // 這批 Tripo 模型正面朝 +X

export default async function ({ scene, H, LM, SIGNS, STONE_MESH, MILL, nearFade }) {
  const DIR = '../模型/晨星草原/地標';
  const L = await loadAll(DIR, ['稻草人', '石環石柱', '倒下石柱', '祭壇石柱', '石拱門', '踏腳石', '乾草堆']);
  const [tower, sail, signM, crop] = await Promise.all(['風車塔', '風車葉', '木牌', '麥叢'].map(n => load(`../模型/風鳴山谷/${encodeURIComponent(n)}.glb`)));
  window.__V290 = { LM, L };   // 除錯用

  // ── 風車：共用山谷的風車塔＋扇葉（扇葉照舊跟著 MILL 轉）──
  if (tower && sail && LM.mill) { const { x, y, z } = LM.mill, S = 20;   // 扇葉中心在塔高 55%、往前 0.184（量自 Tripo 原檔，同山谷）
    const t = tower.clone(true); t.scale.setScalar(S); t.rotation.y = Math.PI; t.position.set(MILL.position.x + 0.184 * S + 0.5, y, z); fade(t, nearFade); t.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); scene.add(t);
    MILL.position.y = y + 0.55 * S;
    const s = fit(sail, 0, 18, 0, 0, true);   // 扇葉轉盤面朝 X，跟 MILL 的轉軸一樣，不用轉
    hideMeshes(MILL); MILL.children.forEach(o => { if (o.isGroup) o.visible = false; }); MILL.add(s); hide(LM.mill.old); }

  // ── 麥田：換成山谷的麥叢；每 3 叢留 1 叢、橫向放大 2.2 倍（三角面省三分之二，田一樣滿），位置和顏色照舊 ──
  const cm = crop && firstMesh(crop);
  if (cm && LM.wheat) { const W = LM.wheat, geo = floatGeo(cm); geo.computeBoundingBox(); const b = geo.boundingBox, sz = b.getSize(new THREE.Vector3()), k = 0.95 / Math.max(sz.x, sz.z);
    geo.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2); geo.scale(k, k * 1.3, k); geo.translate(0, -0.75, 0);   // 原本的錐形是中心定位（往上抬 0.7）
    W.geometry.dispose(); W.geometry = geo; W.material = cm.material;
    const m4 = new THREE.Matrix4(), col = new THREE.Color(), sc = new THREE.Matrix4().makeScale(2.2, 1.4, 2.2); let n = 0;
    for (let i = 0; i < W.count; i += 3) { W.getMatrixAt(i, m4); m4.multiply(sc); W.setMatrixAt(n, m4); W.getColorAt(i, col); W.setColorAt(n++, col); }
    W.count = n; W.instanceMatrix.needsUpdate = true; W.instanceColor.needsUpdate = true; W.computeBoundingSphere(); }

  // ── 乾草堆 ×4 ──
  if (L['乾草堆'] && LM.hay) LM.hay.forEach((h, i) => { const f = fit(L['乾草堆'], 0, 3.0, 0, i * 1.7); f.position.set(h.x, h.y - 0.05, h.z); scene.add(f); hide(h.old); });

  // ── 稻草人 ×2（農地中間那個、路旁有烏鴉的那個）：照原本高度，正面朝原本的臉 ──
  if (L['稻草人'] && LM.scare) LM.scare.forEach(g => { g.updateMatrixWorld(true); const hh = new THREE.Box3().setFromObject(g).getSize(new THREE.Vector3()).y / (g.scale.y || 1);
    const f = fit(L['稻草人'], 0, hh * 1.05, 0, -Q); hideMeshes(g); g.add(f); });

  // ── 古代石環：直立石柱 ×9（符文朝石環中央）、倒下的 ×2 ──
  if (L['石環石柱'] && LM.pil) LM.pil.forEach(([m, h], i) => { const f = fade(fit(L['石環石柱'], 2.0, h + 0.3, 1.6, Math.PI, true), nearFade);
    const g = new THREE.Group(); g.position.copy(m.position); g.rotation.copy(m.rotation); g.add(f); scene.add(g); m.visible = false; });
  if (L['倒下石柱'] && LM.fall) LM.fall.forEach(([m, deco]) => { const f = fit(L['倒下石柱'], 1.9, 1.5, 4.8, 0, true);
    const g = new THREE.Group(); g.position.copy(m.position); g.rotation.copy(m.rotation); g.add(f); scene.add(g); m.visible = false; if (deco) deco.visible = false; });

  // ── 晨星祭壇 6 根石柱（上面的水晶照舊會轉）──
  if (L['祭壇石柱'] && LM.alt) LM.alt.forEach((m, i) => { const f = fade(fit(L['祭壇石柱'], 2.1, 6.2, 2.1, i * 1.05), nearFade); f.position.set(m.position.x, m.position.y - 3.05, m.position.z); scene.add(f); m.visible = false; });

  // ── 往風語森境的出口拱門：模型寬度方向轉成沿 X；結界照舊在中間 ──
  if (L['石拱門'] && LM.arch) { const A = LM.arch, f = soft(fit(L['石拱門'], 19.5, 12.5, 3.6, Q), nearFade); f.position.set(A.x, A.y - 0.1, A.z); scene.add(f); hide(A.old); }

  // ── 路標 ×4（告示文字照舊在對話框裡）──
  if (signM) SIGNS.forEach(s => { if (!s.g) return; const f = fit(signM, 0, 2.4, 0, -Q); hideMeshes(s.g); s.g.add(f); });

  // ── 踏腳石 ×N（漁夫任務後浮出，照舊跟著原本的石頭一起升起來）──
  if (L['踏腳石'] && STONE_MESH) { const inv = new THREE.MeshBasicMaterial({ visible: false });
    STONE_MESH.forEach((m, i) => { const f = fit(L['踏腳石'], 2.4, 1.4, 2.4, i * 2.3, true); m.add(f); m.material = inv; }); }
}
