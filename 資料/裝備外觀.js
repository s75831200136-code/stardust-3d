// ════════ 自己做的裝備穿在勇者身上（v385）════════
// 6 位勇者骨架相同，所以一件裝備只做一個模型：劍掛右手骨頭；盔甲是胸徽＋一對肩甲，掛在胸口和肩膀的骨頭上，不蓋住原本的造型；墜子掛在胸前
// 只載入身上穿的那幾件；還沒有模型的裝備＝只有數值，外觀不變
import * as THREE from 'three';
import { wornGear } from './合成裝備.js';
// 有模型的裝備：len＝劍長（勇者高 2.6）；盔甲：emblem 胸徽寬、pad 肩甲大小、follow 肩甲跟著手臂轉多少（勇者高 2.6 時的大小）；size＝墜子高
// v388：外觀等 yi 決定，先不顯示（數值照常有效）；網址加 ?gear3d 可以看試做的樣子
const SHOW = /[?&]gear3d\b/.test(globalThis.location?.search || '');
const MODEL = !SHOW ? {} : {
  星砂鍛造劍: { len: 1.35 },
  遺跡星紋甲: { emblem: 0.4, pad: 0.36, follow: 0.35 },
  星塵星神墜: { size: 0.3 },
};
export const gearLook = id => MODEL[id] || null;
export const gearSword = () => !!gearLook(wornGear().weapon?.id);   // 右手拿的是自己做的武器（原本掛劍的地方就不用再掛）
const SRC = {}; const get = (loader, id, v = '1') => SRC[id + v] ||= new Promise(ok => loader.load(new URL(`../模型/裝備/${encodeURIComponent(id)}_${encodeURIComponent(v)}.glb`, import.meta.url).href, g => ok(g.scene), undefined, () => { delete SRC[id + v]; ok(null); }));
const bone = (root, n) => { let b = null; root.traverse(o => { if (!b && o.isBone && o.name === n) b = o; }); return b; };
const V = (...a) => new THREE.Vector3(...a);

// 身體在「綁定姿勢」的骨頭位置和方向（跟現在播什麼動作無關）
function frame(sk) { const at = n => { const i = sk.bones.findIndex(b => b.name === n); return i < 0 ? null : V().setFromMatrixPosition(sk.boneInverses[i].clone().invert()); };
  const L = at('L_Upperarm'), R = at('R_Upperarm'), P = at('Pelvis') || at('Hip'), N = at('NeckTwist01'); if (!L || !R || !P || !N) return null;
  const up = N.clone().sub(P).normalize(), left = L.clone().sub(R); left.addScaledVector(up, -left.dot(up)).normalize(); return { L, R, P, N, up, left, fwd: left.clone().cross(up).normalize(), half: L.distanceTo(R) / 2, at }; }
const TORSO = /^(Waist|Spine|Hip$|Pelvis|.*Clavicle)/, NA = 48, NH = 40;

// 把身體量成一圈一圈的半徑（高度 × 角度），鎧甲才知道要撐多大
function bodyMap(parts, F, o, h0, h1) { const R = new Float32Array(NA * NH), v = V(), T = F.names.map(n => TORSO.test(n) ? 1 : 0);
  for (const m of parts) { const p = m.geometry.attributes.position, si = m.geometry.attributes.skinIndex, sw = m.geometry.attributes.skinWeight;
    for (let i = 0; i < p.count; i += 2) { let t = 0; for (let j = 0; j < 4; j++) if (T[si.getComponent(i, j)]) t += sw.getComponent(i, j); if (t < 0.75) continue;
      v.fromBufferAttribute(p, i).sub(o); const h = (v.dot(F.up) - h0) / (h1 - h0); if (h < 0 || h >= 1) continue; const x = v.dot(F.left), z = v.dot(F.fwd), a = (Math.atan2(x, z) / Math.PI / 2 + 1) % 1, k = Math.floor(h * NH) * NA + Math.floor(a * NA) % NA; R[k] = Math.max(R[k], Math.hypot(x, z)); } }
  return R; }
