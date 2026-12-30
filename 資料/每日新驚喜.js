// ════════ 🌟 每日新驚喜（v461，12/30 yi 要求「每一天都多個新要素，讓他有動力玩、刷題目」）════════
// 每天第一次進遊戲：① 換一種「今日玩法」② 出現一樣新收藏，當天（或之後）答對 15 題就拿到。沒拿到不會不見，隔天接著算；一天最多一樣
// 存檔 stardust3d-new-v1：{ d 日期, day 玩過幾天, it 正在拿的, n 答對幾題, got:{ id:1 }, on:{ t 腳印, m 小跟班 }, c 今天給了幾次金幣, k 金幣日數題, show 要跳的畫面 }
// 加新的收藏：在 ITEMS 最後面加一行就好（k：t＝腳印、m＝小跟班）；畫面在 每日新驚喜_畫面.js
const KEY = 'stardust3d-new-v1'; export const NEED = 15, BONUS = 20;
export const ITEMS = [
  { id: 'star', k: 't', e: '⭐', n: '星光腳印', s: '走過的地方，都會飄起小星星' }, { id: 'fly', k: 'm', e: '🦋', n: '蝴蝶小跟班', s: '三隻蝴蝶會繞著寵物飛' },
  { id: 'sakura', k: 't', e: '🌸', n: '花瓣腳印', s: '一邊走，一邊飄花瓣' }, { id: 'ball', k: 'm', e: '🎈', n: '氣球小跟班', s: '氣球會陪著寵物散步' },
  { id: 'bub', k: 't', e: '🫧', n: '泡泡腳印', s: '腳邊會冒出好多泡泡' }, { id: 'bee', k: 'm', e: '🐝', n: '蜜蜂小跟班', s: '嗡嗡嗡，小蜜蜂來了' },
  { id: 'fire', k: 't', e: '🔥', n: '火焰腳印', s: '跑起來像一顆火流星' }, { id: 'moon', k: 'm', e: '🌙', n: '月亮小跟班', s: '小月亮會繞著寵物轉' },
  { id: 'note', k: 't', e: '🎵', n: '音符腳印', s: '每一步都像在彈琴' }, { id: 'boo', k: 'm', e: '👻', n: '小幽靈跟班', s: '不可怕，牠們只是想一起玩' },
  { id: 'zap', k: 't', e: '⚡', n: '閃電腳印', s: '跑得像閃電一樣' }, { id: 'gem', k: 'm', e: '💎', n: '寶石小跟班', s: '亮晶晶的寶石會繞著寵物' },
  { id: 'snow', k: 't', e: '❄️', n: '雪花腳印', s: '夏天也能下雪' }, { id: 'dragon', k: 'm', e: '🐲', n: '小龍跟班', s: '三隻小龍來當保鏢！' }];
export const DAYS = [
  { id: 'fruit', e: '🍎', n: '星星果雙倍日', s: '答對一題，拿到 2 顆星星果' }, { id: 'egg', e: '🥚', n: '快快孵蛋日', s: '答對一題，蛋的進度算 2 題', pet: 1 },
  { id: 'gold', e: '💰', n: '金幣日', s: '每答對 5 題，多拿 5 枚金幣' }, { id: 'trip', e: '🎒', n: '飛毛腿探險日', s: '答對一題，寵物探險算 2 題', pet: 1 },
  { id: 'gift', e: '🎁', n: '禮物日', s: '跟著你的寵物，找禮物快一倍', pet: 1 }, { id: 'drop', e: '🪺', n: '撿蛋日', s: '打魔物更容易撿到蛋', pet: 1 },
  { id: 'all', e: '🎉', n: '大慶祝日', s: '星星果、孵蛋、寵物探險，全部都算 2 倍！' }];
export const GOLD_MAX = 10;
const rd = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } }, put = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }, changed = () => { try { window.dispatchEvent(new CustomEvent('daily-new')); } catch {} };
export const itemOf = id => ITEMS.find(x => x.id === id);
export function state() { const s = rd(KEY); s.got ||= {}; s.on ||= {}; s.n |= 0; s.day |= 0; s.c |= 0; s.k |= 0; if (s.it && !itemOf(s.it)) s.it = ''; const d = today(); if (s.d === d) return s;
  s.d = d; s.day++; s.c = s.k = 0; if (!s.it || s.got[s.it]) { s.it = ITEMS.find(x => !s.got[x.id])?.id || ''; s.n = 0; } s.show = 'day'; put(s); return s; }
