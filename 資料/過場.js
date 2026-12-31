// ════════ 地圖切換過場（星落鎮、迷霧森林、晨星草原共用） ════════
// go(網址, 目的地)：畫面淡出成黑底＋目的地名稱，再換頁；到了新地圖 arrive() 讓畫面從黑淡入、名稱飄出來
// prefetch(網址)：走近城門時先偷偷載入下一張地圖，換頁比較快
export const PLACES = {
  town: { name: '星落鎮', sub: '勇者們的家・星核最後的光落下的地方', icon: '🏰', bg: 'linear-gradient(#1a2a5a,#0a1028)' },
  forest: { name: '迷霧森林', sub: '霧裡藏著星紋碎片和獅王的咆哮', icon: '🌲', bg: 'linear-gradient(#123a2a,#06140e)' },
  night: { name: '黑夜森林', sub: '月光照進森林，躲起來的朋友都出來了', icon: '🌙', bg: 'linear-gradient(#1a2a66,#060a20)' },   /* v416 */
  meadow: { name: '晨星草原', sub: '清晨的露水和史萊姆在草地上閃閃發光', icon: '🌾', bg: 'linear-gradient(#2a4a2a,#0e1a0a)' },
  valley: { name: '風鳴山谷', sub: '風聲在峽谷裡迴盪，吊橋和風車都在唱歌', icon: '⛰️', bg: 'linear-gradient(#2a3a5a,#0a1222)' },
  ruins: { name: '星落遺跡', sub: '古城廢墟裡，落下的星石還在發光', icon: '🏛️', bg: 'linear-gradient(#3a2a5a,#120a22)' },   /* v298 */
  shiyu: { name: '石語城', sub: '石頭會說話的學者之城，藏著星核碎片的線索', icon: '📚', bg: 'linear-gradient(#2a5a7a,#0c1c2c)' },   /* v309 */
  thunder: { name: '雷光高原', sub: '雲裡一直在打雷，最高的岩柱頂端好像有什麼', icon: '⚡', bg: 'linear-gradient(#4a3a8a,#120e30)' },   /* v312 */
  shore: { name: '星砂海岸', sub: '沙子裡藏著小小的星星，海浪一波一波唱著歌', icon: '🏖️', bg: 'linear-gradient(#1a7a9a,#06283c)' },   /* v316 */
  mirror: { name: '鏡之湖', sub: '水面底下，有另一座星落鎮', icon: '🪞', bg: 'linear-gradient(#3a6a9a,#0a1a34)' },   /* v345 */
  chamber: { name: '精神時光屋', sub: '屋子裡過一年，外面只過一下下', icon: '⏳', bg: 'linear-gradient(#5f7ec4,#1a2a5a)' },   /* v449 */
  harbor: { name: '潮汐港', sub: '全世界的船，都會在這裡停一停', icon: '⚓', bg: 'linear-gradient(#1f6fa8,#0a1f3a)' },   /* v320 */
};
const KEY = 'stardust3d-arrive';
const CSS = `
#fade{position:fixed;inset:0;z-index:9000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;opacity:0;pointer-events:none;transition:opacity .45s ease;font-family:"Microsoft JhengHei","PingFang TC",sans-serif;color:#fff}
#fade.on{opacity:1;pointer-events:auto}
#fade .ic{font-size:54px;filter:drop-shadow(0 0 16px #ffe27a88)}
#fade .nm{font-size:40px;font-weight:bold;letter-spacing:8px;color:#ffe27a;text-shadow:0 0 20px #c9a22788}
#fade .sb{font-size:16px;color:#cfd8f0;letter-spacing:2px}
#fade .ld{margin-top:14px;width:160px;height:5px;border-radius:3px;background:#ffffff22;overflow:hidden}
#fade .ld i{display:block;height:100%;width:40%;background:linear-gradient(90deg,transparent,#ffe27a,transparent);animation:fdL 1s linear infinite}
@keyframes fdL{from{transform:translateX(-100%)}to{transform:translateX(250%)}}
#arrive{position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:8999;text-align:center;pointer-events:none;font-family:"Microsoft JhengHei","PingFang TC",sans-serif;opacity:0;transition:opacity .8s ease,transform .8s ease}
#arrive.on{opacity:1;transform:translate(-50%,-8px)}
#arrive b{display:block;font-size:42px;letter-spacing:10px;color:#ffe27a;text-shadow:0 2px 12px #000,0 0 24px #c9a227aa}
#arrive span{font-size:16px;color:#fff;text-shadow:0 2px 8px #000;letter-spacing:2px}
@media (max-height:520px){#fade .nm,#arrive b{font-size:30px}#fade .ic{font-size:40px}#arrive{top:16%}}
`;
let css = false;
function sheet() { if (css) return; css = true; const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); }
function fadeEl(p) {
  sheet(); let el = document.getElementById('fade');
  if (!el) { el = document.createElement('div'); el.id = 'fade'; document.body.appendChild(el); }
  el.style.background = p.bg;
  el.innerHTML = `<div class="ic">${p.icon}</div><div class="nm">${p.name}</div><div class="sb">${p.sub}</div><div class="ld"><i></i></div>`;
  return el;
}

let going = false;
export function go(url, place) {
  if (going) return; going = true;
  const p = PLACES[place] || PLACES.town;
  try { sessionStorage.setItem(KEY, place); } catch {}
  const el = fadeEl(p); el.offsetWidth; el.classList.add('on');
  setTimeout(() => { location.href = url; }, 500);
  setTimeout(() => { going = false; }, 4000);   // 萬一沒換成頁（離線等），4 秒後可以再按
}

// 到達：黑幕淡出＋地名
export function arrive(place, { delay = 300 } = {}) {
  let from = null; try { from = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); } catch {}
  if (!from) return false;   // 直接開網址（不是從別張地圖走過來）就不演
  const p = PLACES[place] || PLACES.town, el = fadeEl(p); el.classList.add('on'); el.style.transition = 'none';
  const done = () => setTimeout(() => {
    el.style.transition = ''; el.classList.remove('on');
    const a = document.createElement('div'); a.id = 'arrive'; a.innerHTML = `<b>${p.icon} ${p.name}</b><span>${p.sub}</span>`; document.body.appendChild(a);
    requestAnimationFrame(() => a.classList.add('on'));
    setTimeout(() => { a.classList.remove('on'); setTimeout(() => a.remove(), 900); }, 2400);
  }, delay);
  // v470：黑幕等到材質都準備好、畫面連續 12 格都順了才打開；最多多等 3 秒
  const calm = () => { const t0 = performance.now(); let l = t0, n = 0, sk = -1; const f = t => { const s = window.__R?.shaderSkips | 0; n = t - l < 45 && s === sk ? n + 1 : 0; l = t; sk = s; if (n >= 12 || t - t0 > 3000) done(); else requestAnimationFrame(f); }; requestAnimationFrame(f); };
  if (document.readyState === 'complete') calm(); else addEventListener('load', calm, { once: true });
  return true;
}

const pre = new Set();
export function prefetch(url) {
  if (pre.has(url)) return; pre.add(url);
  const l = document.createElement('link'); l.rel = 'prefetch'; l.href = url; document.head.appendChild(l);
  fetch(url).catch(() => {});   // 讓 service worker 也存一份
}
