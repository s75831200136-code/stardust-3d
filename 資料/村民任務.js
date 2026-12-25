// ════════ 村民新任務 12 個（v387；每鎮 4 個：2 個去野外答題、2 個觀察推理；存檔 stardust3d-vquest-v1） ════════
// 三個城鎮共用：城鎮頁面呼叫 setup(城鎮, 工具) 後，跟村民說話時先問 pages(村民名字)
// 狀態：none 還沒接 → on 進行中 → ready 可以交 → done 完成；交任務前先答題（交任務答題.js），第一次全對獎勵加倍
// 獎勵有「信物」：拿去星落鎮鍛造坊做村民訂製裝備（頭、腳、飾品）
import { addToBag } from './材料掉落.js';
import { turnIn, needQuiz, askLine } from './交任務答題.js';

const KEY = 'stardust3d-vquest-v1';
export const TOKEN = { 星落鎮: '星落信物', 石語城: '石語信物', 潮汐港: '潮汐信物' };
const W = (map, n, streak) => ({ map, n, streak });
export const VQ = {
  dew: { town: '星落鎮', npc: '市集・小麥', name: '💧 收集晨露', gold: 60, wild: W('晨星草原', 6), what: '在晨星草原答對 6 題，每答對 1 題收到 1 滴晨露',
    offer: ['勇者早安！我想做一種新的餅乾，叫<b>晨露餅乾</b>。', '<b>晨星草原</b>的草葉上有好多晨露。你每答對 1 題，就能收到 1 滴。', '我要 <b>6 滴</b>，拜託你了！'], finish: ['哇，6 滴晨露都亮晶晶的！', '餅乾烤好了，第一塊當然要給你！'] },
  test: { town: '星落鎮', npc: '武器商・鐵叔', name: '⚔️ 試試新劍', gold: 70, wild: W('迷霧森林', 4, true), what: '在迷霧森林連續答對 4 題',
    offer: ['我剛打好一把新劍，想知道它準不準。', '請你帶去<b>迷霧森林</b>試一試。', '要<b>連續答對 4 題</b>，中間不能錯，才算真的準喔！'], finish: ['連續 4 次都打中？好劍！不對，是好勇者！', '這把劍的事，我要記在本子上。'] },
  clock: { town: '星落鎮', npc: '鍛造師傅・岩爺', name: '⏳ 修好水鐘', gold: 60, mini: 'clock', what: '看水位算時間，把水鐘的 3 個刻度調好',
    offer: ['老夫這裡有一座古老的<b>水鐘</b>，不用齒輪，用水來算時間！', '水每小時會升高一樣多。可是上面的刻度都磨掉了……', '你的眼睛好，幫老夫把刻度算出來吧！'], finish: ['滴、答、滴、答……準了，準了！', '以前的人沒有手錶，就是靠它知道該吃飯了。哈哈！'] },
  mail: { town: '星落鎮', npc: '守衛隊長・葛隆', name: '✉️ 五封信', gold: 80, mini: 'mail', what: '看線索和地圖排好 5 封信的順序，再照順序送出去',
    offer: ['郵差阿風扭到腳了，這裡有 <b>5 封信</b>要送。', '每一封信上都有線索，要照<b>對的順序</b>送才行。', '先看地圖排好順序，再一位一位送過去！'], finish: ['5 封信都照順序送到了？辦事真牢靠！', '等阿風的腳好了，他一定會謝謝你。'] },
  rub: { town: '石語城', npc: '解讀師・古文', name: '🖌️ 拓印古字', gold: 80, wild: W('星落遺跡', 8), what: '在星落遺跡答對 8 題，每答對 1 題拓印 1 個古字',
    offer: ['你會讀石碑了，現在可以學<b>拓印</b>了！', '把紙放在石頭上，輕輕拍上墨，字就會跑到紙上來。', '去<b>星落遺跡</b>，每答對 1 題就能印到 1 個古字，一共要 <b>8 個</b>。'], finish: ['8 個字都好清楚！我要把它們裱起來。', '石頭會慢慢磨平，可是印在紙上的字，可以留給以後的人看。'] },
  wind: { town: '石語城', npc: '圖書館員・書寧', name: '🍃 風的紀錄', gold: 65, wild: W('風鳴山谷', 6), what: '在風鳴山谷答對 6 題，每答對 1 題記下 1 種風',
    offer: ['有一本書叫《風的紀錄》，可是少了 6 頁。', '<b>風鳴山谷</b>的風，早上和晚上吹的方向不一樣。', '你每答對 1 題，就能記下 1 種風。要 <b>6 種</b>，可以幫我嗎？'], finish: ['山風、谷風、河風……6 種都有了！', '白天風從山谷往山上吹，晚上反過來。這本書終於完整了！'] },
  slab: { town: '石語城', npc: '學生・小紙', name: '🧩 破掉的石板', gold: 65, mini: 'slab', what: '看出圖案的規律，補好 3 塊石板',
    offer: ['勇者，我在整理書的時候，發現 3 塊<b>破掉的石板</b>。', '每塊石板的圖案都有<b>規律</b>，少了一格。', '你看得出來，那一格原本是什麼嗎？'], finish: ['補起來了！看起來跟新的一樣！', '原來要橫的看一次，直的再看一次，才找得到規律。'] },
  stone: { town: '石語城', npc: '石匠・磐叔', name: '📏 量石材', gold: 65, mini: 'stone', what: '用尺和格子，算出 3 塊石材的大小',
    offer: ['我要修城牆，可是我的尺<b>斷掉了一截</b>！', '數字不是從 0 開始，看起來好麻煩。', '你幫我量一量，石材到底有多大？'], finish: ['剛剛好！一塊都沒有浪費！', '斷掉的尺也能用，只要會算<b>中間差多少</b>就可以了。'] },
  bolt: { town: '潮汐港', npc: '燈塔守・阿光', name: '⚡ 收集雷光', gold: 80, wild: W('雷光高原', 8), what: '在雷光高原答對 8 題，每答對 1 題收到 1 道雷光',
    offer: ['最近霧很大，燈塔的光照不遠。', '聽說<b>雷光高原</b>的雷，可以讓燈變得更亮！', '你每答對 1 題，就能收到 1 道雷光。請給我 <b>8 道</b>！'], finish: ['哇！燈塔亮到連雪國都看得到了！', '今天晚上，每一艘船都能平安回家。'] },
  drift: { town: '潮汐港', npc: '小水手・波波', name: '🍾 漂流瓶', gold: 80, wild: W('星砂海岸', 8), what: '在星砂海岸答對 8 題，每答對 1 題找到 1 個漂流瓶',
    offer: ['我寫了好多信，放進瓶子裡丟到海裡。', '結果全部被海浪沖回<b>星砂海岸</b>了……', '你每答對 1 題，就能找到 1 個瓶子。一共 <b>8 個</b>，幫我找回來好嗎？'], finish: ['8 個都回來了！咦，這一個不是我的……', '上面寫著：「你好，我住在很遠很遠的島上。」有人回信給我了！'] },
  tide: { town: '潮汐港', npc: '船長・老鬍子', name: '🌊 潮汐時間表', gold: 65, mini: 'tide', what: '看潮水漲退的規律，補好時間表',
    offer: ['船要等<b>滿潮</b>，海水很高的時候才能出港。', '海水大約 6 小時漲上來，再 6 小時退下去。', '我的時間表被海水弄濕了，幫我把看不見的字補回來吧！'], finish: ['好，照這張表出港，就不會卡在沙子上了！', '是月亮把海水拉高的。下次看到月亮，記得跟它說謝謝！'] },
  net: { town: '潮汐港', npc: '漁翁・竿爺', name: '🕸️ 補漁網', gold: 65, mini: 'net', what: '看出漁網的花樣，補好 3 個破洞',
    offer: ['唉，大魚把我的<b>漁網</b>撞破了 3 個洞。', '我的漁網是照花樣編的，每個洞要補上一樣的花樣。', '老人家眼睛花了，你來幫我看看好嗎？'], finish: ['補得真好！一條小魚都跑不掉！', '不對，小魚要放回去，讓牠們長大。這才是好漁夫。'] },
};
const ids = Object.keys(VQ);
const rd = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const wr = o => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch {} };
export const st = id => rd()[id] || { s: 'none', n: 0 };
const put = (id, o) => { const S = rd(); S[id] = { ...(S[id] || { s: 'none', n: 0 }), ...o }; wr(S); };
const inGuide = () => { try { const s = JSON.parse(localStorage.getItem('stardust3d-guide-v1')); return s != null && s < 3; } catch { return false; } };

