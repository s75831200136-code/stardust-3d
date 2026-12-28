// ════════ 📖 星星的故事（v351 起）：主線故事文字＋播放框＋冒險手冊頁 ════════
// 每張地圖三段：a 剛到（第一次和村民說話前）、b 打倒首領後（結算畫面關掉才出現）、f 拿到碎片時；兩座城鎮：a 剛到、d 任務完成後
// - 進度不另外記：直接讀各地圖原本的存檔（boss／frag／q），所以以前打完的一打開手冊就能補看，不動任何舊進度
// - 存檔 stardust3d-story-v1 = { seen:{段落:1}, known:{段落:1} }：seen＝看過或跳過；known＝打開過「星星的故事」頁（紅點用）
// - 沒照順序玩也讀得通：每一段都不能假設孩子看過別段；每句 25 字以內
import { busy } from './星門傳送.js';
const K = 'stardust3d-story-v1';
const raw = k => { try { return localStorage.getItem(k) || ''; } catch { return ''; } };
const rd = k => { try { return JSON.parse(raw(k)) || {}; } catch { return {}; } };
const put = s => { try { localStorage.setItem(K, JSON.stringify(s)); } catch {} };

export const FRAG_KEYS = ['stardust3d-meadow', 'stardust3d-forest-v1', 'stardust3d-valley', 'stardust3d-ruins', 'stardust3d-thunder', 'stardust3d-shore'];
export const fragCount = () => FRAG_KEYS.filter(k => rd(k).frag).length;

