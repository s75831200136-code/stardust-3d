// ════════ 勇者殿堂（開場選角）＋各勇者的攻擊方式 ════════
// 一打開遊戲：6 位勇者站在舞台上，介紹故事背景與能力 → 選一位進入世界
// 等級／經驗每位勇者各自分開（新角色從 Lv 1 開始），金幣全部勇者共用（主程式的 stardust3d-progress-v1）
// 選角存檔用獨立 key（stardust3d-heroes-v1），不碰正式存檔
// 之後在勇者之泉、H 鍵、左上角名牌都能回到殿堂換人
// 依賴主程式 window.__G：scene、P、ground、BOXES、CIRCS、TICKS、ACTS、toast、DUMMIES、wearOutfit、setAttack、getGold
import { skillsOf } from '../資料/勇者必殺.js';   // 每位勇者三招必殺的名稱
import * as THREE from 'three';
import { GLTFLoader } from '../模型/three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../模型/three/examples/jsm/libs/meshopt_decoder.module.js';
import { STATS, statAt } from '../資料/勇者能力.js'; import { expMul } from '../資料/首領挑戰.js';
import { heroURL, fineName, isFine, loadExtra, pin as finePin } from '../資料/勇者動作.js';   // 勇者精緻版（v375）
import { applyLook } from '../資料/形態換色.js';   // 第 2、4 階換色外觀（2026-12-23）   // 10 項能力（答題戰鬥也用同一份）

const G = window.__G;
const { scene, P, ground, TICKS, ACTS, toast } = G;

// ── 勇者資料 ──
// atk：clip＝攻擊動作、delay＝出手到命中(ms)、end＝提早收招(ms)、from＝從動作第幾秒開始
//      melee＝近戰判定 {r 距離, a 角度}；bolt＝飛行彈 {color, speed, life}；hits＝連打的多次命中時間；crit＝爆擊率
const HEROES = [
  { id: 'sword', name: '星落勇者・晨', role: '平衡型', icon: '⚔️', color: '#3a6fd8', f: '勇者_動作',
    hp: 100, atk: 100, def: 100, spd: 100, atkType: '揮劍・近戰',
    story: '星落鎮長大的孤兒，武器店鐵叔把他養大。星星墜落那晚，他在勇者之泉撿到一塊會發光的劍柄。',
    skills: ['星焰斬：向前揮劍，近距離扇形攻擊', '沒有短板，最適合第一次冒險', '外觀會隨等級進化（5 套），Q 鍵切換已解鎖的形態'],
    battle: '【連擊】連續答對，每題傷害越來越高', explore: '揮劍斬開荊棘、劈開有裂痕的石頭', ult: '裂天斬',
    act: { clip: 'slash', delay: 380, end: 1600, melee: { r: 3, a: 1.2 } } },   // end：動作檔 6.6 秒，1.6 秒收招（2026-12-23）
  { id: 'mage', name: '星辰法師・瑠星', role: '遠程範圍', icon: '🔮', color: '#7a4ad8', f: '星辰法師_動作',
    hp: 70, atk: 140, def: 55, spd: 90, atkType: '施法・遠程',
    story: '秘笈書庫墨老的徒弟，每天晚上數星星。星核碎掉時，他是第一個發現天上少了星星的人。',
    skills: ['星光彈：自動瞄準前方 16 公尺內的敵人', '攻擊力全隊最高', '血量與防禦最低，被近身很危險'],
    battle: '【星光提示】每場一次，刪掉 2 個錯的選項', explore: '星杖照亮古代符文；隱藏寶箱的閃光看得更遠', ult: '霜星隕落',
    act: { clip: 'cast_a_spell', delay: 650, bolt: { color: 0x7ce8ff, speed: 26, life: 0.75 } } },
  { id: 'knight', name: '鋼盾騎士・雷恩', role: '坦克', icon: '🛡️', color: '#5f7d99', f: '鋼盾騎士_動作',
    hp: 150, atk: 80, def: 160, spd: 75, atkType: '重劈・近戰',
    story: '星落鎮守衛隊最年輕的騎士。星星墜落那晚，他一個人守住城門到天亮。',
    skills: ['盾錘重擊：出手較慢但範圍大', 'HP 與防禦全隊最高'],
    battle: '【鋼鐵守護】答錯時受到的傷害減半（最適合剛開始玩）', explore: '推得動大石頭、擋住落石', ult: '冰山盾擊',
    act: { clip: 'chop', delay: 1250, end: 1800, melee: { r: 3.2, a: 1.3 } } },
  { id: 'assassin', name: '月影刺客・夜', role: '爆擊', icon: '🗡️', color: '#6a3a8a', f: '月影刺客_動作',
    hp: 75, atk: 115, def: 60, spd: 140, atkType: '連打・近戰',
    story: '身世是謎。只知道稀有商人夜鴉叫他「孩子」；他好像知道深淵惡魔的秘密。',
    skills: ['月影雙刃：一次攻擊連打兩下', '爆擊率 30%，爆擊傷害 ×2', '移動速度全隊最快'],
    battle: '【月影閃避】每場可以躲開一次攻擊', explore: '潛行：魔物比較晚發現他；看得到別人看不到的暗道', ult: '寒月一閃',
    act: { clip: 'box_02', delay: 350, end: 1500, hits: [350, 750], crit: 0.3, melee: { r: 2.6, a: 1.0 } } },
  { id: 'archer', name: '疾風弓手・颯', role: '遠程單體', icon: '🏹', color: '#2a8a5a', f: '疾風弓手_動作',
    hp: 85, atk: 105, def: 70, spd: 120, atkType: '射擊・遠程',
    story: '晨星草原獵人的孩子，跟風一起長大，百步外射得中一顆蘋果。',
    skills: ['疾風箭：射程最遠（22 公尺）、飛得最快', '自動瞄準前方的敵人', '速度快，適合邊跑邊打'],
    battle: '【先發制人】先攻時第一題傷害 ×2', explore: '射遠處的開關、鈴鐺、樹上的蘋果；跑步最快', ult: '冰羽狙擊',
    act: { clip: 'shoot', from: 5.0, delay: 700, end: 1300, bolt: { color: 0x9cf58a, speed: 40, life: 0.6, arrow: true } } },
  { id: 'berserker', name: '狂焰鬥士・焰牙', role: '高攻', icon: '🪓', color: '#c53030', f: '狂焰鬥士_動作',
    hp: 130, atk: 150, def: 80, spd: 85, atkType: '重劈・近戰',
    story: '來自熔火深淵邊的火焰部落，部落的聖火被深淵惡魔偷走，他發誓要搶回來。',
    skills: ['烈焰雙斧：攻擊範圍最大的近戰', '攻擊力與法師並列最高'],
    battle: '【越戰越勇】血量越低，攻擊越高', explore: '燒掉擋路的藤蔓、點燃熄滅的火把', ult: '冰河劈山',
    act: { clip: 'chop', delay: 1250, end: 1800, melee: { r: 3.6, a: 1.6 } } },
];
// 模型原本的正面方向：劍士（舊模型）朝 -Z＝'N'；Tripo 新做的 5 位朝 +X＝'E'
for (const h of HEROES) h.front = h.id === 'sword' ? 'N' : 'E';
// 模型正面方向要看「模型檔」不是看勇者（2026-12-24 用左右肩算出）：只有晨的初始外觀、鬥士的初始外觀正面朝 -Z（N），其他全部朝 +X（E）
const frontOf = f => /^(勇者_動作|狂焰鬥士_動作)$/.test(f || '') ? 'N' : 'E';
const FRONT_YAW = { S: 0, E: Math.PI / 2, N: Math.PI, W: -Math.PI / 2 };
// ── 形態：等級到了自動進化外觀（之後防具階級也能解鎖：armor 欄位）──
// main：三大形態（初始／進階／星神覺醒）；f 為 null＝模型還沒做（顯示製作中，等級到了也先維持上一個形態）
const FORM_LV = { base: 1, adv: 20, god: 50 };   // 2026-12-23 yi 問卷：進化等級改成 Lv 10／20／35／50（原本 15／30／45／60）
const FORMS = {
  sword: [
    { lv: 1, f: '勇者_動作', name: '星夜披風', main: '初始' },
    { lv: 10, f: '勇者_霧嶺皮甲_動作', name: '霧嶺皮甲' },
    { lv: 20, f: '勇者_晨星騎士鎧_動作', name: '晨星騎士鎧', main: '進階' },
    { lv: 35, f: '勇者_星君星冠鎧_動作', name: '星君星冠鎧' },
    { lv: 50, f: '勇者_天璇星神鎧_動作', name: '天璇星神鎧', main: '星神覺醒' }],
};
// 其他 5 位：和晨一樣 5 階（2026-12-23 yi 定案方案 B）
//   第 2 階霧嶺皮甲、第 4 階星君星冠鎧 = 換色＋肩甲／星冠（資料/形態換色.js），不用新模型
//   第 3 階進階（晨星騎士鎧）= Tripo 新模型，做好後填進 ADV；第 4 階會自動改用進階模型再換金色
const TX_NAME = { mage: '星辰法師', knight: '鋼盾騎士', assassin: '月影刺客', archer: '疾風弓手', berserker: '狂焰鬥士' };
const ADV = { mage: '星辰法師_進階_動作', knight: '鋼盾騎士_進階_動作', assassin: '月影刺客_進階_動作', archer: '疾風弓手_進階_動作', berserker: '狂焰鬥士_進階_動作' };   // 例：{ mage: '星辰法師_進階_動作' }
for (const h of HEROES) FORMS[h.id] ||= [
  { lv: FORM_LV.base, f: h.f, name: '初始形態', main: '初始' },
  { lv: 10, f: h.f, tint: 'leather', name: '霧嶺皮甲', armor: 1 },
  { lv: FORM_LV.adv, f: ADV[h.id] || null, name: '晨星騎士鎧', main: '進階', armor: 2 },
  { lv: 35, f: ADV[h.id] || h.f, tint: 'gold', name: '星君星冠鎧', armor: 3 },
  { lv: FORM_LV.god, f: `勇者_${TX_NAME[h.id]}_天璇星神鎧_動作`, name: '天璇星神鎧', main: '星神覺醒', armor: 4 }];
