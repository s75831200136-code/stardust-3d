// 戰鬥場景的 Tripo 物件（2026-12-24 v295，佇列 G；yi：「戰鬥場景也用 Tripo 做」）
// 三張地圖的 戰鬥舞台3D.js 共用：
//   normal({ map, scene, ground, NORMAL })：一般戰場。拿掉圓台外圈的程式石頭／樹，換成這張地圖的 Tripo 物件（前景、中景、後景）
//   boss({ map, G })：首領戰場。加上首領專屬的 Tripo 物件（祭壇／樹根、火焰巢穴岩石、山頂岩柱）
// 擺放原則（鏡頭在 z≈+13～+20 往 -z 看，勇者 x=-3.1、魔物 x=+3.1）：
//   中間 |x|<6 的戰鬥區一律不放；後景 z≤-8 而且避開勇者和魔物正後方；中景擺在左右兩側 |x|≥8.5
//   戰鬥鏡頭很低、畫面下半被答題面板蓋住，所以不放前景（放了也看不到，白花效能）
// 模型都是野外地圖已經有的 Tripo 模型；不夠的（藤蔓、巨樹根、熔岩岩塊、寶箱）放在 模型/戰鬥場景/
import * as THREE from 'three';
import { mergeGeometries } from '../模型/three/examples/jsm/utils/BufferGeometryUtils.js';
import { load, fit } from './地標工具.js';

