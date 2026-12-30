// ════════ 🎒 寵物探險（v460，12/30 yi 同意）：沒帶在身邊的寵物去探險，答對 10 題就回來，帶禮物和小日記 ════════
// 存在寵物存檔的 tr：{ been:[去過的地圖], now:{ m 地圖, who:[名字], n 答對幾題 }, got:{ 紀念品:1 }, set:{ 集滿的地圖:1 }, dry 上次沒找到, log:[最近的日記], owe 還沒入帳的金幣 }
// 答對一題 → 寵物.js 的 onAnswer 把 now.n 加 1。回來時先存好獎勵再播畫面（中途關掉也不會不見）
import { state, put, PETS, petOf } from './寵物.js';
export const NEED = 10, TEAM = 3;
// g＝紀念品 [圖, 名字, 日記]，n＝這次沒找到紀念品時的日記；{a} 換成寵物名字
export const MAPS = [
  { m: '晨星草原', ic: '🌾', c: '#7fbf4a,#2f6a3a', key: 'stardust3d-meadow', g: [
    ['🍀', '四葉幸運草', '{a}在草地上翻了好久，終於找到一片有四片葉子的幸運草！'], ['🌻', '會轉頭的向日葵', '{a}往左走，向日葵就往左看。{a}往右走，它也往右看！'],
    ['🐞', '瓢蟲胸針', '{a}以為有一隻瓢蟲停在石頭上，原來是一個亮亮的胸針。'], ['🎏', '小小風車葉', '風車旁邊掉了一片玩具風車葉，{a}一吹，它就轉個不停。'],
    ['🪁', '斷線的風箏', '一隻風箏卡在樹上，{a}跳了三次才把它救下來。'], ['🧺', '野餐小籃子', '{a}聞到香香的味道，原來花海裡有一個野餐籃，裡面還有麵包屑！']],
    n: ['{a}在花海裡打滾，回來的時候全身都是花瓣。', '{a}追著蝴蝶跑，跑到忘了要找東西。', '{a}在湖邊照鏡子，還跟自己的倒影打招呼。'] },
  { m: '迷霧森林', ic: '🌲', c: '#3f8a6a,#173a3a', key: 'stardust3d-forest-v1', g: [
    ['🍄', '會發光的蘑菇', '霧好大，看不到路。還好{a}找到一朵會發光的蘑菇，像小燈一樣。'], ['🌰', '巨大的橡果', '一顆橡果從樹上掉下來，差點打到{a}的頭！'],
    ['🪶', '銀色羽毛', '{a}聽到「咕咕」兩聲，抬頭一看，飄下一根銀色的羽毛。'], ['🕯️', '迷路的小蠟燭', '樹洞裡有一根小蠟燭，{a}一靠近，它就自己亮了。'],
    ['🧭', '害羞的指南針', '這個指南針一被{a}盯著看，指針就躲到另一邊去。'], ['🍁', '不會變黃的葉子', '別的葉子都掉光了，只有這一片還是紅紅的。{a}把它輕輕收好。']],
    n: ['霧太濃了，{a}繞了一大圈，又走回同一棵樹。', '{a}在樹洞裡躲雨，不小心睡著了。', '{a}學貓頭鷹叫，結果真的有一隻回答牠！'] },
  { m: '風鳴山谷', ic: '⛰️', c: '#5ab0b8,#2a4a7a', key: 'stardust3d-valley', g: [
    ['🎐', '唱歌的風鈴', '山谷的風一吹，風鈴就唱起歌來，{a}跟著一起搖。'], ['🥾', '小小登山鞋', '{a}在山路上撿到一隻好小的登山鞋。是誰的呢？'],
    ['🪨', '心形石頭', '{a}在峽谷底下找到一顆石頭，形狀剛好是一顆心。'], ['☁️', '一小瓶雲', '{a}站在最高的地方，抓了一小朵雲裝進瓶子裡。'],
    ['📯', '山谷號角', '{a}用力一吹，「嗚——」回音響了好多次！'], ['🪢', '吊橋的舊繩結', '吊橋換了新繩子，{a}把漂亮的舊繩結帶回來當紀念。']],
    n: ['風太大了，{a}的帽子飛走了。等等，牠本來就沒有帽子！', '{a}過吊橋的時候，腳一直抖，可是牠還是走過去了。', '{a}對著山谷大喊「你好」，山谷也說「你好」。'] },
  { m: '星落遺跡', ic: '🏛️', c: '#8a6ad0,#2a1f5a', key: 'stardust3d-ruins', g: [
    ['⭐', '溫溫的星石', '一塊小星石還在發光，{a}抱著它，肚子都暖暖的。'], ['🏺', '拼好的小陶罐', '{a}找到五塊碎片，拼了好久，變成一個小陶罐！'],
    ['🗝️', '生鏽的鑰匙', '{a}在牆角挖到一把舊鑰匙。它能打開什麼呢？'], ['📜', '古老的菜單', '{a}以為找到藏寶圖，結果是一張好久以前的菜單。'],
    ['🎲', '石頭骰子', '以前的小朋友也玩骰子！{a}丟了一次，是六點。'], ['🪞', '星星小鏡子', '{a}擦掉灰塵，鏡子裡竟然看得到星星。']],
    n: ['{a}數神殿的台階，數到一半打了一個噴嚏，只好重新數。', '{a}和一座石像玩「不能動」，石像贏了。', '{a}躺在星隕湖邊看星星，看到眼睛都閉起來了。'] },
  { m: '雷光高原', ic: '⚡', c: '#e0b040,#4a2f8a', key: 'stardust3d-thunder', g: [
    ['🔋', '存電小水晶', '這顆水晶會存電，{a}摸了一下，毛全部站起來！'], ['🥁', '雷聲小鼓', '{a}敲一下小鼓，遠遠的地方就「轟」一聲。'],
    ['☂️', '不怕雷的小傘', '高塔下面有一把小傘，{a}撐著它，開心的走來走去。'], ['🧲', '調皮的磁鐵', '這塊磁鐵一直黏著{a}的背包，拿都拿不下來。'],
    ['🌩️', '閃電形狀的石頭', '閃電打過的地方，留下一顆閃電形狀的石頭。{a}說好酷！'], ['💡', '自己會亮的燈泡', '{a}開心的時候，燈泡就會亮。牠一路上都是亮的！']],
    n: ['「轟隆！」{a}嚇得跳起來，然後假裝自己沒有被嚇到。', '{a}的毛被電得膨膨的，看起來大了一倍。', '{a}從一根石柱跳到另一根，玩了一整個下午。'] },
  { m: '星砂海岸', ic: '🏖️', c: '#3aa8d8,#1a3f7a', key: 'stardust3d-shore', g: [
    ['🐚', '會唱歌的貝殼', '{a}把貝殼放在耳朵旁邊，聽到大海在唱歌。'], ['🍾', '瓶中信', '海浪送來一個瓶子，裡面的信寫著：「祝你今天開心！」{a}好高興。'],
    ['⚓', '海盜的小船錨', '{a}在沉船旁邊挖沙子，挖到一個小小的船錨。'], ['🫧', '不會破的泡泡', '{a}戳了又戳，這個泡泡就是不會破！'],
    ['🔔', '潮汐小鈴鐺', '大鐘「噹」一聲，{a}腳邊的小鈴鐺也「叮」一聲。'], ['⏳', '星砂沙漏', '{a}把會發光的沙子裝起來，做成一個小沙漏。']],
    n: ['{a}蓋了一座沙堡，海浪一來，又變回沙灘了。', '{a}跟螃蟹比賽跑步，可是螃蟹一直往旁邊跑。', '{a}在藍潟湖游泳，游到手都皺皺的。'] }];
