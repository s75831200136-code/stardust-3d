// ════════ 學習紀錄（2026-12-25 v374）：每一題的題目、選了什麼、正確答案，和每天玩多久 ════════
// 只存在這台裝置。家長有設定「手機看答題狀況」才會載入 傳送紀錄.js 傳到家長自己的試算表，沒設定就不連任何網路。舊的作答存檔（stardust3d-learn-v1）格式完全不動，這裡另外存：
//   stardust3d-ans-YYYY-MM-DD ＝ 那一天的作答，一行一題（壞掉一行不影響其他行；加一題只要接在後面，不用整份重寫）
//   stardust3d-play-v1        ＝ { v: 1, d: { 'YYYY-MM-DD': 玩了幾秒 } }
// 用法：LREC({ src 在哪裡, s 科目, u 單元, q 題目, a 正確答案, p 選的答案, ok, ms, n 第幾次作答, qid, h 用了鴉羽提示 })
//   每行最後一格 h（v409）：1＝用了鴉羽、0＝沒用；更早的紀錄沒有這一格＝不知道
//   LREC.rows() 讀全部作答、LREC.play() 讀每天秒數、LREC.flush() 馬上寫入
const PRE = 'stardust3d-ans-', PKEY = 'stardust3d-play-v1';
const DAYS = 90, DAY_CH = 150000, ALL_CH = 600000, PLAY_DAYS = 400, WAIT = 1500;   // 上限：90 天、一天約 800 題、全部約 60 萬字
const IDLE = 180000;   // 3 分鐘沒碰畫面就先不算時間
const W = typeof window !== 'undefined' && typeof localStorage !== 'undefined';
const raw = W ? Storage.prototype.setItem : null, put = (k, v) => raw.call(localStorage, k, v);
const day = (t = Date.now()) => new Date(t).toLocaleDateString('sv');
const keys = () => { const o = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(PRE)) o.push(k); } return o.sort(); };

