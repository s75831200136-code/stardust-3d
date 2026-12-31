// ════════ 黑夜森林（v418）：同一張迷霧森林的夜晚版 ════════
// 進法：打贏星焰獅王（英雄）→ 空心老樹旁的月光石門亮起來 → 走進去（網址 ?night=1）；夜裡石門一樣發光，隨時走回白天
// - 地形、路、碰撞完全共用；這裡只換 天空、光線、發光植物、魔物，不多開即時光源
// - 夜裡不寫白天的森林存檔（寶箱、任務、擊敗數都不動），等級、金幣、材料照常記
// - 強度固定用野外英雄（三段難度.js 的 wildOf 看 __NIGHT），星門面板選的難度不疊加
import * as THREE from '../模型/three/build/three.module.js';
import { wins } from './三段難度.js';

export const open = () => wins('星焰獅王')[2] > 0;
export const NIGHT = /[?&]night/.test(location.search) && open();
globalThis.__NIGHT = NIGHT;

// ── 夜晚魔物：沿用原本的模型和動作，換顏色、加自發光（不多下載檔案）──
export const SRC = { 夜影狼: '裂影狼', 夜光菇武士: '菇菇武士', 星夜算獸: '裂晶算獸', 月燈貓頭鷹: '霧燈貓頭鷹' };
// dark、mid、light：暗部、中間、亮部的顏色；keep：保留多少原本的顏色；glow：亮部自發光；pop：原本最鮮豔的地方（眼睛、晶石、燈）發什麼光
const SKIN = {
  夜影狼: { dark: 0x241450, mid: 0x6c42c4, light: 0xd8c4ff, keep: 0.12, glow: 0.36, pop: 0xff8af4, popK: 2.6, rim: 0xb890ff, rimK: 1.25 },
  夜光菇武士: { dark: 0x062a34, mid: 0x12a08e, light: 0xc8fff0, keep: 0.12, glow: 0.35, pop: 0x40ffd8, popK: 0.55, rim: 0x5affe0 },
  星夜算獸: { dark: 0x060c30, mid: 0x2448b8, light: 0xbcd8ff, keep: 0.1, glow: 0.3, pop: 0x7cc4ff, popK: 0.6, rim: 0x7cb0ff, stars: 1 },
  曇花精靈: { dark: 0x3a3060, mid: 0xb0a0d8, light: 0xffffff, keep: 0.9, glow: 0.34, pop: 0xffe08a, popK: 0.25, rim: 0xe8d8ff, rimK: 0.8 },
  月蝕獅王: { dark: 0x0a1238, mid: 0x3a5ab8, light: 0xe4eeff, keep: 0.06, glow: 0.3, pop: 0x6ab8ff, popK: 0.75, rim: 0xa8ccff, rimK: 0.9 },
  月蝕獅皇: { dark: 0x060a24, mid: 0x26397c, light: 0xeaf0ff, keep: 0.04, glow: 0.1, pop: 0x5aa8ff, popK: 0, rim: 0xb0ccff, rimK: 0.75, fire: [0x1238c8, 0x9adcff] },
  // v475 另外 5 隻夜晚首領（夜晚首領.js）
  夜晚_古樹守衛: { dark: 0x08202a, mid: 0x2a8a8c, light: 0xe0fff4, keep: 0.1, glow: 0.3, pop: 0x7affe0, popK: 0.8, rim: 0x9affe8, rimK: 0.9 },
  夜晚_嵐羽鷹王: { dark: 0x180a3a, mid: 0x6a44c4, light: 0xf0e4ff, keep: 0.08, glow: 0.3, pop: 0xd0a0ff, popK: 0.7, rim: 0xc8a8ff, rimK: 0.9 },
  夜晚_星核巨像: { dark: 0x0a0a1e, mid: 0x343a72, light: 0xb8c0f0, keep: 0.08, glow: 0.28, pop: 0xff7ad8, popK: 1.2, rim: 0xa0a8ff, rimK: 0.9, stars: 1 },
  夜晚_雷霆龍王: { dark: 0x24060e, mid: 0x9a2440, light: 0xffd8c0, keep: 0.08, glow: 0.3, pop: 0xffb060, popK: 0.8, rim: 0xff9a80, rimK: 0.9 },
  夜晚_星潮鯨皇: { dark: 0x14123a, mid: 0x6a62c0, light: 0xfff4d8, keep: 0.08, glow: 0.3, pop: 0xffe8a0, popK: 0.7, rim: 0xe0d8ff, rimK: 0.9, stars: 1 },
  月燈貓頭鷹: { dark: 0x2a3350, mid: 0x9aabd0, light: 0xffffff, keep: 0.08, glow: 0.22, pop: 0xfff0a0, popK: 1.3, rim: 0xdce8ff },
};
const f = n => Number(n).toFixed(3), v3 = h => { const c = new THREE.Color(h); return `vec3(${f(c.r)},${f(c.g)},${f(c.b)})`; };
export function skin(mat, name) {
  const K = SKIN[name]; if (!K || mat.userData.nskin) return; mat.userData.nskin = name; const prev = mat.onBeforeCompile, k0 = mat.customProgramCacheKey?.bind(mat);
  mat.onBeforeCompile = (sh, r) => { prev?.call(mat, sh, r);
    sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
  float nL = sqrt(dot(diffuseColor.rgb, vec3(0.3, 0.56, 0.14))), nS = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)) - min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b));
  float nP = smoothstep(0.34, 0.62, nS) * smoothstep(0.4, 0.62, nL);
  vec3 nC = nL < 0.45 ? mix(${v3(K.dark)}, ${v3(K.mid)}, smoothstep(0.05, 0.45, nL)) : mix(${v3(K.mid)}, ${v3(K.light)}, smoothstep(0.45, 0.95, nL));
  ${K.fire ? `float nR = diffuseColor.g / max(diffuseColor.r, 0.001); nP = smoothstep(0.47, 0.32, nR) * smoothstep(0.18, 0.4, nS); nC = mix(nC, mix(${v3(K.fire[0])}, ${v3(K.fire[1])}, smoothstep(0.35, 0.8, nL)), nP);` : ''}
  diffuseColor.rgb = mix(nC, diffuseColor.rgb, ${f(K.keep)});`)
      .replace('#include <opaque_fragment>', `{ float nF = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 2.5);
  outgoingLight += diffuseColor.rgb * ${f(K.glow)} + ${v3(K.pop)} * nP * ${f(K.popK)} + ${v3(K.rim)} * nF * ${f(K.rimK || 0.55)}${K.fire ? ' + diffuseColor.rgb * nP * 0.7' : ''};
  ${K.stars ? 'vec2 nq = floor(vMapUv * 90.0); float nh = fract(sin(dot(nq, vec2(127.1, 311.7))) * 43758.5); vec2 nw = fract(vMapUv * 90.0) - 0.5; outgoingLight += vec3(0.9, 0.96, 1.0) * step(0.975, nh) * smoothstep(0.32, 0.05, length(nw)) * 1.4;' : ''} }
