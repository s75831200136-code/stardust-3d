// ════════ 首領三段難度（v400）：普通／英雄／傳說 ════════
// 打贏普通 → 開英雄；打贏英雄 → 開傳說。普通打贏沒有，看各地圖原本的存檔（boss.beaten），這裡只記英雄、傳說
// 英雄、傳說固定用「標準」強度、最多 28 題，不受家長設定的「魔物攻擊力」「首領題數」影響；科目比例照家長設定
// hp、hit：血量、攻擊倍率，用 工具/平衡模擬/合併.mjs 算過（傳說：滿裝、答對 75%，剋星勇者約 56%、其他約 41% 打贏）
// backCut、backMin（v404）：答對後的反擊，每多連對 1 題少 backCut，最低剩 backMin；ail：反擊附帶壞狀態的機率再打折。題目全對，普通裝備不喝藥水也會贏
import { REMATCH_CORE } from './材料掉落.js';
export const DIFF = [null,
  { id: 1, name: '普通', icon: '🌱', hp: 1, hit: 1 },
  { id: 2, name: '英雄', icon: '⚔️', hp: 1.2, hit: 1.12, backCut: 0.25, backMin: 0.15, ail: 0.5, n: 28, color: '#ffb02a' },
  { id: 3, name: '傳說', icon: '🌟', hp: 1.1, hit: 0.87, backCut: 0.2, backMin: 0.2, ail: 0.5, n: 28, noItems: true, color: '#d78bff' }];
const KEY = 'stardust3d-diff-v1', rd = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
export const wins = name => { const w = rd().won?.[name] || []; return [0, 0, w[0] | 0, w[1] | 0]; };   // [ , , 英雄次數, 傳說次數]
export const opened = (name, beaten, d) => d <= 1 || (d === 2 ? !!beaten : wins(name)[2] > 0);

const sel = {};   // 這次選的難度（重新整理就回到普通）
export const choose = (name, d) => { sel[name] = d; };
// 每隻首領的機制不同，血量分開校正，讓六隻的勝率差不多（工具/平衡模擬/合併.mjs）
export const BOSS_HP = { 古樹守衛: [1.2, 1.1], 星焰獅王: [1.15, 0.92], 嵐羽鷹王: [1.35, 1.12], 星核巨像: [1.12, 0.95], 雷霆龍王: [1.2, 1.3], 星潮鯨皇: [1.1, 1.1] }, BOSS_HIT = { 雷霆龍王: [1.12, 1.1], 星潮鯨皇: [1.12, 1.3] };   // [英雄, 傳說]；沒列的用上面的 hp、hit
export const diffOf = name => { const D = DIFF[sel[name] || 1]; const h = BOSS_HP[name]?.[D.id - 2]; return h ? { ...D, hp: h, hit: BOSS_HIT[name]?.[D.id - 2] ?? D.hit } : D; };

let last = null;   // 剛打贏的那一場，給掉落用
export function diffWin(name, d) {
  last = null; if (d < 2) return null;
  const S = rd(), w = (S.won ||= {})[name] ||= [0, 0], first = !(w[d - 2] | 0); w[d - 2] = (w[d - 2] | 0) + 1;
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
  return last = { name, d, first };
}
export const takeWin = name => { const w = last?.name === name ? last : null; last = null; return w; };
export const winNote = w => !w ? '' : w.first ? (w.d === 2 ? `🏅 第一次打贏英雄難度！得到 ${REMATCH_CORE[w.name]}，傳說難度開啟了！` : '🌟 第一次打贏傳說難度！太厲害了！') : `${DIFF[w.d].icon} 打贏${DIFF[w.d].name}難度`;

// ── 挑戰畫面上的三個按鈕 ──
export const DIFF_CSS = `#qPan .dfs{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:0 0 8px}
#qPan .dfs button{min-height:58px;padding:4px 6px;border:3px solid #ffffff33;border-radius:16px;background:#ffffff14;color:#fff;font-size:20px;font-weight:bold;line-height:1.3}
#qPan .dfs button.on{border-color:#7cff9a;background:#2f9e5a55}#qPan .dfs button:disabled{opacity:.55}#qPan .dfs small{display:block;font-size:16px;font-weight:normal;color:#cfe4ff}
@media (max-width:600px),(max-height:520px){#qPan .dfs button{min-height:0;font-size:16px}}`;
export function diffRow(name, beaten) {
  const w = wins(name), cur = diffOf(name).id;
  return `<div class="dfs">${[1, 2, 3].map(d => { const D = DIFF[d], ok = opened(name, beaten, d), won = d === 1 ? beaten : w[d];
    return `<button data-d="${d}" class="${d === cur ? 'on' : ''}" ${ok ? '' : 'disabled'}>${ok ? D.icon : '🔒'} ${D.name}<small>${!ok ? `先打贏${DIFF[d - 1].name}` : won ? '✅ 打贏過' : '還沒打贏'}</small></button>`; }).join('')}</div>`;
}
export function diffTip(name) {
  const d = diffOf(name).id, w = wins(name), core = REMATCH_CORE[name];
  return d === 1 ? '' : d === 2 ? `⚔️ <b>英雄</b>：首領更強，最多 28 題，補血藥水 2 瓶。${w[2] ? `有一半機會拿到${core}` : `第一次打贏一定拿到<b>${core}</b>`}<br>`
    : `🌟 <b>傳說</b>：<b>不能用道具</b>，最多 28 題。先補滿血再來！有一半機會拿到${core}<br>`;
}
