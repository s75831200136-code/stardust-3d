// 🎒 背包裡有什麼（v381）：只讀現有存檔整理成一份清單，數量不另外存一份
// 唯一多記的是「看過的名稱」（紅點用）：stardust3d-bagseen-v1 = { 名稱: 1 }
import { ARMORS, ARMOR_KEY } from './防具資料.js';
import { potions, POTIONS, books, BOOKS, relics } from './背包.js';
import { RECIPES } from './合成配方.js';
import { brewOf } from './合成道具.js';
import { gearOf, SLOTS } from './合成裝備.js';
export const rd = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
const KIND = {}; for (const r of RECIPES) KIND[r.out] = r.kind;
// 武器（數值、圖片跟 星落鎮格局/商店.js 的 GOODS 相同，改的時候兩邊都要改）
export const WEAPONS = [
  { id: '星落之劍', icon: '🗡️', name: '斬星・流光聖劍', eff: '⚔ 攻擊 +5%。勇者真正的第一把劍。' },
  { id: '星落之盾', icon: '🛡️', name: '蒼穹守護・星紋聖盾', eff: '在星落鎮按住舉盾，把星球彈反彈回去。' },
  { id: '星弦弓', icon: '🏹', name: '天狼・破曉之弦', eff: '在星落鎮射星靶，射中就有金幣。' },
  { id: '星輪迴旋鏢', icon: '🌀', name: '輪迴・星環飛刃', eff: '在星落鎮丟出去會飛回來，可以拿高處的寶石。' },
  { id: '星爆炸彈', icon: '💣', name: '星爆・超新星核心', eff: '在星落鎮炸開有裂縫的石頭。' }];
// 清單：{ k 名稱, t 分頁 gear/potion/mat/keep, c 種類, n 數量, o 原始資料 }
export function owned() {
  const L = [], add = (k, t, c, n, o) => L.push({ k, t, c, n, o });
  const W = rd('stardust3d-shop-v1').owned || [], A = rd(ARMOR_KEY).owned || [], bag = rd('stardust3d-craft-v1').bag || {}, pot = potions(), bk = books(), rl = new Set(relics());
  for (const w of WEAPONS) if (W.includes(w.id)) add(w.id, 'gear', 'weapon', 1, w);
  for (const a of ARMORS) if (A.includes(a.id)) add(a.id, 'gear', 'armor', 1, a);
  for (const p of POTIONS) if (pot[p.id] > 0) add(p.name, 'potion', 'pot', pot[p.id], p);
  for (const [n, q] of Object.entries(bag)) { if (!(q > 0)) continue; const kd = KIND[n] || (gearOf(n) ? 'equip' : '');
    if (kd === 'equip') add(n, 'gear', 'craft', q, gearOf(n)); else if (kd === 'potion' || kd === 'alchemy') add(n, 'potion', 'brew', q, brewOf(n)); else if (kd === 'quest') add(n, 'keep', 'quest', q); else add(n, 'mat', 'mat', q); }
  for (const n of rl) add(n, 'keep', 'relic', 1);
  for (const b of BOOKS) if (bk[b.id]) add(b.name, 'keep', 'book', 1, b);
  const O = Object.keys(SLOTS), R = ['無限', '首領', '星神・淬鍊', '星神', '傳說', '月光', '訂製', '史詩', '稀有'], at = L.findIndex(x => x.c === 'craft');   // 自己做的：依格子、稀有度排好
  if (at >= 0) { const g = L.filter(x => x.c === 'craft').sort((a, b) => O.indexOf(a.o?.slot) - O.indexOf(b.o?.slot) || R.indexOf(a.o?.rank) - R.indexOf(b.o?.rank)), rest = L.filter(x => x.c !== 'craft'); rest.splice(at, 0, ...g); return rest; }
  return L;
}
const SK = 'stardust3d-bagseen-v1', put = o => { try { localStorage.setItem(SK, JSON.stringify(o)); } catch {} };
export const seen = () => rd(SK);
export const markSeen = ks => { const s = seen(); let ch = 0; for (const k of ks) if (!s[k]) { s[k] = 1; ch = 1; } if (ch) put(s); };
export const markOld = () => { if (localStorage.getItem(SK) == null) put(Object.fromEntries(owned().map(x => [x.k, 1]))); };
