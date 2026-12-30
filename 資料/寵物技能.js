// ════════ 🐾 寵物技能（v456，12/30 yi 要求）：戰鬥中連續答對 3 題，帶著的寵物跳出來幫一次忙 ════════
// 每隻 4 招，長大一階學會一招：⭐ 牠自己的第一招 → ⭐⭐ 幫勇者的招（看屬性）→ ⭐⭐⭐ 牠自己的第二招 → ⭐⭐⭐⭐ 專屬絕招
// 每場最多幫 2 次，絕招一場一次。鏡之湖是和自己對決，不能幫忙
// 強度用 工具/平衡模擬/寵物技能.mjs 算過。3D 演出在 寵物上場.js（戰鬥舞台的 STAGE.pet）
import { state, petOf, stageOf, STAGES } from './寵物.js';
export const STREAK = 3, TIMES = 2, MULT = [0.4, 0, 0.7, 1];
// 屬性：i 圖示、c 顏色、el 特效紋理、bg 橫幅底色、s2 幫忙的招、d2 說明、x3 第三招的附加效果
export const TYPES = {
  火: { i: '🔥', c: '#ff8a3a', el: 'fire', bg: '#8a2a10,#3a0f08', s2: '暖暖火光', d2: '勇者攻擊力變強 2 題', x3: '火焰再燒牠一下' },
  水: { i: '💧', c: '#6ad0ff', el: 'water', bg: '#174a9a,#0a1c44', s2: '療癒水珠', d2: '勇者補血 15%', x3: '勇者補一點血' },
  雷: { i: '⚡', c: '#ffe24a', el: 'bolt', bg: '#4a3a9a,#1a1440', s2: '電力充飽', d2: '必殺能量 +30', x3: '必殺能量 +10' },
  風: { i: '🍃', c: '#9fe4ff', el: 'wind', bg: '#2a6a8a,#10283f', s2: '清風護盾', d2: '擋掉下一次攻擊', x3: '必殺能量 +10' },
  草: { i: '🌿', c: '#8cf07a', el: 'wind', bg: '#1d5a2c,#0c2a18', s2: '花香治療', d2: '接下來 3 題慢慢補血', x3: '勇者補一點血' },
  星: { i: '⭐', c: '#ffd86a', el: 'star', bg: '#7a5a10,#2a1c50', s2: '星光打氣', d2: '補血 8%，必殺能量 +15', x3: '必殺能量 +10' },
  月: { i: '🌙', c: '#b89cff', el: 'shadow', bg: '#3a2a86,#100a2c', s2: '月光催眠', d2: '魔物下一次攻擊只剩一半', x3: '魔物下一次攻擊只剩一半' },
  岩: { i: '🪨', c: '#ffc070', el: 'earth', bg: '#6a4a20,#2a1a0c', s2: '岩石護盾', d2: '擋掉下一次攻擊', x3: '魔物的防禦變弱' },
};
const N = s => '共用_' + s, F = s => '形態/' + s;
// 名字: [屬性, 第一招, 第一招的圖, 第三招, 第三招的圖, 絕招, 絕招的圖（沒寫＝第三招的圖）]；第一、三招就是牠當魔物時的招式
const T = {
  草露史萊姆: ['水', '露水彈', N('泡泡#2ee6a8'), '露珠壓頂', N('水花#2ee6a8'), '彩虹露珠大爆發', N('彩虹')],
  跳跳蘿蔔: ['草', '蘿蔔飛踢', '石紋甲蟲_星甲爆#ff9ac4', '破土蘿蔔陣', N('岩刺#ff9a4a'), '巨無霸蘿蔔火箭', F('mage_t3_effect_晨星法陣#ff8ab8')],
  壁畫狐: ['星', '彩尾橫掃', '壁畫狐_彩尾', '畫筆旋風', '壁畫狐_彩尾', '千年壁畫・百彩狐舞', N('彩虹')],
  蒲公英綿羊: ['草', '絨毛衝撞', '石紋甲蟲_旋甲環#fff2b0', '蒲公英飄雨', N('蒲公英'), '漫天絨毛暴風雪', F('mage_t2_ult_effect_霧嶺星霧陣#fff0b8')],
  蜜糖蜂: ['草', '蜂針突刺', F('assassin_t3_effect_晨星瞬步刺#ffd84a'), '蜂蜜炸彈', N('蜂蜜'), '黃金蜂蜜大瀑布', F('assassin_t5_effect_天璇千影殺#ffd84a')],
  菇菇武士: ['草', '菇菇重拳', '石紋甲蟲_星甲爆#8cf07a', '孢子爆彈', N('孢子'), '武士奧義・萬菇齊放', '夜光菇武士_螢光孢子'],
  霧燈貓頭鷹: ['月', '夜霧迴旋', F('assassin_t5_effect_天璇千影殺#ffd86a'), '霧燈光束', F('mage_t3_ult_effect_晨星審判光#ffd86a'), '午夜智慧之光', '月燈貓頭鷹_滿月'],
  石斑山貓: ['岩', '斑影雙爪', N('三爪#ffb870'), '岩隙突襲', N('岩刺'), '千岩裂空爪', '石紋甲蟲_旋甲環#e8b070'],
  風車猴: ['風', '風車飛輪', F('assassin_t4_effect_星冠月輪斬#7cc8ff'), '猴拳旋風', F('sword_t2_ult_effect_霧嶺旋風斬#9ae0ff'), '超級大風車亂舞', N('羽環')],
  星盤蝸牛: ['星', '星盤飛輪', '星盤蝸牛_星盤', '星盤光陣', '石紋甲蟲_星甲爆', '慢慢來・時間星盤', '星角鹿_星月環'],
  雷絨鼠: ['雷', '靜電撲擊', '石紋甲蟲_星甲爆#c8a8ff', '絨毛電球', N('雷球#c8a8ff'), '一億伏特毛毛球', F('knight_t4_ult_effect_星冠雷霆錘#c0a0ff')],
  磁石刺蝟: ['雷', '磁針連射', F('assassin_t5_effect_天璇千影殺#ff9a8a'), '磁力漩渦', F('mage_t2_ult_effect_霧嶺星霧陣#ff8a7a'), '南北極大碰撞', F('knight_t4_ult_effect_星冠雷霆錘#9ab0ff')],
  雲絮水母: ['雷', '電絲雨', N('雷球#d8c8ff'), '雲團泡泡', N('泡泡#d8c8ff'), '七彩雷雲水母宴', F('mage_t2_ult_effect_霧嶺星霧陣#d8c8ff')],
  寄居星蟹: ['水', '星鉗夾擊', N('三爪#ffb060'), '貝殼飛旋', N('珠貝'), '宇宙無敵大螃蟹鉗', '石紋甲蟲_旋甲環#ffc880'],
  泡泡海馬: ['水', '泡泡連彈', N('泡泡#7ce8e0'), '海流漩渦', '星砂蜥蜴_星砂旋#6ae0f0', '海底旋轉木馬', N('水花#7ce8e0')],
  椰殼猴: ['草', '椰子炸彈', '陶罐精_陶片爆#d89a50', '搖樹落椰', N('落葉環'), '椰子隕石雨', F('mage_t4_ult_effect_星冠隕星墜')],
  企鵝船長: ['水', '船長劍舞', F('assassin_t4_ult_effect_星冠新月舞#9ad8ff'), '冰海浪斬', N('水花'), '全速前進・冰山衝撞', F('mage_t2_ult_effect_霧嶺星霧陣#7cc8ff')],
  晨曦小馬: ['星', '彩虹奔馳', N('彩虹'), '晨曦天光', F('mage_t3_ult_effect_晨星審判光#ffe0b0'), '日出彩虹大道', F('sword_t4_ult_effect_星冠千星連斬#ffc0e8')],
  月影豹: ['月', '月牙連斬', F('assassin_t4_ult_effect_星冠新月舞#b8a0ff'), '月蝕領域', F('assassin_t5_ult_effect_天璇月影滅#b8a0ff'), '無聲・滿月獵殺', '月燈貓頭鷹_滿月'],
  嵐雲麒麟: ['風', '祥雲踏浪', F('mage_t2_ult_effect_霧嶺星霧陣#a8f0e0'), '嵐雲天降', F('knight_t3_ult_effect_晨星聖錘裁#a8f0e0'), '神獸降臨・萬里祥雲', N('羽環#b8fff0')],
  星角鹿: ['星', '星月衝角', '星角鹿_星月環', '星月流光', F('mage_t4_effect_金色流星'), '銀河許願流星雨', F('mage_t5_ult_effect_星河爆')],
  紫電白虎: ['雷', '紫電裂爪', N('三爪#c8a8ff'), '萬雷虎嘯', N('雷球#b08aff'), '雷帝虎王・紫電天罰', F('knight_t4_ult_effect_星冠雷霆錘#c0a0ff')],
  裂影狼: ['月', '裂影三連爪', N('三爪#b07cff'), '暗影突襲', F('assassin_t3_ult_effect_晨星影襲'), '影狼嚎月', '夜影狼_月牙斬'],
  岩甲龜: ['岩', '滾石衝撞', '石紋甲蟲_旋甲環#ffb45a', '岩甲震地', N('岩刺'), '背著大山壓下來', '陶罐精_陶片爆'],
  裂晶算獸: ['星', '晶刺連射', F('archer_t3_effect_晨星貫穿箭#c08cff'), '晶簇爆發', N('岩刺#c08cff'), '無限大水晶公式', '星夜算獸_星座盤'],
  墨焰詩魄: ['火', '墨焰彈', '遺跡幽燈_幽火彈#ff7a3a', '詩火燎原', F('berserker_t3_ult_effect_晨星烈焰旋'), '一筆畫出太陽', N('墨花#ff5a3a')],
  疾風翼獸: ['風', '三連風刃', F('assassin_t4_ult_effect_星冠新月舞#8aecff'), '疾風龍捲', '星砂蜥蜴_星砂旋#9af0ff', '超音速大龍捲', N('羽環')],
  苔背野豬: ['草', '苔原衝撞', F('knight_t4_effect_星冠聖盾衝鋒#9ad860'), '翻土獠牙', N('岩刺#a8b060'), '整座森林衝過來', N('落葉環')],
  星粉蛾: ['星', '幻粉花陣', N('蒲公英#ff8ad4'), '星粉風暴', '星砂蜥蜴_星砂旋#ff8ad4', '粉紅極光之夢', F('mage_t3_ult_effect_晨星審判光#ff90d8')],
  麥田影貓: ['月', '麥影連爪', N('三爪#ffc84a'), '金麥旋身', N('落葉環#ffd060'), '九條命貓拳', '石紋甲蟲_星甲爆#ffd870'],
  湖光泡泡魚: ['水', '泡泡三連彈', N('泡泡'), '湖水噴泉', '遺跡幽燈_幽火柱#8ae8ff', '泡泡星球大爆炸', N('水花')],
  符紋石偶: ['岩', '符紋重拳', '古像守衛_石拳爆#5affd8', '符紋地陣', '古像守衛_星紋震波#5affd8', '古代符文・全部啟動', F('knight_t3_ult_effect_晨星聖錘裁#5affd8')],
  風鈴雀: ['風', '羽刃迴旋', N('羽環'), '風鈴音波', N('音波#8ad0ff'), '叮叮噹噹演唱會', '石紋甲蟲_星甲爆#8ad0ff'],
  風鈴蛾: ['風', '鈴粉飄舞', N('蒲公英#8ad0ff'), '銀鈴音環', N('音波#c0e4ff'), '銀色搖籃曲', '星砂蜥蜴_星砂旋#9ad8ff'],
  峭壁山羊: ['岩', '落石蹄擊', '陶罐精_陶片爆', '崖角衝撞', F('knight_t4_effect_星冠聖盾衝鋒#ffe0a0'), '山頂跳下來啦', '古像守衛_石拳爆#ffe0a0'],
  旋風蝠: ['風', '超音波', F('assassin_t5_effect_天璇千影殺#a0c8ff'), '旋風俯衝', F('sword_t2_ult_effect_霧嶺旋風斬#8ad0ff'), '黑夜滑翔大旋風', '星砂蜥蜴_星砂旋#a0c8ff'],
  嵐石獸: ['岩', '碎岩拋擲', '陶罐精_陶片爆#a8c4e8', '嵐石重踏', N('岩刺#8ab8ff'), '暴風巨石陣', '古像守衛_星紋震波#7ab8ff'],
  風箏魟: ['風', '彩帶風刃', F('assassin_t4_ult_effect_星冠新月舞#5ae0c8'), '乘風俯衝', N('羽環#7af0d8'), '天空彩帶大遊行', F('archer_t4_ult_effect_星冠鳳凰箭#5ae0c8')],
  石紋甲蟲: ['岩', '旋甲衝撞', '石紋甲蟲_旋甲環', '星甲滾滾', '石紋甲蟲_星甲爆', '陀螺甲蟲・轉轉轉', '古像守衛_星紋震波'],
  遺跡幽燈: ['火', '幽火彈', '遺跡幽燈_幽火彈', '幽火柱', '遺跡幽燈_幽火柱', '千盞燈火點亮夜晚', F('mage_t3_ult_effect_晨星審判光#6affe0')],
  星砂蜥蜴: ['岩', '星砂爪', '星砂蜥蜴_星砂爪', '星砂旋風', '星砂蜥蜴_星砂旋', '金色沙漠大風暴', '石紋甲蟲_星甲爆#ffd070'],
  古像守衛: ['岩', '巨石拳', '古像守衛_石拳爆', '星紋震波', '古像守衛_星紋震波', '沉睡千年的一拳', F('knight_t3_ult_effect_晨星聖錘裁')],
  陶罐精: ['岩', '陶罐頭錘', '陶罐精_陶片爆', '爆裂陶罐', '陶罐精_陶片爆#ffb060', '罐子裡的大驚喜', F('mage_t5_ult_effect_星河爆')],
  雷角犀: ['雷', '雷角衝鋒', F('knight_t4_effect_星冠聖盾衝鋒'), '雷霆踐踏', '古像守衛_星紋震波#ffd84a', '雷電坦克全速衝', F('knight_t4_ult_effect_星冠雷霆錘')],
  避雷偶: ['雷', '避雷重拳', N('雷球'), '引雷術', F('knight_t4_ult_effect_星冠雷霆錘'), '把閃電通通接住', F('mage_t3_effect_晨星法陣#ffc060')],
  雷鼓熊: ['雷', '雷掌', N('雷球'), '雷鼓音波', N('音波#ffc060'), '咚咚咚・搖滾雷鼓', F('knight_t4_ult_effect_星冠雷霆錘')],
  電光鰻: ['雷', '電光彈', N('雷球#d8ff5a'), '高壓電柱', F('knight_t4_ult_effect_星冠雷霆錘#d8ff5a'), '閃電滑水道', '石紋甲蟲_旋甲環#d8ff5a'],
  鼓氣河豚: ['水', '尖刺四射', F('assassin_t5_effect_天璇千影殺#ffe27a'), '鼓氣壓頂', N('水花'), '氣到變成大氣球', F('mage_t2_ult_effect_霧嶺星霧陣#ffe27a')],
  旋星海星: ['星', '海星飛輪', F('assassin_t4_effect_星冠月輪斬#ff8a7a'), '五芒星陣', F('mage_t3_effect_晨星法陣#ff8a7a'), '五倍閃亮大星星', F('sword_t4_ult_effect_星冠千星連斬#ff9a7a')],
  章魚墨客: ['月', '墨汁炸彈', N('墨花#a070ff'), '八爪墨浪', F('mage_t2_ult_effect_霧嶺星霧陣#9a70f0'), '八支筆一起寫', N('墨花#b088ff')],
  珍珠蝦騎士: ['水', '珍珠長槍', F('assassin_t3_effect_晨星瞬步刺#ffe0f0'), '珍珠星雨', N('珠貝'), '龍宮騎士・珍珠風暴', '星盤蝸牛_星盤#ffe0f0'],
  古樹守衛: ['草', '落葉迷蹤', N('落葉環'), '根鬚纏繞', N('落葉環#7aff6a'), '神木迷你版・大地擁抱', '古像守衛_星紋震波#7aff6a'],
  星焰獅王: ['火', '烈焰飛撲', N('三爪#ff9a40'), '咆哮衝擊波', N('獅吼'), '小獅王・星焰大咆哮', F('berserker_t4_ult_effect_星冠火山崩')],
  嵐羽鷹王: ['風', '俯衝雙爪', N('三爪#9ae8ff'), '旋風羽刃', N('羽環'), '小鷹王・嵐羽裂空', F('archer_t4_ult_effect_星冠鳳凰箭#9ae8ff')],
  星核巨像: ['岩', '星石重拳', '古像守衛_石拳爆', '落星雨', F('mage_t4_effect_金色流星'), '小巨像・星核爆發', F('mage_t5_ult_effect_星河爆')],
  雷霆龍王: ['雷', '雷尾橫掃', F('assassin_t4_ult_effect_星冠新月舞#c8a8ff'), '天雷擊', F('knight_t4_ult_effect_星冠雷霆錘'), '小龍王・萬雷天降', F('mage_t5_ult_effect_星河爆')],
  星潮鯨皇: ['水', '鯨尾拍浪', N('水花'), '噴泉水柱', F('mage_t2_ult_effect_霧嶺星霧陣#6ad0ff'), '小鯨皇・滔天星潮', F('mage_t5_ult_effect_星河爆#7ce0ff')],
  月蝕獅王: ['月', '銀月裂爪', '月蝕獅王_銀月牙', '月光潮吼', '月蝕獅王_月光浪', '小獅王・月全蝕', '月蝕獅王_月蝕光環'],
};
// 一隻寵物的四招：{ lv 第幾招, n 名字, d 說明, img 特效圖 }
export function skillsOf(n) { const t = T[n]; if (!t) return []; const Y = TYPES[t[0]];
  return [{ lv: 0, n: t[1], d: '打魔物一下', img: t[2] }, { lv: 1, n: Y.s2, d: Y.d2, img: t[2] }, { lv: 2, n: t[3], d: `用力打魔物，${Y.x3}`, img: t[4] }, { lv: 3, n: t[5], d: `超大絕招！${Y.d2}`, img: t[6] || t[4] }]; }