export const dayOf = (s = state()) => { const d = DAYS[(s.day - 1) % DAYS.length]; return d.pet && !Object.keys(rd('stardust3d-pet-v1').own || {}).length ? DAYS[0] : d; };   // 還沒有寵物：先給星星果雙倍
export const is = (...ids) => ids.includes(dayOf().id);
// 答對一題（寵物.js 的 onAnswer 呼叫），回傳今天各樣算幾倍；fruit／gold＝另外多給的
export function onAnswer() { const s = state(), id = dayOf(s).id, all = id === 'all', r = { fruit: id === 'fruit' || all ? 1 : 0, egg: id === 'egg' || all ? 2 : 1, trip: id === 'trip' || all ? 2 : 1, gift: id === 'gift' ? 2 : 1, gold: 0 };
  if (id === 'gold' && s.c < GOLD_MAX && ++s.k >= 5) { s.k = 0; s.c++; r.gold = 5; }
  const was = s.n; if (s.n < NEED && ++s.n >= NEED) { const x = itemOf(s.it); if (x) { s.got[x.id] = 1; s.on[x.k] = x.id; s.show = 'got'; } else r.fruit += BONUS; } put(s); if (was < NEED && s.n >= NEED) changed(); return r; }
export function wear(k, id) { const s = state(); if (id && (!s.got[id] || itemOf(id)?.k !== k)) return; s.on[k] = id; put(s); changed(); }

const CSS = `#dnew{position:fixed;inset:0;z-index:215;display:flex;align-items:center;justify-content:center;background:#060a20cc;font-family:"Microsoft JhengHei","PingFang TC",sans-serif;color:#fff;text-align:center;touch-action:manipulation;user-select:none;-webkit-user-select:none}
#dnew .bx{position:relative;width:min(660px,94vw);max-height:96vh;overflow:auto;box-sizing:border-box;border-radius:30px;border:5px solid #ffe27a;box-shadow:0 14px 50px #000c;padding:18px 22px 22px;background:radial-gradient(circle at 50% 30%,#6a4ad0,#141a4a 72%);animation:dnI .4s cubic-bezier(.2,1.5,.5,1)}#dnew h2{margin:0 0 10px;font-size:clamp(26px,4.6vw,38px);font-weight:900;color:#ffe27a;text-shadow:0 3px 0 #0007}
#dnew .bg{font-size:min(130px,20vh);line-height:1.25;filter:drop-shadow(0 0 24px #ffe27a);animation:dnF 2.2s ease-in-out infinite}#dnew .nm{font-size:clamp(24px,3.8vw,32px);font-weight:900}#dnew p{margin:4px 0 12px;font-size:clamp(18px,2.6vw,22px);line-height:1.5;font-weight:bold}#dnew p b{color:#ffe27a}
#dnew .dy{display:flex;align-items:center;gap:14px;text-align:left;background:#0005;border-radius:20px;padding:10px 18px;margin:0 0 16px;font-size:clamp(17px,2.4vw,20px);line-height:1.45;font-weight:bold}#dnew .dy span{font-size:46px;line-height:1.1}#dnew .dy b{display:block;color:#ffe27a;font-size:1.2em}
#dnew button{min-width:200px;min-height:60px;border:none;border-radius:30px;font:900 23px "Microsoft JhengHei","PingFang TC",sans-serif;background:linear-gradient(#ffe27a,#f0a020);color:#4a2a00;box-shadow:0 5px 0 #a0600a}@keyframes dnI{from{transform:scale(.8)}}@keyframes dnF{50%{transform:translateY(-10px) rotate(4deg)}}@media (prefers-reduced-motion:reduce){#dnew *{animation:none!important}}
.dn-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px;margin:8px 0}.dn-g button{min-height:96px;border:3px solid #d8c090;border-radius:14px;background:#fffaf0;color:#3a2410;padding:6px 4px;font:bold 14px/1.4 "Microsoft JhengHei","PingFang TC",sans-serif;touch-action:manipulation}.dn-g i{font-style:normal;display:block;font-size:38px;line-height:50px}.dn-g button.on{border-color:#e08a10;background:#ffe9a8;box-shadow:0 0 0 2px #e08a10}.dn-g button:disabled{opacity:.5}`;
function css() { if (document.getElementById('dnewCss')) return; const s = document.createElement('style'); s.id = 'dnewCss'; s.textContent = CSS; document.head.appendChild(s); }
export function show(pauseFn) { if (document.getElementById('dnew')) return; const s = state(), got = s.show === 'got', x = itemOf(s.it), d = dayOf(s); s.show = ''; put(s); css(); const pause = pauseFn?.(), el = document.createElement('div'); el.id = 'dnew'; pause?.(true);
  el.innerHTML = `<div class="bx">${got ? `<h2>🎉 拿到了！</h2><div class="bg">${x.e}</div><div class="nm">${x.n}</div><p>${x.s}<br>已經幫你換上了，走走看！</p><button>太棒了！</button>`
    : `<h2>🌟 今天的新驚喜</h2><div class="dy"><span>${d.e}</span><div><b>${d.n}</b>${d.s}</div></div>${x ? `<div class="bg">${x.e}</div><div class="nm">${x.n}</div><p>${x.s}<br>${s.n ? `再答對 <b>${NEED - s.n}</b> 題` : `答對 <b>${NEED} 題</b>`}，就送給你！</p>` : `<div class="bg">🍎</div><p>今天答對 <b>${NEED} 題</b>，送你 ${BONUS} 顆星星果！</p>`}<button>出發！</button>`}</div>`;
  const end = () => { el.remove(); removeEventListener('keydown', key, true); pause?.(false); }, key = e => { e.stopPropagation(); if (!e.repeat && ['Enter', 'Space', 'Escape'].includes(e.code)) { e.preventDefault(); end(); } };
  for (const v of ['pointerdown', 'pointerup', 'click', 'touchstart']) el.addEventListener(v, e => e.stopPropagation()); addEventListener('keydown', key, true); el.querySelector('button').onclick = end; document.body.appendChild(el); }