const PAL = ['{b}在旁邊幫忙加油，喊得好大聲。', '{b}背著大家的點心，一路上偷吃了兩個。', '{b}走在最後面，因為牠一直停下來看風景。', '{b}講了一個笑話，大家笑到走不動。', '{b}幫忙看地圖，雖然拿反了。', '{b}睡了一個好舒服的午覺。', '{b}走在最前面，說自己是隊長。', '{b}說下次還要一起來！'];
export const ALL = MAPS.flatMap(x => x.g);
const rnd = a => a[Math.floor(Math.random() * a.length)], mapOf = m => MAPS.find(x => x.m === m), U = n => new URL(`../模型/圖鑑/${encodeURIComponent(n)}.webp`, import.meta.url).href;
const here = () => { try { const p = decodeURIComponent(location.pathname); return MAPS.find(x => p.includes('/' + x.m + '/'))?.m || ''; } catch { return ''; } };
const trOf = s => { const t = s.tr ||= {}; for (const k of ['been', 'log']) if (!Array.isArray(t[k])) t[k] = []; t.got ||= {}; t.set ||= {}; t.owe |= 0; t.dry |= 0; if (t.now && !(mapOf(t.now.m) && Array.isArray(t.now.who))) t.now = null; t.now ||= null; return t; };
{ const m = typeof location === 'undefined' ? '' : here(); if (m) { const s = state(), t = trOf(s); if (!t.been.includes(m)) { t.been.push(m); put(s); } } }   // 記下去過的地圖
export const open = m => m === '晨星草原' || trOf(state()).been.includes(m) || !!localStorage.getItem(mapOf(m)?.key || '');   // 草原一開始就能去
export const back = () => { const t = state().tr?.now; return !!t && t.n >= NEED; };
export const away = n => !!state().tr?.now?.who?.includes(n);
export function send(m, who) { const s = state(), t = trOf(s); who = [...new Set(who)].filter(n => s.own[n] && n !== s.on && petOf(n)).slice(0, TEAM); if (t.now || !who.length || !mapOf(m) || !open(m)) return false; t.now = { m, who, n: 0 }; put(s); return true; }
// 金幣：城鎮用城鎮給的入帳方法；野外直接加在勇者身上再存；其他地方先記著，下次再入帳
export function pay() { const s = state(), t = trOf(s), g = t.owe; if (!g) return; const T = window.__TRAIN?.gold, H = window.__HERO, field = here() && H && typeof H.gold === 'number'; if (!T && !field) return; t.owe = 0; put(s);
  if (T) return T(g); H.gold += g; try { const p = JSON.parse(localStorage.getItem('stardust3d-progress-v1')) || {}; p.gold = H.gold; localStorage.setItem('stardust3d-progress-v1', JSON.stringify(p)); } catch {} }