const M = '../模型';
const FILES = {
  石環石柱: `${M}/晨星草原/地標/石環石柱.glb`, 祭壇石柱: `${M}/晨星草原/地標/祭壇石柱.glb`, 倒下石柱: `${M}/晨星草原/地標/倒下石柱.glb`,
  大樹: `${M}/晨星草原/野外/大樹.glb`, 花叢: `${M}/晨星草原/野外/花叢.glb`,
  風車塔: `${M}/風鳴山谷/風車塔.glb`, 風鈴架: `${M}/風鳴山谷/風鈴架.glb`, 羽紋石柱: `${M}/風鳴山谷/羽紋石柱.glb`, 風蝕石: `${M}/風鳴山谷/風蝕石.glb`, 麥叢: `${M}/風鳴山谷/麥叢.glb`,
  岩壁_石柱: `${M}/野外共用/岩壁_石柱.glb`, 遠山_尖峰: `${M}/野外共用/遠山_尖峰.glb`,
  空心老樹: `${M}/迷霧森林/地標/空心老樹.glb`, 發光香菇: `${M}/迷霧森林/地標/發光香菇.glb`, 霧燈: `${M}/迷霧森林/地標/霧燈.glb`, 焦黑岩刺: `${M}/迷霧森林/地標/焦黑岩刺.glb`,
  星賢石像: `${M}/星落遺跡/星賢石像.glb`, 星門石環: `${M}/星落遺跡/星門石環.glb`, 斷柱: `${M}/星落遺跡/斷柱.glb`, 拱門: `${M}/星落遺跡/拱門.glb`, 觀星塔: `${M}/星落遺跡/觀星塔.glb`, 星晶碎塊: `${M}/星落遺跡/星晶碎塊.glb`, 石燈: `${M}/星落遺跡/石燈.glb`, 石牆: `${M}/星落遺跡/石牆.glb`,   // v299 星落遺跡
  避雷塔: `${M}/雷光高原/避雷塔.glb`, 六角岩柱: `${M}/雷光高原/六角岩柱.glb`, 雷晶簇: `${M}/雷光高原/雷晶簇.glb`, 電燈: `${M}/雷光高原/電燈.glb`, 避雷針: `${M}/雷光高原/避雷針.glb`, 雷擊樹: `${M}/雷光高原/雷擊樹.glb`, 雷王座: `${M}/雷光高原/雷王座.glb`,   // v313 雷光高原
  椰子樹: `${M}/星砂海岸/椰子樹.glb`, 珊瑚叢: `${M}/星砂海岸/珊瑚叢.glb`, 沉船: `${M}/星砂海岸/沉船.glb`, 星星海燈: `${M}/星砂海岸/星星海燈.glb`, 陽傘: `${M}/星砂海岸/陽傘.glb`, 小船: `${M}/星砂海岸/小船.glb`, 海皇座: `${M}/星砂海岸/海皇座.glb`,   // v317 星砂海岸
  藤蔓枯樹: `${M}/戰鬥場景/藤蔓枯樹.glb`, 巨樹根: `${M}/戰鬥場景/巨樹根.glb`, 熔岩岩塊: `${M}/戰鬥場景/熔岩岩塊.glb`, 寶箱底座: `${M}/戰鬥場景/寶箱底座.glb`, 寶箱蓋: `${M}/戰鬥場景/寶箱蓋.glb`,
};
const Q = Math.PI / 2;   // Tripo 模型正面朝 +X；yaw −Q 轉成朝鏡頭（+Z）
// [模型, x, z, 高度, 轉向, 選項]；高度 0＝用 opt.w（寬度）
const NORMAL_SET = {
  草原: [
    ['風車塔', -12, -26, 13, -Q + 0.5, { far: true }],    // 遠景剪影（霧裡）
    ['石環石柱', -9.5, -10, 4.2, -Q + 0.3], ['石環石柱', 9.5, -13, 4.6, -Q - 0.4], ['倒下石柱', 1.5, -14, 0, -Q, { w: 4 }],
    ['大樹', 13.5, -9, 8.5, 0.6],
    ['花叢', -11, -3, 0, 0.3, { w: 2.6 }], ['花叢', 10.5, -4.5, 0, 1.2, { w: 2.2 }],
  ],
  森林: [
    ['空心老樹', -10.5, -10, 9, -Q + 0.5], ['大樹', 9.5, -12, 9.5, 2.1], ['霧燈', 7, -10.5, 3.6, -Q - 0.3],
    ['藤蔓枯樹', -12.5, -2.5, 4.2, -Q + 0.8], ['發光香菇', 11.5, -2, 1.5, 0.4, { glow: 0x6ad8ff }],
    ['發光香菇', -8.5, -6.5, 1.1, 1.1, { glow: 0x9a7cff }],
  ],
  山谷: [
    ['風車塔', 14, -22, 10, -Q - 0.6, { far: true }], ['風蝕石', -11.5, -13, 2.6, 0.3], ['羽紋石柱', -1.5, -13.5, 5.5, -Q],
    ['風鈴架', -11.5, -3, 3.2, -Q + 0.7], ['風蝕石', 11.5, -3, 0, 0.8, { w: 2.6 }],
    ['麥叢', 9, -5.5, 0, 0.5, { w: 1.8 }],
  ],
  高原: [   // v313 雷光高原：六角岩柱、雷擊樹、發光雷晶，遠處是避雷塔
    ['避雷塔', 13, -26, 14, -Q - 0.4, { far: true }],
    ['六角岩柱', -10.5, -11, 6, 0.3], ['六角岩柱', 9.5, -13.5, 5, 1.5], ['雷擊樹', 13, -8, 6, 0.8], ['避雷針', -1.5, -13, 4.6, -Q],
    ['雷晶簇', -9.5, -5.5, 2, 1.2, { glow: 0xffc84a }], ['雷晶簇', 11.5, -3.5, 1.5, 0.4, { glow: 0xb08aff }], ['電燈', -12.5, -2.5, 4, -Q + 0.5],
  ],
  海岸: [   // v317 星砂海岸：椰子樹、沉船、陽傘、珊瑚
    ['沉船', 13, -16.5, 9, -0.3, { far: true }],
    ['椰子樹', -10.5, -10.5, 7.5, 0.4], ['椰子樹', 10, -12, 6.8, 2.2], ['陽傘', -12.5, -4, 3.4, 0.6], ['小船', -2, -14, 0, 0.3, { w: 4 }],
    ['珊瑚叢', 11.5, -4, 2.2, 0.5], ['珊瑚叢', -8.6, -6.5, 1.5, 1.6], ['星星海燈', 13, -8, 3.6, -Q - 0.4],
  ],
  遺跡: [   // v299 星落遺跡：古城廢墟（斷柱、半塌拱門、遠方觀星塔、發光星晶）
    ['觀星塔', 13, -26, 12, -Q - 0.5, { far: true }],
    ['斷柱', -10.5, -11, 5, -Q + 0.3], ['斷柱', 10, -13, 4.2, -Q - 0.4], ['拱門', -1.5, -15.5, 6.5, -Q],
    ['石牆', -13, -5, 0, -Q + 1.1, { w: 4.2 }], ['石燈', 11.5, -3.5, 2.4, -Q - 0.6],
    ['星晶碎塊', -9, -6.5, 1.2, 1.3, { glow: 0x7ce8ff }], ['星晶碎塊', 12.5, -8, 1.6, 0.4, { glow: 0x9a7cff }],
  ],
};
const BOSS_SET = {
  草原: [   // 古樹守衛：古代祭壇（兩根祭壇石柱＋中間封印的寶箱）、巨大樹根拱門、後方的千年神木
    ['空心老樹', -2, -16, 13, -Q + 0.2, { far: true }],
    ['祭壇石柱', -3.8, -9.5, 4.4, -Q], ['祭壇石柱', 3.8, -9.5, 4.4, -Q], ['寶箱底座', 0, -9.5, 0, -Q, { w: 1.5, chest: true }],
    ['巨樹根', -11.5, -5, 6.5, -Q + 0.9], ['巨樹根', 11.5, -6.5, 7, -Q - 0.9],
  ],
  森林: [   // 星焰獅王：火焰巢穴（熔岩岩塊、焦黑岩刺）
    ['熔岩岩塊', -9.5, -8.5, 3.2, 0.3, { lava: true }], ['熔岩岩塊', 10.5, -9.5, 3.8, 2.0, { lava: true }],
    ['焦黑岩刺', -2, -12.5, 4.2, -Q], ['焦黑岩刺', -12, -2.5, 3.0, 0.9], ['焦黑岩刺', 12, -2, 2.6, 2.4],
    ['熔岩岩塊', -6.5, -12.5, 1.6, 1.0, { lava: true }],
  ],
  月蝕: [   // v422 月蝕獅王：同一個巢穴，熔岩岩塊換成沒有火光的岩刺
    ['焦黑岩刺', -9.5, -8.5, 3.4, 0.3], ['焦黑岩刺', 10.5, -9.5, 4, 2.0], ['焦黑岩刺', -3.4, -12.5, 4.2, -Q], ['焦黑岩刺', -12, -2.5, 3.0, 0.9], ['焦黑岩刺', 12, -2, 2.6, 2.4],
  ],
  山谷: [   // 嵐羽鷹王：山頂岩柱（雲海、雪山背景沿用原本的程式天空）
    ['岩壁_石柱', -11, -9, 8, 0.2, { w: 2.6 }], ['岩壁_石柱', 11.5, -11, 9.5, 1.4, { w: 2.8 }], ['羽紋石柱', -3, -12.5, 6.5, -Q],
    ['岩壁_石柱', 6.5, -17, 7, 2.6, { w: 2.4, far: true }], ['遠山_尖峰', -14, -30, 20, 1.0, { far: true }],
    ['風蝕石', -11.5, -3, 0, 0.6, { w: 2.4 }],
  ],
  高原: [   // 雷霆龍王：雷王座（後方王座、兩側六角岩柱、避雷針、雷晶；v315）
    ['雷王座', 0, -14, 9, -Q], ['六角岩柱', -10, -9.5, 7.5, 0.3], ['六角岩柱', 10.5, -10.5, 6.5, 1.4],
    ['避雷針', -7.2, -7, 4.6, -Q], ['避雷針', 7.4, -7.5, 4.6, -Q], ['雷晶簇', -12, -4, 2.4, 0.6, { glow: 0xffc84a }], ['雷晶簇', 12, -4.5, 2.2, 1.8, { glow: 0xb08aff }],
  ],
  海岸: [   // 星潮鯨皇：海皇礁（後方海皇座、兩側珊瑚、海燈；v319）
    ['海皇座', 0, -14, 8, -Q], ['珊瑚叢', -9.5, -8.5, 4, 0.3], ['珊瑚叢', 10, -9.5, 4.6, 1.8], ['珊瑚叢', -12.5, -3.5, 2.6, 2.4], ['珊瑚叢', 12.5, -4, 2.4, 0.9],
    ['星星海燈', -7.4, -7.5, 3.8, -Q], ['星星海燈', 7.4, -7.5, 3.8, -Q],
  ],
  遺跡: [   // 星核巨像：神殿頂（後方星門石環、兩側斷柱、星賢石像、星燈；v303）
    ['星門石環', 0, -14, 9, -Q, { glow: 0x3a5a9a }], ['斷柱', -9.5, -9, 6, -Q + 0.3], ['斷柱', 9.8, -10, 5.2, -Q - 0.4],
    ['星賢石像', -12.5, -4.5, 5, -Q + 0.8], ['星賢石像', 12.5, -4.5, 5, -Q - 0.8], ['石燈', -8.6, -4.5, 2.2, -Q], ['石燈', 8.8, -5, 2.2, -Q],
    ['星晶碎塊', 6.8, -11.5, 1.6, 0.4, { glow: 0x7ce8ff }], ['星晶碎塊', -6.6, -11, 1.4, 1.4, { glow: 0x9a7cff }],
  ],
};
const cache = {};
const OFF = /[?&]noscene/.test(location.search);   // 量效能用：網址加 ?noscene 就維持舊場景
const get = k => cache[k] ||= load(FILES[k]);

