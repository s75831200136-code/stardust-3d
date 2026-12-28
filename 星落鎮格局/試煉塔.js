// ════════ 星階試煉塔（遊戲機制 §9）：從星門進入，第 N 層出 N 年級的題目 ════════
// 每層：5 道「星階題」（答對一題登上一階）→ 星階守衛戰（8 題＋必殺）→ 首次通關拿稱號、披風、經驗、星紋碎片線索
// 自己一個全螢幕 3D 場景（自己的 renderer），由 碎片.js 的星門 import 進來：TOWER.open()
// 存檔：stardust3d-tower-v1 = { cleared:[層數…], best }，不碰舊版 key
import { bankTry } from '../資料/缺題提示.js';   // v431
import { picHTML } from '../資料/題圖.js';
import * as THREE from 'three';
import { GLTFLoader } from '../模型/three/examples/jsm/loaders/GLTFLoader.js';
import { heroURL, fineName, equipSword } from '../資料/勇者動作.js';
import { MeshoptDecoder } from '../模型/three/examples/jsm/libs/meshopt_decoder.module.js';
import { makeCape } from './披風.js';

const KEY = 'stardust3d-tower-v1';
let SV; try { SV = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { SV = {}; }
SV.cleared ||= []; SV.best ||= 0;
const save = () => localStorage.setItem(KEY, JSON.stringify(SV));
const GNAME = ['', '小一', '小二', '小三', '小四', '小五', '小六', '國一', '國二', '國三', '高一', '高二', '高三'];
const TIER = n => n <= 6 ? { name: '國小層', col: 0x4a8cff, glow: 0x9ae8ff, cape: '星藍披風' } : n <= 9 ? { name: '國中層', col: 0xc8743a, glow: 0xffb07a, cape: '紫星光披風' } : { name: '高中層', col: 0xb88cff, glow: 0xffe27a, cape: '星金披風' };
// 每通一層：該年級主地圖的星紋碎片線索（地圖做好後再對齊實際位置）
const CLUE = ['',   // v351：對齊實際的 7 片（6 張地圖＋最後一片）；第 7 片只給懸念
  '迷霧森林：有一棵老樹的肚子空空的，裡面卻有星光。',
  '晨星草原：晨曦瀑布的水聲後面，有東西在發光。沿著崖壁走就能進去。',
  '風鳴山谷：西邊山壁有一道風聲呼呼響的「旋風裂縫」，順著風往最裡面走，碎片就在那裡發光。',
  '星落遺跡：西邊的坑壁有一扇石門。門後的地下書庫裡，碎片在星圖旁邊等你。',
  '雷光高原：打雷時往最高的岩柱看，閃光會照出碎片的影子。',
  '星砂海岸：退潮時，沙灘上會出現一條通往星光嶼的小路。',
  '石語城：石頭記得星星走過的路。看懂古字，就知道方向。',
  '潮汐港：三個國家各知道一條線索，合在一起才找得到。',
  '最後一片：漁夫的繩子放了又放，怎麼樣都碰不到底。',
  '最後一片：那麼深的海底，為什麼看得到星星呢？',
  '最後一片：有人在那裡等了好久好久。',
  '創世神殿：抬頭。你一直都看得到它。'];

const G = window.__G;
const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const wait = ms => new Promise(r => setTimeout(r, ms));
const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const SUBJ = { math: '數學', chinese: '國語', english: '英文', poetry: '古詩', science: '自然', social: '社會' };
const gradeNow = () => window.QE?.settings?.().grade ?? +(localStorage.getItem('stardust3d-grade') || 2);
const startFloor = () => Math.min(12, gradeNow() + 1);

// ── 音效（WebAudio 合成） ──
let AC; function beep(f, d = 0.14, type = 'triangle', vol = 0.15, t0 = 0) {
  try { AC ||= new AudioContext(); const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + t0; o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + 0.02); } catch (e) { }
}
const SFX = {
  ok: () => { beep(660); beep(990, 0.18, 'triangle', 0.15, 0.09); },
  no: () => beep(180, 0.3, 'sawtooth', 0.1),
  step: i => beep([523, 587, 659, 784, 880, 1047][i % 6], 0.35),
  hit: () => beep(120, 0.18, 'square', 0.12),
  boom: () => { beep(90, 0.5, 'sawtooth', 0.14); beep(60, 0.6, 'square', 0.1, 0.05); },
  win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => beep(f, 0.5, 'triangle', 0.15, i * 0.12))
};