const ME = '📖 星星的故事', MEM = '✨ 碎片裡的記憶';
export const CH = [
  { id: 'start', ic: '🌌', n: '星核碎掉的那一晚', segs: { s: { t: '開場', who: ME, L: [
    '天空中有一顆守護世界的「星核」。',
    '它記得每個人學會的每一件事。',
    '三年前的一個晚上，<b>深淵惡魔</b>打碎了星核。',
    '星核變成 <b>7 片星紋碎片</b>，掉到 7 個地方。',
    '星核用最後的光，選中了 6 位勇者。',
    '去找回 7 片碎片，讓星核重新發光吧！'] } } },
  { id: 'meadow', key: 'stardust3d-meadow', ic: '🌾', n: '晨星草原', hint: '星落鎮北門外的大草原', segs: {
    a: { t: '剛到草原', who: ME, L: [
      '三年前的一個晚上，一道星光掉在這片草原。',
      '從那天起，<b>古樹守衛</b>就變得好兇。',
      '連蝴蝶飛過，它都大喊：「不准踩草！」'] },
    b: { t: '古樹守衛的心裡話', who: '🌳 古樹守衛', L: [
      '咦？我剛剛是不是很兇？對不起……',
      '碎片會讓心裡的擔心，變大一百倍。',
      '我怕草原受傷，結果把客人都趕跑了。',
      '我還是小樹苗時，有個披深藍斗篷的人種下我。',
      '🧭 我的樹根感覺到，西邊的森林在發抖。'] },
    f: { t: '碎片裡的記憶', who: MEM, name: '它每天早上都會出現，早起才看得到。', L: [
      '光裡有一雙手，把小樹苗種進土裡。',
      '披深藍斗篷的人說：「慢慢長，不要急。」'] } } },
  { id: 'forest', key: 'stardust3d-forest-v1', ic: '🌲', n: '迷霧森林', hint: '星落鎮西門外，霧很濃的地方', segs: {
    a: { t: '剛到森林', who: ME, L: [
      '碎片掉進森林以後，霧就沒有散過。',
      '每天晚上，最深處都會傳來大吼聲。',
      '「吼！一隻、兩隻……」咦，是誰在數數呀？'] },
    b: { t: '星焰獅王的心裡話', who: '🦁 星焰獅王', L: [
      '霧好濃，我怕小動物走丟，每晚大吼點名。',
      '碎片讓我越來越擔心，我就越吼越大聲。',
      '結果大家都躲起來，我更沒辦法點名了！',
      '以前有個披深藍斗篷的人，會提燈帶大家回家。',
      '🧭 霧淡的時候，看得到遠方的山谷。'] },
    f: { t: '碎片裡的記憶', who: MEM, name: '它一來，黑夜就準備回家睡覺。', L: [
      '光裡有一盞小燈，在霧裡慢慢往前走。',
      '披深藍斗篷的人說：「跟著光，就不會迷路。」'] } } },
  { id: 'valley', key: 'stardust3d-valley', ic: '⛰️', n: '風鳴山谷', hint: '有吊橋和風車的山谷', segs: {
    a: { t: '剛到山谷', who: ME, L: [
      '這裡本來就常吹風，三年前忽然變得好大！',
      '聽說<b>嵐羽鷹王</b>一直對著天空搧翅膀。',
      '牠是在生氣，還是在打掃天空呢？'] },
    b: { t: '嵐羽鷹王的心裡話', who: '🦅 嵐羽鷹王', L: [
      '三年前碎片掉下來，我好怕又砸到人。',
      '碎片讓我越想越怕，只好一直搧、一直搧。',
      '天空沒有變乾淨，你的頭髮倒是全亂了。',
      '很久以前，披深藍斗篷的人在這裡望著地底。',
      '🧭 一根羽毛飄起來，往北邊的古城飛去。'] },
    f: { t: '碎片裡的記憶', who: MEM, name: '它從東邊來，走路沒有聲音。', L: [
      '光裡的人站在山頂，深藍斗篷一直飄。',
      '他望著很深的地底說：「總要有人去。」'] } } },
  { id: 'ruins', key: 'stardust3d-ruins', ic: '🏛️', n: '星落遺跡', hint: '山谷北邊的古城', segs: {
    a: { t: '剛到遺跡', who: ME, L: [
      '一千年前，觀星族在這座古城看星星。',
      '現在城裡空空的，落星石卻一閃一閃。',
      '它好像在跟神殿頂上的誰說話……'] },
    b: { t: '星核巨像的心裡話', who: '🗿 星核巨像', L: [
      '通……過！啊，這句話我忘了好久。',
      '碎片讓我好怕壞人進來，就一直出難題。',
      '告訴你一個祕密：星核<b>以前也碎過一次</b>。',
      '一千年前，是披深藍斗篷的人把它修好的。',
      '🧭 石語城裡，有人看得懂古老的文字。'] },
    f: { t: '碎片裡的記憶', who: MEM, name: '披深藍斗篷的人，名字一共有兩個字。', L: [
      '光裡攤開一張一千年前的星圖。',
      '圖上有 7 個點，就是這次碎片掉下的地方！'] } } },
  { id: 'shiyu', key: 'stardust3d-shiyu', ic: '📚', n: '石語城', hint: '遺跡西邊的學者之城', segs: {
    a: { t: '剛到石語城', who: ME, L: [
      '石語城的人，把重要的事都刻在石頭上。',
      '紙會破，人會忘記，石頭可以記很久。',
      '不過刻錯一個字，就要換一塊石頭了！'] },
    d: { t: '石碑的最後一行字', who: '📜 古老的石碑', L: [
      '石碑說：「碎片會掉在以前掉過的地方。」',
      '所以很久以前刻的線索，今天還能用！',
      '最下面還有一行小小的字……',
      '「有一個人走進地底，還沒有回來。」',
      '🧭 很多山、一直打雷的地方，是雷光高原！'] } } },
  { id: 'thunder', key: 'stardust3d-thunder', ic: '⚡', n: '雷光高原', hint: '石語城北邊，一直打雷的高山', segs: {
    a: { t: '剛到高原', who: ME, L: [
      '高原上的雷聲，聽起來很像有人在打呼。',
      '原來是<b>雷霆龍王</b>。可是牠最近都睡不好。',
      '只要有人走近，牠就馬上睜開一隻眼睛。'] },
    b: { t: '雷霆龍王的心裡話', who: '🐲 雷霆龍王', L: [
      '哈啊……對不起，我三年沒有睡飽了。',
      '我怕閃電打到人，碎片讓我擔心得睡不好。',
      '所以誰走過來，我就想把誰趕回家。',
      '披深藍斗篷的人說過：「你守天空，我守地底。」',
      '🧭 雲的盡頭有一條亮亮的線，那是海。'] },
    f: { t: '碎片裡的記憶', who: MEM, name: '公雞一看到它，就會大聲唱歌。', L: [
      '光裡有個披深藍斗篷的人，向大龍揮揮手。',
      '他說：「等我回來，再聽你打呼。」'] } } },
  { id: 'shore', key: 'stardust3d-shore', ic: '🏖️', n: '星砂海岸', hint: '雷光高原東邊的大海', segs: {
    a: { t: '剛到海岸', who: ME, L: [
      '晚上的沙灘，亮得像鋪了一地的星星。',
      '海裡的<b>星潮鯨皇</b>，背上也有好多星星。',
      '可是牠把星星護在背上，誰都不准碰。'] },
    b: { t: '星潮鯨皇的心裡話', who: '🐋 星潮鯨皇', L: [
      '唉唷，我的腰！背這麼多星星真的好重。',
      '碎片讓我好怕星星不見，一顆也不敢放下。',
      '以前有個披深藍斗篷的人，劍斷成兩半。',
      '劍刃沉在海底，劍柄聽說掉進一座噴泉裡。',
      '🧭 東邊的潮汐港，也有人在找海裡的碎片。'] },
    f: { t: '碎片裡的記憶', who: MEM, name: '一天裡，它最早來上班。', L: [
      '光裡有半把劍，輕輕沉進深藍色的海。',
      '有人小聲說：「等天亮，我就回家。」'] } } },
  { id: 'harbor', key: 'stardust3d-harbor', ic: '⚓', n: '潮汐港', hint: '星砂海岸東邊，有燈塔的大港口', segs: {
    a: { t: '剛到潮汐港', who: ME, L: [
      '潮汐港的船，來自很多不同的國家。',
      '大家都在找碎片，卻都說：「不告訴你！」',
      '你看，他們連吃烤魚都坐得好遠。'] },
    d: { t: '三條線索合起來', who: ME, L: [
      '三條線索拼起來，答案是<b>深藍海溝</b>。',
      '最後一片碎片，就在很深很深的地方。',
      '奇怪，海溝底下怎麼也有星星？',
      '還有一座神殿，好像蓋在天上。',
      '🧭 那裡好像有誰，一直在等人來。'] } } },
];
const LAST = { ic: '❔', n: '最後一片碎片', line: '海溝底下，有人一直在等。他會是誰呢？' };
const READY = new Set(['start', 'meadow', 'forest', 'valley', 'ruins', 'shiyu', 'thunder', 'shore', 'harbor']);   // 已經放進遊戲的章節（一批一批打開）

