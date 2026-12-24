// 🪞 鏡之湖的獎勵（打贏鏡像勇者後拿到）：鏡面盾＝每場首領戰反彈一次攻擊；鏡之倒影＝出招時有銀藍分身跟著
const rd = () => { try { return JSON.parse(localStorage.getItem('stardust3d-mirror-v1')) || {}; } catch { return {}; } };
export const hasShield = () => !!rd().shield;
export const hasGhost = () => { const o = rd(); return !!o.ghost && o.ghostOff !== 1; };
export const REFLECT = 0.04;   // 反彈傷害＝首領最大血量的 4%（約三分之一題），不會讓首領戰變簡單
const FRAG = 'float mL=dot(outgoingLight,vec3(.3,.59,.11)),mF=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),2.);outgoingLight=vec3(.55,.78,1.12)*(mL*1.3+.06)+vec3(.35,.7,1.)*mF;diffuseColor.a=clamp(opacity*(1.+mF*.5),0.,1.);\n#include <opaque_fragment>';
export function silverMat(m, opacity = 0.8) { const t = m.clone(); t.transparent = true; t.opacity = opacity; t.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', FRAG); }; t.customProgramCacheKey = () => 'mirSilver'; return t; }
// 複製一個角色（共用幾何和貼圖，只多 1～3 次繪製）；回傳 { g, pairs:[[原骨頭, 新骨頭]] }
export function cloneBody(T, src, mat) {
  const g = new T.Group(), pairs = [], map = new Map(), mm = m => Array.isArray(m) ? m.map(mat) : mat(m);
  const dup = (o, par) => { if (o.isSprite || o.isLight || o.isPoints || !o.visible) return; let c;
    if (o.isSkinnedMesh) { c = new T.SkinnedMesh(o.geometry, mm(o.material)); c.frustumCulled = false; } else if (o.isMesh) { c = new T.Mesh(o.geometry, mm(o.material)); c.frustumCulled = false; } else c = o.isBone ? new T.Bone() : new T.Group();
    c.position.copy(o.position); c.quaternion.copy(o.quaternion); c.scale.copy(o.scale); map.set(o, c); par.add(c); if (o.isBone) pairs.push([o, c]); o.children.forEach(k => dup(k, c)); };
  src.children.forEach(k => dup(k, g)); g.updateMatrixWorld(true);
  map.forEach((c, o) => { if (o.isSkinnedMesh) { c.bindMode = o.bindMode; c.bind(new T.Skeleton(o.skeleton.bones.map(b => map.get(b) || b), o.skeleton.boneInverses), o.bindMatrix); } });
  return { g, pairs };
}
// 出招殘影：慢約 0.12 秒跟著勇者（華麗特效.js 的武器拖尾每幀呼叫）
export function ghost(T, scene) {
  let H = null, B = null, buf = [], a = 0, mats = [];
  const drop = () => { if (B) { scene.remove(B.g); B.g.traverse(o => o.skeleton?.dispose()); mats.forEach(m => m.dispose()); } B = null; mats = []; buf = []; a = 0; };
  return { bind(h) { drop(); H = h && !h.userData.flip && hasGhost() ? h : null; }, reset() { a = 0; buf = []; if (B) B.g.visible = false; },
    tick(dt) { if (!H?.parent || dt <= 0) return; const busy = !!H.userData.busy; if (!busy && a <= 0.01) { if (B) B.g.visible = false; buf = []; return; }
      if (!B) { try { B = cloneBody(T, H, m => { const s = silverMat(m, 0); s.depthWrite = false; mats.push(s); return s; }); B.g.traverse(o => { o.renderOrder = 3; }); scene.add(B.g); } catch (e) { console.warn('鏡之倒影', e); H = null; return; } }
      const n = B.pairs.length, f = new Float32Array(n * 4 + 3), hip = B.pairs[0]; B.pairs.forEach(([o], i) => o.quaternion.toArray(f, i * 4)); if (hip) hip[0].position.toArray(f, n * 4);
      let w = 0.12, k = 0; buf.unshift({ f, dt, p: H.position.clone(), q: H.quaternion.clone(), s: H.scale.clone() }); while (k < buf.length - 1 && w > 0) { w -= buf[k].dt; k++; } buf.length = k + 1; const b = buf[k];
      B.pairs.forEach(([, c], i) => c.quaternion.fromArray(b.f, i * 4)); if (hip) hip[1].position.fromArray(b.f, n * 4); B.g.position.copy(b.p); B.g.position.z -= 0.35; B.g.quaternion.copy(b.q); B.g.scale.copy(b.s);
      a += ((busy ? 0.55 : 0) - a) * Math.min(1, dt * 9); mats.forEach(m => { m.opacity = a; }); B.g.visible = true; } };
}
