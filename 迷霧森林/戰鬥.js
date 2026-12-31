// ════════ 迷霧森林（複製自晨星草原）：側面答題戰鬥（沿用舊版規則與 Kling 影片；題目由出題引擎依錯題權重抽） ════════
// 對外：window.BATTLE.run({ type, lv, boss, first, why }) → Promise<'win' | 'lose' | 'run' | 'flee'>
//   win＝打倒、lose＝勇者力竭、run＝勇者逃跑、flee＝題目用完魔物逃走
import { picHTML } from '../資料/題圖.js';
import QE from '../資料/出題引擎.js'; import { bankTry } from '../資料/缺題提示.js';
import { cast as castDuo, enter as duoEnter } from '../資料/合體技.js';   // 🤝 v426
import { battle as soulBattle } from '../資料/首領型態.js';   // 👻 v452 首領變身
import { drop as eggDrop } from '../資料/孵蛋.js';   // 🥚 v457 孵蛋
import { battle as petBattle } from '../資料/寵物技能.js';   // 🐾 v456 寵物技能
import { pickUlt, ultNote, ultReady, ultSpend, ultFail } from '../資料/必殺技.js';   // 答對才放得出來（共用）
import { balance } from '../資料/戰鬥平衡.js';   // 魔物血量、攻擊力、補血上限（六張地圖共用）
import GEN from '../資料/題目產生器.js';   // 數學題無限產生（挑戰題、補題）
import STAGE from './戰鬥舞台3D.js';
import { skillsOf, showName } from '../資料/勇者必殺.js';
import { workOut, WS_CSS } from '../資料/直式步驟.js'; import { expHTML } from '../資料/英文小祕訣.js';   // 答錯時：直式一步一步算
import { ST, MON_AIL, BOSS_AIL, AIL_RATE, WEAK, STRONG, STRONG_MUL } from '../資料/戰鬥狀態.js';   // 10 種戰鬥狀態
import { install as installFinal } from '../資料/首領最終形態.js';   // v332 首領最終形態
import { wornBody, wornGear, effText, CAPE_DODGE } from '../資料/合成裝備.js'; import { hasShield, REFLECT } from '../資料/鏡之獎勵.js';
import { battleMods, curHero } from '../資料/勇者能力.js';
import { itemIcon } from '../資料/道具圖示.js';   // 道具圖示（藥水選單用）
import { battlePots } from '../資料/戰鬥道具.js'; import { nemMul } from '../資料/首領挑戰.js'; import * as EM from '../資料/月蝕獅王.js'; import { diffOf, wildOf, diffWin, winNote, titleTag } from '../資料/三段難度.js'; import { mech, guess } from '../資料/首領機制.js'; import { hpFrac, setHpFrac, applyBooks, relicAtk, relicHp } from '../資料/背包.js';   // 藥水、跨地圖血量   // 勇者 10 項能力
window.QE = QE;

const VID = '../模型/晨星草原/戰鬥/';
const MON_VIDEO = { 草露史萊姆: 1, 裂影狼: 1, 岩甲龜: 1, 疾風翼獸: 1, 裂晶算獸: 1, 墨焰詩魄: 1, 幻音翼龍: 1 };
const LION_VIDEOS = ['星焰獅王_全畫面_咆哮', '星焰獅王_全畫面_飛撲', '星焰獅王_全畫面_流星'];   // 2026-12-23 改用橫式全畫面版（Kling）；舊的直式技能1～3 保留檔案沒刪
// 首領每次出招都播全畫面招式影片（2026-12-23 yi）
const LION_KIND_VID = { roar: [LION_VIDEOS[0], '📢 咆哮衝擊波！'], pounce: [LION_VIDEOS[1], '🦁 烈焰飛撲！'], meteor: [LION_VIDEOS[2], '☄️ 星焰流星雨！'] };
// 主題怪：一場裡有一半題目出自己的科目（舊版：今日怪物 數理／詩詞／語言）
const THEME = { 裂晶算獸: ['math'], 墨焰詩魄: ['chinese', 'poetry'], 幻音翼龍: ['english'], 菇菇武士: ['chinese', 'poetry'], 苔背野豬: ['math'], 霧燈貓頭鷹: ['english'], 夜光菇武士: ['chinese', 'poetry'], 星夜算獸: ['math'], 月燈貓頭鷹: ['english'] };
// 必殺三招（舊版數值）
let SKILLS = skillsOf(curHero().id);   // 每位勇者自己的三招，名稱和數值都在 資料/勇者必殺.js
const SUBJ = { math: '數學', chinese: '國語', english: '英文', poetry: '古詩' };
const OPT = ['①', '②', '③', '④', '⑤'];

