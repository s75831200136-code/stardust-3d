// ════════ 自己做的裝備穿在勇者身上（v385）════════
// 6 位勇者骨架相同，所以一件裝備只做一個模型：劍掛右手骨頭；盔甲是胸徽＋一對肩甲，掛在胸口和肩膀的骨頭上，不蓋住原本的造型；墜子掛在胸前
// 只載入身上穿的那幾件；還沒有模型的裝備＝只有數值，外觀不變
import * as THREE from 'three';
import { wornGear } from './合成裝備.js';
// 有模型的裝備：len＝劍長（勇者高 2.6）；盔甲：emblem 胸徽寬、pad 肩甲大小、follow 肩甲跟著手臂轉多少（勇者高 2.6 時的大小）；size＝墜子高
// v396 起分批打開：第 1 批＝武器、遺跡星紋甲、星塵星神墜；第 2 批（v398）＝其他盔甲；第 3 批（v399）＝頭、鞋、其他飾品
const MODEL = {
  星砂鍛造劍: { len: 1.35 },
  嵐心鍛造劍: { of: '星砂鍛造劍', len: 1.35, hue: [2.2, 1.1, 1] },
  蒼穹裂紋劍: { of: '星砂鍛造劍', len: 1.35, hue: [-2.4, 1.2, 0.95] },
  星君斷空劍: { len: 1.4, glow: 1 },
  幻墨星神刃: { of: '星君斷空劍', len: 1.4, glow: 1, hue: [1.5, 0.25, 0.22] },
  獅鷹星神劍: { len: 1.45, grip: -0.02, glow: 1 },
  創世神殿劍: { len: 1.45, grip: -0.075, glow: 1 },
  '詩劍・青蓮': { of: '創世神殿劍', len: 1.4, grip: -0.075, glow: 1, hue: [1.0, 0.95, 0.85] },
  星語長弓: { kind: 'bow', len: 1.45, glow: 1 },
  月影星語弓: { of: '星語長弓', kind: 'bow', len: 1.45, glow: 1, hue: [1.0, 0.8, 1.25] },
  機關重錘: { kind: 'hammer', len: 1.3, glow: 1 },
  遺跡星紋甲: { emblem: 0.4, pad: 0.36, follow: 0.35 },
  // 盔甲：肩甲共用同一個模型；em＝用哪個胸徽（不寫＝星紋徽）；hue 胸徽換色、padHue 肩甲換色
  霧嶺鍛造甲: { emblem: 0.38, pad: 0.34, follow: 0.35, hue: [0.3, 0.35, 0.8], padHue: [0.3, 0.3, 0.72] },
  星語法袍: { emblem: 0.4, pad: 0.34, follow: 0.35, hue: [-2.2, 1.0, 0.95], padHue: [-2.2, 1.4, 0.8] },
  機關鎧甲: { em: '齒輪胸徽', emblem: 0.4, pad: 0.36, follow: 0.35, padHue: [-0.25, 1.5, 0.7] },
  詩劍長衫: { emblem: 0.38, pad: 0.32, follow: 0.35, hue: [2.0, 0.75, 1.05], padHue: [2.0, 0.8, 1.05] },
  齒輪機關鎧: { em: '齒輪胸徽', emblem: 0.44, pad: 0.4, follow: 0.35, hue: [-0.28, 1.15, 0.85], padHue: [-0.4, 1.6, 0.6] },
  古樹星神鎧: { em: '羽葉胸徽', emblem: 0.56, pad: 0.38, follow: 0.35, padHue: [1.4, 1.2, 0.6] },
  嵐羽星神甲: { em: '羽葉胸徽', emblem: 0.56, pad: 0.38, follow: 0.35, hue: [1.3, 1.1, 1.25], padHue: [3.0, 1.1, 1.05] },
  星塵星神墜: { size: 0.3 },
  // 飾品：hue 第 4 個數字 1＝前三個是紅綠藍，只把紫色的寶石染成這個顏色，金框不變；v＝模型檔的後段
  珍珠潮汐墜: { of: '星塵星神墜', size: 0.27, hue: [0.86, 0.93, 1.0, 1] },
  琥珀鍛造墜: { of: '星塵星神墜', size: 0.25, hue: [1.0, 0.55, 0.08, 1] },
  青蓮詩劍墜: { of: '星塵星神墜', size: 0.28, hue: [0.15, 0.85, 0.6, 1] },
  晨星徽章: { of: '遺跡星紋甲', v: '徽_2', size: 0.2, glow: 1, hue: [0, 1.25, 1.15] },
  鎮民謝禮章: { of: '遺跡星紋甲', v: '徽_2', size: 0.2, hue: [-0.2, 0.7, 0.7] },
  賢者懷錶: { size: 0.24, glow: 1 },
  音波星神環: { size: 0.27, glow: 1 },
  // 頭：ring＝戴在頭髮外圈（down＝比頭頂低多少）；hat＝小帽子放在頭頂
  幻蛾星塵冠: { kind: 'ring', down: 0.165, glow: 1 },
  深海沉城冠: { of: '幻蛾星塵冠', kind: 'ring', down: 0.165, glow: 1, hue: [-1.7, 1.1, 1.05] },
  石語者頭環: { kind: 'ring', down: 0.19, max: 0.14, glow: 1, hue: [0, 0.45, 0.95] },
  星燈頭帶: { of: '石語者頭環', kind: 'ring', down: 0.19, max: 0.14, glow: 1, hue: [0.05, 1.1, 1.1] },
  小船長帽: { kind: 'hat', size: 0.5 },
  // 鞋：一對腳踝護環，不蓋住原本的鞋子
  麥香旅行靴: { kind: 'shoe', glow: 1 },
  石紋踏靴: { of: '麥香旅行靴', kind: 'shoe', glow: 1, hue: [0.3, 0.3, 0.95] },
  浪花靴: { of: '麥香旅行靴', kind: 'shoe', glow: 1, hue: [2.6, 1.0, 1.15] },
  夢境迴廊靴: { of: '麥香旅行靴', kind: 'shoe', glow: 1, hue: [-2.0, 1.1, 1.05] },
  // v474 首領套裝：全部用現有模型換顏色，不多下載檔案
  古樹年輪劍: { of: '創世神殿劍', len: 1.45, grip: -0.075, glow: 1, hue: [1.2, 1.1, 0.8] }, 獅王烈焰劍: { of: '獅鷹星神劍', len: 1.5, grip: -0.02, glow: 1, hue: [-0.55, 1.7, 0.95] },
  鷹王裂風劍: { of: '獅鷹星神劍', len: 1.5, grip: -0.02, glow: 1, hue: [1.9, 1.1, 1.05] }, 巨像星核劍: { of: '創世神殿劍', len: 1.45, grip: -0.075, glow: 1, hue: [0, 0.35, 0.75] },
  龍王雷霆劍: { of: '星君斷空劍', len: 1.5, glow: 1, hue: [-1.9, 1.3, 1.05] }, 鯨皇怒潮劍: { of: '創世神殿劍', len: 1.5, grip: -0.075, glow: 1, hue: [2.7, 1.3, 0.95] }, 月蝕裂夜劍: { of: '獅鷹星神劍', len: 1.5, grip: -0.02, glow: 1, hue: [3.0, 0.7, 0.55] },
  古樹年輪鎧: { em: '羽葉胸徽', emblem: 0.58, pad: 0.42, follow: 0.35, hue: [0.4, 1.2, 0.8], padHue: [1.4, 1.4, 0.75] }, 獅王烈焰鎧: { emblem: 0.44, pad: 0.42, follow: 0.35, hue: [-0.5, 1.7, 1], padHue: [-0.5, 2, 0.95] },
  鷹王裂風甲: { em: '羽葉胸徽', emblem: 0.58, pad: 0.42, follow: 0.35, hue: [0.1, 0.9, 1.3], padHue: [1.9, 1, 1.35] }, 巨像星核鎧: { em: '齒輪胸徽', emblem: 0.46, pad: 0.44, follow: 0.35, hue: [0, 0.4, 1], padHue: [0, 0.3, 0.75] },
  龍王雷鱗鎧: { emblem: 0.44, pad: 0.44, follow: 0.35, hue: [-2.2, 1.5, 0.95], padHue: [-2.2, 1.8, 0.85] }, 鯨皇怒潮鎧: { emblem: 0.44, pad: 0.42, follow: 0.35, hue: [2.8, 1.4, 1], padHue: [2.8, 1.7, 1] }, 月蝕銀夜鎧: { emblem: 0.44, pad: 0.42, follow: 0.35, hue: [2.9, 0.5, 1.2], padHue: [2.9, 0.8, 0.5] },
  古樹新芽冠: { of: '幻蛾星塵冠', kind: 'ring', down: 0.165, glow: 1, hue: [-2.5, 1.2, 0.9] }, 獅王鬃毛冠: { of: '幻蛾星塵冠', kind: 'ring', down: 0.165, glow: 1, hue: [2.55, 1.6, 1.15] }, 鷹王羽冠: { of: '幻蛾星塵冠', kind: 'ring', down: 0.165, glow: 1, hue: [-1.75, 0.6, 1.35] }, 巨像符文冠: { of: '石語者頭環', kind: 'ring', down: 0.19, max: 0.14, glow: 1, hue: [0, 0.8, 0.8] },
  龍王雷角冠: { of: '幻蛾星塵冠', kind: 'ring', down: 0.165, glow: 1, hue: [0.5, 1.4, 0.95] }, 鯨皇珍珠冠: { of: '幻蛾星塵冠', kind: 'ring', down: 0.165, glow: 1, hue: [-1.3, 0.9, 1.25] }, 月蝕新月冠: { of: '幻蛾星塵冠', kind: 'ring', down: 0.165, glow: 1, hue: [-0.4, 0.25, 1.2] },
  古樹之心墜: { of: '星塵星神墜', size: 0.3, hue: [0.35, 0.95, 0.3, 1] }, 獅王焰牙墜: { of: '星塵星神墜', size: 0.3, hue: [1, 0.3, 0.08, 1] }, 鷹王風眼墜: { of: '星塵星神墜', size: 0.3, hue: [0.4, 1, 0.85, 1] }, 巨像核心墜: { of: '賢者懷錶', size: 0.26, glow: 1 },
  龍王雷珠墜: { of: '星塵星神墜', size: 0.3, hue: [1, 0.85, 0.15, 1] }, 鯨皇潮音墜: { of: '星塵星神墜', size: 0.3, hue: [0.2, 0.6, 1, 1] }, 月蝕月影墜: { of: '星塵星神墜', size: 0.3, hue: [0.45, 0.4, 0.8, 1] },
  無限星穹劍: { of: '獅鷹星神劍', len: 1.75, grip: -0.02, glow: 1, hue: [2.4, 1.5, 1.35] }, 無限星穹鎧: { emblem: 0.5, pad: 0.5, follow: 0.35, hue: [2.5, 1.5, 1.35], padHue: [2.5, 1.7, 1.3] },
  無限星穹冠: { of: '幻蛾星塵冠', kind: 'ring', down: 0.165, glow: 1, hue: [-1.5, 1.5, 1.4] }, 無限星穹墜: { of: '星塵星神墜', size: 0.34, hue: [0.35, 0.95, 1, 1] },   // v476 無限套裝
  夜行提燈: { kind: 'lamp', glow: 1 },
};
export const gearLook = id => MODEL[id] || null;
// 武器給誰拿在手上：劍＝晨、弓＝疾風弓手、錘＝鋼盾騎士；其他勇者背在背上，攻擊仍用自己的武器
export const gearSword = () => { const C = gearLook(wornGear().weapon?.id); return !!C && !C.kind; };   // 右手拿的是自己做的武器（原本掛劍的地方就不用再掛）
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
// hue＝[色相轉幾弧度, 彩度倍率, 亮度倍率]：同一個模型換顏色，不用多下載檔案
const GLOW = new WeakMap(); function glow(mt, hue, on = 1) { let G = GLOW.get(mt); if (!G) GLOW.set(mt, G = {}); const key = (hue || '') + '|' + on; if (G[key]) return G[key]; const g = mt.clone(); g.onBeforeCompile = sh => { if (hue) sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
{ vec3 c = diffuseColor.rgb; float l = dot(c, vec3(0.299, 0.587, 0.114)), a = ${hue[0].toFixed(3)}; vec3 k = vec3(0.57735), d = c - l; d = d * cos(a) + cross(k, d) * sin(a) + k * dot(k, d) * (1.0 - cos(a)); vec3 n = ${hue[3] ? `mix(vec3(${hue.slice(0, 3).map(x => x.toFixed(3))}) * (0.45 + l * 1.3), vec3(1.0), smoothstep(0.6, 1.0, l) * 0.7)` : `clamp((l + d * ${hue[1].toFixed(3)}) * ${hue[2].toFixed(3)}, 0.0, 1.0)`}; diffuseColor.rgb = mix(c, n, ${hue[3] ? 'smoothstep(-0.04, 0.05, c.b - c.g)' : '1.0'}); }`); if (on) sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ float k = smoothstep(0.12, 0.4, min(diffuseColor.g, diffuseColor.b) - diffuseColor.r); totalEmissiveRadiance += diffuseColor.rgb * k * 1.1; }'); }; g.customProgramCacheKey = () => 'gearGlow' + key; return G[key] = g; }
const paint = (m, C) => m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; if (C.hue || C.glow) o.material = glow(o.material, C.hue, C.glow || 0); } });
const piece = (src, k, mid, C) => { const m = src.clone(true); m.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(m), c = b.getCenter(V()); m.scale.setScalar(k); m.position.set(-c.x * k, -(mid ? c.y : b.max.y) * k, -c.z * k); paint(m, { hue: C.hue, glow: 1 }); return m; };

// 盔甲＝胸徽＋一對肩甲（yi 12/25 定案）：不蓋住勇者原本的造型。胸徽正面朝 +X；肩甲做左邊那片（+X 朝外、+Z 朝前），右邊用鏡像
function wearArmor(root, [em, sp], C) { const parts = []; root.traverse(o => { if (o.isSkinnedMesh && !o.userData.gear) parts.push(o); }); const sk = parts[0]?.skeleton, F = sk && frame(sk), chest = F && bone(root, 'Spine02'); if (!chest) return null; F.names = sk.bones.map(b => b.name);
  const span = F.N.clone().sub(F.P).dot(F.up), unit = span / 0.75, v = V(), add = (g, b) => { g.userData.gear = 1; g.applyMatrix4(sk.boneInverses[sk.bones.indexOf(b)]); b.add(g); };
  let low = null; if (em) { const sh = F.L.clone().add(F.R).multiplyScalar(0.5), o = sh.addScaledVector(F.up, -sh.dot(F.up)), h0 = F.P.dot(F.up), h1 = F.N.dot(F.up) + span * 0.1, B = smooth(bodyMap(parts, F, o, h0, h1), 1), size = C.emblem * unit, y = F.N.dot(F.up) - span * (C.at ?? 0.34); const row = q => { let m = 0; for (const a of [-0.03, 0, 0.03]) m = Math.max(m, look(B, (y + size * q - h0) / (h1 - h0), a) * Math.cos(a * Math.PI * 2)); return m; }, d1 = row(0.3), d0 = row(-0.3), tilt = Math.max(-0.2, Math.min(0.6, Math.atan2(d0 - d1, size * 0.6))), d = Math.max((d0 + d1) / 2, row(0) - size * 0.05);   // 照胸口的斜度往後靠，貼著衣服
    const g = new THREE.Group(); g.name = '裝備_胸徽'; g.add(piece(em, size, 1, C)); g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(F.fwd, F.up, F.left.clone().negate())); g.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(F.left, -tilt)); g.position.copy(o).addScaledVector(F.up, y).addScaledVector(F.fwd, d + size * 0.07); low = { p: g.position.clone().addScaledVector(F.up, -size * 0.36), size }; add(g, chest); }
  if (sp) for (const s of [1, -1]) { const n = s > 0 ? 'L_' : 'R_', arm = bone(root, n + 'Upperarm'), cl = bone(root, n + 'Clavicle'), J = s > 0 ? F.L : F.R; if (!arm || !cl) continue;
    // 量肩膀有多大（原本就有肩甲的勇者要包得住）
    const ids = F.names.map(q => q.startsWith(n) && /Clavicle|Upperarm/.test(q) ? 1 : 0), up = [], fw = []; for (const m of parts) { const p = m.geometry.attributes.position, si = m.geometry.attributes.skinIndex, sw = m.geometry.attributes.skinWeight; for (let i = 0; i < p.count; i += 2) { let t = 0; for (let j = 0; j < 4; j++) if (ids[si.getComponent(i, j)]) t += sw.getComponent(i, j); if (t < 0.5) continue; v.fromBufferAttribute(p, i).sub(J); const x = v.dot(F.left) * s; if (x < -F.half * 0.35 || x > F.half * 0.6) continue; up.push(v.dot(F.up)); fw.push(v.dot(F.fwd)); } }
    const pc = (a, k) => a.sort((x, y) => x - y)[Math.floor(a.length * k)] ?? 0, top = Math.min(pc(up, 0.96), unit * 0.24), f0 = Math.max(pc(fw, 0.04), -unit * 0.26), f1 = Math.min(pc(fw, 0.96), unit * 0.26), k = Math.min(unit * C.pad * 1.35, Math.max(unit * C.pad, (f1 - f0) * 1.18));
    const g = new THREE.Group(), t = new THREE.Group(); g.name = '裝備_肩甲'; t.add(piece(sp, k, 0, C.padHue ? { hue: C.padHue } : C)); t.scale.x = s; g.add(t); g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(F.left, F.up, F.fwd)); g.position.copy(J).addScaledVector(F.up, top + k * 0.1).addScaledVector(F.fwd, (f0 + f1) / 2).addScaledVector(F.left, s * k * 0.12); add(g, cl);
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
  const m = src.clone(true); m.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(m), z = bb.getSize(V()), c = bb.getCenter(V()), k = C.len / Math.max(z.x, z.y, z.z); m.scale.setScalar(k); m.position.set(-c.x * k, -bb.min.y * k - C.len * (C.grip ?? -0.05), -c.z * k); paint(m, C);
  const w = new THREE.Group(), ws = V(); w.name = '手上的劍'; w.userData.gear = 1; w.add(m);
  hand.updateWorldMatrix(true, false); hand.getWorldScale(ws);
  const s = root.userData.gearK || 1; w.scale.set(s / ws.x, s / ws.y, s / ws.z); hand.add(w); }

// 看模型的長軸、寬軸在哪裡，中間（弓）或頭部（錘）朝哪邊
function shape(obj, frame) { const pts = [], q = V(), inv = new THREE.Matrix4(); obj.updateWorldMatrix(true, true); inv.copy((frame || obj).matrixWorld).invert(); obj.traverse(o => { if (!o.isMesh || o.userData.gear) return; const p = o.geometry.attributes.position, M = inv.clone().multiply(o.matrixWorld); for (let i = 0; i < p.count; i++) pts.push(q.fromBufferAttribute(p, i).applyMatrix4(M).toArray()); });
  const b = new THREE.Box3().setFromPoints(pts.map(a => V(...a))), z = b.getSize(V()).toArray(), c = b.getCenter(V()).toArray(), L = z.indexOf(Math.max(...z)), W = [0, 1, 2].filter(i => i !== L).sort((x, y) => z[y] - z[x])[0], T = 3 - L - W; let n = 0, w = 0, t = 0, up = 0, dn = 0;
  for (const a of pts) { const h = (a[L] - c[L]) / z[L]; if (Math.abs(h) < 0.08) { n++; w += a[W]; t += a[T]; } const d = Math.abs(a[W] - c[W]); if (h > 0.3) up = Math.max(up, d); if (h < -0.3) dn = Math.max(dn, d); }
  return { L, W, T, z, c, mid: n ? w / n : c[W], sW: n && w / n < c[W] ? -1 : 1, sL: up >= dn ? 1 : -1 }; }
const axis = (i, s = 1) => V(i === 0 ? s : 0, i === 1 ? s : 0, i === 2 ? s : 0);
const basis = (A, B) => { const M = new THREE.Matrix4().makeBasis(A, B, A.clone().cross(B)); return M; };
// 弓、錘：換掉勇者手上原本那一把，位置、方向、動作都照原本的
function wearSame(root, old, src, C) { old.updateWorldMatrix(true, true); const a = shape(old), m = src.clone(true); m.updateMatrixWorld(true); const b = shape(m), bow = C.kind === 'bow', k = a.z[a.L] / b.z[b.L] * (bow ? 1.05 : 1.02); paint(m, C);
  old.traverse(o => { if (o.isMesh && !o.userData.gear) { o.userData.gearHid = 1; o.visible = false; } });
  const A = basis(axis(a.L, bow ? 1 : a.sL), axis(a.W, bow ? a.sW : 1)), B = basis(axis(b.L, bow ? 1 : b.sL), axis(b.W, bow ? b.sW : 1)), R = A.multiply(B.transpose()), pa = V().fromArray(a.c), pb = V().fromArray(b.c);
  if (bow) { pa.setComponent(a.W, a.mid); pb.setComponent(b.W, b.mid); } else { pa.setComponent(a.L, a.c[a.L] - a.sL * a.z[a.L] / 2); pb.setComponent(b.L, b.c[b.L] - b.sL * b.z[b.L] / 2); }   // 弓對齊握把、錘對齊柄尾
  const g = new THREE.Group(); g.name = '裝備_武器'; g.userData.gear = 1; const inner = new THREE.Group(); inner.position.copy(pb).negate(); inner.add(m); g.add(inner); g.quaternion.setFromRotationMatrix(R); g.scale.setScalar(k); g.position.copy(pa); g.traverse(o => { o.userData.gear = 1; }); old.add(g); }
// 不是自己職業的武器：斜背在背上（握把在右肩後面）
function wearBack(root, src, C) { const parts = []; root.traverse(o => { if (o.isSkinnedMesh && !o.userData.gear) parts.push(o); }); const sk = parts[0]?.skeleton, F = sk && frame(sk), b = F && bone(root, 'Spine02'); if (!b) return; F.names = sk.bones.map(q => q.name);
  const span = F.N.clone().sub(F.P).dot(F.up), unit = span / 0.75, sh = F.L.clone().add(F.R).multiplyScalar(0.5), o = sh.addScaledVector(F.up, -sh.dot(F.up));
  const m = src.clone(true); m.updateMatrixWorld(true); const q = shape(m), k = C.len * unit * 0.95 / q.z[q.L], s = C.kind === 'hammer' ? -q.sL : 1, tilt = C.kind === 'bow' ? 0.5 : 0.62; paint(m, C);
  const down = F.up.clone().multiplyScalar(-Math.cos(tilt)).addScaledVector(F.left, Math.sin(tilt)), side = F.fwd.clone().cross(down).normalize(), mid = o.clone().addScaledVector(F.up, F.N.dot(F.up) - span * 0.42);
  // 武器經過的那一條，量背（含披風、箭袋）最凸到哪裡；手、腿、頭不算
  const skip = F.names.map(n => /Hand|Thumb|Index|Mid\d|Ring|Pinky|Thigh|Calf|Foot|Toe|Head|Forearm|Elbow/.test(n) ? 1 : 0), D = [], v = V(), bow = C.kind === 'bow', wide = unit * (bow ? 0.18 : 0.1), M = new THREE.Matrix4(); if (bow) { root.updateWorldMatrix(true, true); M.copy(b.matrixWorld).multiply(sk.boneInverses[sk.bones.indexOf(b)]).invert(); }   // 弓比較寬：照現在站著的樣子量披風，才會貼著
  const capes = []; root.traverse(q => { if (q.userData.cape) capes.push(q); });   // 穿了月光披風：武器背在披風外面
  for (const p0 of [...parts, ...capes]) { const p = p0.geometry.attributes.position, si = p0.geometry.attributes.skinIndex, sw = p0.geometry.attributes.skinWeight; for (let i = 0; i < p.count; i += bow ? 3 : 1) { let t = 0; for (let j = 0; j < 4; j++) if (skip[si.getComponent(i, j)]) t += sw.getComponent(i, j); if (t > 0.3 && !bow) continue; if (bow) p0.getVertexPosition(i, v).applyMatrix4(p0.matrixWorld).applyMatrix4(M).sub(mid); else v.fromBufferAttribute(p, i).sub(mid); const f = -v.dot(F.fwd); if (f < 0 || Math.abs(v.dot(side)) > wide || Math.abs(v.dot(down)) > C.len * unit * 0.38) continue; D.push(f); } }
  const d = D.sort((x, y) => x - y)[Math.floor(D.length * (bow ? 0.93 : 0.97))] || F.half * 0.5;
  const R = basis(down, side).multiply(basis(axis(q.L, s), axis(q.W, C.kind === 'bow' ? -q.sW : 1)).transpose()), g = new THREE.Group(), inner = new THREE.Group(); g.name = '裝備_背上'; inner.position.fromArray(q.c).negate(); inner.add(m); g.add(inner);
  g.quaternion.setFromRotationMatrix(R); g.scale.setScalar(k); g.position.copy(mid).addScaledVector(F.fwd, -(d + Math.min(q.z[q.T] * k * 0.5, unit * 0.14) + unit * 0.015)); g.applyMatrix4(sk.boneInverses[sk.bones.indexOf(b)]); g.traverse(x => { x.userData.gear = 1; }); b.add(g); }
const OWN = { bow: /弓/, hammer: /戰錘/ }, ANY = /弓|戰錘|星杖|短刃|戰斧/;   // 看手上原本拿什麼，就知道是哪一位
function ownWeapon(root, re) { let w = null; for (const n of ['L_Hand', 'R_Hand']) for (const c of bone(root, n)?.children || []) if (!c.userData.gear && re.test(c.name)) w ||= c; return w; }

function wearPendant(root, src, C, AM) { const parts = []; root.traverse(o => { if (o.isSkinnedMesh && !o.userData.gear) parts.push(o); }); const sk = parts[0]?.skeleton, F = sk && frame(sk), b = F && bone(root, 'Spine02'); if (!b) return; F.names = sk.bones.map(q => q.name);
  const span = F.N.clone().sub(F.P).dot(F.up), o = F.L.clone().add(F.R).multiplyScalar(0.5), oo = o.clone().addScaledVector(F.up, -o.dot(F.up)), h0 = F.P.dot(F.up), h1 = F.N.dot(F.up) + span * 0.1, R = smooth(bodyMap(parts, F, oo, h0, h1), 1), H0 = h0, H1 = h1;
  const at = (y, a, k = 1.03) => { const r = look(R, (y - H0) / (H1 - H0), a) || F.half * 0.6; return oo.clone().addScaledVector(F.up, y).addScaledVector(F.left, Math.sin(a * Math.PI * 2) * r * k).addScaledVector(F.fwd, Math.cos(a * Math.PI * 2) * r * k); };
  const inv = sk.boneInverses[sk.bones.indexOf(b)], unit = span / 0.75, size = C.size * unit, yn = F.N.dot(F.up), yc = AM?.low ? AM.low.p.dot(F.up) : yn - span * 0.3, g = new THREE.Group(); g.name = '裝備_飾品'; g.userData.gear = 1;   // unit：勇者高 2.6 時，骨盆到脖子約 0.75
  const m = src.clone(true); m.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(m), z = bb.getSize(V()), k = size / z.y, w = new THREE.Group(); m.scale.setScalar(k); m.position.set(0, -bb.max.y * k, 0); paint(m, C); w.add(m); w.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(F.fwd, F.up, F.left.clone().negate())); const p = at(yc, 0); { let d = 0; for (const y of [0, 0.33, 0.66, 1]) for (const a of [-0.07, -0.035, 0, 0.035, 0.07]) { const A = a * Math.PI * 2; d = Math.max(d, look(R, (yc - size * y - H0) / (H1 - H0), a) * Math.cos(A)); } p.addScaledVector(F.fwd, Math.max(0, d - p.clone().sub(oo).dot(F.fwd)) + size * 0.13); } /* 放在胸口最凸的地方前面，不陷進去 */ w.position.copy(p); g.add(w);
  const cm = new THREE.MeshStandardMaterial({ color: 0xe8b84a, metalness: 0.6, roughness: 0.35 }); if (!AM?.low) for (const s of [-1, 1]) { const c = new THREE.CatmullRomCurve3([p.clone(), at(yc + (yn - yc) * 0.5, s * 0.05, 1.06), at(yn, s * 0.13, 1.04)]), t = new THREE.Mesh(new THREE.TubeGeometry(c, 8, size * 0.035, 5), cm); g.add(t); }
  g.applyMatrix4(inv); g.traverse(q => { if (q.isMesh) { q.castShadow = true; q.frustumCulled = false; } }); b.add(g); }

// 量一圈：骨頭座標附近、某個高度的頭（或小腿）有多寬
function near(parts, names, re, o, F, y0, y1) { const T = names.map(n => re.test(n) ? 1 : 0), v = V(), out = []; for (const m of parts) { const p = m.geometry.attributes.position, si = m.geometry.attributes.skinIndex, sw = m.geometry.attributes.skinWeight; for (let i = 0; i < p.count; i++) { let t = 0; for (let j = 0; j < 4; j++) if (T[si.getComponent(i, j)]) t += sw.getComponent(i, j); if (t < 0.6) continue; v.fromBufferAttribute(p, i).sub(o); const y = v.dot(F.up); if (y >= y0 && y < y1) out.push([v.dot(F.left), y, v.dot(F.fwd)]); } } return out; }
const pct = (a, k) => a.length ? a.slice().sort((x, y) => x - y)[Math.min(a.length - 1, Math.floor(a.length * k))] : 0;
// 模型下半部（戴在頭上、套在腳上的那一圈）的範圍
const lower = (m, k) => { m.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(m), r = new THREE.Box3(), v = V(), y = b.min.y + (b.max.y - b.min.y) * k; m.traverse(o => { if (!o.isMesh) return; const p = o.geometry.attributes.position; for (let i = 0; i < p.count; i++) if (v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).y <= y) r.expandByPoint(v); }); return { b, r }; };
const FACE = F => new THREE.Matrix4().makeBasis(F.fwd, F.up, F.left.clone().negate());
const rig = root => { const parts = []; root.traverse(o => { if (o.isSkinnedMesh && !o.userData.gear) parts.push(o); }); const sk = parts[0]?.skeleton, F = sk && frame(sk); return F && { parts, sk, F, names: sk.bones.map(b => b.name), unit: F.N.clone().sub(F.P).dot(F.up) / 0.75 }; };
// 第 5 階頭上的光環：戴頭部裝備時收起來（找頭頂上方、中間空心的那一圈）
function hideHalo(G, o, top) { const { F, unit, parts } = G; for (const m of parts) { const g = m.geometry; if (g.userData.noHalo !== undefined) { if (g.userData.noHalo) { m.userData.geo0 ||= g; m.geometry = g.userData.noHalo; } continue; } g.userData.noHalo = null; const p = g.attributes.position, I = g.index; if (!I) continue;
    const par = new Int32Array(p.count).map((_, i) => i), find = i => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; }, at = new Map(), v = V(); for (let i = 0; i < p.count; i++) { const k = Math.round(p.getX(i) / unit * 2000) + ',' + Math.round(p.getY(i) / unit * 2000) + ',' + Math.round(p.getZ(i) / unit * 2000); if (at.has(k)) par[find(i)] = find(at.get(k)); else at.set(k, i); }
    for (let i = 0; i < I.count; i += 3) { const a = find(I.getX(i)); par[find(I.getX(i + 1))] = a; par[find(I.getX(i + 2))] = a; }
    const S = {}; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).sub(o); const q = S[find(i)] ||= { n: 0, y: 9e9, x: 0, z: 0, P: [] }, x = v.dot(F.left), z = v.dot(F.fwd); q.n++; q.y = Math.min(q.y, v.dot(F.up)); q.x += x; q.z += z; q.P.push([x, z]); }
    const bad = new Set(); for (const k in S) { const q = S[k]; if (q.n < 24 || q.y < top - unit * 0.08) continue; let a = 9e9, b = 0; for (const [x, z] of q.P) { const d = Math.hypot(x - q.x / q.n, z - q.z / q.n); a = Math.min(a, d); b = Math.max(b, d); } if (b > unit * 0.08 && a > b * 0.4) bad.add(+k); }
    if (bad.size) g.userData.noHalo = cut(m, i => bad.has(find(i))) || null; } }
function wearHead(root, src, C) { const G = rig(root), b = G && bone(root, 'Head'), o = b && G.F.at('Head'); if (!o) return; const { F, unit, parts, names } = G, m = src.clone(true), { b: bb, r } = lower(m, 0.35), g = new THREE.Group(), w = new THREE.Group(); paint(m, C); g.name = '裝備_頭'; w.add(m); g.add(w);
  // 先找頭的中心和頭頂（只看正中間，帽兜、翹起來的頭髮不算）
  const all = near(parts, names, /^Head/, o, F, 0, unit * 0.75), mid = all.filter(a => a[1] > unit * 0.12 && a[1] < unit * 0.26).map(a => a[2]), cz = (pct(mid, 0.05) + pct(mid, 0.95)) / 2, top = pct(all.filter(a => Math.abs(a[0]) < unit * 0.08 && Math.abs(a[2] - cz) < unit * 0.08).map(a => a[1]), 0.93);
  hideHalo(G, o, top);
  if (C.kind === 'hat') { const k = C.size * unit / (bb.max.z - bb.min.z); m.position.set(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2); w.scale.setScalar(k); w.rotation.set(0.1, 0, 0.12); g.position.copy(o).addScaledVector(F.up, top - C.size * unit * 0.36).addScaledVector(F.fwd, cz); }
  else { const y = Math.min(top - C.down * unit, Math.max((C.max ?? 9) * unit, top - 0.29 * unit)); const P = all.filter(a => Math.abs(a[1] - y) < unit * 0.05), hw = pct(P.map(a => Math.abs(a[0])), 0.88), f0 = pct(P.map(a => a[2]), 0.06), f1 = pct(P.map(a => a[2]), 0.94), sz = hw * 2.2 / (r.max.z - r.min.z), sx = (f1 - f0) * 1.17 / (r.max.x - r.min.x); m.position.set(-(r.min.x + r.max.x) / 2, -r.min.y, -(r.min.z + r.max.z) / 2); w.scale.set(sx, Math.min((sx + sz) / 2, unit * 0.52), sz); w.rotation.z = 0.1; g.position.copy(o).addScaledVector(F.up, y).addScaledVector(F.fwd, (f0 + f1) / 2); }
  g.quaternion.setFromRotationMatrix(FACE(F)); g.applyMatrix4(G.sk.boneInverses[G.sk.bones.indexOf(b)]); g.traverse(q => { q.userData.gear = 1; }); b.add(g); }
function wearShoes(root, src, C) { const G = rig(root); if (!G) return; const { F, unit, parts, names, sk } = G; for (const n of ['L_', 'R_']) { const b = bone(root, n + 'Calf'), K = F.at(n + 'Calf'), A = F.at(n + 'Foot'); if (!b || !K || !A) continue; const up = K.clone().sub(A), len = up.length(), c = A.clone().addScaledVector(up, 0.3); up.normalize(); const H = { up, left: F.left.clone().addScaledVector(up, -F.left.dot(up)).normalize() }; H.fwd = H.left.clone().cross(up).normalize();
    const P = near(parts, names, new RegExp('^' + n + '(Calf|Foot)'), c, H, -len * 0.08, len * 0.12), x = P.map(a => a[0]), z = P.map(a => a[2]), x0 = pct(x, 0.08), x1 = pct(x, 0.92), z0 = pct(z, 0.08), z1 = pct(z, 0.92), rr = Math.min(unit * 0.17, Math.max(unit * 0.07, Math.max(x1 - x0, z1 - z0) / 2));
    const m = src.clone(true); m.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(m), k = rr * 2.7 / (bb.max.x - bb.min.x), g = new THREE.Group(); paint(m, C); m.position.set(-(bb.min.x + bb.max.x) / 2, -(bb.min.y + bb.max.y) / 2, -(bb.min.z + bb.max.z) / 2); g.name = '裝備_鞋'; g.add(m); g.scale.set(k, k * 1.35, k); g.quaternion.setFromRotationMatrix(FACE(H)); g.position.copy(c).addScaledVector(H.left, (x0 + x1) / 2).addScaledVector(H.fwd, (z0 + z1) / 2); g.applyMatrix4(sk.boneInverses[sk.bones.indexOf(b)]); g.traverse(q => { q.userData.gear = 1; }); b.add(g); } }

// 模型裡直接做好的劍、法杖（晨 4、5 階等）：右手骨頭帶著、離手很遠的面收起來
function hideBuiltIn(root) { root.traverse(m => { if (!m.isSkinnedMesh || m.userData.gear) return; const sk = m.skeleton, F = m.userData.fr ||= frame(sk), hi = sk.bones.findIndex(b => b.name === 'R_Hand'); if (!F || hi < 0) return; const hp = F.at('R_Hand'), fa = F.at('R_Forearm'), lim = fa.distanceTo(hp) * 0.75, H = sk.bones.map(b => { let q = b; while (q) { if (q.name === 'R_Hand') return 1; q = q.parent; } return 0; }), v = V();
  const g0 = m.geometry; if (g0.userData.noSword) { if (g0.userData.noSword !== 1) { m.userData.geo0 ||= g0; m.geometry = g0.userData.noSword; } return; }
  g0.userData.noSword = cut(m, (i, p, si, sw) => { let t = 0; for (let j = 0; j < 4; j++) if (H[si.getComponent(i, j)]) t += sw.getComponent(i, j); return t > 0.6 && v.fromBufferAttribute(p, i).distanceTo(hp) > lim; }) || 1; }); }

// ── v420 月光披風：不另外掛模型。先把勇者原本的披風收起來（只換索引，脫下來就還原），再照身體後面最凸的地方量出一塊新的布，
// 骨頭權重自己算（上半跟背、下半跟腰和大腿），六位勇者、五個階段都一樣會飄。只多 1 次繪製
const CX = 19, CY = 26, CTEX = {}, WIND = { value: 0 }; const capeTex = () => CTEX.t ||= new THREE.TextureLoader().load(new URL(`../模型/裝備/${encodeURIComponent('月光披風_布_1')}.webp`, import.meta.url).href, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; });
// 原本的披風：在身體後面、離每一根骨頭都有一段距離的布；切剩的小碎片也一起收
function hideCape(G, o) { const { F, unit, parts, names } = G; if (parts.every(m => m.geometry.userData.noCape !== undefined)) { for (const m of parts) { const g = m.geometry; if (g.userData.noCape) { m.userData.geo0 ||= g; m.geometry = g.userData.noCape; } } return; }
  const A = n => { const q = F.at(n); return q && q.sub(o); }, seg = []; const add = (a, b, r) => { a = A(a); b = A(b); if (a && b) seg.push([a, b.sub(a), r * unit]); }; add('Pelvis', 'NeckTwist01', 0.235); add('NeckTwist01', 'Head', 0.3); for (const s of ['L_', 'R_']) { add(s + 'Thigh', s + 'Calf', 0.21); add(s + 'Calf', s + 'Foot', 0.27); add(s + 'Foot', s + 'ToeBase', 0.2); add(s + 'Upperarm', s + 'Forearm', 0.2); add(s + 'Forearm', s + 'Hand', 0.17); }
  const yN = F.N.dot(F.up), yF = F.at('L_Foot').dot(F.up), limb = names.map(n => /Hand|Thumb|Index|Mid\d|Ring|Pinky|^Head/.test(n) ? 1 : 0), armB = names.map(n => /Clavicle/.test(n) ? 2 : /Upperarm/.test(n) ? 1 : 0), spine = A('Pelvis').dot(F.fwd), knee = A('L_Calf').dot(F.fwd), yP = F.P.dot(F.up), yK = F.at('L_Calf').dot(F.up), u = V(), d = V();
  const away = q => { for (const [a, b, r] of seg) { d.copy(q).sub(a); const k = Math.min(1, Math.max(0, d.dot(b) / b.lengthSq())); if (d.addScaledVector(b, -k).lengthSq() < r * r) return 0; } return 1; };
  for (const m of parts) { const g = m.geometry, p = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, I = g.index; if (!I) { g.userData.noCape = null; continue; } const H = new Uint8Array(p.count); let any = 0;
    for (let i = 0; i < p.count; i++) { u.fromBufferAttribute(p, i).sub(o); const y = u.dot(F.up), z = u.dot(F.fwd), x = Math.abs(u.dot(F.left)); if (y > yN - unit * 0.12 || y < yF + unit * 0.05) continue; const ax = y > yP ? spine : spine + (knee - spine) * Math.min(1, (yP - y) / (yP - yK)); { let c = 0, k = 0; for (let j = 0; j < 4; j++) { const b = armB[si.getComponent(i, j)], q = sw.getComponent(i, j); if (b) c += q; if (b === 2) k += q; } if (c > 0.2 && ax - z > unit * 0.12 && (x < F.half * 1.1 || (k > 0.2 && x < F.half * 1.7))) { H[i] = 1; any = 1; continue; } }   // 肩膀後面的舊披風布角（會跟著手臂甩出來）
      if (ax - z < unit * 0.1 || (y > yN - unit * 0.3 && x > F.half * 1.05)) continue;
      let t = 0; for (let j = 0; j < 4; j++) if (limb[si.getComponent(i, j)]) t += sw.getComponent(i, j); if (t > 0.97 && x > F.half * 1.4) continue;   // 手上做在模型裡的劍
      if (away(u)) { H[i] = 1; any = 1; } }
    if (!any) { g.userData.noCape = null; continue; }
    const par = new Int32Array(p.count).map((_, i) => i), root = i => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; }, at = new Map(), W = new Int32Array(p.count), Q = unit / 3000; for (let i = 0; i < p.count; i++) { const k = Math.round(p.getX(i) / Q) + ',' + Math.round(p.getY(i) / Q) + ',' + Math.round(p.getZ(i) / Q); if (at.has(k)) W[i] = at.get(k); else { at.set(k, i); W[i] = i; } }
    const T = []; for (let i = 0; i < I.count; i += 3) { const a = I.getX(i), b = I.getX(i + 1), c = I.getX(i + 2); if (H[a] && H[b] && H[c]) continue; T.push(a); const r = root(W[a]); par[root(W[b])] = r; par[root(W[c])] = r; }
    const C = {}; for (let i = 0; i < I.count; i++) { const a = I.getX(i), q = C[root(W[a])] ||= { n: 0, b: 0, h: 0, f: 0 }; u.fromBufferAttribute(p, a).sub(o); q.n++; q.b += spine - u.dot(F.fwd); q.h += H[a]; if (i % 6 === 0) q.f += 6 * away(u); }
    for (let i = 0; i < p.count; i++) { const q = C[root(W[i])]; if (q && q.h && q.n < I.count * 0.07 && (q.b / q.n > unit * 0.08 || q.f / q.n > 0.4)) H[i] = 1; }
    g.userData.noCape = cut(m, i => H[i]) || null; } }
function wearCape(root) { const G = rig(root), cl = G && G.F.at('L_Calf'); if (!cl) return; const { F, unit, parts, sk, names } = G, v = V(), o = F.L.clone().add(F.R).multiplyScalar(0.5); o.addScaledVector(F.up, -o.dot(F.up));
  const skip = names.map(n => /Hand|Thumb|Index|Mid\d|Ring|Pinky|Forearm|Elbow|^Head|Facial|Eye|Foot|Toe|Calf/.test(n) ? 1 : 0), P = [], yN = F.N.dot(F.up), yP = F.P.dot(F.up), yK = cl.dot(F.up), sum = (T, si, sw, i) => { let s = 0; for (let j = 0; j < 4; j++) if (T[si.getComponent(i, j)]) s += sw.getComponent(i, j); return s; };
  const y0 = yN, y1 = yK - unit * 0.02, row = y => (y0 - y) / (y0 - y1) * (CY - 1), W = k => F.half * (0.98 + 1.05 * k);
  hideCape(G, o);
  for (const m of parts) { const p = m.geometry.attributes.position, si = m.geometry.attributes.skinIndex, sw = m.geometry.attributes.skinWeight, I = m.geometry.index, used = new Uint8Array(p.count); if (I) for (let i = 0; i < I.count; i++) used[I.getX(i)] = 1; else used.fill(1);
    for (let i = 0; i < p.count; i++) { if (!used[i] || sum(skip, si, sw, i) > 0.5) continue; v.fromBufferAttribute(p, i).sub(o); P.push([v.dot(F.left), v.dot(F.up), -v.dot(F.fwd)]); } }
  // 每一格：底下最凸到哪裡，再抹平（只會往外，不會往裡）
  const lo = unit * 0.05, raw = new Float32Array(CX * CY).fill(lo); for (const q of P) { const r = row(q[1]); if (r < -1 || r > CY || q[2] > unit * (q[1] > yN - unit * 0.4 ? 0.5 : 0.3)) continue; for (let i = Math.max(0, Math.ceil(r - 1.05)); i <= Math.min(CY - 1, r + 1.05); i++) { const c = (q[0] / W(i / (CY - 1)) + 1) / 2 * (CX - 1); for (let j = Math.max(0, Math.ceil(c - 1.05)); j <= Math.min(CX - 1, c + 1.05); j++) raw[i * CX + j] = Math.max(raw[i * CX + j], q[2]); } }
  const D = raw.slice(); for (let k = 0; k < 16; k++) { const s = D.slice(); for (let r = 0; r < CY; r++) for (let c = 0; c < CX; c++) { let t = 0, m = 0; for (const [y, x, w] of [[-1, 0, 2.4], [1, 0, 0.7], [0, -1, 1], [0, 1, 1]]) { const R = r + y, C = c + x; if (R < 0 || R >= CY || C < 0 || C >= CX) continue; t += s[R * CX + C] * w; m += w; } D[r * CX + c] = Math.max(raw[r * CX + c], t / m); } }
  const pos = [], uv = [], idx = [], SI = [], SW = [], B = n => names.indexOf(n), e = V();
  for (let r = 0; r < CY; r++) for (let c = 0; c < CX; c++) { const u = c / (CX - 1), a = u * 2 - 1, t = r / (CY - 1), x = a * W(t), y = y0 + (y1 - y0) * t - (r === CY - 1 ? unit * 0.05 * Math.abs(Math.cos(a * Math.PI * 2.5)) : 0) + (r ? 0 : unit * 0.03 * (1 - a * a));
    const d = D[r * CX + c] + unit * (0.055 + 0.18 * t * t + 0.018 * t * Math.cos(a * 11)); e.copy(o).addScaledVector(F.left, x).addScaledVector(F.up, y).addScaledVector(F.fwd, -d); pos.push(e.x, e.y, e.z); uv.push(1 - u, 1 - t);
    const k = Math.min(1, Math.max(0, (yP - y) / (yP - yK))), s = Math.min(1, Math.max(0, a * 0.8 + 0.5)), up = Math.min(1, Math.max(0, (y - yP) / (yN - yP)));   // 上：背；中：腰；下：腰＋兩條大腿
    if (y > yP) { SI.push(B('Spine02'), B('Waist') < 0 ? B('Pelvis') : B('Waist'), B('Pelvis'), 0); const p = up * up * (3 - 2 * up), q = 2 * up * (1 - up); SW.push(p * (1 - q), q, (1 - p) * (1 - q), 0); } else { const f = 0.6 * k * k * Math.min(1, Math.abs(a) * 3) , h = 1 - f; SI.push(B('Pelvis'), B('L_Thigh'), B('R_Thigh'), B(a > 0 ? 'L_Calf' : 'R_Calf')); SW.push((1 - k * 0.7) * h, k * 0.7 * s * h, k * 0.7 * (1 - s) * h, f); }   /* 小腿往後踢，下襬跟著掀起來 */ }
  for (let r = 0; r < CY - 1; r++) for (let c = 0; c < CX - 1; c++) { const n = r * CX + c; idx.push(n, n + 1, n + CX, n + 1, n + CX + 1, n + CX); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(SW, 4)); g.setIndex(idx); g.computeVertexNormals();
  v.fromBufferAttribute(g.attributes.normal, (CY >> 1) * CX + (CX >> 1)); if (v.dot(F.fwd) > 0) { idx.reverse(); g.setIndex(idx); g.computeVertexNormals(); }
  CTEX.u ||= { value: unit }; CTEX.u.value = unit; const mt = CTEX.m ||= (() => { const m = new THREE.MeshStandardMaterial({ map: capeTex(), emissiveMap: capeTex(), color: 0xa9b8e0, emissive: 0x8fb0ff, emissiveIntensity: 0.26, roughness: 0.62, metalness: 0.08, side: THREE.DoubleSide });
    m.onBeforeCompile = sh => { sh.uniforms.capeT = WIND; sh.uniforms.capeU = CTEX.u; sh.vertexShader = 'uniform float capeT, capeU;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
  { float k = 1.0 - uv.y; transformed += objectNormal * k * k * 0.045 * capeU * (1.0 + sin(capeT * 2.1 + uv.x * 7.0 - k * 5.0)); }`); }; return m; })();   // 下襬輕輕飄（只往外）
  const p0 = parts[0], c = new THREE.SkinnedMesh(g, mt); c.name = '裝備_披風'; c.userData.gear = 1; c.userData.cape = 1; c.position.copy(p0.position); c.quaternion.copy(p0.quaternion); c.scale.copy(p0.scale); c.bindMode = p0.bindMode; c.bind(sk, p0.bindMatrix); c.castShadow = c.receiveShadow = true; c.frustumCulled = false; c.onBeforeRender = () => { WIND.value = performance.now() / 1000 % 1000; }; p0.parent.add(c); }

