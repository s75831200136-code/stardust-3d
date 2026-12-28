// ════════ 自己做的裝備（v384）：四格＝武器／身體／頭或腳／飾品，6 位勇者都能穿，數值都有效 ════════
// 有沒有這件：看 stardust3d-craft-v1 的 bag；身上穿哪件：stardust3d-gear-v1 = { worn: { 勇者id: { weapon, body, head, acc } } }
// 跟商店共用格子：武器店的武器、岩爺的鎧甲放同一格，不會疊加（穿自己做的鎧甲時，外觀仍保留原本鎧甲的造型）
import { wornArmor, curHeroId } from './防具資料.js';

export const GEAR_KEY = 'stardust3d-gear-v1';
export const SLOTS = { weapon: '⚔️ 武器', body: '🛡 身體', head: '👑 頭或腳', acc: '💍 飾品', cape: '🌙 披風', lamp: '🏮 提燈' };   // v420：披風、提燈是另外兩格，不會占掉原本的飾品
export const RANKS = { 稀有: { c: '#5ad0ff', s: 3, atk: 0.04, def: 12, hp: 0.03 }, 史詩: { c: '#c07cff', s: 4, atk: 0.07, def: 27, hp: 0.05 }, 訂製: { c: '#5fe0a0', s: 4, atk: 0.085, def: 36, hp: 0.06 }, 傳說: { c: '#ffb020', s: 5, atk: 0.10, def: 45, hp: 0.07 }, '星神・淬鍊': { c: '#ffd83a', s: 6 }, 月光: { c: '#bcd6ff', s: 4 }, 星神: { c: '#ff7ab8', s: 6, atk: 0.15, def: 60, hp: 0.10 } };
const G = (id, slot, rank, lore, fx) => { const R = RANKS[rank], k = { weapon: 'atk', body: 'def', head: 'hp' }[slot]; return { id, slot, rank, lore, ...(k ? { [k]: R[k] } : {}), ...(fx || {}).hp ? { hp: fx.hp } : {}, ...(fx ? { fx: Object.fromEntries(Object.entries(fx).filter(([n]) => n !== 'hp')) } : {}) }; };
export const GEAR = [
  G('星砂鍛造劍', 'weapon', '稀有', '劍身裡有星砂在流動，揮一下就會閃。'),
  G('嵐心鍛造劍', 'weapon', '史詩', '山谷的風住在劍裡，揮起來會有呼呼聲。'),
  G('蒼穹裂紋劍', 'weapon', '史詩', '劍上的裂紋，跟夜空的銀河一模一樣。'),
  G('詩劍・青蓮', 'weapon', '史詩', '劍柄上刻著一句詩，每一揮都像在寫字。'),
  G('星語長弓', 'weapon', '史詩', '拉開弓弦，會聽見星星小聲說話。'),
  G('機關重錘', 'weapon', '史詩', '裡面有十二個齒輪，敲下去會喀噠一聲。'),
  G('月影星語弓', 'weapon', '傳說', '只在月光下才看得見它真正的顏色。'),
  G('星君斷空劍', 'weapon', '傳說', '獅王的火和鷹王的風，在劍裡成了好朋友。'),
  G('獅鷹星神劍', 'weapon', '星神', '劍柄是獅子，劍翼是老鷹，合在一起所向無敵。'),
  G('幻墨星神刃', 'weapon', '星神', '像墨水一樣黑，揮過的地方會留下星星。'),
  G('創世神殿劍', 'weapon', '星神', '神殿裡第一道光做成的劍，永遠不會變暗。'),
  G('霧嶺鍛造甲', 'body', '稀有', '岩爺教你敲的第一件鎧甲，又輕又可靠。'),
  G('遺跡星紋甲', 'body', '稀有', '胸口的古老星紋，碰到會微微發亮。'),
  G('星語法袍', 'body', '史詩', '袖子上的星星會自己換位置。'),
  G('機關鎧甲', 'body', '史詩', '肩膀上的小齒輪會跟著腳步轉動。'),
  G('詩劍長衫', 'body', '史詩', '走路的時候，衣襬像一筆長長的毛筆字。'),
  G('齒輪機關鎧', 'body', '傳說', '幾十個齒輪一起咬合，連大石頭都推不動。'),
  G('古樹星神鎧', 'body', '星神', '千年古樹把最硬的樹心送給了你。'),
  G('嵐羽星神甲', 'body', '星神', '鷹王的羽毛編成的甲，穿上像被風抱著。'),
  G('幻蛾星塵冠', 'head', '史詩', '戴上它，頭頂會飄著細細的星塵。'),
  G('夢境迴廊靴', 'head', '傳說', '走一步，好像踩在雲上面。'),
  G('深海沉城冠', 'head', '星神', '海底王國的冠冕，貼近耳朵聽得到海浪。'),
  // v387 村民訂製裝備（要城鎮任務的信物；數值介於史詩和傳說；靴子＝血量少一點、多一點先攻）
  G('星燈頭帶', 'head', '訂製', '小麥縫的頭帶，額頭上有一盞小小的星燈。'),
  G('麥香旅行靴', 'head', '訂製', '鎮民一起做的靴子，走路會聞到麥子香。', { hp: 0.05, first: 0.03 }),
  G('石語者頭環', 'head', '訂製', '上面刻著古代的「看見」這個字。'),
  G('石紋踏靴', 'head', '訂製', '踩在石頭上，會印出一個小小的古字。', { hp: 0.05, first: 0.03 }),
  G('小船長帽', 'head', '訂製', '老鬍子船長小時候戴的帽子，帽簷還有海的味道。'),
  G('浪花靴', 'head', '訂製', '每走一步，腳邊就濺起白白的浪花。', { hp: 0.05, first: 0.03 }),
  G('鎮民謝禮章', 'acc', '訂製', '全鎮的人一起刻的謝禮，背面有大家的名字。', { luck: 0.12 }),
  G('賢者懷錶', 'acc', '訂製', '滴答滴答，提醒你慢慢想，不要急。', { energy: 0.06 }),
  G('珍珠潮汐墜', 'acc', '訂製', '珍珠會跟著潮水，一下子亮，一下子暗。', { crit: 0.06 }),
  G('琥珀鍛造墜', 'acc', '稀有', '琥珀裡睡著一顆很小很小的星星。', { crit: 0.03 }),
  G('晨星徽章', 'acc', '史詩', '晨星騎士團送給勇敢孩子的徽章。', { combo: 0.05 }),
  G('青蓮詩劍墜', 'acc', '傳說', '墜子會唸詩，聽了心情就變好，連錢包都變重。', { luck: 0.15 }),
  G('音波星神環', 'acc', '星神', '輕輕一敲，整片天空都跟著響。', { energy: 0.10 }),
  G('星塵星神墜', 'acc', '星神', '裝著一小片銀河，戰鬥時會變得很亮。', { crit: 0.10 }),
  // v420 黑夜森林：提燈只有外觀；披風的閃避由 迷霧森林/戰鬥.js 在「黑夜森林的一般戰鬥」才加
  { ...G('月光披風', 'cape', '月光', '月光織成的布，摸起來涼涼的，上面開著小小的曇花。'), note: '🌀 閃避 +5%（黑夜森林才有；白天和首領戰不算）' },
  { ...G('夜行提燈', 'lamp', '月光', '裝著一小杯月光的燈，會自己跟著你走。'), note: '🏮 走路時身邊飄著一盞小燈（只有外觀，沒有能力）' },
];
export const CAPE_DODGE = 0.05;
const BY = Object.fromEntries(GEAR.map(g => [g.id, g]));
// ── 淬鍊（v412）：3 個傳說之印，把 1 件星神裝備的主要數值再提高一點，名字變金色；每件一次。存在 stardust3d-gear-v1 的 tp ──
export const TEMPER = { n: 3, item: '傳說之印', atk: 0.17, def: 66, hp: 0.12, fx: 1.2 };
const TP = {}, boost = g => ({ ...g, rank: '星神・淬鍊', tp: 1, ...(g.atk ? { atk: TEMPER.atk } : {}), ...(g.def ? { def: TEMPER.def } : {}), ...(g.hp ? { hp: TEMPER.hp } : {}), ...(g.fx ? { fx: Object.fromEntries(Object.entries(g.fx).map(([k, v]) => [k, +(v * TEMPER.fx).toFixed(3)])) } : {}) });
const fin = g => g && rd(GEAR_KEY).tp?.[g.id] ? TP[g.id] ||= boost(g) : g;
export const gearOf = id => fin(BY[id]) || null;
export const canTemper = id => BY[id]?.rank === '星神' && hasGear(id) && !rd(GEAR_KEY).tp?.[id];
export const tempered = id => TP[id] ||= boost(BY[id]);   // 淬鍊之後的樣子（預覽用）
export const markTemper = id => { const S = rd(GEAR_KEY); (S.tp ||= {})[id] = 1; try { localStorage.setItem(GEAR_KEY, JSON.stringify(S)); return true; } catch { return false; } };
export const isShoe = g => /靴/.test(g.id);
const FX = { crit: ['💥', '爆擊率'], combo: ['📈', '連擊加成'], luck: ['💰', '多拿金幣的機會'], energy: ['✨', '必殺能量累積'], first: ['💨', '先攻機會'] };
const pc = v => '+' + Math.round(v * 100) + '%';
export const effText = g => g.note ? g.note : g.atk ? `⚔ 攻擊 ${pc(g.atk)}` : g.def ? `🛡 防禦 +${g.def}%` : [...(g.hp ? [`❤️ 血量 ${pc(g.hp)}`] : []), ...Object.entries(g.fx || {}).map(([k, v]) => `${FX[k][0]} ${FX[k][1]} ${pc(v)}`)].join('、');

