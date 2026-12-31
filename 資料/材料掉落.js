// 星塵勇者 3D：打倒魔物掉落合成材料
// 來源：舊版 MONSTER_DROPS（每隻怪的素材表）＋ dropRateFor 的機率（一階 45%／二階 18%／三階 8%）
// 套用 2026-12-21 合併：青苔纖維→草藥、算晶核心→機械機核、墨焰筆鋒→詩劍墨玉、音波翼膜→風羽
// 舊版的溪畔卵石、麥穗束沒有任何配方用到，3D 版不掉
// 待 YI 確認：小怪 10% 掉蒼穹星砂、首領固定掉落、每場至少 1 個材料（見 遊戲機制.md 第 6 節）
import { MATERIAL_FAMILIES } from './合成配方.js';
import { takeWin, sealFirst, SEAL, lvOf } from './三段難度.js'; import { SETS, setIds, hasGear } from './合成裝備.js';

export const TIER_RATE = [0.45, 0.18, 0.08];   // 一般魔物：一階／二階／三階
export const RARE_RATE = [1, 0.7, 0.4];         // 稀有魔物（v305）：難得遇到，掉落機率高很多
export const RARE = new Set(['星角鹿', '紫電白虎', '珍珠蝦騎士', '嵐雲麒麟', '月影豹', '晨曦小馬', '曇花精靈']);
export const NIGHT_MON = new Set(['夜影狼', '夜光菇武士', '星夜算獸', '月燈貓頭鷹', '曇花精靈']), DEW = '月露', DEW_RATE = 0.30;   // v420 月露：黑夜魔物約三成掉 1 個（連續 4 次沒有、第 5 次一定有），稀有必掉 2 個
export const STARSAND_RATE = 0.10;             // 小怪也有機會掉蒼穹星砂（修正星砂卡關）

