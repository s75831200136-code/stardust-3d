// 戰鬥狀態：10 種（7 種壞狀態、3 種好狀態）。迷霧森林、晨星草原的 戰鬥.js 共用。
// 回合＝一題結束。持續型（中毒、灼傷、再生）每回合結束生效；凍僵、守護用掉一次就消失。
// 對小朋友友善：中毒、灼傷最多扣到剩 1 滴血，不會被狀態直接打倒。
export const ST = {
  poison: { i: '☠️', n: '中毒', bad: 1, col: '#9be15a', d: '每回合結束扣 4% 血' },
  burn:   { i: '🔥', n: '灼傷', bad: 1, col: '#ff7a3a', d: '每回合結束扣血，攻擊力 -15%' },
  freeze: { i: '❄️', n: '凍僵', bad: 1, col: '#9ae8ff', d: '下一次攻擊傷害減半' },
  para:   { i: '⚡', n: '麻痺', bad: 1, col: '#ffe24a', d: '連續答對的次數不會增加' },
  fog:    { i: '☁️', n: '迷霧', bad: 1, col: '#c8d4e8', d: '選項變得模糊、晃來晃去' },
  weak:   { i: '🥀', n: '虛弱', bad: 1, col: '#d08aff', d: '攻擊力 -30%' },
  brk:    { i: '💔', n: '破甲', bad: 1, col: '#ff6a8a', d: '受到的傷害 +40%' },
  power:  { i: '💪', n: '鼓舞', bad: 0, col: '#ffb040', d: '攻擊力 +30%' },
  shield: { i: '🛡️', n: '守護', bad: 0, col: '#7cc8ff', d: '完全擋下一次攻擊' },
  regen:  { i: '💚', n: '再生', bad: 0, col: '#6aff9a', d: '每回合結束回復 6% 血' },
};
// 答錯被打中時，魔物會讓勇者中的狀態（[狀態, 回合]）
export const MON_AIL = {
  草露史萊姆: ['poison', 3], 裂影狼: ['brk', 2], 岩甲龜: ['weak', 2], 疾風翼獸: ['fog', 2],
  裂晶算獸: ['freeze', 3], 墨焰詩魄: ['burn', 2], 幻音翼龍: ['para', 2],
  星粉蛾: ['para', 2], 麥田影貓: ['brk', 2], 湖光泡泡魚: ['fog', 2], 符紋石偶: ['weak', 2], 風鈴雀: ['fog', 2],   // 晨星草原（2026-12-23）
  風鈴蛾: ['para', 2], 峭壁山羊: ['brk', 2], 旋風蝠: ['fog', 2], 嵐石獸: ['weak', 2],   // 風鳴山谷（2026-12-24）
  石紋甲蟲: ['brk', 2], 遺跡幽燈: ['fog', 2], 星砂蜥蜴: ['burn', 2], 古像守衛: ['weak', 2],   // 星落遺跡（v299）
  蒲公英綿羊: ['fog', 2], 跳跳蘿蔔: ['brk', 2], 蜜糖蜂: ['para', 2], 晨曦小馬: ['fog', 2],   // 晨星草原（v306）
  菇菇武士: ['poison', 3], 苔背野豬: ['brk', 2], 霧燈貓頭鷹: ['fog', 2], 月影豹: ['weak', 2], 夜影狼: ['brk', 2], 夜光菇武士: ['poison', 3], 星夜算獸: ['freeze', 3], 月燈貓頭鷹: ['fog', 2], 曇花精靈: ['weak', 2],   // 迷霧森林（v307）
  石斑山貓: ['brk', 2], 風車猴: ['fog', 2], 風箏魟: ['para', 2], 嵐雲麒麟: ['weak', 2],   // 風鳴山谷（v308）
  雷絨鼠: ['para', 2], 磁石刺蝟: ['brk', 2], 雷角犀: ['brk', 2], 避雷偶: ['para', 2], 雲絮水母: ['fog', 2], 雷鼓熊: ['weak', 2], 電光鰻: ['para', 2], 紫電白虎: ['para', 2],   // 雷光高原（v313）
  寄居星蟹: ['brk', 2], 泡泡海馬: ['fog', 2], 椰殼猴: ['weak', 2], 鼓氣河豚: ['poison', 3], 旋星海星: ['para', 2], 企鵝船長: ['brk', 2], 章魚墨客: ['fog', 2], 珍珠蝦騎士: ['weak', 2],   // 星砂海岸（v317）
  星盤蝸牛: ['para', 2], 壁畫狐: ['fog', 2], 陶罐精: ['brk', 2], 星角鹿: ['freeze', 2],   // 星落遺跡（v305）
};
export const BOSS_AIL = { pounce: ['brk', 2], roar: ['weak', 2], meteor: ['burn', 2],   // 星焰獅王依招式
  root: ['para', 2], leaf: ['fog', 2], smash: ['brk', 2],
  fist: ['brk', 2], rain: ['burn', 2], nova: ['para', 2],   // 星核巨像：重拳破防、落星灼傷、星核爆發震麻（v303）
  spout: ['fog', 2], fluke: ['brk', 2], tide: ['weak', 2],   // 星潮鯨皇（v319）
  bolt: ['para', 2], tail: ['brk', 2],   // 雷霆龍王（storm 和嵐羽鷹王共用：震麻）
  gale: ['fog', 2], dive: ['brk', 2], storm: ['para', 2] };   // 嵐羽鷹王：旋風羽刃捲起風沙遮眼、俯衝雙爪破甲、嵐羽裂空震麻   // 古樹守衛：根鬚纏住動不了、落葉遮眼、重擊破甲