// ── 介面 ──
const css = document.createElement('style');
css.textContent = `
#battle .panel{padding:14px 18px 16px;max-height:52vh;overflow:auto}
#battle .top,#battle .stage,#battle .panel{position:relative;z-index:1}
.bt-bars{position:absolute;left:0;right:0;top:calc(4vh + 80px);display:flex;justify-content:space-between;padding:0 4vw;pointer-events:none;z-index:2}
.bt-bar{width:36vw;max-width:380px;background:#0a1028cc;border:2px solid #c9a227;border-radius:12px;padding:8px 12px;color:#fff;font-size:15px}
.bt-bar b{color:#ffe27a}.bt-hp{height:14px;border-radius:7px;background:#ffffff22;margin-top:6px;overflow:hidden}
.bt-hp i{display:block;height:100%;transition:width .5s}.bt-hero i{background:linear-gradient(90deg,#3ad48a,#9af08a)}.bt-mon i{background:linear-gradient(90deg,#c53030,#ff8a6a)}
.bt-en{height:8px;border-radius:4px;background:#ffffff22;margin-top:5px;overflow:hidden}.bt-en i{display:block;height:100%;background:linear-gradient(90deg,#7ce8ff,#ffe27a);transition:width .4s}
.bt-meta{display:flex;justify-content:space-between;font-size:15px;color:#cfe;margin-bottom:6px}
.bt-q{font-size:24px;font-weight:bold;color:#fff;margin:4px 0 12px;line-height:1.5;text-align:left}
.bt-opts{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.bt-opts button,.bt-words button{font:bold 19px "Microsoft JhengHei",sans-serif;padding:12px 14px;border-radius:14px;border:2px solid #c9a227;background:#16204a;color:#fff;cursor:pointer;text-align:left;margin:0}
.bt-opts button.sel{background:#2a4a8a;border-color:#7ce8ff;box-shadow:0 0 12px #7ce8ff88}
.bt-opts button.ok{background:#1f6a44;border-color:#5ad48a}.bt-opts button.no{background:#5b1a24;border-color:#ff5d73}
.bt-row{display:flex;gap:10px;justify-content:center;margin-top:12px;flex-wrap:wrap}
.bt-row button{font:bold 19px "Microsoft JhengHei",sans-serif;padding:12px 26px;border-radius:30px;border:none;cursor:pointer;margin:0}
.bt-go{background:linear-gradient(#ffe27a,#f0a020);color:#4a2a00;box-shadow:0 4px 0 #a86a00}.bt-go:disabled{opacity:.4}
.bt-run{background:#ffffff22;color:#fff;border:2px solid #fff8 !important}
#battle .qt.miss{background:#7a3a08;color:#ffe9b0;border:2px solid #ffb84a;font-size:17px}#battle .qt.miss.m2{background:#7a1414;color:#fff;border-color:#ff7a5a}.dec .qt.miss{display:none}
.bt-dec{background:#3a2a08;color:#ffd75a;border:2px solid #ffd75a !important}.bt-dec.on{background:linear-gradient(#ffe27a,#e0a010);color:#2a1800;box-shadow:0 0 18px #ffd75a;animation:btpulse .8s infinite}
#battle .panel.dec{box-shadow:0 -8px 26px #0009,0 0 0 3px #ffd75a inset,0 0 34px #ffd75aaa}
.bt-dec:disabled{opacity:.55;animation:none;box-shadow:none}
.bt-decnote{width:100%;text-align:left;grid-column:1/-1;font-size:14px;font-weight:bold;color:#ffd75a;margin:2px 0}
.bt-ult{background:linear-gradient(#ffb0ff,#7ce8ff);color:#1a1f30;box-shadow:0 0 18px #7ce8ff;animation:btpulse 1s infinite}
@keyframes btpulse{50%{transform:scale(1.06)}}
.bt-exp{margin-top:10px;padding:10px 12px;background:#0a1028aa;border-left:4px solid #ffe27a;border-radius:8px;text-align:left;font-size:16px;color:#e8eeff}
.bt-pass{text-align:left;background:#0a1028aa;border-radius:8px;padding:8px 12px;margin-bottom:8px;font-size:15px;white-space:pre-wrap;color:#dfe8ff}
.bt-words{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0}.bt-words button:disabled{opacity:.25}
.bt-ans{min-height:48px;border:2px dashed #7ce8ff88;border-radius:12px;padding:8px;font-size:20px;color:#ffe27a;text-align:left}
.bt-skills{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.bt-skills button{font:bold 17px "Microsoft JhengHei",sans-serif;padding:12px;border-radius:14px;border:2px solid #7ce8ff;background:#16204a;color:#fff;cursor:pointer}
.bt-skills small{display:block;font-weight:normal;color:#9ae8ff;font-size:13px;margin-top:4px}
.bt-pop{position:fixed;z-index:35;font:900 44px "Microsoft JhengHei",sans-serif;pointer-events:none;-webkit-text-stroke:2px #1a1f30;animation:btpop 1s ease-out forwards}
@keyframes btpop{0%{transform:translateY(0) scale(.6);opacity:0}15%{transform:translateY(-10px) scale(1.2);opacity:1}100%{transform:translateY(-90px) scale(1);opacity:0}}
.bt-shake{animation:btshake .4s}@keyframes btshake{20%{transform:translateX(-14px)}40%{transform:translateX(12px)}60%{transform:translateX(-8px)}80%{transform:translateX(5px)}}
.bt-hit{animation:bthit .35s}@keyframes bthit{50%{filter:brightness(3) saturate(0)}}
.bt-lunge-r{animation:btlr .45s}@keyframes btlr{40%{transform:translateX(18vw)}}
.bt-lunge-l{animation:btll .45s}@keyframes btll{40%{transform:translateX(-18vw)}}
.bt-slash{position:fixed;z-index:34;pointer-events:none;width:42vw;height:8px;border-radius:4px;background:linear-gradient(90deg,transparent,#fff,#ffe27a,transparent);box-shadow:0 0 24px #ffe27a;animation:btsl .35s forwards}
@keyframes btsl{from{transform:rotate(-28deg) scaleX(0);opacity:1}to{transform:rotate(-28deg) scaleX(1.2);opacity:0}}
#bt-video{position:fixed;inset:0;z-index:45;background:#000d;display:none;align-items:center;justify-content:center;flex-direction:column;cursor:pointer}
#bt-video video{max-height:78vh;max-width:94vw;border-radius:14px;box-shadow:0 0 40px #7ce8ff66}
#bt-video b{color:#ffe27a;font-size:30px;margin-top:12px;text-shadow:0 2px 8px #000}#bt-video small{color:#ccc;font-size:14px;margin-top:4px}
/* 2026-12-23 yi：首領進場、首領放招一律全畫面（影片鋪滿整個螢幕） */
#bt-video.full{background:#000}#bt-video.full video{position:absolute;inset:0;width:100vw;height:100vh;max-width:none;max-height:none;object-fit:cover;border-radius:0;box-shadow:none}
#bt-video.full.moon b{text-shadow:0 0 18px #3a7aff,0 3px 10px #000}.bt-moon{display:inline-flex;align-items:center;vertical-align:middle;gap:4px;margin-right:12px;padding:0 10px 0 2px;border-radius:20px;background:#050a1ecc;border:1.5px solid #bcd6ff}.bt-moon img{width:30px;height:30px}.bt-moon b{font-size:17px!important;color:#fff!important;white-space:nowrap}.bt-moon.low{animation:chgb2 .8s ease-in-out infinite}
#bt-video.full b{position:absolute;z-index:2;left:0;right:0;bottom:9vh;text-align:center;font-size:clamp(28px,5vw,48px);letter-spacing:4px;text-shadow:0 0 18px #ff6a00,0 3px 10px #000}#bt-video.full small{position:absolute;z-index:2;bottom:4vh;color:#fffc;text-shadow:0 2px 6px #000}
#bt-result{position:fixed;inset:0;z-index:46;display:none;align-items:center;justify-content:center;background:#000a}
#bt-result>div{background:linear-gradient(#24305e,#16204a);border:3px solid #c9a227;border-radius:18px;padding:24px 30px;text-align:center;color:#fff;min-width:300px}
#bt-result h2{margin:0 0 10px;font-size:32px;color:#ffe27a}#bt-result p{font-size:17px;margin:6px 0}
.boss-card{position:fixed;left:50%;top:26%;transform:translateX(-50%);z-index:44;text-align:center;pointer-events:none;animation:bossIn .7s cubic-bezier(.2,1.4,.4,1) both}
.boss-card small{display:block;font:bold 18px "Microsoft JhengHei",sans-serif;letter-spacing:10px;color:#ffb06a;text-shadow:0 0 12px #ff6a00}
.boss-card b{display:block;font:900 58px "Microsoft JhengHei",sans-serif;letter-spacing:8px;background:linear-gradient(#fff6c8,#ffb040 55%,#c8501a);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 4px 10px #000) drop-shadow(0 0 18px #ff7a2a)}
.boss-card span{display:block;margin-top:6px;font:bold 18px "Microsoft JhengHei",sans-serif;color:#ffe9c8;text-shadow:0 2px 8px #000}
.boss-card.out{animation:bossOut .5s forwards}
@keyframes bossIn{from{opacity:0;transform:translateX(-50%) scale(1.6)}to{opacity:1;transform:translateX(-50%) scale(1)}}
@keyframes bossOut{to{opacity:0;transform:translateX(-50%) translateY(-30px)}}
#battle.bossfight .bt-bars{top:2.5vh}
.bt-boss{position:absolute;right:4vw;top:0;width:min(520px,54vw);z-index:3;pointer-events:none;text-align:right;color:#fff}
.bt-boss b{font-size:20px;letter-spacing:3px;color:#ffd27a;text-shadow:0 0 10px #ff6a00,0 2px 4px #000}
.bt-boss .ph{display:inline-block;margin-left:10px;font-size:14px;padding:2px 10px;border-radius:10px;background:#5a1a0acc;border:1px solid #ff9a4a;color:#ffd2a0}
.bt-boss .bar{position:relative;height:20px;margin-top:6px;border-radius:10px;background:#1a0a10dd;border:2px solid #c9a227;overflow:hidden;box-shadow:0 0 16px #ff6a0066}
.bt-boss .bar i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#8a1010,#ff5a2a,#ffb040);transition:width .5s}
.bt-boss .bar u{position:absolute;top:0;bottom:0;width:2px;background:#ffe27acc}
.bt-boss.rage .bar{animation:bossRage 1s infinite}@keyframes bossRage{50%{box-shadow:0 0 30px #ff3a00}}
#battle.bossfight .top{visibility:hidden}
@media (max-width:720px){.boss-card b{font-size:40px}.bt-opts{grid-template-columns:1fr}.bt-q{font-size:20px}.bt-bar{font-size:13px}}
/* 手機橫向等矮螢幕：戰鬥面板壓縮在下方，選項排三欄，題目、選項、按鈕一個畫面看得完 */
@media (max-height:520px){
#battle .top{padding-top:2px!important;transform:scale(.68);transform-origin:top center;margin-bottom:-26px}
#battle .panel{max-height:66vh;padding:5px 12px 6px}
#battle .stage{padding:0;min-height:0}#battle .stage canvas{height:18vh!important}
.bt-bars{top:44px;padding:0 2vw}.bt-bar{font-size:12.5px;padding:3px 8px;width:30vw}.bt-hp{height:9px;margin-top:3px}.bt-en{height:5px;margin-top:3px}
.bt-meta{font-size:12px;margin-bottom:0}
#battle .bt-q{font-size:16.5px;margin:0 0 4px;line-height:1.35}
#battle .bt-opts{grid-template-columns:repeat(3,1fr);gap:5px}
#battle .bt-opts button,#battle .bt-words button{font-size:15px;padding:6px 9px;border-radius:10px}
#battle .bt-row{gap:5px;margin-top:5px}
#battle .bt-row button{font-size:14px;padding:6px 12px;margin:0}
#battle .bt-exp .bt-row button{font-size:14px}
#battle .bt-exp{margin-top:4px;padding:5px 9px;font-size:14px}
.bt-words{gap:5px;margin:3px 0}
}
/* iPad 等中等高度：選項三欄、字維持大一點 */
@media (min-height:521px) and (max-height:920px){
#battle .stage{padding-bottom:1vh}#battle .stage canvas{height:34vh!important}
#battle .panel{padding:10px 16px 10px}
#battle .bt-q{font-size:21px;margin:2px 0 8px}
#battle .bt-opts{grid-template-columns:repeat(3,1fr);gap:8px}
#battle .bt-opts button,#battle .bt-words button{font-size:18px;padding:9px 12px}
#battle .bt-row{margin-top:8px;gap:8px}
#battle .bt-row button{font-size:17px;padding:9px 18px;margin:0}
}
/* ── 勇者狀態：平常收起（只看名字、血、能量），點一下展開看能力細節 ── */
.bt-bar.bt-hero,.bt-bar.bt-mon{width:auto;min-width:230px;max-width:300px}
.bt-hero{pointer-events:auto;cursor:pointer;transition:max-width .2s}
.bt-hero.open{max-width:360px}
.bh-top{display:flex;align-items:center;gap:8px;white-space:nowrap}
.bh-top b{overflow:hidden;text-overflow:ellipsis}
.bh-lv{color:#9ae8ff;font-size:13px}.bh-hp{margin-left:auto;font-size:13px;color:#e8fff0}
#battle .bt-bar .bh-tg{flex:none;width:auto;height:auto;min-width:0;min-height:0;box-shadow:none;border:1px solid #c9a227;background:#16204a;color:#ffe27a;border-radius:8px;font:bold 12px sans-serif;padding:1px 7px;cursor:pointer;margin:0;line-height:1.4}
.bh-top b{min-width:0;flex:0 1 auto}
.bh-more{display:grid;grid-template-columns:1fr 1fr;gap:3px 12px;margin-top:7px;padding-top:6px;border-top:1px dashed #c9a22766;font-size:13px;color:#dfe8ff;white-space:nowrap}
.bh-more span b{color:#ffe27a;font-weight:bold}
@media (max-height:520px){.bt-hero:not(.open) .bh-t{display:none}.bt-bar.bt-hero,.bt-bar.bt-mon{min-width:0;width:auto;max-width:205px}.bt-hero.open{max-width:250px}
.bh-top{gap:5px}.bh-lv,.bh-hp{font-size:11px}#battle .bt-bar .bh-tg{font-size:10.5px;padding:0 5px}.bh-more{font-size:11px;gap:1px 8px;margin-top:4px;padding-top:3px}}
@media (max-width:720px){.bt-bar.bt-hero,.bt-bar.bt-mon{min-width:0;max-width:46vw}}
@media (max-width:600px){#battle .bt-opts{grid-template-columns:1fr 1fr!important}#battle .bt-opts button{font-size:16.5px}}   /* 2026-12-23：手機直拿會吃到 iPad 的三欄規則，第三個選項被切掉 → 兩欄 */
@media (max-width:900px) and (min-height:921px){#battle .stage canvas{height:34vh!important}}   /* 2026-12-23：iPad 直拿（768×1024）舊 2D 戰鬥畫布還佔 52vh，答題面板被擠到要捲動 → 跟 iPad 橫拿一樣 34vh */
/* ── 道具列：圖示＋短名字，一眼看懂；答題結果徽章 ── */
.bt-items{display:inline-flex;align-items:center;gap:6px;padding:3px 8px 3px 10px;border:1px solid #c9a22766;border-radius:30px;background:#0a102888}
.bt-items:not(:has([data-pot])){display:none}
.bt-items>i{font-style:normal;font-size:13px;color:#ffe27a;white-space:nowrap}
#battle .bt-row .bt-items button{font-size:14px;padding:6px 11px;white-space:nowrap}
#battle .bt-items .bt-pi{width:24px;height:24px;vertical-align:-7px;margin:-3px 3px -3px -2px;filter:drop-shadow(0 1px 2px #0008)}
#battle .bt-items button:disabled .bt-pi{filter:grayscale(.7);opacity:.6}
.bt-judge{position:absolute;right:14px;top:6px;z-index:3;font:900 26px "Microsoft JhengHei",sans-serif;padding:4px 16px;border-radius:30px;pointer-events:none;animation:btj .45s cubic-bezier(.2,1.6,.4,1) both;box-shadow:0 4px 14px #0008}
.bt-judge.ok{background:linear-gradient(#5ae89a,#1f9a5a);color:#fff}
.bt-judge.no{background:linear-gradient(#ff8a8a,#c53030);color:#fff}
@keyframes btj{from{transform:scale(.3) rotate(-12deg);opacity:0}to{transform:none;opacity:1}}
#battle .panel{position:relative}
.bt-sk-tag{display:inline-block;margin-top:6px;font-style:normal;font-size:13px;padding:1px 10px;border-radius:10px;background:#ffe27a22;color:#ffe27a;border:1px solid #ffe27a66}
@media (max-height:520px){#battle .panel:has(.bt-exp) [data-o]:not(.ok):not(.sel){display:none}}   /* 手機看解說時，沒選、也不是正解的選項先收起來，讓題目和解說都看得到 */
@media (max-height:520px){.bt-sk-tag{font-size:11px;margin-top:3px}#battle .bt-skills button{padding:6px}}
#battle .panel:has(.bt-judge) .bt-meta span:last-child{visibility:hidden}
#battle .panel:has(.bt-judge) > .bt-row{display:none}   /* 答完就收起道具／確定列，解說不會把面板撐高 */
@media (max-height:520px){#battle .bt-items .bt-pi{width:18px;height:18px;vertical-align:-5px;margin:-2px 2px -2px -1px}#battle .bt-row .bt-items button{font-size:12px;padding:4px 7px}.bt-items{gap:3px;padding:2px 6px}.bt-items>i{font-size:11px}.bt-judge{font-size:18px;padding:2px 12px;top:3px}}
/* ── 首領戰：血量數字＋下一階段提示、招式名稱、出場可跳過 ── */
.bt-boss .sub{margin-top:4px;font-size:14px;color:#ffe9c8;text-shadow:0 1px 3px #000}
.bt-boss .sub b{font-size:14px;letter-spacing:0;color:#fff}.bt-boss .sub em{font-style:normal;color:#ffb06a;margin-left:10px}
.bt-move{position:fixed;left:50%;top:20%;z-index:36;pointer-events:none;white-space:nowrap;font:900 40px "Microsoft JhengHei",sans-serif;letter-spacing:4px;color:#fff3c0;text-shadow:0 0 14px #ff6a00,0 3px 6px #000;animation:btmove 1.5s ease-out forwards}
@keyframes btmove{0%{transform:translateX(-50%) scale(1.6);opacity:0}12%{transform:translateX(-50%) scale(1);opacity:1}75%{opacity:1}100%{transform:translateX(-50%) translateY(-20px);opacity:0}}
.bt-skip{position:fixed;right:18px;bottom:18px;z-index:46;padding:8px 16px;border-radius:20px;background:#000a;border:1px solid #ffffff55;color:#fff;font:bold 15px "Microsoft JhengHei",sans-serif;pointer-events:none;animation:btpulse 1.4s infinite}
@media (max-height:520px){.bt-move{font-size:26px;top:16%}.bt-boss .sub{font-size:11px;margin-top:2px}.bt-boss .sub b{font-size:11px}}
/* 首領擊破：金色發光的特別結算卡 */
#bt-result>div.bosswin{border-color:#ffe27a;background:linear-gradient(#4a2c10,#1e1226);box-shadow:0 0 50px #ffb040aa,inset 0 0 40px #ffb04033;padding:28px 40px;animation:bwin .7s cubic-bezier(.2,1.5,.4,1) both}
#bt-result>div.bosswin h2{font-size:44px;letter-spacing:4px;background:linear-gradient(#fff6c8,#ffb040);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 12px #ff9a2a)}
#bt-result .bw-sub{color:#ffd8a8!important;font-size:16px!important;margin:0 0 10px!important}
@keyframes bwin{from{transform:scale(.4);opacity:0}to{transform:none;opacity:1}}
@media (max-height:520px){#bt-result>div.bosswin{padding:14px 22px}#bt-result>div.bosswin h2{font-size:28px;margin:0 0 4px}#bt-result .bw-sub{font-size:13px!important;margin:0 0 4px!important}}
/* ── 血條：滑順下降＋殘血慢慢消失、低血量警示；傷害數字：粗外框、彈出飄走、爆擊更大 ── */
#battle .bt-hp,#battle .bt-boss .bar{position:relative}
#battle .bt-hp i,#battle .bt-boss .bar i{transition:width .35s cubic-bezier(.3,.8,.4,1)}
.bt-ghost{position:absolute;top:0;bottom:0;background:linear-gradient(90deg,#fff6c8,#ffd27a);opacity:.85;text-decoration:none;transition:width .55s ease-in .45s;z-index:1}
.bt-bar.bt-hero.low{border-color:#ff5a5a;animation:btlow 1s ease-in-out infinite}
.bt-bar.bt-hero.low .bt-hp i{background:linear-gradient(90deg,#c53030,#ff9a3a)}
@keyframes btlow{50%{box-shadow:0 0 16px #ff3a3a,inset 0 0 10px #ff3a3a55}}
.bt-pop{-webkit-text-stroke:0;text-shadow:2px 2px 0 #1a0f20,-2px 2px 0 #1a0f20,2px -2px 0 #1a0f20,-2px -2px 0 #1a0f20,0 2px 0 #1a0f20,2px 0 0 #1a0f20,-2px 0 0 #1a0f20,0 5px 0 #1a0f20,0 0 18px rgba(255,255,255,.35);
  animation:btpop2 1.1s cubic-bezier(.2,.9,.3,1) forwards;white-space:nowrap}
.bt-pop.onhero{font-size:38px}
.bt-pop.crit{font-size:60px;text-shadow:3px 3px 0 #3a1200,-3px 3px 0 #3a1200,3px -3px 0 #3a1200,-3px -3px 0 #3a1200,0 6px 0 #3a1200,0 0 26px #ff8a2a;animation:btcrit 1.25s cubic-bezier(.2,.9,.3,1) forwards}
@keyframes btpop2{0%{transform:translate(0,0) scale(.3);opacity:0}12%{transform:translate(0,-16px) scale(1.3);opacity:1}28%{transform:translate(calc(var(--dx) * .3),-22px) scale(1)}75%{opacity:1}100%{transform:translate(var(--dx),-85px) scale(.9);opacity:0}}
@keyframes btcrit{0%{transform:scale(.2) rotate(-8deg);opacity:0}10%{transform:scale(1.5) rotate(4deg);opacity:1}16%{transform:translateX(-6px) scale(1.15)}22%{transform:translateX(6px) scale(1.15)}30%{transform:translate(0,-12px) scale(1.1)}80%{opacity:1}100%{transform:translate(var(--dx),-95px) scale(1);opacity:0}}
@media (max-height:520px){.bt-pop{font-size:32px}.bt-pop.onhero{font-size:28px}.bt-pop.crit{font-size:44px}}
/* ── 開場標題幾秒後淡出；勝利結算：星等、獎勵徽章數字跳動、旋轉光芒 ── */
#battle .top{animation:bttop 3.4s ease forwards;pointer-events:none}
@keyframes bttop{0%{opacity:0;transform:translateY(-18px) scale(1.35)}10%{opacity:1;transform:none}78%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-12px)}}
#bt-result>div{animation:btcard .5s cubic-bezier(.2,1.4,.4,1) both;position:relative}
@keyframes btcard{from{transform:scale(.5);opacity:0}to{transform:none;opacity:1}}
#bt-result>div.win{border-color:#ffd84a;box-shadow:0 0 36px #ffd84a66}
#bt-result>div.win::before{content:"";position:absolute;left:50%;top:50%;width:560px;height:560px;margin:-280px 0 0 -280px;z-index:-1;pointer-events:none;border-radius:50%;
  background:repeating-conic-gradient(from 0deg,#ffe27a33 0 9deg,transparent 9deg 22deg);-webkit-mask:radial-gradient(circle,#000 25%,transparent 70%);mask:radial-gradient(circle,#000 25%,transparent 70%);animation:btrays 14s linear infinite}
@keyframes btrays{to{transform:rotate(360deg)}}
.rs-stars{display:flex;justify-content:center;gap:10px;margin:2px 0 4px}
.rs-stars i{font-style:normal;font-size:44px;line-height:1;filter:grayscale(1) brightness(.85);opacity:.35;transform:scale(.75)}
.rs-stars i.on{animation:btstar .45s cubic-bezier(.2,1.8,.4,1) forwards;filter:none;opacity:0}
@keyframes btstar{0%{transform:scale(2.2) rotate(-30deg);opacity:0}100%{transform:scale(1) rotate(0);opacity:1;filter:drop-shadow(0 0 10px #ffd84a)}}
.rs-praise{font-size:18px!important;font-weight:900;color:#fff3c0;letter-spacing:2px;margin:0 0 8px!important}
.rw-chips{display:flex;justify-content:center;flex-wrap:wrap;gap:10px;margin:8px 0}
.rw-chip{display:inline-flex;align-items:center;gap:6px;padding:7px 16px;border-radius:22px;background:linear-gradient(#3a4a8a,#22306a);border:2px solid #ffd84a;font-size:20px;font-weight:900;color:#ffe27a;animation:btchip .4s cubic-bezier(.2,1.6,.4,1) both}
@keyframes btchip{from{transform:translateY(14px) scale(.6);opacity:0}to{transform:none;opacity:1}}
@media (max-height:520px){.rs-stars i{font-size:30px}.rw-chip{font-size:16px;padding:4px 12px}.rs-praise{font-size:15px!important;margin:0 0 4px!important}#bt-result>div{padding:12px 22px}#bt-result h2{font-size:24px;margin:0 0 4px}#bt-result p{font-size:14px;margin:3px 0}}
/* ── 答題面板美化：漸層底＋金邊、題號進度點、科目徽章、選項號碼圓圈與按壓手感 ── */
#battle .panel{background:linear-gradient(180deg,#1d3060f0,#0f1a3cf5);border-top:2px solid #e8c45a;box-shadow:0 -8px 26px #0009,inset 0 1px 0 #ffffff26;border-radius:18px 18px 0 0}
.bt-meta{align-items:center}
.bt-mi{display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap}
.bt-prog{display:inline-flex;gap:4px;align-items:center}
.bt-prog i{width:9px;height:9px;border-radius:50%;background:#ffffff30;transition:.3s}
.bt-prog i.ok{background:#5ae89a;box-shadow:0 0 6px #5ae89a}.bt-prog i.no{background:#ff6a7a;box-shadow:0 0 6px #ff6a7a}
.bt-prog i.cur{background:#ffe27a;box-shadow:0 0 8px #ffe27a;transform:scale(1.35)}
.bt-subj{padding:1px 10px;border-radius:10px;font-weight:bold;color:#fff;font-size:13px;background:#5a6a9a}
.bt-subj.s-math{background:#3a7bd5}.bt-subj.s-chinese{background:#d0504a}.bt-subj.s-english{background:#2ea86a}.bt-subj.s-poetry{background:#8a5ad0}
.bt-unit{color:#bcd;font-size:13px}
#battle .bt-q{border-left:4px solid #e8c45a;padding-left:12px}
#battle .bt-opts button{display:flex;align-items:center;gap:10px;background:linear-gradient(180deg,#26366e,#172352);border:2px solid #c9a22799;box-shadow:0 3px 0 #0a1230,inset 0 1px 0 #ffffff22;transition:transform .12s,box-shadow .12s,border-color .12s,background .2s}
#battle .bt-opts button:not(:disabled):hover{transform:translateY(-2px);border-color:#ffe27a;box-shadow:0 5px 0 #0a1230,0 0 14px #ffe27a55,inset 0 1px 0 #ffffff33}
#battle .bt-opts button:not(:disabled):active{transform:translateY(2px);box-shadow:0 1px 0 #0a1230}
#battle .bt-opts button .on{flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(#ffe9a0,#d9a520);color:#2a1a00;font:900 15px/1 sans-serif;font-style:normal;box-shadow:0 2px 0 #7a5a10}
#battle .bt-opts button.sel{background:linear-gradient(180deg,#2f60b8,#1d3d85);border-color:#7ce8ff;animation:btsel 1.2s ease-in-out infinite}
#battle .bt-opts button.sel .on{background:linear-gradient(#e0fbff,#7ce8ff);box-shadow:0 2px 0 #2a6a8a}
@keyframes btsel{50%{box-shadow:0 3px 0 #0a1230,0 0 18px #7ce8ffaa}}
#battle .bt-opts button.ok{background:linear-gradient(180deg,#30a865,#1a6a3e);border-color:#7cffb0;box-shadow:0 0 16px #5ae89a88;opacity:1}
#battle .bt-opts button.ok::after{content:"✔";margin-left:auto;font-size:20px;color:#fff}
#battle .bt-opts button.ok .on{background:#fff;color:#1a6a3e;box-shadow:none}
#battle .bt-opts button.no{background:linear-gradient(180deg,#8a2a3a,#5b1a24);border-color:#ff7a8a;animation:btno .4s;opacity:1}
#battle .bt-opts button.no::after{content:"✘";margin-left:auto;font-size:20px;color:#ffd0d6}
#battle .bt-opts button.no .on{background:#ffd0d6;color:#8a2a3a;box-shadow:none}
@keyframes btno{20%{transform:translateX(-7px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(2px)}}
#battle .bt-opts button:disabled:not(.ok):not(.no){opacity:.45}
/* 輸掉／逃跑的結算卡換顏色 */
#bt-result>div.lose{border-color:#8aa0d8;background:linear-gradient(#2a3256,#161c38)}#bt-result>div.lose h2{color:#c8d8ff}
#bt-result>div.run,#bt-result>div.flee{border-color:#7cc8b0;background:linear-gradient(#1e3a44,#122430)}#bt-result>div.run h2,#bt-result>div.flee h2{color:#b0ffe0}
@media (max-height:520px){.bt-prog i{width:7px;height:7px}.bt-subj,.bt-unit{font-size:11px}#battle .bt-opts button{gap:6px}#battle .bt-opts button .on{width:20px;height:20px;font-size:12px}#battle .bt-opts button.ok::after,#battle .bt-opts button.no::after{font-size:15px}#battle .bt-q{padding-left:8px;border-left-width:3px}}
/* 首領：下一招預告、勇者危機框 */
.bt-next{margin:5px auto 0;width:max-content;max-width:100%;font-size:13.5px;color:#ffe0c0;background:linear-gradient(90deg,#0000,#5a1a0acc 15%,#5a1a0acc 85%,#0000);padding:3px 26px;border-radius:6px}
.bt-boss .bt-next b{color:#ffd27a;font-size:inherit;letter-spacing:0;margin:0}.bt-next em{font-style:normal;color:#ff8a6a;font-weight:bold}
.bt-next.chg{animation:chgb3 .8s ease-in-out infinite}@keyframes chgb3{50%{background:linear-gradient(90deg,#0000,#a02a10ee 15%,#a02a10ee 85%,#0000)}}
.bt-boss .bt-st{justify-content:center}.bt-boss .bt-weak{display:inline-block}
#battle::after{content:"";position:absolute;inset:0;z-index:30;pointer-events:none;opacity:0;transition:opacity .5s;box-shadow:inset 0 0 120px 30px #d0101099}
#battle.danger::after{opacity:1;animation:btheart 1.1s ease-in-out infinite}
@keyframes btheart{0%,40%,100%{opacity:.55}15%{opacity:1}55%{opacity:.9}}
@media (max-height:520px){.bt-boss .bt-weak{display:none}.bt-next{font-size:11px;padding:1px 16px;margin-top:2px}#battle::after{box-shadow:inset 0 0 70px 16px #d0101099}}
/* ── 遭遇轉場：畫面暗下→金色劍光斜劈→「遭遇！」→ 畫面沿劍痕裂開露出戰場 ── */
.bt-enc{position:fixed;inset:0;z-index:900;pointer-events:none;overflow:hidden;font-family:'Microsoft JhengHei',sans-serif}
.bt-enc .hf{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,#1a2350 0%,#05071a 75%);animation:encIn .16s ease-out both;transition:transform .5s cubic-bezier(.6,0,.4,1),opacity .5s}
.bt-enc .hf.a{clip-path:polygon(0 0,100% 0,100% 38%,0 62%)}.bt-enc .hf.b{clip-path:polygon(0 62%,100% 38%,100% 100%,0 100%)}
.bt-enc.open .hf.a{transform:translate(-6%,-70%) rotate(-4deg);opacity:.6}.bt-enc.open .hf.b{transform:translate(6%,70%) rotate(-4deg);opacity:.6}
@keyframes encIn{from{opacity:0}to{opacity:1}}
.bt-enc .bl{position:absolute;left:50%;top:50%;width:140%;height:6px;transform:translate(-50%,-50%) rotate(var(--ang)) scaleX(0);background:linear-gradient(90deg,#fff0 0%,#fff 40%,#ffe27a 70%,#fff0 100%);box-shadow:0 0 18px #ffd34a,0 0 40px #ffb43a;animation:encBl .3s .16s cubic-bezier(.3,0,.2,1) forwards}
@keyframes encBl{to{transform:translate(-50%,-50%) rotate(var(--ang)) scaleX(1)}}
.bt-enc.open .bl{opacity:0;transition:opacity .25s}
.bt-enc .tx{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;color:#fff;opacity:0;animation:encTx .45s .3s cubic-bezier(.2,1.6,.4,1) forwards}
.bt-enc .tx b{display:block;font-size:min(13vmin,92px);font-weight:900;letter-spacing:.12em;background:linear-gradient(#fffbe8,#ffe27a 45%,#d9961a);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 4px 0 #5a3400) drop-shadow(0 0 18px #ffb43a)}
.bt-enc .tx span{display:inline-block;margin-top:4px;font-size:min(4.6vmin,26px);font-weight:bold;letter-spacing:.2em;padding:3px 22px;background:linear-gradient(90deg,#0000,#000a 20%,#000a 80%,#0000);text-shadow:0 0 10px #7cb8ff}
@keyframes encTx{0%{opacity:0;transform:translateY(-50%) scale(2.2)}100%{opacity:1;transform:translateY(-50%) scale(1)}}
.bt-enc.open .tx{opacity:0!important;transform:translateY(-50%) scale(1.4)!important;transition:all .3s;animation:none}
/* ── 連擊計數器：勇者血條下方的大數字（2 連起出現；5 連轉橘火、8 連金光）── */
.bt-cmb{position:absolute;left:22px;top:150px;z-index:31;pointer-events:none;font-family:'Microsoft JhengHei',sans-serif;text-align:center;opacity:0;transform:scale(.6);transition:opacity .25s,transform .25s}
.bt-cmb.on{opacity:1;transform:none}
.bt-cmb b{display:block;font:italic 900 54px/1 'Arial Black','Microsoft JhengHei',sans-serif;color:#eaf6ff;-webkit-text-stroke:2px #1a3a6a;text-shadow:0 0 14px #7cc8ff}
.bt-cmb span{display:block;font-size:17px;font-weight:900;color:#fff;letter-spacing:4px;text-shadow:0 2px 4px #000}
.bt-cmb small{display:block;font-size:12.5px;color:#ffe27a;font-weight:bold;text-shadow:0 1px 3px #000}
.bt-cmb.t2 b{color:#ffd07a;-webkit-text-stroke-color:#7a2a00;text-shadow:0 0 16px #ff7a2a,0 0 30px #ff5a00}
.bt-cmb.t3 b{background:linear-gradient(#fff,#ffe27a 40%,#ff9a3a 70%,#ff4aa0);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-stroke:0;filter:drop-shadow(0 2px 0 #6a2a00) drop-shadow(0 0 14px #ffd34a)}
.bt-cmb.bump b{animation:cmbB .4s cubic-bezier(.2,1.8,.4,1)}
@keyframes cmbB{0%{transform:scale(1.8)}100%{transform:scale(1)}}
.bt-cmb.brk{opacity:0;transform:translateY(30px) rotate(-12deg) scale(.8);transition:all .6s ease-in}
.bt-cmb .brkt{position:absolute;left:0;right:0;top:20px;font-size:16px;font-weight:900;color:#ff8a8a;white-space:nowrap;text-shadow:0 2px 4px #000}
@media (max-height:520px){.bt-cmb{left:12px;top:92px}.bt-cmb b{font-size:34px}.bt-cmb span{font-size:12px;letter-spacing:2px}.bt-cmb small{font-size:10px}}
/* ── 擊破印章：白閃＋「擊破！」斜蓋章 ── */
.bt-ko{position:fixed;inset:0;z-index:60;pointer-events:none;display:flex;align-items:center;justify-content:center;font-family:'Microsoft JhengHei',sans-serif}
.bt-ko::before{content:'';position:absolute;inset:0;background:#fff;animation:koF .45s ease-out forwards}
@keyframes koF{0%{opacity:.85}100%{opacity:0}}
.bt-ko b{position:relative;font-size:min(16vmin,120px);font-weight:900;letter-spacing:.08em;transform:rotate(-8deg);background:linear-gradient(#fff 10%,#ffe27a 45%,#ff9a2a 80%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 5px 0 #5a2a00) drop-shadow(0 0 22px #ffb43a);animation:koS 1.5s cubic-bezier(.2,1.6,.4,1) forwards}
.bt-ko b::after{content:'';position:absolute;left:-8%;right:-8%;top:50%;height:4px;background:linear-gradient(90deg,#fff0,#fff,#fff0);box-shadow:0 0 14px #ffd34a;transform:scaleX(0);animation:koL .35s .12s ease-out forwards}
@keyframes koS{0%{opacity:0;transform:rotate(-8deg) scale(3)}14%{opacity:1;transform:rotate(-8deg) scale(.92)}22%{transform:rotate(-8deg) scale(1)}80%{opacity:1;transform:rotate(-8deg) scale(1.04)}100%{opacity:0;transform:rotate(-8deg) scale(1.15)}}
@keyframes koL{to{transform:scaleX(1);opacity:0}}
/* ── 結算卡經驗條：從目前經驗填到新經驗；滿了就 LEVEL UP ── */
.rs-exp{display:flex;align-items:center;gap:10px;margin:10px auto 4px;max-width:340px;opacity:0;animation:rsIn .4s 1.3s forwards}
@keyframes rsIn{to{opacity:1}}
.rs-exp .lv{font:900 15px 'Microsoft JhengHei',sans-serif;color:#ffe27a;white-space:nowrap}.rs-exp .lv b{font-size:22px;display:inline-block}
.rs-exp .bar{flex:1;height:14px;border-radius:8px;background:#0b1230;border:2px solid #3a4a8a;overflow:hidden;position:relative}
.rs-exp .bar i{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:6px;background:linear-gradient(90deg,#5ad0ff,#9ae8ff 60%,#fff);box-shadow:0 0 10px #7cd8ff}
.rs-exp .bar i.go{transition:width .9s cubic-bezier(.3,0,.2,1)}
.rs-exp .nx{font-size:13px;color:#b8c8ff;white-space:nowrap;min-width:72px;text-align:right}
.rs-exp.full .bar{border-color:#ffd84a;box-shadow:0 0 14px #ffd84a}.rs-exp.full .bar i{background:linear-gradient(90deg,#ffb43a,#ffe27a,#fff)}
.rs-exp .lv b.pop{animation:lvPop .6s cubic-bezier(.2,1.8,.4,1)}@keyframes lvPop{0%{transform:scale(2.4);color:#fff}100%{transform:scale(1)}}
.rs-lvup{margin:6px auto 0;display:none;font-weight:900;color:#fff}
.rs-lvup.on{display:block;animation:lvUp .7s cubic-bezier(.2,1.6,.4,1)}
.rs-lvup b{display:block;font:italic 900 30px/1.1 'Arial Black','Microsoft JhengHei',sans-serif;letter-spacing:3px;background:linear-gradient(#fff,#ffe27a 50%,#ff9a2a);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 0 #6a3a00) drop-shadow(0 0 12px #ffd34a)}
.rs-lvup span{display:inline-block;margin:4px 4px 0;font-size:14px;padding:2px 10px;border-radius:10px;background:#ffffff1a;border:1px solid #ffe27a88;color:#fff3c0}
@keyframes lvUp{0%{opacity:0;transform:scale(.4)}100%{opacity:1;transform:none}}
#bt-result>div.lvup{animation:lvGlow 1s ease-out}@keyframes lvGlow{0%{box-shadow:0 0 0 #ffd84a}30%{box-shadow:0 0 70px #ffd84a,0 0 0 6px #ffe27a inset}100%{box-shadow:0 0 36px #ffd84a66}}
@media (max-height:520px){.rs-exp{margin:4px auto 2px}.rs-exp .lv b{font-size:17px}.rs-lvup b{font-size:20px}.rs-lvup span{font-size:11.5px;padding:1px 8px}}
/* 選了答案後，確定鈕亮起來提醒「檢查好再按確定」 */
#battle .bt-go.ready:not(:disabled){animation:goRdy 1.2s ease-in-out infinite;box-shadow:0 0 0 3px #ffe27a,0 0 18px #ffd34a}
@keyframes goRdy{50%{box-shadow:0 0 0 3px #fff3c0,0 0 30px #ffd34a;transform:scale(1.06)}}
#battle .bt-opts button.sel{outline:3px solid #ffe27a;outline-offset:1px}
/* ── 加成條（畫面上方中央，一顆一顆彈出，最後算出總倍率） ── */
.bt-bonus{position:fixed;left:50%;top:28%;transform:translateX(-50%);z-index:36;display:flex;gap:8px;align-items:center;pointer-events:none;font-family:'Microsoft JhengHei',sans-serif;white-space:nowrap;transition:opacity .4s,transform .4s}
.bt-bonus.out{opacity:0;transform:translate(-50%,-14px)}
.bt-bonus span,.bt-bonus em{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:20px;font-size:17px;font-weight:900;color:#fff;font-style:normal;border:2px solid;box-shadow:0 3px 10px #0008;opacity:0;animation:bnIn .35s cubic-bezier(.2,1.7,.4,1) forwards}
.bt-bonus span b{font:italic 900 19px 'Arial Black',sans-serif}
.bt-bonus .c{background:linear-gradient(#7a5a10,#4a3406);border-color:#ffe27a}.bt-bonus .c b{color:#ffe27a}
.bt-bonus .w{background:linear-gradient(#7a3010,#4a1a06);border-color:#ff9a4a}.bt-bonus .w b{color:#ffb27a}
.bt-bonus .s{background:linear-gradient(#10507a,#06304a);border-color:#7ce8ff}.bt-bonus .s b{color:#9ae8ff}
.bt-bonus .b{background:linear-gradient(#6a5a10,#3a3006);border-color:#ffd04a}.bt-bonus .b b{color:#ffd04a}
.bt-bonus em{background:linear-gradient(#fff3c0,#ffd34a);color:#4a2a00;border-color:#fff;font:italic 900 22px 'Arial Black','Microsoft JhengHei',sans-serif;box-shadow:0 0 20px #ffd34a}
@keyframes bnIn{0%{opacity:0;transform:translateY(16px) scale(.5)}100%{opacity:1;transform:none}}
@media (max-height:520px){.bt-bonus{top:31%;gap:5px}.bt-bonus span{font-size:12.5px;padding:3px 8px}.bt-bonus span b{font-size:14px}.bt-bonus em{font-size:15px;padding:3px 9px}}
.bt-hurt{position:fixed;inset:0;z-index:34;pointer-events:none;box-shadow:inset 0 0 120px 30px rgba(255,30,30,var(--a));animation:hurtF .55s ease-out forwards}
@keyframes hurtF{0%{opacity:1}100%{opacity:0}}
/* 神速倒數條 */
.bt-spd{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:#9ae8ff;font-weight:bold;transition:opacity .4s}
.bt-spd i{display:block;width:90px;height:7px;border-radius:4px;background:#0b1230;border:1px solid #3a6a8a;overflow:hidden}
.bt-spd u{display:block;height:100%;background:linear-gradient(90deg,#3ab8ff,#9ae8ff);transform-origin:left;animation:spdD linear forwards}
@keyframes spdD{from{transform:scaleX(1)}to{transform:scaleX(0)}}
.bt-spd.over{opacity:.35}.bt-spd.over b{text-decoration:line-through}
@media (max-height:520px){.bt-spd{font-size:11px}.bt-spd i{width:60px;height:5px}}
/* 勝利結算卡：橫向畫面時靠右，左邊不壓暗 → 看得到勇者的勝利特寫 */
@media (min-aspect-ratio:4/3){#bt-result.side{justify-content:flex-end;padding-right:4vw;background:linear-gradient(90deg,#0000 0,#0002 30%,#000a 58%)}
#bt-result.side>div.win::before{opacity:.6}}
` + WS_CSS;
document.head.appendChild(css);