// ── v420 夜行提燈：飄在左肩後面，慢半拍跟著走；燈光是貼圖，不加即時光源 ──
let halo = null; const haloTex = () => halo ||= (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 2, 64, 64, 64); g.addColorStop(0, 'rgba(255,240,200,.9)'); g.addColorStop(0.25, 'rgba(255,214,140,.5)'); g.addColorStop(0.6, 'rgba(240,200,160,.16)'); g.addColorStop(1, 'rgba(120,160,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); x.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 9; i++) { const a = i * 0.698 + 0.3, r = 30 + (i * 17 % 26), s = 1.6 + i % 3; x.beginPath(); for (let j = 0; j < 8; j++) { const q = j * Math.PI / 4, d = j % 2 ? s * 0.4 : s * 2; x.lineTo(64 + Math.cos(a) * r + Math.cos(q) * d, 64 + Math.sin(a) * r + Math.sin(q) * d); } x.fill(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
function wearLamp(root, src, [aside, high, behind] = [0.72, 0.2, 0.42]) { const G = rig(root); if (!G) return; const { F, unit, parts } = G, mid = F.L.clone().add(F.R).multiplyScalar(0.5), at = mid.clone().addScaledVector(F.left, unit * aside).addScaledVector(F.up, unit * high).addScaledVector(F.fwd, -unit * behind), m = src.clone(true); m.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(m), k = 0.36 / (b.max.y - b.min.y), ce = b.getCenter(V()), g = new THREE.Group(), body = new THREE.Group(); m.scale.multiplyScalar(k); m.position.copy(ce).multiplyScalar(-k); m.traverse(q => { if (!q.isMesh) return; q.castShadow = false; const t = q.material = q.material.clone(); t.metalness = 0.2; t.roughness = 0.55; t.emissive = new THREE.Color(1, 1, 1); t.emissiveMap = t.map; t.emissiveIntensity = 1; t.toneMapped = true;
    t.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n  { float w = smoothstep(0.02, 0.22, totalEmissiveRadiance.r - totalEmissiveRadiance.b); totalEmissiveRadiance = totalEmissiveRadiance * 0.3 + vec3(1.25, 0.8, 0.34) * w * (0.45 + totalEmissiveRadiance.r); }'); }; });   // 只有暖色的玻璃會亮
   body.add(m); g.add(body);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.85 })); s.scale.setScalar(1.15); s.renderOrder = 3; g.add(s); g.name = '裝備_提燈'; g.traverse(q => { q.userData.gear = 1; });
  const p0 = parts[0], w = V(), t = V(), sc = V(), q0 = new THREE.Quaternion(), old = V(), Y = V(0, 1, 0); let last = 0, on = false, yaw = 0, tilt = 0; g.matrixAutoUpdate = false;
  g.updateMatrixWorld = function () { const now = performance.now() / 1000, dt = Math.min(0.1, now - last); if (dt > 0.001) { last = now; t.copy(at).applyMatrix4(p0.matrixWorld); t.y += Math.sin(now * 1.7) * 0.07; if (!on || w.distanceTo(t) > 5) { w.copy(t); on = true; } old.copy(w); w.lerp(t, 1 - Math.exp(-7 * dt)); const sp = Math.min(1, old.distanceTo(w) / Math.max(dt, 0.001) / 10); tilt += (sp * 0.35 - tilt) * Math.min(1, dt * 5); yaw = Math.sin(now * 0.6) * 0.6; body.rotation.set(tilt * Math.cos(now * 3) * 0.5, yaw, Math.sin(now * 1.3) * 0.08 + tilt * 0.4 * Math.sin(now * 5)); s.material.opacity = 0.78 + Math.sin(now * 2.6) * 0.1; }
    sc.setFromMatrixScale(p0.matrixWorld).multiplyScalar(unit); this.matrixWorld.compose(w, q0, sc); for (const c of this.children) c.updateMatrixWorld(true); };
  p0.parent.add(g); }

