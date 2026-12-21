// ════════ 勇者殿堂（開場選角）＋各勇者的攻擊方式 ════════
// 一打開遊戲：6 位勇者站在舞台上，介紹故事背景與能力 → 選一位進入世界
// 等級／經驗每位勇者各自分開（新角色從 Lv 1 開始），金幣全部勇者共用（主程式的 stardust3d-progress-v1）
// 選角存檔用獨立 key（stardust3d-heroes-v1），不碰正式存檔
// 之後在勇者之泉、H 鍵、左上角名牌都能回到殿堂換人
// 依賴主程式 window.__G：scene、P、ground、BOXES、CIRCS、TICKS、ACTS、toast、DUMMIES、wearOutfit、setAttack、getGold
import * as THREE from 'three';
import { GLTFLoader } from '../模型/three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../模型/three/examples/jsm/libs/meshopt_decoder.module.js';

const G = window.__G;
const { scene, P, ground, TICKS, ACTS, toast } = G;

// ── 勇者資料 ──
// atk：clip＝攻擊動作、delay＝出手到命中(ms)、end＝提早收招(ms)、from＝從動作第幾秒開始
//      melee＝近戰判定 {r 距離, a 角度}；bolt＝飛行彈 {color, speed, life}；hits＝連打的多次命中時間；crit＝爆擊率
const HEROES = [
  { id: 'sword', name: '星焰劍士', role: '平衡型', icon: '⚔️', color: '#3a6fd8', f: '勇者_動作',
    hp: 100, atk: 100, def: 100, spd: 100, atkType: '揮劍・近戰',
    story: '在星落鎮長大的少年。某天夜裡，勇者之泉的星光選中了他手中的劍，從此他立誓要找回墜落各地的星塵。',
    skills: ['星焰斬：向前揮劍，近距離扇形攻擊', '沒有短板，最適合第一次冒險', '可以換裝（Q 鍵），外觀隨裝備改變'],
    act: { clip: 'slash', delay: 380, melee: { r: 3, a: 1.2 } } },
  { id: 'mage', name: '星辰法師', role: '遠程範圍', icon: '🔮', color: '#7a4ad8', f: '星辰法師_動作',
    hp: 70, atk: 140, def: 55, spd: 90, atkType: '施法・遠程',
    story: '星辰觀測塔最年輕的觀星師，聽得懂星座的低語。他把夜空的星光凝聚在法杖上，化成追蹤敵人的星光彈。',
    skills: ['星光彈：自動瞄準前方 16 公尺內的敵人', '攻擊力全隊最高', '血量與防禦最低，被近身很危險'],
    act: { clip: 'cast_a_spell', delay: 650, bolt: { color: 0x7ce8ff, speed: 26, life: 0.75 } } },
  { id: 'knight', name: '鋼盾騎士', role: '坦克', icon: '🛡️', color: '#5f7d99', f: '鋼盾騎士_動作',
    hp: 150, atk: 80, def: 160, spd: 75, atkType: '重劈・近戰',
    story: '北門守備隊長之子，從小背著比自己還高的大盾練習。他發誓，任何襲向小鎮的災厄都要先通過他這面盾。',
    skills: ['盾錘重擊：出手較慢但範圍大', '正面受到的傷害減半（戰鬥系統上線後生效）', 'HP 與防禦全隊最高'],
    act: { clip: 'chop', delay: 1250, end: 1800, melee: { r: 3.2, a: 1.3 } } },
  { id: 'assassin', name: '月影刺客', role: '爆擊', icon: '🗡️', color: '#6a3a8a', f: '月影刺客_動作',
    hp: 75, atk: 115, def: 60, spd: 140, atkType: '連打・近戰',
    story: '稀有商人夜鴉從遠方帶回來的孤兒，沒人知道他的本名。他只在月光下行動，雙刀出手時，對手往往還沒看見。',
    skills: ['月影雙刃：一次攻擊連打兩下', '爆擊率 30%，爆擊傷害 ×2', '移動速度全隊最快'],
    act: { clip: 'box_02', delay: 350, end: 1500, hits: [350, 750], crit: 0.3, melee: { r: 2.6, a: 1.0 } } },
  { id: 'archer', name: '疾風弓手', role: '遠程單體', icon: '🏹', color: '#2a8a5a', f: '疾風弓手_動作',
    hp: 85, atk: 105, def: 70, spd: 120, atkType: '射擊・遠程',
    story: '在晨星草原長大的獵人，能聽見風往哪裡吹。百步之外的目標，他只要拉一次弓就夠了。',
    skills: ['疾風箭：射程最遠（22 公尺）、飛得最快', '自動瞄準前方的敵人', '速度快，適合邊跑邊打'],
    act: { clip: 'shoot', from: 5.0, delay: 700, end: 1300, bolt: { color: 0x9cf58a, speed: 40, life: 0.6, arrow: true } } },
  { id: 'berserker', name: '狂焰鬥士', role: '高攻', icon: '🪓', color: '#c53030', f: '狂焰鬥士_動作',
    hp: 130, atk: 150, def: 80, spd: 85, atkType: '重劈・近戰',
    story: '來自火山部落的戰士，體內流著火焰之血。雙斧揮下時連地面都會發燙，受的傷越重，火焰就燒得越旺。',
    skills: ['烈焰雙斧：攻擊範圍最大的近戰', '血量越少攻擊越高（戰鬥系統上線後生效）', '攻擊力與法師並列最高'],
    act: { clip: 'chop', delay: 1250, end: 1800, melee: { r: 3.6, a: 1.6 } } },
];
// 模型原本的正面方向：劍士（舊模型）朝 -Z＝'N'；Tripo 新做的 5 位朝 +X＝'E'
for (const h of HEROES) h.front = h.id === 'sword' ? 'N' : 'E';
const FRONT_YAW = { S: 0, E: Math.PI / 2, N: Math.PI, W: -Math.PI / 2 };
const byId = id => HEROES.find(h => h.id === id);

