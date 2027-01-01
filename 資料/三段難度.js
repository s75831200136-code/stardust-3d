// ════════ 首領三段難度（v400）：普通／英雄／傳說 ════════
// 打贏普通 → 開英雄；打贏英雄 → 開傳說。普通打贏沒有，看各地圖原本的存檔（boss.beaten），這裡只記英雄、傳說
// 英雄、傳說固定用「標準」強度、最多 28 題，不受家長設定的「魔物攻擊力」「首領題數」影響；科目比例照家長設定
// hp、hit：血量、攻擊倍率，用 工具/平衡模擬/合併.mjs 算過（傳說：滿裝、答對 75%，剋星勇者約 56%、其他約 41% 打贏）
// backCut、backMin（v404）：答對後的反擊，每多連對 1 題少 backCut，最低剩 backMin；ail：反擊附帶壞狀態的機率再打折。題目全對，普通裝備不喝藥水也會贏
import { REMATCH_CORE } from './材料掉落.js'; import { NAME as EC, TITLE as EC_TITLE, DF as EC_DF, HP_N, hpK, MOON, winN as ecWins } from './月蝕獅王.js';
import * as NBS from './夜晚首領.js';
export const DIFF = [null,
  { id: 1, name: '普通', icon: '🌱', hp: 1, hit: 1 },
  { id: 2, name: '英雄', icon: '⚔️', hp: 1.2, hit: 1.12, backCut: 0.25, backMin: 0.15, ail: 0.5, n: 28, color: '#ffb02a' },
  { id: 3, name: '傳說', icon: '🌟', hp: 1.1, hit: 0.87, backCut: 0.2, backMin: 0.2, ail: 0.5, n: 28, noItems: true, color: '#d78bff' },
  // v474 神話（12/31 兒子：首領太弱，打不掉他半條血）：打贏傳說才開。機制照傳說（id 還是 3），差在血量、攻擊，還有連續答對時反擊不會變小
  // 用 工具/平衡模擬/神話.mjs 照他的裝備算：答對 100% 一定贏、97% 約 88%、94% 約 70%、90% 約 50% 打贏；一場下來血量大多會掉到一半以下
  { id: 3, myth: 1, name: '神話', icon: '🔥', backCut: 0.05, backMin: 0.8, ail: 0.5, n: 28, noItems: true, color: '#ff7a3a' }];
const MYTH = { 古樹守衛: [1.2, 1], 星焰獅王: [1.25, 1], 嵐羽鷹王: [1.2, 0.92], 星核巨像: [1.15, 0.98], 雷霆龍王: [1.5, 2.6], 星潮鯨皇: [1.45, 2.1] }, EC_MYTH = { hp: 1.09, hit: 1.25, backCut: 0.05, backMin: 0.8 };   // [血量, 攻擊]
const KEY = 'stardust3d-diff-v1', rd = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
export const wins = name => { const w = rd().won?.[name] || []; return [0, 0, w[0] | 0, w[1] | 0, w[2] | 0]; };   // [ , , 英雄次數, 傳說次數, 神話次數]
export const opened = (name, beaten, d) => d <= 1 || (d === 5 ? !!NBS.NB[name] && wins(name)[2] > 0 : d === 2 ? !!beaten : name === EC ? ecWins() > 0 : wins(name)[d - 1] > 0);

export const RUSH = { df: null }, RUSH_TITLE = '連戰霸主', RUSH_KEY = '首領連戰', INF_TITLE = '無限勇者', INF_KEY = '無限首領戰', INF_NEED = 10;   // v476 首領連戰（時光屋/首領連戰.js）：打的時候用這一關的強度，不記成打贏英雄、傳說
const rushS = () => { try { return JSON.parse(localStorage.getItem('stardust3d-rush-v1')) || {}; } catch { return {}; } };
const sel = {};   // 這次選的難度（重新整理就回到普通）
export const choose = (name, d) => { sel[name] = d; };
// 每隻首領的機制不同，血量分開校正，讓六隻的勝率差不多（工具/平衡模擬/合併.mjs）
export const BOSS_HP = { 古樹守衛: [1.2, 1.1], 星焰獅王: [1.15, 0.92], 嵐羽鷹王: [1.35, 1.12], 星核巨像: [1.12, 0.95], 雷霆龍王: [1.2, 1.3], 星潮鯨皇: [1.1, 1.1] }, BOSS_HIT = { 雷霆龍王: [1.12, 1.1], 星潮鯨皇: [1.12, 1.3] };   // [英雄, 傳說]；沒列的用上面的 hp、hit
// 科目公平（v425）：弱點科目答對 ×1.4，家長把那科關掉就少了這份傷害，會變難 → 血量少一點，補到和混合科目差不多
// [弱點, 強項, [普通, 英雄, 傳說]]，每格 [強項科目 0% 時的血量倍率, 強項科目 100% 時]，中間照比例；用 工具/平衡模擬/科目換算_求值.mjs 算的
// 弱點科目有 25% 以上就完全不變（預設 50/25/25 也是）；只會變簡單，不會變難。開戰時算一次，打到一半改比例不會變
// fairK 開始
export const FAIR = {
  古樹守衛: ['math', 'chinese', [[.944, .81], [.906, .861], [.956, .787]]], 星焰獅王: ['english', 'math', [[.937, .81], [.921, .846], [.95, .818]]],
  嵐羽鷹王: ['chinese', 'english', [[.935, .825], [.904, .859], [.948, .786]]], 星核巨像: ['math', 'chinese', [[.908, .848], [.906, .851], [.955, .814]]],
  雷霆龍王: ['english', 'math', [[.907, .857], [.897, .893], [.92, .835]]], 星潮鯨皇: ['math', 'chinese', [[.903, .857], [.9, .867], [.914, .865]]] };
