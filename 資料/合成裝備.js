// ════════ 自己做的裝備（v384）：四格＝武器／身體／頭或腳／飾品，6 位勇者都能穿，數值都有效 ════════
// 有沒有這件：看 stardust3d-craft-v1 的 bag；身上穿哪件：stardust3d-gear-v1 = { worn: { 勇者id: { weapon, body, head, acc } } }
// 跟商店共用格子：武器店的武器、岩爺的鎧甲放同一格，不會疊加（穿自己做的鎧甲時，外觀仍保留原本鎧甲的造型）
import { wornArmor, curHeroId } from './防具資料.js';

export const GEAR_KEY = 'stardust3d-gear-v1';
export const SLOTS = { weapon: '⚔️ 武器', body: '🛡 身體', head: '👑 頭或腳', acc: '💍 飾品', cape: '🌙 披風', lamp: '🏮 提燈' };   // v420：披風、提燈是另外兩格，不會占掉原本的飾品
export const RANKS = { 稀有: { c: '#5ad0ff', s: 3, atk: 0.04, def: 12, hp: 0.03 }, 史詩: { c: '#c07cff', s: 4, atk: 0.07, def: 27, hp: 0.05 }, 訂製: { c: '#5fe0a0', s: 4, atk: 0.085, def: 36, hp: 0.06 }, 傳說: { c: '#ffb020', s: 5, atk: 0.10, def: 45, hp: 0.07 }, '星神・淬鍊': { c: '#ffd83a', s: 6 }, 首領: { c: '#ff8a5a', s: 7, atk: 0.18, def: 70, hp: 0.12 }, 無限: { c: '#7af0ff', s: 9, atk: 0.30, def: 90, hp: 0.20 }, 月光: { c: '#bcd6ff', s: 4 }, 星神: { c: '#ff7ab8', s: 6, atk: 0.15, def: 60, hp: 0.10 } };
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
// ── 首領套裝（v474，12/31 兒子想要打完首領會掉新的武器防具）：七位首領各一整套（武器、鎧甲、頭、飾品），只有打贏那位首領才會掉（機率在 材料掉落.js） ──
// 穿 2 件：血量 +4%；穿滿 4 件：每套不一樣（four）。不能淬鍊、不能賣
export const SETS = {
  古樹守衛: { n: '千年古樹', four: { hp: 0.08 }, p: [['古樹年輪劍', '劍身上有一圈一圈的年輪，數一數有一千圈。'], ['古樹年輪鎧', '樹皮做的鎧甲，下雨天會長出小葉子。'], ['古樹新芽冠', '頭上那片新芽，每天會長高一點點。'], ['古樹之心墜', '貼在耳邊，聽得到大樹慢慢的心跳。', { luck: 0.18 }]] },
  星焰獅王: { n: '烈焰獅王', four: { atk: 0.05 }, p: [['獅王烈焰劍', '劍上的火不會燙到朋友，只會燙到壞蛋。'], ['獅王烈焰鎧', '穿上它，胸口暖暖的，像被獅王抱著。'], ['獅王鬃毛冠', '用一根金色鬃毛編成，風一吹就會發亮。'], ['獅王焰牙墜', '獅王換牙的時候掉的，牠說送給你。', { combo: 0.08 }]] },
  嵐羽鷹王: { n: '裂風鷹王', four: { fx: { first: 0.08, combo: 0.04 } }, p: [['鷹王裂風劍', '輕得像羽毛，一揮就有風跟著跑。'], ['鷹王裂風甲', '一百根羽毛疊成的甲，跑起來沒有聲音。'], ['鷹王羽冠', '戴上它，好像看得比平常更遠。'], ['鷹王風眼墜', '墜子裡有一個小小的龍捲風。', { first: 0.10 }]] },
  星核巨像: { n: '星核巨像', four: { fx: { energy: 0.10 } }, p: [['巨像星核劍', '巨像用自己的一塊石頭，敲了三天三夜。'], ['巨像星核鎧', '看起來很重，其實裡面裝的是星光。'], ['巨像符文冠', '符文會在你想出答案的時候亮一下。'], ['巨像核心墜', '巨像的備用核心，會輕輕地嗡嗡叫。', { energy: 0.12 }]] },
  雷霆龍王: { n: '雷霆龍王', four: { fx: { crit: 0.08 } }, p: [['龍王雷霆劍', '劍尖藏著一道閃電，打雷時會跟著唱歌。'], ['龍王雷鱗鎧', '龍王的鱗片做的，摸起來有一點麻麻的。'], ['龍王雷角冠', '兩支小小的龍角，戴起來超級威風。'], ['龍王雷珠墜', '龍王最喜歡的珠子，牠只借給贏過牠的人。', { energy: 0.12 }]] },
  星潮鯨皇: { n: '怒潮鯨皇', four: { hp: 0.05, atk: 0.02 }, p: [['鯨皇怒潮劍', '劍揮過的地方，會留下一道小海浪。'], ['鯨皇怒潮鎧', '在水裡穿著它，也能呼吸喔（龜爺爺說的）。'], ['鯨皇珍珠冠', '上面的珍珠，是鯨皇一百歲的生日禮物。'], ['鯨皇潮音墜', '搖一搖，就會聽到鯨魚唱歌。', { crit: 0.12 }]] },
  月蝕獅王: { n: '月蝕獅王', four: { atk: 0.03, fx: { crit: 0.04 } }, p: [['月蝕裂夜劍', '劍上有一彎月亮，晚上會自己變圓。'], ['月蝕銀夜鎧', '月光織成的鎧甲，黑黑的地方有星星。'], ['月蝕新月冠', '細細的新月，戴在頭上不會掉下來。'], ['月蝕月影墜', '裡面的影子，是正在散步的獅王。', { crit: 0.10, luck: 0.08 }]] },
  // ♾️ v476 無限套裝：不靠運氣，在無限首領戰打贏第幾隻就一定拿到（need，順序同 p）。rest＝穿滿 4 件，連戰裡每打贏一隻多補的血。強度：工具/平衡模擬/首領連戰.mjs（SET=無限）；平常的首領血量會跟著攻擊力長，所以不會變得太好打
  無限首領戰: { n: '無限星穹', rank: '無限', need: [10, 7, 5, 3], rest: 0.2, four: { atk: 0.10, hp: 0.08, fx: { crit: 0.06 } }, p: [['無限星穹劍', '劍裡裝著一整片星空，揮多少次都不會變暗。'], ['無限星穹鎧', '一百顆流星一起守護你，打不倒！', { hp: 0.08 }], ['無限星穹冠', '只有一直往前走的人，才戴得上這頂王冠。'], ['無限星穹墜', '裡面的星星一直轉、一直轉，永遠不會停。', { crit: 0.12, energy: 0.12 }]] } };