// ════════ 介面 ════════
const css = document.createElement('style');
css.textContent = `
#tw{position:fixed;inset:0;z-index:80;display:none;background:#05081a;font-family:'Microsoft JhengHei',sans-serif;color:#fff;user-select:none}
#tw canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
#tw .hd{position:absolute;left:50%;top:14px;transform:translateX(-50%);text-align:center;pointer-events:none;text-shadow:0 2px 10px #000}
#tw .hd b{display:block;font-size:30px;color:#ffe27a;letter-spacing:4px}#tw .hd small{font-size:15px;color:#9ae8ff}
#tw .steps{display:flex;gap:6px;justify-content:center;margin-top:6px}#tw .steps i{width:26px;height:8px;border-radius:4px;background:#ffffff26}#tw .steps i.on{background:#ffe27a;box-shadow:0 0 8px #ffe27a}
#tw .bars{position:absolute;left:0;right:0;top:92px;display:none;justify-content:space-between;padding:0 4vw;pointer-events:none}
#tw .bar{width:34vw;max-width:360px;background:#0a1028cc;border:2px solid #c9a227;border-radius:12px;padding:8px 12px;font-size:15px}
#tw .bar b{color:#ffe27a}#tw .hp{height:14px;border-radius:7px;background:#ffffff22;margin-top:6px;overflow:hidden}#tw .hp i{display:block;height:100%;transition:width .5s}
#tw .bh .hp i{background:linear-gradient(90deg,#3ad48a,#9af08a)}#tw .bg .hp i{background:linear-gradient(90deg,#4a6cff,#b88cff)}
#tw .en{height:8px;border-radius:4px;background:#ffffff22;margin-top:5px;overflow:hidden}#tw .en i{display:block;height:100%;background:linear-gradient(90deg,#7ce8ff,#ffe27a);transition:width .4s}
#tw .pn{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);width:min(760px,94vw);max-height:56vh;overflow:auto;background:linear-gradient(180deg,#1e2544f2,#121830f2);border:3px solid #c9a227;border-radius:18px;padding:14px 18px;box-shadow:0 0 40px #7ce8ff44;display:none}
#tw .meta{display:flex;justify-content:space-between;font-size:14px;color:#9ae8ff;margin-bottom:6px;gap:10px}
#tw .q{font-size:23px;font-weight:bold;line-height:1.5;margin:4px 0 12px}
#tw .ch{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#tw .ch button{font:bold 19px 'Microsoft JhengHei',sans-serif;padding:12px 14px;border-radius:14px;border:2px solid #c9a227;background:#16204a;color:#fff;cursor:pointer;text-align:left}
#tw .ch button:hover:not(:disabled){background:#24306a}#tw .ch button.right{background:#1f6a44;border-color:#5ad48a}#tw .ch button.wrong{background:#5b1a24;border-color:#ff5d73}#tw .ch button.gone{opacity:.2}
#tw .row{display:flex;gap:10px;justify-content:center;margin-top:12px;flex-wrap:wrap}
#tw .row button,#tw .fl button.go{font:bold 18px 'Microsoft JhengHei',sans-serif;padding:11px 24px;border-radius:30px;border:none;cursor:pointer}
#tw .gold{background:linear-gradient(#ffe27a,#f0a020);color:#4a2a00;box-shadow:0 4px 0 #a86a00}
#tw .ghost{background:#ffffff1c;color:#fff;border:2px solid #fff6 !important}
#tw .ult{background:linear-gradient(#ffb0ff,#7ce8ff);color:#1a1f30;box-shadow:0 0 18px #7ce8ff;animation:twp 1s infinite}@keyframes twp{50%{transform:scale(1.06)}}
#tw .exp{margin-top:10px;padding:10px 12px;background:#0a1028aa;border-left:4px solid #ffe27a;border-radius:8px;font-size:16px;color:#e8eeff;line-height:1.6}
#tw details{background:#0a1028aa;border-radius:8px;padding:6px 10px;margin-bottom:8px;font-size:15px;white-space:pre-wrap;color:#dfe8ff}
#tw .fl{position:absolute;right:4vw;top:50%;transform:translateY(-50%);width:min(430px,92vw);max-height:86vh;overflow:auto;background:linear-gradient(180deg,#1e2544f2,#121830f2);border:3px solid #c9a227;border-radius:18px;padding:16px 18px;display:none}
#tw .fl h2{margin:0 0 4px;color:#ffe27a;font-size:24px}#tw .fl .sub{font-size:14px;color:#9ae8ff;margin-bottom:10px;line-height:1.6}
#tw .fr{display:flex;align-items:center;gap:10px;padding:7px 10px;border-radius:10px;margin:4px 0;background:#ffffff0c;font-size:16px}
#tw .fr .n{width:44px;font-weight:bold;color:#ffe27a}#tw .fr .g{width:44px;color:#cfe}#tw .fr .s{flex:1;font-size:14px;color:#aab}
#tw .fr.next{background:#ffe27a22;border:1px solid #ffe27a}#tw .fr.done .s{color:#7cffb0}#tw .fr button{padding:6px 14px !important;font-size:15px !important}
#tw .res{text-align:center;font-size:17px;line-height:1.8}#tw .res h2{font-size:32px;color:#ffe27a;margin:4px 0}
#tw .pop{position:fixed;z-index:90;font:900 44px 'Microsoft JhengHei',sans-serif;pointer-events:none;-webkit-text-stroke:2px #1a1f30;animation:twpop 1s ease-out forwards}
@keyframes twpop{0%{transform:translateY(0) scale(.6);opacity:0}15%{transform:translateY(-10px) scale(1.2);opacity:1}100%{transform:translateY(-90px) scale(1);opacity:0}}
#tw .say{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);font-size:28px;font-weight:bold;color:#ffe27a;text-align:center;text-shadow:0 0 20px #000,0 2px 6px #000;pointer-events:none;opacity:0;transition:opacity .4s;width:90vw}
#tw .say.on{opacity:1}#tw .say small{display:block;font-size:17px;color:#cfe8ff;margin-top:6px}
@media (max-width:720px){#tw .ch{grid-template-columns:1fr}#tw .q{font-size:19px}#tw .hd b{font-size:22px}#tw .bars{top:76px}#tw .bar{font-size:12px}#tw .fl{right:3vw}}`;
document.head.appendChild(css);
const root = document.createElement('div'); root.id = 'tw';
root.innerHTML = `<canvas></canvas><div class="hd"><b></b><small></small><div class="steps"></div></div>
  <div class="bars"><div class="bar bh"></div><div class="bar bg"></div></div><div class="say"></div><div class="pn"></div><div class="fl"></div>`;
document.body.appendChild(root);
const $ = s => root.querySelector(s);
const PN = $('.pn'), FL = $('.fl');
function say(t, sub = '', ms = 1800) { const e = $('.say'); e.innerHTML = t + (sub ? `<small>${sub}</small>` : ''); e.classList.add('on'); return wait(ms).then(() => e.classList.remove('on')); }

// 開著試煉塔時，鍵盤不要傳到外面（不然星落鎮的勇者會跟著走）
addEventListener('keydown', e => { if (root.style.display === 'block') e.stopImmediatePropagation(); }, true);
addEventListener('keyup', e => { if (root.style.display === 'block') e.stopImmediatePropagation(); }, true);

// ════════ 3D 場景 ════════
const cv = $('canvas');
const R = new THREE.WebGLRenderer({ canvas: cv, antialias: !window.__LITE || devicePixelRatio < 2, powerPreference: 'high-performance' });
R.setPixelRatio(Math.min(window.__LITE ? 1.25 : 1.75, devicePixelRatio));   // 手機／平板省效能
R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x05081a); scene.fog = new THREE.Fog(0x0a1030, 30, 70);
const cam = new THREE.PerspectiveCamera(55, 1, 0.1, 300);
scene.add(new THREE.HemisphereLight(0x8aa8ff, 0x1a1030, 1.1));
const key = new THREE.DirectionalLight(0xfff0d8, 1.6); key.position.set(4, 30, 6); scene.add(key);
const accent = new THREE.PointLight(0x9ae8ff, 60, 30); accent.position.set(0, 10, 0); scene.add(accent);

const GLOWT = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, '#ffffffff'); r.addColorStop(0.3, '#ffffff88'); r.addColorStop(1, '#ffffff00');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const glow = (s, col, op = 0.9) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOWT, color: col, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false })); m.scale.set(s, s, 1); return m; };
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }

