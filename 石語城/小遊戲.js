// ════════ 石語城的小遊戲（2026-12-24 v311）：古代文字解讀、魔物觀察報告、貓頭鷹密碼鎖 ════════
// 都用同一個全畫面框 #syGame；開著的時候遊戲暫停。答錯只給提示、可以再試，不扣東西。題目即時產生，不進題庫。
import { GLYPH, TABLETS, makeLevel, LEVEL_NAME, svg, mix } from './石語文.js';
import { DEX, IMG } from '../資料/冒險手冊.js';

const CSS = `
#syGame{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:#000a;z-index:200;font-family:"Microsoft JhengHei","PingFang TC",sans-serif;touch-action:pan-y}
#syGame .box{width:min(780px,95vw);max-height:95vh;overflow:auto;box-sizing:border-box;border:3px solid #c9a227;border-radius:18px;box-shadow:0 10px 40px #000a;color:#fff;padding:14px 20px;background:linear-gradient(#24405e,#12233a)}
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
@media (max-width:560px){#syGame .ops{grid-template-columns:repeat(2,1fr)}#syGame .note{grid-template-columns:repeat(4,1fr)}}
`;
let el = null, C = null, keyFn = null;
const box = html => { el.innerHTML = `<div class="box">${html}</div>`; };
function open(ctx) {
  C = ctx;
  if (!el) { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); el = document.createElement('div'); el.id = 'syGame'; document.body.appendChild(el);
    addEventListener('keydown', e => { if (el.style.display !== 'flex') return; if (e.code === 'Escape') close(); else keyFn?.(e.key); e.stopImmediatePropagation(); }, true); }
  el.style.display = 'flex'; C.pause(true);
}
export function close() { if (!el || el.style.display !== 'flex') return; el.style.display = 'none'; keyFn = null; C.pause(false); }

