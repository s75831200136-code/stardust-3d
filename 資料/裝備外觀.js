// ════════ 自己做的裝備穿在勇者身上（v385）════════
// 6 位勇者骨架相同，所以一件裝備只做一個模型：劍掛右手骨頭；鎧甲照身體撐大、複製身體的骨骼權重（跟著呼吸、跑步、揮擊一起動）；墜子掛在胸前
// 只載入身上穿的那幾件；還沒有模型的裝備＝只有數值，外觀不變
import * as THREE from 'three';
import { wornGear } from './合成裝備.js';
// 有模型的裝備：len＝劍長（勇者高 2.6）；鎧甲：arm 袖洞高、half 半肩寬、hip 臀部高（模型座標，正面 +X）；size＝墜子高
// v388：外觀等 yi 決定，先不顯示（數值照常有效）；網址加 ?gear3d 可以看試做的樣子
const SHOW = /[?&]gear3d\b/.test(globalThis.location?.search || '');
const MODEL = !SHOW ? {} : {
  星砂鍛造劍: { len: 1.35 },
  遺跡星紋甲: { arm: 0.79, half: 0.225, hip: 0.27 },
  星塵星神墜: { size: 0.3 },
};
export const gearLook = id => MODEL[id] || null;
export const gearSword = () => !!gearLook(wornGear().weapon?.id);   // 右手拿的是自己做的武器（原本掛劍的地方就不用再掛）
const SRC = {}; const get = (loader, id) => SRC[id] ||= new Promise(ok => loader.load(new URL(`../模型/裝備/${encodeURIComponent(id)}_1.glb`, import.meta.url).href, g => ok(g.scene), undefined, () => { delete SRC[id]; ok(null); }));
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

// 同一位勇者、同一件鎧甲只算一次（每場戰鬥都會重新載入勇者）
const MEMO = new WeakMap();
function wearArmor(root, src, C) {
  const body = []; root.traverse(o => { if (o.isSkinnedMesh && !o.userData.gear) body.push(o); }); if (!body.length) return null; const K = body[0].geometry, m0 = MEMO.get(K);
  if (m0?.src === src && m0.cuts.length === body.length) { putArmor(body, m0.g, m0.mt); body.forEach((m, i) => { if (m0.cuts[i] !== m.geometry) { m.userData.geo0 ||= m.geometry; m.geometry = m0.cuts[i]; } }); return m0.AM; }
  const R = fitArmor(root, src, C); if (R) MEMO.set(K, { src, g: R.g, mt: R.mt, AM: R.AM, cuts: body.map(m => m.geometry) }); return R?.AM || null; }
