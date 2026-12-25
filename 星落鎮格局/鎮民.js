// ════════ 星落鎮鎮民：多句對話，和開場故事串在一起（星核、7 片星紋碎片、深淵惡魔、6 位勇者） ════════
// - 沒有商店的 NPC：按 E 對話，一句一句往下翻
// - 有商店的 NPC（鐵叔、岩爺、薄荷、星眠、小麥）：E 照舊開商店，旁邊多一顆「💬 聊天」（T 鍵）
// - 最後一頁接上原本的台詞（碎片.js 加在 line 裡的線索、暗號按鈕都保留）
// - 台詞會依「目前的勇者」改變（stardust3d-heroes-v1 的 cur）
import { fragCount } from '../資料/主線故事.js';
const G = window.__G;
const { NPCS, P, TICKS } = G;

const cur = () => { try { return (JSON.parse(localStorage.getItem('stardust3d-heroes-v1')) || {}).cur || 'sword'; } catch { return 'sword'; } };
const HNAME = { sword: '晨', mage: '瑠星', knight: '雷恩', assassin: '夜', archer: '颯', berserker: '焰牙' };
const you = () => HNAME[cur()] || '勇者';
const FP = () => { try { return JSON.parse(localStorage.getItem('stardust3d-forest-v1')) || {}; } catch { return {}; } };   // 迷霧森林進度
const news = (boss, frag, none) => { const f = FP(); return f.frag && frag ? [frag] : f.boss && boss ? [boss] : none ? [none] : []; };