function smooth(R, n = 2) { for (let q = 0; q < n; q++) { const s = R.slice(); for (let h = 0; h < NH; h++) for (let a = 0; a < NA; a++) { let t = 0, c = 0; for (let y = -1; y < 2; y++) for (let x = -1; x < 2; x++) { const H = h + y; if (H < 0 || H >= NH) continue; const w = s[H * NA + (a + x + NA) % NA]; if (w) { t += w; c++; } } if (c) R[h * NA + a] = t / c; } } return R; }
const look = (R, h, a) => { const H = Math.min(NH - 1, Math.max(0, h * NH - 0.5)), A = ((a % 1 + 1) % 1) * NA - 0.5, h0 = Math.floor(H), a0 = Math.floor(A), u = H - h0, w = A - a0, g = (y, x) => R[Math.min(NH - 1, y) * NA + (x + NA) % NA]; return (g(h0, a0) * (1 - w) + g(h0, a0 + 1) * w) * (1 - u) + (g(h0 + 1, a0) * (1 - w) + g(h0 + 1, a0 + 1) * w) * u; };

// 星紋、寶石這些青藍色的地方自己會亮（只多一點點計算，不加燈）
const GLOW = new WeakMap(); function glow(mt) { let g = GLOW.get(mt); if (g) return g; g = mt.clone(); g.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ float k = smoothstep(0.12, 0.4, min(diffuseColor.g, diffuseColor.b) - diffuseColor.r); totalEmissiveRadiance += diffuseColor.rgb * k * 1.1; }'); }; g.customProgramCacheKey = () => 'gearGlow'; GLOW.set(mt, g); return g; }
const piece = (src, k, mid) => { const m = src.clone(true); m.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(m), c = b.getCenter(V()); m.scale.setScalar(k); m.position.set(-c.x * k, -(mid ? c.y : b.max.y) * k, -c.z * k); m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; o.material = glow(o.material); } }); return m; };