export const typeOf = n => ({ k: T[n]?.[0], ...TYPES[T[n]?.[0]] });
const PIC = n => new URL(`../模型/圖鑑/${encodeURIComponent(n)}.webp`, import.meta.url).href;

const CSS = `.pet-chip{background:linear-gradient(90deg,#ffe9a8,#ffc84a);color:#5a3200;border-radius:10px;padding:2px 9px;font-weight:bold;font-size:14px;white-space:nowrap}.pet-chip.rdy{box-shadow:0 0 12px #ffd86a}
.pet-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:9px;margin-top:8px}
#battle .pet-g button{display:flex;width:auto;margin:0;align-items:center;gap:10px;min-height:86px;padding:8px 12px;border-radius:16px;border:3px solid var(--c);background:linear-gradient(135deg,var(--g));color:#fff;font:bold 19px "Microsoft JhengHei","PingFang TC",sans-serif;text-align:left;touch-action:manipulation}
#battle .pet-g button.ult{border-color:#ffe27a;box-shadow:0 0 18px #ffd86a}.pet-g button i{font-style:normal;font-size:30px;flex:none}.pet-g button span{flex:1;min-width:0;text-align:left}.pet-g small{display:block;font-size:15px;font-weight:normal;line-height:1.35;margin-top:3px}
#battle .pet-t{display:flex;align-items:center;gap:12px}#battle .pet-t img{height:74px;width:74px;object-fit:contain;flex:none}
#petCut{position:fixed;inset:0;z-index:205;overflow:hidden;pointer-events:none;font-family:"Microsoft JhengHei","PingFang TC",sans-serif}
#petCut .bd{position:absolute;left:-10%;right:-10%;top:22%;height:48%;transform:rotate(4deg);background:linear-gradient(90deg,var(--g));border-top:6px solid var(--c);border-bottom:6px solid var(--c);box-shadow:0 0 60px var(--c);overflow:hidden;animation:petBand 1.6s cubic-bezier(.2,1,.3,1) both}
#petCut .ln{position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 60px,#fff2 60px 64px,transparent 64px 150px);animation:petLn .5s linear infinite}
#petCut img{position:absolute;left:3%;top:46%;height:56vh;max-width:46vw;object-fit:contain;filter:drop-shadow(0 0 26px var(--c));animation:petL 1.6s cubic-bezier(.15,1,.3,1) both}
#petCut b{position:absolute;right:5%;width:56%;top:46%;transform:translateY(-50%);text-align:right;color:#fff;font-size:clamp(30px,5.6vw,68px);line-height:1.2;font-weight:900;font-style:italic;letter-spacing:2px;text-shadow:0 0 22px var(--c),0 4px 10px #000;animation:petT 1.6s cubic-bezier(.15,1,.3,1) both}
#petCut b small{display:block;font-size:.42em;letter-spacing:2px;color:var(--c)}
@keyframes petBand{0%{clip-path:inset(50% 0 50% 0)}14%,80%{clip-path:inset(0 0 0 0);opacity:1}100%{clip-path:inset(50% 0 50% 0);opacity:0}}@keyframes petLn{to{transform:translateX(150px)}}
@keyframes petL{0%{transform:translate(-60vw,-50%) scale(1.3)}16%{transform:translate(0,-50%)}30%{transform:translate(0,-58%) rotate(-5deg)}44%{transform:translate(0,-50%)}82%{transform:translate(20px,-50%);opacity:1}100%{transform:translate(40vw,-50%) scale(.3);opacity:0}}
@keyframes petT{0%{transform:translate(70vw,-50%)}16%{transform:translate(0,-50%)}82%{transform:translate(-16px,-50%);opacity:1}100%{transform:translate(-16px,-50%);opacity:0}}
.pet-sk{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px;margin-top:8px}.pet-sk div{border-radius:14px;padding:9px 13px;border:2px solid var(--c);background:linear-gradient(135deg,var(--g));color:#fff;line-height:1.45}.pet-sk div.no{border-color:#b8a888;background:#8a7c66;color:#f2ead8}.pet-sk b{font-size:18px}.pet-sk small{display:block;font-size:15px}
@media (max-height:520px),(max-width:600px){#battle .pet-g button{min-height:56px;font-size:15px;padding:5px 8px}.pet-g small{font-size:12.5px}#battle .pet-t img{height:46px;width:46px}}`;
const css = () => { if (document.getElementById('petSkCss')) return; const s = document.createElement('style'); s.id = 'petSkCss'; s.textContent = CSS; document.head.appendChild(s); };
const wait = ms => new Promise(r => setTimeout(r, ms));
async function cutIn(n, name, Y) {   // 絕招的全畫面橫幅
  const im = new Image(); im.src = PIC(n); await Promise.race([im.decode().catch(() => {}), wait(900)]);
  const d = document.createElement('div'); d.id = 'petCut'; d.style.setProperty('--c', Y.c); d.style.setProperty('--g', Y.bg); d.innerHTML = `<div class="bd"><div class="ln"></div></div><b><small>${Y.i} ${n}的絕招</small>${name}！</b>`; if (im.naturalWidth) d.appendChild(im); document.body.appendChild(d); await wait(1250); setTimeout(() => d.remove(), 400);
}

