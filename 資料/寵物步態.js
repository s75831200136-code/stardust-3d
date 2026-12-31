// ════════ 🐾 寵物步態（v469）：沒有骨架（或腳幾乎不動）的寵物，用頂點著色器讓腳踏步、翅膀拍、尾巴擺 ════════
// 座標＝寵物正規化後（1 高、正面朝 +Z）；全部在顯示晶片上算，不增加面數、不增加繪製次數。影子也跟著動
// leg：[髖部高度, 前後腳分界 z, 擺動幅度, 型式 0 四足／1 蟲蟹（一排腳輪流）／2 鳥／3 整條一起擺（尾巴朝下的）, 後面界線 zmin, 左右中線 x]
// wing：[翅膀根部離中線, 根部高度, 幅度, 低於這個高度不動, 拍動快慢]；tail：[從哪個 z 往後開始擺, 上下, 左右]；crawl 貼地蠕動；wave 全身飄動（水母、墨火、鰻魚）；flat 不要上下起伏；lift 移動時飛起來多高
import * as THREE from 'three';
export const GAIT = {
  嵐羽鷹王: { leg: [0.17, 0, 0.5, 2, 0.06, 0], wing: [0.13, 0.5, 0.75, 0.22, 7], bias: -0.25, tail: [0, 0.25, 0], lift: 0.6, cx: 0.02 },
  星潮鯨皇: { wing: [0.19, 0.33, 0.45, -1, 4], tail: [-0.2, 0.75, 0], swim: 1 }, 湖光泡泡魚: { wing: [0.3, 0.45, 0.35, -1, 8], tail: [-0.1, 0, 0.8], swim: 1 },
  蜜糖蜂: { wing: [0.17, 0.66, 0.5, 0.74, 38], swim: 1 },
  雷角犀: { leg: [0.2, -0.2, 0.75, 0, -9, 0] }, 嵐石獸: { leg: [0.26, 0.12, 0.6, 0, -0.38, 0.03] }, 石紋甲蟲: { leg: [0.17, 0.04, 0.85, 0, -9, 0] }, 寄居星蟹: { leg: [0.24, 0, 0.5, 1, -0.34, 0] },
  星盤蝸牛: { crawl: 1 },
  // v470：不能騎、只會跟著走的
  霧燈貓頭鷹: { wing: [0.28, 0.6, 0.3, -1, 6], swim: 1 }, 雷絨鼠: { leg: [0.14, 0, 0.9, 2, 0, 0], tail: [-0.1, 0.4, 1.4] }, 磁石刺蝟: { leg: [0.13, 0, 1, 0, -9, 0] },
  雲絮水母: { leg: [0.42, 0, 0.4, 1, -9, 0], wave: 0.012, swim: 1 }, 泡泡海馬: { leg: [0.42, 0, 0.45, 3, -9, 0], swim: 1 }, 墨焰詩魄: { wave: 0.05, swim: 1 },
  疾風翼獸: { wing: [0.1, 0.35, 0.7, 0.22, 8], swim: 1 }, 星粉蛾: { wing: [0.16, 0.35, 0.5, 0.38, 9], leg: [0.1, 0, 0.7, 0, -9, 0], swim: 1 }, 風鈴雀: { wing: [0.17, 0.45, 0.55, 0.25, 8], tail: [-0.12, 0.7, 0.8], cx: -0.02, swim: 1 },
  風鈴蛾: { wing: [0.19, 0.4, 0.5, -1, 7], swim: 1 }, 旋風蝠: { wing: [0.25, 0.45, 0.35, -1, 10], cx: 0.03, swim: 1 }, 風箏魟: { wing: [0.16, 0.6, 0.35, 0.2, 5], leg: [0.22, 0, 0.5, 3, -9, 0], swim: 1 },
  遺跡幽燈: { leg: [0.4, 0, 0.45, 3, -9, 0], wave: 0.01, swim: 1 }, 電光鰻: { wave: 0.035, swim: 1 }, 鼓氣河豚: { tail: [-0.36, 0, 3.5], wave: 0.006, swim: 1 }, 章魚墨客: { leg: [0.22, 0, 0.9, 1, -9, 0] },
  // 有骨架，翅膀不會動
  雷霆龍王: { wing: [0.19, 0.55, 0.5, 0.5, 5], flat: 1 }, 晨曦小馬: { wing: [0.12, 0.6, 0.5, 0.58, 6], flat: 1 },
  // 有骨架，但走路動作的腳幾乎沒動
  蒲公英綿羊: { leg: [0.13, 0, 1, 0, -9, 0] }, 苔背野豬: { leg: [0.2, 0, 0.45, 0, -9, 0] }, 紫電白虎: { leg: [0.3, 0, 0.35, 0, -9, 0] }, 星砂蜥蜴: { leg: [0.14, 0, 0.7, 0, -9, 0] },
  星焰獅王: { leg: [0.32, -0.05, 0.4, 0, -9, 0.1] }, 月蝕獅王: { leg: [0.32, -0.05, 0.4, 0, -9, 0.1] },
};
const HEAD = `uniform mat4 gA, gB; uniform vec4 gL, gM, gW, gT, gP, gV;
vec3 petGait(vec3 p){
  float d = max(gL.x - p.y, 0.0) * smoothstep(gM.x, gM.x + 0.05, p.z), sx = clamp((p.x - gM.y) / 0.04, -1.0, 1.0), sz = clamp((p.z - gL.y) / 0.05, -1.0, 1.0);
  float ph = gL.w == 1.0 ? gP.x + p.z * 14.0 : gP.x, k = gL.w == 0.0 ? sx * sz : gL.w == 3.0 ? 1.0 : sx, an = gL.z * sin(ph) * k * gP.z * (1.0 - gM.z) - gM.z * 1.1;
  float w = p.x - gM.w, s = sign(w), o = max(abs(w) - gW.x, 0.0), wa = gW.z * (sin(gP.y - o * 1.5) + gP.w) * smoothstep(0.0, 0.1, o) * smoothstep(gW.w, gW.w + 0.14, p.y);
  vec3 q = p; q.z += sin(an) * d; q.y += (1.0 - cos(an)) * d + max(0.0, cos(ph) * k) * d * 0.45 * gP.z * (1.0 - gM.z);
  float yy = p.y - gW.y; q.x += s * (o * cos(wa) - yy * sin(wa) - o) * step(0.0001, abs(wa)); q.y += (o * sin(wa) + yy * cos(wa) - yy) * step(0.0001, abs(wa));
  float t = max(gT.x - p.z, 0.0); q.y += gT.y * t * t * sin(gP.y - 0.9 - t * 2.0) * step(0.0001, abs(gT.y)); q.x += gT.z * t * t * sin(gP.y - t * 3.0);
  float c = gT.w * (1.0 - smoothstep(0.05, 0.3, p.y)); q.z += c * 0.04 * sin(p.z * 13.0 + gP.x); q.y += c * 0.03 * (1.0 + sin(p.z * 13.0 + gP.x + 1.57));
  q += gV.x * vec3(sin(p.y * 9.0 + gV.y), sin(p.z * 8.0 + gV.y * 0.8) * 0.6, sin(p.x * 8.0 - gV.y * 0.9) * 0.6);
  return q; }
`;
function patch(mat, u) {
  const old = mat.onBeforeCompile; mat.onBeforeCompile = function (s, r) { old?.call(this, s, r); Object.assign(s.uniforms, u); s.vertexShader = HEAD + s.vertexShader.replace('#include <skinning_vertex>', '#include <skinning_vertex>\n  transformed = (gB * vec4(petGait((gA * vec4(transformed, 1.0)).xyz), 1.0)).xyz;'); };
  const key = mat.customProgramCacheKey?.() || ''; mat.customProgramCacheKey = () => key + '|petgait'; mat.needsUpdate = true;
}
// model：正規化後的外層（1 高、面向 +Z）。回傳 null＝這隻不用
export function gait(name, model) {
  const G = GAIT[name]; if (!G) return null; const V4 = a => ({ value: new THREE.Vector4(...a) }), L = G.leg || [-9, 0, 0, 0, 0, 0], w = G.wing || [9, 0, 0, 0, 0], t = G.tail || [-9, 0, 0];
  const sh = { gL: V4([L[0], L[1], L[2], L[3]]), gM: V4([L[4], L[5], 0, G.cx || 0]), gW: V4([w[0], w[1], w[2], w[3]]), gT: V4([t[0], t[1], t[2], G.crawl ? 1 : 0]), gP: V4([0, 0, 0, G.bias ?? 0.15]), gV: V4([G.wave || 0, 0, 0, 0]) }, dep = [];
  model.updateWorldMatrix(true, true); const inv = model.matrixWorld.clone().invert();
  model.traverse(o => { if (!o.isMesh) return; const A = inv.clone().multiply(o.matrixWorld), u = { ...sh, gA: { value: A }, gB: { value: A.clone().invert() } }; for (const m of [].concat(o.material)) if (!m.userData.gait) { m.userData.gait = 1; patch(m, u); }   // 不要複製材質：月蝕獅王的毛色寫在材質裡，複製會不見
    const D = o.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); patch(D, u); dep.push(D); });
  const S = { G, k: 0, up: 0, y: 0, u: sh, free: () => dep.forEach(d => d.dispose()),
    // 每格：sp＝移動速度 → y＝身體高度（飛起來、踏步的起伏）
    step(dt, sp) { const go = sp > 0 ? 1 : 0; S.k += (go - S.k) * Math.min(1, dt * 8); S.up += (go - S.up) * Math.min(1, dt * 4); const P = sh.gP.value;
      P.x = (P.x + dt * (5 + Math.min(sp, 20) * 0.6)) % 6283.185; P.y = (P.y + dt * (w[4] || 5) * (0.45 + 0.75 * S.k)) % 6283.185; P.z = S.k; sh.gM.value.z = G.lift ? S.up : 0;
      sh.gW.value.z = w[2] * (0.3 + 0.7 * S.k); sh.gT.value.w = G.crawl ? 0.25 + 0.75 * S.k : 0; sh.gV.value.y = (sh.gV.value.y + dt * (2.4 + 3 * S.k)) % 6283.185; if (G.flat) return;
      S.y = G.lift ? S.up * (G.lift - Math.sin(P.y) * 0.1) : G.swim ? Math.sin(P.y * (w[4] > 20 ? 0.12 : 0.5)) * 0.06 * S.k : G.crawl ? 0 : Math.abs(Math.sin(P.x)) * 0.06 * S.k; } };
  return S;
}
