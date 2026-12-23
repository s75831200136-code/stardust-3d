// ════════ 勇者形態換色（2026-12-23，yi 定案方案 B）════════
// 星落勇者・晨 每一階都有自己的 Tripo 模型；其他 5 位只有初始、天璇星神鎧兩套模型。
// 第 2 階「霧嶺皮甲」、第 4 階「星君星冠鎧」先用程式做：整套換色 ＋ 掛在骨頭上的肩甲／星冠。
//   leather：霧嶺皮甲 —— 皮革肩甲（銅釘、青色霧紋寶石）、整體偏暖的皮革色
//   gold   ：星君星冠鎧 —— 金色星紋肩甲、頭上懸浮旋轉的星冠、全身淡淡金光
// 用法：applyLook(模型根節點, 'leather' | 'gold')；在 fit（縮放、貼地）之後呼叫。
// 材質一律先 clone，不會影響同一個 glb 的其他實例。所有勇者用同一套 Tripo 骨架（L_/R_Upperarm、Head、Spine02）。
import * as THREE from 'three';

const V = () => new THREE.Vector3();
const LOOKS = {
  leather: { mul: 0xe8cfa6, emi: 0x000000, ei: 0,
    pad: 0x7a4e2a, rim: 0xb08850, stud: 0xd8c08a, gem: 0x5ad0b8, metal: 0.15, rough: 0.8 },
  gold: { mul: 0xfff0cc, emi: 0x7a5200, ei: 0.45,
    pad: 0xd8aa38, rim: 0xfff0a0, stud: 0xffffff, gem: 0x7cdcff, metal: 0.75, rough: 0.3 }
};

function bone(root, name) { let b = null; root.traverse(o => { if (!b && o.isBone && o.name === name) b = o; }); return b; }
// 把 obj 掛到 bone 上，放在世界座標 wp，並抵消骨頭的縮放（obj 用世界單位做）
function attach(b, obj, wp) {
  b.updateMatrixWorld(true);
  const ws = V(); b.getWorldScale(ws);
  const lp = b.worldToLocal(wp.clone());
  const wrap = new THREE.Group(); wrap.position.copy(lp); wrap.scale.set(1 / ws.x, 1 / ws.y, 1 / ws.z);
  // 抵消骨頭的旋轉：讓裝飾在綁定姿勢時是「正立」的
  const wq = new THREE.Quaternion(); b.getWorldQuaternion(wq); wrap.quaternion.copy(wq.invert());
  wrap.add(obj); b.add(wrap); return wrap;
}

function pauldron(L, s, side) {
  const g = new THREE.Group();
  const shell = new THREE.Mesh(new THREE.SphereGeometry(s, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
    new THREE.MeshStandardMaterial({ color: L.pad, metalness: L.metal, roughness: L.rough, emissive: L.emi, emissiveIntensity: L.ei * 0.6 }));
  shell.scale.set(1.15, 0.7, 1); g.add(shell);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(s * 1.02, s * 0.1, 6, 20),
    new THREE.MeshStandardMaterial({ color: L.rim, metalness: L.metal + 0.1, roughness: L.rough * 0.7, emissive: L.emi, emissiveIntensity: L.ei }));
  rim.rotation.x = Math.PI / 2; rim.scale.set(1.15, 1, 1); g.add(rim);
  const studM = new THREE.MeshStandardMaterial({ color: L.stud, metalness: 0.8, roughness: 0.3 });
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2;
    const st = new THREE.Mesh(new THREE.SphereGeometry(s * 0.09, 6, 4), studM); st.position.set(Math.cos(a) * s * 0.95, s * 0.12, Math.sin(a) * s * 0.82); g.add(st); }
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(s * 0.2), new THREE.MeshBasicMaterial({ color: L.gem }));
  gem.position.set(0, s * 0.72, 0); g.add(gem);
  return g;
}