// ── 野外答題進度（每日委託.js 呼叫） ──
export function onWild(map, ok, note) {
  const S = rd(); let ch = 0;
  for (const id of ids) { const q = VQ[id], s = S[id]; if (!q.wild || q.wild.map !== map || s?.s !== 'on') continue;
    if (ok) s.n = (s.n | 0) + 1; else if (q.wild.streak && s.n) s.n = 0; else continue; ch = 1;
    if (s.n >= q.wild.n) { s.s = 'ready'; note?.(`${q.name}完成了！回${q.town}找${q.npc.split('・')[1]}吧`); } else if (ok) note?.(`${q.name}　${s.n} / ${q.wild.n}`); }
  if (ch) wr(S);
}
// ── 城鎮用 ──
let T = null;   // { town, open: { 任務: () => 可以出現了嗎 }, say(村民, 句子), pay(金幣, 經驗) → 文字, toast, pause, spots() → 送信的 5 位村民 }
export function setup(o) { T = o; }
const okNow = id => VQ[id].town === T?.town && !inGuide() && (st(id).s !== 'none' || !T.open?.[id] || T.open[id]());
const of = npc => ids.filter(id => VQ[id].npc === npc && okNow(id));
const mailTo = npc => { if (T?.town !== '星落鎮') return -1; const s = st('mail'); return s.s === 'on' && s.o ? (s.o[s.n | 0] === npc ? 1 : s.o.indexOf(npc) > (s.n | 0) ? 0 : -1) : -1; };
// 頭上的記號：3 可以交、2 可以接、1 進行中、0 沒有
export const mark = npc => T ? Math.max(mailTo(npc) === 1 ? 3 : 0, ...of(npc).map(id => ({ ready: 3, none: 2, on: 1 }[st(id).s] || 0))) : 0;
export const urgent = npc => mark(npc) >= 2 || (!!T && of(npc).some(id => VQ[id].mini && st(id).s === "on" && !st(id).o));   // 小遊戲還沒做完：也要馬上說得到
const reward = (id, m) => { const q = VQ[id], tk = TOKEN[q.town]; addToBag([[tk, 2 * m]]); return `🎉 完成「${q.name}」！${T.pay(q.gold * m, 30 * m)}　🎖️ ${tk} ×${2 * m}`; };
function finish(id, perfect) { if (st(id).s !== 'ready') return VQ[id].finish; put(id, { s: 'done' }); T.toast(reward(id, perfect ? 2 : 1) + (perfect ? '　✨ 全對！獎勵加倍' : '')); T.refresh?.(); return VQ[id].finish; }
async function play(id) {
  const q = VQ[id]; let ok;
  try { ok = await (await import('./村民任務遊戲.js')).play(q.mini, { pause: T.pause, town: q.town, spots: T.spots }); } catch (e) { console.warn('小遊戲載入失敗', e); T.toast('現在打不開……等一下再試試'); return; }
  if (!ok) return;
  if (id === 'mail') { put(id, { o: ok, n: 0 }); T.refresh?.(); T.toast(`✉️ 順序排好了！第 1 封：${ok[0].split('・')[1]}`); return; }
  put(id, { s: 'ready' }); T.refresh?.(); const r = pages(q.npc); if (r) T.say(q.npc, r.pages, r.end);
}
// 跟村民說話 → null 或 { pages: 句子, only: 只說這些, end: 說完以後要做的事 }
export function pages(npc) {
  if (!T) return null;
  if (mailTo(npc) === 1) { const s = st('mail'), n = (s.n | 0) + 1, all = n >= s.o.length; put('mail', { n, ...(all ? { s: 'ready' } : {}) }); T.refresh?.();
    T.toast(all ? '✉️ 5 封都送到了！回北門找葛隆吧' : `✉️ 送到了（${n} / 5）！下一封：${s.o[n].split('・')[1]}`); return { pages: ['有我的信？謝謝你特地送來！'], only: true }; }
  const L = of(npc), id = L.find(i => st(i).s === 'ready') || L.find(i => st(i).s === 'on') || L.find(i => st(i).s === 'none'); if (!id) return null;
  const q = VQ[id], s = st(id);
  if (s.s === 'none') { put(id, { s: 'on', n: 0 }); T.refresh?.(); T.toast(`📜 接下任務：${q.name}`); return { pages: q.offer, only: true, end: q.mini ? () => play(id) : null }; }
  if (s.s === 'on') {
    if (q.wild) return { pages: [`${q.name}：${s.n | 0} / ${q.wild.n}。去<b>${q.wild.map}</b>${q.wild.streak ? '連續答對' : '答對題目'}就會增加喔！`], only: false };
    if (id === 'mail' && s.o) return { pages: [`下一封信要給 <b>${s.o[s.n | 0].split('・')[1]}</b>（${s.n | 0} / 5）。`], only: false };
    return { pages: ['準備好了嗎？我們開始吧！'], only: true, end: () => play(id) };
  }
  if (s.s === 'ready') {
    if (!needQuiz()) return { pages: finish(id, false), only: true };
    return { pages: ['太好了，你都完成了！', askLine()], only: true, end: async () => { const r = await turnIn('v-' + id, { name: npc.split('・')[1], pause: T.pause }); if (r.ok) T.say(npc, finish(id, r.perfect)); else T.toast('📝 還沒答完，再找村民說話就能接著答'); } };
  }
  return null;
}
// 任務清單（冒險手冊、左邊的任務小卡）
export const rows = town => ids.filter(id => !town || VQ[id].town === town).map(id => { const q = VQ[id], s = st(id), p = s.s === 'on' && (q.wild ? `（${s.n | 0}/${q.wild.n}）` : s.o ? `（${s.n | 0}/5）` : ''); return { id, name: q.name, npc: q.npc, town: q.town, map: q.wild?.map, what: q.what + (p || ''), s: s.s, prog: p || '', next: s.o?.[s.n | 0] }; });
if (typeof window !== 'undefined') window.__VQ = { VQ, st, put, pages, mark, onWild };   // 測試用