// 魔物的弱點科目（答對這科的題目傷害 ×1.4；古詩算國語）
export const WEAK = {
  草露史萊姆: ['english'], 裂影狼: ['math'], 岩甲龜: ['chinese'], 疾風翼獸: ['math'],
  裂晶算獸: ['chinese'], 墨焰詩魄: ['math'], 幻音翼龍: ['chinese'], 星焰獅王: ['english'], 月蝕獅王: ['chinese'],
  星粉蛾: ['math'], 麥田影貓: ['chinese'], 湖光泡泡魚: ['english'], 符紋石偶: ['math'], 風鈴雀: ['chinese'], 古樹守衛: ['math'],
  風鈴蛾: ['math'], 峭壁山羊: ['chinese'], 旋風蝠: ['math'], 嵐石獸: ['english'], 嵐羽鷹王: ['chinese'],   // 風鳴山谷
  石紋甲蟲: ['chinese'], 遺跡幽燈: ['math'], 星砂蜥蜴: ['english'], 古像守衛: ['english'], 星核巨像: ['math'],   // 星落遺跡（v299）
  蒲公英綿羊: ['math'], 跳跳蘿蔔: ['english'], 蜜糖蜂: ['chinese'], 晨曦小馬: ['math'],   // 晨星草原（v306）
  菇菇武士: ['math'], 苔背野豬: ['english'], 霧燈貓頭鷹: ['chinese'], 月影豹: ['chinese'], 夜影狼: ['math'], 夜光菇武士: ['math'], 星夜算獸: ['chinese'], 月燈貓頭鷹: ['chinese'], 曇花精靈: ['english'],   // 迷霧森林（v307）
  石斑山貓: ['chinese'], 風車猴: ['math'], 風箏魟: ['english'], 嵐雲麒麟: ['english'],   // 風鳴山谷（v308）
  雷絨鼠: ['math'], 磁石刺蝟: ['english'], 雷角犀: ['math'], 避雷偶: ['chinese'], 雲絮水母: ['english'], 雷鼓熊: ['chinese'], 電光鰻: ['chinese'], 紫電白虎: ['english'], 雷霆龍王: ['english'],   // 雷光高原（v313）
  寄居星蟹: ['english'], 泡泡海馬: ['chinese'], 椰殼猴: ['chinese'], 鼓氣河豚: ['math'], 旋星海星: ['math'], 企鵝船長: ['english'], 章魚墨客: ['english'], 珍珠蝦騎士: ['chinese'], 星潮鯨皇: ['math'],   // 星砂海岸（v317）
  星盤蝸牛: ['english'], 壁畫狐: ['math'], 陶罐精: ['chinese'], 星角鹿: ['math'],   // 星落遺跡（v305）
};
// 魔物的強項科目（2026-12-23 yi：答錯這科的題目，魔物攻擊 ×1.5；可和蓄力 ×1.8 疊加；弱點和強項一定不同科）
export const STRONG = {
  草露史萊姆: ['math'], 裂影狼: ['english'], 岩甲龜: ['math'], 疾風翼獸: ['english'],
  裂晶算獸: ['math'], 墨焰詩魄: ['chinese'], 幻音翼龍: ['english'], 星焰獅王: ['math'], 月蝕獅王: ['math'],
  星粉蛾: ['english'], 麥田影貓: ['math'], 湖光泡泡魚: ['chinese'], 符紋石偶: ['chinese'], 風鈴雀: ['english'], 古樹守衛: ['chinese'],
  風鈴蛾: ['english'], 峭壁山羊: ['math'], 旋風蝠: ['english'], 嵐石獸: ['chinese'], 嵐羽鷹王: ['english'],   // 風鳴山谷
  石紋甲蟲: ['math'], 遺跡幽燈: ['english'], 星砂蜥蜴: ['math'], 古像守衛: ['chinese'], 星核巨像: ['chinese'],   // 星落遺跡（v299）
  蒲公英綿羊: ['english'], 跳跳蘿蔔: ['math'], 蜜糖蜂: ['english'], 晨曦小馬: ['chinese'],   // 晨星草原（v306）
  菇菇武士: ['chinese'], 苔背野豬: ['math'], 霧燈貓頭鷹: ['english'], 月影豹: ['math'], 夜影狼: ['english'], 夜光菇武士: ['chinese'], 星夜算獸: ['math'], 月燈貓頭鷹: ['english'], 曇花精靈: ['math'],   // 迷霧森林（v307）
  石斑山貓: ['math'], 風車猴: ['english'], 風箏魟: ['chinese'], 嵐雲麒麟: ['chinese'],   // 風鳴山谷（v308）
  雷絨鼠: ['english'], 磁石刺蝟: ['math'], 雷角犀: ['chinese'], 避雷偶: ['math'], 雲絮水母: ['chinese'], 雷鼓熊: ['english'], 電光鰻: ['math'], 紫電白虎: ['chinese'], 雷霆龍王: ['math'],   // 雷光高原（v313）
  寄居星蟹: ['math'], 泡泡海馬: ['english'], 椰殼猴: ['math'], 鼓氣河豚: ['chinese'], 旋星海星: ['english'], 企鵝船長: ['chinese'], 章魚墨客: ['chinese'], 珍珠蝦騎士: ['math'], 星潮鯨皇: ['chinese'],   // 星砂海岸（v317）
  星盤蝸牛: ['math'], 壁畫狐: ['chinese'], 陶罐精: ['math'], 星角鹿: ['english'],   // 星落遺跡（v305）
};
export const STRONG_MUL = 1.5;
export const AIL_RATE = { mon: 0.45, boss: 0.6 };