const fkey = fm => `${fm.f}|${fm.tint || ''}`;   // 同一個模型、不同換色也算不同外觀

const byId = id => HEROES.find(h => h.id === id);
// ── 姿勢修正：Tripo 套的待機動作讓星落勇者駝背低頭，動作播完後把脊椎、脖子、頭往後扳正（角度：正＝往後挺）──
const POSTURE = { sword: { Spine01: 4, Spine02: 6, NeckTwist01: 5, Head: 9 } };
const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _ax = new THREE.Vector3();
function straighten(root, model, id) {
  const cfg = POSTURE[id]; if (!cfg || !model || isFine(model) || isFine(model.children?.[0])) return;   // 精緻版的站姿本來就抬頭挺胸，不用修
  const B = model.userData.postureBones ||= (() => { const m = {}; model.traverse(o => { if (o.isBone && cfg[o.name] != null) m[o.name] = o; }); return m; })();
  root.updateMatrixWorld(true);
  const axW = _ax.set(1, 0, 0).applyQuaternion(root.getWorldQuaternion(_q));   // 角色的左右軸（世界座標）
  for (const n in cfg) { const b = B[n]; if (!b) continue;
    b.parent.getWorldQuaternion(_q2).invert(); const la = axW.clone().applyQuaternion(_q2);
    b.quaternion.premultiply(_q.setFromAxisAngle(la, -cfg[n] * Math.PI / 180)); b.updateMatrixWorld(true); }
}

// ── 存檔：目前勇者＋每位勇者各自的等級／經驗 ──
const KEY = 'stardust3d-heroes-v1';
let S; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { S = {}; }
S.cur = byId(S.cur) ? S.cur : 'sword'; S.lv ||= {}; S.form ||= {}; S.armor ||= {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const prog = id => (S.lv[id] ||= { lv: 1, exp: 0 });
const needExp = lv => 12 + lv * 8;   // 和野外（草原、森林）同一條經驗曲線
const stat = (h, k) => statAt(h.id, k, prog(h.id).lv);   // 每升 1 級，10 項能力都 +6%
const played = id => { const p = prog(id); return p.lv > 1 || p.exp > 0; };
function gainExp(n) {
  const p = prog(S.cur), lv0 = p.lv; p.exp += n * expMul(S.cur, S); let up = false;
  while (p.lv < 99 && p.exp >= needExp(p.lv)) { p.exp -= needExp(p.lv); p.lv++; up = true; }
  save(); chip(); if (up) evolve(byId(S.cur), lv0); return up;
}
// 形態工具
const tierOf = h => S.armor[h.id] || 0;   // 防具階級（3D 版防具上線後由商店設定；目前都是 0）
// 進化試煉（進化試煉.js）：S.evo[勇者] = 已通過到第幾個形態；等級到了只是「可以挑戰」，不會自動變身
S.evo ||= {};
for (const h of HEROES) if (S.evo[h.id] == null) { const lv = prog(h.id).lv; let k = 0; FORMS[h.id].forEach((fm, i) => { if (i && fm.f && lv >= fm.lv) k = i; }); S.evo[h.id] = k; }   // 舊存檔：原本已解鎖的保留
const evoN = h => S.evo[h.id] | 0;
// 舊存檔：其他勇者原本 4 個形態（天璇在第 3 格），現在 5 個（天璇在第 4 格）
if ((S.formV | 0) < 2) { for (const h of HEROES) if (h.id !== 'sword') { if (S.form[h.id] === 3) S.form[h.id] = 4; if (S.evo[h.id] === 3) S.evo[h.id] = 4; } S.formV = 2; save(); }
const isOpen = (h, fm) => FORMS[h.id].indexOf(fm) <= evoN(h) || (fm.armor && tierOf(h) >= fm.armor);
const canTry = (h, i) => i === evoN(h) + 1 && !!FORMS[h.id][i]?.f;   // 下一個形態、模型已做好 → 可以去試煉
const openForms = h => FORMS[h.id].map((fm, i) => ({ fm, i })).filter(o => o.fm.f && isOpen(h, o.fm)).map(o => o.i);
function formIdx(h) {   // 目前穿的形態；存的值無效就用已解鎖的最高形態
  const ok = openForms(h), v = S.form[h.id];
  return ok.includes(v) ? v : ok[ok.length - 1] ?? 0;
}
const curForm = h => FORMS[h.id][formIdx(h)];
function wearForm(h, announce) {
  const fm = curForm(h);
  try { localStorage.setItem('stardust3d-look', JSON.stringify({ id: h.id, f: fm.f || h.f, tint: fm.tint || null, clip: h.act.clip, ranged: !!h.act.bolt, color: h.act.bolt?.color })); } catch {}   // 野外地圖、戰鬥讀這個換成同一位勇者
  const ob = document.getElementById('outfit'); if (ob) ob.style.display = openForms(h).length > 1 ? '' : 'none';
  return G.wearOutfit(0, false, { f: fm.f, name: fm.name, front: frontOf(fm.f), tint: fm.tint }).then(() => announce && toast(announce));
}
// 升級跨過形態門檻：有模型就自動換上新形態；模型還沒做就先提醒
function evolve(h, lv0) {
  const lv = prog(h.id).lv, crossed = FORMS[h.id].map((fm, i) => ({ fm, i })).filter(o => o.fm.lv > lv0 && o.fm.lv <= lv);
  if (!crossed.length) return;
  const ready = crossed.find(o => o.i === evoN(h) + 1 && o.fm.f);   // 只提示「下一個」可以挑戰的形態
  if (!ready && !crossed.some(o => !o.fm.f)) return;
  if (ready) toast(`🌟 ${h.name} 達到 Lv ${ready.fm.lv}！到勇者殿堂（H）的形態欄挑戰「${ready.fm.name}」進化試煉`);
  else { const o = crossed.pop(); toast(`🌟 ${h.name} 達到「${o.fm.name}」等級！（新外觀製作中）`); }
}
// Q 鍵／🛡 鈕：在已解鎖的形態間切換
function cycleForm() {
  const h = byId(S.cur), ok = openForms(h);
  if (ok.length < 2) { const nx = FORMS[h.id].find(fm => !isOpen(h, fm)); toast(nx ? (prog(h.id).lv >= nx.lv ? `到勇者殿堂（H）挑戰「${nx.name}」的進化試煉` : `下一個形態「${nx.name}」：Lv ${nx.lv} 後挑戰進化試煉`) : '這位勇者目前只有一套外觀'); return; }
  const i = ok[(ok.indexOf(formIdx(h)) + 1) % ok.length]; S.form[h.id] = i; save();
  { let el = document.getElementById('outfitFlash'); if (!el) { el = document.createElement('div'); el.id = 'outfitFlash'; document.body.appendChild(el); } el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); }   // 換裝：1 秒閃光（問卷）
  wearForm(h, `🛡 換上「${FORMS[h.id][i].name}」`);
}
window.__FORM = { cycle: cycleForm };
// 進化演出：全畫面金光＋大字
const fxEl = document.createElement('div'); fxEl.id = 'evoFx'; document.body.appendChild(fxEl);
function evoFx(t1, t2) {
  fxEl.innerHTML = `<b>${t1}</b><span>${t2}</span>`; fxEl.classList.remove('on'); void fxEl.offsetWidth; fxEl.classList.add('on');
}