export function fairK(name, d, set) {
  const F = FAIR[name]; if (!F) return 1; const v = k => Math.max(0, +set?.[k] || 0), s = v('english') + v('chinese') + v('math'); if (!s) return 1;   // 全部沒設＝照題庫自然比例，當作混合
  const miss = 1 - Math.min(1, v(F[0]) / s * 4), [a, b] = F[2][d - 1]; return 1 - miss * (1 - a - (b - a) * v(F[1]) / s);
}
// fairK 結束
const fair = (name, D) => { const k = fairK(name, D.id, globalThis.QE?.settings?.().subj); return k < 1 ? { ...D, fair: k } : D; };
export const lvOf = name => sel[name] || 1;   // 這次選第幾段（1～4）；神話的 id 也是 3，要分開看用這個
export const diffOf = name => { if (RUSH.df) return RUSH.df; if (name === EC) { const m = sel[EC] === 4 ? EC_MYTH : 0; return { ...EC_DF, ...(m ? { ...m, myth: 1, name: '神話', icon: '🔥', color: '#ff7a3a' } : {}), hp: (HP_N[globalThis.QE?.bossN?.()] ?? EC_DF.hp) * hpK(globalThis.QE?.settings?.().subj) * (m ? m.hp : 1) }; }   // v422 只有一種強度，題數照家長設定
  if (sel[name] === 5) return fair(name, NBS.DF(name));   // v475 夜晚首領
  const D = DIFF[sel[name] || 1]; if (D.myth) return fair(name, { ...D, hp: MYTH[name][0], hit: MYTH[name][1] }); const h = BOSS_HP[name]?.[D.id - 2]; return fair(name, h ? { ...D, hp: h, hit: BOSS_HIT[name]?.[D.id - 2] ?? D.hit } : D); };

// ════════ 野外難度（v415）：每張地圖各自選，在星門面板裡；記在同一個存檔的 wild（重開遊戲還在） ════════
// 打贏該圖首領的普通／英雄，就開該圖野外的英雄／傳說。數值用 工具/平衡模擬/野外.mjs 算過：同樣的答對率，每題賺的金幣和普通差不多（傳說約多一成），不會變成刷金幣的方法
// gold：金幣、經驗倍率；drop：材料掉落機率倍率；core：稀有核心的機率倍率
export const WILD = [null,
  { id: 1, name: '普通', icon: '🌱', n: 8, gold: 1, drop: 1, core: 1 },
  { id: 2, name: '英雄', icon: '⚔️', hp: 1.6, hit: 1.1, backCut: 0.25, backMin: 0.15, ail: 0.5, n: 12, gold: 1.5, drop: 1.5, core: 1.25, color: '#ffb02a' },
  { id: 3, name: '傳說', icon: '🌟', hp: 1.8, hit: 1.05, backCut: 0.2, backMin: 0.2, ail: 0.5, n: 12, gold: 2, drop: 2, core: 1.5, noItems: true, color: '#d78bff' }];
export const wildOf = boss => { if (globalThis.__NIGHT) return WILD[2]; const d = rd().wild?.[boss] | 0; return WILD[d === 2 || d === 3 && wins(boss)[2] > 0 ? d : 1]; };
export const setWild = (boss, d) => { const S = rd(); (S.wild ||= {})[boss] = d; wr(S); };
export function wildRow(boss, beaten) {
  const cur = wildOf(boss).id;
  return `<div class="wd"><b>⚔️ 這張地圖的魔物要多強？</b><div class="wr">${[1, 2, 3].map(d => { const D = WILD[d], ok = opened(boss, beaten, d);
    return `<button data-wild="${d}" class="${d === cur ? 'on' : ''}" ${ok ? '' : 'disabled'}>${ok ? D.icon : '🔒'} ${D.name}<small>${ok ? (d === 1 ? '原本的樣子' : `金幣、經驗 ×${D.gold}`) : `先打贏${boss}（${DIFF[d - 1].name}）`}</small></button>`; }).join('')}</div>
    <p>${cur === 1 ? '魔物最多 8 題。英雄、傳說的題目比較難，獎勵也比較多。' : cur === 2 ? '魔物更強，最多 12 題，一半是要多想一步的題目。材料也更容易掉。' : '魔物最強，最多 12 題，一半是小三、小四程度的題目，<b>不能用道具</b>。材料最容易掉。'}</p></div>`;
}