// 盔甲＝胸徽＋一對肩甲（yi 12/25 定案）：不蓋住勇者原本的造型。胸徽正面朝 +X；肩甲做左邊那片（+X 朝外、+Z 朝前），右邊用鏡像
function wearArmor(root, [em, sp], C) { const parts = []; root.traverse(o => { if (o.isSkinnedMesh && !o.userData.gear) parts.push(o); }); const sk = parts[0]?.skeleton, F = sk && frame(sk), chest = F && bone(root, 'Spine02'); if (!chest) return null; F.names = sk.bones.map(b => b.name);
  const span = F.N.clone().sub(F.P).dot(F.up), unit = span / 0.75, v = V(), add = (g, b) => { g.userData.gear = 1; g.applyMatrix4(sk.boneInverses[sk.bones.indexOf(b)]); b.add(g); };
  let low = null; if (em) { const sh = F.L.clone().add(F.R).multiplyScalar(0.5), o = sh.addScaledVector(F.up, -sh.dot(F.up)), h0 = F.P.dot(F.up), h1 = F.N.dot(F.up) + span * 0.1, B = smooth(bodyMap(parts, F, o, h0, h1), 1), size = C.emblem * unit, y = F.N.dot(F.up) - span * (C.at ?? 0.34); let d = 0; for (const q of [-0.35, 0, 0.35]) for (const a of [-0.06, -0.03, 0, 0.03, 0.06]) d = Math.max(d, look(B, (y + size * q - h0) / (h1 - h0), a) * Math.cos(a * Math.PI * 2));
    const g = new THREE.Group(); g.name = '裝備_胸徽'; g.add(piece(em, size, 1)); g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(F.fwd, F.up, F.left.clone().negate())); g.position.copy(o).addScaledVector(F.up, y).addScaledVector(F.fwd, d + size * 0.15); low = { p: g.position.clone().addScaledVector(F.up, -size * 0.36), size }; add(g, chest); }
  if (sp) for (const s of [1, -1]) { const n = s > 0 ? 'L_' : 'R_', arm = bone(root, n + 'Upperarm'), cl = bone(root, n + 'Clavicle'), J = s > 0 ? F.L : F.R; if (!arm || !cl) continue;
    // 量肩膀有多大（原本就有肩甲的勇者要包得住）
    const ids = F.names.map(q => q.startsWith(n) && /Clavicle|Upperarm/.test(q) ? 1 : 0), up = [], fw = []; for (const m of parts) { const p = m.geometry.attributes.position, si = m.geometry.attributes.skinIndex, sw = m.geometry.attributes.skinWeight; for (let i = 0; i < p.count; i += 2) { let t = 0; for (let j = 0; j < 4; j++) if (ids[si.getComponent(i, j)]) t += sw.getComponent(i, j); if (t < 0.5) continue; v.fromBufferAttribute(p, i).sub(J); const x = v.dot(F.left) * s; if (x < -F.half * 0.35 || x > F.half * 0.6) continue; up.push(v.dot(F.up)); fw.push(v.dot(F.fwd)); } }
    const pc = (a, k) => a.sort((x, y) => x - y)[Math.floor(a.length * k)] ?? 0, top = Math.min(pc(up, 0.96), unit * 0.24), f0 = Math.max(pc(fw, 0.04), -unit * 0.26), f1 = Math.min(pc(fw, 0.96), unit * 0.26), k = Math.min(unit * C.pad * 1.35, Math.max(unit * C.pad, (f1 - f0) * 1.18));
    const g = new THREE.Group(), t = new THREE.Group(); g.name = '裝備_肩甲'; t.add(piece(sp, k)); t.scale.x = s; g.add(t); g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(F.left, F.up, F.fwd)); g.position.copy(J).addScaledVector(F.up, top + k * 0.1).addScaledVector(F.fwd, (f0 + f1) / 2).addScaledVector(F.left, s * k * 0.12); add(g, cl);
    // 手臂抬起、放下時，肩甲跟著轉一部分（以肩關節為中心）
    const ci = sk.bones.indexOf(cl), ai = sk.bones.indexOf(arm), q0 = new THREE.Quaternion().setFromRotationMatrix(sk.boneInverses[ci].clone().multiply(sk.boneInverses[ai].clone().invert())).invert(), P0 = g.position.clone(), Q0 = g.quaternion.clone(), S0 = g.scale.clone(), I = new THREE.Quaternion(), q = new THREE.Quaternion();
    g.matrixAutoUpdate = false; g.updateMatrixWorld = function (f) { q.copy(arm.quaternion).multiply(q0); if (q.w < 0) q.set(-q.x, -q.y, -q.z, -q.w); q.slerp(I, 1 - C.follow); this.position.copy(P0).sub(arm.position).applyQuaternion(q).add(arm.position); this.quaternion.copy(q).multiply(Q0); this.scale.copy(S0); this.matrix.compose(this.position, this.quaternion, this.scale); this.matrixWorldNeedsUpdate = true; THREE.Object3D.prototype.updateMatrixWorld.call(this, f); }; }
  return { low }; }
// 把符合條件的三角形拿掉（只換索引，原本的資料不動，脫下來就還原）
function cut(m, test) { const g = m.geometry, p = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, I = g.index; if (!I) return; const hid = new Uint8Array(p.count), used = new Uint8Array(p.count); for (let i = 0; i < I.count; i++) used[I.getX(i)] = 1; for (let i = 0; i < p.count; i++) if (used[i] && test(i, p, si, sw)) hid[i] = 1;
  const out = []; for (let i = 0; i < I.count; i += 3) { const a = I.getX(i), b = I.getX(i + 1), c = I.getX(i + 2); if (!(hid[a] && hid[b] && hid[c])) out.push(a, b, c); } if (out.length === I.count) return;
  const ng = new THREE.BufferGeometry(); for (const k in g.attributes) ng.setAttribute(k, g.attributes[k]); ng.setIndex(out); ng.boundingBox = g.boundingBox; ng.boundingSphere = g.boundingSphere; m.userData.geo0 ||= g; m.geometry = ng; return ng; }