// ── 哪些段落可以看：讀各地圖存檔 ──
const DONE_Q = { shiyu: q => q?.dec === 'done', harbor: q => q?.chart === 'done' };
export function open(c, s, d = c.key ? rd(c.key) : {}) {
  if (!READY.has(c.id)) return false;
  if (s === 's') return true;
  if (s === 'a') return !!Object.keys(d).length || !!rd(K).seen?.[c.id + s];
  if (s === 'b') return !!d.boss;
  if (s === 'f') return !!d.frag;
  return !!DONE_Q[c.id]?.(d.q);
}
const openIds = () => CH.flatMap(c => { const d = c.key ? rd(c.key) : {}; return Object.keys(c.segs).filter(s => open(c, s, d)).map(s => c.id + s); });
const mark = id => { const s = rd(K); (s.seen ||= {})[id] = 1; (s.known ||= {})[id] = 1; put(s); };
export const hasNew = () => { const s = rd(K); return openIds().some(id => id !== 'starts' && id !== hold && !s.seen?.[id] && !s.known?.[id]); };
let hold = '';   // 等一下會自動播的「剛到」那段，先不亮紅點

// ── 播放框：和對話框同大小（平板內文 23px）；點一下看下一句，右上「跳過」 ──
const CSS = `
#stBox{position:fixed;inset:0;z-index:120;display:none;background:#050a1e66;font-family:"Microsoft JhengHei","PingFang TC",sans-serif;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#stBox .in{position:absolute;left:50%;transform:translateX(-50%);bottom:120px;width:min(640px,88vw);box-sizing:border-box;padding:14px 18px;border-radius:16px;border:3px solid #9ac8ff;background:linear-gradient(#1c2c66f5,#0e1a40f5);color:#fff;font-size:18px;line-height:1.6;box-shadow:0 0 26px #7cc8ff66}
#stBox .hd{display:flex;align-items:center;gap:10px;margin-bottom:6px}
#stBox .hd b{flex:1;color:#ffe27a;font-size:19px}
#stBox .hd button{min-height:44px;padding:6px 16px;border-radius:14px;border:2px solid #c9a227;background:#0008;color:#ffe27a;font:bold 16px "Microsoft JhengHei",sans-serif;cursor:pointer}
#stBox .tx{min-height:3.2em}#stBox .tx b{color:#ffe27a}
#stBox .nx{text-align:right;color:#9ac8ff;font-size:14px}
@media (min-width:700px) and (min-height:560px){#stBox .in{width:min(800px,calc(100vw - 150px));bottom:186px;padding:16px 24px;font-size:23px}#stBox .hd b{font-size:25px}#stBox .nx{font-size:17px}#stBox .hd button{font-size:18px}}
@media (max-height:520px){#stBox .in{bottom:12px;padding:8px 16px}#stBox .tx{min-height:0}}`;
let el = null, cur = null;
const showing = () => !!cur;
function draw() { const { g, L, i } = cur;
  el.querySelector('.hd b').innerHTML = g.who; el.querySelector('.tx').innerHTML = L[i];
  el.querySelector('.nx').textContent = i < L.length - 1 ? `▶ 點一下，看下一句（${i + 1}/${L.length}）` : '✔ 看完了，點一下繼續'; }