// ── 傳說的獎勵（v412）：專屬稱號、傳說之印 ──
export const TITLES = { 古樹守衛: '千年樹之友', 星焰獅王: '獅皇認可者', 嵐羽鷹王: '天穹馭風者', 星核巨像: '星核解謎人', 雷霆龍王: '萬雷領航者', 星潮鯨皇: '萬潮守護者' };
export const NIGHT_TITLES = { [EC]: EC_TITLE, ...Object.fromEntries(Object.entries(NBS.NB).map(([b, x]) => ['夜晚' + b, x.title])) }, ALL_TITLES = { ...TITLES, ...NIGHT_TITLES, [RUSH_KEY]: RUSH_TITLE, [INF_KEY]: INF_TITLE };   // v422 黑夜森林的稱號：不算傳說難度，也不會補發傳說之印
export const SEAL = '傳說之印';
const wr = S => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
export const hasTitle = name => name === RUSH_KEY ? (rushS().win | 0) > 0 : name === INF_KEY ? (rushS().ib?.k | 0) >= INF_NEED : name === EC ? ecWins() > 0 : name.startsWith('夜晚') ? NBS.nightN(name.slice(2)) > 0 : wins(name)[3] > 0;
// 目前顯示的稱號：沒選過＝第一個拿到的；選「不顯示」＝空白
export const title = () => { const t = rd().title; if (t === '') return ''; const n = t && hasTitle(t) ? t : Object.keys(ALL_TITLES).find(hasTitle); return n ? ALL_TITLES[n] : ''; };
export const setTitle = name => { const S = rd(); S.title = name; wr(S); };
export const titleTag = () => { const t = title(); if (t && !document.getElementById('ttCss')) { const s = document.createElement('style'); s.id = 'ttCss'; s.textContent = '.tt-tag+b .bh-t{display:none}.tt-tag+b{flex:none!important}@media(max-width:900px){.bh-top .tt-tag{font-size:11px!important;padding:0 6px!important}}'; document.head.appendChild(s); }   // 有稱號時，血條上的頭銜先收起來，名字才放得下
  return t ? `<span class="tt-tag" style="flex:none;padding:1px 9px;border-radius:10px;border:1px solid #ffd75a;background:linear-gradient(#5a3a8a,#33205a);color:#ffe27a;font:bold 13px 'Microsoft JhengHei',sans-serif;white-space:nowrap">🌟 ${t}</span>` : ''; };
// 傳說之印：每位首領第一次打贏傳說一定有；之後的機率在 材料掉落.js。回傳 true＝這次是「第一次」的那一個
export function sealFirst(name) { const S = rd(); if (S.sg?.[name]) return false; (S.sg ||= {})[name] = 1; wr(S); return true; }
// 更新以前就打贏傳說的人：每位首領補發 1 個（只補一次）；回傳補了幾位
export function sealBack() {
  const L = Object.keys(TITLES).filter(n => hasTitle(n) && !rd().sg?.[n]); if (!L.length) return [];
  try { const C = JSON.parse(localStorage.getItem('stardust3d-craft-v1')) || {}; C.bag ||= {}; C.bag[SEAL] = (C.bag[SEAL] | 0) + L.length; localStorage.setItem('stardust3d-craft-v1', JSON.stringify(C)); L.forEach(sealFirst); } catch { return []; }
  return L;
}

let last = null;   // 剛打贏的那一場，給掉落用
export function diffWin(name, d) {
  last = null; if (d < 2 || RUSH.df) return null; if (sel[name] === 5) return last = { name, d: 5, night: 1, ...NBS.nightWin(name) }; if (d === 3 && sel[name] === 4) d = 4;
  const S = rd(), w = (S.won ||= {})[name] ||= [0, 0], first = !(w[d - 2] | 0); w[d - 2] = (w[d - 2] | 0) + 1;
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
  return last = { name, d, first };
}
export const takeWin = name => { const w = last?.name === name ? last : null; last = null; return w; };
export const winNote = w => !w ? '' : w.night ? w.first ? `🏅 第一次打贏${NBS.NB[w.name].n}！得到稱號「${NBS.NB[w.name].title}」和月露 ×6！` : `🌙 又打贏${NBS.NB[w.name].n}了！` : w.first && w.d === 4 ? `🔥 第一次打贏神話難度！你是真正的大英雄！` : w.first ? (w.d === 2 ? `🏅 第一次打贏英雄難度！得到 ${REMATCH_CORE[w.name]}，首領和野外的傳說難度都開啟了！` : `🌟 第一次打贏傳說難度！得到稱號「${TITLES[w.name]}」和 ${SEAL}！`) : `${DIFF[w.d].icon} 打贏${DIFF[w.d].name}難度`;

