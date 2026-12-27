// ════════ 道具交換（v395）：用不到的道具換材料，在藥水店薄荷那裡 ════════
// 每天最多 5 次；換之前一定要按確認；地圖核心、首領的寶物、星塵原石不能換
import { potions, addPotion } from '../資料/背包.js';
import { DROP_TABLE, CRAFT_SAVE_KEY, familyOf } from '../資料/材料掉落.js';
import { itemIcon } from '../資料/道具圖示.js';

export const SWAP_MAX = 5;
const KEY = 'stardust3d-swap-v1', NAMES = { ult: '流星碎晶', small: '星露小藥水', big: '星辰大藥水', cookie: '星星餅乾', hint: '鴉羽提示' };
const WAYS = [['ult', 3, 0], ['small', 3, 0], ['big', 3, 0], ['cookie', 4, 0], ['hint', 4, 0], ['ult', 8, 1]];   // [用什麼, 幾個, 0 普通／1 稀有]
const TIER = {}; for (const list of Object.values(DROP_TABLE)) for (const [n, t] of list) TIER[n] = Math.max(TIER[n] ?? 0, t);
const OK = n => !['地圖核心', '首領之心'].includes(familyOf(n)) && n !== '星塵原石';
const MATS = [Object.keys(TIER).filter(n => OK(n) && TIER[n] < 2), Object.keys(TIER).filter(n => OK(n) && TIER[n] === 2)];
const rd = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } }, today = () => new Date().toLocaleDateString('sv');
export const swapLeft = () => { const s = rd(KEY); return s.d === today() ? Math.max(0, SWAP_MAX - (s.n | 0)) : SWAP_MAX; };

const css = document.createElement('style');
css.textContent = `.pshop .sw{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:8px 0}
.pshop .sw button{display:flex;align-items:center;gap:8px;min-height:60px;padding:6px 10px;border:2px solid #ffffff33;border-radius:14px;background:#ffffff14;color:#fff;font:bold 16px inherit;font-family:inherit;text-align:left;cursor:pointer}
.pshop .sw svg{width:40px;height:40px;flex:none}.pshop .sw small{display:block;font-size:14px;color:#bff0dc;font-weight:normal}
.pshop .swask{text-align:center;font-size:20px;line-height:1.7;margin:14px 0}.pshop .swask b{color:#ffe27a}.pshop .swask svg{width:64px;height:64px;vertical-align:middle}
.pshop .swbtn{display:flex;gap:12px;justify-content:center;margin:10px 0}.pshop .swbtn button{min-height:52px}`;
document.head.appendChild(css);

// el：藥水店的外框；back：回藥水店；toast：提示
export function openSwap(el, { back, toast }) {
  let way = null, mat = null;
  const cost = w => `${NAMES[w[0]]} ×${w[1]}`;
  function draw(msg) {
    const have = potions(), left = swapLeft(), bag = rd(CRAFT_SAVE_KEY).bag || {};
    const body = !way ? WAYS.map((w, i) => `<div class="row"><div class="ic">${itemIcon(NAMES[w[0]], 64)}</div><div class="t"><b>${cost(w)}</b><span class="own">你有 ${have[w[0]] | 0} 個</span><div class="d">換${w[2] ? '<b style="font-size:inherit">稀有材料</b>' : '普通材料'} 1 個，自己選</div></div><button class="buy" data-way="${i}" ${!left || (have[w[0]] | 0) < w[1] ? 'disabled' : ''}>${!left ? '明天再來' : (have[w[0]] | 0) < w[1] ? '不夠' : '選材料'}</button></div>`).join('')
      : !mat ? `<div class="sw">${MATS[way[2]].map(n => `<button data-mat="${n}">${itemIcon(n, 40)}<span>${n}<small>背包裡 ${bag[n] | 0} 個</small></span></button>`).join('')}</div>`
      : `<div class="swask">${itemIcon(NAMES[way[0]], 64)} <b>${cost(way)}</b>　➜　${itemIcon(mat, 64)} <b>${mat} ×1</b><br>確定要換嗎？換了就不能換回來喔。</div><div class="swbtn"><button class="buy" data-yes>✅ 確定換</button><button class="psell" data-no>↩ 再想想</button></div>`;
    el.innerHTML = `<div class="box"><h2>🔄 道具交換</h2><div class="say">薄荷：「${msg || (!way ? '用不到的道具，可以跟我換材料！' : !mat ? '你想要哪一種材料？' : '看清楚再按確定喔。')}」　今天還能換 <b style="color:#ffe27a">${left}</b> 次</div>${body}<button class="close" data-back>↩ ${way ? '回上一步' : '回藥水店'}</button></div>`;
  }
  el.__swap = b => {   // 藥水店的點擊先交給這裡
    const d = b.dataset;
    if ('back' in d) { if (mat) mat = null; else if (way) way = null; else { el.__swap = null; return back(); } return draw(); }
    if (d.way) { way = WAYS[+d.way]; return draw(); }
    if (d.mat) { mat = d.mat; return draw(); }
    if ('no' in d) { mat = null; return draw(); }
    if ('yes' in d) {
      if (!swapLeft() || (potions()[way[0]] | 0) < way[1] || !MATS[way[2]].includes(mat)) { way = mat = null; return draw('咦，數量不夠了。'); }
      const S = rd(CRAFT_SAVE_KEY), n = SWAP_MAX - swapLeft() + 1; (S.bag ||= {})[mat] = (S.bag[mat] | 0) + 1;
      try { localStorage.setItem(KEY, JSON.stringify({ d: today(), n })); addPotion(way[0], -way[1]); localStorage.setItem(CRAFT_SAVE_KEY, JSON.stringify(S)); } catch { return draw('存檔滿了，先不要換。'); }
      toast(`🔄 用 ${cost(way)} 換到 ${mat} ×1（共 ${S.bag[mat]} 個）`); const m = mat; way = mat = null; draw(`${m}給你，拿去合成吧！`);
    }
  };
  draw();
}