function putArmor(parts, g, mt) { const mesh = new THREE.SkinnedMesh(g, mt), P = parts[0]; mesh.name = '裝備_身體'; mesh.userData.gear = 1; mesh.castShadow = true; mesh.frustumCulled = false; P.parent.add(mesh); mesh.position.copy(P.position); mesh.quaternion.copy(P.quaternion); mesh.scale.copy(P.scale); mesh.bind(P.skeleton, P.bindMatrix); }
function fitArmor(root, src, C) {
  const parts = []; root.traverse(o => { if (o.isSkinnedMesh && !o.userData.gear) parts.push(o); }); if (!parts.length) return null; const sk = parts[0].skeleton, F = frame(sk); if (!F) return null; F.names = sk.bones.map(b => b.name);
  let am = null; src.traverse(o => { if (o.isMesh) am = o; }); src.updateMatrixWorld(true); const ap = am.geometry.attributes.position, n = ap.count, v = V();
  // 對位：袖洞對肩關節、臀部對骨盆
  const sh = F.L.clone().add(F.R).multiplyScalar(0.5), top = sh.dot(F.up), low = F.P.dot(F.up), kh = (top - low) / (C.arm - C.hip), kr = F.half / C.half, o = sh.clone().addScaledVector(F.up, -top); { const s = F.at('Spine02'); if (s) o.addScaledVector(F.fwd, s.clone().sub(sh).dot(F.fwd)); }
  const h0 = low - C.hip * kh, h1 = low + (1 - C.hip) * kh, H = new Float32Array(n), A = new Float32Array(n), Rr = new Float32Array(n), AR = new Float32Array(NA * NH);
  for (let i = 0; i < n; i++) { v.fromBufferAttribute(ap, i).applyMatrix4(am.matrixWorld); const x = -v.z * kr, z = v.x * kr; H[i] = v.y; A[i] = (Math.atan2(x, z) / Math.PI / 2 + 1) % 1; Rr[i] = Math.hypot(x, z); const k = Math.floor(Math.min(0.999, Math.max(0, H[i])) * NH) * NA + Math.floor(A[i] * NA) % NA; AR[k] = Math.max(AR[k], Rr[i]); }
  smooth(AR, 2); const B = bodyMap(parts, F, o, h0, h1); smooth(B, 1);
  // 要撐多少（1～1.45 倍）：披風、圍巾特別遠的地方不跟著撐
  const S = new Float32Array(NA * NH); for (let k = 0; k < S.length; k++) S[k] = AR[k] && B[k] ? Math.min(Math.cos((k % NA + 0.5) / NA * Math.PI * 2) < -0.3 ? 1.12 : 1.45, Math.max(1, B[k] / AR[k] * 1.04)) : 1; smooth(S, 3);
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), an = am.geometry.attributes.normal, OUT = new Float32Array(NA * NH), nm = new THREE.Matrix3().getNormalMatrix(am.matrixWorld);
  for (let i = 0; i < n; i++) { const s = look(S, H[i], A[i]), r = Rr[i] * s, a = A[i] * Math.PI * 2; v.copy(o).addScaledVector(F.up, h0 + H[i] * (h1 - h0)).addScaledVector(F.left, Math.sin(a) * r).addScaledVector(F.fwd, Math.cos(a) * r).toArray(pos, i * 3);
    const k = Math.floor(Math.min(0.999, Math.max(0, H[i])) * NH) * NA + Math.floor(A[i] * NA) % NA; OUT[k] = Math.max(OUT[k], r); v.fromBufferAttribute(an, i).applyMatrix3(nm); const x = -v.z, y = v.y, z = v.x; v.set(0, 0, 0).addScaledVector(F.left, x).addScaledVector(F.up, y).addScaledVector(F.fwd, z).normalize().toArray(nor, i * 3); }
  smooth(OUT, 1);
  // 骨骼權重：找最近的身體點照抄（格子加速），只留軀幹、肩膀、上臂、大腿
  const cell = F.half * 0.25, G = new Map(), key = (x, y, z) => x * 73856093 ^ y * 19349663 ^ z * 83492791, OK = F.names.map(q => /^(Waist|Spine|Hip$|Pelvis|.*Clavicle|.*Upperarm|.*Thigh)/.test(q)), pts = [];
  for (const m of parts) { const p = m.geometry.attributes.position, si = m.geometry.attributes.skinIndex, sw = m.geometry.attributes.skinWeight; for (let i = 0; i < p.count; i += 5) { let b = 0; for (let j = 1; j < 4; j++) if (sw.getComponent(i, j) > sw.getComponent(i, b)) b = j; if (!OK[si.getComponent(i, b)]) continue; v.fromBufferAttribute(p, i); const k = key(Math.floor(v.x / cell), Math.floor(v.y / cell), Math.floor(v.z / cell)); (G.get(k) || G.set(k, []).get(k)).push(pts.length); pts.push([v.x, v.y, v.z, si, sw, i]); } }
  const SI = new Uint16Array(n * 4), SW = new Float32Array(n * 4), sp = Math.max(0, F.names.indexOf('Spine02'));
  for (let i = 0; i < n; i++) { const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2], cx = Math.floor(x / cell), cy = Math.floor(y / cell), cz = Math.floor(z / cell), near = [];
    for (let q = 1; q <= 3 && !near.length; q++) for (let a = -q; a <= q; a++) for (let b = -q; b <= q; b++) for (let c = -q; c <= q; c++) for (const g of G.get(key(cx + a, cy + b, cz + c)) || []) { const p = pts[g], d = (p[0] - x) ** 2 + (p[1] - y) ** 2 + (p[2] - z) ** 2; if (near.length < 6) near.push([d, g]); else { let w = 0; for (let e = 1; e < 6; e++) if (near[e][0] > near[w][0]) w = e; if (d < near[w][0]) near[w] = [d, g]; } }
    const W = {}; for (const [d, g] of near) { const p = pts[g], k = 1 / (d + 1e-9); for (let j = 0; j < 4; j++) { const b = p[3].getComponent(p[5], j), w = p[4].getComponent(p[5], j); if (w && OK[b]) W[b] = (W[b] || 0) + w * k; } }
    const L = Object.entries(W).sort((a, b) => b[1] - a[1]).slice(0, 4), t = L.reduce((s, e) => s + e[1], 0); if (!t) { SI[i * 4] = sp; SW[i * 4] = 1; } else L.forEach(([b, w], j) => { SI[i * 4 + j] = +b; SW[i * 4 + j] = w / t; }); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('uv', am.geometry.attributes.uv); g.setAttribute('skinIndex', new THREE.BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(SW, 4)); g.setIndex(am.geometry.index);
  const mt = am.material.clone(); mt.side = THREE.DoubleSide; mt.color.setHex(0xddd4ca); putArmor(parts, g, mt);
  // 被鎧甲蓋住的衣服不畫（才不會穿出來）
  const T = F.names.map(q => /^(Waist|Spine|Hip$|Pelvis|.*Clavicle)/.test(q)); for (const m of parts) cut(m, (i, p, si, sw) => { let t = 0; for (let j = 0; j < 4; j++) if (T[si.getComponent(i, j)]) t += sw.getComponent(i, j); if (t < 0.6) return false;
    v.fromBufferAttribute(p, i).sub(o); const h = (v.dot(F.up) - h0) / (h1 - h0); if (h < 0.06 || h > 0.93) return false; const x = v.dot(F.left), z = v.dot(F.fwd), a = Math.atan2(x, z) / Math.PI / 2, r = look(OUT, h, a); return r > 0 && Math.hypot(x, z) < r * 1.12; });
  return { g, mt, AM: { F, o, h0, h1, OUT } }; }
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
  const span = F.N.clone().sub(F.P).dot(F.up), o = AM?.o || F.L.clone().add(F.R).multiplyScalar(0.5), oo = o.clone().addScaledVector(F.up, -o.dot(F.up)), h0 = F.P.dot(F.up), h1 = F.N.dot(F.up) + span * 0.1, R = AM ? AM.OUT : bodyMap(parts, F, oo, h0, h1), H0 = AM ? AM.h0 : h0, H1 = AM ? AM.h1 : h1; if (!AM) smooth(R, 1);
  const at = (y, a, k = 1.03) => { const r = look(R, (y - H0) / (H1 - H0), a) || F.half * 0.6; return oo.clone().addScaledVector(F.up, y).addScaledVector(F.left, Math.sin(a * Math.PI * 2) * r * k).addScaledVector(F.fwd, Math.cos(a * Math.PI * 2) * r * k); };
  const inv = sk.boneInverses[sk.bones.indexOf(b)], unit = span / 0.75, size = C.size * unit, yn = F.N.dot(F.up), yc = yn - span * 0.3, g = new THREE.Group(); g.name = '裝備_飾品'; g.userData.gear = 1;   // unit：勇者高 2.6 時，骨盆到脖子約 0.75
  const m = src.clone(true); m.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(m), z = bb.getSize(V()), k = size / z.y, w = new THREE.Group(); m.scale.setScalar(k); m.position.set(0, -bb.max.y * k, 0); w.add(m); w.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(F.fwd, F.up, F.left.clone().negate())); const p = at(yc, 0); { let d = 0; for (const y of [0, 0.33, 0.66, 1]) for (const a of [-0.07, -0.035, 0, 0.035, 0.07]) { const A = a * Math.PI * 2; d = Math.max(d, look(R, (yc - size * y - H0) / (H1 - H0), a) * Math.cos(A)); } p.addScaledVector(F.fwd, Math.max(0, d - p.clone().sub(oo).dot(F.fwd)) + size * 0.13); } /* 放在胸口最凸的地方前面，不陷進去 */ w.position.copy(p); g.add(w);
  const cm = new THREE.MeshStandardMaterial({ color: 0xe8b84a, metalness: 0.6, roughness: 0.35 }); for (const s of [-1, 1]) { const c = new THREE.CatmullRomCurve3([p.clone(), at(yc + (yn - yc) * 0.5, s * 0.05, 1.06), at(yn, s * 0.13, 1.04)]), t = new THREE.Mesh(new THREE.TubeGeometry(c, 8, size * 0.035, 5), cm); g.add(t); }
  g.applyMatrix4(inv); g.traverse(q => { if (q.isMesh) { q.castShadow = true; q.frustumCulled = false; } }); b.add(g); }

