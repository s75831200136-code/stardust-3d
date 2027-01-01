// ════════ 戰鬥平衡（2026-12-25 yi：「藥水很多不怕攻擊，請加強魔物跟首領的攻擊力」）：六張地圖共用 ════════
// 家長設定「魔物攻擊力」monPow：soft 溫和（舊的強度、藥水不限）／std 標準／hard 強
// 新手保護：勇者 Lv5 以下維持舊強度，Lv6～10 慢慢加，Lv10 以後全額；Lv10～30 再跟著等級變強
// 數字用模擬校正過（遊戲機制.md v390、v391）；鏡之湖不使用這個檔
const C = {
  mon:  { hp: [1.25, 1.8], hit: [0.24, 0.34], back: 0.06 },    // hp：血量倍率；hit：答錯扣勇者最大血量的比例；back：答對後的反擊
  boss: { hit: [0.32, 0.52], back: 0.045 },                    // 首領的血量看下面 BOSS_N
};
// 首領題數（v393）：題數越多血越厚、每一下稍微輕一點，讓答對率約 80% 的滿級勇者 20 題版要答 16～18 題。14 題＝v391 的數值
const BOSS_N = { 14: { hp: [1.65, 2.75], hit: 1 }, 20: { hp: [2.0, 3.3], hit: 0.88 }, 26: { hp: [2.5, 4.0], hit: 0.76 } };
const HARD = { hit: 1.2, hp: 1.12 };
export const CAP = 0.45;        // 一次最多扣最大血量的 45%
export const SAVE_MAX = 0.4;    // 防具、防禦能力、寶物加起來最多少扣 40%
const HEAL = { mon: 1, boss: 2 };   // 每場最多喝幾瓶補血的
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// 開打時呼叫一次。old：各地圖原本的魔物血量、傷害算法（溫和和新手用）
export function balance({ boss, lv0 = 0, lvGap, heroLv, baseAtk, baseHp, maxHp, MD, DEF, mode = 'std', n = 20, df = null }) {
  const c = boss ? C.boss : C.mon, BN = boss ? BOSS_N[n] || BOSS_N[20] : { hp: c.hp, hit: 1 }, hard = mode === 'hard' ? HARD : { hit: 1, hp: 1 };
  // v395：後面四隻首領（Lv17 起）最少照「建議等級」算強度，不然 Lv5 的勇者靠新手保護，答的題數反而比 Lv32 少
  const up = df?.id > 1 || df?.rush ? df : null; if (up && (boss || mode === 'soft')) mode = 'std';   // v400：首領的英雄、傳說固定用標準，也不套新手保護；v415 野外的英雄、傳說照家長設定，但不會比標準弱
  const L = up ? Math.max(heroLv, boss ? lv0 - 2 : 0, 10) : boss && lv0 > 12 ? Math.max(heroLv, lv0 - 2) : heroLv;
  const t = mode === 'soft' ? 0 : clamp((L - 5) / 5, 0, 1), g = clamp((L - 10) / 20, 0, 1), at = a => a[0] + (a[1] - a[0]) * g, gap = Math.min(3, lvGap);
  const power = MD.atk * (1 + 0.5 * MD.crit) / 1.06;   // 勇者實際的攻擊力；只拿 60% 去加魔物血量，所以裝備越好還是越好打
  const hp0 = baseAtk * (boss ? 9 : 4.6), hpOld = hp0 * (1 + lvGap * 0.08) * (boss ? 1 + (n - 14) / 14 * 0.8 : 1), hpNew = hp0 * (1 + gap * 0.08) * at(BN.hp) * hard.hp * (up ? up.hp : 1) * (1 + 0.6 * Math.max(0, power - 1));
  const save = Math.max(1 - SAVE_MAX, MD.taken / (1 + DEF / 100));   // 所有減傷合計
  const body = baseHp * Math.pow(maxHp / baseHp, 0.75);              // 用勇者實際血量算；血量裝備留 1/4 的好處
  return {
    t, monMax: Math.round((hpOld + (hpNew - hpOld) * t) * (df?.fair || 1)),   // fair（v425）：首領的弱點科目被家長關掉時，血量少一點（三段難度.js 的 fairK）
    healMax: t > 0 ? HEAL[boss ? 'boss' : 'mon'] : Infinity,
    saved: 1 - (MD.taken / (1 + DEF / 100) * (1 - t) + save * t),
    extra: dmg => { const ex = Math.max(1, Math.round(dmg * 0.3)); return t > 0 ? Math.max(0, Math.min(ex, Math.round(maxHp * CAP) - dmg)) : ex; },   // 首領的「餘波」：加起來也不超過一次的上限
    // combo（v404）：英雄、傳說連續答對越多，反擊越小（數值在 三段難度.js）
    // counter：答對後的反擊；rage：連錯加成；phase：首領階段加成；mult：狀態、蓄力、強項、挑戰題
    hit({ counter, rage, phase, mult, combo = 0 }) {
      const pct = boss ? 0.19 : 0.09, back = boss ? 0.35 : 0.5;
      const rawOld = Math.min(baseHp * 0.25, baseHp * pct * (counter ? back : rage) * phase * (1 + Math.max(0, lvGap) * 0.05)) * mult * BN.hit;
      const rawNew = body * (counter ? c.back * (up ? Math.max(up.backMin ?? 1, 1 - (up.backCut || 0) * combo) : 1) : at(c.hit) * BN.hit * hard.hit * (up ? up.hit : 1) * rage) * phase * (1 + Math.max(0, gap) * 0.05) * mult;
      const raw = rawOld + (rawNew - rawOld) * t, d = rawOld * MD.taken / (1 + DEF / 100) * (1 - t) + Math.min(maxHp * CAP, rawNew * save) * t;
      const dmg = Math.max(1, Math.round(d)); return { dmg, blocked: Math.max(0, Math.round(raw) - dmg) };
    },
  };
}