export function undress(root) { const rm = []; root.traverse(o => { if (o.userData.gear) rm.push(o); else if (o.userData.gearHid) { o.visible = true; delete o.userData.gearHid; } if (o.userData.geo0) { o.geometry = o.userData.geo0; delete o.userData.geo0; } }); rm.forEach(o => { if (o.userData.cape) o.geometry.dispose(); o.traverse(q => { if (q.geometry?.type === 'TubeGeometry') q.geometry.dispose(); }); o.parent?.remove(o); }); }   // v429：項鍊的鍊子是每次現做的，一起還
// v429：地圖換勇者時，把換下來的那個模型整個還給顯示卡（每次換都是重新載入的一份，沒有別人在用）；裝備是共用的，先脫下來、不動它
export function freeHero(root) { if (!root) return; root.traverse(o => { if (o.userData.gearTok) o.userData.gearTok++; }); undress(root); const mats = new Set(), geos = new Set(), sks = new Set(), addG = g => { if (!g?.isBufferGeometry || geos.has(g)) return; geos.add(g); for (const k in g.userData) addG(g.userData[k]); };   // 藏披風、藏劍做出來的形狀掛在原本的形狀上，一層層收
  root.traverse(o => { if (o.geometry && !o.isSprite) addG(o.geometry); if (o.material) [].concat(o.material).forEach(m => m && mats.add(m)); if (o.skeleton) sks.add(o.skeleton); });
  const tex = new Set(); mats.forEach(m => { for (const k in m) if (k !== 'envMap' && m[k]?.isTexture) tex.add(m[k]); m.dispose(); }); tex.forEach(t => t.dispose()); geos.forEach(g => g.dispose()); sks.forEach(s => s.dispose()); }
