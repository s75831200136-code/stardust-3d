// ════════ 潮汐港小遊戲的共用外框（2026-12-24 v321，跟石語城同一套）：全畫面框 #syGame，開著的時候遊戲暫停 ════════
// 答錯只給提示、可以再試，不扣東西。題目即時產生，不進題庫。
export const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
// 正確答案＋5 個接近的數字（都大於 0，不重複，由小排到大）
export const near6 = (ans, gaps = [1, 2, 3, 5, 10]) => { const s = new Set([ans]); for (const g of mix([...gaps, ...gaps.map(x => -x), 4, 6, 7, 8])) { if (s.size >= 6) break; if (ans + g > 0) s.add(ans + g); } return [...s].sort((a, b) => a - b); };
const CSS = `
#syGame{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:#000a;z-index:200;font-family:"Microsoft JhengHei","PingFang TC",sans-serif;touch-action:pan-y}
#syGame .box{width:min(780px,95vw);max-height:95vh;overflow:auto;box-sizing:border-box;border:3px solid #c9a227;border-radius:18px;box-shadow:0 10px 40px #000a;color:#fff;padding:14px 20px;background:linear-gradient(#1f5a7a,#0c2338)}
#syGame .hd{display:flex;align-items:center;gap:10px;margin-bottom:6px}#syGame .hd h2{flex:1;margin:0;color:#ffe27a;font-size:23px;letter-spacing:1px}
#syGame .pg{color:#9ae8ff;font-size:16px;font-weight:bold}
#syGame button{font-family:inherit;font-weight:bold;cursor:pointer}
#syGame .sm{padding:9px 16px;border:2px solid #c9a227;border-radius:20px;background:transparent;color:#ffe27a;font-size:15px}
#syGame .q{background:#0004;border-radius:14px;padding:12px 16px;font-size:20px;line-height:1.55;text-align:center}
#syGame .q .lore{font-size:18px;text-align:left}
#syGame .gl{display:flex;justify-content:center;align-items:center;gap:16px;color:#7ce8ff;margin:8px 0;min-height:84px}#syGame .gl i{font-style:normal;font-size:34px;color:#fff}
#syGame .exs{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin:6px 0}#syGame .ex{display:flex;align-items:center;gap:8px;background:#ffffff14;border-radius:10px;padding:6px 12px;color:#ffe0a8;font-size:17px}
#syGame .pic{height:190px;display:block;margin:4px auto}
#syGame .ops{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:12px 0 8px}
#syGame .ops button{min-height:58px;padding:8px;border:2px solid #ffffff44;border-radius:14px;background:#ffffff18;color:#fff;font-size:19px;display:flex;align-items:center;justify-content:center}
#syGame .ops button.no{opacity:.35;border-color:#ff8a7a}#syGame .ops button.ok{background:#2f9e5a;border-color:#9affc0}
#syGame .msg{min-height:26px;text-align:center;font-size:17px;color:#ffe9b0}
#syGame .next{display:block;margin:6px auto 2px;padding:12px 44px;border:none;border-radius:26px;font-size:18px;background:linear-gradient(#ffe27a,#f0a020);color:#4a2a00}
#syGame .note{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin:8px 0;color:#7ce8ff}#syGame .note div{background:#0004;border-radius:10px;text-align:center;padding:6px 2px;font-size:15px}#syGame .note span{display:block;color:#ffe0a8}
#syGame .dig{display:flex;align-items:center;gap:8px;margin:8px 0;font-size:16px}#syGame .dig b{width:108px;color:#ffe0a8}#syGame .dig button{flex:1;min-height:52px;border:2px solid #ffffff33;border-radius:12px;background:#ffffff14;color:#fff;font-size:22px}#syGame .dig button.on{background:#c9a227;color:#2a1a00;border-color:#ffe27a}
#syGame svg{max-width:100%;height:auto}#syGame .bar{position:relative;height:44px;border-radius:22px;background:#0006;border:2px solid #ffffff44;margin:12px 0;overflow:hidden}#syGame .bar .z{position:absolute;top:0;bottom:0;background:#3ac87a}#syGame .bar .m{position:absolute;top:-2px;bottom:-2px;width:8px;margin-left:-4px;background:#fff;border-radius:4px;box-shadow:0 0 8px #fff}
#syGame .big{display:block;margin:10px auto;min-width:220px;min-height:72px;border:none;border-radius:36px;font-size:24px;background:linear-gradient(#ffe27a,#f0a020);color:#4a2a00;box-shadow:0 4px 0 #a86a00;touch-action:manipulation}#syGame .two{display:flex;gap:14px;justify-content:center}#syGame .two .big{margin:10px 0;min-width:0;flex:1;max-width:240px}
#syGame .log{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:10px 0}#syGame .log div{background:#0004;border-radius:10px;padding:6px;text-align:center;font-size:15px}#syGame .log .un{opacity:.45}#syGame .log span{display:block;color:#ffe0a8;font-size:13.5px}
#syGame .lamp{width:150px;height:150px;border-radius:50%;margin:10px auto;background:#33405a;border:6px solid #c9a227;transition:background .12s,box-shadow .12s}#syGame .lamp.on{background:#ffe9a0;box-shadow:0 0 50px #ffd860}
#syGame .cards{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:10px 0}#syGame .cards button{padding:10px 8px;border:2px solid #ffffff44;border-radius:14px;background:#ffffff18;color:#fff;font-size:16px;line-height:1.5}#syGame .cards b{color:#ffe27a;font-size:19px}#syGame .cards .no{opacity:.35}
@media (max-width:560px){#syGame .ops{grid-template-columns:repeat(2,1fr)}#syGame .cards{grid-template-columns:repeat(2,1fr)}#syGame .log{grid-template-columns:repeat(3,1fr)}}
`;
let el = null, C = null, keyFn = null;
export const box = html => { el.innerHTML = `<div class="box">${html}</div>`; };
export function open(ctx) {
  C = ctx;
  if (!el) { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); el = document.createElement('div'); el.id = 'syGame'; document.body.appendChild(el);
    addEventListener('keydown', e => { if (el.style.display !== 'flex') return; if (e.code === 'Escape') close(); else keyFn?.(e.key); e.stopImmediatePropagation(); }, true); }
  el.style.display = 'flex'; C.pause(true);
}
export const root = () => el, setKey = f => { keyFn = f; };
let onClose = null; export const setClose = f => { onClose = f; };
export function close() { if (!el || el.style.display !== 'flex') return; el.style.display = 'none'; keyFn = null; const f = onClose; onClose = null; f?.(); C.pause(false); }

