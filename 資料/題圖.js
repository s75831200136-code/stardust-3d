// 題目配圖：q.pic 是表情符號，或 資料/題圖/ 裡的圖檔名（.webp／.png／.jpg）
// 圖放在題目文字同一行右側、小尺寸，不另佔一整行（戰鬥面板要留空間給 6 個選項）
const BASE = new URL('./題圖/', import.meta.url);
export function picHTML(q) {
  const p = q && q.pic; if (!p) return '';
  const box = 'display:inline-flex;vertical-align:middle;align-items:center;justify-content:center;margin:0 0 0 12px;';
  if (/\.(webp|png|jpe?g)$/i.test(p))
    return `<span class="q-pic" style="${box}"><img src="${new URL(p, BASE).href}" alt="" style="height:min(114px,15vh);width:auto;border-radius:10px;background:#fff;padding:3px;box-shadow:0 2px 8px #0006"></span>`;
  return `<span class="q-pic" style="${box}font-size:min(46px,6.5vh);line-height:1">${p}</span>`;
}
