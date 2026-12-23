// ════════ 出題引擎載入＋「⚙️ 出題設定」按鈕（家長／玩家調整題目出現機率） ════════
import QE from '../資料/出題引擎.js';
window.QE = QE;
const b = document.createElement('a');
b.href = new URL('./出題設定.html', import.meta.url).href + (/星落鎮格局/.test(decodeURIComponent(location.pathname)) ? '' : '?back=' + encodeURIComponent(location.pathname + location.search)); b.textContent = '⚙️ 出題設定';
// ↑ 草原、森林也有這顆鈕，設定完回原地圖
b.style.cssText = 'position:fixed;left:12px;bottom:58px;z-index:40;font:bold 14px "Microsoft JhengHei",sans-serif;color:#ffe27a;background:#1a1f30cc;border:1px solid #c9a227;border-radius:10px;padding:6px 10px;text-decoration:none';
document.body.appendChild(b);
