// ════════ 首領挑戰前的畫面（v395）：剋星勇者、建議等級、直接換勇者；追趕加成也放這裡 ════════
// 六張野外地圖、石語城、潮汐港、星落鎮共用。勇者外觀規則跟 星落鎮格局/選角.js 的 FORMS／formIdx／wearForm 一樣，改的時候兩邊都要改
import { open, shut } from './任務面板.js';
import { ARMORS, ARMOR_KEY } from './防具資料.js';
import { NAME as EC, NEMESIS_ID, NEM_MUL as EC_MUL } from './月蝕獅王.js';
import { choose, opened, diffRow, diffTip, DIFF_CSS } from './三段難度.js'; import { gateRow } from './首領套裝.js';

const HK = 'stardust3d-heroes-v1', rd = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
const T = { mage: '星辰法師', knight: '鋼盾騎士', assassin: '月影刺客', archer: '疾風弓手', berserker: '狂焰鬥士' };
export const HERO_LIST = [
  ['sword', '星落勇者・晨', '晨', { clip: 'slash', ranged: false }], ['mage', '星辰法師・瑠星', '法師', { clip: 'cast_a_spell', ranged: true, color: 0x7ce8ff }],
  ['knight', '鋼盾騎士・雷恩', '騎士', { clip: 'chop', ranged: false }], ['assassin', '月影刺客・夜', '刺客', { clip: 'box_02', ranged: false }],
  ['archer', '疾風弓手・颯', '弓手', { clip: 'shoot', ranged: true, color: 0x9cf58a }], ['berserker', '狂焰鬥士・焰牙', '鬥士', { clip: 'chop', ranged: false }]];
const nameOf = id => HERO_LIST.find(h => h[0] === id)[1];
const curId = S => HERO_LIST.some(h => h[0] === S.cur) ? S.cur : 'sword';

// ── 剋星勇者：打這隻首領，傷害 ×1.25（所有難度）──
export const NEMESIS = { 古樹守衛: 'berserker', 星焰獅王: 'assassin', 嵐羽鷹王: 'archer', 星核巨像: 'mage', 雷霆龍王: 'knight', 星潮鯨皇: 'sword', [EC]: NEMESIS_ID };
export const NEM_MUL = 1.25;
export const nemK = boss => boss === EC ? EC_MUL : NEM_MUL;   // v422 月蝕獅王的剋星倍率另外算
export const isNemesis = (boss, id = curId(rd(HK))) => NEMESIS[boss] === id;
export const nemMul = boss => isNemesis(boss) ? nemK(boss) : 1;

// ── 追趕加成：比等級最高的勇者低 10 級以上，經驗 ×2 ──
export const CATCH_GAP = 10;
export function expMul(id, S = rd(HK)) {
  id ||= curId(S); const L = Object.values(S.lv || {}).map(p => p?.lv | 0);
  return Math.max(1, ...L) - Math.max(1, S.lv?.[id]?.lv | 0) >= CATCH_GAP ? 2 : 1;
}
export const xpTag = () => expMul() > 1 ? '（🚀 追趕加成 ×2）' : '';
export const bossXp = s => { const k = expMul(); return k > 1 ? s.replace(/EXP \+(\d+)/, (_, n) => `EXP +${n * k}${xpTag()}`) : s; };   // 首領獎勵的文字

// ── 換勇者 ──
export function lookOf(id, S) {   // 這位勇者現在穿哪一套
  const lv = S.lv?.[id]?.lv || 1, evo = S.evo?.[id] ?? [10, 20, 35, 50].filter(n => lv >= n).length, tier = id === 'sword' ? 0 : S.armor?.[id] | 0, v = S.form?.[id], top = Math.min(4, Math.max(evo, tier));
  let i = v != null && v <= top ? v : top, worn = id === 'sword' && ARMORS.find(a => a.id === rd(ARMOR_KEY).worn?.sword);
  if (worn) i = worn.tier;
  const [f, tint] = id === 'sword' ? [['勇者_動作', '勇者_霧嶺皮甲_動作', '勇者_晨星騎士鎧_動作', '勇者_星君星冠鎧_動作', '勇者_天璇星神鎧_動作'][i], null]
    : [[`${T[id]}_動作`, null], [`${T[id]}_動作`, 'leather'], [`${T[id]}_進階_動作`, null], [`${T[id]}_進階_動作`, 'gold'], [`勇者_${T[id]}_天璇星神鎧_動作`, null]][i];
  return { i, look: { id, f, tint, ...HERO_LIST.find(h => h[0] === id)[3] } };
}
export async function switchHero(id, HERO) {
  const S = rd(HK), old = curId(S); if (id === old) return; S.lv ||= {};
  S.lv[old] = { lv: HERO.lv, exp: HERO.exp }; S.cur = id; const p = S.lv[id] ||= { lv: 1, exp: 0 };
  try { localStorage.setItem(HK, JSON.stringify(S)); localStorage.setItem('stardust3d-look', JSON.stringify(lookOf(id, S).look)); } catch { return; }
  HERO.lv = Math.max(1, p.lv | 0); HERO.exp = Math.max(0, p.exp | 0); HERO.hp = null;   // 血量照原本的比例，下一次用到時重算
  await window.__WEAR?.();
}