// 每位 NPC 的故事台詞：陣列＝依序翻頁；函式＝依目前勇者產生
const STORY = {
  '鎮長・星語婆婆': () => [
    ...news('聽說你打倒了星焰獅王！整個星落鎮都在講這件事呢。', '你找回了森林裡的星紋碎片！婆婆看見北邊的天空，多了一顆星星在發亮。'),
    `${you()}，你來了。星核最後的光選中了你們六個孩子，這件事，婆婆一直記在心裡。`,
    '很久以前，天上的「星核」照亮整個世界。有了它的光，花會開、麥會長，大家學過的東西也不會忘記。',
    '可是三年前的一個晚上，深淵惡魔從地底醒來，把星核打碎了。星核變成 <b>7 片星紋碎片</b>，掉到世界的 7 個地方。',
    '你看天上，星星一天比一天暗……星光全部熄滅之前，一定要把碎片找回來。',
    '從<b>北門</b>出去是晨星草原，從<b>西門</b>出去是迷霧森林。聽說森林深處的星焰獅王，正守著一片碎片。',
    '答對題目，就是讓星光變強的方法。去吧，星落鎮會一直在這裡等你回來。',
  ],
  '武器商・鐵叔': () => cur() === 'sword' ? [
    '晨！你這小子，又跑去哪裡冒險啦？',
    '還記得嗎？你小時候在勇者之泉撿到那塊會發光的劍柄，抱著它睡了整整三天。',
    '我那時候就知道……你總有一天會拿起真正的劍。',
    '我店裡的武器，都是用墜落的<b>星鐵</b>打的。等你存夠金幣，就來挑一把吧！',
  ] : [
    `你就是星核選中的${you()}吧？我們家晨那孩子，也是其中一個喔。`,
    '星星墜落那晚，天上掉下好多會發光的<b>星鐵</b>。我花了一千個夜晚，才把它們打成這些武器。',
    '好武器配好勇者。金幣不夠的話，去野外打魔物、開寶箱，很快就存到了！',
  ],
  '鍛造師傅・岩爺': () => [
    ...news('哼，你打倒獅王了？那顆焰心要是到手了，記得拿來給老夫看看！'),
    '哼，又是來找我打裝備的小鬼嗎？',
    '野外的魔物身上，會掉出各種<b>材料</b>：草藥、狼牙、強化石……帶回來，我幫你敲成更強的裝備。',
    '傳說迷霧森林的星焰獅王，身上有一顆永遠不會熄滅的<b>焰心</b>。要是拿得到……嘿嘿，我就能打出一把了不起的劍。',
  ],
  '市集・小麥': [
    '歡迎光臨！今天的星星餅乾剛出爐喔！',
    '自從星星變暗，田裡的麥子長得好慢……我好想念以前金黃色的麥田。',
    '打魔物撿到用不到的材料，可以拿來市集賣給我，換一點金幣喔！',
  ],
  '藥水店・薄荷': () => [
    ...(FP().fq?.mush?.s === 'done' ? ['小苔說菇採到了？謝謝你陪她！那孩子算數總是算不清楚，有你幫忙真好。'] : FP().fq?.mush?.s ? ['我妹妹小苔在迷霧森林的泉水邊採菇，你有遇到她嗎？'] : []),
    '你好呀！我是薄荷，藥草園是我照顧的。',
    '星光變暗以後，藥草也跟著沒精神……還好我找到一種沾了<b>星露</b>的草，做成的藥水特別有效！',
    '去打首領之前，記得帶幾瓶藥水。戰鬥中按「🧪」就能喝，不會浪費題目喔。',
  ],
  '旅店老闆・星眠': () => [
    ...(FP().fq?.path?.s === 'done' ? ['霧生回來了！還背著那個破破的旅行背包，哈哈。', '他說你沿著發光石頭幫他找回來的……現在在樓上睡得好熟呢。謝謝你，勇者。'] : FP().fq?.lamp?.s === 'done' ? ['霧生平安！？太好了……我一直幫他留著房間呢。謝謝你，勇者。'] : []),
    '歡迎來到星眠旅店，累了就進來休息吧。',
    '以前這裡每天都住滿旅人。深淵惡魔醒來以後，大家都不敢出遠門了……',
    '你們這些勇者，是旅店最重要的客人。住一晚，HP 就會全部回滿喔。',
  ],
  '稀有商人・夜鴉': () => [
    cur() === 'assassin' ? '……孩子，你終於來了。' : '嘿嘿……被星核選中的勇者，居然會來找我這個怪人？',
    '我走過很多地方，看過很多東西。深淵惡魔……它其實<b>不是</b>一開始就那麼可怕的。',
    cur() === 'assassin' ? '你的身世，總有一天我會告訴你。但不是現在。' : '別問我怎麼知道的。時候到了，你自然會明白。',
    // v354：找到第 1 片碎片以後才多說的話（只給懸念，不說是誰）
    ...(fragCount() < 1 ? [] : cur() === 'assassin' ? ['孩子，你的眼睛，跟我一位老朋友好像。', '他總是走在大家最前面，因為他知道大家怕黑。', '等碎片找齊了，我就告訴你家人的故事。'] : ['深藍斗篷？嘿嘿，好久沒聽人提起了。', '那個人說要請我吃星星餅乾，我還在等呢。']),
    '咕咕的羽毛、天上掉下來的流星碎晶……我的稀有商店什麼都有。按「🦉 稀有商店」看看吧，嘿嘿。',
  ],
  '秘笈書庫・墨老': () => [
    ...(FP().beaten ? ['在森林裡遇到墨白了嗎？那孩子是老夫的學生，算爺則是老夫年輕時的朋友。'] : []),
    cur() === 'mage' ? '瑠星啊，今晚也記得數星星。你是第一個發現天上少了星星的人，為師很驕傲。' : '年輕人，你可知道星核的光，為什麼能讓人記住學過的東西？',
    '因為<b>知識就是光</b>。每答對一題，你心裡的星光就亮一分，打倒魔物的力量就是從這裡來的。',
    '答錯的題目不要怕，來書庫和老夫一起<b>複習</b>。書架上還有古代勇者的<b>秘笈</b>，學會了就永遠是你的。',
  ],
  '守衛隊長・葛隆': () => [
    '站住！……喔，是勇者啊，失禮了。',
    cur() === 'knight' ? '雷恩！星星墜落那晚，你一個人守住城門到天亮，整個守衛隊都以你為榮！' : '星星墜落那晚，我們最年輕的騎士雷恩，一個人守住這道城門到天亮。',
    '從北門出去是<b>晨星草原</b>。草原上的魔物不算太強，很適合剛開始冒險的勇者。',
    '魔物只看得到前面。從背後慢慢走過去，就可以<b>先攻</b>！記住了嗎？',
  ],
  '西門衛兵・阿松': () => [
    ...news('你真的打倒獅王了！？我要寫信告訴阿杉哥！', '森林裡的霧好像淡了一點……是你把碎片帶回來了吧？', '獵人阿杉是我哥哥，在森林入口等你。有什麼不懂就問他吧。'),
    '你要去迷霧森林？那裡的霧很濃，小心不要迷路。',
    '森林深處的<b>獅王巢穴</b>，住著星焰獅王。它守著一片星紋碎片，誰都靠近不了。',
    '聽獵人阿杉說，要先打倒森林裡 <b>4 隻魔物</b>，證明自己的實力，獅王才會出來應戰。',
    '受傷了就回鎮上的星眠旅店休息，或是去藥草園買藥水。祝你平安回來！',
  ],
};