// ── 存檔：目前勇者＋每位勇者各自的等級／經驗 ──
const KEY = 'stardust3d-heroes-v1';
let S; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { S = {}; }
S.cur = byId(S.cur) ? S.cur : 'sword'; S.lv ||= {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const prog = id => (S.lv[id] ||= { lv: 1, exp: 0 });
const needExp = lv => lv * 50;
const stat = (h, k) => Math.round(h[k] * (1 + 0.06 * (prog(h.id).lv - 1)));   // 每升 1 級，四項數值 +6%
const played = id => { const p = prog(id); return p.lv > 1 || p.exp > 0; };
function gainExp(n) {
  const p = prog(S.cur); p.exp += n; let up = false;
  while (p.lv < 99 && p.exp >= needExp(p.lv)) { p.exp -= needExp(p.lv); p.lv++; up = true; }
  save(); chip(); return up;
}

// ── 命中：算傷害（含爆擊）、給經驗 ──
function onHit(h) {
  const crit = h.act.crit && Math.random() < h.act.crit;
  const dmg = Math.round(stat(h, 'atk') * (0.9 + Math.random() * 0.2) * (crit ? 2 : 1));
  const up = gainExp(10);
  toast(up ? `🎉 ${h.name} 升到 Lv ${prog(h.id).lv}！` : `${crit ? '💥 爆擊！' : h.icon + ' 命中！'}-${dmg}　EXP +10`);
}
// 近戰：距離＋角度內的稻草人
function melee(h) {
  const { r, a: arc } = h.act.melee; let hit = false;
  for (const d of G.DUMMIES) {
    const dx = d.x - P.x, dz = d.z - P.z; if (Math.hypot(dx, dz) > r) continue;
    let a = Math.atan2(dx, dz) - P.yaw; a = Math.atan2(Math.sin(a), Math.cos(a));
    if (Math.abs(a) < arc) { d.wob = 1; hit = true; }
  }
  if (hit) onHit(h);
}

// ── 飛行彈（法師星光彈、弓手疾風箭）：自動瞄準前方 ±35° 的稻草人 ──
const BOLTS = [];
const coreGeo = new THREE.SphereGeometry(0.22, 14, 10), haloGeo = new THREE.SphereGeometry(0.5, 14, 10);
const arrowGeo = new THREE.CylinderGeometry(0.035, 0.035, 1.1, 6).rotateX(Math.PI / 2);
const tipGeo = new THREE.ConeGeometry(0.09, 0.26, 8).rotateX(Math.PI / 2).translate(0, 0, 0.65);
function fireBolt(h) {
  const B = h.act.bolt, range = B.speed * B.life;
  const o = new THREE.Vector3(P.x + Math.sin(P.yaw) * 0.9, P.y + 1.6, P.z + Math.cos(P.yaw) * 0.9);
  let dir = new THREE.Vector3(Math.sin(P.yaw), 0, Math.cos(P.yaw)), best = range;
  for (const d of G.DUMMIES) {
    const dx = d.x - P.x, dz = d.z - P.z, dist = Math.hypot(dx, dz);
    let a = Math.atan2(dx, dz) - P.yaw; a = Math.atan2(Math.sin(a), Math.cos(a));
    if (dist < best && Math.abs(a) < 0.6) { best = dist; dir.set(d.x - o.x, ground(d.x, d.z) + 1.6 - o.y, d.z - o.z).normalize(); }
  }
  const g = new THREE.Group(), glow = new THREE.MeshBasicMaterial({ color: B.color, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false });
  if (B.arrow) { g.add(new THREE.Mesh(arrowGeo, new THREE.MeshLambertMaterial({ color: 0xc9a227 })), new THREE.Mesh(tipGeo, new THREE.MeshBasicMaterial({ color: B.color }))); g.add(new THREE.Mesh(haloGeo, glow)); g.children[2].scale.set(0.4, 0.4, 1.6); }
  else g.add(new THREE.Mesh(coreGeo, new THREE.MeshBasicMaterial({ color: 0xe8fdff })), new THREE.Mesh(haloGeo, glow));
  g.add(new THREE.PointLight(B.color, 4, 7)); g.position.copy(o); g.lookAt(o.clone().add(dir)); scene.add(g);
  BOLTS.push({ g, h, glow, v: dir.multiplyScalar(B.speed), life: B.life, boom: 0 });
}
function hitWorld(p) {
  if (p.y < ground(p.x, p.z) + 0.05) return true;
  for (const b of G.BOXES || []) if (p.x > b.x0 && p.x < b.x1 && p.z > b.z0 && p.z < b.z1 && p.y < (b.y0 || 0) + 12) return true;
  for (const c of G.CIRCS || []) if (c.r > 0 && Math.hypot(p.x - c.x, p.z - c.z) < c.r && p.y < 8) return true;
  return false;
}
TICKS.push((t, dt) => {
  for (let i = BOLTS.length - 1; i >= 0; i--) {
    const B = BOLTS[i];
    if (B.boom > 0) {   // 命中後的光爆：放大、變淡
      B.boom -= dt; const k = 1 - B.boom / 0.3; B.g.scale.setScalar(1 + k * 2.5); B.glow.opacity = 0.45 * (1 - k);
      if (B.boom <= 0) { scene.remove(B.g); BOLTS.splice(i, 1); } continue;
    }
    B.g.position.addScaledVector(B.v, dt); B.life -= dt;
    const p = B.g.position; let hit = null;
    for (const d of G.DUMMIES) if (Math.hypot(p.x - d.x, p.z - d.z) < 0.9 && Math.abs(p.y - (ground(d.x, d.z) + 1.6)) < 1.4) { hit = d; break; }
    if (hit) { hit.wob = 1; onHit(B.h); B.boom = 0.3; continue; }
    if (hitWorld(p) || B.life <= 0) B.boom = 0.3;
  }
  // 攻擊鈕文字（弓箭.js 每幀會改回「揮劍」，這裡在它之後跑）
  const btn = document.getElementById('slash'), wl = (window.__ATK_LABELS || {})[window.__SHOP?.equipped];
  const want = { mage: '✨ 施法', archer: '🏹 射箭', knight: '🛡 重擊', assassin: '🗡 連打', berserker: '🪓 重劈' }[S.cur];
  if (btn && want && !wl && btn.textContent !== want) btn.textContent = want;
});

// ── 換勇者（進入世界時套用）──
function apply(id) {
  const h = byId(id); S.cur = id; save();
  window.__heroLock = id !== 'sword';
  const ob = document.getElementById('outfit'); if (ob) ob.style.display = id === 'sword' ? '' : 'none';
  if (id === 'sword') G.wearOutfit(+(localStorage.getItem('stardust3d-outfit') || 0), false);
  else G.wearOutfit(0, false, { f: h.f, name: h.name, front: h.front });
  const A = h.act;
  G.setAttack({ clip: A.clip, delay: A.delay, end: A.end, from: A.from,
    hit: () => { if (A.bolt) fireBolt(h); else { melee(h); for (const t of (A.hits || []).slice(1)) setTimeout(() => melee(h), t - A.delay); } } });
  P.spd = h.spd / 100 * 0.15 + 0.85;   // 速度差距放小，避免慢的角色難操作
  chip();
}

// ════════ 勇者殿堂（開場畫面）════════
const css = document.createElement('style');
css.textContent = `
#heroChip{position:fixed;left:14px;top:140px;z-index:50;padding:7px 14px;border:2px solid #c9a227;border-radius:20px;background:#16204aE0;color:#fff;font:bold 15px 'Microsoft JhengHei',sans-serif;cursor:pointer}
#heroChip b{color:#ffe27a}
#hall{position:fixed;inset:0;z-index:300;display:none;overflow:hidden;font-family:'Microsoft JhengHei','PingFang TC',sans-serif;color:#fff;
  background:radial-gradient(ellipse 60% 45% at 28% 38%,#3b4fae55 0%,transparent 70%),radial-gradient(ellipse 50% 40% at 80% 18%,#7a3fae44 0%,transparent 70%),
  radial-gradient(ellipse 70% 30% at 50% 100%,#c9a22722 0%,transparent 70%),linear-gradient(#0a0f2c 0%,#121a46 45%,#0b1030 100%)}
#hall canvas{position:absolute;inset:0;width:100%;height:100%}
#hall::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 40% 45%,transparent 55%,#04061499 100%)}
#hall .top{position:absolute;left:0;right:0;top:14px;text-align:center;pointer-events:none;z-index:2}
#hall .top b{display:block;font-size:40px;letter-spacing:12px;font-weight:900;background:linear-gradient(#fff6c8,#ffd45a 50%,#c98a1a);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 14px #ffcf4a66) drop-shadow(0 3px 4px #000c)}
#hall .top span{display:inline-block;margin-top:2px;font-size:15px;letter-spacing:3px;color:#cfd8ff;opacity:.9}
#hall .top span::before,#hall .top span::after{content:"";display:inline-block;width:46px;height:1px;margin:0 12px;vertical-align:middle;background:linear-gradient(90deg,transparent,#c9a227)}
#hall .top span::after{background:linear-gradient(90deg,#c9a227,transparent)}
#hall .gold{position:absolute;left:20px;top:22px;z-index:2;font-size:16px;font-weight:bold;color:#ffe27a;background:#0a0f2ccc;border:1px solid #c9a22788;border-radius:20px;padding:6px 14px}
#hall .back{position:absolute;right:20px;top:20px;z-index:3;padding:8px 16px;border-radius:20px;border:2px solid #c9a227;background:#16204aD9;color:#ffe27a;font:bold 15px 'Microsoft JhengHei',sans-serif;cursor:pointer;display:none}
#hall .info{position:absolute;right:22px;top:96px;bottom:112px;width:min(380px,34vw);overflow:auto;z-index:2;color:#e8ecf8;padding:18px 20px 16px;border-radius:18px;
  background:linear-gradient(160deg,#1c2a66e6,#0d1434f2 60%);border:1.5px solid #c9a227cc;box-shadow:0 0 0 4px #c9a22714,0 14px 44px #000b,inset 0 0 30px #5a7cff14;backdrop-filter:blur(6px);scrollbar-width:thin;scrollbar-color:#c9a22766 transparent}
#hall .info::before{content:"";position:absolute;left:18px;right:18px;top:0;height:2px;background:linear-gradient(90deg,transparent,#ffe27a,transparent)}
#hall .nm{font-size:27px;font-weight:900;letter-spacing:2px;color:#fff;text-shadow:0 0 12px var(--c,#5a7cff)}
#hall .tg{display:inline-block;font-size:13px;color:#fff;border-radius:8px;padding:2px 10px;margin:6px 6px 0 0;border:1px solid #ffffff33}
#hall .lv{margin-top:10px;font-size:16px;color:#ffe27a;font-weight:bold}
#hall .lv small{font-size:13px;color:#9fb0e0;font-weight:normal;margin-left:6px}
#hall .ex{height:6px;background:#ffffff1a;border-radius:4px;margin:6px 0 3px;overflow:hidden}
#hall .ex i{display:block;height:100%;background:linear-gradient(90deg,#c9a227,#ffe27a);box-shadow:0 0 8px #ffe27a}
#hall .exn{font-size:12.5px;color:#8f9cc8}
#hall h4{margin:15px 0 7px;color:#ffe27a;font-size:15.5px;letter-spacing:2px;display:flex;align-items:center;gap:8px}
#hall h4::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,#c9a22788,transparent)}
#hall .story{font-size:14.5px;line-height:1.75;color:#cfd6ee}
#hall ul{margin:0;padding-left:18px;font-size:14.5px;line-height:1.75;color:#e2e7f6}
#hall li::marker{color:#c9a227}
#hall .row{display:flex;align-items:center;gap:10px;margin:6px 0;font-size:14px}
#hall .row span{width:36px;color:#aab6dc}
#hall .bar{flex:1;height:9px;background:#ffffff14;border-radius:5px;overflow:hidden}
#hall .bar i{display:block;height:100%;border-radius:5px;transition:width .4s}
#hall .row em{width:36px;text-align:right;font-style:normal;color:#fff;font-weight:bold}
#hall .go{display:block;width:100%;margin-top:16px;padding:13px;border:none;border-radius:14px;font:bold 19px 'Microsoft JhengHei',sans-serif;letter-spacing:1px;cursor:pointer;
  background:linear-gradient(#fff0a0,#ffc93a 45%,#e8901a);color:#4a2a00;box-shadow:0 4px 0 #9a5a00,0 0 22px #ffb83a66;animation:goGlow 2.2s ease-in-out infinite}
#hall .go{position:sticky;bottom:0;z-index:1}
#hall .go:active{transform:translateY(3px);box-shadow:0 1px 0 #9a5a00}
@keyframes goGlow{50%{box-shadow:0 4px 0 #9a5a00,0 0 34px #ffcf4aaa}}
#hall .note{font-size:12.5px;color:#8f9cc8;margin-top:9px;text-align:center}
#hall .tabs{position:absolute;left:0;right:0;bottom:20px;z-index:2;display:flex;justify-content:center;gap:10px;flex-wrap:wrap;padding:0 12px}
#hall .tab{position:relative;min-width:112px;padding:9px 12px 7px;border-radius:12px;border:1.5px solid #ffffff2a;background:linear-gradient(#1a2558dd,#0b1030ee);color:#dfe5f7;cursor:pointer;font:bold 15px 'Microsoft JhengHei',sans-serif;text-align:center;overflow:hidden;transition:transform .15s}
#hall .tab::before{content:"";position:absolute;left:0;right:0;top:0;height:3px;background:var(--c)}
#hall .tab:hover{transform:translateY(-3px)}
#hall .tab small{display:block;font-weight:normal;font-size:12.5px;opacity:.75}
#hall .tab.on{border-color:#ffe27a;color:#fff;background:linear-gradient(#2a3a88,#141c4a);box-shadow:0 0 16px #ffcf4a77;transform:translateY(-4px)}
#hall .arr{position:absolute;z-index:2;width:50px;height:50px;margin-top:-25px;border-radius:50%;border:1.5px solid #c9a22799;background:#0a0f2cb0;color:#ffe27a;font-size:20px;cursor:pointer;transition:background .15s}
#hall .arr:hover{background:#c9a22755}
#hall .load{position:absolute;left:0;right:0;top:46%;text-align:center;font-size:18px;color:#ffe27a}
@media (max-width:820px){
  #hall .info{left:10px;right:10px;width:auto;top:auto;bottom:88px;max-height:40vh;padding:12px 14px}
  #hall .nm{font-size:22px} #hall .top b{font-size:27px;letter-spacing:6px} #hall .top span::before,#hall .top span::after{width:20px;margin:0 6px}
  #hall .note{display:none} #hall .go{font-size:17px;padding:11px;margin-top:12px}
  #hall .tabs{gap:6px;bottom:14px} #hall .tab{min-width:0;padding:7px 8px 5px;font-size:13px}
  #hall .gold{top:auto;bottom:auto;font-size:13px;padding:4px 10px;top:72px}
}`;
document.head.appendChild(css);
const chipEl = document.createElement('div'); chipEl.id = 'heroChip'; document.body.appendChild(chipEl);
function chip() { const h = byId(S.cur); chipEl.innerHTML = `${h.icon} <b>${h.name}</b> Lv ${prog(h.id).lv}　👥 勇者殿堂（H）`; }
chipEl.onclick = () => openHall(true);

const hall = document.createElement('div'); hall.id = 'hall';
hall.innerHTML = `<canvas></canvas><div class="top"><b>星塵勇者</b><span>選擇你的勇者，踏上星落鎮的冒險</span></div>
  <div class="gold"></div><button class="back">✕ 返回遊戲</button>
  <button class="arr">◀</button><button class="arr ar">▶</button>
  <div class="info"></div><div class="tabs"></div><div class="load">✨ 勇者們集合中…</div>`;
document.body.appendChild(hall);
const $ = s => hall.querySelector(s);

// 殿堂自己的 3D 舞台（獨立 renderer；關掉殿堂就停止繪製）
const cv = $('canvas'), R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.outputColorSpace = THREE.SRGBColorSpace; R.shadowMap.enabled = true;
const S3 = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, 0.1, 200);
S3.add(new THREE.HemisphereLight(0xcfd8ff, 0x2a2440, 1.6));
const key = new THREE.DirectionalLight(0xfff2d8, 2.4); key.position.set(4, 9, 8); key.castShadow = true;
key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -12, right: 12, top: 8, bottom: -6 }); S3.add(key);
const rim = new THREE.DirectionalLight(0x7ca8ff, 1.4); rim.position.set(-6, 5, -8); S3.add(rim);
// 舞台：星紋符文石台（畫布貼圖）＋遠處星點＋選中勇者的光柱與上升星粒
S3.fog = new THREE.Fog(0x0b1030, 13, 30);
function runeTex() {
  const c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d'), m = 512;
  const g = x.createRadialGradient(m, m, 40, m, m, 512); g.addColorStop(0, '#26346e'); g.addColorStop(0.7, '#141c44'); g.addColorStop(1, '#0a0f2a');
  x.fillStyle = g; x.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(255,255,255,${Math.random() * 0.05})`; x.fillRect(Math.random() * 1024, Math.random() * 1024, 2 + Math.random() * 6, 2 + Math.random() * 6); }   // 石面雜點
  x.strokeStyle = '#000a'; x.lineWidth = 2;   // 石板縫
  for (const r of [190, 330, 460]) { x.beginPath(); x.arc(m, m, r, 0, 7); x.stroke(); }
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; x.beginPath(); x.moveTo(m + Math.cos(a) * 190, m + Math.sin(a) * 190); x.lineTo(m + Math.cos(a) * 460, m + Math.sin(a) * 460); x.stroke(); }
  x.strokeStyle = '#e8c04a'; x.shadowColor = '#ffd45a'; x.shadowBlur = 14;   // 發光金紋
  for (const [r, w] of [[500, 5], [484, 2], [350, 2], [180, 3]]) { x.lineWidth = w; x.beginPath(); x.arc(m, m, r, 0, 7); x.stroke(); }
  x.lineWidth = 2.5; x.beginPath();   // 八芒星
  for (let i = 0; i <= 16; i++) { const a = i / 16 * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 70 : 175; x.lineTo(m + Math.cos(a) * r, m + Math.sin(a) * r); }
  x.stroke();
  x.font = 'bold 30px serif'; x.fillStyle = '#e8c04a'; x.textAlign = 'center'; x.textBaseline = 'middle';
  const RUNE = '✦✧◇✶✷✸✹✺';
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; x.save(); x.translate(m + Math.cos(a) * 418, m + Math.sin(a) * 418); x.rotate(a + Math.PI / 2); x.fillText(RUNE[i % RUNE.length], 0, 0); x.restore(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const RT = runeTex();
const DOT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, '#fff'); g.addColorStop(0.25, '#fff8'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
const stage = new THREE.Mesh(new THREE.CircleGeometry(13, 96), new THREE.MeshStandardMaterial({ map: RT, emissiveMap: RT, emissive: 0x6a5420, emissiveIntensity: 0.9, roughness: 0.75, metalness: 0.15 }));
stage.rotation.x = -Math.PI / 2; stage.position.set(0, 0, 1); stage.receiveShadow = true; S3.add(stage);
{ const pts = []; for (let i = 0; i < 700; i++) { const a = (Math.random() - 0.5) * 2.6, r = 24 + Math.random() * 40; pts.push(Math.sin(a) * r, -2 + Math.random() * 36, 6 - Math.cos(a) * r); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  S3.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xfff2c0, size: 0.5, map: DOT, transparent: true, depthWrite: false, fog: false }))); }
// 選中勇者腳下的光圈（雙圈）
const halo = new THREE.Group();
halo.add(new THREE.Mesh(new THREE.RingGeometry(1.0, 1.16, 64), new THREE.MeshBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 0.9, side: THREE.DoubleSide })));
halo.add(new THREE.Mesh(new THREE.RingGeometry(1.32, 1.38, 64), new THREE.MeshBasicMaterial({ color: 0x7ce8ff, transparent: true, opacity: 0.6, side: THREE.DoubleSide })));
halo.rotation.x = -Math.PI / 2; halo.position.y = 0.03; S3.add(halo);
// 光柱：由下往上漸淡
const beamTex = (() => { const c = document.createElement('canvas'); c.width = 4; c.height = 128; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, '#fff0b000'); g.addColorStop(0.7, '#ffe27a10'); g.addColorStop(1, '#ffe27a55'); x.fillStyle = g; x.fillRect(0, 0, 4, 128); return new THREE.CanvasTexture(c); })();
const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.2, 6, 40, 1, true), new THREE.MeshBasicMaterial({ map: beamTex, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
beam.position.y = 3; S3.add(beam);
// 上升星粒
const SPK = 60, spkPos = new Float32Array(SPK * 3), spkSeed = [];
for (let i = 0; i < SPK; i++) spkSeed.push({ a: Math.random() * 7, r: 0.5 + Math.random() * 0.9, y: Math.random() * 4, v: 0.3 + Math.random() * 0.6 });
const spkGeo = new THREE.BufferGeometry(); spkGeo.setAttribute('position', new THREE.BufferAttribute(spkPos, 3));
const sparks = new THREE.Points(spkGeo, new THREE.PointsMaterial({ color: 0xffeaa0, size: 0.12, map: DOT, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
S3.add(sparks);
const spot = new THREE.SpotLight(0xfff0c8, 40, 14, 0.45, 0.5); spot.position.set(0, 9, 2); S3.add(spot, spot.target);

const CAM_POS = new THREE.Vector3(0, 3, 9), CAM_LOOK = new THREE.Vector3(0, 1.4, 0);
// 6 位勇者站成半圓、全部面向圓心 F；鏡頭從圓心往選中的勇者靠近，旁邊的人不會擋到
const F = new THREE.Vector3(0, 0, 6), RAD = 8.5;
const slots = HEROES.map((h, i) => { const th = (i - 2.5) * 0.42; return { h, x: F.x + Math.sin(th) * RAD, z: F.z - Math.cos(th) * RAD, g: null, mixer: null, act: {}, cur: null }; });
let sel = Math.max(0, HEROES.findIndex(h => h.id === S.cur)), loaded = 0;

const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
let started = false;
function loadStage() {
  if (started) return; started = true;
  slots.forEach(s => loader.load(`../模型/角色/${encodeURIComponent(s.h.f)}.glb`, gl => {
    const m = gl.scene; m.rotation.y = -FRONT_YAW[s.h.front || 'N'];   // 依模型原本的正面方向，轉成面對 +Z（鏡頭）
    let bb = new THREE.Box3().setFromObject(m); m.scale.setScalar(2.6 / bb.getSize(new THREE.Vector3()).y); m.updateMatrixWorld(true);
    bb = new THREE.Box3().setFromObject(m); const c = bb.getCenter(new THREE.Vector3()); m.position.set(-c.x, -bb.min.y, -c.z);
    s.mats = []; m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.userData.slot = s; (Array.isArray(o.material) ? o.material : [o.material]).forEach(mt => { if (mt.color && !s.mats.includes(mt)) { mt.userData.c0 = mt.color.clone(); s.mats.push(mt); } }); } });
    const g = new THREE.Group(); g.add(m); g.position.set(s.x, 0, s.z); g.rotation.y = Math.atan2(F.x - s.x, F.z - s.z); S3.add(g); s.g = g;
    m.traverse(o => { if (!s.hip && o.isBone && /hip|pelvis/i.test(o.name)) s.hip = o; });   // 鎖住臀部水平位置，避免動作把人帶離舞台
    s.mixer = new THREE.AnimationMixer(m); gl.animations.forEach(c => s.act[c.name] = s.mixer.clipAction(c));
    const atk = s.act[s.h.act.clip]; if (atk) { atk.setLoop(THREE.LoopOnce); atk.clampWhenFinished = true; }
    s.mixer.addEventListener('finished', () => play(s, 'idle'));
    play(s, 'idle'); s.act.idle && (s.act.idle.time = Math.random() * 5);
    if (++loaded === slots.length) $('.load').style.display = 'none';
    if (s === slots[sel]) showOff(s);
  }, undefined, e => { console.warn('殿堂模型載入失敗', s.h.f, e); if (++loaded === slots.length) $('.load').style.display = 'none'; }));
}
function play(s, n, fade = 0.25) {
  const a = s.act[n]; if (!a || s.cur === n) return;
  a.reset().fadeIn(fade).play(); if (s.cur && s.act[s.cur]) s.act[s.cur].fadeOut(fade); s.cur = n;
  if (n === s.h.act.clip && s.h.act.from) a.time = s.h.act.from;
}
function showOff(s) {   // 被選中時秀一次招式
  if (!s.g) return; play(s, s.h.act.clip, 0.15);
  clearTimeout(s.tEnd); if (s.h.act.end) s.tEnd = setTimeout(() => play(s, 'idle'), s.h.act.end + 400);
}

const BARS = [['HP', 'hp', '#2f9e44'], ['攻擊', 'atk', '#c53030'], ['防禦', 'def', '#1a3a5c'], ['速度', 'spd', '#c9a227']];
function render() {
  const h = slots[sel].h, p = prog(h.id), isCur = S.cur === h.id;
  $('.gold').textContent = `💰 ${G.getGold?.() ?? 0} 金幣（全部勇者共用）`;
  $('.info').style.setProperty('--c', h.color);
  $('.info').innerHTML = `<div class="nm">${h.icon} ${h.name}</div>
    <span class="tg" style="background:${h.color}">${h.role}</span><span class="tg" style="background:#1a3a5c">${h.atkType}</span>
    <div class="lv">Lv ${p.lv}${played(h.id) ? '' : '<small>新角色，從 Lv 1 開始</small>'}</div>
    <div class="ex"><i style="width:${p.exp / needExp(p.lv) * 100}%"></i></div><div class="exn">經驗值 ${p.exp} / ${needExp(p.lv)}</div>
    <h4>故事</h4><div class="story">${h.story}</div>
    <h4>能力</h4>${BARS.map(([n, k, c]) => `<div class="row"><span>${n}</span><div class="bar"><i style="width:${Math.min(100, stat(h, k) / 1.8)}%;background:${c}"></i></div><em>${stat(h, k)}</em></div>`).join('')}
    <h4>招式與特性</h4><ul>${h.skills.map(t => `<li>${t}</li>`).join('')}</ul>
    <button class="go">${isCur && inGame ? '✔ 繼續使用' : `▶ 以「${h.name}」進入世界`}</button>
    <div class="note">遊戲進度會自動存檔・金幣共用、等級各自分開</div>`;
  $('.tabs').innerHTML = slots.map((s, i) => `<button class="tab ${i === sel ? 'on' : ''}" data-i="${i}" style="--c:${s.h.color}">${s.h.icon} ${s.h.name}<small>Lv ${prog(s.h.id).lv}${S.cur === s.h.id ? '・上次使用' : ''}</small></button>`).join('');
  $('.go').onclick = enter;
}
function pick(i) { sel = (i + slots.length) % slots.length; render(); showOff(slots[sel]); }
$('.tabs').addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) pick(+b.dataset.i); });
hall.querySelectorAll('.arr')[0].onclick = () => pick(sel - 1);
hall.querySelectorAll('.arr')[1].onclick = () => pick(sel + 1);
$('.back').onclick = () => closeHall();
// 點 3D 模型也能選
const ray = new THREE.Raycaster(), mv = new THREE.Vector2();
cv.addEventListener('pointerdown', e => {
  const r = cv.getBoundingClientRect(); mv.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
  ray.setFromCamera(mv, cam); const hit = ray.intersectObjects(S3.children, true).find(o => o.object.userData.slot);
  if (hit) pick(slots.indexOf(hit.object.userData.slot));
});

let inGame = false, open = false, raf = 0, snap = true;   // snap：剛打開時鏡頭直接到位
function enter() {
  const h = slots[sel].h, changed = S.cur !== h.id || !inGame;
  if (changed) apply(h.id);
  closeHall();
  if (changed) toast(`${h.icon} ${h.name} Lv ${prog(h.id).lv}，出發！`);
  inGame = true;
}
function openHall(fromGame) {
  loadStage(); open = true; hall.style.display = 'block'; $('.back').style.display = fromGame && inGame ? 'block' : 'none';
  sel = Math.max(0, HEROES.findIndex(h => h.id === S.cur)); render(); showOff(slots[sel]);
  snap = true; if (!raf) loop();
}
function closeHall() { open = false; hall.style.display = 'none'; }
// 殿堂開著時，鍵盤只給殿堂用（← → 換人、Enter 進入、Esc 返回）
addEventListener('keydown', e => {
  if (!open) { if (e.code === 'KeyH' && !e.repeat && inGame) openHall(true); return; }
  e.stopImmediatePropagation(); e.preventDefault();
  if (e.code === 'ArrowLeft' || e.code === 'KeyA') pick(sel - 1);
  else if (e.code === 'ArrowRight' || e.code === 'KeyD') pick(sel + 1);
  else if (e.code === 'Enter' || e.code === 'Space') enter();
  else if (e.code === 'Escape' && inGame) closeHall();
}, true);

const clk = new THREE.Clock(), look = CAM_LOOK.clone();
let arrKey = '';
function freeArea(w, h) {   // 回傳畫面中可以放勇者的區域（CSS px）
  const cr = cv.getBoundingClientRect(), ir = $('.info').getBoundingClientRect(), tr = $('.tabs').getBoundingClientRect();
  const top = 78, narrow = w <= 820;
  if (narrow) return { x: 0, y: top, w, h: Math.max(160, ir.top - cr.top - top - 6) };
  return { x: 0, y: top, w: Math.max(200, ir.left - cr.left - 10), h: Math.max(200, tr.top - cr.top - top - 4) };
}
function loop() {
  raf = requestAnimationFrame(loop);
  const dt = Math.min(clk.getDelta(), 0.05); if (!open) return;
  const t = clk.elapsedTime;
  const w = cv.clientWidth, hh = cv.clientHeight;
  if (cv.width !== Math.round(w * R.getPixelRatio()) || cv.height !== Math.round(hh * R.getPixelRatio())) R.setSize(w, hh, false);
  for (const s of slots) if (s.mixer) { s.mixer.update(dt); if (s.hip && s.g) { s.g.updateMatrixWorld(true); const w = s.hip.getWorldPosition(new THREE.Vector3()); w.x = s.g.position.x; w.z = s.g.position.z; s.hip.position.copy(s.hip.parent.worldToLocal(w)); } }
  // 取景：勇者正面、置中在空白區，身高約佔空白區 82%
  const s = slots[sel], fa = freeArea(w, hh);
  cam.aspect = fa.w / fa.h; cam.setViewOffset(fa.w, fa.h, -fa.x, -fa.y, w, hh);
  const H = 2.6 * 1.12, need = H / 0.82, fit = Math.max(need, (1.6 / 0.8) / cam.aspect);   // 窄空白區時以寬度為準
  const dist = (fit / 2) / Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
  const d = new THREE.Vector3(F.x - s.x, 0, F.z - s.z).normalize();   // 勇者→圓心
  const wantPos = new THREE.Vector3(s.x, H * 0.5 + 0.9, s.z).addScaledVector(d, dist);
  const wantLook = new THREE.Vector3(s.x, H * 0.5, s.z);
  const k = snap ? 1 : Math.min(1, dt * 3); snap = false; cam.position.lerp(wantPos, k); look.lerp(wantLook, k); cam.lookAt(look);
  halo.position.x += (s.x - halo.position.x) * k; halo.position.z += (s.z - halo.position.z) * k; halo.rotation.z += dt * 0.6;
  beam.position.x = halo.position.x; beam.position.z = halo.position.z; beam.material.opacity = 0.35 + Math.sin(t * 2) * 0.08;
  for (let i = 0; i < SPK; i++) { const q = spkSeed[i]; q.y += q.v * dt; if (q.y > 4.5) q.y = 0; const a = q.a + t * 0.4;
    spkPos.set([halo.position.x + Math.cos(a) * q.r, q.y, halo.position.z + Math.sin(a) * q.r], i * 3); }
  spkGeo.attributes.position.needsUpdate = true;
  spot.position.set(halo.position.x, 9, halo.position.z + 3); spot.target.position.set(halo.position.x, 0, halo.position.z);
  for (const o of slots) if (o.g) {
    const on = o === s; o.g.scale.setScalar(THREE.MathUtils.lerp(o.g.scale.x, on ? 1.12 : 1, k));
    o.dim = THREE.MathUtils.lerp(o.dim ?? 1, on ? 1 : 0.32, Math.min(1, dt * 5));   // 沒選中的勇者退到暗處
    for (const mt of o.mats || []) mt.color.copy(mt.userData.c0).multiplyScalar(o.dim);
  }
  // 左右箭頭貼在空白區兩側
  const ak = `${fa.x}|${fa.w}|${fa.y}|${fa.h}`;
  if (ak !== arrKey) { arrKey = ak; const [l, r] = hall.querySelectorAll('.arr'), cy = fa.y + fa.h * 0.5 + 'px';
    l.style.left = fa.x + 14 + 'px'; l.style.top = cy; r.style.left = fa.x + fa.w - 64 + 'px'; r.style.right = 'auto'; r.style.top = cy; }
  R.render(S3, cam);
}

// 勇者之泉四周 8 個點都能回殿堂（泉水本身擋住，站在池邊就會出現按鈕）
for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ACTS.push({ x: Math.sin(a) * 7.6, z: Math.cos(a) * 7.6, r: 3.4, btn: '👥 勇者殿堂', act: () => openHall(true) }); }

// 一進遊戲先把上次的勇者穿上，再打開殿堂讓玩家選
apply(S.cur);
openHall(false);
window.__HEROSEL = { HEROES, S, apply, openHall, gainExp, pick, enter, slots, snap: () => { snap = true; } };   // 測試用
