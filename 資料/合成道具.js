// ════════ 自己做的藥水、鍊金、紀念品（v383）：配方在 合成配方.js，數量在 stardust3d-craft-v1 的 bag ════════
// 戰鬥道具列（戰鬥道具.js）、背包（背包內容.js）、鍛造坊（合成.js）都讀這份
import { POTIONS, potions, addPotion, hpFrac, setHpFrac } from './背包.js';
import { RECIPES } from './合成配方.js';

const CK = 'stardust3d-craft-v1';
const rd = () => { try { return JSON.parse(localStorage.getItem(CK)) || {}; } catch { return {}; } };
const wr = o => { try { localStorage.setItem(CK, JSON.stringify(o)); } catch {} };

// heal＝回血比例；en＝必殺能量；cure＝解除不好的狀態；lucky＝打贏多一個材料
const B = (name, short, o, desc) => ({ id: 'c:' + name, name, short, craft: 1, icon: o.lucky ? '🍀' : o.heal ? '🧪' : '⚡', heal: 0, en: 0, ...o, desc });
export const BREWS = [
  B('小草藥水', '小草藥', { heal: 0.3 }, '回復 30% 的血量'),
  B('晨露混合藥', '晨露藥', { heal: 0.45 }, '回復 45% 的血量'),
  B('琥珀回復藥', '琥珀藥', { heal: 0.55 }, '回復 55% 的血量'),
  B('星塵回復藥', '星塵藥', { heal: 0.7, cure: 1 }, '回復 70% 的血量，還會把中毒、灼傷這些壞狀態都清掉'),
  B('蒼穹回復藥', '蒼穹藥', { heal: 0.8 }, '回復 80% 的血量'),
  B('星核回復藥', '星核藥', { heal: 1 }, '血量全部回滿'),
  B('楓火雙效藥', '楓火藥', { heal: 0.3, en: 20 }, '回復 30% 的血量，必殺能量 +20'),
  B('清泉藥水', '清泉藥', { en: 25 }, '必殺能量 +25'),
  B('霧海魔力藥', '霧海藥', { en: 50 }, '必殺能量 +50'),
  B('星核魔力藥', '魔力藥', { en: 60 }, '必殺能量 +60'),
  B('星焰蓄能藥', '蓄能藥', { en: 70 }, '必殺能量 +70'),
  B('變身能量藥', '變身藥', { en: 100 }, '必殺能量直接充滿'),
  B('掉落幸運符', '幸運符', { lucky: 1 }, '用了之後，下一次打贏一定多拿 1 個材料'),
];
export const brewOf = n => BREWS.find(b => b.name === n);
export const ITEMS = [...POTIONS, ...BREWS];
export const counts = () => { const bag = rd().bag || {}, o = potions(); for (const b of BREWS) o[b.id] = Math.max(0, bag[b.name] | 0); return o; };
export function takeItem(p) {   // 用掉一個；沒有就回傳 false
  if (!p.craft) { if (potions()[p.id] <= 0) return false; addPotion(p.id, -1); return true; }
  const S = rd(); if (!((S.bag ||= {})[p.name] > 0)) return false; S.bag[p.name]--; if (p.lucky) S.lucky = 1; wr(S); return true;
}
export const luckyOn = () => !!rd().lucky;

// ── 紀念品：第一次做出來送金幣；同一套的兩個都有，再送稀有材料 ──
export const KEEP_GOLD = 60;
export const SETS = [
  { n: '星語套', need: ['星語套徽章', '星語試煉徽記'], gift: '霜封冰核' },
  { n: '機關套', need: ['機關套徽章', '機關試煉徽記'], gift: '熔火炎核' },
  { n: '詩劍套', need: ['詩劍套徽章', '詩劍試煉徽記'], gift: '夢境夢核' }];
const QUEST = RECIPES.filter(r => r.kind === 'quest').map(r => r.out);
// 直接改傳進來的合成存檔 S（鍛造坊自己會存），回傳 { gold, msgs }；舊存檔已經做好的也會補發
export function settleKeeps(S) {
  const msgs = []; let gold = 0; S.keep ||= {}; S.sets ||= {}; S.bag ||= {};
  for (const n of QUEST) if (S.bag[n] > 0 && !S.keep[n]) { S.keep[n] = 1; gold += KEEP_GOLD; msgs.push(`🏅 第一次做出「${n}」，送你 💰 ${KEEP_GOLD}`); }
  for (const s of SETS) if (!S.sets[s.n] && s.need.every(n => S.keep[n])) { S.sets[s.n] = 1; S.bag[s.gift] = (S.bag[s.gift] | 0) + 1; msgs.push(`🎊 ${s.n}集滿了，再送「${s.gift}」×1`); }
  return { gold, msgs };
}
export const setOf = n => SETS.find(s => s.need.includes(n));
export { hpFrac, setHpFrac };
