// ════════ 手機看答題狀況（v424）：把答題紀錄傳到家長自己的試算表 ════════
// 家長沒有設定時，這個檔完全不會載入，什麼都不傳。設定畫面在 出題設定.html 的家長頁
// 傳什麼：編號、時間、科目、單元、題目、正確答案、選的答案、對錯、秒數、地點、每天玩幾分鐘。其他一律不傳
// 存兩格，名稱故意不用遊戲存檔的開頭：匯出、匯入備份都不會碰到，網址和密碼不會離開這台裝置
//   CFG ＝ { u 網址, k 傳送密碼, from 從什麼時候的紀錄開始傳, base 那天以前已經玩的秒數 }
//   ST  ＝ { m: { 日期: 傳到哪一筆 }, p: { 日期: 傳過幾分鐘 }, ok 最後成功時間, err 上次失敗的原因代號, n 連續失敗幾次, next 幾點以後再試 }
import LREC from './學習紀錄.js';
const CFG = 'parentlink-v1', ST = 'parentlink-state-v1', DAY = 864e5, KEEP = 35, MAX = 200, FEW = 5, TIMEOUT = 30000;
const WAITS = [1, 2, 5, 15, 30, 60];   // 失敗後隔幾分鐘再試，越來越久
const rd = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
let mem = null;   // 存不進去時先記在這裡
const state = () => mem || rd(ST) || {}, keep = s => { try { localStorage.setItem(ST, JSON.stringify(s)); mem = null; } catch { mem = s; } };
export const config = () => { const c = rd(CFG); return c?.u && c.k ? c : null; };
const day = t => new Date(t).toLocaleDateString('sv');

export const WHY = {
  offline: '現在沒有網路。紀錄會先留在這台 iPad，連上網路後自動補傳。',
  url: '網路正常，但連不到這個網址。請檢查網址有沒有貼完整，還有部署時「誰可以存取」是不是選「所有人」。',
  key: '網址是對的，但傳送密碼不對。請重新貼上 iPad 用的「傳送密碼」（不是手機用的「查看密碼」）。',
  setup: '網址是對的，但試算表那邊還沒準備好。請回到谷歌的程式畫面，選「setup」再按一次「執行」。',
  timeout: '等了 30 秒沒有回應，可能是網路太慢。晚一點會自動再試。',
  drop: '這次連不到谷歌，晚一點會自動再試。一直這樣的話，請確認部署有沒有被封存。',
  busy: '谷歌那邊正在忙，晚一點會自動再試。',
  reply: '這個網址有回應，但不是答題狀況的程式。請檢查網址，或回到谷歌重新部署一次新版本。',
  err: '谷歌那邊的程式出錯了，晚一點會自動再試。一直這樣的話，請確認試算表的分頁沒有被改名或刪掉。'
};
WHY.bad = WHY.err;
export function check(u, k) {   // 貼上的內容先檢查格式；沒問題回傳空字串
  if (!u) return '請先貼上網址。';
  if (/^https:\/\/script\.google\.com\/.*\/dev$/.test(u)) return '這是測試用的網址（結尾是 dev）。請複製「部署」畫面裡結尾是 exec 的那一個。';
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]{20,}\/exec$/.test(u)) return '網址不對。要用 https://script.google.com/macros/s/ 開頭、/exec 結尾，請從「部署」畫面重新複製一次。';
  if (!k) return '請貼上傳送密碼。';
  if (/^[0-9a-f]{10}$/i.test(k)) return '這看起來是手機用的「查看密碼」。這裡要貼比較長的「傳送密碼」。';
  if (!/^[0-9a-f]{24}$/i.test(k)) return '傳送密碼應該是 24 個英文字母和數字，請重新複製一次。';
  return '';
}