function wearSword(root, src, C) { const hand = bone(root, 'R_Hand'); if (!hand) return;
  // 原本右手的武器先收起來（盾、弓、左手的短刃和戰斧照舊）
  for (const c of hand.children) if (!c.isBone && c.name !== '手上的劍') { c.userData.gearHid = 1; c.visible = false; } hand.children.filter(c => c.name === '手上的劍').forEach(c => hand.remove(c));
  const m = src.clone(true); m.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(m), z = bb.getSize(V()), c = bb.getCenter(V()), k = C.len / Math.max(z.x, z.y, z.z); m.scale.setScalar(k); m.position.set(-c.x * k, -bb.min.y * k - C.len * 0.12, -c.z * k); m.traverse(o => { if (o.isMesh) o.castShadow = true; });
  const w = new THREE.Group(), ws = V(); w.name = '手上的劍'; w.userData.gear = 1; w.add(m);
  // 法師的法杖有自己的動作（永遠直直拿）→ 劍掛在法杖的位置，跟著一起動
  let at = hand; const st = hand.children.find(c => /^星杖/.test(c.name)); if (st) { st.visible = true; const q = V(), far = V(), rel = o => { const M = new THREE.Matrix4(); for (let n = o; n && n !== st; n = n.parent) { n.updateMatrix(); M.premultiply(n.matrix); } return M; }; st.traverse(o => { if (!o.isMesh) return; const p = o.geometry.attributes.position, M = rel(o); for (let i = 0; i < p.count; i += 3) { q.fromBufferAttribute(p, i).applyMatrix4(M); if (q.lengthSq() > far.lengthSq()) far.copy(q); } o.userData.gearHid = 1; });
    if (st.isMesh) st.visible = false; else { delete st.userData.gearHid; st.traverse(o => { if (o.isMesh) o.visible = false; }); at = st; w.quaternion.setFromUnitVectors(V(0, 1, 0), far.normalize().negate());
      const q2 = new THREE.Quaternion(); w.updateMatrixWorld = function (f) { if (st.scale.x > 1e-4) { this.position.copy(st.position).negate().applyQuaternion(q2.copy(st.quaternion).invert()).divide(st.scale); this.matrixWorldNeedsUpdate = true; } THREE.Object3D.prototype.updateMatrixWorld.call(this, f); }; } }   // 握把一直對在手心
  hand.updateWorldMatrix(true, false); hand.getWorldScale(ws);   // 法杖節點的大小會被動作改（收起＝0），所以用手的大小算
  const s = root.userData.gearK || 1; w.scale.set(s / ws.x, s / ws.y, s / ws.z); at.add(w); }

function wearPendant(root, src, C, AM) { const parts = []; root.traverse(o => { if (o.isSkinnedMesh && !o.userData.gear) parts.push(o); }); const sk = parts[0]?.skeleton, F = sk && frame(sk), b = F && bone(root, 'Spine02'); if (!b) return; F.names = sk.bones.map(q => q.name);
  const span = F.N.clone().sub(F.P).dot(F.up), o = F.L.clone().add(F.R).multiplyScalar(0.5), oo = o.clone().addScaledVector(F.up, -o.dot(F.up)), h0 = F.P.dot(F.up), h1 = F.N.dot(F.up) + span * 0.1, R = smooth(bodyMap(parts, F, oo, h0, h1), 1), H0 = h0, H1 = h1;
  const at = (y, a, k = 1.03) => { const r = look(R, (y - H0) / (H1 - H0), a) || F.half * 0.6; return oo.clone().addScaledVector(F.up, y).addScaledVector(F.left, Math.sin(a * Math.PI * 2) * r * k).addScaledVector(F.fwd, Math.cos(a * Math.PI * 2) * r * k); };
  const inv = sk.boneInverses[sk.bones.indexOf(b)], unit = span / 0.75, size = C.size * unit, yn = F.N.dot(F.up), yc = AM?.low ? AM.low.p.dot(F.up) : yn - span * 0.3, g = new THREE.Group(); g.name = '裝備_飾品'; g.userData.gear = 1;   // unit：勇者高 2.6 時，骨盆到脖子約 0.75
  const m = src.clone(true); m.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(m), z = bb.getSize(V()), k = size / z.y, w = new THREE.Group(); m.scale.setScalar(k); m.position.set(0, -bb.max.y * k, 0); w.add(m); w.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(F.fwd, F.up, F.left.clone().negate())); const p = at(yc, 0); { let d = 0; for (const y of [0, 0.33, 0.66, 1]) for (const a of [-0.07, -0.035, 0, 0.035, 0.07]) { const A = a * Math.PI * 2; d = Math.max(d, look(R, (yc - size * y - H0) / (H1 - H0), a) * Math.cos(A)); } p.addScaledVector(F.fwd, Math.max(0, d - p.clone().sub(oo).dot(F.fwd)) + size * 0.13); } /* 放在胸口最凸的地方前面，不陷進去 */ w.position.copy(p); g.add(w);
  const cm = new THREE.MeshStandardMaterial({ color: 0xe8b84a, metalness: 0.6, roughness: 0.35 }); if (!AM?.low) for (const s of [-1, 1]) { const c = new THREE.CatmullRomCurve3([p.clone(), at(yc + (yn - yc) * 0.5, s * 0.05, 1.06), at(yn, s * 0.13, 1.04)]), t = new THREE.Mesh(new THREE.TubeGeometry(c, 8, size * 0.035, 5), cm); g.add(t); }
  g.applyMatrix4(inv); g.traverse(q => { if (q.isMesh) { q.castShadow = true; q.frustumCulled = false; } }); b.add(g); }