// 算出這次帶回什麼，馬上存檔
export function finish() { const s = state(), t = trOf(s), w = t.now; if (!w || w.n < NEED) return null; const M = mapOf(w.m), k = w.who.length, a = rnd(w.who), b = rnd(w.who.filter(n => n !== a)), left = M.g.filter(g => !t.got[g[1]]);
  const hit = left.length && (t.dry || Math.random() < 0.5 + k * 0.1) ? rnd(left) : null, r = { m: w.m, who: w.who, it: hit, gold: 6 + k * 4, fruit: k * 2 + (left.length ? 0 : 3), full: false };
  if (hit) { t.got[hit[1]] = 1; t.dry = 0; if (left.length === 1 && !t.set[w.m]) { t.set[w.m] = 1; r.full = true; r.fruit += 15; } } else t.dry = left.length ? 1 : 0;   // 這次沒找到，下次一定有
  r.say = (hit ? hit[2] : rnd(M.n)).replaceAll('{a}', a) + (b ? rnd(PAL).replaceAll('{b}', b) : ''); s.fruit += r.fruit; t.owe += r.gold; t.now = null; t.log = [{ m: w.m, s: r.say }, ...t.log].slice(0, 6); put(s); pay(); return r; }

const CSS = `#trip{position:fixed;inset:0;z-index:230;display:flex;align-items:center;justify-content:center;background:#060a20d0;font-family:"Microsoft JhengHei","PingFang TC",sans-serif;color:#fff;text-align:center;touch-action:manipulation;user-select:none;-webkit-user-select:none;animation:trI .25s}
#trip .bx{width:min(720px,94vw);max-height:96vh;overflow:auto;box-sizing:border-box;border-radius:30px;border:5px solid #ffe27a;box-shadow:0 14px 50px #000c;padding:16px 20px 20px;animation:trP .4s cubic-bezier(.2,1.5,.5,1)}
#trip h2{margin:0;font-size:clamp(26px,4.4vw,38px);font-weight:900;color:#ffe27a;text-shadow:0 3px 0 #0007}#trip .ps{height:min(200px,25vh);display:flex;align-items:flex-end;justify-content:center;gap:12px;margin:8px 0}#trip .ps img{height:100%;min-width:0;max-width:32%;object-fit:contain;filter:drop-shadow(0 8px 10px #0008);animation:trB .7s ease-in-out infinite alternate}#trip .ps img:nth-child(2){animation-delay:-.35s}
#trip .dy{background:#fff8e4;color:#4a2a10;border-radius:18px;padding:12px 18px;font-size:clamp(18px,2.6vw,23px);line-height:1.6;font-weight:bold;text-align:left}
#trip .it{display:flex;align-items:center;justify-content:center;gap:14px;margin:12px 0 0;font-size:clamp(20px,3vw,26px);font-weight:900}#trip .it i{font-style:normal;font-size:64px;line-height:88px;width:88px;height:88px;border-radius:50%;background:radial-gradient(circle,#fffbe0,#ffd25a);box-shadow:0 0 28px #ffe27a;flex:none;animation:trS .7s .25s cubic-bezier(.2,1.8,.4,1) both}#trip .it small{display:block;font-size:16px;color:#ffe27a}
#trip .gt{margin:12px 0 14px;font-size:22px;font-weight:900}#trip .gt span{display:inline-block;margin:3px 6px;padding:5px 18px;border-radius:18px;background:#0006}#trip button{min-width:190px;min-height:60px;border:none;border-radius:30px;font:900 23px "Microsoft JhengHei","PingFang TC",sans-serif;background:linear-gradient(#ffe27a,#f0a020);color:#4a2a00;box-shadow:0 5px 0 #a0600a}
@keyframes trI{from{opacity:0}}@keyframes trP{from{transform:scale(.8)}}@keyframes trB{to{transform:translateY(-10px)}}@keyframes trS{from{transform:scale(0) rotate(-90deg)}}@media (prefers-reduced-motion:reduce){#trip *{animation:none!important}}
.tp-w{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:8px;margin:8px 0}.tp-w button{min-height:52px;border:3px solid #d8c090;border-radius:14px;background:#fffaf0;color:#3a2410;padding:6px 4px;font:bold 14px "Microsoft JhengHei","PingFang TC",sans-serif;touch-action:manipulation}.tp-w button img{display:block;height:62px;max-width:100%;object-fit:contain;margin:0 auto 3px}.tp-w button.on{border-color:#e08a10;background:#ffe9a8;box-shadow:0 0 0 2px #e08a10}.tp-w button:disabled{opacity:.5}.tp-w.g i{font-style:normal;display:block;font-size:38px;line-height:50px}
#book .tp-b{flex:none;padding:13px 18px;font-size:16.5px}`;
function css() { if (document.getElementById('tripCss')) return; const s = document.createElement('style'); s.id = 'tripCss'; s.textContent = CSS; document.head.appendChild(s); }
export async function show() { if (document.getElementById('trip')) return false; const r = finish(); if (!r) return false; css(); const M = mapOf(r.m), t = trOf(state());
  const el = document.createElement('div'); el.id = 'trip'; let pause = null;
  el.innerHTML = `<div class="bx" style="background:radial-gradient(circle at 50% 24%,${M.c})"><h2>🎒 從${r.m}回來了！</h2><div class="ps">${r.who.map(n => `<img alt="" src="${U(n)}">`).join('')}</div><div class="dy">📖 ${r.say}</div>
    ${r.it ? `<div class="it"><i>${r.it[0]}</i><div><small>找到紀念品</small>${r.it[1]}<small>${r.m} ${M.g.filter(g => t.got[g[1]]).length} / ${M.g.length}</small></div></div>` : ''}<div class="gt">${r.full ? `<span>🏅 ${r.m}的紀念品全部集滿！</span><br>` : ''}<span>💰 +${r.gold}</span><span>🍎 星星果 +${r.fruit}</span></div><button>太棒了！</button></div>`;
  document.body.appendChild(el); el.querySelectorAll('img').forEach(m => m.onerror = () => m.remove());
  return new Promise(done => { const end = () => { if (!el.isConnected) return; el.remove(); removeEventListener('keydown', key, true); pause?.(false); try { window.dispatchEvent(new CustomEvent('egg-done')); } catch {} done(true); };
    const key = e => { e.stopPropagation(); if (!e.repeat && ['Enter', 'Space', 'Escape'].includes(e.code)) { e.preventDefault(); end(); } };
    for (const v of ['pointerdown', 'pointerup', 'click', 'touchstart']) el.addEventListener(v, e => e.stopPropagation()); addEventListener('keydown', key, true); el.querySelector('button').onclick = end;
    import('./合體技.js').then(m => { if (el.isConnected && getComputedStyle(document.getElementById('book') || el).display === 'none') { pause = m.pauseFn(); pause?.(true); } }).catch(() => {}); }); }   // 手冊開著時遊戲本來就停著

