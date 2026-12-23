// ════════ 出題引擎載入＋「⚙️ 出題設定」按鈕（家長／玩家調整題目出現機率） ════════
import QE from '../資料/出題引擎.js';
window.QE = QE;
const b = document.createElement('a');
b.href = new URL('./出題設定.html', import.meta.url).href + (/星落鎮格局/.test(decodeURIComponent(location.pathname)) ? '' : '?back=' + encodeURIComponent(location.pathname + location.search)); b.textContent = '⚙'; b.title = '出題設定（家長）'; b.setAttribute('aria-label', '出題設定（家長）');
// ↑ 草原、森林也有這顆鈕，設定完回原地圖
// 低調版（2026-12-23 yi：「出題設定的那個按鈕不要太明顯」）：只剩小齒輪、半透明，放在右上小地圖下方（左下會跟手機搖桿太近）
b.style.cssText = 'position:fixed;right:6px;top:calc(min(26vw,190px) + 4px);z-index:40;width:26px;height:26px;display:flex;align-items:center;justify-content:center;font:16px sans-serif;color:#ffffff;background:transparent;border:none;opacity:.28;text-decoration:none;transition:opacity .2s';
b.onmouseenter = () => b.style.opacity = '.85'; b.onmouseleave = () => b.style.opacity = '.28';
document.body.appendChild(b);