// 模型裡直接做好的劍、法杖（晨 4、5 階等）：右手骨頭帶著、離手很遠的面收起來
function hideBuiltIn(root) { root.traverse(m => { if (!m.isSkinnedMesh || m.userData.gear) return; const sk = m.skeleton, F = m.userData.fr ||= frame(sk), hi = sk.bones.findIndex(b => b.name === 'R_Hand'); if (!F || hi < 0) return; const hp = F.at('R_Hand'), fa = F.at('R_Forearm'), lim = fa.distanceTo(hp) * 0.75, H = sk.bones.map(b => { let q = b; while (q) { if (q.name === 'R_Hand') return 1; q = q.parent; } return 0; }), v = V();
  const g0 = m.geometry; if (g0.userData.noSword) { if (g0.userData.noSword !== 1) { m.userData.geo0 ||= g0; m.geometry = g0.userData.noSword; } return; }
  g0.userData.noSword = cut(m, (i, p, si, sw) => { let t = 0; for (let j = 0; j < 4; j++) if (H[si.getComponent(i, j)]) t += sw.getComponent(i, j); return t > 0.6 && v.fromBufferAttribute(p, i).distanceTo(hp) > lim; }) || 1; }); }

export function undress(root) { const rm = []; root.traverse(o => { if (o.userData.gear) rm.push(o); else if (o.userData.gearHid) { o.visible = true; delete o.userData.gearHid; } if (o.userData.geo0) { o.geometry = o.userData.geo0; delete o.userData.geo0; } }); rm.forEach(o => o.parent?.remove(o)); }
// 穿上目前的裝備；done：外觀換好後呼叫（例如戰鬥舞台補輪廓光）
export async function dressGear(loader, root, { w = wornGear(), done, bareSword } = {}) {
  const tok = root.userData.gearTok = (root.userData.gearTok || 0) + 1, L = ['weapon', 'body', 'acc'].map(s => w[s] && MODEL[w[s].id] ? w[s].id : null), src = await Promise.all(L.map((id, i) => !id ? null : i === 1 ? Promise.all([get(loader, id, '徽_2'), get(loader, id, '肩_2')]) : get(loader, id))); if (tok !== root.userData.gearTok) return;
  const had = root.userData.gearOn; undress(root); const [sw, ar, ac] = src; root.userData.gearOn = !!(sw || ar || ac);
  try { if (sw) { hideBuiltIn(root); wearSword(root, sw, MODEL[L[0]]); } const AM = ar ? wearArmor(root, ar, MODEL[L[1]]) : null; if (ac) wearPendant(root, ac, MODEL[L[2]], AM); } catch (e) { console.warn('裝備外觀', e); undress(root); }
  if (had && !sw) bareSword?.(); done?.(root); }