function finish() { if (!cur) return; const c = cur; cur = null; el.style.display = 'none'; mark(c.id); c.done?.(); dot(); }
const next = () => { if (!cur) return; if (performance.now() - cur.t < 250) return; cur.t = performance.now(); if (++cur.i >= cur.L.length) finish(); else draw(); };
export function play(cid, s, done) {
  const c = CH.find(x => x.id === cid), g = c?.segs[s]; if (!g || cur) return false;
  if (!el) { const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    el = document.createElement('div'); el.id = 'stBox'; el.innerHTML = '<div class="in"><div class="hd"><b></b><button>跳過 ▶▶</button></div><div class="tx"></div><div class="nx"></div></div>'; document.body.appendChild(el);
    for (const n of ['pointerdown', 'touchstart', 'mousedown']) el.addEventListener(n, e => e.stopPropagation());
    el.addEventListener('click', e => { e.stopPropagation(); e.target.closest('button') ? finish() : next(); });
    addEventListener('keydown', e => { if (!cur) return; e.stopImmediatePropagation(); e.preventDefault(); if (e.repeat) return; if (e.code === 'Escape') finish(); else if (/^(KeyE|Enter|Space|NumpadEnter)$/.test(e.code)) next(); }, true); }
  cur = { id: cid + s, g, L: g.name ? [...g.L, `🧩 名字提示：<b>${g.name}</b>`] : g.L, i: 0, done, t: performance.now() };
  draw(); el.style.display = 'block'; return true;
}

// ── 地圖掛載：pause(v) 暫停地圖、free() 現在能不能播（沒有戰鬥、對話、其他視窗） ──
export function mount({ place, pause, free }) {
  window.__PAUSE = pause;   // v381：背包打開時也用同一個暫停
  const c = CH.find(x => x.id === place); if (!c || !READY.has(place)) return;
  const flags = d => ({ b: !!d.boss, f: !!d.frag, d: !!DONE_Q[place]?.(d.q) }), seen = id => rd(K).seen?.[place + id];
  let last = raw(c.key), had = flags(rd(c.key)), queue = [], calm = 0;
  let first = !seen('a') && !had.b && !had.f && !had.d; if (first) hold = place + 'a';
  const run = (s, done) => { pause(true); if (!play(place, s, () => { pause(false); done?.(); })) pause(false); };
  // 第一次和村民說話：先播「剛到」那段，再接回原本的對話。回傳 true＝先不要開對話
  window.__STORY = { arrive(go) { if (!first || showing()) return false; first = false; run('a', () => { hold = ''; go(); }); return true; } };
  setInterval(() => {
    const now = raw(c.key);
    if (now !== last) { last = now; const f = flags(rd(c.key)); for (const s of ['b', 'f', 'd']) if (f[s] && !had[s] && c.segs[s] && !seen(s)) queue.push(s); had = f; }   // 只有「這次玩的時候」新完成的才自動播，以前完成的到手冊補看
    if (!queue.length) { calm = 0; return; }
    calm = free() && !showing() && !busy() ? calm + 1 : 0;
    if (calm >= 10) { calm = 0; run(queue.shift()); }   // 連續 5 秒沒有戰鬥、結算、對話、掉落卡片才播
  }, 500);
}