const rd = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
export const hasGear = id => (rd('stardust3d-craft-v1').bag?.[id] | 0) > 0;
// 目前這位勇者穿的（只回傳真的擁有的）：{ weapon: 裝備, body, head, acc, shop: 武器店的武器id }
export function wornGear(h = curHeroId()) {
  const w = rd(GEAR_KEY).worn?.[h] || {}, o = {}; for (const s in SLOTS) { const g = BY[w[s]]; if (g && g.slot === s && hasGear(g.id)) o[s] = fin(g); }
  const S = rd('stardust3d-shop-v1'); if (!o.weapon && S.equipped && (S.owned || []).includes(S.equipped)) o.shop = S.equipped; return o;
}
function put(slot, id, h = curHeroId()) {
  const S = rd(GEAR_KEY); S.worn ||= {}; const w = S.worn[h] ||= {}; if (id) w[slot] = id; else { if (!w[slot]) return; delete w[slot]; }
  try { localStorage.setItem(GEAR_KEY, JSON.stringify(S)); } catch {} window.dispatchEvent?.(new Event('gear-change'));
}
export const clearSlot = put.bind(null);   // clearSlot('body')：商店的武器、鎧甲穿上時，把自己做的放下
export function wearGear(id) {   // 穿上（再按一次＝脫下）
  const g = BY[id]; if (!g || !hasGear(id)) return false; const on = wornGear()[g.slot]?.id === id;
  if (!on && g.slot === 'weapon') { if (window.__SHOP?.equipped) window.__SHOP.use(null); else { const S = rd('stardust3d-shop-v1'); if (S.equipped) { S.equipped = null; localStorage.setItem('stardust3d-shop-v1', JSON.stringify(S)); } } }
  put(g.slot, on ? null : id); return true;
}
// ── 數值 ──
export const SHOP_ATK = { 星落之劍: 0.05 };   // 武器店的劍：攻擊 +5%（其他武器是星落鎮的工具，不加攻擊）
export const gearAtk = (w = wornGear()) => 1 + (w.weapon ? w.weapon.atk : SHOP_ATK[w.shop] || 0);
export const gearHp = (w = wornGear()) => 1 + (w.head?.hp || 0);
export const wornBody = (w = wornGear()) => w.body ? { id: w.body.id, def: w.body.def } : w.armor !== undefined ? w.armor : wornArmor();
export function applyGear(MD, w = wornGear()) { const f = { ...w.acc?.fx }; for (const [k, v] of Object.entries(w.head?.fx || {})) f[k] = (f[k] || 0) + v;
  if (f.crit) MD.crit = (MD.crit || 0) + f.crit; if (f.combo) MD.comboCap = (MD.comboCap || 0) + f.combo; if (f.luck) MD.luck = (MD.luck || 0) + f.luck; if (f.energy) MD.energy = (MD.energy || 0) * (1 + f.energy); if (f.first) MD.first = (MD.first || 0) + f.first; return MD; }