// 一場戰鬥一份；沒帶寵物＝null
export function battle({ B, PANEL, STAGE, HERO, maxHp, hit, pop, drawBars, addSt }) {
  const s = state(), n = s.on, o = s.own[n]; if (!n || !o || !T[n]) return null; css();
  const st = stageOf(o.x | 0), Y = typeOf(n), K = skillsOf(n).filter(k => k.lv <= st); let c = 0, used = 0, ult = 0;
  const heal = p => { const H = HERO(), h0 = H.hp; if (h0 <= 0) return; H.hp = Math.min(maxHp(), h0 + maxHp() * p); const up = Math.round(H.hp - h0); if (up > 0) pop('hero', `❤️ +${up}`, '#8cff9a'); drawBars(); }, power = v => { B.energy = Math.min(100, B.energy + v); pop('hero', `✨ 能量 +${v}`, '#9ae8ff'); drawBars(); };
  const AID = { 火: () => addSt('h', 'power', 2), 水: () => heal(0.15), 雷: () => power(30), 風: () => addSt('h', 'shield', 3), 草: () => addSt('h', 'regen', 3), 星: () => { heal(0.08); power(15); }, 月: () => B.hp > 0 && addSt('m', 'freeze', 3), 岩: () => addSt('h', 'shield', 3) };
  const EXT = { 火: () => { B.burn = Math.max(B.burn, 1); drawBars(); }, 水: () => heal(0.05), 雷: () => power(10), 風: () => power(10), 草: () => heal(0.05), 星: () => power(10), 月: AID.月, 岩: () => addSt('m', 'brk', 2) };
  const S = {
    get used() { return used; }, get c() { return c; }, n, st, K,
    miss() { c = 0; },
    chip: () => used >= TIMES ? '<span class="pet-chip" style="opacity:.6">🐾 休息中</span>' : `<span class="pet-chip${c >= STREAK - 1 ? ' rdy' : ''}">🐾 ${'●'.repeat(Math.min(c, STREAK))}${'○'.repeat(Math.max(0, STREAK - c))}</span>`,
    // 答對、勇者打完之後：滿 3 題就上場
    async help() {
      if (used >= TIMES) return; c++; if (used + 1 <= TIMES && c === 1) STAGE.pet?.load(n, st, K).catch(() => {}); drawBars(); if (c < STREAK || B.hp <= 0 || HERO().hp <= 0) return; c = 0; used++;
      const L = K.filter(k => k.lv < 3 || !ult), k = L.length === 1 ? L[0] : await new Promise(res => {
        PANEL.innerHTML = `<div class="bt-q pet-t"><img alt="" src="${PIC(n)}"><span>💛 ${n}來幫忙了！要用哪一招？<br><small style="font-size:16px;color:#ffe27a">連續答對 ${STREAK} 題，牠就會出來，每場 ${TIMES} 次</small></span></div><div class="pet-g">${[...L].reverse().map(x => `<button data-ps="${x.lv}" class="${x.lv === 3 ? 'ult' : ''}" style="--c:${Y.c};--g:${Y.bg}"><i>${x.lv === 3 ? '🌟' : x.lv === 1 ? '💛' : Y.i}</i><span>${x.n}<small>${x.d}</small></span></button>`).join('')}</div>`; PANEL.scrollTop = 0;
        PANEL.querySelectorAll('[data-ps]').forEach(b => b.onclick = () => res(L.find(x => x.lv === +b.dataset.ps))); });
      PANEL.innerHTML = `<div class="bt-q" style="text-align:center;color:${Y.c}">${Y.i} ${n}・${k.n}！<br><small style="font-size:17px;color:#dfe8ff">${k.d}</small></div>`; drawBars();
      if (k.lv === 3) { ult = 1; await cutIn(n, k.n, Y); }
      const H = k.lv === 3 ? 3 : 1; let i = 0; const on = () => { if (i++ < H && k.lv !== 1 && B.hp > 0) hit(MULT[k.lv] / H, Y.c); };
      const ok = await Promise.race([Promise.resolve(STAGE.pet?.show(k, on)).catch(e => { console.warn('寵物上場', e); return false; }), wait(9000)]);   // 演出卡住也不會停在這裡
      if (!ok) STAGE.aura?.(k.lv === 1 ? 'hero' : 'mon', parseInt(Y.c.slice(1), 16)); while (i < H) on();
      if (k.lv === 1 || k.lv === 3) AID[Y.k](); else if (k.lv === 2 && B.hp > 0) EXT[Y.k](); drawBars(); await wait(350);
    },
  };
  if (typeof window !== 'undefined') window.__PETB = S; return S;   // 測試用
}

// ── 冒險手冊「寵物」頁：四招和還沒解鎖的 ──
export function skillHTML(n, x) { css(); const Y = typeOf(n), st = stageOf(x);
  return `<div class="q" style="display:block"><div class="n"><b>${Y.i} ${n}的招式（${Y.k}屬性）</b><small>帶著牠打魔物，<b>連續答對 ${STREAK} 題</b>，牠就會跳出來幫忙，每場 ${TIMES} 次。絕招一場只能用一次</small></div><div class="pet-sk" style="--c:${Y.c};--g:${Y.bg}">${skillsOf(n).map(k => k.lv <= st ? `<div><b>${k.lv === 3 ? '🌟' : k.lv === 1 ? '💛' : Y.i} ${k.n}</b><small>${k.d}</small></div>` : `<div class="no"><b>🔒 ${k.lv === 3 ? '神祕絕招' : k.n}</b><small>長到 ${'⭐'.repeat(k.lv + 1)}「${STAGES[k.lv].n}」就學會</small></div>`).join('')}</div></div>`; }
export const newSkill = (n, st) => skillsOf(n)[st]?.n || '';