// 牆：石磚＋高窗透星光（從裡面看）
const RW = 16, HW = 34;
const wallTex = canvasTex(1024, 512, (g, w, h) => {
  g.fillStyle = '#2a2d44'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 32) for (let x = (y / 32 % 2) * 32; x < w; x += 64) { g.fillStyle = `hsl(232,${14 + Math.random() * 8}%,${18 + Math.random() * 8}%)`; g.fillRect(x + 2, y + 2, 60, 28); }
  for (let i = 0; i < 6; i++) { const x = 60 + i * 170; const gr = g.createLinearGradient(0, 120, 0, 380); gr.addColorStop(0, '#9ae8ff'); gr.addColorStop(1, '#3a4aaa');
    g.fillStyle = '#c9a227'; g.beginPath(); g.moveTo(x - 4, 384); g.lineTo(x - 4, 170); g.arc(x + 30, 170, 34, Math.PI, 0); g.lineTo(x + 64, 384); g.fill();
    g.fillStyle = gr; g.beginPath(); g.moveTo(x, 380); g.lineTo(x, 170); g.arc(x + 30, 170, 30, Math.PI, 0); g.lineTo(x + 60, 380); g.fill();
    g.fillStyle = '#fff'; for (let k = 0; k < 8; k++) g.fillRect(x + 6 + Math.random() * 48, 150 + Math.random() * 220, 2, 2); }
});
wallTex.wrapS = THREE.RepeatWrapping; wallTex.repeat.set(3, 2);
const wall = new THREE.Mesh(new THREE.CylinderGeometry(RW, RW, HW, 48, 1, true), new THREE.MeshLambertMaterial({ map: wallTex, side: THREE.BackSide, emissive: 0x141a3a, emissiveMap: wallTex, emissiveIntensity: 0.55 }));
wall.position.y = HW / 2 - 2; scene.add(wall);
// 地板：符文圓盤（樓層數字畫在中間）
let floorTex = null;
const floor = new THREE.Mesh(new THREE.CircleGeometry(RW, 64), new THREE.MeshLambertMaterial({ color: 0xffffff }));
floor.rotation.x = -Math.PI / 2; scene.add(floor);
function paintFloor(n) {
  floorTex?.dispose();
  const tc = TIER(n), hex = '#' + tc.glow.toString(16).padStart(6, '0');
  floorTex = canvasTex(1024, 1024, (g, w) => {
    g.fillStyle = '#23263a'; g.fillRect(0, 0, w, w);
    for (let r = 0; r < 14; r++) for (let a = 0; a < 6 + r * 6; a++) { g.fillStyle = `hsl(230,12%,${16 + Math.random() * 9}%)`; const an = a / (6 + r * 6) * 6.283, rr = r * 36 + 20;
      g.save(); g.translate(512 + Math.cos(an) * rr, 512 + Math.sin(an) * rr); g.rotate(an); g.fillRect(-15, -15, 30, 30); g.restore(); }
    g.strokeStyle = '#c9a227'; g.lineWidth = 8; g.beginPath(); g.arc(512, 512, 300, 0, 6.283); g.stroke();
    g.strokeStyle = hex; g.lineWidth = 4; g.beginPath(); g.arc(512, 512, 270, 0, 6.283); g.stroke();
    g.beginPath(); for (let i = 0; i <= 10; i++) { const a = i * Math.PI * 0.8 - Math.PI / 2; g.lineTo(512 + Math.cos(a) * 260, 512 + Math.sin(a) * 260); } g.stroke();
    g.fillStyle = '#ffe27a'; g.font = 'bold 150px "Microsoft JhengHei",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n + 'F', 512, 512);
  });
  floor.material.map = floorTex; floor.material.needsUpdate = true;
}
// 天窗：塔頂看得到星空，雲層裡隱約有座神殿（高三・創世神殿的伏筆）
const sky = new THREE.Mesh(new THREE.CircleGeometry(RW, 48), new THREE.MeshBasicMaterial({ map: canvasTex(512, 512, (g, w) => {
  const gr = g.createRadialGradient(256, 256, 0, 256, 256, 256); gr.addColorStop(0, '#2a3a8a'); gr.addColorStop(1, '#070a20'); g.fillStyle = gr; g.fillRect(0, 0, w, w);
  g.fillStyle = '#fff'; for (let i = 0; i < 260; i++) { const s = Math.random() < 0.1 ? 3 : 1.5; g.fillRect(Math.random() * w, Math.random() * w, s, s); }
  g.fillStyle = '#ffffff22'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(150 + i * 40, 300 + (i % 2) * 20, 110, 30, 0, 0, 6.283); g.fill(); }
  g.fillStyle = '#ffe27a44'; g.fillRect(200, 220, 112, 70); g.beginPath(); g.moveTo(190, 222); g.lineTo(256, 180); g.lineTo(322, 222); g.fill();
  for (let i = 0; i < 5; i++) g.fillRect(208 + i * 22, 226, 8, 62);
}), fog: false }));
sky.rotation.x = Math.PI / 2; sky.position.y = HW - 2.1; scene.add(sky);
const beam = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 3.6, HW, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0x9ae8ff, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
beam.position.y = HW / 2 - 2; scene.add(beam);
// 浮游星塵
const dustG = new THREE.BufferGeometry(); { const p = []; for (let i = 0; i < 400; i++) { const a = Math.random() * 6.283, r = Math.random() * RW * 0.95; p.push(Math.cos(a) * r, Math.random() * HW, Math.sin(a) * r); } dustG.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); }
const dust = new THREE.Points(dustG, new THREE.PointsMaterial({ map: GLOWT, color: 0xbfe8ff, size: 0.25, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
scene.add(dust);

// 星階：沿牆繞一圈往上的 5 塊浮空石階＋守衛平台
const SR = 9.5, A0 = 0.15, DA = 0.5, DH = 1.25;
const stepPos = i => { const a = A0 + i * DA; return new THREE.Vector3(Math.sin(a) * SR, i * DH, Math.cos(a) * SR); };   // i=0 起點（地面）
const PLAT = (() => { const a = A0 + 6.2 * DA; return new THREE.Vector3(Math.sin(a) * (SR - 2.2), 6 * DH + 0.4, Math.cos(a) * (SR - 2.2)); })();
const stoneM = new THREE.MeshStandardMaterial({ color: 0x4a4e6a, roughness: 0.8, metalness: 0.1 });
const STEPS = [];
for (let i = 1; i <= 5; i++) {
  const g = new THREE.Group(); g.position.copy(stepPos(i));
  const slab = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.0, 0.5, 6), stoneM); slab.position.y = -0.25; g.add(slab);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.06, 6, 6), new THREE.MeshBasicMaterial({ color: 0x3a4060 })); rim.rotation.x = Math.PI / 2; rim.position.y = 0.02; g.add(rim);
  const star = glow(1.6, 0xffe27a, 0); star.position.y = 0.6; g.add(star);
  const under = glow(2.8, 0x9ae8ff, 0.12); under.position.y = -0.7; g.add(under);
  scene.add(g); STEPS.push({ g, rim, star, under, lit: false, y0: g.position.y });
}
const plat = new THREE.Group(); plat.position.copy(PLAT); scene.add(plat);
{ const d = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 2.6, 0.8, 8), stoneM); d.position.y = -0.4; plat.add(d);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.08, 6, 40), new THREE.MeshBasicMaterial({ color: 0xc9a227 })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.03; plat.add(ring); }
// 平台朝塔中心的方向（戰鬥時勇者與守衛分站兩側）
const toC = new THREE.Vector3(-PLAT.x, 0, -PLAT.z).normalize(), side = new THREE.Vector3(-toC.z, 0, toC.x);
const HPOS = PLAT.clone().addScaledVector(side, 2.1), GPOS = PLAT.clone().addScaledVector(side, -2.1);