#include <opaque_fragment>`); };
  mat.customProgramCacheKey = () => (k0 ? k0() : '') + '|night_' + name; mat.needsUpdate = true;
}
export function skinAll(root, name) { root.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); skin(o.material, name); } }); }

// [種類, x, z, 地圖等級]：沿著路分布，跟白天差不多多
export const SPAWNS = [
  ['夜影狼', 66, -50, 3], ['夜影狼', 62, -72, 3], ['夜影狼', 44, -46, 4], ['夜影狼', 22, -30, 5], ['夜影狼', 10, -20, 5], ['夜影狼', -14, 40, 8],
  ['夜光菇武士', 80, -70, 3], ['夜光菇武士', 84, 0, 4], ['夜光菇武士', 6, -78, 5], ['夜光菇武士', 50, 30, 6], ['夜光菇武士', 36, 24, 6], ['夜光菇武士', -90, -6, 6],
  ['星夜算獸', -44, -36, 6], ['星夜算獸', -58, -24, 6], ['星夜算獸', -34, -42, 6], ['星夜算獸', 60, -12, 5], ['星夜算獸', -72, -96, 9],
  ['曇花精靈', -10, -60, 8],
  ['月燈貓頭鷹', -60, 12, 7], ['月燈貓頭鷹', -72, 36, 7], ['月燈貓頭鷹', 18, 54, 7], ['月燈貓頭鷹', -30, 52, 9], ['月燈貓頭鷹', 56, 18, 6],
];