// ── 共用：一題一題作答。list＝產生題目的函式；第一次就答對才算星星 ──
function run(title, list, done, extra = '') {
  let i = 0, first = 0;
  const step = () => {
    const L = list[i](), tried = new Set(), t0 = performance.now(); let over = false;
    box(`<div class="hd"><h2>${title}</h2><span class="pg">${i + 1} / ${list.length}${L.name ? '・' + L.name : ''}</span>${extra ? '<button class="sm" data-note>📖 筆記</button>' : ''}<button class="sm" data-x>離開</button></div>
      <div class="q">${L.q}</div><div class="ops">${L.opts.map((o, k) => `<button data-k="${k}">${o}</button>`).join('')}</div><div class="msg"></div>`);
    const msg = el.querySelector('.msg'), bs = [...el.querySelectorAll('[data-k]')];
    const pick = k => { const b = bs[k]; if (!b || over || tried.has(k)) return; tried.add(k); globalThis.LREC?.({ src: `石語城・${title}`, s: L.s, u: L.name || title, q: L.q, a: L.ans, p: L.opts[k], ok: L.opts[k] === L.ans, ms: performance.now() - t0, n: tried.size });
      if (L.opts[k] !== L.ans) { b.classList.add('no'); C.tone(300, 200, 0.3, 'sine', 0.05); msg.textContent = '🤔 再想一想：' + L.hint; return; }
      over = true; b.classList.add('ok'); if (tried.size === 1) first++; C.tone(523, 784, 0.3, 'triangle', 0.06); msg.textContent = tried.size === 1 ? '⭐ 一次就答對了！' : '⭕ 答對了！';
      msg.insertAdjacentHTML('afterend', `<button class="next">${i + 1 < list.length ? '下一題 ▶' : '看結果 ▶'}</button>`); el.querySelector('.next').onclick = next; el.querySelector('.next').scrollIntoView({ block: 'nearest' }); };
    const next = () => { if (!over) return; i++; if (i < list.length) step(); else end(); };
    bs.forEach((b, k) => b.onclick = () => pick(k)); el.querySelector('[data-x]').onclick = close;
    const nb = el.querySelector('[data-note]'); if (nb) nb.onclick = () => { const o = el.querySelector('.note'); if (o) o.remove(); else el.querySelector('.hd').insertAdjacentHTML('afterend', extra); };
    keyFn = key => { const k = '123456'.indexOf(key); if (key && k >= 0) pick(k); else if (key === 'Enter' && over) next(); };
  };
  const end = () => { keyFn = null; const line = done(first, list.length);
    box(`<div class="hd"><h2>${title}</h2></div><div class="q">${'⭐'.repeat(first)}${'☆'.repeat(list.length - first)}<br>${list.length} 題裡，有 <b>${first}</b> 題一次就答對！<br>${line}</div><button class="next">回到石語城</button>`); el.querySelector('.next').onclick = close; };
  step();
}
// ── 古代文字解讀：6 關；筆記只有讀過的石碑 ──
export function openDecode(ctx, bits, done) {
  open(ctx); const known = TABLETS.flatMap((t, i) => bits & (1 << i) ? t : []);
  const note = `<div class="note">${known.length ? known.map(k => `<div>${svg(k, '', 40)}<span>${GLYPH[k].w}</span></div>`).join('') : '<div style="grid-column:1/-1">筆記還是空的。先去看看旁邊的石碑吧！</div>'}</div>`;
  run('📜 古代文字解讀', LEVEL_NAME.map((name, i) => () => ({ ...makeLevel(i), name, s: i === 3 || i === 4 ? 'math' : 'other' })), done, note);
}
// ── 魔物觀察報告：只考遇過的魔物（太少就用晨星草原的）──
const MAPS = ['晨星草原', '迷霧森林', '風鳴山谷', '星落遺跡', '星砂海岸', '雷光高原', '星落鎮', '石語城'];   // v441：補上海岸、高原
export const seenMons = () => { let s = {}; try { s = JSON.parse(localStorage.getItem('stardust3d-dex-v1'))?.seen || {}; } catch {} return DEX.filter(m => s[m.n]); };
export function makeReport() {
  const ok = m => !m.boss && !m.icon, seen = seenMons().filter(ok), base = DEX.filter(m => ok(m) && /晨星草原/.test(m.where));
  const pool = seen.length >= 4 ? seen : [...seen, ...base.filter(m => !seen.includes(m))];
  const names = a => [...mix(pool), ...mix(base)].filter(m => m !== a).map(m => m.n).filter((n, i, L) => L.indexOf(n) === i).slice(0, 5);
  const pic = (m, dark) => `<img class="pic" data-t="${m.n}的${dark ? '影子' : '圖'}" src="${IMG(m.n)}" alt="" style="${dark ? 'filter:brightness(0) drop-shadow(0 0 3px #7ce8ff)' : ''}">`;
  const shape = m => ({ name: '看影子', q: `這是誰的影子？${pic(m, true)}`, ans: m.n, opts: mix([m.n, ...names(m)]), hint: '看看牠的耳朵、尾巴，還有身體的形狀。' });
  const lore = m => ({ name: '讀筆記', q: `拓拓的筆記寫的是哪一隻魔物？<div class="lore">「${m.lore.split(m.n).join('牠')}」</div>`, ans: m.n, opts: mix([m.n, ...names(m)]), hint: '把筆記再讀一次，找找重要的詞。' });
  const mapsOf = m => MAPS.filter(p => m.where.includes(p));
  const home = m => ({ name: '找住處', q: `牠住在哪一個地方？${pic(m)}<b>${m.n}</b>`, ans: mapsOf(m)[0], opts: mix([mapsOf(m)[0], ...mix(MAPS.filter(p => p !== mapsOf(m)[0])).slice(0, 5)]), hint: '想一想，你是在哪裡遇到牠的？' });
  const one = L => mix(L.filter(m => mapsOf(m).length === 1))[0], a = mix(pool), h = one(pool) || one(base), r = a.filter(m => m !== h);
  return [shape(r[0]), lore(r[1]), home(h), shape(r[2]), lore(r[3 % r.length])];
}
export function openReport(ctx, done) { const L = makeReport(); open(ctx); run('🐾 魔物觀察報告', L.map(q => () => q), done); }
// ── 貓頭鷹密碼鎖：4 個數字，每個從 6 個裡面選 ──
export function openLock(ctx, code, heard, done) {
  open(ctx); const rows = code.map(c => { const o = [c]; while (o.length < 6) { const n = 1 + Math.floor(Math.random() * 9); if (!o.includes(n)) o.push(n); } return o.sort((a, b) => a - b); }), pick = [0, 0, 0, 0];
  const draw = (m = '') => { box(`<div class="hd"><h2>🔒 貓頭鷹的密碼</h2><button class="sm" data-x>離開</button></div><div class="q">石頭上刻著：「四隻貓頭鷹，四個數字。」</div>
    ${rows.map((r, i) => `<div class="dig"><b>${heard & (1 << i) ? '🦉' : '❔'} 第 ${i + 1} 隻</b>${r.map(n => `<button data-d="${i},${n}" class="${pick[i] === n ? 'on' : ''}">${n}</button>`).join('')}</div>`).join('')}
    <div class="msg">${m || (heard === 15 ? '四隻貓頭鷹說的數字，你都聽過了！' : '❔ 的貓頭鷹還沒說話。城裡找找看，去跟牠們說說話吧！')}</div><button class="next">打開</button>`);
    el.querySelector('[data-x]').onclick = close; el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const [i, n] = b.dataset.d.split(',').map(Number); pick[i] = n; C.tone(400 + n * 40, 500, 0.12, 'square', 0.03); draw(); });
    el.querySelector('.next').onclick = () => { if (!pick.includes(0)) globalThis.LREC?.({ src: '石語城・🔒 貓頭鷹的密碼', u: '記得線索', q: '四隻貓頭鷹說的四個數字是什麼？', a: code.join('、'), p: pick.join('、'), ok: pick.every((v, i) => v === code[i]) }); if (pick.every((v, i) => v === code[i])) { close(); done(); } else { C.tone(300, 180, 0.3, 'sine', 0.05); draw(pick.includes(0) ? '每一排都要選一個數字喔。' : '🤔 沒有打開。再去聽聽貓頭鷹說的話吧！'); } }; };
  draw();
}
