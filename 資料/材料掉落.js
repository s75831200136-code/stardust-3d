// 星塵勇者 3D：打倒魔物掉落合成材料
// 來源：舊版 MONSTER_DROPS（每隻怪的素材表）＋ dropRateFor 的機率（一階 45%／二階 18%／三階 8%）
// 套用 2026-12-21 合併：青苔纖維→草藥、算晶核心→機械機核、墨焰筆鋒→詩劍墨玉、音波翼膜→風羽
// 舊版的溪畔卵石、麥穗束沒有任何配方用到，3D 版不掉
// 待 YI 確認：小怪 10% 掉蒼穹星砂、首領固定掉落、每場至少 1 個材料（見 遊戲機制.md 第 6 節）
import { MATERIAL_FAMILIES } from './合成配方.js';

export const TIER_RATE = [0.45, 0.18, 0.08];   // 一般魔物：一階／二階／三階
export const RARE_RATE = [1, 0.7, 0.4];         // 稀有魔物（v305）：難得遇到，掉落機率高很多
export const RARE = new Set(['星角鹿']);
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
  // v305 星落遺跡新增 4 種
  星盤蝸牛: [['琥珀碎片', 0], ['機關齒輪', 1], ['遺跡星紋片', 2]],
  壁畫狐: [['松脂塊', 0], ['星塵幻粉', 1], ['遺跡星紋片', 2]],
  陶罐精: [['霧嶺鐵砂', 0], ['強化石', 1], ['機械機核', 2]],
  星角鹿: [['星塵原石', 0], ['遺跡星紋片', 1], ['遺跡星核', 2]],
};
// 首領只打一次：固定掉落（獅王焰心是隱藏配方「星君斷空劍」要用的）
export const BOSS_DROPS = {
  星焰獅王: [['星焰鬃毛', 2], ['蒼穹星砂', 2], ['星落星核', 1], ['獅王焰心', 1]],
  古樹守衛: [['強化石', 2], ['蒼穹星砂', 2], ['星落星核', 1], ['古樹心核', 1]],
  嵐羽鷹王: [['風羽', 2], ['蒼穹星砂', 2], ['風鳴嵐核', 1], ['星落星核', 1], ['鷹王嵐羽心', 1]],   // 風鳴山谷首領（2026-12-24 yi：也掉星落星核）；最後一項＝首領專屬，再戰 25%
  星核巨像: [['遺跡星紋片', 3], ['蒼穹星砂', 2], ['星落星核', 1], ['遺跡星核', 2]],   // 星落遺跡首領（v303）；最後一項再戰 25%
};

const FAMILY_OF = {};
for (const [fam, list] of Object.entries(MATERIAL_FAMILIES)) for (const n of list) FAMILY_OF[n] = fam;
export const familyOf = n => FAMILY_OF[n] || '其他';

// 擲骰：回傳 [[材料, 數量], ...]，至少 1 個
export function rollDrops(type, { boss = false, rematch = false, rnd = Math.random } = {}) {
  if (boss && rematch) return (BOSS_DROPS[type] || []).flatMap(([n, q], i, a) => i === a.length - 1 ? (rnd() < 0.25 ? [[n, 1]] : []) : [[n, Math.max(1, q >> 1)]]);   // 再戰：一般材料減半、首領之心 25%（2026-12-23）
  if (boss) return (BOSS_DROPS[type] || []).map(r => [...r]);
  const table = DROP_TABLE[type]; if (!table) return [];
  const got = {};
  for (const [n, t] of table) if (rnd() < (RARE.has(type) ? RARE_RATE : TIER_RATE)[t]) got[n] = (got[n] || 0) + 1;
  if (rnd() < STARSAND_RATE * (RARE.has(type) ? 5 : 1)) got['蒼穹星砂'] = (got['蒼穹星砂'] || 0) + 1;
  if (!Object.keys(got).length) { const low = table.reduce((a, b) => b[1] < a[1] ? b : a); got[low[0]] = 1; }   // 保底：最常見的那一種
  return Object.entries(got);
}

// 放進背包（和星落鎮鍛造坊共用存檔；3D 版自己的 key，絕不碰舊版 xiao-si-rpg-*）
export const CRAFT_SAVE_KEY = 'stardust3d-craft-v1';
export function addToBag(list) {
  let S; try { S = JSON.parse(localStorage.getItem(CRAFT_SAVE_KEY)) || {}; } catch { S = {}; }
  S.bag ||= {};
  for (const [n, q] of list) S.bag[n] = (S.bag[n] | 0) + q;
  const got = list.reduce((a, [, q]) => a + Math.max(0, q), 0);
  if (got) import('./每日委託.js').then(m => m.bump('mat', { n: got })).catch(() => {});   // 每日委託：材料進度
  try { localStorage.setItem(CRAFT_SAVE_KEY, JSON.stringify(S)); } catch {}
  return S.bag;
}