// ── 對話框 ──
const css = document.createElement('style');
css.textContent = `
#talk{position:fixed;left:16px;bottom:24px;width:min(720px,calc(100vw - 310px));z-index:190;display:none;background:linear-gradient(#1a3a5cf2,#12283ff2);border:3px solid #c9a227;border-radius:18px;padding:14px 20px 12px;color:#fff;font-family:'Microsoft JhengHei','PingFang TC',sans-serif;box-shadow:0 8px 30px #000a;cursor:pointer}
#talk .nm{display:inline-block;margin:-30px 0 6px -6px;padding:3px 14px;border-radius:12px;background:#c9a227;color:#2a1a00;font-weight:900;font-size:16px;letter-spacing:1px}
#talk .tx{font-size:18px;line-height:1.65;min-height:58px}
#talk .tx b{color:#ffe27a}
#talk .nx{text-align:right;font-size:13.5px;color:#9ac8ff;margin-top:4px}
@media (max-height:520px){
#talk{left:12px;bottom:10px;width:min(560px,calc(100vw - 290px));padding:10px 14px 8px;border-radius:14px}
#talk .nm{margin:-22px 0 4px -4px;font-size:14px;padding:2px 10px}
#talk .tx{font-size:16px;line-height:1.5;min-height:0}
#talk .nx{font-size:12.5px;margin-top:2px}
}
/* v342 平板：和 #dlg 同一套大小與位置（內文 23、名字 25、提示 17）；手機不變 */
@media (min-width:700px) and (min-height:560px){
#talk{box-sizing:border-box;left:50%;transform:translateX(-50%);bottom:186px;width:min(800px,calc(100vw - 150px));padding:18px 24px 14px}
#talk .nm{font-size:25px;margin:-42px 0 8px -6px}
#talk .tx{font-size:23px;line-height:1.6}
#talk .nx{font-size:17px}
#talk .fbtn,#dlg .fbtn{font-size:21px;padding:10px 18px}
}
#talkBtn{position:fixed;right:150px;bottom:96px;z-index:60;display:none;padding:12px 18px;border-radius:24px;border:2px solid #c9a227;background:#1a3a5cee;color:#ffe27a;font:900 16px 'Microsoft JhengHei',sans-serif;cursor:pointer;box-shadow:0 4px 14px #0008}
@media (max-height:520px){#talkBtn{right:120px;bottom:80px;padding:9px 14px;font-size:14.5px}}
`;
document.head.appendChild(css);
const box = document.createElement('div'); box.id = 'talk'; document.body.appendChild(box);
const btn = document.createElement('button'); btn.id = 'talkBtn'; btn.textContent = '💬 聊天（T）'; document.body.appendChild(btn);

let T = null;   // { npc, pages, i }
function pagesOf(n) {
  const q = window.__TQ?.pages(n.name);   // 村民小任務（任務.js）優先
  if (q?.only) return q.pages;
  const s = STORY[n.name]; const list = [...(q?.pages || []), ...(typeof s === 'function' ? s() : (s || []))];
  const extra = (n.line || '').split('<br>').slice(1).join('<br>');   // 碎片.js 加上去的線索／暗號按鈕
  if (extra) list.push(extra);
  return list.length ? list : [n.line];
}
function show() { const { npc, pages, i } = T;
  box.innerHTML = `<div class="nm">${npc.name}</div><div class="tx">${pages[i]}</div><div class="nx">${i < pages.length - 1 ? `▶ 下一句（${i + 1}/${pages.length}）` : '✔ 結束對話'}</div>`;
  box.style.display = 'block'; }