// ════════ 星階守衛：星座騎士（程式做的；之後有 Tripo 模型可換掉 makeGuard） ════════
function makeGuard() {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const armor = new THREE.MeshStandardMaterial({ color: 0x1c2a5a, metalness: 0.7, roughness: 0.3, emissive: 0x0a1030 });
  const trim = new THREE.MeshStandardMaterial({ color: 0xd8dcf0, metalness: 0.9, roughness: 0.2 });
  const lineM = new THREE.MeshBasicMaterial({ color: 0x9ae8ff });
  const add = (geo, mat, x, y, z, p = body) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; p.add(m); return m; };
  add(new THREE.CylinderGeometry(0.62, 0.5, 1.2, 8), armor, 0, 2.05, 0);                   // 胸甲
  add(new THREE.CylinderGeometry(0.52, 0.6, 0.5, 8), armor, 0, 1.3, 0);                    // 腰甲
  add(new THREE.TorusGeometry(0.56, 0.05, 6, 16), trim, 0, 1.55, 0).rotation.x = Math.PI / 2;
  const head = new THREE.Group(); head.position.set(0, 2.95, 0); body.add(head);
  add(new THREE.SphereGeometry(0.36, 16, 12), armor, 0, 0, 0, head);
  const visor = add(new THREE.BoxGeometry(0.5, 0.07, 0.1), lineM, 0, 0.02, 0.32, head);
  const crest = add(new THREE.ConeGeometry(0.13, 0.75, 6), trim, 0, 0.55, -0.05, head);
  add(new THREE.TorusGeometry(0.22, 0.04, 6, 16, Math.PI), trim, 0, 0.42, -0.05, head);
  for (const s of [-1, 1]) {
    add(new THREE.SphereGeometry(0.34, 12, 8), trim, s * 0.78, 2.55, 0).scale.set(1, 0.7, 1);   // 肩甲
    add(new THREE.CylinderGeometry(0.15, 0.13, 1.0, 8), armor, s * 0.85, 1.9, 0.05);           // 手臂
    add(new THREE.CylinderGeometry(0.2, 0.16, 1.2, 8), armor, s * 0.28, 0.6, 0);               // 腿
    add(new THREE.BoxGeometry(0.3, 0.18, 0.45), trim, s * 0.28, 0.06, 0.08);                    // 靴
  }
  // 披風
  const capeGeo = new THREE.PlaneGeometry(1.4, 2.3, 6, 10); capeGeo.translate(0, -1.15, 0);
  const cape = add(capeGeo, new THREE.MeshStandardMaterial({ color: 0x24306a, side: THREE.DoubleSide, emissive: 0x101840 }), 0, 2.6, -0.42);
  // 星劍（雙手立在身前）
  const sword = new THREE.Group(); sword.position.set(0, 1.55, 0.55); body.add(sword);
  add(new THREE.BoxGeometry(0.14, 2.0, 0.05), new THREE.MeshBasicMaterial({ color: 0xbff6ff }), 0, -0.4, 0, sword);
  add(new THREE.BoxGeometry(0.7, 0.1, 0.12), trim, 0, 0.62, 0, sword);
  add(new THREE.OctahedronGeometry(0.12), new THREE.MeshBasicMaterial({ color: 0xffe27a }), 0, 0.85, 0, sword);
  const swordGlow = glow(2.4, 0x9ae8ff, 0.5); swordGlow.position.y = -0.4; sword.add(swordGlow);
  // 星座：關節的星點＋連線
  const P = [[0, 3.4, 0.1], [0, 2.95, 0.36], [-0.78, 2.6, 0.2], [0.78, 2.6, 0.2], [0, 2.2, 0.62], [-0.9, 1.45, 0.25], [0.9, 1.45, 0.25], [0, 1.3, 0.6], [-0.28, 0.1, 0.2], [0.28, 0.1, 0.2]];
  const E = [[0, 1], [1, 4], [2, 4], [3, 4], [2, 5], [3, 6], [4, 7], [7, 8], [7, 9]];
  const lp = []; for (const [a, b] of E) lp.push(...P[a], ...P[b]);
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
  const lines = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x9ae8ff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending })); body.add(lines);
  const stars = P.map(p => { const s = glow(0.45, 0xffffff, 0.95); s.position.set(...p); body.add(s); return s; });
  const aura = glow(6, 0x4a6cff, 0.25); aura.position.y = 1.8; g.add(aura);
  g.userData = { body, head, sword, cape, visor, lines, stars, aura, armor, lineM, swordGlow, capeGeo, capeBase: capeGeo.attributes.position.array.slice() };
  return g;
}
function tintGuard(gd, n) {
  const t = TIER(n), u = gd.userData; u.tier = n;
  if (u.mats) u.mats.forEach(m => m.color.copy(m.userData.c0).multiply(new THREE.Color(n <= 6 ? 0xffffff : n <= 9 ? 0xffc8a8 : 0xe8d0ff)));
  u.armor.color.set(n <= 6 ? 0x1c2a5a : n <= 9 ? 0x5a2a1c : 0x3a1c5a);
  u.cape.material.color.set(t.col).multiplyScalar(0.45);
  u.lineM.color.set(t.glow); u.lines.material.color.set(t.glow); u.aura.material.color.set(t.col); u.swordGlow.material.color.set(t.glow);
}
const guard = makeGuard(); guard.position.copy(GPOS); scene.add(guard);
// Tripo 做的星階守衛模型（2026-12-22）：載入後取代程式做的身體；檔案不在就維持程式版
const GUARD_ROT = -Math.PI / 2 + 0.5;   // 模型正面朝 +X → 轉成面向勇者，再略朝鏡頭（3/4 側面）
loader.load('../模型/試煉塔/星階守衛.glb', gl => {
  const m = gl.scene, u = guard.userData, bb = new THREE.Box3().setFromObject(m), h = bb.max.y - bb.min.y || 1, s = 3.4 / h;
  m.scale.setScalar(s); m.position.set(-(bb.min.x + bb.max.x) / 2 * s, -bb.min.y * s, -(bb.min.z + bb.max.z) / 2 * s);
  const piv = new THREE.Group(); piv.rotation.y = GUARD_ROT; piv.add(m);
  u.mats = [];
  m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.material = o.material.clone(); o.material.userData.c0 = o.material.color.clone(); o.material.userData.e0 = o.material.emissive?.clone(); u.mats.push(o.material); } });
  u.body.children.forEach(c => c.visible = false); u.body.add(piv); u.glb = piv;
  if (u.tier) tintGuard(guard, u.tier);
}, undefined, () => { });
guard.lookAt(HPOS.x, guard.position.y, HPOS.z);