async function place(list, P) {
  const srcs = await Promise.all([...new Set(list.map(r => r[0]))].map(async k => [k, await get(k)]));
  const S = Object.fromEntries(srcs);
  for (const [k, x, z, h, yaw, o = {}] of list) {
    const src = S[k]; if (!src) continue;
    let H = h, W = o.w || 0;
    if (!H) { const u = new THREE.Box3().setFromObject(fit(src, 0, 1, 0, yaw)).getSize(new THREE.Vector3()); H = W / u.x; W = 0; }   /* 只給寬度：依比例算高度 */
    const f = fit(src, W, H, 0, yaw); f.position.set(x, 0, z);
    f.traverse(m => { if (!m.isMesh) return; m.castShadow = !o.far && Math.hypot(x, z) < 14; m.receiveShadow = !o.far;
      if (o.glow || o.lava) { m.material = m.material.clone(); m.material.emissive = new THREE.Color(o.glow || 0xff6a20); m.material.emissiveMap = m.material.map; m.material.emissiveIntensity = o.lava ? 0.9 : 0.6; } });
    P.add(f);
    if (o.chest) { const lid = await get('寶箱蓋'); if (lid) { const b = new THREE.Box3().setFromObject(f), lu = new THREE.Box3().setFromObject(fit(lid, 0, 1, 0, yaw)).getSize(new THREE.Vector3()), l = fit(lid, 0, o.w / lu.x, 0, yaw); l.position.set(x, b.max.y - 0.02, z); P.add(l); } }
  }
}
// 一般戰場：拿掉圓台外圈的程式石頭、星石、樹（離中心 5 公尺外的簡單幾何），草叢、霧、星塵、光圈保留
const OLD = new Set(['DodecahedronGeometry', 'OctahedronGeometry', 'CylinderGeometry', 'ConeGeometry', 'IcosahedronGeometry', 'SphereGeometry']);
const far5 = o => Math.hypot(o.position.x, o.position.z) > 5;
function clearOld(list) { list.filter(o => far5(o) && ((o.isMesh && !o.isInstancedMesh && OLD.has(o.geometry?.type)) || (o.isSprite && o.scale.x > 2))).forEach(o => o.parent.remove(o)); }

