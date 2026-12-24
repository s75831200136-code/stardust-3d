// ════════ 出題引擎載入＋「⚙️ 出題設定」按鈕（家長／玩家調整題目出現機率） ════════
import QE from '../資料/出題引擎.js';
window.QE = QE;
const b = document.createElement('a');
b.href = new URL('./出題設定.html', import.meta.url).href + (/星落鎮格局/.test(decodeURIComponent(location.pathname)) ? '' : '?back=' + encodeURIComponent(location.pathname + location.search)); b.textContent = '⚙'; b.title = '出題設定（家長）'; b.setAttribute('aria-label', '出題設定（家長）');
// ↑ 草原、森林也有這顆鈕，設定完回原地圖
// 低調版（2026-12-23 yi：「出題設定的那個按鈕不要太明顯」）：只有小齒輪、沒有文字、半透明
// 2026-12-24 v338：原本被「星門傳送」按鈕整個蓋住 → 改成跟著 #sgBtn 的下緣放、靠右對齊；可按範圍 44×44（圖示仍是小的）
b.textContent = '⚙\uFE0E';
b.id = 'gearBtn';
b.style.cssText = 'position:fixed;right:6px;top:calc(min(26vw,190px) + 4px);z-index:59;width:44px;height:44px;display:flex;align-items:center;justify-content:center;font:24px/1 sans-serif;color:#ffffff;text-shadow:0 0 3px #0b1030,0 1px 2px #0b1030;background:transparent;border:none;opacity:.55;text-decoration:none;transition:opacity .2s;-webkit-tap-highlight-color:transparent;touch-action:manipulation';
b.onmouseenter = () => b.style.opacity = '.9'; b.onmouseleave = () => b.style.opacity = '.55';
document.body.appendChild(b);
const put = (k, v) => { if (b.style[k] !== v) b.style[k] = v; };
function place() {
  const sg = document.getElementById('sgBtn');
  if (sg && sg.style.display === 'none') { put('display', 'none'); return; }   // 戰鬥、對話、開面板時星門按鈕會藏起來，齒輪跟著藏
  put('display', 'flex');
  const m = document.getElementById('mini'), el = sg && sg.offsetWidth ? sg : m && m.offsetWidth ? m : null;
  if (!el) return;   // 都沒有就用上面的預設位置
  const r = el.getBoundingClientRect();
  put('top', `${Math.round(r.bottom + 4)}px`); put('right', `${Math.max(0, Math.round(innerWidth - r.right))}px`);
}
place(); setInterval(place, 300); addEventListener('resize', place);
