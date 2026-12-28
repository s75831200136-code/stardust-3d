// ════════ 共用背包：金幣、藥水、目前血量（星落鎮、晨星草原、迷霧森林、戰鬥都讀同一份）════════
// 金幣沿用星落鎮的存檔 stardust3d-progress-v1 的 gold 欄位；藥水與血量存在 stardust3d-bag-v1
import { gearAtk, gearHp, applyGear } from './合成裝備.js';
const PK = 'stardust3d-progress-v1', BK = 'stardust3d-bag-v1';
const read = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

export const POTIONS = [
  { id: 'small', icon: '🧪', name: '星露小藥水', price: 30, heal: 0.4, desc: '回復 40% 的 HP', lore: '清晨草葉上收集的星露，喝起來甜甜的。' },
  { id: 'big', icon: '⚗️', name: '星辰大藥水', price: 80, heal: 1, desc: 'HP 全部回滿', lore: '薄荷熬了一整晚的祕方，冒著小小的星光泡泡。' },
  { id: 'cookie', icon: '🍪', name: '星星餅乾', price: 12, heal: 0.2, desc: '回復 20% 的 HP', lore: '小麥每天早上烤的，形狀是一顆顆小星星。', shop: 'market' },
  { id: 'hint', icon: '🪶', name: '鴉羽提示', price: 45, heal: 0, kind: 'hint', desc: '刪掉 2 個錯的選項', lore: '夜鴉的貓頭鷹「咕咕」掉的羽毛，會指著錯的答案搖頭。', shop: 'raven' },
  { id: 'ult', icon: '🌠', name: '流星碎晶', price: 90, heal: 0, kind: 'ult', desc: '必殺技能量直接充滿', lore: '從天上掉下來的星星碎片，握在手裡熱熱的。', shop: 'raven' },
];
export const INN_PRICE = 20;

export const getGold = () => Math.max(0, read(PK).gold | 0);
export const setGold = v => { const p = read(PK); p.gold = Math.max(0, Math.round(v)); write(PK, p); };

export const potions = () => ({ small: 0, big: 0, cookie: 0, hint: 0, ult: 0, ...(read(BK).pot || {}) });
export const addPotion = (id, n = 1) => { const b = read(BK); b.pot = { ...potions(), ...(b.pot || {}) }; b.pot[id] = Math.max(0, (b.pot[id] || 0) + n); write(BK, b); return b.pot[id]; };

// 血量用「比例」存（0～1），換勇者、升級後最大血量不同也不會出錯
export const hpFrac = () => { const f = read(BK).hp; return typeof f === 'number' ? Math.max(0, Math.min(1, f)) : 1; };
export const setHpFrac = f => { const b = read(BK); b.hp = Math.max(0, Math.min(1, f)); write(BK, b); };