// ════════ 勇者：載入目前選的勇者與形態 ════════
const hero = new THREE.Group(); scene.add(hero);
const cape = makeCape(hero, { height: 2.4 });   // 已拿到的試煉披風，塔裡也穿著
let heroMix = null, heroClips = {}, heroAct = null, heroFile = '';
function curHeroInfo() {
  const H = window.__HEROSEL; if (!H) return { f: '勇者_動作', front: 'N', id: 'sword', name: '勇者', ult: '裂天斬', act: { clip: 'slash' } };
  const id = H.S.cur, h = H.HEROES.find(x => x.id === id), lv = (H.S.lv[id] || { lv: 1 }).lv;
  const ok = H.FORMS[id].map((fm, i) => ({ fm, i })).filter(o => o.fm.f && lv >= o.fm.lv).map(o => o.i);
  const fi = ok.includes(H.S.form[id]) ? H.S.form[id] : ok[ok.length - 1] ?? 0;
  return { ...h, f: H.FORMS[id][fi].f, tint: H.FORMS[id][fi].tint || '', lv };
}
async function loadHero() {
  const info = curHeroInfo();
  if (info.f + '|' + info.tint === heroFile) return info;
  heroFile = info.f + '|' + info.tint; hero.clear(); hero.add(cape.mesh); heroMix = null; heroClips = {};
  const gl = await new Promise((ok, no) => loader.load(`../模型/角色/${heroURL(info.f, info.tint)}.glb`, ok, undefined, no)).catch(() => null);
  if (!gl) { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.4, 1.2), new THREE.MeshStandardMaterial({ color: 0x3a6fd8 })); m.position.y = 1; hero.add(m); return info; }
  const m = gl.scene; const bb = new THREE.Box3().setFromObject(m), h = bb.max.y - bb.min.y || 1, s = 2.4 / h;
  m.scale.setScalar(s); m.position.y = -bb.min.y * s;
  m.rotation.y = { N: Math.PI, E: -Math.PI / 2, S: 0, W: Math.PI / 2 }[/^(勇者_動作|狂焰鬥士_動作)$/.test(info.f) ? 'N' : 'E'];
  m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
  hero.add(m); import('../資料/裝備外觀.js').then(q => q.dressGear(new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), m)); if (/^晨[1-3]$/.test(fineName(info.f, info.tint) || '')) equipSword(new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), m);   // 1～3 階的劍要另外掛
  if (gl.animations.length) { heroMix = new THREE.AnimationMixer(m); for (const c of gl.animations) heroClips[c.name.toLowerCase()] = c; }
  return info;
}
function heroPlay(name, once = false) {
  if (!heroMix) return 0;
  const c = heroClips[name] || Object.entries(heroClips).find(([k]) => k.includes(name))?.[1]; if (!c) return 0;
  const a = heroMix.clipAction(c); if (heroAct === a && !once) return c.duration;
  heroAct?.fadeOut(0.15); a.reset().fadeIn(0.15).play();
  a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat); a.clampWhenFinished = once; heroAct = a;
  return c.duration;
}
const faceTo = (o, p) => { o.rotation.y = Math.atan2(p.x - o.position.x, p.z - o.position.z); };