// ── 整理要傳的內容 ──
const SUB = { math: 'math', chinese: 'chinese', poetry: 'chinese', english: 'english' };
const UNIT = [['be 動詞疑問句', 'am／is／are 的問句'], ['be 動詞與代名詞', 'am／is／are 和代名詞'], ['can／like 句型', 'can（會）和 like（喜歡）的句子'], ['現在式第三人稱', '他、她做什麼（動詞加 s）'], ['過去式（規則 -ed）', '過去式（動詞加 ed）'],
  ['長母音（magic e）', '長母音（字尾的 e 不發音）'], ['閱讀單字（Wonders 2.2～2.3）', '英文讀本單字'], ['推理（英雄）', '推理（比較難）'], ['推理（傳說）', '推理（最難）'], ['詩句接龍＋白話', '古詩接下一句和意思'], ['規律與推理（挑戰綜合）', '規律與推理'], ['符文密碼', '遊戲解謎：符文密碼'], ['風捲線索', '遊戲解謎：風捲線索']];
export const unitName = u => { let s = String(u || '').replace(/（小[一二三四五六]）/g, '').replace(/（(舊題|小三程度)[^）]*）/g, ''); for (const [a, b] of UNIT) if (s.includes(a)) { s = s.replace(a, b); break; } return s.trim() || '其他'; };
const pack = r => ({ id: r[0], t: r[1], s: SUB[r[2]] || 'other', u: unitName(r[3]), q: r[4], a: r[5], p: r[6], ok: r[7] ? 1 : 0, sec: Math.round((r[8] || 0) / 100) / 10, w: r[9] || '' });
const line = l => { try { const r = JSON.parse(l); return typeof r[0] === 'string' && r[1] > 0 ? r : null; } catch { return null; } };
function rest(v, mark) {   // 那一天還沒傳的部分
  if (!mark) return v; const i = v.lastIndexOf('["' + mark + '"');
  if (i >= 0) { const e = v.indexOf('\n', i); return e < 0 ? '' : v.slice(e + 1); }
  const t = parseInt(mark, 36); return v.split('\n').filter(l => (line(l)?.[1] || 0) > t).join('\n');   // 找不到（換了備份、太舊被刪）就用時間比
}
const full = new Map();   // 以前的日子傳完就不再讀：日期 → 傳到哪一筆
function pending(c, s, max = 0) {   // max＝0 只數有幾題
  LREC.flush(); const from = Math.max(c.from || 0, Date.now() - KEEP * DAY), d0 = day(from), today = day(Date.now()), ans = [], marks = {}; let n = 0, first = 0;
  for (const k of LREC.keys()) { const d = k.slice(LREC.PRE.length), mk = s.m?.[d]; if (d < d0 || (mk && full.get(d) === mk)) continue;
    const v = rest(localStorage.getItem(k) || '', mk); if (!v) { if (d < today) full.set(d, mk); continue; }
    for (const l of v.split('\n')) { const r = line(l); if (!r || r[1] < from) continue; n++; first ||= r[1]; if (ans.length < max) { ans.push(pack(r)); marks[d] = r[0]; } } }
  return { n, first, ans, marks };
}
function playRows(c, s) {   // 每天一筆，內容是「當天到目前為止一共幾分鐘」；重傳不會多加
  const d0 = day(Math.max(c.from || 0, Date.now() - KEEP * DAY)), P = LREC.play();
  return Object.keys(P).sort().filter(d => d >= d0).map(d => ({ id: d, t: new Date(d + 'T00:00:00').getTime(), m: Math.round((P[d] - (c.base?.[d] || 0)) / 60) })).filter(x => x.m > (s.p?.[x.id] || 0));
}
export const status = () => { const c = config(), s = state(); return { on: !!c, ok: s.ok || 0, err: s.err || '', next: s.next || 0, wait: c ? pending(c, s).n : 0 }; };