const BTL = document.getElementById('battle'), PANEL = BTL.querySelector('.panel');
const bars = document.createElement('div'); bars.className = 'bt-bars'; BTL.appendChild(bars);
// 勇者狀態展開／收起（記住選擇）
const STAT_KEY = 'stardust3d-btstat';
const statOpen = () => localStorage.getItem(STAT_KEY) === '1';
bars.addEventListener('click', e => { if (!e.target.closest('[data-stat]')) return; localStorage.setItem(STAT_KEY, statOpen() ? '0' : '1'); bars.__redraw?.(); });

const vbox = document.createElement('div'); vbox.id = 'bt-video'; vbox.innerHTML = '<video playsinline webkit-playsinline preload="auto"></video><b></b><small>點畫面可以跳過</small>'; document.body.appendChild(vbox);
const rbox = document.createElement('div'); rbox.id = 'bt-result'; document.body.appendChild(rbox);

// 鍵盤：1~5 選答案、Enter 確定／繼續（電腦玩比較快）
addEventListener('keydown', e => {
  if (getComputedStyle(BTL).display === 'none' || e.repeat) return;
  if (rbox.style.display === 'flex') { if (e.key === 'Enter') rbox.querySelector('button')?.click(); return; }
  const n = '123456'.indexOf(e.key); if (n >= 0) { const b = PANEL.querySelectorAll('[data-o]')[n]; if (b && !b.disabled) { b.click(); e.preventDefault(); } return; }
  if (e.key === 'Enter') { const b = PANEL.querySelector('.bt-exp .bt-go') || PANEL.querySelector('[data-go]:not(:disabled)'); if (b) { b.click(); e.preventDefault(); } }
});