// 碎石地（風鳴山谷）：灰褐碎石＋小草
function gravelTex() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
  g.fillStyle = '#7c7462'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) { const s = 2 + Math.random() * 7, l = 38 + Math.random() * 30; g.fillStyle = `hsl(${30 + Math.random() * 20},${8 + Math.random() * 12}%,${l}%)`;
    g.beginPath(); g.ellipse(Math.random() * 512, Math.random() * 512, s, s * (0.6 + Math.random() * 0.4), Math.random() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 2200; i++) { g.fillStyle = `hsl(${85 + Math.random() * 25},${30 + Math.random() * 20}%,${30 + Math.random() * 15}%)`; g.fillRect(Math.random() * 512, Math.random() * 512, 1.4, 2 + Math.random() * 4); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 5); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// 沙灘（星砂海岸）：沙紋、小貝殼、星砂亮點（v317）
function sandTex() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#e2c890'; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 16) { g.strokeStyle = y % 32 ? 'rgba(255,240,200,.35)' : 'rgba(170,130,80,.28)'; g.lineWidth = 5; g.beginPath(); for (let x = 0; x <= 512; x += 16) g.lineTo(x, y + Math.sin(x / 512 * Math.PI * 4 + (y >> 6) * Math.PI) * 5); g.stroke(); }
  for (let i = 0; i < 5200; i++) { g.fillStyle = Math.random() < 0.5 ? 'rgba(150,112,66,.35)' : 'rgba(255,248,220,.5)'; g.fillRect(Math.random() * 512, Math.random() * 512, 1.6, 1.6); }
  for (let i = 0; i < 26; i++) { g.fillStyle = ['#ffe0dc', '#fff6e8', '#f8c8a8'][i % 3]; g.beginPath(); g.arc(Math.random() * 512, Math.random() * 512, 3 + Math.random() * 3, Math.PI, 0); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 5); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// 砂岩石板地（星落遺跡）：米黃石板＋縫隙小草（v299）
function flagTex() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
  g.fillStyle = '#6a5a48'; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 64) for (let x = (y / 64 % 2) * 32 - 32; x < 512; x += 64) { const l = 58 + Math.random() * 14;
    g.fillStyle = `hsl(${32 + Math.random() * 10},${18 + Math.random() * 12}%,${l}%)`; g.fillRect(x + 3, y + 3, 58, 58);
    for (let k = 0; k < 40; k++) { g.fillStyle = `hsla(30,15%,${l - 12 + Math.random() * 20}%,.5)`; g.fillRect(x + 3 + Math.random() * 56, y + 3 + Math.random() * 56, 2, 2); } }
  for (let i = 0; i < 900; i++) { g.fillStyle = `hsl(${90 + Math.random() * 25},${35 + Math.random() * 20}%,${30 + Math.random() * 12}%)`; const k = Math.random() * 512 | 0; g.fillRect(Math.random() < 0.5 ? (k >> 6 << 6) + Math.random() * 4 : Math.random() * 512, Math.random() < 0.5 ? Math.random() * 512 : (k >> 6 << 6) + Math.random() * 4, 1.4, 2 + Math.random() * 3); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 6); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function normal({ map, scene, ground, NORMAL }) {
  const set = NORMAL_SET[map]; if (!set || OFF) return;
  clearOld(NORMAL ? NORMAL.children : scene.children);
  if (map === '山谷' && ground) { ground.material.map = gravelTex(); ground.material.needsUpdate = true; }
  if (map === '高原' && ground) { ground.material.map = gravelTex(); ground.material.color.set(0xa8b8d0); ground.material.needsUpdate = true; }
  if (map === '海岸' && ground) { ground.material.map = sandTex(); ground.material.color.set(0xffffff); ground.material.needsUpdate = true; }
  if (map === '遺跡' && ground) { ground.material.map = flagTex(); ground.material.needsUpdate = true; }
  const P = new THREE.Group(); P.name = 'tripo戰鬥場景';
  if (NORMAL) NORMAL.add(P); else { P.rotation.x = Math.PI / 2; ground.add(P); }   // 掛在草地底下（草地轉了 -90°，這裡轉回來）：首領戰藏草地時一起藏
  window.__BATTLE_P = P;
  return place(set, P).catch(e => console.warn('戰鬥場景物件', e));
}
// 首領戰場減輕（v324，iPad）：程式畫的樹幹、樹葉、岩石同材質合成一個；飄落的葉子／羽毛 30 片合成一個批次。看起來一樣，繪製次數少 60～90 次
function slim(G) {
  const U = G.userData, used = new Set(); for (const v of Object.values(U)) (Array.isArray(v) ? v : [v]).forEach(o => o?.isObject3D && used.add(o));   // 會動的、程式還要用的不碰
  const grp = new Map(); for (const o of G.children) { if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || used.has(o) || o.children.length || Array.isArray(o.material) || o.material.transparent || !o.visible || !(OLD.has(o.geometry.type) || o.geometry.type === 'TorusGeometry')) continue; const k = o.material.uuid + o.castShadow + o.receiveShadow; grp.has(k) ? grp.get(k).push(o) : grp.set(k, [o]); }
  for (const L of grp.values()) { if (L.length < 2) continue; const gs = L.map(o => { o.updateMatrix(); const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); return g.applyMatrix4(o.matrix); }), g = mergeGeometries(gs); if (!g) continue;
    const m = new THREE.Mesh(g, L[0].material); m.castShadow = L[0].castShadow; m.receiveShadow = L[0].receiveShadow; m.name = '合併'; L.forEach(o => { G.remove(o); o.geometry.dispose(); }); G.add(m); }
  const lv = U.leaves; if (lv?.length > 1 && lv[0].isMesh) {   // 原本的葉子留著算位置（不畫），畫的時候把位置抄進批次
    const a = lv[0].material, I = new THREE.InstancedMesh(lv[0].geometry, new THREE.MeshBasicMaterial({ side: a.side, transparent: true, opacity: a.opacity, map: a.map, forceSinglePass: true }), lv.length); I.frustumCulled = false; I.name = '飄落物';
    let last = NaN; const put = () => { if (lv[0].position.y === last) return; last = lv[0].position.y; lv.forEach((m, i) => { m.updateMatrix(); I.setMatrixAt(i, m.matrix); }); I.instanceMatrix.needsUpdate = true; }; lv.forEach((m, i) => { m.visible = false; I.setColorAt(i, m.material.color); }); put(); I.onAfterRender = put; G.add(I); }
}
export function boss({ map, G }) {
  const set = BOSS_SET[map]; if (!set || OFF) return;
  if (map === '草原') G.children.filter(o => o.isMesh && o.geometry?.type === 'TorusGeometry').forEach(o => G.remove(o));   // 程式樹根拱門 → Tripo 巨樹根
  if (map === '山谷') G.children.filter(o => o.isMesh && o.geometry?.type === 'ConeGeometry').forEach(o => G.remove(o));    // 程式尖錐山峰 → Tripo 岩柱
  try { slim(G); } catch (e) { console.warn('首領戰場合併', e); }
  const P = new THREE.Group(); P.name = 'tripo首領戰場'; G.add(P); window.__BATTLE_B = P;
  return place(set, P).catch(e => console.warn('首領戰場物件', e));
}
