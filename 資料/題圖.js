// 題目配圖：q.pic 是表情符號，或 資料/題圖/ 裡的圖檔名（.webp／.png／.jpg）
// 圖放在題目文字同一行右側、小尺寸，不另佔一整行（戰鬥面板要留空間給 6 個選項）
const BASE = new URL('./題圖/', import.meta.url);
// v470：題圖預先抓好（題庫載入後在背景抓，一次 2 張），留在記憶體裡，之後斷網也看得到。還沒抓到的圖：那一題先不出（出題引擎用 picOK 挑題）
const LIVE = typeof document !== 'undefined' && typeof fetch === 'function', HAVE = {}, WAIT = new Set(), GET = {}, isFile = p => typeof p === 'string' && /\.(webp|png|jpe?g)$/i.test(p);
export const picOK = q => !LIVE || !isFile(q?.pic) || !!HAVE[q.pic];
const grab = p => HAVE[p] ? Promise.resolve(true) : GET[p] ||= fetch(new URL(p, BASE).href).then(r => r.ok ? r.blob() : null).then(b => { if (!b || !b.size) return false; HAVE[p] = URL.createObjectURL(b); WAIT.delete(p); return true; }).catch(() => false).finally(() => { delete GET[p]; });
let busy = false, tm = 0;
async function run() {
  if (busy) return; busy = true; clearTimeout(tm); const L = [...WAIT], work = async () => { while (L.length) await grab(L.shift()); };
  await Promise.all([work(), work()]); busy = false; if (WAIT.size) tm = setTimeout(run, 30000);   // 有沒抓到的：30 秒後或恢復連線時再試
}
export function preload(qs) { if (!LIVE) return; let n = 0; for (const q of qs) if (isFile(q.pic) && !HAVE[q.pic] && !WAIT.has(q.pic)) { WAIT.add(q.pic); n++; } if (n) setTimeout(run, 1500); }
if (LIVE) addEventListener('online', () => { if (WAIT.size) run(); });
// 要出這一題了：圖有沒有？沒有就馬上抓一次，最多等 ms；回傳 false＝這題先換掉
export const picWait = async (q, ms = 4000) => picOK(q) || Promise.race([grab(q.pic), new Promise(r => setTimeout(() => r(false), ms))]);
export function picHTML(q) {
  const p = q && q.pic; if (!p) return '';
  const box = 'display:inline-flex;vertical-align:middle;align-items:center;justify-content:center;margin:0 0 0 12px;';
  if (/\.(webp|png|jpe?g)$/i.test(p))
    return `<span class="q-pic" style="${box}"><img src="${HAVE[p] || new URL(p, BASE).href}" alt="" style="height:min(114px,15vh);width:auto;border-radius:10px;background:#fff;padding:3px;box-shadow:0 2px 8px #0006"></span>`;
  return `<span class="q-pic" style="${box}font-size:min(46px,6.5vh);line-height:1">${p}</span>`;
}