// 題目裡的圖和標籤變成文字：圖有寫 data-t 的，換成〔說明〕
export const plain = (h, max = 160) => { const t = String(h ?? '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<svg\b[^>]*?data-t="([^"]*)"[\s\S]*?<\/svg>/g, '〔$1〕').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<img\b[^>]*?data-t="([^"]*)"[^>]*>/g, '〔$1〕')
  .replace(/<\/?(br|div|p|li)\b[^>]*>/gi, ' ').replace(/<\/?[a-z][^>]*>/gi, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim(); return t.length > max ? t.slice(0, max - 1) + '…' : t; };

let buf = [], tm = 0, seq = Math.floor(Math.random() * 1296), checked = '';
const tries = new Map();   // 小活動答錯可以再試：同一題第幾次
export function LREC(e) {
  if (!W) return;
  try {
    const t = LREC.last = Date.now(), q = plain(e.q), a = plain(e.a, 80), p = e.p == null ? '' : plain(e.p, 80), k = e.src + '|' + q + '|' + a; let n = e.n;
    if (!n) { n = (tries.get(k) || 0) + 1; if (e.ok || tries.size > 60) tries.delete(k); if (!e.ok) tries.set(k, n); }
    buf.push([day(t), JSON.stringify([t.toString(36) + '-' + (seq++ % 1296).toString(36).padStart(2, '0') + Math.floor(Math.random() * 1296).toString(36).padStart(2, '0'), t, e.s || 'other', e.u || '', q, a, p, e.ok ? 1 : 0, Math.round(e.ms || 0), e.src || '', n, e.qid || '', e.h ? 1 : 0])]);
    if (buf.length > 300) buf.shift();   // 一直存不進去時，記憶體裡最多留 300 題
    if (!tm) tm = setTimeout(flush, WAIT);   // 晚一點再寫，不跟答題的動畫搶時間
  } catch (err) { console.warn('學習紀錄', err); }
}
const tail = (s, max) => { if (s.length <= max) return s; const i = s.indexOf('\n', s.length - max); return i < 0 ? '' : s.slice(i + 1); };   // 太長就從最舊的開始丟
function trim() {   // 每天第一次寫入時檢查一次總量
  const L = keys(); while (L.length > DAYS) localStorage.removeItem(L.shift());
  let n = L.reduce((s, k) => s + localStorage.getItem(k).length, 0); while (n > ALL_CH && L.length > 1) { const k = L.shift(); n -= localStorage.getItem(k).length; localStorage.removeItem(k); }
}
const dropOld = keep => { const k = keys().find(x => x !== keep); if (k) localStorage.removeItem(k); return !!k; };   // 空間不夠：先丟最舊的一天
export function flush() {
  clearTimeout(tm); tm = 0; if (!W || !buf.length) return;
  try {
    const by = {}; for (const [d, r] of buf) (by[d] ||= []).push(r);
    for (const d in by) { const k = PRE + d; let v = localStorage.getItem(k); v = tail((v ? v + '\n' : '') + by[d].join('\n'), DAY_CH);
      for (;;) { try { put(k, v); break; } catch (e) { if (dropOld(k)) continue; if (v.length > 4000) { v = tail(v, v.length >> 1); continue; } throw e; } }
      buf = buf.filter(x => x[0] !== d); if (checked !== d) { checked = d; trim(); } }
  } catch (e) { console.warn('學習紀錄存不進去，遊戲照常進行', e?.name); }
}
export const rows = () => { flush(); return keys().flatMap(k => localStorage.getItem(k).split('\n').map(l => { try { const [id, t, s, u, q, a, p, ok, ms, w, n, qid, h] = JSON.parse(l); return { id, t, s, u, q, a, p, ok, ms, w, n, qid, h }; } catch { return null; } }).filter(Boolean)); };
const rdPlay = () => { try { const o = JSON.parse(localStorage.getItem(PKEY)); if (o?.v === 1 && o.d) return o; } catch { /* 壞掉就重新開始 */ } return { v: 1, d: {} }; };
export const play = () => rdPlay().d;

// ── 遊玩時間：畫面開著才算；切到別的 App、關螢幕、3 分鐘沒碰都不算 ──
let on = false;
export function playClock() {
  if (!W || on) return; on = true;
  let last = performance.now(), touch = last, acc = 0, vis = !document.hidden;
  const save = () => { const s = Math.floor(acc / 1000); if (!s) return; acc -= s * 1000; const o = rdPlay(), d = day(); o.d[d] = (o.d[d] | 0) + s; const L = Object.keys(o.d).sort(); while (L.length > PLAY_DAYS) delete o.d[L.shift()]; try { put(PKEY, JSON.stringify(o)); } catch { acc += s * 1000; } };
  const tick = () => { const now = performance.now(); if (vis && now - touch < IDLE) acc += Math.min(now - last, 15000); last = now; vis = !document.hidden; };
  const seen = () => { touch = performance.now(); }; for (const e of ['pointerdown', 'pointermove', 'touchstart', 'touchmove', 'keydown']) addEventListener(e, seen, { capture: true, passive: true });
  setInterval(() => { tick(); if (acc >= 60000) save(); }, 5000);
  const out = () => { tick(); save(); flush(); }; document.addEventListener('visibilitychange', () => { if (document.hidden) out(); else { tick(); seen(); } }); addEventListener('pagehide', out);
  LREC.clock = { tick, save, get acc() { return acc; } };   // 測試用
}

// ── 儲存空間滿了：先丟最舊的作答紀錄，把位置讓給遊戲進度；真的存不進去也不讓遊戲停下來 ──
if (W && !Storage.prototype.__lrec) {
  const strict = /出題設定/.test(decodeURIComponent(location.pathname));   // 家長頁匯入存檔時，存不進去要讓家長知道
  Storage.prototype.__lrec = 1;
  Storage.prototype.setItem = function (k, v) {
    try { return raw.call(this, k, v); } catch (e) {
      if (this !== localStorage || !/^(stardust|starfall3d)/.test(k)) throw e;
      while (dropOld()) try { return raw.call(this, k, v); } catch { /* 再丟一天 */ }
      if (strict) throw e; console.warn('儲存空間滿了，這次沒存到：' + k);
    } };
}
Object.assign(LREC, { flush, rows, play, plain, keys: W ? keys : () => [], PRE, PKEY });
if (W) { globalThis.LREC = LREC; addEventListener('pagehide', flush); document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
  let set = null; try { set = localStorage.getItem('parentlink-v1'); } catch { /* 沒有就算了 */ }
  if (set) setTimeout(() => import('./傳送紀錄.js').then(m => m.start()).catch(() => {}), 8000); }   // 等畫面載完再說
export default LREC;