// ── 命中：算傷害（含爆擊）、給經驗 ──
function onHit(h) {
  const crit = h.act.crit && Math.random() < h.act.crit;
  const dmg = Math.round(stat(h, 'atk') * (0.9 + Math.random() * 0.2) * (crit ? 2 : 1));
  const xk = expMul(S.cur, S), up = gainExp(10);
  toast(up ? `🎉 ${h.name} 升到 Lv ${prog(h.id).lv}！` : `${crit ? '💥 爆擊！' : h.icon + ' 命中！'}-${dmg}　EXP +${10 * xk}${xk > 1 ? '（🚀 追趕加成 ×2）' : ''}`);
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
  straighten(G.hero, [...G.hero.children].reverse().find(c => c.visible && (c.userData.hasBone ??= !!c.getObjectByProperty('isBone', true))), S.cur);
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
  window.__heroLock = true;   // 外觀一律由形態系統管理（index.html 的 Q 鍵改呼叫 __FORM.cycle）
  wearForm(h);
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
#evoFx{position:fixed;inset:0;z-index:400;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;font-family:'Microsoft JhengHei',sans-serif;background:radial-gradient(circle,#ffe27a66 0%,#ffcf4a22 35%,transparent 70%)}
#evoFx.on{animation:evo 2.6s ease-out forwards}
#hall.cine .info,#hall.cine .tabs,#hall.cine .top,#hall.cine .arr,#hall.cine .back{opacity:0!important;pointer-events:none!important;transition:opacity .4s}
#evoCine{position:fixed;inset:0;z-index:420;pointer-events:none;font-family:'Microsoft JhengHei',sans-serif}
#evoCine .fl{position:absolute;inset:0;background:#fff center/120% no-repeat;opacity:0}
#evoCine .skip{position:absolute;right:18px;bottom:18px;pointer-events:auto;font:bold 15px 'Microsoft JhengHei',sans-serif;color:#fff;background:#0008;border:1px solid #fff6;border-radius:20px;padding:7px 16px;cursor:pointer}
#evoCine .card{position:absolute;left:50%;width:min(92vw,760px);margin-left:max(-46vw,-380px);top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;aspect-ratio:16/7;background:center/contain no-repeat}
#evoCine .card.on{animation:cineCard 1.6s cubic-bezier(.2,1.4,.4,1) forwards}
#evoCine .card i{font-style:normal;font-size:20px;font-weight:900;letter-spacing:10px;color:#fff;text-shadow:0 0 10px var(--c),0 2px 4px #000}
#evoCine .card b{font-size:64px;font-weight:900;letter-spacing:10px;line-height:1.15;background:linear-gradient(#fff,var(--c) 55%,#fff6d0);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 16px var(--c)) drop-shadow(0 4px 4px #000c)}
#evoCine .card span{margin-top:4px;font-size:22px;font-weight:bold;color:#fff;text-shadow:0 0 12px var(--c),0 2px 4px #000}
#evoCine .bar{position:absolute;left:0;right:0;height:13vh;background:#000;transition:transform .5s}#evoCine .bar.t{top:0;transform:translateY(-100%)}#evoCine .bar.b{bottom:0;transform:translateY(100%)}#evoCine.on .bar{transform:none}
@keyframes cineCard{0%{opacity:0;transform:translateY(-50%) scale(2.2)}35%{opacity:1;transform:translateY(-50%) scale(1)}100%{opacity:1;transform:translateY(-50%) scale(1.04)}}
@media (max-width:720px){#evoCine .card b{font-size:40px;letter-spacing:5px}#evoCine .card i{font-size:15px;letter-spacing:6px}#evoCine .card span{font-size:16px}}
#outfitFlash{position:fixed;inset:0;z-index:300;pointer-events:none;background:radial-gradient(circle,#fff 0%,#fff8 30%,transparent 70%);opacity:0}
#outfitFlash.on{animation:ofl 1s ease-out forwards}@keyframes ofl{0%{opacity:0}15%{opacity:1}100%{opacity:0}}
#evoFx b{font-size:54px;font-weight:900;letter-spacing:8px;background:linear-gradient(#fff6c8,#ffd45a 50%,#c98a1a);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 18px #ffcf4a) drop-shadow(0 4px 4px #000a)}
#evoFx span{margin-top:6px;font-size:24px;font-weight:bold;color:#fff;text-shadow:0 0 12px #ffcf4a,0 2px 4px #000}
@keyframes evo{0%{opacity:0;transform:scale(.6)}15%{opacity:1;transform:scale(1.08)}25%{transform:scale(1)}80%{opacity:1}100%{opacity:0}}
#hall .forms{display:flex;gap:6px;flex-wrap:wrap}
#hall .fm .evo{margin-top:3px;font:bold 12.5px 'Microsoft JhengHei',sans-serif;padding:3px 8px;border-radius:8px;border:1.5px solid #ffe27a;background:linear-gradient(#ffd34a,#c98a10);color:#2a1800;cursor:pointer;animation:evoB 1.4s ease-in-out infinite}
@keyframes evoB{50%{box-shadow:0 0 12px #ffe27a}}
#hall .abil div{display:flex;gap:10px;align-items:baseline;font-size:14.5px;line-height:1.6;color:#e2e7f6;padding:5px 0;border-bottom:1px dashed #ffffff18}
#hall .abil i{flex:0 0 82px;font-style:normal;font-weight:bold;color:#ffe27a;font-size:13.5px}
#hall .abil small{display:block;margin-top:5px;font-size:12px;color:#8f9cc8}
#intro{position:fixed;inset:0;z-index:500;display:none;align-items:center;justify-content:center;flex-direction:column;font-family:'Microsoft JhengHei',sans-serif;color:#fff;cursor:pointer;
  background:radial-gradient(ellipse at 50% 40%,#2a3a8a 0%,#0b1030 60%,#04061a 100%)}
#intro p{max-width:min(680px,86vw);margin:0;font-size:22px;line-height:1.9;text-align:center;letter-spacing:1px;text-shadow:0 2px 10px #000;opacity:0;transition:opacity 1s}
#intro p.on{opacity:1}
#intro p em{font-style:normal;color:#ffe27a;font-weight:bold}
#intro .skip{position:absolute;right:22px;bottom:22px;padding:8px 18px;border-radius:20px;border:1.5px solid #c9a227;background:#0a0f2cb0;color:#ffe27a;font:bold 15px 'Microsoft JhengHei',sans-serif;cursor:pointer}
#intro .core{width:90px;height:90px;margin-bottom:28px;border-radius:50%;background:radial-gradient(circle,#fff 0%,#ffe27a 30%,#c9a22700 70%);box-shadow:0 0 60px #ffd45a;transition:all 1.2s}
#intro .core.broken{opacity:.25;transform:scale(.6);box-shadow:0 0 10px #ffd45a}
#hall .fm{flex:1;min-width:84px;padding:6px 8px;border-radius:10px;border:1px solid #ffffff22;background:#ffffff0d;font-size:13px;line-height:1.35;text-align:center;color:#9aa6c8}
#hall .fm b{display:block;font-size:13.5px;color:#cfd6ee}
#hall .fm.ok{border-color:#c9a22799;background:#c9a2271f}
#hall .fm.ok b{color:#fff}
#hall .fm.now{border-color:#ffe27a;box-shadow:0 0 10px #ffcf4a66;background:#c9a22738}
#hall .fm.now b{color:#ffe27a}
#hall .codexBtn{position:absolute;left:20px;top:64px;z-index:2;font:bold 15px 'Microsoft JhengHei',sans-serif;color:#7ce8ff;background:#0a0f2ccc;border:1.5px solid #7ce8ff88;border-radius:20px;padding:6px 14px;cursor:pointer}
#hall .codexBtn:hover{background:#7ce8ff;color:#0a0f2c}
#hall .codex{position:absolute;inset:0;z-index:30;display:none;background:radial-gradient(ellipse at top,#1a2458f2,#060a1ef7);overflow:auto;padding:22px 26px 30px;font-family:'Microsoft JhengHei',sans-serif;color:#dfe6ff}
#hall .codex.on{display:block;animation:cdxIn .25s ease-out}
@keyframes cdxIn{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}
#hall .codex h2{margin:0 0 4px;text-align:center;font-size:30px;letter-spacing:6px;color:#ffe27a;text-shadow:0 0 14px #ffcf4a88}
#hall .codex .sum{text-align:center;font-size:15px;color:#9fb0e0;margin-bottom:6px}
#hall .codex .bar{width:min(420px,80%);height:10px;margin:0 auto 16px;border-radius:6px;background:#ffffff1a;overflow:hidden}
#hall .codex .bar i{display:block;height:100%;background:linear-gradient(90deg,#7ce8ff,#ffe27a)}
#hall .codex .x{position:sticky;float:right;top:0;z-index:3;font:bold 15px 'Microsoft JhengHei',sans-serif;color:#fff;background:#ffffff1f;border:1px solid #ffffff44;border-radius:18px;padding:6px 14px;cursor:pointer}
#hall .codex table{border-collapse:separate;border-spacing:8px;margin:0 auto}
#hall .codex th{font-size:14px;color:#c9d4ff;font-weight:bold;padding:0 4px}
#hall .codex th.hd{text-align:left;white-space:nowrap;font-size:15px;color:#fff}
#hall .codex th.hd small{display:block;font-size:12px;color:#9fb0e0;font-weight:normal}
#hall .codex td{width:150px;min-width:118px;vertical-align:top;border-radius:12px;padding:8px 9px;background:#ffffff0a;border:1.5px solid #ffffff1c;font-size:13px;line-height:1.4;cursor:pointer;transition:transform .15s,box-shadow .15s}
#hall .codex td:hover{transform:translateY(-3px);box-shadow:0 6px 16px #0008}
#hall .codex td b{display:block;font-size:15px;color:#fff;margin-bottom:2px}
#hall .codex td .mv{color:#cfe3ff}#hall .codex td .mv i{font-style:normal;color:#ffe27a}
#hall .codex td .st{margin-top:4px;font-size:12.5px;font-weight:bold}
#hall .codex td.t1{border-color:#9fb0e077}#hall .codex td.t2{border-color:#5fd08acc;background:#5fd08a14}#hall .codex td.t3{border-color:#7cb8ffcc;background:#7cb8ff14}
#hall .codex td.t4{border-color:#ffd040dd;background:#ffd04014}#hall .codex td.t5{border:2px solid transparent;background:linear-gradient(#141a40,#141a40) padding-box,linear-gradient(120deg,#ff6a8a,#ffd040,#6aff9a,#6ad0ff,#c66aff) border-box}
#hall .codex td.now{box-shadow:0 0 12px #ffcf4a99}
#hall .codex td.lock{opacity:.55;filter:grayscale(.7)}#hall .codex td.lock b{color:#aab}
#hall .codex td.try{opacity:1;filter:none;border-style:dashed;border-color:#ffe27a;animation:evoB 1.4s ease-in-out infinite}
#hall .codex .tip{text-align:center;margin-top:10px;font-size:14px;color:#9fb0e0}
@media (max-width:720px){#hall .codexBtn{top:104px;font-size:13px;padding:4px 10px}}
@media (max-width:960px),(max-height:520px){#hall .codex{padding:10px 8px}#hall .codex h2{font-size:21px;letter-spacing:3px}#hall .codex .sum{font-size:13px}#hall .codex .bar{margin-bottom:8px}#hall .codex table{border-spacing:5px}#hall .codex th{font-size:12px}#hall .codex th.hd{font-size:12.5px}#hall .codex td{width:auto;min-width:92px;font-size:11.5px;padding:5px 6px}#hall .codex td b{font-size:13px}#hall .codex td .st{font-size:11px}}
#hall .fm{position:relative}#hall .fm .cineB{right:19px;border-color:#ffb86a;color:#ffb86a;box-shadow:0 0 6px #ffb86a88;font-size:11px}#hall .fm .cineB:hover{background:#ffb86a;color:#0b1430}#hall .fm .demo{position:absolute;top:-7px;right:-6px;width:22px;height:22px;border-radius:50%;border:1.5px solid #7ce8ff;background:#0b1430;color:#7ce8ff;font-size:10px;line-height:1;cursor:pointer;padding:0;box-shadow:0 0 6px #7ce8ff88}
#hall .fm .demo:hover{background:#7ce8ff;color:#0b1430}
#demoCap{position:fixed;left:50%;top:84px;transform:translateX(-50%);z-index:410;pointer-events:none;text-align:center;font-family:'Microsoft JhengHei',sans-serif;opacity:0;transition:opacity .3s}
#demoCap.on{opacity:1}#demoCap b{display:block;font-size:26px;font-weight:900;letter-spacing:4px;color:#ffe27a;text-shadow:0 0 12px #ffcf4a,0 2px 4px #000}#demoCap span{font-size:17px;font-weight:bold;color:#fff;text-shadow:0 0 8px #7ce8ff,0 2px 3px #000}
#hall .fm.sub{flex:0 0 auto;min-width:0;opacity:.85}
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
#hall .stats{display:grid;grid-template-columns:1fr 1fr;column-gap:14px}
#hall .stats .row{gap:6px;margin:4px 0;font-size:13.5px}
#hall .row span{width:36px;color:#aab6dc}
#hall .stats .row span{width:58px;white-space:nowrap}
#hall .stats .row em{width:30px;font-size:13.5px}
#hall .stats .row{cursor:pointer;border-radius:6px;padding:0 3px}
#hall .stats .row.pk{background:#c9a22733}
#hall .stip{font-size:12px;color:#8f9cc8;margin-top:2px}
#hall .bar{flex:1;height:9px;background:#ffffff14;border-radius:5px;overflow:hidden}
#hall .bar i{display:block;height:100%;border-radius:5px;transition:width .4s}
#hall .row em{width:36px;text-align:right;font-style:normal;color:#fff;font-weight:bold}
#hall .go{display:block;width:100%;margin-top:16px;padding:13px;border:none;border-radius:14px;font:bold 19px 'Microsoft JhengHei',sans-serif;letter-spacing:1px;cursor:pointer;
  background:linear-gradient(#fff0a0,#ffc93a 45%,#e8901a);color:#4a2a00;box-shadow:0 4px 0 #9a5a00,0 0 22px #ffb83a66;animation:goGlow 2.2s ease-in-out infinite}
#hall .go{position:sticky;bottom:0;z-index:1}
#hall .go:active{transform:translateY(3px);box-shadow:0 1px 0 #9a5a00}
@keyframes goGlow{50%{box-shadow:0 4px 0 #9a5a00,0 0 34px #ffcf4aaa}}
#hall .note{font-size:12.5px;color:#8f9cc8;margin-top:9px;text-align:center}
#hall .tabs{position:absolute;left:0;right:0;bottom:20px;z-index:2;display:flex;justify-content:center;gap:7px;flex-wrap:wrap;padding:0 12px}
#hall .tab{position:relative;min-width:0;padding:8px 10px 6px;border-radius:12px;border:1.5px solid #ffffff2a;background:linear-gradient(#1a2558dd,#0b1030ee);color:#dfe5f7;cursor:pointer;font:bold 14px 'Microsoft JhengHei',sans-serif;text-align:center;overflow:hidden;transition:transform .15s;white-space:nowrap}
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
  <div class="gold"></div><button class="codexBtn">📖 形態圖鑑（B）</button><div class="codex"></div><button class="back">✕ 返回遊戲</button>
  <button class="arr">◀</button><button class="arr ar">▶</button>
  <div class="info"></div><div class="tabs"></div><div class="load">✨ 勇者們集合中…</div>`;
document.body.appendChild(hall);
const $ = s => hall.querySelector(s);

// 殿堂自己的 3D 舞台（獨立 renderer；關掉殿堂就停止繪製）
const cv = $('canvas'), R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
R.setPixelRatio(Math.min(devicePixelRatio, window.__LITE ? 1.5 : 2)); R.outputColorSpace = THREE.SRGBColorSpace; R.shadowMap.enabled = true;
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
  if (!started) { started = true; slots.forEach(s => loadSlot(s)); return; }   // 2026-12-23 修：forEach 會把「第幾個」當第二個參數傳進去，被當成指定形態 → 第 2～6 位勇者載入 undefined.glb、殿堂台上空的（iPad 殿堂沒勇者的原因）
  for (const s of slots) if (s.file && s.file !== fkey(curForm(s.h))) loadSlot(s);   // 進化或換形態後，殿堂也換新外觀
}
function loadSlot(s, fmOver) {
  const fm0 = fmOver || curForm(s.h), file = fm0.f, key = s.file = fkey(fm0), first = !s.g;
  loader.load(`../模型/角色/${heroURL(file, fm0.tint)}.glb`, gl => {
    if (s.file !== key) return;
    if (s.g) { S3.remove(s.g); s.mixer?.stopAllAction(); } s.act = {}; s.hip = null; s.cur = null;
    const m = gl.scene; m.rotation.y = -FRONT_YAW[frontOf(file)];   // 依模型原本的正面方向，轉成面對 +Z（鏡頭）
    let bb = new THREE.Box3().setFromObject(m); m.scale.setScalar(2.6 / bb.getSize(new THREE.Vector3()).y); m.updateMatrixWorld(true);
    bb = new THREE.Box3().setFromObject(m); const c = bb.getCenter(new THREE.Vector3()); m.position.set(-c.x, -bb.min.y, -c.z);
    s.fine = !!fineName(file, fm0.tint) && gl.animations.some(c => c.name === 'jog'); s.pinK = null; if (s.fine) m.userData.fine = 1; if (fm0.tint && !s.fine) applyLook(m, fm0.tint);
    s.mats = []; m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.userData.slot = s; (Array.isArray(o.material) ? o.material : [o.material]).forEach(mt => { if (mt.color && !s.mats.includes(mt)) { mt.userData.c0 = mt.color.clone(); s.mats.push(mt); } }); } });
    const g = new THREE.Group(); g.add(m); g.position.set(s.x, 0, s.z); g.rotation.y = Math.atan2(F.x - s.x, F.z - s.z); S3.add(g); s.g = g;
    m.traverse(o => { if (!s.hip && o.isBone && /hip|pelvis/i.test(o.name)) s.hip = o; });   // 鎖住臀部水平位置，避免動作把人帶離舞台
    s.mixer = new THREE.AnimationMixer(m); gl.animations.forEach(c => s.act[c.name] = s.mixer.clipAction(c));
    if (s.fine) { const mx = s.mixer; loadExtra(loader, fineName(file, fm0.tint), mx, s.act).then(() => { if (s.mixer === mx && s === slots[sel] && s.cur === 'idle') showOff(s); }); } const atk = s.act[s.h.act.clip]; if (atk) { atk.setLoop(THREE.LoopOnce); atk.clampWhenFinished = true; }
    s.mixer.addEventListener('finished', () => play(s, 'idle'));
    play(s, 'idle'); s.act.idle && (s.act.idle.time = Math.random() * 5);
    if (first && ++loaded === slots.length) $('.load').style.display = 'none';
    giveSword(s);
    if (s.after) { const f = s.after; s.after = null; f(s); } else if (s === slots[sel]) showOff(s);
  }, undefined, e => { console.warn('殿堂模型載入失敗', file, e); if (first && ++loaded === slots.length) $('.load').style.display = 'none'; });
}
// ── 殿堂裡的星落勇者：右手握劍＋持劍待機姿勢（只在殿堂，遊戲裡照商店裝備）──
const SWORD_ADJ = [0, 0, 0];   // 劍在手中的角度微調（度）
const HALL_POSE = { sword: { R_Upperarm: [24, 0, 8], R_Forearm: [90, 0, 0], R_Hand: [12, 0, 0] } };   // 舉劍立誓的架式   // 持劍待機：在待機動作上再轉（度、骨頭自己的軸）
let swordSrc = null;
let flourishSrc = null;
function giveSword(s) {
  if (s.h.id !== 'sword') return;
  // Tripo 生成的耍劍動作（只取動畫，不用那個檔的網格：它自帶一把劍）→ 殿堂裡循環播放
  const mx = s.mixer;
  (flourishSrc ||= new Promise(ok => loader.load(`../模型/角色/${encodeURIComponent('勇者_耍劍')}.glb`, gl => ok(gl.animations[0] || null), undefined, () => ok(null)))).then(clip => {
    if (!clip || s.mixer !== mx || s.fine || s.file !== '勇者_動作') return;   // 耍劍動作是照初始衣服的骨架做的，套到其他形態會扭成倒地 → 其他形態用自己的待機
    s.act.flourish = mx.clipAction(clip); s.act.flourish.setLoop(THREE.LoopRepeat);
    play(s, 'flourish', 0.3);
  });
  if (/星君星冠鎧|天璇星神鎧/.test(s.file || '')) return;   // 第 4、5 階鎧甲模型本身就有劍
  let hand = null; s.g.traverse(o => { if (!hand && o.isBone && o.name === 'R_Hand') hand = o; }); if (!hand) return;
  (swordSrc ||= new Promise(ok => loader.load(`../模型/武器/遊戲用/${encodeURIComponent('星落之劍')}.glb`, gl => ok(gl.scene), undefined, () => ok(null)))).then(src => {
    if (!src || !hand.parent) return;
    const m = src.clone(true); m.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(m), sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3()), k = 1.3 / Math.max(sz.x, sz.y, sz.z);
    m.scale.setScalar(k); m.position.set(-c.x * k, -bb.min.y * k - 1.3 * 0.12, -c.z * k);   // 跟商店一樣：握在握把附近
    m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.userData.slot = s; } });
    const adj = new THREE.Group(); adj.add(m); adj.rotation.set(...SWORD_ADJ.map(d => d * Math.PI / 180));
    const wrap = new THREE.Group(); wrap.add(adj); hand.updateMatrixWorld(true); const ws = new THREE.Vector3(); hand.getWorldScale(ws); wrap.scale.set(1 / ws.x, 1 / ws.y, 1 / ws.z);
    hand.add(wrap); s.sword = adj;
  });
}
const _e = new THREE.Euler(), _qp = new THREE.Quaternion();
// 有精神的待機（yi：「為什麼他們都很像在站著罰站一樣」）：在原本待機動作上疊加呼吸、身體慢慢轉、頭左右張望、手臂離開身體、雙腳打開
const ALIVE = window.__ALIVE = { breath: 2, turn: 7, look: 14, chin: 4, arm: 12, leg: 5 };
function aliveIdle(s, dt) {
  s.aw = THREE.MathUtils.lerp(s.aw || 0, s.cur === 'idle' && !DEMO && !s.fine ? 1 : 0, Math.min(1, dt * 4));
  if (s.aw < 0.01) return;
  const t = clk.elapsedTime + (s.ph ??= Math.random() * 20), A = ALIVE, w = s.aw * Math.PI / 180;
  s.ab ||= {}; const B = n => s.ab[n] !== undefined ? s.ab[n] : (s.ab[n] = (() => { let r = null; s.g.traverse(o => { if (!r && o.isBone && o.name === n) r = o; }); return r; })());
  const rot = (n, x, y, z) => { const b = B(n); if (b) b.quaternion.multiply(_qp.setFromEuler(_e.set(x * w, y * w, z * w))); };
  const br = Math.sin(t * 1.7);
  rot('Spine02', -A.breath * br, 0, 0);
  rot('Waist', 0, A.turn * Math.sin(t * 0.33), 0);
  const look = Math.sin(t * 0.47) * 0.7 + Math.sin(t * 0.21 + 1) * 0.3;
  rot('Head', A.chin + Math.sin(t * 0.6) * 2, A.look * look, Math.sin(t * 0.29) * 3);
  if (!(window.__HPOSE || HALL_POSE)[s.h.id]) { rot('R_Upperarm', 0, 0, -(A.arm + br * 1.5)); }
  rot('L_Upperarm', 0, 0, A.arm + br * 1.5);
  rot('L_Thigh', 0, 0, A.leg); rot('R_Thigh', 0, 0, -A.leg);
}
function hallPose(s, dt) {   // 待機時把劍舉起來；揮劍時淡出
  const cfg = (window.__HPOSE || HALL_POSE)[s.h.id]; if (!cfg || s.fine) return;
  s.pw = THREE.MathUtils.lerp(s.pw || 0, s.cur === 'idle' ? 1 : 0, Math.min(1, dt * 6));
  if (s.pw < 0.01) return;
  const tu = (clk.elapsedTime - (s.twT ?? -9)) / 1.1, env = tu >= 0 && tu < 1 ? Math.sin(Math.PI * tu) : 0;   // 轉劍時手臂往外打開
  s.pb ||= {}; for (const n in cfg) { const b = s.pb[n] ||= (() => { let r = null; s.g.traverse(o => { if (!r && o.isBone && o.name === n) r = o; }); return r; })(); if (!b) continue;
    let [x, y, z] = cfg[n]; if (n === 'R_Upperarm') z -= 40 * env; if (n === 'R_Forearm') x += Math.sin(clk.elapsedTime * 1.7) * 4; if (n === 'R_Hand') { x += Math.sin(clk.elapsedTime * 1.7 + 0.8) * 6; }   // 劍微微晃動，像在掂劍
    _e.set(x * s.pw * Math.PI / 180, y * s.pw * Math.PI / 180, z * s.pw * Math.PI / 180); b.quaternion.multiply(_qp.setFromEuler(_e)); }
  // 轉劍：手臂打開，手腕帶著劍在身體外側前後轉兩圈（以左右軸為軸，劍不會劃過身體）
  const u = tu, hb = s.pb.R_Hand;
  if (hb && u >= 0 && u < 1) {
    s.g.updateMatrixWorld(true); const ax = new THREE.Vector3(1, 0, 0).applyQuaternion(s.g.getWorldQuaternion(new THREE.Quaternion()));
    ax.applyQuaternion(hb.parent.getWorldQuaternion(new THREE.Quaternion()).invert());
    hb.quaternion.premultiply(_qp.setFromAxisAngle(ax, -Math.PI * 4 * (u * u * (3 - 2 * u))));
  }
  if (window.__SWADJ && s.sword) s.sword.rotation.set(...window.__SWADJ.map(d => d * Math.PI / 180));
}
function play(s, n, fade = 0.25) {
  const a = s.act[n]; if (!a || s.cur === n) return;
  a.reset().fadeIn(fade).play(); if (s.cur && s.act[s.cur]) s.act[s.cur].fadeOut(fade); s.cur = n;
  if (n === s.h.act.clip && s.h.act.from && !s.fine) a.time = s.h.act.from;
}
// ── 變身動畫（2026-12-23 yi 問卷）：光柱＋法陣＋鏡頭繞一圈＋大字卡；第 2～5 階 2／3／3／5 秒；可略過
// 每位勇者顏色、粒子不同；第 2 階霧白＋自己的顏色、第 3 階自己的代表色、第 4 階全金、第 5 階七彩
// 音樂：有 ../音樂/變身_勇者id.mp3（Suno）就放，沒有就用合成音效
const CINE_DUR = [0, 2, 3, 3, 5];
const HERO_COL = { sword: 0x3a7bff, mage: 0x36e0e0, knight: 0x8fb8ff, assassin: 0x9b5cff, archer: 0x3ddc6a, berserker: 0xff5a2a };   // 模型房間定案的代表色
const TIER_TXT = ['', '第 二 階 ・ 霧 嶺', '第 三 階 ・ 晨 星', '第 四 階 ・ 星 冠', '第 五 階 ・ 天 璇'];
const PART_SHAPE = { sword: '✦', mage: '✧', knight: '◆', assassin: '☾', archer: '➶', berserker: '✹' };
let CINE = null;
const TF = '../模型/形態技能/', tfTex = {}, texLd = new THREE.TextureLoader();
const keyed = {};   // 黑底圖 → 黑色變透明（網頁上的大字卡、白光用；3D 裡用加法混合不需要）
function keyBlack(url) { return keyed[url] ||= new Promise(ok => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height), p = d.data; for (let i = 0; i < p.length; i += 4) { const a = Math.max(p[i], p[i + 1], p[i + 2]); if (a) { p[i] = p[i] * 255 / a; p[i + 1] = p[i + 1] * 255 / a; p[i + 2] = p[i + 2] * 255 / a; } p[i + 3] = Math.min(255, a * 1.15); }
  x.putImageData(d, 0, 0); ok(`url(${c.toDataURL()})`); }; im.onerror = () => ok('none'); im.src = url; }); }
const tfT = n => tfTex[n] ||= (() => { const t = texLd.load(TF + encodeURIComponent(n) + '.webp'); t.colorSpace = THREE.SRGBColorSpace; return t; })();
function clipOn(gl, root) {   // 變身動作套到模型上：骨頭名稱對得上九成以上才用
  const c = gl?.animations?.[0]; if (!c) return null; const names = new Set(); root.traverse(o => names.add(o.name));
  const ok = c.tracks.filter(t => names.has(t.name.split('.')[0])); if (ok.length < c.tracks.length * 0.9) return null;
  return ok.length === c.tracks.length ? c : new THREE.AnimationClip(c.name, c.duration, ok);
}
function playClip(s, clip, from = 0) { if (!s.mixer || !clip) return; const a = s.mixer.clipAction(clip); a.setLoop(THREE.LoopOnce); a.clampWhenFinished = true;
  s.act.transform = a; s.cur = null; play(s, 'transform', 0.15); a.time = from; }
const whiteBeam = (() => { const c = document.createElement('canvas'); c.width = 4; c.height = 128; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, '#fff0'); g.addColorStop(0.6, '#fff3'); g.addColorStop(1, '#fffc'); x.fillStyle = g; x.fillRect(0, 0, 4, 128); return new THREE.CanvasTexture(c); })();
const glyphTex = {};
function glyph(ch) { return glyphTex[ch] ||= (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  x.font = 'bold 52px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.shadowColor = '#fff'; x.shadowBlur = 10; x.fillText(ch, 32, 34); return new THREE.CanvasTexture(c); })(); }
const add = o => { o.material.transparent = true; o.material.blending = THREE.AdditiveBlending; o.material.depthWrite = false; o.material.fog = false; return o; };
const cineG = new THREE.Group(); cineG.visible = false; S3.add(cineG);
const cDisk = add(new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshBasicMaterial({ map: RT, side: THREE.DoubleSide }))); cDisk.rotation.x = -Math.PI / 2; cDisk.position.y = 0.06;
const cDisk2 = add(new THREE.Mesh(new THREE.RingGeometry(0.82, 1, 6, 1), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }))); cDisk2.rotation.x = -Math.PI / 2; cDisk2.position.y = 0.08;
const cPillar = add(new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 16, 40, 1, true), new THREE.MeshBasicMaterial({ map: whiteBeam, side: THREE.DoubleSide }))); cPillar.position.y = 8;
const cCore = add(new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 16, 16, 1, true), new THREE.MeshBasicMaterial({ map: whiteBeam, side: THREE.DoubleSide }))); cCore.position.y = 8;
const cWave = add(new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 64), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }))); cWave.rotation.x = -Math.PI / 2; cWave.position.y = 0.1;
const CP = 180, cpPos = new Float32Array(CP * 3), cpSeed = [...Array(CP)].map(() => ({ a: Math.random() * 7, r: 1.2 + Math.random() * 1.8, y: Math.random() * 5, v: 0.6 + Math.random() * 1.2 }));
const cpGeo = new THREE.BufferGeometry(); cpGeo.setAttribute('position', new THREE.BufferAttribute(cpPos, 3));
const cParts = add(new THREE.Points(cpGeo, new THREE.PointsMaterial({ size: 0.32, map: DOT })));
const cPillS = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); cPillS.center.set(0.5, 0.02);
cineG.add(cDisk, cDisk2, cPillar, cCore, cWave, cParts, cPillS);
const cLight = new THREE.PointLight(0xffffff, 0, 9); cineG.add(cLight);
const cineEl = document.createElement('div'); cineEl.id = 'evoCine'; cineEl.style.display = 'none';
cineEl.innerHTML = '<div class="bar t"></div><div class="bar b"></div><div class="fl"></div><div class="card"><i></i><b></b><span></span></div><button class="skip">略過 ⏭</button>'; document.body.appendChild(cineEl);
cineEl.querySelector('.skip').onclick = () => { if (CINE) { CINE.t = Math.max(CINE.t, CINE.D); fadeAudio(CINE.audio); } };
function fadeAudio(au, ms = 400) {   // 變身音樂 0.4 秒淡出（動畫結束或按略過）
  if (!au || au.fading) return; au.fading = true; const v0 = au.volume, t0 = performance.now();
  (function fd() { const k = (performance.now() - t0) / ms; if (k >= 1) { au.pause(); return; } au.volume = v0 * (1 - k); requestAnimationFrame(fd); })();
}
let AC = null;
function cineSound(id, D) {
  // 變身音樂（2026-12-23 yi 用 Suno 做、模型房間剪成 10 秒）：音樂/變身/{id}_transform.mp3；動畫結束時淡出
  const a = new Audio(`../音樂/變身/${id}_transform.mp3`); a.volume = 0.85; if (CINE) CINE.audio = a;
  a.play().then(() => { CINE && (CINE.audio = a); }).catch(() => { try {   // 還沒有 Suno 音樂 → 合成：上升音＋換裝時的和弦
    AC ||= new AudioContext(); const t0 = AC.currentTime, o = AC.createOscillator(), g = AC.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(110, t0); o.frequency.exponentialRampToValueAtTime(880, t0 + D * 0.55);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.05, t0 + D * 0.5); g.gain.exponentialRampToValueAtTime(0.0001, t0 + D * 0.56);
    o.connect(g).connect(AC.destination); o.start(t0); o.stop(t0 + D * 0.6);
    for (const [i, fr] of [523.3, 659.3, 784, 1046.5].entries()) { const o2 = AC.createOscillator(), g2 = AC.createGain(), ts = t0 + D * 0.55 + i * 0.05;
      o2.type = 'triangle'; o2.frequency.value = fr; g2.gain.setValueAtTime(0.0001, ts); g2.gain.exponentialRampToValueAtTime(0.09, ts + 0.03); g2.gain.exponentialRampToValueAtTime(0.0001, ts + 1.8);
      o2.connect(g2).connect(AC.destination); o2.start(ts); o2.stop(ts + 2); }
  } catch {} });
}
function evoCine(s, fm, k, preview = false) {   // preview：只看動畫（🎬 鈕），不解鎖、看完換回原本外觀
  const D = CINE_DUR[k] || 3, base = new THREE.Color(HERO_COL[s.h.id] || 0xffe27a);
  const col = k === 4 ? new THREE.Color(0xffd040) : k === 2 ? base.clone().lerp(new THREE.Color(0xeef4ff), 0.55) : base;
  fetch(`../模型/角色/${heroURL(fm.f, fm.tint)}.glb`).catch(() => {});   // 先載，換裝那一刻比較快
  CINE = { s, fm, k, D, t: 0, col, swapped: false, preview, a0: Math.atan2(F.x - s.x, F.z - s.z) };
  const N = k + 1, id = s.h.id, C0 = CINE;
  cDisk.material.map = tfT(N === 3 ? `transform_t3_circle_${id}` : `transform_t${N}_circle`); cDisk.material.needsUpdate = true;
  cPillS.material.map = tfT(`transform_t${N}_pillar`); cPillS.material.needsUpdate = true;
  keyBlack(TF + 'transform_flash.webp').then(u => cineEl.querySelector('.fl').style.backgroundImage = u);
  loader.load(TF + encodeURIComponent(`${id}_t${N}_transform`) + '.glb', gl => { C0.gl = gl; if (CINE === C0 && !C0.swapped && s.g) { const c = clipOn(gl, s.g); if (c) { C0.clipLen = c.duration; playClip(s, c, 0); } } }, undefined, () => {});
  cParts.material.map = glyph(PART_SHAPE[s.h.id] || '✦'); cParts.material.needsUpdate = true;
  cineG.position.set(s.x, 0, s.z); cineG.visible = true; hall.classList.add('cine'); halo.visible = beam.visible = sparks.visible = false;
  for (const o of slots) if (o !== s && o.g) o.g.visible = false;   // 鏡頭繞圈時旁邊的勇者會擋住 → 先藏起來
  const card = cineEl.querySelector('.card'); card.classList.remove('on'); card.style.backgroundImage = 'none'; keyBlack(`${TF}transform_t${k + 1}_title.webp`).then(u => card.style.backgroundImage = u); card.style.setProperty('--c', '#' + col.getHexString());
  card.querySelector('i').textContent = TIER_TXT[k] || ''; card.querySelector('b').textContent = fm.name; card.querySelector('span').textContent = `${s.h.icon} ${s.h.name} 形態進化！`;
  cineEl.style.display = 'block'; requestAnimationFrame(() => cineEl.classList.add('on')); cineSound(s.h.id, D);
}
function cineUpdate(dt, w, hh) {
  const C = CINE; if (!C) return false; C.t += dt;
  const { s, D, k } = C, p = Math.min(1, C.t / D), sw = 0.6, H = 2.6 * 1.12, rainbow = k === 4 ? new THREE.Color().setHSL((C.t * 0.6) % 1, 0.85, 0.65) : null;
  const col = rainbow || C.col;
  // 換裝白光那一刻播專屬變身音效（ElevenLabs，音樂/音效/transform_tN.mp3）
  if (!C.swapped && p >= sw) { C.swapped = true; { const ts = new Audio(`../音樂/音效/transform_t${C.k + 1}.mp3`); ts.volume = 0.7; ts.play().catch(() => {}); } s.after = ns => { if (CINE !== C || !C.gl) return; const c = clipOn(C.gl, ns.g); if (c) playClip(ns, c, Math.min(c.duration * 0.6, c.duration * (C.t / D))); }; loadSlot(s, C.preview ? C.fm : undefined); const fl = cineEl.querySelector('.fl'); fl.style.transition = 'none'; fl.style.opacity = '1'; requestAnimationFrame(() => { fl.style.transition = 'opacity .7s'; fl.style.opacity = '0'; }); cineEl.querySelector('.card').classList.add('on'); }
  // 鏡頭：繞勇者一圈（越來越近、略微抬高）；全螢幕取景
  cam.aspect = w / hh; cam.setViewOffset(w, hh, 0, 0, w, hh);
  const e = p * p * (3 - 2 * p), ang = C.a0 + e * Math.PI * 2, r = (k === 4 ? 8.4 - 3.4 * e : 8 - 2 * e) * Math.max(1, 1.3 / cam.aspect);
  cam.position.set(s.x + Math.sin(ang) * r, H * 0.5 + 0.6 + Math.sin(p * Math.PI) * 1.4, s.z + Math.cos(ang) * r);
  look.set(s.x, H * 0.5, s.z); cam.lookAt(look);
  // 法陣：轉著長大；光柱：前半慢慢升起，換裝那刻爆開
  const build = Math.min(1, p / sw), after = Math.max(0, (p - sw) / (1 - sw));
  cDisk.scale.setScalar(0.3 + 2.4 * Math.min(1, build * 1.5)); cDisk.rotation.z += dt * (1 + build * 5); cDisk.material.color.set(0xffffff); cDisk.material.opacity = 0.9 * (1 - after * 0.6);
  cDisk2.scale.setScalar(0.5 + 2.6 * build); cDisk2.rotation.z -= dt * 3; cDisk2.material.color.copy(col); cDisk2.material.opacity = 0.8 * (1 - after);
  const pw = p < sw ? 0.3 + build * 0.7 : 1.8 - after * 1.2; cPillar.scale.set(pw, 1, pw); cPillar.material.color.copy(col); cPillar.material.opacity = p < sw ? build * 0.7 : 0.9 * (1 - after);
  cPillS.material.color.copy(k === 2 ? C.col : new THREE.Color(0xffffff)); cPillS.scale.set(4.6 * pw, 8.2 * (p < sw ? 0.5 + build * 0.5 : 1), 1); cPillS.material.opacity = p < sw ? build : 1 - after; cPillar.material.opacity *= 0.35;
  cCore.scale.set(pw, 1, pw); cCore.material.opacity = p < sw ? build * 0.5 : 1 - after;
  cWave.visible = p >= sw; cWave.scale.setScalar(1 + after * 9); cWave.material.color.copy(col); cWave.material.opacity = 1 - after;
  cParts.material.color.copy(col);
  for (let i = 0; i < CP; i++) { const q = cpSeed[i]; q.y += q.v * dt * (1 + build * 2); if (q.y > 6) q.y = 0; const rr = p < sw ? q.r * (1 - build * 0.6) : q.r * (0.4 + after * 3); const a = q.a + C.t * (1.5 + build * 4);
    cpPos.set([Math.cos(a) * rr, q.y, Math.sin(a) * rr], i * 3); }
  cpGeo.attributes.position.needsUpdate = true;
  cLight.color.copy(col); cLight.position.set(0, 2, 0); cLight.intensity = p < sw ? build * 30 : 30 * (1 - after);
  if (p < sw) for (const mt of s.mats || []) mt.color.multiplyScalar(1 + build * 1.8);   // 勇者全身發亮
  if (p >= 1) {   // 結束：卡片多留一下
    C.end = (C.end || 0) + dt; if (C.end > 0.9) { fadeAudio(C.audio);
    CINE = null; cineG.visible = false; hall.classList.remove('cine'); halo.visible = beam.visible = sparks.visible = true; for (const o of slots) if (o.g) o.g.visible = true; cineEl.classList.remove('on'); setTimeout(() => { if (!CINE) cineEl.style.display = 'none'; }, 500);
    if (C.preview) setTimeout(() => { if (!CINE && !DEMO) loadSlot(C.s); }, 1800); }
  }
  return true;
}
// ── 殿堂招式示範（2026-12-23 問卷「點形態示範招式」）：點形態卡上的 ▶，勇者換上那個形態、示範普攻和必殺技，再換回來 ──
const FORM_MOVES = {"archer":{"2":["霧嶺三連箭","霧嶺穿雲箭"],"3":["晨星貫穿箭","晨星光羽陣"],"4":["星冠箭雨","星冠鳳凰箭"],"5":["天璇流星神箭","天璇星河萬箭"]},"assassin":{"2":["霧影連斬","霧隱迴刃"],"3":["晨星瞬步刺","晨星影襲"],"4":["星冠月輪斬","星冠新月舞"],"5":["天璇千影殺","天璇月影滅"]},"berserker":{"2":["霧嶺迴旋斧","霧嶺狂風斧"],"3":["晨星爆炎劈","晨星烈焰旋"],"4":["星冠熔岩震","星冠火山崩"],"5":["天璇焚天斬","天璇滅世炎斬"]},"knight":{"2":["霧嶺震地錘","霧嶺鐵壁衝"],"3":["晨星盾擊","晨星聖錘裁"],"4":["星冠聖盾衝鋒","星冠雷霆錘"],"5":["天璇神盾裁決","天璇天罰聖錘"]},"mage":{"2":["霧星三連彈","霧嶺星霧陣"],"3":["晨星法陣","晨星審判光"],"4":["星冠流星雨","星冠隕星墜"],"5":["天璇星辰彈","天璇星河爆"]},"sword":{"2":["霧刃斬","霧嶺旋風斬"],"3":["晨星十字斬","晨星破空突"],"4":["星冠流星斬","星冠千星連斬"],"5":["天璇星落斬","天璇天劍裁決"]}};
const MOVE_TITLE = {"霧刃斬":"破曉一閃","霧嶺旋風斬":"旋風劍舞","晨星十字斬":"十字晨光","晨星破空突":"穿雲突刺","星冠流星斬":"彗星三連","星冠千星連斬":"千光亂舞","天璇星落斬":"星墜天劍","天璇天劍裁決":"黎明審判","霧星三連彈":"三重星彈","霧嶺星霧陣":"迷霧結界","晨星法陣":"星輝法陣","晨星審判光":"聖光審判","星冠流星雨":"流星雨","星冠隕星墜":"隕石墜落","天璇星辰彈":"超新星","天璇星河爆":"銀河爆裂","霧嶺震地錘":"震地錘","霧嶺鐵壁衝":"重裝衝撞","晨星盾擊":"聖盾猛擊","晨星聖錘裁":"聖錘天降","星冠聖盾衝鋒":"盾錘連擊","星冠雷霆錘":"雷神之錘","天璇神盾裁決":"神盾裁決","天璇天罰聖錘":"天罰聖光","霧影連斬":"四連影刃","霧隱迴刃":"迴旋暗刃","晨星瞬步刺":"瞬步突刺","晨星影襲":"影襲","星冠月輪斬":"月輪迴斬","星冠新月舞":"新月之舞","天璇千影殺":"千影殺","天璇月影滅":"月蝕","霧嶺三連箭":"三連疾矢","霧嶺穿雲箭":"穿雲箭","晨星貫穿箭":"貫穿箭","晨星光羽陣":"光羽陣","星冠箭雨":"箭雨","星冠鳳凰箭":"鳳凰展翼","天璇流星神箭":"流星神箭","天璇星河萬箭":"萬箭齊發","霧嶺迴旋斧":"迴旋斧","霧嶺狂風斧":"狂風斧","晨星爆炎劈":"爆炎劈","晨星烈焰旋":"烈焰旋風","星冠熔岩震":"熔岩震","星冠火山崩":"火山爆發","天璇焚天斬":"焚天斬","天璇滅世炎斬":"滅世烈焰"};   // 2026-12-23 yi 定案的顯示招名（檔名不變）
const FX_NAME = { mage: { 2: ['霧星彈'], 4: ['金色流星'], 5: [null, '星河爆'] } };   // 法師特效圖檔名和招名不同
const demoCap = document.createElement('div'); demoCap.id = 'demoCap'; document.body.appendChild(demoCap);
let DEMO = null;
const wait2 = ms => new Promise(r => setTimeout(r, ms));
function demoFx(s, name, big) {   // 特效圖：在勇者前方閃一下（加法混合）
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tfT(name), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  const d = new THREE.Vector3(F.x - s.x, 0, F.z - s.z).normalize(); sp.position.set(s.x + d.x * 1.6, 1.5, s.z + d.z * 1.6); S3.add(sp);
  const t0 = performance.now(), life = big ? 1300 : 800;
  (function f() { const k = (performance.now() - t0) / life; if (k >= 1 || DEMO?.s !== s) { S3.remove(sp); sp.material.dispose(); return; }
    sp.scale.setScalar((big ? 2.5 : 1.8) + k * (big ? 4 : 2)); sp.material.rotation = big ? -k * 2 : 0; sp.material.opacity = k < 0.6 ? 1 : (1 - k) / 0.4; requestAnimationFrame(f); })();
}
async function demoForm(s, i) {
  const fm = FORMS[s.h.id][i], N = i + 1, mv = FORM_MOVES[s.h.id]?.[N]; if (!fm?.f) return;
  const me = DEMO = { s }; demoCap.className = 'on';
  demoCap.innerHTML = `<b>${fm.name}</b><span>${mv ? '招式示範' : '初始形態'}</span>`;
  await new Promise(ok => { s.after = ok; loadSlot(s, fm); }); if (DEMO !== me) return;
  if (!mv) { showOff(s); await wait2(2600); }
  else for (const [k, label] of [[0, '⚔ 普攻'], [1, '✨ 必殺技']]) {
    const glb = `${s.h.id}_t${N}_${k ? 'ult_' : ''}${mv[k]}`, fxn = `${s.h.id}_t${N}_${k ? 'ult_' : ''}effect_${FX_NAME[s.h.id]?.[N]?.[k] || mv[k]}`;
    demoCap.innerHTML = `<b>${fm.name}</b><span>${label}：${MOVE_TITLE[mv[k]] || mv[k]}</span>`;
    const gl = await new Promise(ok => loader.load(TF + encodeURIComponent(glb) + '.glb', ok, undefined, () => ok(null))); if (DEMO !== me) return;
    const c = clipOn(gl, s.g); if (!c) continue; playClip(s, c, 0);
    setTimeout(() => DEMO === me && demoFx(s, fxn, k === 1), Math.min(1200, c.duration * 350));
    await wait2(Math.min(4200, c.duration * 1000) + 300); if (DEMO !== me) return;
    play(s, 'idle', 0.3); await wait2(400);
  }
  if (DEMO !== me) return; DEMO = null; demoCap.className = ''; loadSlot(s);   // 換回穿著中的形態
}
function showOff(s) {   // 被選中時秀一次招式
  if (!s.g) return; if (s.fine) { s.shown = clk.elapsedTime; s.nth = (s.nth | 0) + 1; play(s, s.act.victory && s.nth % 2 ? 'victory' : s.act.idle2 ? 'idle2' : 'idle', 0.35); return; }   // 精緻版：勝利動作、站立小動作輪流
  if (s.h.id === 'sword') { s.shown = clk.elapsedTime; if (s.act.flourish) play(s, 'flourish', 0.3); return; }   // 轉劍會砍到自己 → 暫停，等 Tripo 生成耍劍動作 play(s, s.h.act.clip, 0.15);
  clearTimeout(s.tEnd); if (s.h.act.end) s.tEnd = setTimeout(() => play(s, 'idle'), s.h.act.end + 400);
}

function render() {
  const h = slots[sel].h, p = prog(h.id), isCur = S.cur === h.id;
  $('.gold').textContent = `💰 ${G.getGold?.() ?? 0} 金幣（全部勇者共用）`;
  $('.info').style.setProperty('--c', h.color);
  $('.info').innerHTML = `<div class="nm">${h.icon} ${h.name}</div>
    <span class="tg" style="background:${h.color}">${h.role}</span><span class="tg" style="background:#1a3a5c">${h.atkType}</span>
    <div class="lv">Lv ${p.lv}${played(h.id) ? '' : '<small>新角色，從 Lv 1 開始</small>'}</div>
    <div class="ex"><i style="width:${p.exp / needExp(p.lv) * 100}%"></i></div><div class="exn">經驗值 ${p.exp} / ${needExp(p.lv)}</div>
    <h4>故事</h4><div class="story">${h.story}</div>
    <h4>能力</h4><div class="stats">${STATS.map(([k, n, ic, c, tip]) => `<div class="row" title="${tip}"><span>${ic} ${n}</span><div class="bar"><i style="width:${Math.min(100, stat(h, k) / 1.8)}%;background:${c}"></i></div><em>${stat(h, k)}</em></div>`).join('')}</div>
    <div class="stip">點一下能力，看它在戰鬥中的用途</div>
    <h4>形態</h4><div class="forms">${FORMS[h.id].map((fm, i) => { const ok = fm.f && isOpen(h, fm), now = ok && i === formIdx(h);
      return `<div class="fm ${ok ? 'ok' : ''} ${now ? 'now' : ''} ${fm.main ? '' : 'sub'}">${fm.f ? `<button class="demo" data-d="${i}" title="看這個形態的招式">▶</button>` : ''}${fm.f && i ? `<button class="demo cineB" data-c="${i}" title="看變身動畫">🎬</button>` : ''}<b>${now ? '★ ' : ok ? '✔ ' : !fm.f ? '🛠 ' : '🔒 '}${fm.main || fm.name}</b>${fm.main ? fm.name + '<br>' : ''}${!fm.f ? '製作中' : ok ? (now ? '穿著中' : '已解鎖') : canTry(h, i) ? (p.lv >= fm.lv ? `<button class="evo" data-f="${i}">⚔ 進化試煉</button>` : `Lv ${fm.lv} 可挑戰`) : `Lv ${fm.lv}＋試煉`}</div>`; }).join('')}</div>
    <h4>勇者能力</h4><div class="abil">
      <div><i>⚔ 答題戰鬥</i>${h.battle}</div><div><i>🧭 探索</i>${h.explore}</div><div><i>💥 必殺技</i>${skillsOf(h.id).map(k => k.name.split('・').pop()).join('／')}</div>
      <small>※ 答題、探索、必殺能力在戰鬥系統上線後生效</small></div>
    <h4>野外招式與特性</h4><ul>${h.skills.map(t => `<li>${t}</li>`).join('')}</ul>
    <button class="go">${isCur && inGame ? '✔ 繼續使用' : `▶ 以「${h.name}」進入世界`}</button>
    <div class="note">遊戲進度會自動存檔・金幣共用、等級各自分開</div>`;
  $('.tabs').innerHTML = slots.map((s, i) => `<button class="tab ${i === sel ? 'on' : ''}" data-i="${i}" style="--c:${s.h.color}">${s.h.icon} ${s.h.name}<small>Lv ${prog(s.h.id).lv}${S.cur === s.h.id ? '・上次使用' : ''}</small></button>`).join('');
  $('.go').onclick = enter;
  $('.forms').onclick = e => { const cb = e.target.closest('.cineB'); if (cb) { const sl = slots.find(x => x.h === h); if (sl?.g && !CINE) { if (DEMO) { DEMO = null; demoCap.className = ''; } evoCine(sl, FORMS[h.id][+cb.dataset.c], +cb.dataset.c, true); } return; }
    const dm = e.target.closest('.demo'); if (dm) { const sl = slots.find(x => x.h === h); if (sl?.g) demoForm(sl, +dm.dataset.d); return; } const b = e.target.closest('.evo'); if (!b) return; const i = +b.dataset.f, fm = FORMS[h.id][i];
    import('./進化試煉.js').then(m => m.openTrial({ hero: h, form: fm, k: i, lv: prog(h.id).lv, needLv: fm.lv, onFail: render,
      onSave: () => { S.evo[h.id] = i; S.form[h.id] = i; save(); }, onPass: () => { S.evo[h.id] = i; S.form[h.id] = i; save(); if (h.id === S.cur && inGame) wearForm(h); const sl = slots.find(x => x.h === h); render(); if (sl?.g) evoCine(sl, fm, i); else { if (sl) loadSlot(sl); evoFx('✨ 形態進化！', `${h.name} → ${fm.name}`); } } })); };
  $('.stats').onclick = e => { const r = e.target.closest('.row'); if (!r) return; $('.stats').querySelectorAll('.row').forEach(x => x.classList.toggle('pk', x === r));
    $('.stip').innerHTML = `<b style="color:#ffe27a">${r.querySelector('span').textContent}</b>：${r.title}`; };
}
function pick(i) { if (DEMO) { const d = DEMO.s; DEMO = null; demoCap.className = ''; loadSlot(d); } sel = (i + slots.length) % slots.length; render(); showOff(slots[sel]); }
// ── 形態圖鑑（2026-12-23）：6 位勇者 × 5 形態的收集表；點格子 → 關掉圖鑑、示範那個形態的 3D 招式 ──
const TIER_NAME = ['第 1 階', '第 2 階', '第 3 階', '第 4 階', '第 5 階'];
function codexHTML() {
  let got = 0, all = 0, rows = '';
  for (const h of HEROES) { const p = prog(h.id); rows += `<tr><th class="hd">${h.icon} ${h.name}<small>Lv ${p.lv}</small></th>`;
    FORMS[h.id].forEach((fm, i) => { all++; const ok = fm.f && isOpen(h, fm), now = ok && S.cur === h.id && i === formIdx(h), mv = FORM_MOVES[h.id]?.[i + 1]; if (ok) got++;
      const t = n => MOVE_TITLE[n] || n, moves = mv ? `<div class="mv">⚔ ${t(mv[0])}<br><i>✨ ${t(mv[1])}</i></div>` : `<div class="mv"><i>✨ ${skillsOf(h.id)[0].name.split('・').pop()}</i></div>`;
      const tr = !ok && canTry(h, i), st = !fm.f ? '🛠 製作中' : ok ? (now ? '★ 穿著中' : '✔ 已收集') : tr ? (p.lv >= fm.lv ? '⚔ 可以挑戰進化試煉！' : `Lv ${fm.lv} 可挑戰`) : `🔒 Lv ${fm.lv}＋進化試煉`;
      rows += `<td class="t${i + 1} ${ok ? '' : 'lock'} ${tr ? 'try' : ''} ${now ? 'now' : ''}" data-h="${h.id}" data-i="${i}"><b>${fm.name}</b>${moves}<div class="st">${st}</div></td>`; });
    rows += '</tr>'; }
  return `<button class="x">✕ 關閉</button><h2>📖 形態圖鑑</h2><div class="sum">已收集 <b style="color:#ffe27a">${got}</b> / ${all} 個形態</div><div class="bar"><i style="width:${got / all * 100}%"></i></div>
    <table><tr><th></th>${TIER_NAME.map((n, i) => `<th>${n}${i === 0 ? '・初始' : i === 2 ? '・進階' : i === 4 ? '・星神覺醒' : ''}</th>`).join('')}</tr>${rows}</table>
    <div class="tip">點任何一格（鎖住的也可以），就能看那個形態的 3D 招式示範</div>`;
}
function openCodex() { const c = $('.codex'); c.innerHTML = codexHTML(); c.classList.add('on'); }
$('.codexBtn').onclick = openCodex;
$('.codex').onclick = e => { const c = $('.codex');
  if (e.target.closest('.x')) { c.classList.remove('on'); return; }
  const td = e.target.closest('td[data-h]'); if (!td) return; const i = +td.dataset.i, k = slots.findIndex(s => s.h.id === td.dataset.h); if (k < 0 || !FORMS[td.dataset.h][i]?.f) return;
  c.classList.remove('on'); pick(k); const sl = slots[k];
  (function go(n) { if (sl.g) demoForm(sl, i); else if (n < 60) setTimeout(() => go(n + 1), 250); })(0); };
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
  document.getElementById('boot')?.remove();
  loadStage(); open = true; hall.style.display = 'block'; $('.back').style.display = fromGame && inGame ? 'block' : 'none';
  sel = Math.max(0, HEROES.findIndex(h => h.id === S.cur)); render(); showOff(slots[sel]);
  snap = true; if (!raf) loop();
}
function closeHall() { open = false; hall.style.display = 'none'; }
// 殿堂開著時，鍵盤只給殿堂用（← → 換人、Enter 進入、Esc 返回）
addEventListener('keydown', e => {
  if (!open) { if (e.code === 'KeyH' && !e.repeat && inGame) openHall(true); return; }
  e.stopImmediatePropagation(); e.preventDefault();
  if ($('.codex').classList.contains('on')) { if (e.code === 'Escape' || e.code === 'KeyB') $('.codex').classList.remove('on'); return; }   // 圖鑑開著：只能關圖鑑
  if (e.code === 'KeyB') { openCodex(); return; }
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
  for (const s of slots) if (s.mixer) { s.mixer.update(dt); straighten(s.g, s.g.children[0], s.h.id); hallPose(s, dt); aliveIdle(s, dt); if (s.hip && s.g) { s.g.updateMatrixWorld(true); const w = finePin(s, s.hip.getWorldPosition(new THREE.Vector3()), s.g.position); s.hip.position.copy(s.hip.parent.worldToLocal(w)); } }
  // 取景：勇者正面、置中在空白區，身高約佔空白區 82%
  const s = slots[sel], fa = freeArea(w, hh);
  cam.aspect = fa.w / fa.h; cam.setViewOffset(fa.w, fa.h, -fa.x, -fa.y, w, hh);
  const H = 2.6 * 1.12, need = H / (s.sword ? 0.56 : 0.82), fit = Math.max(need, (1.6 / 0.8) / cam.aspect);   // 窄空白區時以寬度為準
  const dist = (fit / 2) / Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
  const d = new THREE.Vector3(F.x - s.x, 0, F.z - s.z).normalize();   // 勇者→圓心
  const wantPos = new THREE.Vector3(s.x, H * 0.5 + 0.9, s.z).addScaledVector(d, dist);
  const wantLook = new THREE.Vector3(s.x, H * 0.5, s.z);
  const k = snap ? 1 : Math.min(1, dt * 3); snap = false; cam.position.lerp(wantPos, k); look.lerp(wantLook, k); cam.lookAt(look);
  if (!DEMO && s.cur === 'idle' && t - (s.shown || 0) > (s.h.id === 'sword' && !s.fine ? 4.5 : 7)) { s.shown = t; if (s.h.id !== 'sword' || s.fine) showOff(s); }   // 劍士轉劍；其他勇者秀招式   // 選中的勇者每 7 秒秀一次招式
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
  if (cineUpdate(dt, w, hh)) { R.render(S3, cam); return; }
  if (ak !== arrKey) { arrKey = ak; const [l, r] = hall.querySelectorAll('.arr'), cy = fa.y + fa.h * 0.5 + 'px';
    l.style.left = fa.x + 14 + 'px'; l.style.top = cy; r.style.left = fa.x + fa.w - 64 + 'px'; r.style.right = 'auto'; r.style.top = cy; }
  R.render(S3, cam);
}

// 勇者之泉四周 8 個點都能回殿堂（泉水本身擋住，站在池邊就會出現按鈕）
for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ACTS.push({ x: Math.sin(a) * 7.6, z: Math.cos(a) * 7.6, r: 3.4, btn: '👥 勇者殿堂', act: () => openHall(true) }); }

// 一進遊戲先把上次的勇者穿上，再打開殿堂讓玩家選
apply(S.cur);
const INTRO = [
  ['天空中有一顆守護世界的<em>「星核」</em>。<br>它記得每個人學會的每一件事。', 0],
  ['三年前的一個晚上，<em>深淵惡魔</em>從地底醒來，打碎了星核。<br>星核變成 <em>7 片星紋碎片</em>，掉到世界的 7 個地方……', 1],
  ['星光熄滅前，星核用最後的力量照亮星落鎮，<br>選中了 <em>6 位勇者</em>。', 1],
  ['三年過去，勇者們準備好了。<br><em>找回 7 片星紋碎片，讓星核重新發光！</em>', 0]];
function playIntro(done) {
  document.getElementById('boot')?.remove();
  const el = document.createElement('div'); el.id = 'intro';
  el.innerHTML = '<div class="core"></div><p></p><button class="skip">跳過 ▶▶</button>'; document.body.appendChild(el);
  const p = el.querySelector('p'), core = el.querySelector('.core'); let i = -1, tm = 0, fin = false;
  const end = () => { if (fin) return; fin = true; clearTimeout(tm); el.remove(); S.intro = 1; save(); done(); };
  const next = () => { clearTimeout(tm); if (++i >= INTRO.length) return end();
    p.classList.remove('on'); setTimeout(() => { p.innerHTML = INTRO[i][0]; core.classList.toggle('broken', !!INTRO[i][1] || i === 2); p.classList.add('on'); }, i ? 400 : 50);
    tm = setTimeout(next, 6500); };
  el.querySelector('.skip').onclick = e => { e.stopPropagation(); end(); };
  el.onclick = next; el.style.display = 'flex'; next();
}
if (S.intro && /[?&]from=/.test(location.search)) {   // 從森林、草原回來：直接用原本的勇者進城，不再跳選角畫面
  document.getElementById('boot')?.remove(); sel = Math.max(0, HEROES.findIndex(h => h.id === S.cur));
  const h = slots[sel].h; apply(h.id); inGame = true;
} else {   // 打開遊戲：先播片頭動畫，再進旁白（第一次）或勇者殿堂
  const go = () => S.intro ? openHall(false) : playIntro(() => openHall(false));
  import('./片頭.js').then(m => m.playOpening(go)).catch(go);
}
window.__HEROSEL = { HEROES, S, FORMS, evoCine, curForm, playIntro, apply, openHall, gainExp, pick, enter, slots, cycleForm, snap: () => { snap = true; } };   // 測試用