const HCV = () => document.getElementById('bhero'), MCV = () => document.getElementById('bmon');
const wait = ms => new Promise(r => setTimeout(r, ms));
const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

// 血條動畫：從上一次的長度滑到新長度；扣血時留一段淡金色「殘血」慢慢縮掉，一眼看出這一下扣多少
const BARPREV = {};
function animBars(root, heroFrac, reset) {
  if (reset) for (const k in BARPREV) delete BARPREV[k];
  [['h', '.bt-hero .bt-hp i', 1], ['m', '.bt-mon .bt-hp i', 1], ['b', '.bt-boss .bar i', 1], ['e', '.bt-hero .bt-en i', 0]].forEach(([k, sel, ghost]) => {
    const el = root.querySelector(sel); if (!el) return; const to = parseFloat(el.style.width) || 0, from = BARPREV[k] ?? to; BARPREV[k] = to;
    if (Math.abs(from - to) < 0.05) return;
    el.style.transition = 'none'; el.style.width = from + '%'; let g = null;
    if (ghost && to < from) { g = document.createElement('s'); g.className = 'bt-ghost'; g.style.left = Math.max(0, to) + '%'; g.style.width = (from - Math.max(0, to)) + '%'; el.after(g); }
    requestAnimationFrame(() => requestAnimationFrame(() => { el.style.transition = ''; el.style.width = to + '%'; if (g) g.style.width = '0%'; }));
  });
  root.querySelector('.bt-hero')?.classList.toggle('low', heroFrac > 0 && heroFrac <= 0.3);
}
// 勝利結算：星等（全對 3 顆、七成以上 2 顆、其他 1 顆）＋獎勵徽章（數字從 0 跳上去）
// 結算卡經驗條（經驗曲線與地圖 index.html 的 expNeed 相同：12 + lv*8）
const EXP_NEED = lv => 12 + lv * 8;
function expBarHtml(lv, exp) { return `<div class="rs-exp"><span class="lv">Lv<b>${lv}</b></span><div class="bar"><i style="width:${Math.min(100, exp / EXP_NEED(lv) * 100)}%"></i></div><span class="nx">再 ${EXP_NEED(lv) - exp} 升級</span></div><div class="rs-lvup"></div>`; }
function expBarRun(root, lv, exp, gain) {
  const box = root.querySelector('.rs-exp'); if (!box) return; const bar = box.querySelector('i'), nx = box.querySelector('.nx'), lb = box.querySelector('.lv b'), up = root.querySelector('.rs-lvup'), card = root.firstElementChild;
  let L = lv, E = exp, G = gain; const lv0 = lv;
  const step = () => { if (!document.body.contains(box)) return;
    const need = EXP_NEED(L);
    if (E + G >= need) { G -= need - E; bar.classList.add('go'); bar.style.width = '100%'; box.classList.add('full'); nx.textContent = '升級！';
      setTimeout(() => { L++; E = 0; lb.textContent = L; lb.classList.remove('pop'); void lb.offsetWidth; lb.classList.add('pop');
        up.innerHTML = `<b>LEVEL UP!</b><span>Lv${lv0} → Lv${L}</span><span>❤️ 生命上限 +${12 * (L - lv0)}</span><span>⚔ 攻擊 +${3 * (L - lv0)}</span>`; up.classList.remove('on'); void up.offsetWidth; up.classList.add('on');
        card.classList.remove('lvup'); void card.offsetWidth; card.classList.add('lvup'); try { SFX.win(); } catch {}
        bar.classList.remove('go'); bar.style.width = '0%'; box.classList.remove('full'); setTimeout(step, 250); }, 950); }
    else { E += G; G = 0; bar.classList.add('go'); bar.style.width = (E / need * 100) + '%'; nx.textContent = `再 ${need - E} 升級`; } };
  setTimeout(step, 1500);
}
function winExtra(reward, right, wrong) {
  const acc = right / Math.max(1, right + wrong), n = wrong === 0 ? 3 : acc >= 0.7 ? 2 : 1;
  const stars = [0, 1, 2].map(i => `<i class="${i < n ? 'on' : ''}" style="animation-delay:${0.35 + i * 0.25}s">⭐</i>`).join('');
  const chips = (reward || '').split(/　+/).filter(Boolean).map((c, i) => `<span class="rw-chip" style="animation-delay:${1.1 + i * 0.15}s">${c.replace(/\+(\d+)/, '<b data-n="$1">+0</b>')}</span>`).join('');
  return `<div class="rs-stars">${stars}</div><p class="rs-praise">${['', '過關！再接再厲', '很棒！差一點就全對', '全部答對！完美！'][n]}</p>${chips ? `<div class="rw-chips">${chips}</div>` : ''}`;
}
function countUp(root) { root.querySelectorAll('.rw-chip b[data-n]').forEach((b, i) => { const to = +b.dataset.n, t0 = performance.now() + 1100 + i * 150;
  const f = now => { const k = Math.min(1, Math.max(0, (now - t0) / 700)); b.textContent = '+' + Math.round(to * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }); }
// 加成條：把這一擊的加成排成算式（⭐挑戰 ×2 ⚡神速 ×1.2 = ×2.4），不再一堆字疊在一起
function bonusRibbon(tags, m) {
  document.querySelector('.bt-bonus')?.remove();
  const el = document.createElement('div'); el.className = 'bt-bonus';
  el.innerHTML = tags.map((t, i) => `<span class="${t[2]}" style="animation-delay:${i * 0.14}s">${t[0]}<b>${t[1]}</b></span>`).join('') + (tags.length > 1 ? `<em style="animation-delay:${tags.length * 0.14 + 0.05}s">＝ ×${Math.round(m * 100) / 100}</em>` : '');
  document.body.appendChild(el); setTimeout(() => el.classList.add('out'), 1700); setTimeout(() => el.remove(), 2200);
}
// 勇者受傷：畫面四周紅色閃一下（傷得越重越紅）
function hurtFlash(frac) { const el = document.createElement('div'); el.className = 'bt-hurt'; el.style.setProperty('--a', Math.min(0.8, 0.25 + frac * 2.2)); document.body.appendChild(el); setTimeout(() => el.remove(), 600); }
function pop(who, text, color) {   // who：'hero' | 'mon'（位置跟著 3D 角色）
  const r = STAGE.screen(who), p = document.createElement('div'); p.className = 'bt-pop' + (/爆擊/.test(text) ? ' crit' : '') + (who === 'hero' ? ' onhero' : ''); p.textContent = text; p.style.color = color; p.style.setProperty('--dx', (Math.random() * 50 - 25) + 'px');
  p.style.left = (r.x - 40 + Math.random() * 30) + 'px'; p.style.top = (r.y - 30) + 'px';
  document.body.appendChild(p); setTimeout(() => p.remove(), 1300);
}
// 全螢幕技能影片：播完／點畫面／逾時 6.5 秒都會繼續，絕不卡住
function playVideo(file, title, full = false, maxMs = 6500) {
  return new Promise(res => {
    const v = vbox.querySelector('video'), moon = file.startsWith(EM.NAME); let done = false, blob = null; if (moon) maxMs = 10000;
    const fin = () => { if (done) return; done = true; vbox.style.display = 'none'; try { v.onended = v.onerror = null; v.pause(); v.removeAttribute('src'); v.load(); if (blob?.startsWith('blob:')) URL.revokeObjectURL(blob); } catch (e) { } res(); };   // v330：播完就釋放影片記憶體
    vbox.querySelector('b').textContent = title; vbox.classList.toggle('full', full); vbox.classList.toggle('moon', moon); vbox.style.display = 'flex'; vbox.onclick = fin;
    v.onended = fin; v.onerror = fin; v.muted = localStorage.getItem('starfall3d-muted') === '1'; 
    if (moon) {   // v422：存過的影片用本機的檔（斷線也能播）；3 秒還播不出來就直接放 3D 招式，不會卡住
      EM.vidSrc(file).then(u => { blob = u; if (done) { if (u.startsWith('blob:')) URL.revokeObjectURL(u); return; } v.src = u; v.play().catch(() => { if (done) return; v.muted = true; v.play().catch(fin); }); }); setTimeout(() => { if (!done && !(v.currentTime > 0)) fin(); }, 3000); setTimeout(fin, maxMs); return; }
    v.src = VID + encodeURIComponent(file) + '.mp4';
    v.play().catch(() => { if (done) return; v.muted = true; v.play().catch(fin); });
    setTimeout(fin, maxMs);
  });
}
// 簡單音效（不用外部檔）
let AC; function beep(f, d = 0.12, type = 'triangle', vol = 0.15) {
  try { AC ||= new AudioContext(); const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(vol, AC.currentTime); g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + d); o.connect(g).connect(AC.destination); o.start(); o.stop(AC.currentTime + d); } catch (e) { }
}
const SFX = { ok: () => { beep(660); setTimeout(() => beep(990), 90); }, no: () => beep(180, 0.3, 'sawtooth', 0.12), hit: () => beep(120, 0.18, 'square', 0.12), win: () => [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => beep(f, 0.2), i * 120)) };