// [材料, 階級]
export const DROP_TABLE = {
  草露史萊姆: [['草藥', 0], ['晨露珠', 0]],
  裂影狼: [['狼牙', 0], ['松脂塊', 0], ['楓火木芯', 1]],
  岩甲龜: [['強化石', 1], ['霧嶺鐵砂', 1]],
  疾風翼獸: [['風羽', 1], ['雲羽鱗片', 1]],
  裂晶算獸: [['琥珀碎片', 1], ['機關齒輪', 1], ['機械機核', 2]],   // 2026-12-23：機關齒輪原本沒有任何來源 → 形態進化石做不出來
  墨焰詩魄: [['詩劍墨玉', 2]],
  幻音翼龍: [['河光貝殼', 0], ['風羽', 1]],
  // 2026-12-23 晨星草原自己的魔物：讓原本拿不到的材料有來源
  星粉蛾: [['晨露珠', 0], ['星塵幻粉', 1]],
  麥田影貓: [['松脂塊', 0], ['影貓鬍鬚', 1]],
  湖光泡泡魚: [['河光貝殼', 0], ['霧海珍珠', 1]],
  符紋石偶: [['霧嶺鐵砂', 0], ['強化石', 1], ['遺跡星紋片', 1]],
  風鈴雀: [['風羽', 0], ['星語羽', 1], ['嵐心晶片', 2]],
  // 2026-12-24 風鳴山谷（三年級）：星語羽、雲羽鱗片、風鳴嵐核有穩定來源
  風鈴蛾: [['晨露珠', 0], ['雲羽鱗片', 1], ['星語羽', 2]],
  峭壁山羊: [['霧嶺鐵砂', 0], ['強化石', 1]],
  旋風蝠: [['風羽', 0], ['雲羽鱗片', 1], ['嵐心晶片', 2]],
  嵐石獸: [['強化石', 0], ['嵐心晶片', 1], ['風鳴嵐核', 2]],
  // v299 星落遺跡：遺跡星紋片、遺跡星核（原本沒有來源的地圖核心）有穩定來源
  石紋甲蟲: [['霧嶺鐵砂', 0], ['琥珀碎片', 1], ['遺跡星紋片', 2]],
  遺跡幽燈: [['晨露珠', 0], ['星塵幻粉', 1], ['遺跡星紋片', 2]],
  星砂蜥蜴: [['星塵原石', 1], ['琥珀碎片', 1], ['遺跡星核', 2]],
  古像守衛: [['強化石', 0], ['遺跡星紋片', 1], ['遺跡星核', 2]],
  // v306 晨星草原新增 4 種
  蒲公英綿羊: [['晨露珠', 0], ['草藥', 0], ['星塵幻粉', 1]],
  跳跳蘿蔔: [['草藥', 0], ['晨露珠', 0], ['楓火木芯', 1]],
  蜜糖蜂: [['松脂塊', 0], ['琥珀碎片', 1], ['星塵幻粉', 1]],
  晨曦小馬: [['星語羽', 0], ['霧海珍珠', 1], ['星塵原石', 2], ['夢境夢核', 2]],
  // v307 迷霧森林新增 4 種
  菇菇武士: [['草藥', 0], ['松脂塊', 0], ['強化石', 1]],
  苔背野豬: [['草藥', 0], ['楓火木芯', 1], ['強化石', 1]],
  霧燈貓頭鷹: [['風羽', 0], ['雲羽鱗片', 1], ['嵐心晶片', 2]],
  // v416 黑夜森林：材料跟白天那一種一樣
  夜影狼: [['狼牙', 0], ['松脂塊', 0], ['楓火木芯', 1]], 夜光菇武士: [['草藥', 0], ['松脂塊', 0], ['強化石', 1]], 星夜算獸: [['琥珀碎片', 1], ['機關齒輪', 1], ['機械機核', 2]], 月燈貓頭鷹: [['風羽', 0], ['雲羽鱗片', 1], ['嵐心晶片', 2]],
  曇花精靈: [['晨露珠', 0], ['星塵幻粉', 1], ['霧海珍珠', 1], ['夢境夢核', 2]],   // v419 黑夜森林的稀有魔物
  月影豹: [['狼牙', 0], ['影貓鬍鬚', 1], ['詩劍墨玉', 2], ['迷霧森核', 2]],
  // v308 風鳴山谷新增 4 種
  石斑山貓: [['狼牙', 0], ['霧嶺鐵砂', 0], ['影貓鬍鬚', 1]],
  風車猴: [['風羽', 0], ['機關齒輪', 1], ['雲羽鱗片', 1]],
  風箏魟: [['風羽', 0], ['雲羽鱗片', 1], ['星語羽', 2]],
  嵐雲麒麟: [['雲羽鱗片', 0], ['嵐心晶片', 1], ['風鳴嵐核', 2], ['霜封冰核', 2]],
  // v313 雷光高原：機械機核（原本很難拿到的地圖核心）、機關齒輪、嵐心晶片
  雷絨鼠: [['風羽', 0], ['星塵幻粉', 1], ['嵐心晶片', 2]],
  磁石刺蝟: [['霧嶺鐵砂', 0], ['機關齒輪', 1], ['強化石', 1]],
  雷角犀: [['強化石', 0], ['琥珀碎片', 1], ['機械機核', 2]],
  避雷偶: [['霧嶺鐵砂', 0], ['機關齒輪', 1], ['機械機核', 2]],
  雲絮水母: [['晨露珠', 0], ['雲羽鱗片', 1], ['霧海珍珠', 1]],
  雷鼓熊: [['松脂塊', 0], ['狼牙', 1], ['強化石', 1]],
  電光鰻: [['河光貝殼', 0], ['霧海珍珠', 1], ['嵐心晶片', 2]],
  紫電白虎: [['影貓鬍鬚', 0], ['星塵原石', 1], ['機械機核', 2], ['熔火炎核', 2]],
  // v317 星砂海岸：河光貝殼、霧海珍珠（合成很常用）、蒼穹星砂
  寄居星蟹: [['河光貝殼', 0], ['強化石', 1], ['星塵原石', 2]],
  泡泡海馬: [['晨露珠', 0], ['霧海珍珠', 1], ['星塵幻粉', 1]],
  椰殼猴: [['草藥', 0], ['楓火木芯', 1], ['琥珀碎片', 1]],
  鼓氣河豚: [['河光貝殼', 0], ['晨露珠', 0], ['霧海珍珠', 1]],
  旋星海星: [['河光貝殼', 0], ['星塵幻粉', 1], ['蒼穹星砂', 2]],
  企鵝船長: [['霧嶺鐵砂', 0], ['機關齒輪', 1], ['霧海珍珠', 1]],
  章魚墨客: [['晨露珠', 0], ['星語羽', 1], ['詩劍墨玉', 2]],
  珍珠蝦騎士: [['霧海珍珠', 0], ['星塵原石', 1], ['蒼穹星砂', 2], ['深海海核', 2]],
  // v305 星落遺跡新增 4 種
  星盤蝸牛: [['琥珀碎片', 0], ['機關齒輪', 1], ['遺跡星紋片', 2]],
  壁畫狐: [['松脂塊', 0], ['星塵幻粉', 1], ['遺跡星紋片', 2]],
  陶罐精: [['霧嶺鐵砂', 0], ['強化石', 1], ['機械機核', 2]],
  星角鹿: [['星塵原石', 0], ['遺跡星紋片', 1], ['遺跡星核', 2], ['創世源核', 2]],
};
// 首領只打一次：固定掉落（獅王焰心是隱藏配方「星君斷空劍」要用的）
export const BOSS_DROPS = {
  星焰獅王: [['星焰鬃毛', 2], ['蒼穹星砂', 2], ['星落星核', 1], ['獅王焰心', 1]],
  古樹守衛: [['強化石', 2], ['蒼穹星砂', 2], ['星落星核', 1], ['古樹心核', 1]],
  嵐羽鷹王: [['風羽', 2], ['蒼穹星砂', 2], ['風鳴嵐核', 1], ['星落星核', 1], ['鷹王嵐羽心', 1]],   // 風鳴山谷首領（2026-12-24 yi：也掉星落星核）；最後一項＝首領專屬，再戰 25%
  雷霆龍王: [['機關齒輪', 3], ['蒼穹星砂', 3], ['嵐心晶片', 2], ['星落星核', 1], ['機械機核', 2]],   // 雷光高原首領（v315）
  星潮鯨皇: [['霧海珍珠', 3], ['蒼穹星砂', 3], ['河光貝殼', 3], ['星落星核', 1], ['星塵原石', 2]],   // 星砂海岸首領（v319）
  星核巨像: [['遺跡星紋片', 3], ['蒼穹星砂', 2], ['星落星核', 1], ['遺跡星核', 2]],   // 星落遺跡首領（v303）；最後一項再戰 25%
};