const css = document.createElement('style');
css.textContent = `
.bt-st{display:flex;gap:5px;flex-wrap:wrap;margin-top:6px;pointer-events:none}
.bt-boss .bt-st{justify-content:center}
.st-chip{position:relative;display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:8px;font-size:17px;line-height:1;background:#000a;border:2px solid var(--c);box-shadow:0 0 8px var(--c)}
.st-chip.good{border-radius:50%}
.st-chip.new{animation:stin .5s cubic-bezier(.2,1.7,.4,1)}
.st-chip em{position:absolute;right:-6px;bottom:-6px;min-width:15px;font:bold 11px/15px sans-serif;font-style:normal;text-align:center;background:#111;color:#fff;border:1px solid var(--c);border-radius:8px;padding:0 3px}
@keyframes stin{0%{transform:scale(2.4);opacity:0}100%{transform:none;opacity:1}}
#battle .bt-opts.fog button{filter:blur(1.4px);animation:stfog 2.4s ease-in-out infinite}
#battle .bt-opts.fog button:nth-child(2n){animation-delay:-1.2s}
#battle .bt-opts.fog button:hover,#battle .bt-opts.fog button.sel{filter:blur(.6px)}
@keyframes stfog{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}
.bt-opts.fog::before{content:"☁️ 迷霧中：選項變模糊了，看仔細！";display:block;grid-column:1/-1;font-size:14px;color:#c8d4e8;margin-bottom:2px}
#battle .panel.chal{box-shadow:0 -8px 26px #0009,0 0 0 2px #ffd34a inset,0 0 26px #ffd34a66;animation:chalglow 1.6s ease-in-out infinite}
@keyframes chalglow{50%{box-shadow:0 -8px 26px #0009,0 0 0 2px #fff0a0 inset,0 0 40px #ffd34aaa}}
.bt-tags{display:flex;flex-wrap:wrap;gap:6px;margin:2px 0 6px}
.qt{font-size:13.5px;font-weight:bold;padding:2px 10px;border-radius:10px;color:#fff}
.qt.chal{background:linear-gradient(#ffcf3a,#c98a10);color:#2a1800}.qt.weak{background:#c0561e}.qt.chg{background:#a02a1a;animation:chgb .8s ease-in-out infinite}
@keyframes chgb{50%{background:#e0442a}}
.st-chip.chg{animation:chgb2 .7s ease-in-out infinite}@keyframes chgb2{50%{transform:scale(1.15)}}
.bt-weak{align-self:center;font-size:12.5px;color:#ffd0a0;background:#0008;border-radius:8px;padding:2px 8px}
.bt-weak.strong{color:#b8d8ff}.qt.strong{background:#2a5aa8}
@media (max-height:520px){.qt{font-size:11px;padding:1px 7px}.bt-tags{margin:0 0 3px;gap:4px}.bt-weak{font-size:10.5px;padding:1px 6px}}
@media (max-height:520px){.st-chip{width:23px;height:23px;font-size:13px;border-width:1.5px}.st-chip em{font-size:9px;line-height:12px;min-width:12px}.bt-st{margin-top:3px;gap:4px}}
`;
document.head.appendChild(css);