// ── 勇者 HP：跨戰鬥保留；野外每秒回 1% ──
const HERO = () => window.__HERO || { lv: 1 };
// 等級決定基礎值；選的勇者決定特色倍率（生命、攻擊…10 項，見 資料\勇者能力.js）
const M = () => battleMods();
const baseHp = () => 100 + (HERO().lv - 1) * 12, baseAtk = () => 18 + HERO().lv * 3;
const maxHp = () => Math.round(baseHp() * M().hp * relicHp());   // 麥穗護符 +10%
const heroAtk = () => baseAtk() * M().atk * relicAtk();   // 裂晶護符 +5%
const HERO_NAME = () => ({ sword: '星落勇者・晨', mage: '星辰法師・瑠星', knight: '鋼盾騎士・雷恩', assassin: '月影刺客・夜', archer: '疾風弓手・颯', berserker: '狂焰鬥士・焰牙' })[curHero().id];
let inBattle = false;
setInterval(() => { const H = HERO(); if (H.hp == null) H.hp = maxHp() * hpFrac(); if (H.hp > maxHp()) H.hp = maxHp();
  if (!inBattle && H.hp < maxHp()) H.hp = Math.min(maxHp(), H.hp + maxHp() * 0.01 * M().regen); setHpFrac(H.hp / maxHp()); }, 1000);   // 血量存起來：回星落鎮、換地圖都還在   // 野外回血：回復能力

let PASSAGES = null;
async function passage(id) { try { PASSAGES ||= await window.QE.passages(); return PASSAGES[id] || ''; } catch { return ''; } }   // v439：文章讀不到也不會卡住

// 出題：難度跟著魔物等級；主題科目占一半、挑戰題、補題都照家長設定的科目比例
async function drawQuestions(type, n, lv = 1, boss = false, lv0 = lv) {
  const diff = QE.diffFor(lv, lv0, boss);   // 難度由家長設定決定（出題設定頁：跟魔物等級／看地圖／固定）
  return QE.battle({ n, theme: THEME[type], diff, boss, lv, gen: GEN, dl: (boss ? diffOf(type) : wildOf('星焰獅王')).id });   // 科目照家長比例（共用：資料/出題引擎.js）
}