// ── 夜空：深藍漸層、月亮、星星（同一顆天空球換著色，不多畫）──
const MOON = new THREE.Vector3(-1, 0.135, -0.2).normalize(), FOG = 0x1c2c55;
const SKY_FS = `varying vec3 vP;
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){ vec3 d = normalize(vP); float h = d.y; vec3 top = vec3(0.020, 0.045, 0.150), mid = vec3(0.060, 0.115, 0.290), hor = ${v3(FOG)};
  vec3 c = h > 0.10 ? mix(mid, top, smoothstep(0.10, 0.75, h)) : mix(hor, mid, smoothstep(-0.02, 0.10, h));
  vec2 g = vec2(atan(d.z, d.x) * 46.0, asin(clamp(h, -1.0, 1.0)) * 52.0), i = floor(g), q = fract(g) - 0.5; float r = h2(i); vec2 o = (vec2(h2(i + 3.1), h2(i + 7.7)) - 0.5) * 0.6;
  c += mix(vec3(0.75, 0.85, 1.0), vec3(1.0, 0.92, 0.75), h2(i + 1.7)) * step(0.86, r) * smoothstep(0.10 + 0.10 * h2(i + 9.0), 0.0, length(q - o)) * smoothstep(0.03, 0.12, h) * 0.95;
  float m = dot(d, vec3(${f(MOON.x)}, ${f(MOON.y)}, ${f(MOON.z)})), disc = smoothstep(0.99895, 0.99908, m);
  float cr = h2(floor(d.xy * 130.0)) * 0.05 + 0.10 * smoothstep(0.9990, 0.9999, dot(d, normalize(vec3(${f(MOON.x + 0.03)}, ${f(MOON.y + 0.018)}, ${f(MOON.z)}))));
  c += vec3(0.42, 0.55, 0.95) * (pow(max(m, 0.0), 220.0) * 0.55 + pow(max(m, 0.0), 24.0) * 0.16); c = mix(c, vec3(1.0, 0.97, 0.86) - cr, disc);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;
export function sky({ scene, renderer, sun, fill, terrMat }) {
  terrMat.color.multiply(new THREE.Color(0.66, 0.8, 1.2));   // 草地偏藍一點，像月光照著
  const s = window.__sky; s.material.vertexShader = 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }'; s.material.fragmentShader = SKY_FS; s.material.needsUpdate = true;
  const E = new THREE.Scene(); E.add(s.clone()); const pm = new THREE.PMREMGenerator(renderer); scene.environment?.dispose(); scene.environment = pm.fromScene(E, 0.04).texture; pm.dispose();
  scene.fog.color.set(FOG); scene.environmentIntensity = 1.2;
  // 標準畫質用這一組；高畫質由 畫面設定.js 的「黑夜森林」接手
  sun.color.set(0xa8c4ff); sun.intensity = 1.55; fill.color.set(0x6a88e0); fill.intensity = 0.45;
  scene.children.forEach(o => { if (o.isHemisphereLight) { o.color.set(0x86a4ec); o.groundColor.set(0x2a3560); o.intensity = 1.15; } });
}

// ── 發光植物：蘑菇、花叢、路邊石、水晶自己發光，腳下鋪一圈光（全部合成 1 次繪製）──
export function prop(kind, mat) {
  if (!NIGHT || mat.userData.nglow) return; const G = { 花叢: [0xa8c0ff, 0.85], 岩石: [0x4a78c8, 0.32], 灌木: [0x2a5a90, 0.3], 大樹: [0x243c78, 0.22] }[kind]; if (!G) return;
  mat.userData.nglow = 1; if (!mat.emissive) return; mat.emissive.set(G[0]); mat.emissiveMap = mat.map; mat.emissiveIntensity = G[1]; if (kind === '大樹' || kind === '灌木') mat.color.multiply(new THREE.Color(0.62, 0.8, 1.15)); mat.needsUpdate = true;
}
function halos(ctx) { const { scene, H, SHROOMS, CRYS_ALL, PROPS, glowTex } = ctx, L = [], m4 = new THREE.Matrix4();
  for (let i = 0; i < SHROOMS.count; i += 3) { SHROOMS.getMatrixAt(i, m4); L.push([m4.elements[12], m4.elements[14], 3.4, i % 9 ? 0x38c8d8 : 0x8a6aff]); }
  CRYS_ALL.forEach(g => L.push([g.position.x, g.position.z, 5.5, 0x7a4ae8])); PROPS.花叢.forEach((p, i) => { if (i % 2 === 0) L.push([p.x, p.z, 3.4, 0x6a88e8]); });
  const geo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), im = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ map: glowTex('rgba(255,255,255,.85)', 'rgba(255,255,255,.32)'), transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), L.length);
  const up = new THREE.Vector3(0, 1, 0), n = new THREE.Vector3(), q = new THREE.Quaternion(), c = new THREE.Color();
  L.forEach(([x, z, s, col], i) => { n.set(H(x - 1, z) - H(x + 1, z), 2, H(x, z - 1) - H(x, z + 1)).normalize(); q.setFromUnitVectors(up, n); im.setMatrixAt(i, m4.compose(new THREE.Vector3(x, H(x, z) + 0.12, z), q, new THREE.Vector3(s, 1, s))); im.setColorAt(i, c.set(col)); });
  im.frustumCulled = false; im.renderOrder = 2; im.name = '夜・地面光暈'; scene.add(im); return im; }

// ── 夜裡收起來的東西：村民、白天的寶箱、任務道具、首領、蝴蝶（連同碰撞一起拿掉，不會撞到看不見的東西）──
export function dress(ctx) {
  const { scene, NPCS, CHESTS, CIRCS, EXTRA, FRAG, NUM_CRYS, INK_CH, MUSH, LAMPS, lampOn, FOGS, BEAMS, BUTTERFLIES } = ctx;
  const gone = (x, z, r) => { const i = CIRCS.findIndex(c => c.x === x && c.z === z && Math.abs(c.r - r) < 0.01); if (i >= 0) CIRCS.splice(i, 1); };
  for (const n of NPCS) { scene.remove(n.g, n.lb, n.mark); gone(n.x, n.z, 0.9); } NPCS.length = 0;
  { const mm = document.getElementById('mini'); if (mm) mm.style.filter = 'brightness(.72) saturate(.85) hue-rotate(25deg)'; }   // 小地圖也暗一點
  for (const C of CHESTS) { scene.remove(C.g, C.glow); gone(C.x, C.z, 1); C.open = true; } CHESTS.length = 0;
  FRAG.visible = false; scene.remove(FRAG.userData.light); NUM_CRYS.forEach(c => c.lb.visible = false); INK_CH.forEach(c => { c.got = true; c.sp.visible = false; }); MUSH.forEach(m => { m.lb.visible = false; });
  BUTTERFLIES.forEach(b => scene.remove(b.m)); BUTTERFLIES.length = 0; LAMPS.forEach(lampOn);
  const keep = EXTRA.filter(o => /^(💧|✨ 存檔石)/.test(o.txt)); EXTRA.length = 0; EXTRA.push(...keep);
  FOGS.forEach(q => { q.sp.material.color.set(0x5470b8); q.op *= 0.6; }); BEAMS.forEach(b => b.material.color.set(0x88acff));
  for (const e of document.querySelectorAll('h1,h2,b,div')) if (e.childElementCount === 0 && e.textContent.trim() === '迷霧森林') e.textContent = '黑夜森林';
  halos(ctx);
  // 地標模型是慢慢載入的：載好以後把自發光調亮（每種材質只調一次）
  const seen = new WeakSet(); let k = 0; const tune = () => { scene.traverse(o => { if (!o.isMesh) return; for (const m of [].concat(o.material)) { if (seen.has(m)) continue; seen.add(m); if (m.emissiveMap && !m.userData.nglow && !m.userData.nskin && m.emissive.getHex()) m.emissiveIntensity *= 1.7; } }); if (++k < 12) setTimeout(tune, 1500); }; tune();
}

// 夜裡走到各個地方時的地名
export function area(x, z, { GLADE, HOLLOW, CRYS, INK, ALTAR, REST, high, lion, n6 = 0 }) { const n = (o, r) => Math.hypot(x - o.x, z - o.z) < r;
  if (n(GLADE, GLADE.r + 2)) return ['月光草地', '花叢在月光下發亮'];
  if (n(HOLLOW, 12)) return ['月光石門', '走進石門就能回到白天'];
  if (n(CRYS, CRYS.r + 4)) return ['星光石林', '水晶裡好像有星星'];
  if (n(INK, INK.r + 4)) return ['夜之詩碑林', '石碑安安靜靜的'];
  if (lion && n(ALTAR, 16)) return ['月光獅王巢穴', '首領・月蝕獅王'];
  if (n(ALTAR, 16)) return ['安靜的獅王巢穴', n6 < 2 ? `獅王去散步了，找到 2 個祕密牠就會回來（現在 ${n6}／2，跟著金色光柱走）` : '獅王快回來了……'];
  if (n(REST, 9)) return ['月光泉水', '月亮掉進水裡了'];
  if (high) return ['月光懸崖', '抬頭看看，滿天都是星星']; return ['', '']; }

// ── 先把黑夜專用的檔案存起來（v421）：斷線時第一次進黑夜，祕密和寶箱也不會少 ──
// 只在白天、石門已經亮了才做；畫面穩定後，趁閒置一次抓一個，只下載不執行、不解碼。存過的跳過，沒網路就等一下再試
const FX = '模型/形態技能/', MO = '模型/魔物技能/';
export const KEEP = ['資料/黑夜祕密.js', '資料/地標工具.js', '模型/星落鎮/遊戲用/寶箱.glb', '模型/迷霧森林/地標/大詩碑.glb', '模型/怪物3D/霧燈貓頭鷹.glb', '模型/怪物3D/曇花精靈_動作.glb',
  ...['夜影狼_月牙斬', '夜光菇武士_螢光孢子', '星夜算獸_星座盤', '月燈貓頭鷹_滿月', '曇花精靈_曇花', '共用_三爪', '共用_孢子', '共用_羽環', '共用_蒲公英', '星角鹿_星月環', '石紋甲蟲_星甲爆'].map(n => MO + n + '.webp'),
  ...['assassin_t3_ult_effect_晨星影襲', 'mage_t3_effect_晨星法陣', 'archer_t3_effect_晨星貫穿箭', 'mage_t3_ult_effect_晨星審判光', 'sword_t2_ult_effect_霧嶺旋風斬'].map(n => FX + n + '.webp')];
let keeping = false;
export async function keep(first = 15000) {
  if (NIGHT || keeping || !open() || !('caches' in globalThis)) return; keeping = true;
  const wait = ms => new Promise(k => setTimeout(k, ms)), idle = () => new Promise(k => globalThis.requestIdleCallback ? requestIdleCallback(() => k(), { timeout: 4000 }) : setTimeout(k, 600));
  await wait(first); let miss = 0;
  for (const f of KEEP) { const u = new URL('../' + f, import.meta.url).href;
    while (miss < 20) { await idle(); if (document.hidden || !navigator.serviceWorker?.controller) { miss++; await wait(5000); continue; }
      try { if (await caches.match(u)) break; const r = await fetch(u, { priority: 'low' }); if (r.ok) { await r.blob(); break; } if (r.status === 404) break; } catch { } miss++; await wait(15000); }
    await wait(300); }
  keeping = false;
}
// 夜裡真的少了檔案：說清楚，不要默默少東西
let told = false;
export function lack(toast) { if (told) return; told = true; let back = false; for (const ms of [4000, 9000]) setTimeout(() => back || toast('📶 連上網路後，祕密和寶箱才會出現。'), ms);
  addEventListener('online', () => { back = true; setTimeout(() => toast('📶 連上網路了！再走一次月光石門，祕密和寶箱就會出現。'), 1500); }, { once: true }); }

// ── 月光石門：白天暗的，打贏獅王（英雄）後亮起來；夜裡走進去回白天 ──
export const GATE = { x: 0, z: 0, yaw: 0 };
export function gate(ctx) {
  const { scene, H, x, z, yaw, EXTRA, solidCirc, say, toast, flash, glowTex, label, load } = ctx, y = H(x, z), g = new THREE.Group(); Object.assign(GATE, { x, z, yaw }); g.position.set(x, y, z); g.rotation.y = yaw; scene.add(g);
  const R = 1.75, cy = 2.55, U = { t: { value: 0 }, k: { value: 0 } };
  const disc = new THREE.Mesh(new THREE.CircleGeometry(R, 40), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: U, vertexShader: 'varying vec2 v; void main(){ v = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec2 v; uniform float t, k; void main(){ float r = length(v), a = atan(v.y, v.x); float s = 0.5 + 0.5 * sin(a * 3.0 + r * 9.0 - t * 1.6), w = 0.5 + 0.5 * sin(a * 5.0 - r * 14.0 + t * 1.1);
      vec3 c = mix(vec3(0.16, 0.30, 0.85), vec3(0.72, 0.86, 1.0), s * 0.55 + w * 0.25); c += vec3(1.0, 0.95, 0.75) * exp(-r * 4.5) * 0.8; float e = smoothstep(1.0, 0.86, r); gl_FragColor = vec4(mix(vec3(0.05, 0.07, 0.14), c, k), e * mix(0.55, 0.88, k)); }` }));
  disc.position.y = cy; g.add(disc);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(8, 8).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: glowTex('rgba(200,220,255,.9)', 'rgba(120,160,255,.35)'), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); halo.position.y = 0.14; g.add(halo);
  solidCirc(x, z, 2.2);   // 石階是實心的，站在前面按按鈕就能進去
  load('../模型/迷霧森林/地標/' + encodeURIComponent('月光石門') + '.glb').then(m => { if (m) { m.traverse(o => { if (o.isMesh && o.material.emissive) { o.material.emissive.set(0x8ab0ff); o.material.emissiveMap = o.material.map; g.userData.m = o.material; } }); g.add(ctx.fit(m)); } });
  const lb = label('🌙 月光石門', x, y + 5.9, z, '#cfe0ff', 0.75);
  let lit = open(), going = false; const go = () => { if (going) return; going = true; import('./過場.js').then(m => NIGHT ? m.go('../迷霧森林/?from=moon', 'forest') : m.go('../迷霧森林/?night=1', 'night')); setTimeout(() => going = false, 4000); };
  EXTRA.push({ x, z, r: 4.4, get txt() { return NIGHT ? '☀️ 回白天的森林' : lit ? '🌙 走進黑夜森林' : '🌙 看看石門'; }, ok: () => true, act: () => { if (NIGHT || lit) return go();
    say('🌙 月光石門', ['石門靜靜的，上面刻著一輪彎彎的月亮。', '先打贏<b>星焰獅王（英雄）</b>，月光才會亮起來。', '（到獅王巢穴挑戰獅王時，選「⚔️ 英雄」難度。還沒打贏普通的獅王，要先打贏普通的。）']); } });
  if (lit) keep();
  const flip = () => { U.k.value = lit ? 1 : 0; halo.material.opacity = lit ? 0.8 : 0; halo.visible = lit; if (g.userData.m) g.userData.m.emissiveIntensity = lit ? (NIGHT ? 0.75 : 0.35) : 0; };
  let acc = 0; return (t, dt) => { U.t.value = t; acc -= dt; if (acc > 0) return; acc = 0.5; if (!lit && open()) { lit = true; keep(5000); setTimeout(() => flash('🌙 月光石門亮起來了！就在空心老樹旁邊', '#cfe0ff'), 4500); } flip(); };
}