export function mount(DUO) { let ok = 0; setInterval(() => { if (document.hidden || !rd('stardust3d-heroes-v1').intro || !state().show) { ok = 0; return; } ok = DUO.clear() ? ok + 1 : 0; if (ok >= 4) { ok = 0; show(DUO.pauseFn); } }, 1000); }   // 比快報、合體技提示晚，不會疊在一起

// ── 冒險手冊「🌟 每日驚喜」──
export function page() { css(); const s = state(), x = itemOf(s.it), d = dayOf(s), full = s.n >= NEED, N = ITEMS.filter(y => s.got[y.id]).length;
  const sec = (k, t, sub) => `<div class="q" style="display:block"><b>${t}</b><small>${sub}</small><div class="dn-g">${ITEMS.filter(y => y.k === k).map(y => s.got[y.id] ? `<button class="${s.on[k] === y.id ? 'on' : ''}" data-dw="${k}|${s.on[k] === y.id ? '' : y.id}"><i>${y.e}</i>${y.n}<br>${s.on[k] === y.id ? '✔ 使用中' : '換上'}</button>` : y.id === s.it ? `<button disabled style="opacity:1;border-style:dashed"><i>${y.e}</i>${y.n}<br>還差 ${NEED - s.n} 題</button>` : '<button disabled><i>🎁</i>之後會出現</button>').join('')}</div></div>`;
  return `<div class="sum">🌟 每天來玩，都有新的玩法和新的收藏！今天是第 <b>${s.day}</b> 天</div><div class="q" style="padding:12px 16px;border-color:#c9a227"><span style="font-size:52px;line-height:1.1">${d.e}</span><div class="n"><b style="font-size:20px">今日玩法：${d.n}</b><small style="font-size:16px">${d.s}</small></div></div>
    <div class="q" style="padding:12px 16px;border-color:#c9a227"><span style="font-size:60px;line-height:1.1">${x ? x.e : '🍎'}</span><div class="n"><b style="font-size:20px">${x ? x.n : `${BONUS} 顆星星果`}${full ? '・✔ 拿到了！' : ''}</b><div style="height:16px;border-radius:9px;background:#e0cfa0;overflow:hidden;margin:8px 0 5px"><div style="height:100%;width:${Math.min(100, s.n / NEED * 100)}%;background:linear-gradient(90deg,#8a5ae0,#ffb0e8)"></div></div><small style="font-size:15px">${full ? '明天再來，會有新的驚喜！' : `再答對 <b>${NEED - s.n}</b> 題就送給你，在哪裡答題都算`}</small></div></div>
    <div class="sum" style="margin-top:12px">我的收藏 <b>${N} / ${ITEMS.length}</b>・點一下就能換上或收起來</div>${sec('t', '👣 腳印', '走路的時候會出現')}${sec('m', '✨ 小跟班', '會繞著寵物飛；沒帶寵物，就繞著你飛')}`; }
export function wire(el, redraw) { el.querySelectorAll('[data-dw]').forEach(b => b.addEventListener('click', () => { const [k, id] = b.dataset.dw.split('|'); wear(k, id); redraw(); })); }
