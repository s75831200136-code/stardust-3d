// ════════ 共用背包：金幣、藥水、目前血量（星落鎮、晨星草原、迷霧森林、戰鬥都讀同一份）════════
// 金幣沿用星落鎮的存檔 stardust3d-progress-v1 的 gold 欄位；藥水與血量存在 stardust3d-bag-v1
const PK = 'stardust3d-progress-v1', BK = 'stardust3d-bag-v1';
const read = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

export const POTIONS = [
  { id: 'small', icon: '🧪', name: '星露小藥水', price: 30, heal: 0.4, desc: '回復 40% 的 HP', lore: '清晨草葉上收集的星露，喝起來甜甜的。' },
  { id: 'big', icon: '⚗️', name: '星辰大藥水', price: 80, heal: 1, desc: 'HP 全部回滿', lore: '薄荷熬了一整晚的祕方，冒著小小的星光泡泡。' },
  { id: 'cookie', icon: '🍪', name: '星星餅乾', price: 12, heal: 0.2, desc: '回復 20% 的 HP', lore: '小麥每天早上烤的，形狀是一顆顆小星星。', shop: 'market' },
];
export const INN_PRICE = 20;

export const getGold = () => Math.max(0, read(PK).gold | 0);
export const setGold = v => { const p = read(PK); p.gold = Math.max(0, Math.round(v)); write(PK, p); };

export const potions = () => ({ small: 0, big: 0, cookie: 0, ...(read(BK).pot || {}) });
export const addPotion = (id, n = 1) => { const b = read(BK); b.pot = { ...potions(), ...(b.pot || {}) }; b.pot[id] = Math.max(0, (b.pot[id] || 0) + n); write(BK, b); return b.pot[id]; };

// 血量用「比例」存（0～1），換勇者、升級後最大血量不同也不會出錯
export const hpFrac = () => { const f = read(BK).hp; return typeof f === 'number' ? Math.max(0, Math.min(1, f)) : 1; };
export const setHpFrac = f => { const b = read(BK); b.hp = Math.max(0, Math.min(1, f)); write(BK, b); };
