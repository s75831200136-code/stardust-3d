// ════════ 📣 星落快報（v444）：給小朋友看的更新內容 ════════
// 更新後第一次進城鎮或白天的地圖會跳一次；之後在「冒險手冊 → 📜 任務日誌」最上面可以再看
// 下次要出新的一期：改 ID 和 pages()，每則一句標題＋一兩句話，寫孩子看得到、玩得到的事
import { DUOS, learned, ready as duoReady, clear, pauseFn, img, lvOf } from './合體技.js';
import * as LION from './月蝕獅王.js';
import { itemIcon } from './道具圖示.js';
import { svg as egg } from './孵蛋.js';
import { learned as souls } from './首領型態.js';
const ID = 'n466', KEY = 'stardust3d-news-v1';
const rd = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
const seen = () => rd(KEY).id === ID, mark = was => { try { localStorage.setItem(KEY, JSON.stringify({ id: ID, was })); } catch {} };
const U = p => new URL('../模型/' + p.split('/').map(encodeURIComponent).join('/') + '.webp', import.meta.url).href;

// was：上次看過哪一期；看過 n444 的只看新的兩則，沒看過的接著看上一期
function pages(was) {
  const open = (rd('stardust3d-diff-v1').won?.['星焰獅王']?.[0] | 0) > 0, n = LION.found(), w = LION.winN(), got = DUOS.filter(learned).length, S = rd('stardust3d-heroes-v1');
  const d = DUOS.find(x => !learned(x) && duoReady(x)) || DUOS.find(x => x.who.includes(S.cur || 'sword')) || DUOS[0], P = [], eng = rd('stardust3d-qsettings-v1').subj?.english;
  const pets = Object.keys(rd('stardust3d-pet-v1').own || {}).length;
  const sl = souls();
  const pn = rd('stardust3d-pet-v1').on;
  const big = Object.values(rd('stardust3d-pet-v1').own || {}).some(o => (o?.x | 0) >= 150);
  const PQ = f => new URL('./題圖/' + f + '.webp', import.meta.url).href, card = f => `<img alt="" src="${PQ(f)}" style="height:62%;max-width:30%;object-fit:contain;background:#fff;border-radius:16px;padding:8px;box-shadow:0 8px 18px #0006">`;
  if (eng === undefined || +eng > 0) P.push({ bg: '#c8901a,#2a1040 72%', t: '首領連戰開打！', pic: ['古樹守衛', '雷霆龍王', '星核巨像'].map((n, i) => `<img class="hero h${i % 2}" alt="" style="height:78%;min-width:0;max-width:30%" src="${U('圖鑑/' + n)}">`).join('') + '<i class="fl a">👑</i><i class="fl b">⚔️</i>',
    p: '一口氣挑戰 <b>5 隻首領</b>，血量會延續到下一關！<br>每過一關，選一個<b>祝福</b>帶著走。', s: '⏳ 到精神時光屋，按上面的「👑 首領連戰」' });
  if (eng === undefined || +eng > 0) P.push({ bg: '#7a2ad0,#0a0a2a 72%', t: '無限首領戰！', pic: ['嵐羽鷹王', '星焰獅王', '星潮鯨皇'].map((n, i) => `<img class="hero h${i % 2}" alt="" style="height:78%;min-width:0;max-width:30%" src="${U('圖鑑/' + n)}">`).join('') + '<i class="fl a">♾️</i><i class="fl b">🔥</i>',
    p: '首領一隻接一隻，<b>越來越強</b>！<br>打贏第 3、5、7、10 隻，拿到超強的<b>無限裝備</b>！', s: '♾️ 4 件都穿上，每打贏一隻多補 20% 的血' });
  if (was === 'n465') return P;
  P.push({ bg: '#2a3a8a,#0a0a24 72%', t: '夜晚的首領出現了！', pic: ['星潮鯨皇', '嵐羽鷹王', '雷霆龍王'].map((n, i) => `<img class="hero h${i % 2}" alt="" style="height:78%;min-width:0;max-width:30%;filter:hue-rotate(${[25, 45, 100][i]}deg) brightness(.85)" src="${U('圖鑑/' + n)}">`).join('') + '<i class="fl a">🌙</i><i class="fl b">⭐</i>',
    p: '5 隻首領有了<b>晚上的樣子</b>！看天上的月亮打：<br>答對月亮變亮，<b>全黑時牠會放大招</b>！', s: '🌙 打贏「英雄」以後，挑戰首領時選「夜晚」' });
  if (was === 'n464') return P;
  P.push({ bg: '#b04a1e,#2a1040 72%', t: '首領會掉整套裝備了！', pic: ['獅王烈焰劍', '龍王雷鱗鎧', '鯨皇珍珠冠'].map((n, i) => `<div class="hero h${i % 2}" style="height:auto">${itemIcon(n, 150)}</div>`).join(''),
    p: '7 隻首領，7 套裝備，一共 <b>28 件</b>！<br>題目<b>答對越多</b>，越容易掉下來。', s: '🎁 打開冒險手冊的「首領套裝」，看看還差哪幾件' });
  P.push({ bg: '#c8301a,#1a0a2a 72%', t: '新難度：神話！', pic: `<img class="big" alt="" src="${U('圖鑑/雷霆龍王')}"><i class="fl a">🔥</i><i class="fl b">⚔️</i><i class="fl c">🔥</i>`,
    p: '首領變得<b>超級強</b>，答對也會被反擊！<br>第一次打贏，一定會掉套裝。', s: '🌟 先打贏「傳說」的首領，就能挑戰神話' });
  if (was === 'n463') return P;
  P.push({ bg: '#2a9ab0,#142a5a 72%', t: '寵物都動起來了！', pic: ['風鈴雀', '雷霆龍王', '星粉蛾'].map((n, i) => `<img class="hero h${i % 2}" alt="" style="height:78%;min-width:0;max-width:30%" src="${U('圖鑑/' + n)}">`).join('') + '<i class="fl a">💨</i>',
    p: '會飛的<b>拍翅膀</b>，會游的<b>擺尾巴</b>！<br>騎著寵物轉彎，身體還會跟著<b>傾斜</b>。', s: big ? '🐎 快騎上你的寵物，跑一圈轉個彎看看' : '🐾 快帶你的寵物出去走一走' });
  if (was === 'n462') return P;
  P.push({ bg: '#2f86c9,#142a5a 72%', t: '題目有圖片了！', pic: ['leash', 'sprout', 'waterfall'].map(card).join(''),
    p: '看圖選英文、讀小故事、找出<b>完全寫對</b>的句子，<br>考試會考的新題目都來了！', s: '📚 考前刷題多了「閱讀寫作」，快去試試看' });
  if (was === 'n461') return P;
  P.push({ bg: '#6a4ad0,#141a4a 72%', t: '每天都有新驚喜！', pic: `<img class="big" alt="" src="${U('圖鑑/' + (pn || '晨曦小馬'))}"><i class="fl a">⭐</i><i class="fl b">🦋</i><i class="fl c">🌸</i>`,
    p: '每天換一種<b>新玩法</b>，還有一樣<b>新收藏</b>！<br>答對 15 題，就能拿到發光腳印和小跟班。', s: '🌟 打開冒險手冊的「每日驚喜」，看看今天是什麼' });
  if (was === 'n460') return P;
  const ex = Object.keys(rd('stardust3d-pet-v1').own || {}).filter(n => n !== pn).slice(0, 3), tm = ex.length ? ex : ['跳跳蘿蔔', '壁畫狐', '草露史萊姆'];
  P.push({ bg: '#3aa06a,#1a2f5a 72%', t: '寵物可以去探險了！', pic: tm.map((n, i) => `<img class="hero h${i % 2}" alt="" style="height:78%;min-width:0;max-width:30%" src="${U('圖鑑/' + n)}">`).join('') + '<i class="fl a">🎒</i><i class="fl c">🍀</i>',
    p: '請<b>沒跟著你的寵物</b>去探險，答對 10 題就回來！<br>牠們會帶禮物、紀念品，還有<b>小日記</b>。', s: ex.length ? '📔 一共 36 種紀念品，打開冒險手冊的「寵物」出發！' : pets ? '💛 再交一個新朋友，就能派一隻去探險' : '💛 先到冒險手冊的「寵物」選第一隻' });
  if (was === 'n458') return P;
  P.push({ bg: '#c8871e,#1a2a5a 72%', t: '可以騎寵物了！', pic: `<img class="big" alt="" style="border-radius:22px;border:4px solid #ffe27a;object-fit:cover" src="${U('圖鑑/騎寵物')}">`,
    p: '寵物長成<b>閃亮夥伴</b>，就能騎著牠跑！<br>跑得比平常更快，連<b>迷你首領</b>也能騎。', s: big ? '🐎 帶牠出門，按右下角的「騎上寵物」' : pets ? '🍎 多答對題目、餵星星果，讓牠快快長大' : '💛 先到冒險手冊的「寵物」選第一隻' });
  if (was === 'n457') return P;
  P.push({ bg: '#2f9a8a,#1a1a56 72%', t: '可以孵蛋了！', pic: ['a', 'c', 'b'].map((k, i) => `<div class="hero h${i % 2}" style="height:${i === 1 ? 92 : 68}%">${egg(k, i === 1 ? 2 : 0)}</div>`).join(''),
    p: '打贏魔物會撿到<b>蛋</b>，答對題目，蛋就慢慢裂開！<br>會孵出誰呢？每次都是<b>新夥伴</b>。', s: pets ? '🎁 送你第一顆蛋！打開冒險手冊的「寵物」看看' : '💛 先到冒險手冊的「寵物」選第一隻，就送你一顆蛋' });
  if (was === 'n456') return P;
  P.push({ bg: '#d8801a,#5a1a4a 72%', t: '寵物會上場幫忙了！', pic: `<img class="big" alt="" src="${U('圖鑑/' + (pn || '雷霆龍王'))}"><i class="fl a">🔥</i><i class="fl b">⚡</i><i class="fl c">💧</i>`,
    p: '打魔物時<b>連續答對 3 題</b>，寵物就會跳出來放招！<br>養大一階，學會一招，最後還有<b>專屬絕招</b>。', s: pn ? `💛 打開冒險手冊的「寵物」，看看${pn}的 4 招` : pets ? '💛 打開冒險手冊的「寵物」，選一隻帶著走' : '💛 打開冒險手冊的「寵物」，選你的第一隻' });
  if (was === 'n455') return P;
  if (eng === undefined || +eng > 0) P.push({ bg: '#1f8a6a,#0d3a4a 70%', t: '考試特訓開始！', pic: `<img class="big" alt="" src="${U('圖鑑/霧燈貓頭鷹')}"><i class="fl a">📄</i><i class="fl b">✏️</i><i class="fl c">💯</i>`,
    p: '這幾天打魔物，都會考<b>考卷上的題目</b>。<br>沒考過的先出，全部打敗它們！', s: '📚 冒險手冊的「考前刷題」，可以看你已經練過幾題' });
  if (was === 'n454') return P;
  P.push({ bg: '#2b4fae,#141a4a 70%', t: '月蝕獅王更好找了！', pic: `<img class="ring" alt="" src="${U('魔物技能/月蝕獅王_月蝕光環')}"><img class="big" alt="" src="${U('圖鑑/月蝕獅王')}">`,
    p: '不用找 6 個祕密了，<b>2 個就好</b>！<br>在黑夜森林，跟著金色光柱走。', s: !open ? '🔒 先打贏「英雄」難度的星焰獅王，黑夜森林才會開門' : w ? `🏆 你打贏過牠 ${w} 次，敢再來一次嗎？` : LION.ready() ? '🌘 你已經找到了，牠在巢穴等你！' : `🔍 你現在找到 ${n}／${LION.NEED} 個` });
  if (was === 'n453') return P;
  P.push({ bg: '#2a7fc0,#152a66 72%', t: '答錯了，會告訴你為什麼！', pic: `<img class="big" alt="" src="${U('圖鑑/霧燈貓頭鷹')}"><i class="fl a">✏️</i><i class="fl b">💡</i><i class="fl c">🔤</i>`,
    p: '英文答錯時，會說<b>你選的</b>哪裡不對，<br>還有一張小祕訣，看一下就懂！', s: '📖 冒險手冊多了「🔤 英文小祕訣」，隨時可以看' });
  if (was === 'n452') return P;
  P.push({ bg: '#c0451a,#2a1040 72%', t: '你可以變身成首領！', pic: `<img class="big" alt="" src="${U('圖鑑/' + (sl[0]?.n || '星焰獅王'))}"><i class="fl a">👻</i><i class="fl b">⚡</i><i class="fl c">🔥</i>`,
    p: '打贏同一隻首領 3 次，就能吸收牠的力量。<br>首領戰<b>連續答對 3 題</b>，按「👻 首領變身」！', s: sl.length ? `🎉 你已經學會 ${sl.length} 種了！第一種是「${sl[0].f}」` : '👻 打開冒險手冊的「首領變身」，看看還差幾次' });
  if (was === 'n451') return P;
  P.push({ bg: '#f0a860,#8a3a5a 72%', t: '可以養寵物了！', pic: ['蒲公英綿羊', '雷霆龍王', '企鵝船長'].map((n, i) => `<img class="hero h${i % 2}" style="width:30%;height:82%" alt="" src="${U('圖鑑/' + n)}">`).join(''),
    p: '答對一題，就有一顆星星果 🍎<br>餵牠長大，連 <b>7 隻首領</b>都有迷你版！', s: pets ? `💛 你有 ${pets} 隻夥伴了，一共有 58 種喔！` : '💛 打開冒險手冊的「寵物」，選你的第一隻' });
  if (was === 'n449' || was === 'n450') return P;
  if (eng === undefined || +eng > 0) P.push({ bg: '#5f8ae0,#1a2a66 72%', t: '精神時光屋開門了！', pic: `<img class="big" alt="" src="${U('圖鑑/嵐羽鷹王')}"><i class="fl a">⏳</i><i class="fl b">📚</i><i class="fl c">⚔️</i>`,
    p: '屋子裡過一年，外面只過一下下。<br>選考試範圍、選首領，邊打邊刷題！', s: '⭐ 有經驗和金幣。星落鎮的秘笈書庫旁邊，找發光的大時鐘' });
  P.push({ bg: '#2b4fae,#141a4a 70%', t: '合體技可以打月蝕獅王了！', pic: d.who.map((id, i) => `<img class="hero h${i}" alt="" src="${img(id)}">`).join('<i class="plus">🤝</i>'),
    p: '在黑夜森林打獅王的時候，<br>也能叫夥伴一起放合體技。', s: got ? `✨ 你學會 ${got}／3 招了，快去試試看` : '先在冒險手冊的「🤝 合體技」學會一招' });
  if (was === 'n444') return P;
  P.push({ bg: '#2b4fae,#141a4a 70%', t: '月蝕獅王變強了！', pic: `<img class="ring" alt="" src="${U('魔物技能/月蝕獅王_月蝕光環')}"><img class="big" alt="" src="${U('圖鑑/月蝕獅王')}">`,
    p: '牠的血變多，爪子也更痛了。<br>先補滿血，再去黑夜森林找牠！',
    s: !open ? '🔒 先打贏「英雄」難度的星焰獅王，黑夜森林才會開門' : w ? `🏆 你打贏過牠 ${w} 次，敢再來一次嗎？` : LION.ready() ? '🌘 祕密找到了，牠在巢穴等你！' : `🔍 找到 ${LION.NEED} 個祕密，牠就會出現（現在 ${n}／${LION.NEED}）` });
  P.push({ bg: '#7a3fc0,#2a1660 70%', t: '合體技的新試煉！', pic: d.who.map((id, i) => `<img class="hero h${i}" alt="" src="${img(id)}">`).join('<i class="plus">🤝</i>'),
    p: '兩位夥伴都要 <b>15 級</b>，<br>10 題答對 <b>8 題</b>，就能學會合體技。',
    s: got >= DUOS.length ? '🎉 3 招你全都學會了！' : got ? `✨ 你學會 ${got}／3 招了，學會的不會不見` : duoReady(d) ? '⭐ 你可以挑戰了！打開冒險手冊的「🤝 合體技」' : '💪 ' + d.who.map(id => `${{ sword: '勇者', mage: '法師', knight: '騎士', berserker: '鬥士', assassin: '刺客', archer: '弓手' }[id]} ${lvOf(id)} 級`).join('、') });
  if (eng === undefined || +eng > 0) P.push({ bg: '#1f8a6a,#0d3a4a 70%', t: '墨老的刷題挑戰！', pic: `<img class="big" alt="" src="${U('圖鑑/霧燈貓頭鷹')}"><i class="fl a">A</i><i class="fl b">B</i><i class="fl c">C</i>`,
    p: '考試快到了！選 10、20 或 40 題來練功。<br>答錯沒關係，最後會再考你一次。', s: '💰 每天前 5 回合都有金幣，去秘笈書庫找墨老' });
  P.push({ bg: '#e08a2a,#7a2a1a 72%', t: '抓到 30 多隻搗蛋蟲！', pic: `<img class="big" alt="" src="${U('圖鑑/跳跳蘿蔔')}"><i class="fl a">🐛</i><i class="fl b">🔍</i><i class="fl c">🐛</i>`,
    p: '🛡️ 打贏魔物後，有 2 秒保護<br>🦸 一直換勇者，也不會越玩越卡<br>📶 去過的地圖，沒網路也能玩', s: '遊戲裡的小毛病，都叫「蟲」喔！' });
  return P;
}
const CSS = `#news{position:fixed;inset:0;z-index:220;display:flex;align-items:center;justify-content:center;background:#060a20cc;font-family:"Microsoft JhengHei","PingFang TC",sans-serif;color:#fff;touch-action:manipulation;user-select:none;-webkit-user-select:none}
#news .bx{width:min(760px,94vw);max-height:96vh;overflow:auto;box-sizing:border-box;border-radius:30px;border:5px solid #ffe27a;box-shadow:0 14px 50px #000c;text-align:center;padding:14px 22px 20px;animation:nwIn .35s cubic-bezier(.2,1.5,.5,1)}
#news .tp{display:flex;align-items:center;justify-content:space-between;font:bold 22px inherit;font-weight:900;font-size:22px;color:#ffe27a}#news .tp button{width:52px;height:52px;border:none;border-radius:50%;background:#0005;color:#fff;font-size:24px}
#news .pc{position:relative;height:min(320px,38vh);display:flex;align-items:center;justify-content:center;gap:10px}#news .big{height:100%;max-width:80%;object-fit:contain;position:relative;filter:drop-shadow(0 10px 12px #0007);animation:nwUp 2.6s ease-in-out infinite}
#news .ring{position:absolute;height:112%;mix-blend-mode:screen;animation:nwSpin 24s linear infinite}#news .hero{height:100%;object-fit:contain;filter:drop-shadow(0 8px 10px #0007);animation:nwUp 2.4s ease-in-out infinite}#news .h1{animation-delay:-1.2s}
#news i{font-style:normal}#news .plus{font-size:60px}#news .fl{position:absolute;font-size:54px;font-weight:900;color:#ffe27a;text-shadow:0 4px 0 #0006;animation:nwUp 2s ease-in-out infinite}#news .a{left:12%;top:12%}#news .b{right:12%;top:20%;animation-delay:-.7s}#news .c{left:17%;bottom:6%;animation-delay:-1.3s}
#news h2,#news p,#news .s,#news .ft{position:relative}#news h2{margin:8px 0 6px;font-size:40px;line-height:1.2;font-weight:900;color:#ffe27a;text-shadow:0 3px 0 #0007}#news p{margin:0 0 12px;font-size:25px;line-height:1.5;font-weight:bold}#news p b{color:#ffe27a}#news .s{display:inline-block;padding:8px 20px;border-radius:20px;background:#0006;font-size:20px;font-weight:bold;line-height:1.4}
#news .ft{display:flex;align-items:center;justify-content:space-between;margin-top:16px}#news .ft button{min-width:150px;min-height:60px;border:none;border-radius:30px;font:900 23px "Microsoft JhengHei","PingFang TC",sans-serif;background:linear-gradient(#ffe27a,#f0a020);color:#4a2a00;box-shadow:0 5px 0 #a0600a}#news .ft .bk{background:#fff3;color:#fff;box-shadow:none}#news .dt{font-size:20px;letter-spacing:6px}
@keyframes nwIn{from{transform:scale(.8)}}@keyframes nwUp{50%{transform:translateY(-9px)}}@keyframes nwSpin{to{transform:rotate(360deg)}}
@media (max-height:520px),(max-width:600px){#news .bx{padding:8px 14px 12px}#news .pc{height:30vh}#news h2,#news p,#news .s,#news .ft{position:relative}#news h2{font-size:27px}#news p{font-size:18px}#news .s{font-size:16px}#news .ft button{min-width:110px;min-height:48px;font-size:18px}}
@media (prefers-reduced-motion:reduce){#news *{animation:none!important}}`;

