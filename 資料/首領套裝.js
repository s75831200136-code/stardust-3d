// ════════ 首領套裝（v474）：掉落慶祝畫面、挑戰前的預覽、背包說明、冒險手冊那一頁 ════════
// 資料在 合成裝備.js 的 SETS；掉落機率在 材料掉落.js 的 SET_RATE；身上的樣子在 裝備外觀.js
import { SETS, setIds, fourText, gearOf, hasGear, wornGear, wearGear, effText, SLOTS, RANKS } from './合成裝備.js';
import { itemIcon } from './道具圖示.js'; import { SET_RATE, setLv, accUp } from './材料掉落.js'; import { pauseFn } from './合體技.js'; import { NB, nightN } from './夜晚首領.js'; import { winN } from './月蝕獅王.js';
// 戰鬥收好、畫面中間沒有別的視窗（上面的小提示不算，不然會等很久）
const clear = () => { const b = document.getElementById('battle'); return !document.hidden && !(b && getComputedStyle(b).display !== 'none') && !!pauseFn() && [0.5, 0.7].every(y => document.elementFromPoint(innerWidth / 2, innerHeight * y)?.id === 'c'); };
const col = b => RANKS[SETS[b].rank || '首領'].c, BS = Object.keys(SETS).filter(b => !SETS[b].rank), INF = Object.keys(SETS).filter(b => SETS[b].rank);   // INF＝無限套裝（v476）
const C = RANKS.首領.c, have = b => setIds(b).filter(hasGear).length;
export const total = () => BS.reduce((a, b) => a + have(b), 0), ALL = BS.length * 4;
const cell = (n, s, big) => { const ok = hasGear(n); return `<span title="${n}" style="display:inline-block;position:relative;width:${s}px;height:${s}px;vertical-align:middle;${ok ? '' : 'filter:grayscale(1) brightness(.45);opacity:.8'}">${itemIcon(n, s)}</span>${big ? '' : ok ? '<i style="font-style:normal;color:#7cff9a;font-size:16px">✔</i>' : ''}`; };

// 挑戰首領之前：這一套有幾件、這個難度多容易掉
export function gateRow(name) {
  if (!SETS[name]) return ''; const n = have(name), r = SET_RATE[setLv(name)];
  return `<div style="display:flex;align-items:center;justify-content:center;gap:10px;margin:8px 0 0;padding:4px 12px;border-radius:14px;background:#0004;font-size:18px;flex-wrap:wrap"><b style="color:${C}">🎁 ${SETS[name].n}套裝 ${n}／4</b>${setIds(name).map(x => cell(x, 38)).join('')}<span style="color:#cfe4ff">${n > 3 ? '整套都有了！' : `打贏有 ${Math.round(r[0] * 100)}% 機會掉 1 件，<b style="color:#ffe27a">答對越多機會越高</b>（全對 +25%）`}</span></div>`;
}
// 背包點開一件：湊幾件有什麼加成
export function setNote(b) {
  const w = wornGear(), n = ['weapon', 'body', 'head', 'acc'].filter(s => w[s]?.set === b).length, L = (k, t) => `<div style="opacity:${n >= k ? 1 : .6}">${n >= k ? '✅' : '▫️'} 穿 ${k} 件：${t}</div>`;
  return `<div class="nt" style="text-align:left"><b style="color:${col(b)}">${SETS[b].n}套裝</b>（穿著 ${n}／4，有 ${have(b)}／4）${L(2, '❤️ 血量 +4%')}${L(4, fourText(b))}</div>`;
}
// 冒險手冊
export function page() {
  return INF.map(b => `<div class="q" style="border-color:${col(b)}"><div class="n"><b style="color:${col(b)}">♾️ ${SETS[b].n}套裝</b><small>${SETS[b].p.map((x, i) => [SETS[b].need[i], x[0]]).sort((x, y) => x[0] - y[0]).map(([n, x]) => `第 ${n} 隻：${x}`).join('・')}<br>在精神時光屋的「無限首領戰」打贏第幾隻，就一定拿到！<br>穿 2 件血量 +4%・穿 4 件 ${fourText(b)}</small></div><div style="flex:none;white-space:nowrap">${setIds(b).map(x => cell(x, 52)).join(' ')}</div><span class="tag ${have(b) > 3 ? 't-done' : 't-none'}">${have(b)}／4</span></div>`).join('')
    + `<div class="sum">🎁 打贏首領，有機會掉牠的裝備！全部 <b>${total()}／${ALL}</b> 件。難度越高越容易掉，很幸運的時候，一次掉一整套！</div>` + BS.map(b => `<div class="q"><div class="n"><b style="color:${C}">${SETS[b].n}套裝</b><small>打贏${b}・穿 2 件血量 +4%・穿 4 件 ${fourText(b)}</small></div><div style="flex:none;white-space:nowrap">${setIds(b).map(x => cell(x, 52)).join(' ')}</div><span class="tag ${have(b) > 3 ? 't-done' : 't-none'}">${have(b)}／4</span></div>`).join('')
    + `<div class="sum">🌙 <b>夜晚的首領</b>（打贏 ${Object.keys(NB).filter(nightN).length + (winN() ? 1 : 0)}／6 隻）：打贏英雄難度後，挑戰畫面可以選「夜晚」<br>${[...Object.keys(NB).map(b => [NB[b].n, nightN(b)]), ['月蝕獅王（黑夜森林）', winN()]].map(([n, k]) => `${k ? '✅' : '▫️'} ${n}`).join('　')}</div>`
    + `<div class="sum">掉 1 件的機會：普通 15%・英雄 30%・傳說 45%・神話 70%。<br><b>這場答對越多，機會越高</b>：答對七成 +5%、八成 +10%、九成 +15%、全對 +25%。<br>運氣不好也沒關係，多打幾次一定會掉。</div>`;
}