const CSS = `#qPan .bg-top{text-align:center;font-size:20px;line-height:1.5;margin:2px 0 8px}#qPan .bg-top b{color:#ffe27a}
#qPan .bg-h{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}
#qPan .bg-h button{position:relative;padding:4px 2px 8px;border:3px solid #ffffff33;border-radius:16px;background:#ffffff14;color:#fff;font-size:17px;line-height:1.35;min-height:150px}
#qPan .bg-h img{display:block;width:100%;height:112px;object-fit:contain}#qPan .bg-h small{display:block;font-size:16px;color:#cfe4ff}
#qPan .bg-h .on{border-color:#7cff9a;background:#2f9e5a55}#qPan .bg-h .nem{box-shadow:0 0 16px #ffb02a;border-color:#ffb02a}#qPan .bg-h .nem.on{border-color:#7cff9a}
#qPan .bg-h em{display:block;font-style:normal;font-size:16px;color:#ffd35a}
#qPan .bg-tip{min-height:58px;margin:10px 0 2px;padding:8px 14px;border-radius:14px;background:#0004;text-align:center;font-size:19px;line-height:1.5}#qPan .bg-tip b{color:#ffe27a}#qPan .bg-tip .w{color:#ffb0a0}
@media (max-width:700px){#qPan .bg-h{grid-template-columns:repeat(3,1fr)}}
@media (max-width:600px),(max-height:520px){#qPan .bg-top,#qPan .bg-tip{font-size:16px;min-height:0}#qPan .bg-h img{height:66px}#qPan .bg-h button{min-height:0;font-size:16px}}`;

// boss：地圖的 BOSS（lv0、lv）；go 開打、no 先不要；changed：換好勇者後請地圖更新等級牌
export function bossGate({ boss, name, HERO, pause, go, no, changed }) {
  if (!document.getElementById('bgCss')) { const s = document.createElement('style'); s.id = 'bgCss'; s.textContent = CSS + DIFF_CSS; document.head.appendChild(s); }
  let ok = false, busy = false; const nem = NEMESIS[name], need = Math.max(1, boss.lv0 - 2);
  const b = open(`👑 挑戰 ${name}`, { pause, leave: '先不要', shutCb: () => ok ? go() : no?.() });
  const draw = () => {
    const S = rd(HK), cur = curId(S), my = HERO.lv, mine = cur === nem;
    const tip = diffTip(name) + (mine ? `🎯 <b>${nameOf(cur)}</b>是${name}的剋星，打牠的傷害 <b>×${nemK(name)}</b>！` : `換成剋星勇者<b>${nameOf(nem)}</b>，傷害會變成 <b>×${nemK(name)}</b>。`)
      + (my < need ? `<br><span class="w">⚠ 建議 Lv${need} 以上，現在 Lv${my}，會比較辛苦。先去打魔物升級吧！</span>` : `<br>建議 Lv${need} 以上，現在 Lv${my}，可以挑戰！`)
      + (expMul(cur, S) > 1 ? '<br>🚀 追趕加成 ×2：這位勇者拿到的經驗加倍' : '');
    b.innerHTML = `<div class="bg-top">首領 Lv${boss.lv}　${name === EC ? '' : '選難度，再'}選一位勇者上場</div>${diffRow(name, boss.beaten)}<div class="bg-h">${HERO_LIST.map(([id, , w]) => `<button data-h="${id}" class="${id === cur ? 'on' : ''} ${id === nem ? 'nem' : ''}"><img alt="" src="../模型/角色/立像/${encodeURIComponent(w + (lookOf(id, S).i + 1))}.webp">${T[id] || '星落勇者'}<small>Lv${S.lv?.[id]?.lv || 1}${id === cur ? '・上場' : ''}</small>${id === nem ? `<em>🎯 剋星 ×${nemK(name)}</em>` : ''}</button>`).join('')}</div>${gateRow(name)}<div class="bg-tip">${tip}</div><div class="ft"><button class="go">⚔️ 開始挑戰</button></div>`;
    b.querySelector('.go').onclick = () => { if (busy) return; ok = true; shut(); };
    b.querySelectorAll('[data-d]').forEach(e => e.onclick = () => { if (busy || !opened(name, boss.beaten, +e.dataset.d)) return; choose(name, +e.dataset.d); draw(); });
    b.querySelectorAll('[data-h]').forEach(e => e.onclick = async () => {
      if (busy || e.dataset.h === cur) return; busy = true; b.querySelector('.go').disabled = true; b.querySelector('.bg-tip').textContent = '換人中……';
      try { await Promise.race([switchHero(e.dataset.h, HERO), new Promise(r => setTimeout(r, 8000))]); changed?.(); } finally { busy = false; if (b.isConnected) draw(); }
    });
  };
  draw();
}