// ════════ 動畫小工具：補間、特效粒子 ════════
const TW = [];
const tween = (dur, f) => new Promise(res => TW.push({ t: 0, dur, f, res }));
const ease = k => k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
const FX = [];
function burst(pos, col = 0x9ae8ff, n = 40, spd = 5) {
  const geo = new THREE.BufferGeometry(), p = new Float32Array(n * 3), v = [];
  for (let i = 0; i < n; i++) { p.set([pos.x, pos.y, pos.z], i * 3); const a = Math.random() * 6.283, u = Math.random() * 2 - 1, s = spd * (0.5 + Math.random()); v.push(new THREE.Vector3(Math.cos(a) * Math.sqrt(1 - u * u) * s, Math.abs(u) * s + 1.5, Math.sin(a) * Math.sqrt(1 - u * u) * s)); }
  geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: GLOWT, color: col, size: 0.5, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(pts); FX.push({ pts, v, life: 1.3, max: 1.3 });
}
function slashFx(at, col = 0xffe27a) {
  const m = new THREE.Mesh(new THREE.RingGeometry(1.2, 1.5, 32, 1, 0, Math.PI * 0.9), new THREE.MeshBasicMaterial({ color: col, transparent: true, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
  m.position.copy(at); m.position.y += 1.6; m.lookAt(cam.position); m.rotation.z = -0.9; scene.add(m);
  tween(0.35, k => { m.scale.setScalar(0.6 + k * 0.9); m.material.opacity = 1 - k; m.rotation.z += 0.08; }).then(() => scene.remove(m));
}
function screenOf(o, dy = 2.6) { const v = o.position.clone(); v.y += dy; v.project(cam); return { x: (v.x + 1) / 2 * innerWidth, y: (1 - v.y) / 2 * innerHeight }; }
function pop(o, text, color) { const r = screenOf(o), p = document.createElement('div'); p.className = 'pop'; p.textContent = text; p.style.color = color; p.style.left = (r.x - 40) + 'px'; p.style.top = r.y + 'px'; root.appendChild(p); setTimeout(() => p.remove(), 1000); }

// ── 鏡頭：跟著勇者（從塔中心往外看）；戰鬥時改側面 ──
const camGoal = { pos: new THREE.Vector3(0, 6, 0), look: new THREE.Vector3() };
let camMode = 'climb';
function camUpdate(dt) {
  if (camMode === 'climb') {
    // 從勇者斜後方（塔中心那側）看，前方的星階要看得到
    const hp = hero.position, a = Math.atan2(hp.x, hp.z), tan = new THREE.Vector3(Math.cos(a), 0, -Math.sin(a)), inw = new THREE.Vector3(-Math.sin(a), 0, -Math.cos(a));
    camGoal.pos.copy(hp).addScaledVector(tan, -6.5).addScaledVector(inw, 5.5); camGoal.pos.y = hp.y + 4.6;
    camGoal.look.copy(hp).addScaledVector(tan, 3.5); camGoal.look.y = hp.y + 1.6;
  } else if (camMode === 'battle') {
    const mid = HPOS.clone().add(GPOS).multiplyScalar(0.5);
    camGoal.pos.copy(mid).addScaledVector(toC, 8.5).add(new THREE.Vector3(0, 3.2, 0)); camGoal.look.copy(mid).add(new THREE.Vector3(0, 1.4, 0));
  } else if (camMode === 'menu') {
    const t = performance.now() / 9000; camGoal.pos.set(Math.sin(t) * 6, 9, Math.cos(t) * 6); camGoal.look.set(0, 13, 0);
  }
  const k = Math.min(1, dt * 3);
  cam.position.lerp(camGoal.pos, k);
  // 題目面板蓋住下半部時，把畫面往上推，勇者不會被擋住
  const off = PN.style.display === 'block' ? innerHeight * 0.2 : 0; cam.userData.off = (cam.userData.off ?? off) + (off - (cam.userData.off ?? off)) * k;
  cam.setViewOffset(innerWidth, innerHeight, 0, cam.userData.off, innerWidth, innerHeight);
  cam.userData.look = (cam.userData.look || camGoal.look.clone()).lerp(camGoal.look, k); cam.lookAt(cam.userData.look);
}

let running = false, last = 0, shake = 0;
function loop(now) {
  if (!running) return; requestAnimationFrame(loop);
  const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; const t = now / 1000;
  for (let i = TW.length - 1; i >= 0; i--) { const w = TW[i]; w.t += dt; const k = Math.min(1, w.t / w.dur); w.f(k); if (k >= 1) { TW.splice(i, 1); w.res(); } }
  for (let i = FX.length - 1; i >= 0; i--) { const b = FX[i], p = b.pts.geometry.attributes.position; b.life -= dt;
    b.v.forEach((v, k) => { v.y -= dt * 4; p.setXYZ(k, p.getX(k) + v.x * dt, p.getY(k) + v.y * dt, p.getZ(k) + v.z * dt); }); p.needsUpdate = true;
    b.pts.material.opacity = Math.max(0, b.life / b.max); if (b.life <= 0) { scene.remove(b.pts); FX.splice(i, 1); } }
  heroMix?.update(dt); cape.set(SV.cape); cape.update(Math.min(dt, 0.05));
  STEPS.forEach((s, i) => { s.g.position.y = s.y0 + Math.sin(t * 1.4 + i) * 0.08; s.star.material.opacity = s.lit ? 0.75 + Math.sin(t * 4 + i) * 0.2 : 0; });
  dust.rotation.y += dt * 0.03; beam.material.opacity = 0.06 + Math.sin(t * 0.8) * 0.02;
  const u = guard.userData;
  if (guard.visible) {
    u.body.position.y = Math.sin(t * 1.6) * 0.06; u.aura.material.opacity = 0.2 + Math.sin(t * 2) * 0.08;
    u.stars.forEach((s, i) => s.material.opacity = 0.6 + Math.sin(t * 3 + i) * 0.35);
    const a = u.capeGeo.attributes.position; for (let i = 0; i < a.count; i++) { const y = u.capeBase[i * 3 + 1]; a.setZ(i, u.capeBase[i * 3 + 2] - Math.sin(t * 2 + y * 2) * 0.08 * -y); } a.needsUpdate = true;
  }
  camUpdate(dt);
  if (shake > 0) { shake = Math.max(0, shake - dt * 2); cam.position.x += (Math.random() - .5) * shake; cam.position.y += (Math.random() - .5) * shake; }
  R.render(scene, cam);
}
function resize() { R.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); }
addEventListener('resize', resize);

// ════════ 題目 ════════
let PASSAGES = null;
async function passage(id) { try { PASSAGES ||= await window.QE.passages(); return PASSAGES[id] || ''; } catch { return ''; } }   // v439：文章讀不到也不會卡住
const usable = q => Array.isArray(q.options) && q.options.length >= 2 && q.options.map(String).includes(String(q.answer)) && !q.words;
async function bankOf(n) { return window.QE ? (await window.QE.loadBank(n)).filter(usable) : []; }
const used = new Set();
async function drawQ(n, k) {
  let qs = await window.QE.draw(k, { grade: n, ok: q => usable(q) && !used.has(q.id) });
  if (qs.length < k) qs = qs.concat((await bankOf(n)).filter(q => window.QE.subjOn(q.subj) && window.QE.weight(q) > 0 && !qs.includes(q)).sort(() => Math.random() - .5));   // v441：「不出」的範圍不拿來補
  if (!qs.length) throw window.QE.noBank();
  for (let i = 0, m = qs.length; qs.length < k; i++) qs.push(qs[i % m]);
  qs = qs.slice(0, k); qs.forEach(q => used.add(q.id)); return qs;
}

// 一題（點選項立即判定）。回傳 { ok } 或 { leave } 或 { ult }
function ask(q, { meta, hint, ult }) {
  return new Promise(async res => {
    const opts = [...q.options].map(String).sort(() => Math.random() - .5), ans = String(q.answer), t0 = performance.now();
    const pass = q.passage ? `<details><summary>📖 閱讀文章（點開）</summary>${esc(await passage(q.passage))}</details>` : '';
    PN.style.display = 'block';
    PN.innerHTML = `<div class="meta"><span>${meta}</span><span>${SUBJ[q.subj] || q.subj || ''}・${esc(q.unit || '')}</span></div>${pass}
      <div class="q">${esc(q.q)}${picHTML(q)}</div><div class="ch">${opts.map((o, i) => `<button data-i="${i}">${'①②③④⑤⑥'[i]} ${esc(o)}</button>`).join('')}</div>
      <div class="row">${ult ? '<button class="ult" data-u>✨ 必殺技</button>' : ''}${hint.left > 0 ? `<button class="ghost" data-h>💡 星光提示（剩 ${hint.left} 次）</button>` : ''}<button class="ghost" data-x>🚪 離開試煉</button></div>`;
    PN.querySelector('[data-x]').onclick = () => res({ leave: true });
    PN.querySelector('[data-u]')?.addEventListener('click', () => res({ ult: true }));
    PN.querySelector('[data-h]')?.addEventListener('click', e => {
      hint.left--; e.target.remove();
      [...PN.querySelectorAll('[data-i]')].filter(b => opts[+b.dataset.i] !== ans).sort(() => Math.random() - .5).slice(0, 2).forEach(b => { b.disabled = true; b.classList.add('gone'); });
    });
    PN.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
      const ok = opts[+b.dataset.i] === ans;
      PN.querySelectorAll('button').forEach(x => x.disabled = true);
      PN.querySelectorAll('[data-i]').forEach(x => { if (opts[+x.dataset.i] === ans) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      window.QE?.record(q, ok, performance.now() - t0, '星階試煉塔', opts[+b.dataset.i]);
      res({ ok });
    });
  });
}
function explain(q) {
  return new Promise(res => {
    const d = document.createElement('div'); d.className = 'exp';
    d.innerHTML = `<b>正確答案：${esc(q.answer)}</b><br>${esc(q.exp || q.hint || '')}<div class="row"><button class="gold">我懂了，繼續 ▶</button></div>`;
    PN.appendChild(d); d.querySelector('button').onclick = res; PN.scrollTop = PN.scrollHeight;
  });
}

// ════════ 樓層選單 ════════
const isCleared = n => SV.cleared.includes(n);
function nextFloor() { let n = startFloor(); while (n <= 12 && isCleared(n)) n++; return n; }
async function menu() {
  camMode = 'menu'; PN.style.display = 'none'; $('.bars').style.display = 'none'; guard.visible = false; hero.visible = false;
  $('.hd b').textContent = '星階試煉塔'; $('.hd small').textContent = '第 N 層出 N 年級的題目・輸了不扣任何東西'; $('.steps').innerHTML = '';
  const st = startFloor(), nx = nextFloor();
  const rows = [];
  for (let n = 12; n >= 1; n--) {
    const has = (await bankOf(n)).length >= 13;
    let cls = '', s = '', btn = '';
    if (!has) s = '🔒 星光尚未抵達（題庫準備中）';
    else if (n < st) { cls = 'done'; s = '✓ 免爬（已經會的年級）'; }
    else if (isCleared(n)) { cls = 'done'; s = '⭐ 已通過'; btn = `<button class="go ghost" data-f="${n}">再挑戰</button>`; }
    else if (n === nx) { cls = 'next'; s = '▶ 下一層'; btn = `<button class="go gold" data-f="${n}">挑戰</button>`; }
    else s = '🔒 先通過下面的樓層';
    rows.push(`<div class="fr ${cls}"><span class="n">${n}F</span><span class="g">${GNAME[n]}</span><span class="s">${s}</span>${btn}</div>`);
  }
  const best = SV.best;
  FL.innerHTML = `<h2>🌌 星階試煉塔</h2><div class="sub">你是 <b>${GNAME[gradeNow()]}</b>，從 <b>${st}F</b> 開始爬。<br>
    ${best ? `目前稱號：<b style="color:#ffe27a">越級勇者・${GNAME[best]}</b>　披風：${TIER(best).cape}` : '每層：5 道星階題 → 打倒星階守衛'}</div>
    ${rows.join('')}<div class="row"><button class="ghost" data-out>🏠 回到星落鎮</button></div>`;
  FL.style.display = 'block';
  FL.querySelector('[data-out]').onclick = close;
  FL.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { FL.style.display = 'none'; play(+b.dataset.f); });
}

// ════════ 一層的流程 ════════
async function play(n) {
  const info = await loadHero();
  paintFloor(n); tintGuard(guard, n); accent.color.set(TIER(n).glow);
  STEPS.forEach(s => { s.lit = false; s.rim.material.color.set(0x3a4060); });
  hero.visible = true; hero.position.copy(stepPos(0)); faceTo(hero, stepPos(1)); heroPlay('idle');
  guard.visible = true; guard.position.copy(GPOS); guard.lookAt(HPOS.x, GPOS.y, HPOS.z); guard.userData.body.rotation.set(0, 0, 0);
  camMode = 'climb'; cam.position.set(0, 4, 0);
  const hint = { left: 1 + (info.id === 'mage' ? 1 : 0) };
  const steps = () => { $('.steps').innerHTML = [0, 1, 2, 3, 4].map(i => `<i class="${STEPS[i].lit ? 'on' : ''}"></i>`).join(''); };
  $('.hd b').textContent = `${n}F・${GNAME[n]}`; $('.hd small').textContent = `${TIER(n).name}・星階題：答對一題登上一階`; steps();
  await say(`第 ${n} 層・${GNAME[n]}的試煉`, '答對 5 題，登上星階', 1800);

  // ── 第一段：5 道星階題 ──
  let lit = 0, pool = await bankTry(() => drawQ(n, 12)), qi = 0; if (!pool) return menu();   // v431：題庫沒下載到
  while (lit < 5) {
    if (qi >= pool.length) { pool = await bankTry(() => drawQ(n, 8)); qi = 0; if (!pool) return menu(); }
    const q = pool[qi++];
    const r = await ask(q, { meta: `⭐ 星階 ${lit + 1} / 5`, hint });
    if (r.leave) return menu();
    if (r.ok) {
      SFX.ok(); await wait(450);
      const s = STEPS[lit]; s.lit = true; s.rim.material.color.set(0xffe27a); SFX.step(lit); burst(s.g.position.clone().add(new THREE.Vector3(0, 0.5, 0)), 0xffe27a, 24, 3);
      lit++; steps(); PN.style.display = 'none';
      await jumpTo(stepPos(lit));
    } else { SFX.no(); await explain(q); }
  }
  // ── 走上守衛平台 ──
  PN.style.display = 'none';
  await jumpTo(HPOS); faceTo(hero, GPOS); heroPlay('idle');
  camMode = 'battle';
  SFX.boom(); shake = 0.6; burst(GPOS.clone().add(new THREE.Vector3(0, 2, 0)), TIER(n).glow, 50, 4);
  await say('「想再往上？先通過我這一關！」', `星階守衛・${GNAME[n]}`, 2200);
  const res = await battle(n, info, hint);
  if (res === 'leave') return menu();
  if (res === 'win') return victory(n);
  return defeat(n);
}
async function jumpTo(p) {
  const a = hero.position.clone(); faceTo(hero, p); heroPlay('run');
  const d = a.distanceTo(p);
  await tween(Math.max(0.5, d / 7), k => { const e = ease(k); hero.position.lerpVectors(a, p, e); hero.position.y = a.y + (p.y - a.y) * e + Math.sin(k * Math.PI) * 1.2; });
  heroPlay('idle');
}

// ── 第二段：星階守衛戰（8 題＋必殺） ──
async function battle(n, info, hint) {
  const qs = await bankTry(() => drawQ(n, 8)); if (!qs) return 'leave';
  const UNIT = 100, B = { ghp: UNIT * 7, gmax: UNIT * 7, hp: 100, en: 0, ult: false, combo: 0, dodge: info.id === 'assassin', i: 0, right: 0, wrong: 0 };
  const bars = () => {
    $('.bars').style.display = 'flex';
    $('.bh').innerHTML = `<b>${esc(info.name || '勇者')}</b>　HP ${Math.ceil(B.hp)}/100<div class="hp"><i style="width:${B.hp}%"></i></div><div class="en"><i style="width:${B.en}%"></i></div>`;
    $('.bg').innerHTML = `<b>星階守衛・${GNAME[n]}</b>　HP ${Math.max(0, Math.ceil(B.ghp))}/${B.gmax}<div class="hp"><i style="width:${Math.max(0, B.ghp) / B.gmax * 100}%"></i></div>`;
  };
  $('.hd small').textContent = `${TIER(n).name}・星階守衛戰：8 題內打倒守衛`; $('.steps').innerHTML = '';
  bars();
  while (true) {
    if (B.ghp <= 0) return 'win';
    if (B.hp <= 0 || B.i >= qs.length) return 'lose';
    const q = qs[B.i];
    const r = await ask(q, { meta: `⚔️ 第 ${B.i + 1} / ${qs.length} 題${B.combo >= 2 ? `　🔥 連對 ${B.combo}` : ''}`, hint, ult: B.en >= 100 && !B.ult });
    if (r.leave) return 'leave';
    if (r.ult) { await ultimate(info, B, bars); continue; }
    B.i++;
    if (r.ok) {
      B.right++; B.combo++; B.en = Math.min(100, B.en + 34); SFX.ok(); await wait(400); PN.style.display = 'none';
      let m = 1 + Math.min(0.32, (B.combo - 1) * 0.08);                                   // 連擊：越對越痛
      if (info.id === 'archer' && B.i === 1) { m *= 2; pop(hero, '先發制人！', '#9cf58a'); }   // 弓手：第一題 ×2
      if (info.id === 'berserker') m *= 1 + (1 - B.hp / 100) * 0.5;                        // 鬥士：越殘血越強
      await heroAttack(info, () => { const d = Math.round(UNIT * m * (0.92 + Math.random() * 0.16)); B.ghp -= d; pop(guard, '-' + d, '#ffe27a'); bars(); });
    } else {
      B.wrong++; B.combo = 0; SFX.no(); await wait(300);
      let d = 22; if (info.id === 'knight') d = 11;                                         // 騎士：受傷減半
      if (B.dodge) { B.dodge = false; d = 0; }                                              // 刺客：閃過一次
      await guardAttack(() => { if (d) { B.hp = Math.max(0, B.hp - d); pop(hero, '-' + d, '#ff6a6a'); SFX.hit(); } else pop(hero, '閃過！', '#b8a8ff'); bars(); });
      if (B.hp > 0) await explain(q);
    }
  }
}
async function heroAttack(info, hit) {
  const a = HPOS.clone(), toward = GPOS.clone().sub(HPOS).normalize(), b = GPOS.clone().addScaledVector(toward, -1.6);
  const ranged = ['mage', 'archer'].includes(info.id);
  const clip = info.act?.clip || 'slash';
  if (!ranged) { heroPlay('run'); await tween(0.25, k => hero.position.lerpVectors(a, b, ease(k))); }
  const dur = heroPlay(clip, true); if (heroAct) heroAct.timeScale = heroClips.jog ? 600 / Math.min(600, info.act?.delay || 380) : 1;   // 精緻版：打到的那一刻對準傷害
  await wait(Math.min(600, (info.act?.delay || 380) * (dur ? 1 : 0.5)));
  if (ranged) await bolt(hero.position.clone().add(new THREE.Vector3(0, 1.5, 0)), GPOS.clone().add(new THREE.Vector3(0, 1.8, 0)), info.id === 'mage' ? 0x7ce8ff : 0x9cf58a);
  slashFx(GPOS); SFX.hit(); hit(); flash(); shake = 0.25;
  await wait(380);
  if (!ranged) { heroPlay('run'); await tween(0.3, k => hero.position.lerpVectors(b, a, ease(k))); }
  hero.position.copy(a); faceTo(hero, GPOS); heroPlay('idle');
}
function bolt(from, to, col) { const s = glow(1.4, col, 1); s.position.copy(from); scene.add(s); return tween(0.3, k => s.position.lerpVectors(from, to, k)).then(() => { scene.remove(s); burst(to, col, 20, 3); }); }
function flash() {
  const u = guard.userData;
  if (u.mats) { u.mats.forEach(m => m.emissive?.set(0x9a9a9a)); setTimeout(() => u.mats.forEach(m => m.emissive?.copy(m.userData.e0)), 140); return; }
  u.armor.emissive.set(0xffffff); setTimeout(() => u.armor.emissive.set(0x0a1030), 140);
}
async function guardAttack(hit) {
  const u = guard.userData, a = GPOS.clone(), b = HPOS.clone().addScaledVector(HPOS.clone().sub(GPOS).normalize(), -1.8);
  await tween(0.35, k => { u.sword.rotation.x = -k * 2.2; u.body.rotation.x = -k * 0.18; });                       // 舉劍
  await tween(0.2, k => guard.position.lerpVectors(a, b, ease(k)));
  await tween(0.15, k => { u.sword.rotation.x = -2.2 + k * 3.4; u.body.rotation.x = -0.18 + k * 0.5; });                 // 劈下
  slashFx(HPOS, 0x9ae8ff); hit(); shake = 0.45;
  const heroGo = hero.position.clone(); await tween(0.12, k => { hero.position.copy(heroGo).addScaledVector(HPOS.clone().sub(GPOS).normalize(), Math.sin(k * Math.PI) * 0.4); });
  await tween(0.35, k => { guard.position.lerpVectors(b, a, ease(k)); u.sword.rotation.x = 1.2 * (1 - k); u.body.rotation.x = 0.32 * (1 - k); });
  u.sword.rotation.x = 0; u.body.rotation.x = 0;
}
async function ultimate(info, B, bars) {
  B.ult = true; B.en = 0; bars(); PN.style.display = 'none';
  await say(`✨ ${info.ult || '裂天斬'}！`, '', 1100);
  heroPlay(info.act?.clip || 'slash', true);
  const col = TIER(1).glow;
  for (let i = 0; i < 7; i++) {                              // 星光從天窗墜落
    const s = glow(2.2, i % 2 ? 0xffe27a : col, 1), to = GPOS.clone().add(new THREE.Vector3((Math.random() - .5) * 1.6, 1.5, (Math.random() - .5) * 1.6)), from = to.clone().add(new THREE.Vector3(0, 18, 0));
    s.position.copy(from); scene.add(s);
    tween(0.45, k => s.position.lerpVectors(from, to, k * k)).then(() => { scene.remove(s); burst(to, 0xffe27a, 18, 4); SFX.hit(); shake = 0.5; flash(); });
    await wait(130);
  }
  await wait(500);
  const d = Math.round(240 * (0.95 + Math.random() * 0.1)); B.ghp -= d; pop(guard, '-' + d, '#9ae8ff'); bars();
  await wait(600); heroPlay('idle');
}

// ── 結算 ──
async function victory(n) {
  SFX.win(); $('.bars').style.display = 'none';
  const u = guard.userData;
  await tween(0.6, k => { guard.scale.setScalar(1 + k * 0.15); u.aura.material.opacity = 0.25 + k; });
  for (let i = 0; i < 4; i++) burst(GPOS.clone().add(new THREE.Vector3(0, 0.6 + i * 0.7, 0)), i % 2 ? 0xffe27a : TIER(n).glow, 40, 5);
  guard.visible = false; guard.scale.setScalar(1);
  const first = !isCleared(n);
  let exp = 10, lines = [];
  if (first) {
    SV.cleared.push(n); exp = 40 + n * 20;
    if (n > SV.best) { SV.best = n; lines.push(`🏅 稱號「<b style="color:#ffe27a">越級勇者・${GNAME[n]}</b>」`); }
    const topCape = TIER(Math.max(...SV.cleared)).cape;   // 披風看「通關過的最高層」，不會越打越退
    if (SV.cape !== topCape) { SV.cape = topCape; lines.push(`🧣 獲得 ${topCape}（已穿在身上）`); }
    lines.push(`🗺️ 星紋碎片線索：${CLUE[n]}`);
    try { const { addToBag } = await import('../資料/材料掉落.js'); addToBag([['星落星核', 1]]); lines.push('🌟 獲得 <b style="color:#ffe27a">星落星核</b> ×1（到鍛造坊合成星塵原石）'); } catch {}   // 2026-12-23：每層第一次通關送 1 個
    save();
  }
  const up = window.__HEROSEL?.gainExp?.(exp);
  lines.unshift(`✨ 經驗 +${exp}${up ? '　<b style="color:#7cffb0">升級了！</b>' : ''}${first ? '' : '（重複挑戰）'}`);
  const nx = nextFloor(), canUp = nx <= 12 && (await bankOf(nx)).length >= 13 && nx === n + 1;
  heroPlay('idle');
  return new Promise(res => {
    PN.style.display = 'block';
    PN.innerHTML = `<div class="res"><h2>🏆 ${n}F 通過！</h2>${lines.join('<br>')}</div>
      <div class="row">${canUp ? `<button class="gold" data-up>⬆️ 繼續往上：${nx}F</button>` : ''}<button class="ghost" data-m>🗼 樓層選單</button><button class="ghost" data-o>🏠 回到星落鎮</button></div>`;
    PN.querySelector('[data-up]')?.addEventListener('click', () => { res(); play(nx); });
    PN.querySelector('[data-m]').onclick = () => { res(); menu(); };
    PN.querySelector('[data-o]').onclick = () => { res(); close(); };
  });
}
function defeat(n) {
  $('.bars').style.display = 'none';
  return new Promise(res => {
    PN.style.display = 'block';
    PN.innerHTML = `<div class="res"><h2>💫 差一點點！</h2>守衛還站著……不過<b>不扣任何東西</b>。<br>答錯的題目已記進錯題本，之後會更常出現，練熟再來！</div>
      <div class="row"><button class="gold" data-r>🔁 再挑戰 ${n}F</button><button class="ghost" data-m>🗼 樓層選單</button></div>`;
    PN.querySelector('[data-r]').onclick = () => { res(); play(n); };
    PN.querySelector('[data-m]').onclick = () => { res(); menu(); };
  });
}

// ════════ 開／關 ════════
function open() {
  if (!window.QE) { G?.toast?.('題庫還沒載入，等一下再試'); return; }
  root.style.display = 'block'; resize();
  if (!running) { running = true; last = performance.now(); requestAnimationFrame(loop); }
  root.style.opacity = 0; root.style.transition = 'opacity .5s'; requestAnimationFrame(() => root.style.opacity = 1);
  loadHero(); menu();
}
function close() {
  root.style.display = 'none'; running = false; PN.style.display = 'none'; FL.style.display = 'none';
  G?.toast?.('🌌 你從星門走了出來。');
}
const TOWER = { open, close, play, menu, SV, reset: () => { SV.cleared = []; SV.best = 0; delete SV.cape; save(); } };
window.__TOWER = TOWER; TOWER._dbg = { guard, hero, cam: m => { camMode = m; }, HPOS, GPOS };   // 測試用
export default TOWER;