export function show() {
  if (document.getElementById('news')) return; const was = seen() ? rd(KEY).was : rd(KEY).id; mark(was);
  if (!document.getElementById('newsCss')) { const s = document.createElement('style'); s.id = 'newsCss'; s.textContent = CSS; document.head.appendChild(s); }
  const P = pages(was), pause = pauseFn(), el = document.createElement('div'); el.id = 'news'; pause?.(true); let i = 0;
  const end = () => { el.remove(); removeEventListener('keydown', key, true); pause?.(false); }, go = k => { i += k; i >= P.length ? end() : draw(); };
  const key = e => { e.stopPropagation(); if (e.repeat) return; if (e.code === 'Escape') end(); else if (e.code === 'ArrowLeft' && i) go(-1); else if (['ArrowRight', 'Enter', 'Space'].includes(e.code)) { e.preventDefault(); go(1); } };
  const draw = () => { const p = P[i], last = i === P.length - 1;
    el.innerHTML = `<div class="bx" style="background:radial-gradient(circle at 50% 32%,${p.bg})"><div class="tp"><span>📣 星落快報</span><button data-x aria-label="關閉">✕</button></div><div class="pc">${p.pic}</div><h2>${p.t}</h2><p>${p.p}</p><div class="s">${p.s}</div><div class="ft"><button class="bk" data-b style="visibility:${i ? 'visible' : 'hidden'}">◀ 上一則</button><span class="dt">${P.map((_, k) => k === i ? '⭐' : '・').join('')}</span><button data-n>${last ? '出發冒險！' : '下一則 ▶'}</button></div></div>`;
    el.querySelectorAll('img').forEach(m => m.onerror = () => m.remove());   // 沒網路、圖沒存過：只看字
    el.querySelector('[data-x]').onclick = end; el.querySelector('[data-b]').onclick = () => go(-1); el.querySelector('[data-n]').onclick = () => go(1); };
  for (const t of ['pointerdown', 'pointerup', 'click', 'touchstart']) el.addEventListener(t, e => e.stopPropagation());   // 不要點穿到遊戲
  addEventListener('keydown', key, true); draw(); document.body.appendChild(el);
}
export function mount() {
  if (seen()) return; if (!rd('stardust3d-heroes-v1').intro) return mark();   // 第一次玩的人不用看更新
  let ok = 0; const t = setInterval(() => { if (seen()) return clearInterval(t); ok = clear() ? ok + 1 : 0; if (ok >= 2) { clearInterval(t); show(); } }, 1000);   // 比合體技的提示（3 秒）早一步
}