// ── 冒險手冊「寵物」頁 ──
let ui = '', who = [], to = '', look = '';
export function html() { css(); pay(); const s = state(), t = trOf(s), ids = PETS.filter(p => s.own[p.n]).map(p => p.n); if (!ids.length) return ''; const free = ids.filter(n => n !== s.on), N = ALL.filter(g => t.got[g[1]]).length, w = t.now, left = w ? Math.max(0, NEED - w.n) : 0; if (w && ui === 'go') ui = ''; who = who.filter(n => free.includes(n)); if (!to || !open(to)) to = '晨星草原';
  const album = `<button class="tab ${ui === 'book' ? '' : 'on'} tp-b" data-tp="book">📔 紀念品 ${N} / ${ALL.length}</button>`, im = n => `<img alt="" src="${U(n)}" style="height:66px;max-width:32%;object-fit:contain">`;
  let h = `<div class="q trip" style="padding:12px 16px;border-color:#c9a227;flex-wrap:wrap">${w ? `<div style="flex:none;max-width:210px;display:flex;align-items:flex-end">${w.who.map(im).join('')}</div>` : '<span style="font-size:52px;line-height:1">🎒</span>'}<div class="n" style="flex:1 1 240px"><b style="font-size:20px">${w ? left ? `${mapOf(w.m).ic} 正在${w.m}探險` : `🎉 從${w.m}回來了！` : '寵物探險'}</b>
    ${w ? `<div style="height:16px;border-radius:9px;background:#e0cfa0;overflow:hidden;margin:8px 0 5px"><div style="height:100%;width:${Math.min(100, w.n / NEED * 100)}%;background:linear-gradient(90deg,#3aa8a0,#8af0c0)"></div></div><small>${left ? `再答對 <b>${left}</b> 題就回來` : '看看牠們帶了什麼禮物！'}</small>` : `<small>${free.length ? `請沒跟著你的夥伴去探險，答對 ${NEED} 題就會帶禮物回來` : '現在的夥伴正跟著你。再交一個新朋友，或是讓牠休息，就能去探險'}</small>`}</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px">${w ? left ? '' : '<button class="tab on tp-b" data-trip>打開 🎁</button>' : free.length ? `<button class="tab ${ui === 'go' ? '' : 'on'} tp-b" data-tp="go">${ui === 'go' ? '先不要' : '選夥伴出發 ▶'}</button>` : ''}${album}</div></div>`;
  if (ui === 'go' && free.length) h += `<div class="q" style="display:block;border-color:#c9a227"><b>① 選夥伴（最多 ${TEAM} 隻，已選 ${who.length} 隻）</b><div class="tp-w">${free.map(n => `<button class="${who.includes(n) ? 'on' : ''}" data-tw="${n}"><img alt="" loading="lazy" src="${U(n)}">${n}</button>`).join('')}</div>
    <b>② 選要去哪裡</b><div class="tp-w">${MAPS.map(x => { const o = open(x.m), g = x.g.filter(y => t.got[y[1]]).length; return `<button class="${to === x.m ? 'on' : ''}" data-tm="${x.m}" ${o ? '' : 'disabled'}>${o ? `${x.ic} ${x.m}<br>📔 ${g} / ${x.g.length}` : `🔒 ${x.m}<br>你先去看看`}</button>`; }).join('')}</div><button class="tab ${who.length ? 'on' : ''}" style="display:block;width:100%;padding:14px;font-size:19px" data-tgo ${who.length ? '' : 'disabled'}>${who.length ? '出發！🎒' : '先選一隻夥伴'}</button></div>`;
  if (ui === 'book') { const L = ALL.find(g => g[1] === look && t.got[look]); h += `<div class="q" style="display:block;border-color:#c9a227"><b>📔 紀念品收藏冊${N === ALL.length ? '・🏆 全部集滿，探險大師！' : ''}</b><small style="display:block;font-size:16.5px;line-height:1.6;margin:5px 0">${L ? `${L[0]} <b>${L[1]}</b>：${L[2].replaceAll('{a}', '寵物')}` : N ? '點一下紀念品，看看它的故事' : '派寵物去探險，就會慢慢找到紀念品'}</small>${MAPS.map(x => `<div style="margin-top:8px;font-weight:bold">${x.ic} ${x.m}${t.set[x.m] ? ' 🏅' : ''}</div><div class="tp-w g">${x.g.map(g => t.got[g[1]] ? `<button class="${look === g[1] ? 'on' : ''}" data-tl="${g[1]}"><i>${g[0]}</i>${g[1]}</button>` : '<button disabled><i>❔</i>還沒找到</button>').join('')}</div>`).join('')}
    ${t.log.length ? `<b style="display:block;margin-top:8px">📖 最近的探險日記</b>${t.log.map(l => `<small style="margin-top:4px">${mapOf(l.m)?.ic || ''} ${l.s}</small>`).join('')}` : ''}</div>`; }
  return h; }
export function wire(el, redraw) { const on = (q, f) => el.querySelectorAll(q).forEach(b => b.addEventListener('click', () => { f(b.dataset); redraw(); }));
  on('[data-tp]', d => { ui = ui === d.tp ? '' : d.tp; }); on('[data-tm]', d => { to = d.tm; }); on('[data-tl]', d => { look = d.tl; });
  on('[data-tw]', d => { const n = d.tw; who = who.includes(n) ? who.filter(x => x !== n) : who.length < TEAM ? [...who, n] : who; });
  on('[data-tgo]', () => { if (send(to, who)) { ui = ''; who = []; } }); el.querySelector('[data-trip]')?.addEventListener('click', () => show()); }