const KIND_TXT = { pounce: '🦁 烈焰飛撲', roar: '📢 咆哮衝擊波', meteor: '☄️ 星焰流星雨' };   // 首領下一招預告
const FN_EC = installFinal(EM.NAME, { TXT: KIND_TXT, VID: LION_KIND_VID, NAME: null, AIL: BOSS_AIL });   // v422 月蝕獅王
const FN_DAY = installFinal('星焰獅王', { TXT: KIND_TXT, VID: LION_KIND_VID, NAME: null, AIL: BOSS_AIL });   // 有做最終形態的首領才有
// 遭遇轉場（一般魔物；首領有自己的登場）：蓋住載入時間，至少播 0.9 秒才裂開
function koStamp(txt) { const el = document.createElement('div'); el.className = 'bt-ko'; el.innerHTML = `<b>${txt}</b>`; document.body.appendChild(el); setTimeout(() => el.remove(), 1600); }
function encounter(type, lv) {
  const el = document.createElement('div'); el.className = 'bt-enc';
  el.innerHTML = `<div class="hf a"></div><div class="hf b"></div><div class="bl"></div><div class="tx"><b>遭遇！</b><span>Lv${lv} ${type}</span></div>`;
  el.style.setProperty('--ang', -Math.atan(0.24 * innerHeight / innerWidth) + 'rad');   // 劍光角度＝裂縫角度（裂縫：左 62% → 右 38%）
  document.body.appendChild(el); const t0 = performance.now();
  return { async done() { const left = 900 - (performance.now() - t0); if (left > 0) await new Promise(r => setTimeout(r, left));
    el.classList.add('open'); setTimeout(() => el.remove(), 550); } };
}
async function run({ type, lv, lv0, boss = false, first = false, why = '', reward = '' }) {   // reward：勝利畫面上先預告這場拿到什麼
  import('../資料/冒險手冊.js').then(m => m.dexSeen(type)).catch(() => {});   // 圖鑑：見過
  const EC = boss && type === EM.NAME, FN = EC ? FN_EC : FN_DAY;
  inBattle = true; const NEM = boss ? nemMul(type) : 1;   // v395：剋星勇者打這隻首領 ×1.25
  const H = HERO(); if (H.hp == null) H.hp = maxHp() * hpFrac(); const hpWas = H.hp, enWas = localStorage.getItem('stardust3d-energy'); H.hp = Math.max(H.hp, maxHp() * 0.3);   // 至少帶 30% 血開打
  const DF = boss ? diffOf(type) : wildOf('星焰獅王'), HI = DF?.id > 1;   // v400：英雄、傳說
  const N = DF.n || QE.bossN();   /* v393：首領題數由家長設定（14／20／26） */
  const encP = boss ? null : encounter(type, lv);
  const [qs] = await Promise.all([bankTry(() => drawQuestions(type, N, lv, boss, lv0 ?? lv)), STAGE.open(type, { boss })]);
  const off = () => { H.hp = hpWas; setHpFrac(hpWas / maxHp()); if (enWas != null) localStorage.setItem('stardust3d-energy', enWas); window.__BT = null; STAGE.close(); BTL.classList.remove('bossfight', 'danger'); inBattle = false; return 'off'; };   // v431：題庫沒下載到就退開，血量和能量還原，不算輸贏
  if (!qs) { await encP?.done(); return off(); }
  if (encP) { await encP.done(); STAGE.introCam?.(); }
  BTL.classList.toggle('bossfight', boss);
  const lvGap = Math.max(-3, Math.min(6, lv - H.lv));
  const MD = applyBooks({ ...M() });   // 開打時讀一次勇者能力（加上墨老的秘笈）
  const GR = wornGear(), CAPE = globalThis.__NIGHT && !boss ? GR.cape : null; if (CAPE) MD.dodge = (MD.dodge || 0) + CAPE_DODGE;   // v420 月光披風：黑夜森林的一般戰鬥才有
  const ARM = wornBody(), DEF = ARM ? ARM.def : 0;   // 開打時讀一次穿著的防具
  const BAL = balance({ boss, lv0: lv0 ?? lv, lvGap, heroLv: H.lv, baseAtk: baseAtk(), baseHp: baseHp(), maxHp: maxHp(), MD, DEF, mode: QE.settings().monPow, n: N, df: DF }), monMax = BAL.monMax;
  if (!first && Math.random() < MD.first) { first = true; setTimeout(() => pop('hero', '💨 速度先攻！', '#ffe27a'), 600); }
  const B = { hp: monMax, max: monMax, combo: 0, wrongStreak: 0, ultUsed: false, burn: 0, i: 0, right: 0, wrong: 0, phase: 1, atkN: 0, st: { h: {}, m: {} } }; window.__BT = B;   /* 獵人三課（森林任務.js）讀這場的答題和必殺紀錄 */
  // 必殺能量跨場累積（2026-12-23 yi：這場打到一半，下一場接著存，不再每場歸零）：存在 stardust3d-energy，草原、森林共用
  { let en = 0; try { en = Math.max(0, Math.min(100, +localStorage.getItem('stardust3d-energy') || 0)); } catch {}
    Object.defineProperty(B, 'energy', { enumerable: true, get: () => en, set: v => { en = Math.max(0, Math.min(100, +v || 0)); try { localStorage.setItem('stardust3d-energy', String(Math.round(en * 10) / 10)); } catch {} } }); }
  // 🧪 戰鬥中喝藥水：每題最多喝一瓶，不用回答、魔物也不會趁機攻擊
  const { potBtns, onPot } = battlePots({ boss, noItems: !!DF?.noItems, healMax: BAL.healMax, hard: HI, B, HERO, maxHp, PANEL, pop, SFX, drawBars: () => drawBars(), aura: (...a) => STAGE.aura?.(...a) });   // v383：自己做的藥水也能用
  PANEL.addEventListener('click', onPot); potOff = () => PANEL.removeEventListener('click', onPot);
  const MX = mech({ name: type, DF, B, qs, QE, N, PANEL, STAGE, wait, pop: (...a) => pop(...a), drawBars: () => drawBars(), addSt: (...a) => addSt(...a), eclipse, alive: () => H.hp > 0 && B.hp > 0 });   // v401：英雄、傳說的動腦機制（普通＝null）
  const GS = guess({ name: type, DF, PANEL, wait });   // v403：變身時的大招，看招應對（普通、沒有這個機制的首領＝null）
  const PHASE_NAME = ['', '第一階段', '第二階段・怒吼', '最終階段・星焰覺醒'];
  if (boss && FN) PHASE_NAME[3] = '最終形態';
  if (EC) PHASE_NAME[2] = '第二階段・月影';
  window.__BB = B;   // 除錯用
  var SL = boss ? soulBattle({ name: type, B, PANEL, STAGE, HERO, maxHp, hit: (k, col) => dealer(k, 1, col)(), pop: (...a) => pop(...a), drawBars: () => drawBars() }) : null;   // 👻 v452（var：血條先畫、這裡後面才設定）
  var PT = petBattle({ B, PANEL, STAGE, HERO, maxHp, hit: (k, col) => dealer(k, 1, col)(), pop: (...a) => pop(...a), drawBars: () => drawBars(), addSt: (...a) => addSt(...a) });   // 🐾 v456（沒帶寵物＝null）
  const name = type;

  function drawBars() {
    const so = statOpen(), pc = v => Math.round(v * 100) + '%';
    bars.__redraw = drawBars;
    bars.innerHTML = `<div class="bt-bar bt-hero${so ? ' open' : ''}" data-stat title="點一下${so ? '收起' : '展開'}勇者狀態"><div class="bh-top">${titleTag()}<b>${HERO_NAME().replace(/^(.*・)/, '<span class="bh-t">$1</span>')}</b><span class="bh-lv">Lv${H.lv}</span><span class="bh-hp">❤️ ${Math.ceil(H.hp)}/${maxHp()}</span><button class="bh-tg">${so ? '▴' : '▾'}</button></div>
      <div class="bt-hp"><i style="width:${H.hp / maxHp() * 100}%"></i></div><div class="bt-en"><i style="width:${B.energy}%"></i></div>
      ${so ? `<div class="bh-more"><span>⚡ 必殺能量 <b>${Math.min(100, Math.round(B.energy))}%</b></span><span>🔥 連續答對 <b>${B.combo}</b></span>
        <span>🛡 ${ARM ? `${ARM.id} <b>+${DEF}%</b>` : '沒穿防具'}</span><span>🧱 受傷共減少 <b>${pc(Math.max(0, BAL.saved))}</b></span>
        <span>💥 爆擊率 <b>${pc(MD.crit)}</b></span><span>🌀 閃避率 <b>${pc(MD.dodge)}</b></span>
        <span>📈 連擊加成 <b>+${pc(MD.comboCap)}</b></span><span>✨ 每題能量 <b>+${Math.round(MD.energy)}</b></span>${[GR.weapon, GR.head, GR.acc, CAPE].filter(Boolean).map(g => `<span style="grid-column:1/-1">🔨 ${g.id}：<b>${effText(g).split('（')[0]}</b></span>`).join('')}</div>` : ''}</div>
      ${boss ? '' : `<div class="bt-bar bt-mon"><div class="bh-top"><b>${name}</b><span class="bh-lv">Lv${lv}</span>${HI ? `<b style="flex:none;color:${DF.color}">${DF.icon} ${DF.name}</b>` : ''}<span class="bh-hp">❤️ ${Math.max(0, Math.ceil(B.hp))}/${B.max}</span></div><div class="bt-hp"><i style="width:${Math.max(0, B.hp) / B.max * 100}%"></i></div></div>`}`;
    if (boss) bars.insertAdjacentHTML('beforeend', `<div class="bt-boss ${B.phase === 3 ? 'rage' : ''}"><b>👑 首領・${B.evo ? FN.name : name}</b> <span style="font-size:15px">Lv${lv}</span>${HI ? ` <b style="color:${DF.color}">${DF.icon} ${DF.name}</b>` : ''}<span class="ph">${PHASE_NAME[B.phase]}</span>
      <div class="bar"><i style="width:${Math.max(0, B.hp) / B.max * 100}%"></i><u style="left:33.3%"></u><u style="left:66.6%"></u></div>
      <div class="sub">❤️ <b>${Math.max(0, Math.ceil(B.hp))} / ${B.max}</b><em>${(() => { const nx = B.phase === 1 ? B.max * 2 / 3 : B.phase === 2 ? B.max / 3 : 0, left = Math.ceil(B.hp - nx); return B.phase === 3 ? '🔥 最後一口氣！加油！' : left <= 0 ? '⚠ 首領要變身了！' : `再打 ${left} 點 → ${B.phase === 1 ? '第二階段' : '最終階段'}`; })()}</em></div></div>`);
    if (EC) bars.querySelector('.bt-boss .sub').insertAdjacentHTML('afterbegin', `<span class="bt-moon${B.moon < 3 ? ' low' : ''}"><img alt="" src="${EM.moonURL(B.moon)}"><b>${B.moon}／6</b></span>`);
    stRender(); animBars(bars, H.hp / maxHp(), !bars.__animed); bars.__animed = true;
  }
  bars.__animed = false; drawBars();   // 每場新戰鬥：血條從滿的開始，不接上一場

  // ── 首領下一招預告（顯示在首領血條下，讓小朋友知道答錯會怎樣） ──
  function nextKind() { if (EC && !B.evo) return ['eclaw', 'erain'][((B.atkN || 0) + B.phase - 1) % 2]; if (B.evo) return FN.order[(B.atkN || 0) % FN.order.length]; return [['pounce', 'roar'], ['roar', 'pounce'], ['meteor', 'pounce', 'meteor']][B.phase - 1][(B.atkN || 0) % (B.phase === 3 ? 3 : 2)]; }
  function danger() {   // 勇者血量低：畫面四周紅色危機框＋心跳
    const lo = H.hp > 0 && H.hp / maxHp() <= 0.3; BTL.classList.toggle('danger', lo);
  }
  // ── 神速倒數條：在這段時間內答對 ×1.2（時間和 bonus() 的 lim 一樣）；面板重畫也接著倒數，不會重來 ──
  function spdBar(q) {
    if (B.qI !== B.i) { B.qI = B.i; B.qT0 = performance.now(); }
    const lim = MX?.open(q) ? 40000 : Math.min(15000, 5000 + 90 * String(q.q || '').length), gone = performance.now() - B.qT0;
    return `<span class="bt-spd${gone >= lim ? ' over' : ''}"><b>⚡ 神速</b><i><u style="animation-duration:${lim}ms;animation-delay:${-gone}ms" onanimationend="this.closest('.bt-spd').classList.add('over')"></u></i></span>`;
  }
  // ── 連擊計數器（BTL 上，不跟著血條重畫） ──
  var cmbEl, cmbLast;   // var：第一次畫血條時就會用到
  function cmbRender() {
    if (!cmbEl) { cmbEl = document.createElement('div'); cmbEl.className = 'bt-cmb'; BTL.appendChild(cmbEl); }
    const c = B.combo, hb = bars.querySelector('.bt-hero');
    if (hb) { const r = hb.getBoundingClientRect(), R0 = BTL.getBoundingClientRect(); cmbEl.style.top = (r.bottom - R0.top + 8) + 'px'; cmbEl.style.left = (r.left - R0.left + 6) + 'px'; }   // 貼在勇者血條正下方
    if (c >= 2) { const pct = Math.round(Math.min(MD.comboCap, (c - 1) * 0.08) * 100);
      cmbEl.className = 'bt-cmb on ' + (c >= 8 ? 't3' : c >= 5 ? 't2' : 't1');
      cmbEl.innerHTML = `<b>${c}</b><span>連擊！</span><small>傷害 +${pct}%</small>`;
      if (c !== cmbLast) { void cmbEl.offsetWidth; cmbEl.classList.add('bump'); } }
    else if (cmbLast >= 2 && c === 0) { cmbEl.innerHTML += '<div class="brkt">💔 連擊中斷</div>'; cmbEl.className = 'bt-cmb on'; void cmbEl.offsetWidth; cmbEl.classList.add('brk'); }
    else if (c < 2 && cmbLast < 2) cmbEl.className = 'bt-cmb';
    cmbLast = c;
  }
  // ── 戰鬥要素：⭐挑戰題、🎯弱點科目、⚡神速作答、💢魔物蓄力 ──
  function weakS() { return (WEAK[name] || WEAK[type] || []).filter(k => QE.subjOn(k)); }
  function strongS() { return (STRONG[name] || STRONG[type] || []).filter(k => QE.subjOn(k)); }
  const isStrong = q => !!q && strongS().includes(grpS(q.subj));
  function grpS(s) { return s === 'poetry' ? 'chinese' : s; }
  function qTags(q) {
    PANEL.classList.toggle('chal', !!q.challenge);
    const t = [], ms = QE.missed(q);
    if (ms) t.push(`<span class="qt miss${ms > 1 ? ' m2' : ''}">${ms > 1 ? `🔥 這題錯過 ${ms} 次了！${WRONG_HURT ? '再錯，血量只剩三分之一！' : '看清楚再選！'}` : `⚠️ 這是你錯過的題目！${WRONG_HURT ? '再錯，血量只剩一半！' : '看清楚再選！'}`}</span>`);
    if (q.challenge) t.push('<span class="qt chal">⭐ 挑戰題：答對傷害 ×2，答錯只受一半傷害</span>');
    if (weakS().includes(grpS(q.subj))) t.push('<span class="qt weak">🎯 弱點科目：答對 ×1.4</span>');
    if (isStrong(q)) t.push(`<span class="qt strong">🛡 強項科目：答錯受傷 ×${STRONG_MUL}</span>`);
    if (B.charge) t.push('<span class="qt chg">💢 魔物蓄力中：答對可打斷，答錯傷害 ×1.8</span>');
    return t.length ? `<div class="bt-tags">${t.join('')}</div>` : '';
  }
  function bonus(q, r) {
    let m = 1; const tags = [];
    if (q.challenge) { m *= 2; B.energy = Math.min(100, B.energy + 25); B.chal = (B.chal || 0) + 1; tags.push(['⭐ 挑戰成功', '×2', 'c']); }
    if (weakS().includes(grpS(q.subj))) { m *= 1.4; tags.push(['🎯 弱點', '×1.4', 'w']); }
    const lim = MX?.open(q) ? 40000 : Math.min(15000, 5000 + 90 * String(q.q || '').length);   // 題目越長給越多時間
    if (r.ms && r.ms < lim) { m *= 1.2; B.energy = Math.min(100, B.energy + 5); B.fast = (B.fast || 0) + 1; tags.push(['⚡ 神速', '×1.2', 's']); }
    if (B.charge) { B.charge = false; m *= 1.3; tags.push(['💥 打斷蓄力', '×1.3', 'b']); STAGE.aura?.('mon', 0xffd04a); }
    if (tags.length) bonusRibbon(tags, m);
    return m;
  }
  // ── 戰鬥狀態（資料／戰鬥狀態.js）：B.st.h＝勇者身上、B.st.m＝魔物身上；值＝剩幾回合 ──
  var stNew = new Set(), stShown = new Set();   // var：drawBars 第一次畫血條時就會用到
  function addSt(side, id, turns) { const S = B.st[side], d = ST[id], had = !!S[id]; S[id] = Math.max(S[id] || 0, turns); (stNew ||= new Set()).add(side + id);
    pop(side === 'h' ? 'hero' : 'mon', `${d.i} ${d.n}${had ? '延長' : '！'}`, d.col); STAGE.aura?.(side === 'h' ? 'hero' : 'mon', parseInt(d.col.slice(1), 16)); drawBars(); }
  function stOut() { const h = B.st.h, m = B.st.m; return NEM * (h.weak ? 0.7 : 1) * (h.power ? 1.3 : 1) * (h.freeze ? 0.5 : 1) * (h.burn ? 0.85 : 1) * (m.brk ? 1.4 : 1); }   // 勇者打出去的傷害
  function stIn() { const h = B.st.h, m = B.st.m; return (h.brk ? 1.4 : 1) * (m.freeze ? 0.5 : 1) * (B.charge ? 1.8 : 1) * (B.curQ?.challenge ? 0.5 : 1); }   // 勇者受到的傷害
  async function tickSt() {   // 一題結束：中毒／灼傷扣血、再生回血，所有狀態回合 -1
    if (B.hp <= 0 || H.hp <= 0) return;
    const h = B.st.h, mx = maxHp(); let any = false;
    for (const [id, pct, sg] of [['poison', 0.04, -1], ['burn', 0.06, -1], ['regen', 0.06, 1]]) if (h[id]) {
      const v = Math.max(1, Math.round(mx * pct)); if (sg < 0 && H.hp <= 1) continue;
      H.hp = sg < 0 ? Math.max(1, H.hp - v) : Math.min(mx, H.hp + v);   // 狀態最多扣到剩 1 滴血
      pop('hero', `${ST[id].i}${sg < 0 ? '-' : '+'}${v}`, ST[id].col); STAGE.aura?.('hero', parseInt(ST[id].col.slice(1), 16)); any = true; await wait(300); }
    for (const side of ['h', 'm']) { const S = B.st[side]; for (const k in S) if (!stNew.has(side + k) && --S[k] <= 0) delete S[k]; }
    stNew.clear(); drawBars(); if (any) await wait(250);
  }
  function gainBuffs(comeback) {   // 好狀態：連對 3、8 題→鼓舞；每連對 5 題→守護；答錯後下一題答對→再生
    if (B.combo === 3 || B.combo === 8) addSt('h', 'power', 2);
    if (B.combo > 0 && B.combo % 5 === 0) addSt('h', 'shield', 3);
    if (comeback) addSt('h', 'regen', 2);
  }
  function stRender() {   // 血條下的狀態小圖示（新得到的會彈一下）；展開勇者狀態時列出說明
    const now = new Set(); stShown ||= new Set(); stNew ||= new Set();
    const chips = (S, side, burnN) => { const L = Object.entries(S).filter(([k]) => ST[k]); if (burnN > 0 && !S.burn) L.push(['burn', burnN]);
      return L.map(([k, n]) => { now.add(side + k); return `<span class="st-chip ${ST[k].bad ? 'bad' : 'good'}${stShown.has(side + k) ? '' : ' new'}" style="--c:${ST[k].col}" title="${ST[k].n}：${ST[k].d}（還剩 ${n} 回合）">${ST[k].i}<em>${n}</em></span>`; }).join(''); };
    const hb = bars.querySelector('.bt-hero'), mb = bars.querySelector('.bt-mon') || bars.querySelector('.bt-boss');
    const hc = (SL?.chip() || '') + (PT?.chip() || '') + (NEM > 1 ? `<span class="bt-weak">🎯 剋星 ×${NEM}</span>` : '') + chips(B.st.h, 'h', 0), mc = chips(B.st.m, 'm', B.burn) + (B.charge ? '<span class="st-chip bad chg" style="--c:#ff5a2a" title="蓄力中：答錯會受到 1.8 倍傷害；答對可以打斷">💢<em>!</em></span>' : '') + (weakS().length ? `<span class="bt-weak">🎯 弱點：${weakS().map(k => SUBJ[k]).join('、')}</span>` : '') + (strongS().length ? `<span class="bt-weak strong">🛡 強項：${strongS().map(k => SUBJ[k]).join('、')}</span>` : '');
    if (hb && hc) hb.insertAdjacentHTML('beforeend', `<div class="bt-st">${hc}</div>`);
    danger(); cmbRender();
    if (boss && mb && B.hp > 0) { const k = nextKind(), a = BOSS_AIL[k], d = ST[a[0]]; mb.insertAdjacentHTML('beforeend', `<div class="bt-next${B.charge ? ' chg' : ''}">下一招：<b>${KIND_TXT[k]}</b>　答錯可能${d.i}${d.n}${B.charge ? '　<em>💢 蓄力中 ×1.8</em>' : ''}</div>`); }
    if (mb && mc) mb.insertAdjacentHTML('beforeend', `<div class="bt-st">${mc}</div>`);
    const more = hb?.querySelector('.bh-more'); if (more) for (const [k, n] of Object.entries(B.st.h)) if (ST[k]) more.insertAdjacentHTML('beforeend', `<span style="grid-column:1/-1">${ST[k].i} ${ST[k].n}：${ST[k].d}（還剩 ${n} 回合）</span>`);
    stShown = now;
  }
  // 勇者攻擊
  function dealer(mult, hits = 1, color = '#ffe27a') {   // 每打中一下扣一次血
    return () => { const crit = Math.random() < MD.crit + (SL?.crit || 0);   // 爆擊
      const dmg = Math.round(baseAtk() * MD.atk * mult * stOut() / hits * (0.92 + Math.random() * 0.16) * (crit ? 1.5 : 1)); B.hp -= dmg; holdHp(); SFX.hit(); pop('mon', (crit ? '💥爆擊 ' : '') + '-' + dmg, crit ? '#ff9a3a' : color); drawBars(); };
  }
  async function heroHit(mult) { const tier = B.combo >= 8 ? 3 : B.combo >= 5 ? 2 : 1; showName(STAGE.attackName()); await STAGE.slash(dealer(mult, tier), tier);   // 連擊越高刀數越多（總傷害不變，分成幾下）
    if (B.st.h.freeze) { delete B.st.h.freeze; drawBars(); } }   // 凍僵：用掉一次
  // 魔物攻擊：答錯＝正面攻擊；counter＝答對後魔物還活著的「反擊」（每回合魔物都會出手一次，傷害一半、不累積怒氣）
  async function monHit(counter = false, miss = 0) {   // miss：這一題之前已經連續答錯幾次
    if (!counter) B.wrongStreak++;
    const rage = counter ? 1 : [1, 1.2, 1.4, 1.6][Math.min(3, B.wrongStreak - 1)];
    const strongHit = !counter && isStrong(B.curQ);   // 強項科目答錯：受傷 ×1.5（反擊不算）
    const mxm = MX?.hitMul ? MX.hitMul() : 1;   // v407：避雷針、守潮（0＝整下擋掉）
    let { dmg, blocked } = BAL.hit({ counter, rage, combo: B.combo, phase: boss ? [1, 1, 1.15, 1.3][B.phase] : 1, mult: stIn() * (strongHit ? STRONG_MUL : 1) * (mxm || 1) * (SL?.take(counter) ?? 1) }), again = 0;   // 傷害公式：資料/戰鬥平衡.js
    if (!counter && miss && WRONG_HURT) { const d = Math.ceil(H.hp) - Math.max(1, Math.ceil(H.hp / (miss > 1 ? 3 : 2))); if (d >= dmg) { dmg = d; again = miss > 1 ? 3 : 2; } }   // 同一題又錯：剩一半／三分之一（至少留 1）；平常的傷害更重就照平常
    if (counter) pop('mon', '⚔️ 反擊！', '#ffb07a'); else if (rage > 1) pop('mon', `怒氣 ×${rage}`, '#ff9a6a');
    if (strongHit) pop('mon', `🛡 強項科目 ×${STRONG_MUL}`, '#8ab8ff');
    const kind = boss ? nextKind() : null; if (boss) B.atkN++;
    if (kind) { const mv = document.createElement('div'); mv.className = 'bt-move'; mv.textContent = { pounce: '🦁 烈焰飛撲！', roar: '📢 咆哮衝擊波！', meteor: '☄️ 星焰流星雨！' }[kind] || FN?.kinds[kind]?.n || ''; document.body.appendChild(mv); setTimeout(() => mv.remove(), 1600); }
    if (kind && !counter && LION_KIND_VID[kind]) await playVideo(...LION_KIND_VID[kind], true);   // 全畫面招式影片（答錯時的正式出招才播；答對後的小反擊不播，免得每題都卡 6 秒）
    const atk = boss ? (fn => STAGE.bossAttack(kind, fn)) : (fn => STAGE.monAttack(fn, nm => { const mv = document.createElement('div'); mv.className = 'bt-move'; mv.textContent = nm + '！'; document.body.appendChild(mv); setTimeout(() => mv.remove(), 1300); }));   // v324：魔物招式名稱
    if (!mxm) { await atk(() => { pop('hero', MX.block, '#ffe27a'); STAGE.aura?.('hero', 0xffe27a); drawBars(); }); delete B.st.m.freeze; await wait(350); return; }
    if (SL?.guard(counter)) { await atk(() => { pop('hero', '🐋 大水泡擋下！', '#6ab8ff'); STAGE.aura?.('hero', 0x6ab8ff); drawBars(); }); delete B.st.m.freeze; await wait(350); return; }   // 👻 鯨皇型態
    if (B.st.h.shield) { delete B.st.h.shield; await atk(() => { pop('hero', '🛡️ 守護擋下！', '#7cc8ff'); STAGE.aura?.('hero', 0x7cc8ff); drawBars(); }); delete B.st.m.freeze; await wait(350); return; }   // 守護：整下擋掉
    if (boss && !counter && !B.mirS && hasShield()) { B.mirS = 1; await atk(() => { const d = Math.round(B.max * REFLECT); B.hp = Math.max(1, B.hp - d); holdHp(); pop('hero', '🪞 鏡面盾反彈！', '#bfe8ff'); pop('mon', '🪞 -' + d, '#bfe8ff'); STAGE.aura?.('hero', 0xbfe8ff); drawBars(); }); delete B.st.m.freeze; await wait(350); return; }   // 鏡之湖獎勵：每場首領戰一次
    if (!again && Math.random() < MD.dodge + (!counter && SL?.dodge || 0)) { await atk(() => { pop('hero', '🌀 閃避！', '#7ce8ff'); }); await wait(350); return; }   // 閃避能力
    await atk(() => { SFX.hit(); H.hp = Math.max(0, H.hp - dmg); pop('hero', '-' + dmg + (again ? `（血量剩${again > 2 ? '三分之一' : '一半'}）` : blocked > 0 ? `（🛡 擋下 ${blocked}）` : ''), '#ff6a6a'); drawBars(); hurtFlash(dmg / maxHp()); });
    delete B.st.m.freeze;   // 魔物的凍僵用掉
    { const ail = boss ? BOSS_AIL[kind] : MON_AIL[type]; if (ail && H.hp > 0 && Math.random() < (boss ? AIL_RATE.boss : AIL_RATE.mon) * (counter ? 0.5 * (DF?.ail ?? 1) : 1)) { await wait(250); addSt('h', ail[0], ail[1]); } }   // 魔物的招式附帶狀態
    await wait(350);
  }
  // 灼燒（龍息破）
  async function tickBurn() {
    if (B.burn <= 0 || B.hp <= 0) return;
    B.burn--; STAGE.burn(); const d = Math.round(heroAtk() * NEM * 0.55); B.hp -= d; holdHp(); pop('mon', '🔥-' + d, '#7ce8ff'); drawBars(); await wait(500); await checkPhase();
  }

  // 一題：回傳 true＝答對
  // ⚡ 決勝（2026-12-23 yi）：小朋友很有把握時自己按，答對＝魔物直接被打倒，答錯＝勇者直接倒下；每場一次、首領戰不能用
  // 控管（yi：「不能太頻繁地使用這一招」）：①要先「連續答對 5 題」集滿決勝能量（跨場累計，答錯歸零，用掉也歸零）②每場一次 ③每天最多 5 次（三張地圖合計）④首領戰不能用
  const DS = (globalThis.QE?.settings?.() || {}), DEC_ON = DS.decOn ?? true, DEC_NEED = Math.max(1, DS.decNeed ?? 5), DEC_DAY = DS.decDay ?? 5, DEC_LOSE = DS.decLose || 'ko', DEC_KEY = 'stardust3d-dec-v1', WRONG_HURT = DS.wrongHurt ?? true;   // 家長在出題設定裡調
  function decSt() { const d = new Date().toLocaleDateString('sv'); let o = {}; try { o = JSON.parse(localStorage.getItem(DEC_KEY) || '{}'); } catch {} return { d, n: o.d === d ? o.n | 0 : 0, s: o.s | 0 }; }
  function decSave(o) { localStorage.setItem(DEC_KEY, JSON.stringify(o)); }
  function decSpend() { const o = decSt(); o.n++; o.s = 0; decSave(o); }
  function decStreak(ok) { const o = decSt(); o.s = ok ? Math.min(DEC_NEED, o.s + 1) : 0; decSave(o); }
  function decBtn() { if (boss || HI || B.ulting || B.decUsed || !DEC_ON) return ''; const o = decSt(), left = DEC_DAY ? DEC_DAY - o.n : Infinity;
    if (left <= 0) return '<button class="bt-dec" disabled title="決勝今天的次數用完了，明天再來">⚡ 決勝（今天用完了）</button>';
    if (o.s < DEC_NEED) return `<button class="bt-dec" disabled title="連續答對 ${DEC_NEED} 題（可以跨好幾場）集滿能量，才能使出決勝；答錯會歸零">⚡ 決勝 🔒 連對 ${o.s}/${DEC_NEED}</button>`;
    return `<button class="bt-dec${B.decOn ? ' on' : ''}" data-dec title="很有把握才按：答對直接打倒魔物，答錯${DEC_LOSE === 'ko' ? '勇者直接倒下' : '勇者剩 1 滴血'}${left === Infinity ? '' : `（今天還能用 ${left} 次）`}">${B.decOn ? '⚡ 決勝中（再按取消）' : left === Infinity ? '⚡ 決勝' : `⚡ 決勝（今天剩 ${left}）`}</button>`; }
  function decWire() { const b = PANEL.querySelector('[data-dec]'); PANEL.classList.toggle('dec', !!B.decOn); PANEL.querySelector('.bt-decnote')?.remove();
    if (B.decOn) PANEL.querySelector('.bt-q')?.insertAdjacentHTML('afterend', `<div class="bt-decnote">⚡ 決勝！答對：魔物直接被打倒　答錯：${DEC_LOSE === 'ko' ? '勇者直接倒下' : '勇者剩 1 滴血'}</div>`);
    if (b) b.onclick = () => { B.decOn = !B.decOn; b.classList.toggle('on', B.decOn); b.textContent = B.decOn ? '⚡ 決勝中（再按取消）' : (DEC_DAY ? `⚡ 決勝（今天剩 ${DEC_DAY - decSt().n}）` : '⚡ 決勝'); decWire(); }; }
  function ask(q) {
    B.decOn = false; PANEL.classList.remove('dec');
    return new Promise(async res => {
      const meta = `<div class="bt-meta"><span class="bt-mi"><span class="bt-prog" title="第 ${B.i + 1} / ${qs.length} 題">${qs.map((_, k) => `<i class="${k < B.i ? ((B.hist || [])[k] ? 'ok' : 'no') : k === B.i ? 'cur' : ''}"></i>`).join('')}</span><span class="bt-subj s-${q.subj}">${SUBJ[q.subj] || q.subj}</span><span class="bt-unit">${esc((q.tag || "").split("・")[1] || q.unit)}・第 ${B.i + 1}/${qs.length} 題</span></span>${spdBar(q)}</div>`;
      const tags = (MX?.tag(q) || '') + qTags(q);
      const pass = q.passage ? `<details class="bt-pass${MX?.open(q) ? ' mx-open" open' : '"'}><summary>📖 閱讀文章（點開）</summary>${esc(await passage(q.passage))}</details>` : '';
      const t0 = performance.now(); window.__BQ = q;   // 除錯／錄影用
      if (q.words) {   // 排句題：依序點單字
        const picked = [];
        const render = () => {
          PANEL.innerHTML = meta + tags + pass + ultNote(B) + `<div class="bt-q">${esc(q.q)}${picHTML(q)}</div><div class="bt-ans">${picked.map(i => esc(q.words[i])).join(' ') || '　'}</div>
            <div class="bt-words">${q.words.map((w, i) => `<button data-i="${i}" ${picked.includes(i) ? 'disabled' : ''}>${esc(w)}</button>`).join('')}</div>
            <div class="bt-row">${decBtn()}<button class="bt-run" data-clr>↺ 重排</button><button class="bt-go" data-go ${picked.length ? '' : 'disabled'}>✔ 確定</button></div>`;
          decWire();
          PANEL.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { picked.push(+b.dataset.i); render(); });
          PANEL.querySelector('[data-clr]').onclick = () => { picked.length = 0; render(); };
          PANEL.querySelector('[data-go]').onclick = () => {
            const ans = picked.map(i => q.words[i]).join(' ').replace(/\s+/g, ' ').trim();
            const ok = ans === String(q.answer).replace(/\s+/g, ' ').trim();
            QE.record(q, ok, performance.now() - t0, `迷霧森林・${name}${DF?.id > 1 ? `（${DF.name}）` : ''}`, ans); PANEL.insertAdjacentHTML('beforeend', ok ? '<div class="bt-judge ok">⭕ 答對了！</div>' : '<div class="bt-judge no">❌ 再想想</div>'); PANEL.querySelectorAll('button').forEach(b => b.disabled = true); res({ ok, dec: B.decOn, shown: q.answer, ms: performance.now() - t0 });
          };
        };
        render(); return;
      }
      const opts = B.optQ === B.i ? B.curOpts : [...q.options].sort(() => Math.random() - 0.5); if (B.optQ !== B.i) B.cut = []; B.optQ = B.i;   // 選完必殺回來：題目、選項順序、刪掉的選項都不變
      let sel = -1; B.curOpts = opts; B.curAns = q.answer; B.ultRes = () => res({ ult: true });
      PANEL.innerHTML = meta + tags + pass + ultNote(B) + `<div class="bt-q">${esc(MX?.text(q) || q.q)}${picHTML(q)}</div>
        <div class="bt-opts${B.st.h.fog ? ' fog' : ''}">${opts.map((o, i) => `<button data-o="${i}"${B.cut.includes(i) ? ' disabled style="opacity:.25;text-decoration:line-through"' : ''}><i class="on">${i + 1}</i>${esc(o)}</button>`).join('')}</div>
        <div class="bt-row">${potBtns()}${ultReady(B) ? '<button class="bt-ult" data-ult>✨ 必殺技</button>' : ''}${SL?.btn() || ''}${decBtn()}<button class="bt-run" data-run>🏃 逃跑</button><button class="bt-go" data-go disabled style="display:none">✔ 確定</button></div>`;
      decWire();
      // 2026-12-22 yi 要求：按下選項就直接送出答案，不再另外按「確定」（確定鈕藏起來，送出流程沿用）
      PANEL.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { if (b.disabled) return; sel = +b.dataset.o;
        PANEL.querySelectorAll('[data-o]').forEach(x => x.classList.toggle('sel', x === b)); const go = PANEL.querySelector('[data-go]'); go.disabled = false; go.click(); });
      PANEL.querySelector('[data-run]').onclick = () => res({ run: true });
      PANEL.querySelector('[data-ult]')?.addEventListener('click', () => res({ ult: true })); SL?.wire(res);
      PANEL.querySelector('[data-go]').onclick = () => {
        const ok = opts[sel] === q.answer; B.pick = opts[sel];
        PANEL.querySelectorAll('[data-o]').forEach((b, i) => { b.disabled = true; if (opts[i] === q.answer) b.classList.add('ok'); else if (i === sel) b.classList.add('no'); });
        PANEL.querySelectorAll('.bt-row button').forEach(b => b.disabled = true);
        PANEL.insertAdjacentHTML('beforeend', ok ? '<div class="bt-judge ok">⭕ 答對了！</div>' : '<div class="bt-judge no">❌ 再想想</div>');
        QE.record(q, ok, performance.now() - t0, `迷霧森林・${name}${DF?.id > 1 ? `（${DF.name}）` : ''}`, opts[sel]); res({ ok, shown: q.answer, ms: performance.now() - t0, dec: B.decOn });
      };
    });
  }
  async function showExp(q) {   // 答錯：看解說再繼續
    return new Promise(res => {
      const box = document.createElement('div'); box.className = 'bt-exp';
      box.innerHTML = `<b>正確答案：${esc(q.answer)}</b><br>${expHTML(q, B.pick)}${workOut(q.q)}<div class="bt-row"><button class="bt-go">我懂了，繼續 ▶</button></div>`;
      PANEL.appendChild(box); box.querySelector('button').onclick = res; PANEL.scrollTop = PANEL.scrollHeight;
    });
  }
  const ult = () => { SKILLS = skillsOf(curHero().id); return pickUlt({ B, PANEL, SKILLS, form: STAGE.formUltName?.(), duo: boss ? { id: curHero().id, stage: STAGE.duo } : null }); };   // 選招 → 蓄力，回到同一題
  async function castUlt(pick, mult) { if (pick.duo) { await castDuo({ pick, PANEL, STAGE, dealer }); return checkPhase(); }   // 答對：放出蓄力的那一招，取代普通攻擊；這題的加成（連擊、弱點、挑戰題…）加在威力上
    PANEL.innerHTML = `<div class="bt-q" style="text-align:center;color:#9ae8ff">✨ ${pick.name}！<br><small style="font-size:16px;color:#dfe8ff">${pick.sub}</small></div>`;
    await STAGE.skill(SKILLS.indexOf(pick), dealer(pick.mult + Math.max(0, mult - 1), pick.hits || 1, '#9ae8ff'), pick.hits || 1); if (pick.burn) B.burn = 2; { const si = SKILLS.indexOf(pick); if (si === 0) addSt('m', 'freeze', 3); if (si === 1) addSt('m', 'brk', 2); } await checkPhase();
  }

  // 首領：血量掉到 2/3、1/3 時進入下一階段（播舊版 Kling 技能影片＋3D 變身演出）
  // 最終形態：播變身影片 → 換上新模型 → 清掉首領身上的狀態、送勇者一次守護（血量不回滿）
  async function evolve() {
    B.phase = 3; B.st.m = {}; B.burn = 0; B.charge = false; PANEL.innerHTML = `<div class="bt-q" style="text-align:center;color:#ffe27a">✨ ${name} 發出耀眼的光芒……</div>`;
    STAGE.evolveLoad(FN); await playVideo(FN.evo, '', true, 8000); B.evo = true; B.atkN = 0; MX?.evolve?.(); drawBars();
    PANEL.innerHTML = `<div class="bt-q" style="text-align:center;color:#ffe27a">✨ ${name} 進化成 ${FN.name} 了！</div>`; await STAGE.evolve(FN);
    await bigMove(2); addSt('h', 'shield', 3); drawBars(); pop('hero', '🛡️ 星光守護：擋下一次攻擊！', '#7cc8ff'); await wait(700);
  }
  // 首領一定先變身再倒下（2026-12-25 yi）：還沒變身前，血量最低停在 1/3（傷害數字照實顯示）；變身後照常可以打倒。必殺、連擊、反彈、灼燒都會經過這裡
  function holdHp() {
    if (!boss || !FN || B.evo) return; const fl = Math.max(1, Math.floor(B.max / 3)); if (B.hp >= fl) return;
    B.hp = fl; if (!B.held) { B.held = true; setTimeout(() => pop('mon', '✨ 首領撐住了，開始變身！', '#ffe27a'), 350); }
  }
  // 變身後題目用完還沒打倒：補題讓他能打完（一次補 3 題，不會變成首領逃走）
  async function moreQs() {
    const L = await bankTry(() => QE.more(3, { diff: QE.diffFor(lv, lv0 ?? lv, true), used: qs, gen: GEN })); if (L) qs.push(...L); return !!L;
  }
  // v403 看招應對：變身後的大招。大招＝答錯一題傷害的 55%、最多 25% 血（全部答對的人不會只因為猜錯就輸），選對再減半；有守護就整招擋掉；至少留 1 滴血，不會被這招打倒
  async function bigMove(k) {
    if (!GS || H.hp <= 0) return; const { kind, ok } = await GS(k);
    const { dmg } = BAL.hit({ counter: false, rage: 1, phase: [1, 1, 1.15, 1.3][B.phase], mult: stIn() }), d = Math.min(Math.ceil(H.hp) - 1, Math.max(1, Math.round(Math.min(dmg * 0.55, maxHp() * 0.25) * (ok ? 0.5 : 1))));
    await STAGE.bossAttack(kind, () => { if (B.st.h.shield) { delete B.st.h.shield; pop('hero', '🛡️ 守護擋下！', '#7cc8ff'); STAGE.aura?.('hero', 0x7cc8ff); return drawBars(); }
      SFX.hit(); H.hp = Math.max(1, H.hp - d); pop('hero', '-' + d + (ok ? '（看穿！減半）' : ''), ok ? '#ffe27a' : '#ff6a6a'); drawBars(); hurtFlash(d / maxHp()); });
    await wait(400);
  }
  // v422 月全蝕：月亮全黑時的大招。扣血用勇者現在的最大血量算，最多三成多，看穿再減半；有守護就整招擋掉，至少留 1 滴血
  async function eclipse(ok) {
    if (H.hp <= 0) return; const { dmg } = BAL.hit({ counter: false, rage: 1, phase: [1, 1, 1.15, 1.3][B.phase], mult: B.st.h.brk ? 1.4 : 1 }), d = Math.min(Math.ceil(H.hp) - 1, Math.max(1, Math.round(Math.min(dmg * EM.MOON.HIT, maxHp() * EM.MOON.CAP) * (ok ? 0.5 : 1))));
    await playVideo('月蝕獅王_全畫面_月全蝕', '🌑 月全蝕！', true);
    await STAGE.bossAttack('etotal', () => { if (B.st.h.shield) { delete B.st.h.shield; pop('hero', '🛡️ 守護擋下！', '#7cc8ff'); STAGE.aura?.('hero', 0x7cc8ff); return drawBars(); }
      SFX.hit(); H.hp = Math.max(1, H.hp - d); pop('hero', '-' + d + (ok ? '（看穿！減半）' : ''), ok ? '#ffe27a' : '#ff6a6a'); drawBars(); hurtFlash(d / maxHp()); });
    await wait(400);
  }
  async function checkPhase() {
    if (!boss || B.hp <= 0) return;
    const want = B.hp <= B.max / 3 ? 3 : B.hp <= B.max * 2 / 3 ? 2 : 1;
    while (B.phase < want) {
      if (FN && B.phase === 1) STAGE.evolveLoad(FN);   // 先在背景載入最終形態的模型
      if (FN && B.phase === 2) { await evolve(); continue; }
      B.phase++; drawBars(); PANEL.innerHTML = `<div class="bt-q" style="text-align:center;color:#ffb06a">⚠ ${name} 進入${PHASE_NAME[B.phase]}！</div>`;
      if (EC) { await STAGE.phase(B.phase); pop('mon', '😤 獅王認真起來了！', '#bcd6ff'); await wait(400); continue; }
      await playVideo(B.phase === 2 ? LION_VIDEOS[0] : LION_VIDEOS[2], B.phase === 2 ? '星焰獅王・怒吼！' : '星焰覺醒・流星雨！', true);
      await STAGE.phase(B.phase); pop('mon', B.phase === 2 ? '😡 攻擊力上升！' : '🔥 星焰覺醒！', '#ff9a4a'); await wait(400); if (B.phase === 2) await bigMove(1);
    }
  }
  if (boss) { PANEL.innerHTML = ''; bars.style.visibility = 'hidden';
    const sk = document.createElement('div'); sk.className = 'bt-skip'; sk.textContent = '點畫面跳過 ▶▶'; document.body.appendChild(sk);
    const onSkip = () => STAGE.skipIntro(); BTL.addEventListener('click', onSkip); addEventListener('keydown', onSkip);
    await playVideo(EC ? '月蝕獅王_全畫面_進場' : '星焰獅王_登場', `👑 首領・${name}`, true, 8000);   // 全畫面進場影片（Kling 2026-12-23）
    await STAGE.intro(name, EC ? '每天晚上追著月亮跑的獅王' : '迷霧森林深處的守護者');
    BTL.removeEventListener('click', onSkip); removeEventListener('keydown', onSkip); sk.remove(); bars.style.visibility = ''; }

  let result = null;
  while (!result) {
    if (H.hp > 0) await checkPhase();   // 反彈、灼燒也可能剛好打到變身的血量
    if (B.hp <= 0) { result = 'win'; break; }
    if (H.hp <= 0) { result = 'lose'; break; }
    if (B.i >= qs.length && boss && B.evo && !HI && !await moreQs()) { result = 'off'; break; }
    if (B.i >= qs.length) { result = 'flee'; break; }
    if (MX) await MX.before(); const q = qs[B.i]; B.curQ = q;
    if (!B.charge && B.i % 4 === 3) { B.charge = true; pop('mon', '💢 蓄力中！', '#ff7a3a'); STAGE.aura?.('mon', 0xff5a2a); drawBars(); await wait(450); }   // 魔物蓄力：答對打斷、答錯重擊
    const miss = QE.missed(q);   // 作答前先記下：同一題連續錯過幾次
    const r = await ask(q);
    if (r.run) { result = 'run'; break; }
    if (r.ult) { await ult(); continue; } if (r.soul) { await SL.pick(); continue; }
    const spell = ultSpend(B, r.ok);   // 蓄力中作答：能量歸零、這場的必殺用掉
    B.i++;
    if (!r.dec) decStreak(r.ok);   // 決勝能量：連續答對累計
    if (r.ok) {
      const comeback = B.wrongStreak > 0; B.right++; (B.hist ||= []).push(true); if (B.st.h.para) pop('hero', '⚡ 麻痺：連擊停住', '#ffe24a'); else B.combo++; B.wrongStreak = 0; B.energy = Math.min(100, B.energy + MD.energy * (SL?.energy || 1)); SFX.ok();   // 智慧能力
      if (miss) { const h0 = H.hp; H.hp = Math.min(maxHp(), H.hp + maxHp() * 0.1); const up = Math.round(H.hp - h0); pop('hero', '✨ 克服錯題！' + (up > 0 ? ` ❤️ +${up}` : ''), '#7cff9a'); STAGE.aura?.('hero', 0x7cff9a); drawBars(); await wait(500); }
      let mult = 1 + Math.min(MD.comboCap, (B.combo - 1) * 0.08);   // 連擊能力：加成上限
      mult *= bonus(q, r) * (MX ? MX.ok(q) : 1);   // 挑戰題、弱點、神速、打斷蓄力
      if (first && B.i === 1) { mult *= 1.5; pop('hero', '先攻！', '#ffe27a'); }
      if (r.dec) { B.decUsed = true; decSpend(); pop('hero', '⚡ 決勝一擊！', '#ffd75a'); STAGE.aura?.('hero', 0xffd75a); await wait(350); await STAGE.slash(() => { const d = Math.max(1, Math.ceil(B.hp)); B.hp = 0; SFX.hit(); pop('mon', '⚡ -' + d, '#ffd75a'); drawBars(); }, 3); continue; }
      await wait(350); if (spell) await castUlt(spell, mult); else await heroHit(mult); await duoEnter(B); await SL?.hit(); await PT?.help(); gainBuffs(comeback); await checkPhase();
      if (B.hp > 0 && H.hp > 0) { await wait(250); await monHit(true); }   // 每回合魔物都會出手：答對後還活著就反擊
    } else {
      PT?.miss(); B.wrong++; (B.hist ||= []).push(false); B.combo = 0; SFX.no();
      if (spell) { drawBars(); await ultFail(spell); }   // 必殺失敗：扣血照一般答錯
      await monHit(false, r.dec ? 0 : miss); B.charge = false;
      if (r.dec) { B.decUsed = true; decSpend(); await showExp(q); pop('hero', '⚡ 決勝失敗…', '#ff7a6a'); H.hp = DEC_LOSE === 'ko' ? 0 : Math.min(H.hp, 1); drawBars(); await wait(500); }
      else await showExp(q);   // 答錯一定看解說（就算倒下了也要看）
    }
    if (MX) await MX.after(q, r.ok); await SL?.after(r.ok);
    await tickBurn(); await tickSt();
  }

  if (result === 'off') { PANEL.removeEventListener('click', onPot); cmbEl?.remove(); bars.innerHTML = ''; PANEL.innerHTML = ''; return off(); }
  // 結算畫面
  if (result === 'win') { import('../資料/每日委託.js').then(m => m.bump('kill', { type })).catch(() => {}); import('../資料/冒險手冊.js').then(m => m.dexKill(type)).catch(() => {}); SFX.win(); koStamp(boss ? '討伐成功！' : '擊破！'); await STAGE.defeat(); }   // 每日委託：打怪進度
  if (result === 'lose') await STAGE.heroDown();
  if (result === 'run') await STAGE.heroFlee?.();
  globalThis.__ACC = B.right / Math.max(1, B.right + B.wrong);   // v474 這場的答對率：首領套裝的掉落機率會用
  const dw = result === 'win' && boss && !EC ? diffWin(type, DF.id) : null, left = Math.max(1, Math.ceil(B.hp / B.max * 100));   // v400：記下打贏的難度
  if (result === 'flee' && !(HI && boss)) await STAGE.monFlee?.();
  const title = { win: boss ? '👑 首領擊破！' : '🏆 勝利！', lose: '💫 勇者力竭…', run: '🏃 成功逃跑', flee: HI && boss ? '💪 只差一點點！' : `💨 ${name} 逃走了` }[result];
  let lucky = 0; const expGain = +((reward || '').match(/EXP\s*\+(\d+)/)?.[1] || 0);   // 結算卡經驗條用（實際加經驗在地圖那邊）
  if (result === 'win') { H.hp = Math.min(maxHp(), H.hp + maxHp() * 0.1 * MD.regen);   // 回復能力：勝利後回血
    if (Math.random() < MD.luck) { lucky = 5 + lv * 6; H.gold = (H.gold || 0) + lucky; } }   // 幸運能力：多一份金幣
  const note = { win: [winNote(dw), EC && !EM.winN() ? `🏅 得到稱號「${EM.TITLE}」！在冒險手冊的「稱號」可以換` : '', boss && DF.id === 1 && !/再戰/.test(reward) ? '⚔️ 野外的英雄難度開啟了！按「星門傳送」可以選' : '', lucky ? `🍀 幸運！多撿到 ${lucky} 金幣` : '', B.chal ? `⭐ 挑戰題答對 ${B.chal} 題` : '', B.fast ? `⚡ 神速作答 ${B.fast} 次` : ''].filter(Boolean).join('　'), lose: '回到附近休息一下，HP 恢復一半。不會掉金幣和經驗。', run: '', flee: HI && boss ? `${N} 題都答完了，首領只剩 ${left}%！不扣金幣和經驗，馬上可以再挑戰。` : '題目答完還沒打倒，魔物跑掉了（不扣東西）。' }[result];
  rbox.innerHTML = `<div class="${result === 'win' ? (boss ? 'bosswin win' : 'win') : result}"><h2>${title}</h2>${boss && result === 'win' ? `<p class="bw-sub">${EC ? '「月亮又圓了。有人陪著一起看，真好。」獅王坐下來，抬頭看月亮' : '「……你的光，比星焰還亮。」守護者讓出了森林深處的路'}</p>` : ''}${result === 'win' ? winExtra((dw?.first ? reward.replace('（再戰）', '') : reward) + (SL?.reward() || ''), B.right, B.wrong) + eggDrop(type, boss) + (expGain ? expBarHtml(HERO().lv, HERO().exp | 0) : '') : ''}<p>答對 ${B.right} 題・答錯 ${B.wrong} 題</p>${B.wrong ? '<p style="color:#9ae8ff">答錯的題目已記進錯題本，之後會更常出現喔！</p>' : ''}<p>${note}</p>
    <div class="bt-row"><button class="bt-go">回到森林 ▶</button></div></div>`;
  rbox.classList.toggle('side', result === 'win'); if (result === 'win') PANEL.style.visibility = 'hidden';   // 勝利時把題目面板收起來，左半邊只看勇者
  rbox.style.display = 'flex'; countUp(rbox); if (result === 'win' && expGain) expBarRun(rbox, HERO().lv, HERO().exp | 0, expGain);
  await new Promise(r => { const go = () => { document.removeEventListener('visibilitychange', go); r(); }; rbox.querySelector('.bt-go').onclick = go; if (result === 'win') document.addEventListener('visibilitychange', go); });   // v439：贏了沒按按鈕就離開遊戲，也會先把獎勵存好
  PANEL.removeEventListener('click', onPot); setHpFrac(HERO().hp / maxHp());
  rbox.style.display = 'none'; BTL.classList.remove('danger'); cmbEl?.remove(); bars.innerHTML = ''; PANEL.innerHTML = ''; PANEL.style.visibility = ''; STAGE.close(); BTL.classList.remove('bossfight');
  if (result === 'lose') H.hp = maxHp() * 0.5;
  inBattle = false;
  return result;
}

// v440 保險：戰鬥中途程式出錯，收好畫面、還原血量和能量、退回地圖（不算輸贏），不會卡在戰鬥畫面
let potOff = null;
async function runSafe(a) {
  const H = HERO(), hp = H.hp, en = localStorage.getItem('stardust3d-energy');
  try { return await run(a); } catch (e) {
    console.error('戰鬥中斷', e);
    for (const f of [() => potOff?.(), () => document.querySelectorAll('.bt-enc,.bt-cmb').forEach(e => e.remove()), () => { if (hp != null) { H.hp = hp; setHpFrac(hp / maxHp()); } }, () => { if (en != null) localStorage.setItem('stardust3d-energy', en); }, () => { rbox.style.display = 'none'; bars.innerHTML = ''; PANEL.innerHTML = ''; PANEL.style.visibility = ''; }, () => STAGE.close(), () => BTL.classList.remove('bossfight', 'danger')]) try { f(); } catch { }
    window.__BT = null; inBattle = false; return 'off';
  }
}
window.BATTLE = { run: runSafe, maxHp };