// ── 冒險手冊的一頁 ──
export function page() {
  const S = rd(K), n = fragCount(), row = (ic, name, body, tag) => `<div class="q"><div class="n"><b>${ic} ${name}</b>${body}</div>${tag}</div>`;
  let h = `<div class="sum">📖 星紋碎片 <b>${n} / 7</b>・點「看故事」就能看，看過的也能再看一次；不用照順序</div>`;
  for (const c of CH) { const d = c.key ? rd(c.key) : {}, ids = Object.keys(c.segs), ok = ids.filter(s => open(c, s, d));
    if (!READY.has(c.id)) { h += row('🔒', c.n, '<small>這一章的故事還在寫，很快就能看了</small>', ''); continue; }
    if (!ok.length) { h += row('❔', c.n, `<small>提示：${c.hint}</small>`, '<span class="tag t-none">還沒去過</span>'); continue; }
    h += `<div class="q"><div class="n"><b>${c.ic} ${c.n}</b><div class="stR">${ids.map(s => { const g = c.segs[s], o = ok.includes(s), see = S.seen?.[c.id + s];
      return o ? `<button class="stB ${see || c.id === 'start' ? '' : 'new'}" data-st="${c.id}|${s}">${see || c.id === 'start' ? '🔁' : '▶ 看故事：'} ${g.t}</button>` : `<span class="stN">❔ ${s === 'b' ? '打贏首領後就能看' : s === 'f' ? '找到星紋碎片後就能看' : '完成城裡的任務後就能看'}</span>`; }).join('')}</div></div></div>`; }
  // 🧩 名字拼圖：六片碎片各給一個提示；六個都有了也不公布答案
  const N = CH.filter(c => c.segs.f), got = N.filter(c => open(c, 'f')).length;
  h += `<div class="q"><div class="n"><b>🧩 披深藍斗篷的人，叫什麼名字？（${got} / ${N.length}）</b><div class="stH">${N.map(c => open(c, 'f') ? `<span class="on">${c.ic} ${c.segs.f.name}</span>` : `<span>❔ 找到${c.n}的星紋碎片，就會出現提示</span>`).join('')}</div>${got === N.length ? '<small>六個提示都找到了！你猜到了嗎？先放在心裡，最後一片會告訴你。</small>' : ''}</div></div>`;
  return `<div class="stP">` + h + row(LAST.ic, LAST.n, `<small>${LAST.line}</small>`, '<span class="tag t-none">之後的故事</span>') + '</div>';
}
export const PAGE_CSS = `#book .stP .sum{font-size:18px}#book .stP .q .n b{font-size:20px}#book .stP .q .n small{font-size:18px;line-height:1.5}#book .stP .tag{font-size:16px}#book .stR{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px;align-items:center}#book .stB{min-height:44px;padding:6px 16px;border-radius:14px;border:2px solid #c9a227;background:#fff;color:#4a2a00;font:bold 18px "Microsoft JhengHei",sans-serif;cursor:pointer}#book .stB.new{background:#ffe27a;border-color:#c53030}#book .stH{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:6px;margin:6px 0}#book .stH span{font-size:18px;line-height:1.5;padding:6px 12px;border-radius:12px;background:#0000000d;color:#7a5a30}#book .stH .on{background:#fff3c4;color:#4a2a00;font-weight:bold}#book .stN{font-size:17px;color:#7a5a30;padding:6px 4px}
.stDot{position:absolute;right:-5px;top:-5px;width:14px;height:14px;border-radius:50%;background:#e02020;border:2px solid #fff;box-sizing:border-box;pointer-events:none}`;
export function known() { const s = rd(K); s.known ||= {}; openIds().forEach(id => s.known[id] = 1); put(s); dot(); }   // 打開過故事頁：紅點熄掉，沒看的那顆按鈕仍是黃色
// 手冊按鈕上的小紅點
let btn = null;
let more = null; export const moreDot = f => { more = f; dot(); };   // v426：合體技試煉開放也亮紅點
function dot() { if (!btn) return; const on = hasNew() || !!more?.(); let d = btn.querySelector('.stDot'); if (on && !d) { d = document.createElement('i'); d.className = 'stDot'; btn.appendChild(d); } else if (!on) d?.remove(); }
export function mountDot(b) { btn = b; const st = document.createElement('style'); st.textContent = PAGE_CSS; document.head.appendChild(st); dot(); setInterval(dot, 3000); }