// 模型裡直接做好的劍、法杖（晨 4、5 階等）：右手骨頭帶著、離手很遠的面收起來
function hideBuiltIn(root) { root.traverse(m => { if (!m.isSkinnedMesh || m.userData.gear) return; const sk = m.skeleton, F = m.userData.fr ||= frame(sk), hi = sk.bones.findIndex(b => b.name === 'R_Hand'); if (!F || hi < 0) return; const hp = F.at('R_Hand'), fa = F.at('R_Forearm'), lim = fa.distanceTo(hp) * 0.75, H = sk.bones.map(b => { let q = b; while (q) { if (q.name === 'R_Hand') return 1; q = q.parent; } return 0; }), v = V();
  const g0 = m.geometry; if (g0.userData.noSword) { if (g0.userData.noSword !== 1) { m.userData.geo0 ||= g0; m.geometry = g0.userData.noSword; } return; }
  g0.userData.noSword = cut(m, (i, p, si, sw) => { let t = 0; for (let j = 0; j < 4; j++) if (H[si.getComponent(i, j)]) t += sw.getComponent(i, j); return t > 0.6 && v.fromBufferAttribute(p, i).distanceTo(hp) > lim; }) || 1; }); }

export function undress(root) { const rm = []; root.traverse(o => { if (o.userData.gear) rm.push(o); else if (o.userData.gearHid) { o.visible = true; delete o.userData.gearHid; } if (o.userData.geo0) { o.geometry = o.userData.geo0; delete o.userData.geo0; } }); rm.forEach(o => o.parent?.remove(o)); }
// 穿上目前的裝備；done：外觀換好後呼叫（例如戰鬥舞台補輪廓光）
export async function dressGear(loader, root, { w = wornGear(), done, bareSword } = {}) {
  const tok = root.userData.gearTok = (root.userData.gearTok || 0) + 1, L = ['weapon', 'body', 'acc'].map(s => w[s] && MODEL[w[s].id] ? w[s].id : null), src = await Promise.all(L.map(id => id ? get(loader, id) : null)); if (tok !== root.userData.gearTok) return;
  const had = root.userData.gearOn; undress(root); const [sw, ar, ac] = src; root.userData.gearOn = !!(sw || ar || ac);
  try { if (sw) { hideBuiltIn(root); wearSword(root, sw, MODEL[L[0]]); } const AM = ar ? wearArmor(root, ar, MODEL[L[1]]) : null; if (ac) wearPendant(root, ac, MODEL[L[2]], AM); } catch (e) { console.warn('裝備外觀', e); undress(root); }
  if (had && !sw) bareSword?.(); done?.(root); }
