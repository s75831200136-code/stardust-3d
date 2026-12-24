// ════════ 勇者 10 項能力（2026-12-22 YI 定案）════════
// 共用：星落鎮 選角.js（殿堂顯示、野外速度）＋ 晨星草原 戰鬥.js（答題戰鬥）
// 每項以 100 為標準；6 位勇者 10 項總和都是 1000 → 誰都能破關，只是打法不一樣
// 升級：每升 1 級，10 項都 +6%

export const STATS = [
  // key, 名稱, 圖示, 顏色, 戰鬥用途（殿堂說明用）
  ['hp', '生命', '❤️', '#2f9e44', '血量，能撐幾次答錯'],
  ['atk', '攻擊', '⚔', '#c53030', '答對時的傷害'],
  ['def', '防禦', '🛡', '#4a7ab8', '答錯時少扣血'],
  ['spd', '速度', '💨', '#c9a227', '先攻機率、野外移動'],
  ['crit', '爆擊', '💥', '#ff7a3a', '答對時打出 1.5 倍傷害的機率'],
  ['dodge', '閃避', '🌀', '#3ac8d8', '答錯時躲開攻擊的機率'],
  ['combo', '連擊', '🔥', '#e8503a', '連續答對的傷害加成上限'],
  ['wis', '智慧', '✨', '#9a6ae8', '必殺技能量累積速度'],
  ['regen', '回復', '💚', '#5ad48a', '野外與勝利後回血的速度'],
  ['luck', '幸運', '🍀', '#7ad83a', '勝利時多拿一份金幣的機率'],
];

export const BASE = {
  sword:     { hp: 100, atk: 100, def: 100, spd: 100, crit: 100, dodge: 100, combo: 110, wis: 100, regen: 100, luck: 90 },
  mage:      { hp: 70,  atk: 140, def: 55,  spd: 90,  crit: 110, dodge: 80,  combo: 100, wis: 150, regen: 95,  luck: 110 },
  knight:    { hp: 150, atk: 80,  def: 160, spd: 75,  crit: 70,  dodge: 60,  combo: 90,  wis: 90,  regen: 140, luck: 85 },
  assassin:  { hp: 75,  atk: 115, def: 60,  spd: 140, crit: 160, dodge: 140, combo: 100, wis: 75,  regen: 70,  luck: 65 },
  archer:    { hp: 85,  atk: 105, def: 70,  spd: 120, crit: 120, dodge: 110, combo: 90,  wis: 100, regen: 90,  luck: 110 },
  berserker: { hp: 130, atk: 150, def: 80,  spd: 85,  crit: 110, dodge: 60,  combo: 130, wis: 70,  regen: 110, luck: 75 },
};

export const GROW = 0.06;
export const statAt = (id, k, lv = 1) => Math.round((BASE[id] || BASE.sword)[k] * (1 + GROW * (lv - 1)));

// 目前選的勇者（選角存檔 stardust3d-heroes-v1）
export function curHero() {
  try { const S = JSON.parse(localStorage.getItem('stardust3d-heroes-v1')) || {}; const id = BASE[S.cur] ? S.cur : 'sword'; return { id, lv: S.lv?.[id]?.lv || 1 }; }
  catch { return { id: 'sword', lv: 1 }; }
}

// 答題戰鬥用的倍率：只看「勇者特色」（基礎值 ÷ 100），等級成長另外由各地圖的等級公式負責，避免算兩次
// 形態加成（2026-12-23 yi 問卷）：目前穿的形態每高一階，生命、攻擊、防禦 +3%（第 5 階 +12%）
export function formTier(id = curHero().id) {
  try { const S = JSON.parse(localStorage.getItem('stardust3d-heroes-v1')) || {}; return Math.max(0, Math.min(4, (S.form?.[id] ?? S.evo?.[id]) | 0, S.evo?.[id] ?? 4)); /* 沒換過裝的舊存檔：穿的是已解鎖的最高形態（和選角.js formIdx 一致） */ } catch { return 0; }
}
export const FORM_BONUS = 0.03;
export function battleMods(id = curHero().id) {
  const b = BASE[id] || BASE.sword, r = k => b[k] / 100, fb = 1 + FORM_BONUS * formTier(id);
  return {
    hp: r('hp') * fb,                              // 最大血量倍率（含形態加成）
    atk: r('atk') * fb,                            // 答對傷害倍率（含形態加成）
    taken: 1 / (1 + (b.def - 100) / 150) / fb,     // 答錯受傷倍率（防禦 160 → ×0.71、55 → ×1.43；形態加成再減少）
    first: Math.max(0, Math.min(0.35, (b.spd - 80) / 200)),   // 沒偷襲時也先攻的機率（速度 140 → 30%）
    crit: 0.12 * r('crit'),                        // 爆擊率（100 → 12%）
    dodge: 0.08 * r('dodge'),                      // 閃避率（100 → 8%）
    comboCap: 0.32 * r('combo'),                   // 連對加成上限（100 → +32%）
    energy: 34 * r('wis'),                         // 答對一題加多少必殺能量（100 → 3 題集滿；2026-12-22 yi 確認維持 3 題）
    regen: r('regen'),                             // 回血倍率
    luck: 0.15 * r('luck'),                        // 勝利時金幣多一份的機率（100 → 15%）
  };
}