// 秘笈（墨老的書庫）：買了就永久生效，戰鬥開打時加到勇者能力上
export const BOOKS = [
  { id: 'swift', icon: '📘', name: '疾風之書', price: 150, desc: '先攻機率 +10%', lore: '古代勇者練習腳步的筆記，字都歪歪的。' },
  { id: 'wise', icon: '📗', name: '星智之書', price: 200, desc: '必殺技能量累積 +25%', lore: '每一頁都畫滿了星座，看久了頭會變聰明。' },
  { id: 'luck', icon: '📕', name: '幸運之書', price: 200, desc: '多拿金幣的機率 +10%', lore: '夾著一片四葉草的舊書，翻開就聞到青草香。' },
];
export const books = () => read(BK).books || {};
export const addBook = id => { const b = read(BK); b.books = { ...(b.books || {}), [id]: 1 }; write(BK, b); };
export function applyBooks(MD, gear) {   // gear：不填＝身上穿的；背包比較新舊裝備時會帶別的進來
  const o = books();
  if (o.swift) MD.first = (MD.first || 0) + 0.1;
  if (o.wise) MD.energy = (MD.energy || 0) * 1.25;
  if (o.luck) MD.luck = (MD.luck || 0) + 0.1;
  if (relics().includes('霧行斗篷')) MD.dodge = (MD.dodge || 0) + 0.05;   // 迷霧森林隱藏寶箱
  if (relics().includes('晨星之盾')) MD.taken = (MD.taken ?? 1) * 0.92;   // 晨星草原隱藏寶箱：答錯少扣 8%
  if (relics().includes('嵐羽飾帶')) MD.crit = (MD.crit || 0) + 0.05;   // 風鳴山谷風向謎題寶箱：爆擊率 +5%
  if (relics().includes('星紋石環')) MD.energy = (MD.energy || 0) * 1.1;   // 星落遺跡星門謎題寶箱：必殺能量累積 +10%
  // 石語城石匠鋪的飾品（v310）
  if (relics().includes('石紋護腕')) MD.taken = (MD.taken ?? 1) * 0.95;
  if (relics().includes('星文指環')) MD.crit = (MD.crit || 0) + 0.03;
  if (relics().includes('古語墜鍊')) MD.energy = (MD.energy || 0) * 1.08;
  if (relics().includes('賢者書籤')) MD.luck = (MD.luck || 0) + 0.05;   // 石語城神殿後面的密碼寶箱
  if (relics().includes('雷光徽章')) MD.first = (MD.first || 0) + 0.1;   // 雷光高原避雷塔寶箱：先攻機率 +10%
  if (relics().includes('潮汐懷錶')) MD.dodge = (MD.dodge || 0) + 0.05;   // 星砂海岸潮汐鐘寶箱：閃避率 +5%
  if (relics().includes('航海羅盤')) MD.crit = (MD.crit || 0) + 0.04;   // 潮汐港船鐘寶箱：爆擊率 +4%
  if (relics().includes('水手繩環')) MD.taken = (MD.taken ?? 1) * 0.95;   // 潮汐港航海公會的飾品（v321）
  if (relics().includes('船長望遠鏡')) MD.first = (MD.first || 0) + 0.05;
  if (relics().includes('藍海耳環')) MD.dodge = (MD.dodge || 0) + 0.03;
  applyGear(MD, gear); MD.atk = (MD.atk ?? 1) * relicAtk(gear);   // 2026-12-23 修：遺物攻擊加成原本只算到燃燒，一般攻擊沒吃到
  return MD;
}
// 書庫複習獎勵：每天最多 60 金
export const LIB_DAILY = 60;
const today = () => new Date().toLocaleDateString('sv');   // v440：用台灣的日期（以前早上 8 點才換日）
export const libLeft = () => { const l = read(BK).lib || {}; return l.d === today() ? Math.max(0, LIB_DAILY - l.g) : LIB_DAILY; };
export const libEarn = g => { const b = read(BK); const l = b.lib && b.lib.d === today() ? b.lib : { d: today(), g: 0 }; const got = Math.min(g, LIB_DAILY - l.g); l.g += got; b.lib = l; write(BK, b); return got; };

// v414 星靶、星砲台的練習金幣：合計每天最多 60 金（原本沒有上限）。回傳要接在提示後面的字
export const PLAY_DAILY = 60;
export function playPay(G, v) {
  if (globalThis.__MIR) return '';
  const b = read(BK), d = new Date().toLocaleDateString('sv'), l = b.play?.d === d ? b.play : { d, g: 0 }, got = Math.min(v, PLAY_DAILY - l.g);
  if (got <= 0) return '（今天的練習金幣拿滿了，明天再來）';
  l.g += got; b.play = l; write(BK, b); G.addGold(got); return `💰 +${got}`;
}
// v414 用「上一頁」回到還留在記憶體裡的舊畫面時，重新載入，不然舊的金幣和進度會蓋掉新的存檔
if (typeof window !== 'undefined') {
  let stale = false;
  addEventListener('pageshow', e => { if (e.persisted) { stale = true; location.reload(); } });
  addEventListener('pagehide', e => { if (stale) e.stopImmediatePropagation(); }, true);   // 重新載入前不讓舊畫面存檔
}

// 野外寶箱拿到的寶物（目前：迷霧森林 stardust3d-forest-v1 的 items），帶在身上就有效
export const relics = () => [...(read('stardust3d-forest-v1').items || []), ...(read('stardust3d-meadow').items || []), ...(read('stardust3d-valley').items || []), ...(read('stardust3d-ruins').items || []), ...(read('stardust3d-shiyu').items || []), ...(read('stardust3d-thunder').items || []), ...(read('stardust3d-shore').items || []), ...(read('stardust3d-harbor').items || [])];   // 森林＋草原＋山谷寶箱拿到的
export const relicAtk = gear => { const r = relics(); return gearAtk(gear) * (r.includes('裂晶護符') ? 1.05 : 1) * (r.includes('晨露短劍') ? 1.05 : 1) * (read(BK).forge ? 1.05 : 1); };   // 裂晶護符、晨露短劍、星鐵劍刃各 +5%
export const relicHp = gear => gearHp(gear) * (relics().includes('麥穗護符') ? 1.1 : 1);   // 麥穗護符：最大生命 +10%
export const setForge = () => { const b = read(BK); b.forge = 1; write(BK, b); };