// 沒穿在身上的裝備把記憶體還回去（再穿時重新載入，瀏覽器有存檔）
function sweep(keep) { for (const k in SRC) if (!keep.has(k)) { SRC[k].then(g => g?.traverse(o => { if (!o.isMesh) return; o.geometry.dispose(); const mt = o.material; for (const c of [mt, ...Object.values(GLOW.get(mt) || {})]) c.dispose(); for (const t of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap']) mt[t]?.dispose(); })); delete SRC[k]; } }
// 第 5 階的晨、騎士本來就有肩甲，只戴胸徽（12/25 yi 同意）
const ownPads = () => { try { const L = JSON.parse(localStorage.getItem('stardust3d-look') || '{}'); return /天璇星神鎧/.test(L.f || '') && (!L.id || L.id === 'sword' || L.id === 'knight'); } catch { return false; } };
// 穿上目前的裝備；done：外觀換好後呼叫（例如戰鬥舞台補輪廓光）
export async function dressGear(loader, root, { w = wornGear(), done, bareSword, noPad = ownPads(), lampAt } = {}) {
  const tok = root.userData.gearTok = (root.userData.gearTok || 0) + 1, L = ['weapon', 'body', 'acc', 'head', 'lamp'].map(s => w[s] && MODEL[w[s].id] ? w[s].id : null), keep = new Set(), G = (id, v = '1') => { id = MODEL[id]?.of || id; keep.add(id + v); return get(loader, id, v); };
  const src = await Promise.all(L.map((id, i) => !id ? null : i === 1 ? Promise.all([G(MODEL[id].em || '遺跡星紋甲', '徽_2'), noPad ? null : G('遺跡星紋甲', '肩_2')]) : G(id, MODEL[id].v))); if (tok !== root.userData.gearTok) return;
  const had = root.userData.gearHand; undress(root); const [sw, ar, ac, hd, lp] = src, C = MODEL[L[0]]; let hand = false;
  try { if (w.cape) wearCape(root); if (lp) wearLamp(root, lp, lampAt);
    if (sw) { const own = C.kind && ownWeapon(root, OWN[C.kind]); if (own) wearSame(root, own, sw, C); else if (!C.kind && !ownWeapon(root, ANY)) { hideBuiltIn(root); wearSword(root, sw, C); hand = true; } else wearBack(root, sw, C); }
    const AM = ar ? wearArmor(root, ar, MODEL[L[1]]) : null; if (ac) wearPendant(root, ac, MODEL[L[2]], AM); if (hd) (MODEL[L[3]].kind === 'shoe' ? wearShoes : wearHead)(root, hd, MODEL[L[3]]); } catch (e) { console.warn('裝備外觀', e); undress(root); hand = false; }
  root.userData.gearHand = hand; sweep(keep); if (had && !hand) bareSword?.(); done?.(root); }