function talk(n) {
  if (T && T.npc === n) { if (++T.i >= T.pages.length) { end(); dispatchEvent(new CustomEvent('talkdone', { detail: n.name })); return; } return show(); }   // talkdone：新手引導用
  document.getElementById('dlg').style.display = 'none';
  T = { npc: n, pages: pagesOf(n), i: 0 }; show();
}
function end() { T = null; box.style.display = 'none'; }
box.addEventListener('click', e => { if (e.target.closest('button')) return; if (T) talk(T.npc); });   // 點對話框翻頁（暗號按鈕照常可按）

// 沒有商店的 NPC：E 鍵就是對話；有商店的：另外顯示「聊天」鈕
const talkers = new Set();
(function hook(n = 0) {
  if (NPCS.length < 7 && n < 50) return setTimeout(() => hook(n + 1), 200);
  setTimeout(() => NPCS.forEach(q => { if (!STORY[q.name]) return; talkers.add(q); if (!q.act) { q.act = q.__talk = () => talk(q); q.btn = '💬 對話'; }
    else if (!q.__shopAct) {   // 有商店的 NPC：頭上有 ❗／⭐ 或正在對話時，E 鍵先講任務；講完才開店
      q.__shopAct = q.act; q.__shopBtn = q.btn;
      q.act = () => (T && T.npc === q) || window.__TQ?.pending(q.name) ? talk(q) : q.__shopAct();
    } }), 1500);   // 等商店模組先掛好自己的 act
})();
let nearNpc = null, tk = 0;
TICKS.push(() => {
  if (T && Math.hypot(T.npc.x - P.x, T.npc.z - P.z) > 5) end();
  // 有商店的村民：按鈕文字每一格都更新（走到面前立刻變成「❗ 任務／⭐ 回報」，不會慢一拍）
  for (const q of talkers) if (q.__shopAct && Math.abs(q.x - P.x) < 6 && Math.abs(q.z - P.z) < 6) {
    const qp = (T && T.npc === q) || window.__TQ?.pending(q.name);
    const rdy = qp && Object.entries(window.__TQ?.Q || {}).some(([id, x]) => x.npc === q.name && window.__TQ.S[id]?.s === 'ready') || qp && window.__VQ?.mark(q.name) === 3;
    q.btn = T && T.npc === q ? '▶ 繼續' : rdy ? '⭐ 回報' : qp ? '❗ 任務' : q.__shopBtn; q.__qp = qp; }
  if (++tk % 6) return;
  nearNpc = null; let best = 3.6;
  for (const q of talkers) { const d = Math.hypot(q.x - P.x, q.z - P.z); if (d < best) { best = d; nearNpc = q; } }
  const pick = document.getElementById('craftPick'), pickOpen = pick && getComputedStyle(pick).display !== 'none';
  btn.style.display = nearNpc && nearNpc.__shopAct && !T && !pickOpen ? 'block' : 'none';
  if (btn.style.display === 'block') {   // 排在主按鈕（E）的左邊，不會疊在一起
    const ar = document.getElementById('act')?.getBoundingClientRect();
    if (ar && ar.width) { btn.style.right = Math.round(innerWidth - ar.left + 10) + 'px'; btn.style.bottom = Math.round(innerHeight - ar.bottom + (ar.height - btn.offsetHeight) / 2) + 'px'; }
  }
  if (nearNpc) btn.textContent = nearNpc.__qp ? nearNpc.__shopBtn.replace(/（.*）/, '') + '（T）' : '💬 聊天（T）';
});
const side = () => nearNpc && (nearNpc.__qp && !T ? nearNpc.__shopAct() : talk(nearNpc));   // 有任務時，側邊按鈕改成開店
btn.onclick = side;
addEventListener('keydown', e => {
  if (e.code === 'KeyT' && nearNpc && !e.repeat && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName)) side();
  if (e.code === 'Escape' && T) { end(); }
});
window.__TALK = { talk, STORY, end };   // 測試用