// ── 共用：一題一題作答。list＝產生題目的函式；第一次就答對才算星星 ──
export function run(title, list, done, extra = '') {
  let i = 0, first = 0;
  const step = () => {
    const L = list[i](), tried = new Set(), t0 = performance.now(); let over = false;
    box(`<div class="hd"><h2>${title}</h2><span class="pg">${i + 1} / ${list.length}${L.name ? '・' + L.name : ''}</span>${extra ? '<button class="sm" data-note>📖 筆記</button>' : ''}<button class="sm" data-x>離開</button></div>
      <div class="q">${L.q}</div><div class="ops">${L.opts.map((o, k) => `<button data-k="${k}">${o}</button>`).join('')}</div><div class="msg"></div>`);
    const msg = el.querySelector('.msg'), bs = [...el.querySelectorAll('[data-k]')];
    const pick = k => { const b = bs[k]; if (!b || over || tried.has(k)) return; tried.add(k); globalThis.LREC?.({ src: `潮汐港・${title}`, s: L.s, u: L.name || title, q: L.q, a: L.ans, p: L.opts[k], ok: L.opts[k] === L.ans, ms: performance.now() - t0, n: tried.size });
      if (L.opts[k] !== L.ans) { b.classList.add('no'); C.tone(300, 200, 0.3, 'sine', 0.05); msg.textContent = '🤔 再想一想：' + L.hint; return; }
      over = true; b.classList.add('ok'); if (tried.size === 1) first++; C.tone(523, 784, 0.3, 'triangle', 0.06); msg.textContent = tried.size === 1 ? '⭐ 一次就答對了！' : '⭕ 答對了！';
      msg.insertAdjacentHTML('afterend', `<button class="next">${i + 1 < list.length ? '下一題 ▶' : '看結果 ▶'}</button>`); el.querySelector('.next').onclick = next; el.querySelector('.next').scrollIntoView({ block: 'nearest' }); };
    const next = () => { if (!over) return; i++; if (i < list.length) step(); else end(); };
    bs.forEach((b, k) => b.onclick = () => pick(k)); el.querySelector('[data-x]').onclick = close;
    const nb = el.querySelector('[data-note]'); if (nb) nb.onclick = () => { const o = el.querySelector('.note'); if (o) o.remove(); else el.querySelector('.hd').insertAdjacentHTML('afterend', extra); };
    keyFn = key => { const k = '123456'.indexOf(key); if (key && k >= 0) pick(k); else if (key === 'Enter' && over) next(); };
  };
  const end = () => { keyFn = null; const line = done(first, list.length);
    box(`<div class="hd"><h2>${title}</h2></div><div class="q">${'⭐'.repeat(first)}${'☆'.repeat(list.length - first)}<br>${list.length} 題裡，有 <b>${first}</b> 題一次就答對！<br>${line}</div><button class="next">回到潮汐港</button>`); el.querySelector('.next').onclick = close; };
  step();
}