function crown(s) {   // 懸浮星冠：金環＋5 顆星尖＋柔光，慢慢轉
  const g = new THREE.Group();
  const gold = new THREE.MeshStandardMaterial({ color: 0xf0c24a, metalness: 0.85, roughness: 0.25, emissive: 0x6a4800, emissiveIntensity: 0.8 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(s, s * 0.09, 8, 32), gold); ring.rotation.x = Math.PI / 2; g.add(ring);
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2;
    const sp = new THREE.Mesh(new THREE.ConeGeometry(s * 0.16, s * 0.55, 4), gold); sp.position.set(Math.cos(a) * s, s * 0.3, Math.sin(a) * s); g.add(sp);
    const tip = new THREE.Mesh(new THREE.OctahedronGeometry(s * 0.1), new THREE.MeshBasicMaterial({ color: 0xbff4ff })); tip.position.set(Math.cos(a) * s, s * 0.62, Math.sin(a) * s); g.add(tip); }
  const halo = new THREE.Mesh(new THREE.TorusGeometry(s * 1.05, s * 0.28, 6, 32),
    new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false }));
  halo.rotation.x = Math.PI / 2; g.add(halo);
  ring.onBeforeRender = () => { const t = performance.now() / 1000; g.rotation.y = t * 0.7; g.position.y = Math.sin(t * 1.8) * s * 0.08; halo.material.opacity = 0.16 + Math.sin(t * 2.4) * 0.07; };
  return g;
}

export function applyLook(root, kind) {
  const L = LOOKS[kind]; if (!L || !root || root.userData.look === kind) return;
  root.userData.look = kind;
  // ① 整套換色：材質複製一份再改
  const mul = new THREE.Color(L.mul);
  root.traverse(o => { if (!o.isMesh || o.userData.lookPart) return;
    const arr = Array.isArray(o.material) ? o.material : [o.material];
    const nm = arr.map(m => { if (!m) return m; const c = m.clone(); if (c.color) c.color.multiply(mul);
      if (L.ei && 'emissive' in c) { c.emissive = new THREE.Color(L.emi); c.emissiveIntensity = L.ei; } return c; });
    o.material = Array.isArray(o.material) ? nm : nm[0]; });
  // ② 裝飾：依模型實際高度決定大小
  root.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(root), Ht = bb.getSize(V()).y || 2.6;
  const sp = bone(root, 'Spine02'), lu = bone(root, 'L_Upperarm'), ru = bone(root, 'R_Upperarm'), hd = bone(root, 'Head');
  const lc = bone(root, 'L_Clavicle') || lu, rc = bone(root, 'R_Clavicle') || ru;   // 肩甲掛在鎖骨：手臂放下、揮動都不會跟著翻
  const mark = o => o.traverse(c => { c.userData.lookPart = 1; c.castShadow = true; });
  if (sp && lu && ru) {
    const c = sp.getWorldPosition(V());
    for (const [b, side, par] of [[lu, 1, lc], [ru, -1, rc]]) {
      const p = b.getWorldPosition(V()), out = p.clone().sub(c).setY(0).normalize();
      const wp = p.clone().addScaledVector(out, Ht * 0.02).add(V().set(0, Ht * 0.025, 0));
      const pd = pauldron(L, Ht * (kind === 'gold' ? 0.088 : 0.08), side);
      const holder = new THREE.Group(); holder.add(pd); holder.lookAt(out);   // holder 的 +Z 朝肩膀外側
      pd.rotation.x = 0.55;   // 圓頂朝上、往外斜
      mark(holder); attach(par, holder, wp);
    }
  }
  if (kind === 'gold' && hd) {
    const p = hd.getWorldPosition(V()), top = bb.max.y;
    const y = Math.max(p.y + Ht * 0.08, top - Ht * 0.035);   // 戴在頭髮上方一點點
    const cr = crown(Ht * 0.062); mark(cr); attach(hd, cr, V().set(p.x, y, p.z));
  }
}