// 掉落：等戰鬥畫面收好再跳出來；可以直接穿上
const CSS = `#bset{position:fixed;inset:0;z-index:215;display:flex;align-items:center;justify-content:center;background:#060a20d0;font-family:"Microsoft JhengHei","PingFang TC",sans-serif;color:#fff;touch-action:manipulation;user-select:none;-webkit-user-select:none}
#bset .bx{position:relative;width:min(780px,94vw);max-height:96vh;overflow:auto;box-sizing:border-box;border:5px solid #ffb35a;border-radius:30px;padding:16px 22px 20px;text-align:center;background:radial-gradient(circle at 50% 35%,#a8461e,#2a1040 72%);box-shadow:0 14px 50px #000c;animation:bsIn .4s cubic-bezier(.2,1.6,.5,1)}
#bset h2{margin:0 0 4px;font-size:36px;color:#ffe27a;text-shadow:0 3px 0 #0007}#bset p{margin:4px 0;font-size:21px;line-height:1.45}#bset .g{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:10px 0}
#bset .c{box-sizing:border-box;width:164px;padding:10px 6px;border-radius:20px;border:3px solid #ffb35a;background:#0005}#bset .c b{display:block;font-size:20px;color:#ffd0a0}#bset .c small{display:block;font-size:16px;line-height:1.35}#bset .c svg{animation:bsUp 2s ease-in-out infinite}#bset .one .c{width:300px}
#bset button{min-height:58px;margin:6px;padding:8px 30px;border:none;border-radius:30px;font:900 22px "Microsoft JhengHei","PingFang TC",sans-serif;background:linear-gradient(#ffe27a,#f0a020);color:#4a2a00}#bset .b{background:#fff3;color:#fff}
@keyframes bsIn{from{transform:scale(.6);opacity:0}}@keyframes bsUp{50%{transform:translateY(-8px)}}
@media (max-width:600px),(max-height:520px){#bset h2{font-size:25px}#bset p{font-size:16px}#bset .c{width:120px;padding:6px 4px}#bset .c svg{height:60px}#bset button{min-height:46px;font-size:18px}}@media (prefers-reduced-motion:reduce){#bset *{animation:none!important}}`;
export function show(L) { let ok = 0, n = 0; const t = setInterval(() => { n++; ok = clear() ? ok + 1 : 0; if (ok >= 2 || n > 120) { clearInterval(t); if (n <= 120) card(L); } }, 500); }
export function card(L) {
  if (document.getElementById('bset')) return; if (!document.getElementById('bsetCss')) { const s = document.createElement('style'); s.id = 'bsetCss'; s.textContent = CSS; document.head.appendChild(s); }
  const b = gearOf(L[0]).set, sp = SETS[b].rank, all = have(b) > 3, whole = L.length > 1, pause = pauseFn(), el = document.createElement('div'); el.id = 'bset'; pause?.(true);
  el.innerHTML = `<div class="bx"><h2>${sp ? all ? '♾️ 無限套裝集滿了！超級強！' : '♾️ 拿到無限裝備了！' : whole ? '🎉 太幸運了！一次掉好多件！' : all ? '👑 整套集滿了！' : '🎁 首領裝備掉下來了！'}</h2><p><b style="color:${sp ? col(b) : '#ffd0a0'}">${SETS[b].n}套裝</b>　現在有 ${have(b)}／4 件${!sp && accUp() ? `　🎯 這場答對 ${Math.floor(globalThis.__ACC * 100)}%，掉落機會 +${accUp() * 100 | 0}%` : ''}</p><div class="g ${whole ? '' : 'one'}">${L.map(n => { const g = gearOf(n); return `<div class="c">${itemIcon(n, whole ? 84 : 130)}<b>${n}</b><small>${SLOTS[g.slot]}</small><small>${effText(g)}</small>${whole ? '' : `<small style="color:#ffe9b0">${g.lore}</small>`}</div>`; }).join('')}</div><p style="font-size:18px">穿 2 件：❤️ 血量 +4%　穿 4 件：${fourText(b)}</p><button data-w>現在穿上！</button><button class="b" data-x>先收進背包</button></div>`;
  const end = () => { el.remove(); pause?.(false); };
  el.querySelector('[data-x]').onclick = end; el.querySelector('[data-w]').onclick = () => { const w = wornGear(); for (const n of L) if (w[gearOf(n).slot]?.id !== n) wearGear(n); end(); };
  for (const t of ['pointerdown', 'pointerup', 'click', 'touchstart', 'keydown']) el.addEventListener(t, e => e.stopPropagation()); document.body.appendChild(el);
}