for (const [b, S] of Object.entries(SETS)) S.p.forEach(([id, lore, fx], i) => { const s = ['weapon', 'body', 'head', 'acc'][i]; GEAR.push({ ...G(id, s, S.rank || '首領', lore, fx), set: b }); });
export const setIds = b => (SETS[b]?.p || []).map(x => x[0]);
export function setFx(w = wornGear()) {   // 身上湊到的套裝加成
  const C = {}, o = { hp: 0, atk: 0, fx: {}, on: [] }; for (const s of ['weapon', 'body', 'head', 'acc']) if (w[s]?.set) C[w[s].set] = (C[w[s].set] || 0) + 1;
  for (const [b, n] of Object.entries(C)) { if (n >= 2) o.hp += 0.04; if (n >= 4) { const f = SETS[b].four; o.hp += f.hp || 0; o.atk += f.atk || 0; for (const k in f.fx || {}) o.fx[k] = (o.fx[k] || 0) + f.fx[k]; } o.on.push([b, n]); } return o; }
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
export const effText = g => g.note ? g.note : g.atk ? `⚔ 攻擊 ${pc(g.atk)}` : g.def ? `🛡 防禦 +${g.def}%${g.hp ? `、❤️ 血量 ${pc(g.hp)}` : ''}` : [...(g.hp ? [`❤️ 血量 ${pc(g.hp)}`] : []), ...Object.entries(g.fx || {}).map(([k, v]) => `${FX[k][0]} ${FX[k][1]} ${pc(v)}`)].join('、');

export const fourText = b => { const f = SETS[b].four; return [...(f.atk ? [`⚔ 攻擊 ${pc(f.atk)}`] : []), ...(f.hp ? [`❤️ 血量 ${pc(f.hp)}`] : []), ...Object.entries(f.fx || {}).map(([k, v]) => `${FX[k][0]} ${FX[k][1]} ${pc(v)}`), ...(SETS[b].rest ? [`💖 連戰每打贏一隻，多補 ${Math.round(SETS[b].rest * 100)}% 血`] : [])].join('、'); };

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
export const gearAtk = (w = wornGear()) => 1 + (w.weapon ? w.weapon.atk : SHOP_ATK[w.shop] || 0) + setFx(w).atk;
export const gearHp = (w = wornGear()) => 1 + (w.head?.hp || 0) + (w.body?.hp || 0) + setFx(w).hp;
export const restUp = (w = wornGear()) => setFx(w).on.reduce((a, [b, n]) => a + (n >= 4 ? SETS[b].rest || 0 : 0), 0);
export const wornBody = (w = wornGear()) => w.body ? { id: w.body.id, def: w.body.def } : w.armor !== undefined ? w.armor : wornArmor();
export function applyGear(MD, w = wornGear()) { const f = { ...w.acc?.fx }; for (const [k, v] of [...Object.entries(w.head?.fx || {}), ...Object.entries(setFx(w).fx)]) f[k] = (f[k] || 0) + v;
  if (f.crit) MD.crit = (MD.crit || 0) + f.crit; if (f.combo) MD.comboCap = (MD.comboCap || 0) + f.combo; if (f.luck) MD.luck = (MD.luck || 0) + f.luck; if (f.energy) MD.energy = (MD.energy || 0) * (1 + f.energy); if (f.first) MD.first = (MD.first || 0) + f.first; return MD; }