// ── 挑戰畫面上的三個按鈕 ──
export const DIFF_CSS = `#qPan .dfs{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;margin:0 0 8px}
#qPan .dfs button{min-height:58px;padding:4px 6px;border:3px solid #ffffff33;border-radius:16px;background:#ffffff14;color:#fff;font-size:20px;font-weight:bold;line-height:1.3}
#qPan .dfs button.on{border-color:#7cff9a;background:#2f9e5a55}#qPan .dfs button:disabled{opacity:.55}#qPan .dfs small{display:block;font-size:16px;font-weight:normal;color:#cfe4ff}
@media (max-width:600px),(max-height:520px){#qPan .dfs button{min-height:0;font-size:16px}}`;
export function diffRow(name, beaten) {
  if (name === EC) { if (!ecWins()) return ''; const c = lvOf(EC); return `<div class="dfs">${[[1, '🌘 月蝕', '原本的樣子'], [4, '🔥 神話', '最強的獅王']].map(([d, t, s]) => `<button data-d="${d}" class="${d === c ? 'on' : ''}">${t}<small>${s}</small></button>`).join('')}</div>`; }
  const w = wins(name), cur = lvOf(name);
  return `<div class="dfs">${[1, 2, 3, 4].map(d => { const D = DIFF[d], ok = opened(name, beaten, d), won = d === 1 ? beaten : w[d];
    return `<button data-d="${d}" class="${d === cur ? 'on' : ''}" ${ok ? '' : 'disabled'}>${ok ? D.icon : '🔒'} ${D.name}<small>${!ok ? `先打贏${DIFF[d - 1].name}` : won ? '✅ 打贏過' : '還沒打贏'}</small></button>`; }).join('')}${NBS.NB[name] ? (ok => `<button data-d="5" class="${cur === 5 ? 'on' : ''}" style="background:#1a2a6a99" ${ok ? '' : 'disabled'}>${ok ? '🌙' : '🔒'} 夜晚<small>${!ok ? '先打贏英雄' : NBS.nightN(name) ? '✅ 打贏過' : NBS.NB[name].n}</small></button>`)(opened(name, beaten, 5)) : ''}</div>`;
}
export function diffTip(name) {
  if (lvOf(name) === 5) return `🌙 <b>${NBS.NB[name].n}</b>：看天上的月亮！答對亮 1 格，答錯暗 ${MOON.WRONG} 格。滿月時答對更痛，<b>全黑時牠會放大招</b>！可以用藥水。${NBS.nightN(name) ? '' : `第一次打贏拿到稱號「${NBS.NB[name].title}」和月露 ×6`}<br>`;
  if (lvOf(name) === 4) return `🔥 <b>神話</b>：首領最強的樣子！<b>答對也會被反擊</b>，${name === EC ? '可以喝藥水' : '<b>不能用道具</b>'}。先補滿血再來。${name !== EC && !wins(name)[4] ? '第一次打贏一定掉 1 件首領套裝' : '套裝最容易掉'}！<br>`;
  if (name === EC) return `🌘 <b>看天上的月亮</b>：答對亮 1 格，答錯暗 ${MOON.WRONG} 格。滿月時答對更痛，<b>全黑時牠會放大招</b>！可以用藥水。${hasTitle(EC) ? '' : `<br>第一次打贏拿到稱號「${EC_TITLE}」和月露 ×6`}<br>`;
  const d = diffOf(name).id, w = wins(name), core = REMATCH_CORE[name];
  return d === 1 ? '' : d === 2 ? `⚔️ <b>英雄</b>：首領更強，最多 28 題，補血藥水 2 瓶。${w[2] ? `有一半機會拿到${core}` : `第一次打贏一定拿到<b>${core}</b>`}<br>`
    : `🌟 <b>傳說</b>：<b>不能用道具</b>，最多 28 題。先補滿血再來！${w[3] ? `有一半機會拿到${SEAL}` : `第一次打贏一定拿到稱號「${TITLES[name]}」和<b>${SEAL}</b>`}，也有一半機會拿到${core}<br>`;
}