const FAMILY_OF = {};
for (const [fam, list] of Object.entries(MATERIAL_FAMILIES)) for (const n of list) FAMILY_OF[n] = fam;
export const familyOf = n => FAMILY_OF[n] || '其他';

// 擲骰：回傳 [[材料, 數量], ...]，至少 1 個
// v383：每張野外地圖一種稀有核心（稀有魔物 40%、首領再戰 25%），虛空空核六位首領再戰都有小機會
export const REMATCH_CORE = { 古樹守衛: '夢境夢核', 星焰獅王: '迷霧森核', 嵐羽鷹王: '霜封冰核', 星核巨像: '創世源核', 雷霆龍王: '熔火炎核', 星潮鯨皇: '深海海核' };
export const VOID_CORE = '虛空空核', VOID_RATE = 0.10;
// 保底：同一種連續 4 次沒掉，第 5 次一定掉（虛空空核機會小，連續 9 次沒掉、第 10 次一定掉）
const PITY = 'stardust3d-pity-v1';
function lucky(n, rate, rnd, max = 4) {
  let P; try { P = JSON.parse(localStorage.getItem(PITY)) || {}; } catch { P = {}; }
  const hit = rnd() < rate || (P[n] | 0) >= max; P[n] = hit ? 0 : (P[n] | 0) + 1;
  try { localStorage.setItem(PITY, JSON.stringify(P)); } catch {} return hit;
}
const CORES = new Set(Object.values(REMATCH_CORE));
// ── 首領套裝（v474）：[機率, 連續幾次沒掉就保底, 一次掉整套的機率]，普通／英雄／傳說／神話；月蝕獅王平常照傳說算 ──
export const SET_RATE = [null, [0.15, 5, 0.01], [0.3, 3, 0.02], [0.45, 2, 0.04], [0.7, 1, 0.08]];
// 這場答對率越高，機率越高（12/31 yi）：答對率低也不會扣。全對時，一次掉整套的機率也變兩倍
export const accUp = (a = globalThis.__ACC ?? 0) => a >= 1 ? 0.25 : a >= 0.9 ? 0.15 : a >= 0.8 ? 0.10 : a >= 0.7 ? 0.05 : 0;
export const setLv = (type, d = lvOf(type)) => d === 5 || type === '月蝕獅王' && d < 4 ? 3 : d;   // 夜晚首領、月蝕獅王照傳說算
export function rollSet(type, d = lvOf(type), first = false, rnd = Math.random) {   // 只掉還沒有的；一件都沒有的人，第一次一定掉
  const miss = setIds(type).filter(n => !hasGear(n)), [p, max, all] = SET_RATE[setLv(type, d)]; if (!SETS[type]) return [];
  const none = !Object.keys(SETS).some(b => setIds(b).some(hasGear)); if (!miss.length) return [];
  if (rnd() < all * ((globalThis.__ACC ?? 0) >= 1 ? 2 : 1)) return miss.map(n => [n, 1]);
  return lucky(type + '套裝', first || none ? 2 : Math.min(0.95, p + accUp()), rnd, max) ? [[miss[Math.floor(rnd() * miss.length)], 1]] : [];
}
export function rollDrops(type, { boss = false, rematch = false, rnd = Math.random, wild = null } = {}) {
  const got = {}, add = (n, q = 1) => { got[n] = (got[n] || 0) + q; };
  if (boss) {
    const L = BOSS_DROPS[type] || []; if (!L.length) return [];
    const W = takeWin(type), full = W?.first;   // v400：英雄、傳說第一次打贏，首領材料不減半
    L.forEach(([n, q], i) => { if (!rematch || full) add(n, q); else if (i < L.length - 1) add(n, Math.max(1, q >> 1)); else if (lucky(type + n, 0.25, rnd)) add(n); });   // 再戰：一般材料減半、首領之心 25%
    for (const [n, q] of rollSet(type, W?.d || 1, W?.d === 4 && W.first, rnd)) add(n, q);
    if (W?.dew) add(DEW, W.dew);   // 夜晚首領：月露
    if (W?.d === 4) { add(SEAL); sealFirst(type); }   // 神話：傳說之印一定有
    if (W?.d === 3 && (sealFirst(type) || lucky(SEAL, 0.5, rnd, 2))) add(SEAL);   // v412 傳說之印：第一次一定有；之後 50%，連續 2 次沒有、第 3 次一定有
    if (rnd() < 0.3) add('星落星核');   // v393：首領題數變多（14 → 20），30% 機會多一顆
    if (rematch) { if (REMATCH_CORE[type] && (W ? (W.d === 2 && W.first) || lucky(REMATCH_CORE[type] + '・難', 0.5, rnd, 2) : lucky(REMATCH_CORE[type], 0.25, rnd))) add(REMATCH_CORE[type]); if (lucky(VOID_CORE, VOID_RATE, rnd, 9)) add(VOID_CORE); }
  } else {
    const table = DROP_TABLE[type]; if (!table) return [];
    const R = RARE.has(type) ? RARE_RATE : TIER_RATE;
    for (const [n, t] of table) if (CORES.has(n) ? lucky(n, R[t] * (wild?.core || 1), rnd) : rnd() < R[t] * (wild?.drop || 1)) add(n);   // wild：野外難度（v415）
    if (rnd() < STARSAND_RATE * (RARE.has(type) ? 5 : 1)) add('蒼穹星砂');
    if (NIGHT_MON.has(type)) { if (RARE.has(type)) add(DEW, 2); else if (lucky(DEW, DEW_RATE, rnd)) add(DEW); }
    if (!Object.keys(got).some(n => n !== DEW)) add(table.reduce((a, b) => b[1] < a[1] ? b : a)[0]);   // 保底：最常見的那一種
  }
  try { const S = JSON.parse(localStorage.getItem(CRAFT_SAVE_KEY)) || {};   // 掉落幸運符：打贏多 1 個材料
    if (S.lucky) { delete S.lucky; localStorage.setItem(CRAFT_SAVE_KEY, JSON.stringify(S)); const L = (boss ? BOSS_DROPS : DROP_TABLE)[type].filter(([n]) => !CORES.has(n)); add(L[Math.min(L.length - 1, Math.floor(rnd() * Math.max(1, boss ? L.length - 1 : L.length)))][0]); } } catch {}
  return Object.entries(got);
}

// 放進背包（和星落鎮鍛造坊共用存檔；3D 版自己的 key，絕不碰舊版 xiao-si-rpg-*）
export const CRAFT_SAVE_KEY = 'stardust3d-craft-v1';
export function addToBag(list) {
  let S; try { S = JSON.parse(localStorage.getItem(CRAFT_SAVE_KEY)) || {}; } catch { S = {}; }
  S.bag ||= {};
  for (const [n, q] of list) S.bag[n] = (S.bag[n] | 0) + q;
  const gear = list.map(x => x[0]).filter(n => Object.keys(SETS).some(b => setIds(b).includes(n))); if (gear.length) import('./首領套裝.js').then(m => m.show(gear)).catch(() => {});
  const got = list.reduce((a, [, q]) => a + Math.max(0, q), 0);
  if (got) import('./每日委託.js').then(m => m.bump('mat', { n: got })).catch(() => {});   // 每日委託：材料進度
  try { localStorage.setItem(CRAFT_SAVE_KEY, JSON.stringify(S)); } catch {}
  return S.bag;
}