// ── 送出 ──
let ctl = null;
const net = async () => { if (navigator.onLine === false) return false; try { return (await fetch(new URL('../sw.js', import.meta.url), { method: 'HEAD', cache: 'no-store' })).ok; } catch { return false; } };
async function post(c, body, ka = false) {
  const a = ctl = new AbortController(); let late = false; const tm = setTimeout(() => { late = true; a.abort(); }, TIMEOUT);
  try {
    const data = JSON.stringify({ k: c.k, ...body });
    const r = await fetch(c.u, { method: 'POST', body: data, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, redirect: 'follow', credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', signal: a.signal, keepalive: ka && data.length < 20000 });
    const t = await r.text(); let j; try { j = JSON.parse(t); } catch { return r.status === 404 ? 'url' : 'reply'; }
    return j?.ok === true ? '' : WHY[j?.why] ? j.why : 'reply';
  } catch { return late ? 'timeout' : await net() ? 'url' : 'offline'; }   // 錯誤內容可能帶著網址：只留代號，不往外丟
  finally { clearTimeout(tm); if (ctl === a) ctl = null; }
}
export const test = (u, k) => post({ u, k }, { test: 1 });   // 只問「連得上嗎、密碼對嗎」，不帶任何紀錄

let busy = null;
export function send(o = {}) { return busy ||= run(o).catch(() => 'err').finally(() => { busy = null; }); }
async function run({ all = false, ka = false } = {}) {
  for (;;) {
    const c = config(); if (!c) return ''; const s = state(), b = pending(c, s, ka ? 40 : MAX), play = playRows(c, s); if (!b.ans.length && !play.length) return '';
    const w = await post(c, { ans: b.ans, play }, ka), why = w === 'url' && state().ok ? 'drop' : w, now = config(); if (!now || now.u !== c.u || now.k !== c.k || now.from !== c.from) return why;   // 傳到一半按了停止：不再寫任何東西
    const x = state();
    if (why) { x.err = why; x.n = (x.n || 0) + 1; x.next = Date.now() + (/key|url|setup|reply/.test(why) ? 60 : WAITS[Math.min(x.n, WAITS.length) - 1]) * 60000; keep(x); return why; }
    x.m = { ...x.m, ...b.marks }; x.p = { ...x.p }; play.forEach(p => { x.p[p.id] = p.m; }); const old = day(Date.now() - (KEEP + 5) * DAY); for (const q of [x.m, x.p]) for (const d in q) if (d < old) delete q[d];
    x.ok = Date.now(); x.n = 0; delete x.err; delete x.next; keep(x); if (!all) return '';
  }
}

// ── 什麼時候傳：不在戰鬥中、離上一題 6 秒以上，累積 5 題（或最早的一題等了 1 分鐘）──
const fighting = () => { const b = document.getElementById('battle'); return !!b && getComputedStyle(b).display !== 'none'; };
export function due(now = Date.now()) {
  const c = config(); if (!c || busy || fighting()) return false; const s = state(); if (s.next > now && s.next - now < 7200000) return false;
  const last = LREC.last || 0; if (now - last < 6000) return false;
  const b = pending(c, s); return b.n >= FEW || (b.n > 0 && now - b.first > 60000) || playRows(c, s).some(p => p.id < day(now) || p.m - (s.p?.[p.id] || 0) >= 5);
}
const calm = f => globalThis.requestIdleCallback ? requestIdleCallback(f, { timeout: 5000 }) : setTimeout(f, 300);
let on = 0;
export function start() {
  if (on) return; on = setInterval(() => { if (!config()) return halt(); if (!document.hidden) calm(() => { try { if (due()) send(); } catch { /* 下次再試 */ } }); }, 15000);
  addEventListener('online', back); document.addEventListener('visibilitychange', away); if (navigator.onLine !== false) back();
}
const halt = () => { clearInterval(on); on = 0; removeEventListener('online', back); document.removeEventListener('visibilitychange', away); };
const back = () => { const s = state(); if (/offline|timeout/.test(s.err || '')) { s.next = 0; keep(s); } };   // 網路回來了：不用等原本的間隔
const away = () => { if (!document.hidden) return; try { const c = config(), s = state(); if (c && !(s.next > Date.now()) && pending(c, s).n) send({ ka: true }); } catch { /* 下次開遊戲再傳 */ } };   // 離開遊戲：把剩下的先傳

// ── 家長設定用 ──
export function save(u, k, past) {
  const now = Date.now(), t = day(now); localStorage.setItem(CFG, JSON.stringify({ u, k, from: past ? now - KEEP * DAY : now, base: past ? {} : { [t]: LREC.play()[t] || 0 } }));
  localStorage.removeItem(ST); mem = null; full.clear(); start();
}
export function clear() { localStorage.removeItem(CFG); localStorage.removeItem(ST); mem = null; full.clear(); ctl?.abort(); halt(); }
