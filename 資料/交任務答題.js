// ════════ 村莊交任務：先答題才能領獎（v386） ════════
// 規則：抽 N 題（家長設定 0／2／3／5，預設 3）；第一次就全部答對 → 獎勵加倍
// 答錯：看解說，再把同一題答對才能往下；第一次的對錯記進同一套學習紀錄，下次戰鬥會再考
// 村莊裡不扣血；中途離開可以下次接著答（同一組題目，答錯過就不再算全對）
// 用法：const r = await turnIn(任務代號, { name: 村民, pause })  → { ok: 可以領獎, perfect: 第一次全對 }
import QE from './出題引擎.js';
import { open, shut, good, oops, mix } from './任務面板.js';
import { picHTML, picWait, picOK } from './題圖.js';
import { workOut, WS_CSS } from './直式步驟.js'; import { expHTML } from './英文小祕訣.js';

const KEY = 'stardust3d-turnin-v1';   // { 任務代號: { qs: [題目], i: 第幾題, bad: 有沒有答錯過, n: 這題答第幾次 } }
export const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const save = o => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch {} };
export const SRC = '村莊・交任務';
export const quizN = () => Math.max(0, Math.min(5, QE.settings().turnQ ?? 3));
export const inGuide = () => { try { const s = JSON.parse(localStorage.getItem('stardust3d-guide-v1')); return s != null && s < 3; } catch { return false; } };   // 新手引導還沒走完
export const needQuiz = () => quizN() > 0 && !inGuide();
export const askLine = () => `交任務之前，先回答 <b>${quizN()} 個問題</b>。第一次就全部答對，獎勵<b>加倍</b>！`;

const CSS = `
#qPan .tq-ops{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:12px 0 4px}
#qPan .tq-ops button{min-height:58px;padding:8px 14px;border:2px solid #ffffff44;border-radius:14px;background:#ffffff18;color:#fff;font-size:21px;line-height:1.35;text-align:left}
#qPan .tq-ops .ok{background:#2f9e5a;border-color:#9affc0}#qPan .tq-ops .no{background:#a03a3a;border-color:#ffb0a0}
#qPan .tq-exp{background:#0004;border-radius:14px;padding:10px 16px;margin-top:8px;font-size:19px;line-height:1.6}#qPan .tq-exp b{color:#ffe27a}
#qPan .tq-ops.wait button{opacity:.45;cursor:default}
#qPan .tq-wait{display:flex;align-items:center;justify-content:center;gap:12px;min-height:48px;margin-top:8px;font-size:21px;font-weight:bold;color:#ffe27a}#qPan .tq-wait svg{width:42px;height:42px;transform:rotate(-90deg)}#qPan .tq-wait circle{fill:none;stroke:#ffffff33;stroke-width:6}#qPan .tq-wait .r{stroke:#ffe27a;stroke-linecap:round;stroke-dasharray:101;stroke-dashoffset:101}#qPan .tq-wait.on .r{animation:tqw linear forwards}@keyframes tqw{to{stroke-dashoffset:0}}
#qPan .tq-pass{max-height:30vh;overflow:auto;white-space:pre-wrap;background:#fff8e6;color:#3a2a10;border-radius:14px;padding:10px 16px;margin-bottom:8px;font-size:20px;line-height:1.6;text-align:left}
#qPan .tq-sub{text-align:center;color:#9ae8ff;font-size:18px;margin:0 0 8px}
@media (max-width:600px),(max-height:520px){#qPan .tq-ops{gap:6px;margin:6px 0 2px}#qPan .tq-ops button{min-height:44px;padding:5px 10px;font-size:16px}#qPan .tq-exp{font-size:15px;padding:6px 10px}#qPan .tq-sub{font-size:14px;margin-bottom:4px}}
` + WS_CSS.replace(/^\./gm, '#qPan .');
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// 先看題目（v410）：題目出現幾秒後選項才能按，圖片載入完才開始算；看過解說再答等 1.5 秒。家長可選 關／3／5 秒
export const waitSec = () => { const v = QE.settings().quizWait ?? 3; return [0, 3, 5].includes(v) ? v : 3; };
async function readFirst(b, again, opened) {
  const s = waitSec() && (again ? 1.5 : waitSec()); if (!s) return;
  const ops = b.querySelector('.tq-ops'), bs = [...ops.querySelectorAll('button')], end = b.querySelector('.end'), nap = ms => new Promise(r => setTimeout(r, ms));
  bs.forEach(x => { x.disabled = true; }); ops.classList.add('wait');
  end.innerHTML = '<div class="tq-wait"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16"/><circle class="r" cx="20" cy="20" r="16"/></svg><span>👀 先看題目</span></div>';
  const im = [...b.querySelectorAll('img')].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }));
  await Promise.race([Promise.all(im), nap(10000)]);   // 圖真的載不到，10 秒後也讓他作答
  const w = end.querySelector('.tq-wait'); if (!w?.isConnected) return; w.querySelector('.r').style.animationDuration = s + 's'; w.classList.add('on');
  await nap(s * 1000); if (!ops.isConnected) return; bs.forEach(x => { x.disabled = false; }); ops.classList.remove('wait'); end.innerHTML = ''; opened();
}
// 閱讀題的短文（v411：以前村莊裡看不到短文）
let PASS = null;
async function passage(q) {
  if (!q.passage) return ''; try { PASS ||= await QE.passages(); } catch { return ''; }
  return PASS[q.passage] ? `<div class="tq-pass">📖 ${esc(PASS[q.passage])}</div>` : '';
}
const mc = q => q && q.q && Array.isArray(q.options) && q.options.length >= 2 && q.options.includes(q.answer);

let busy = false;
export async function turnIn(id, { name = '', pause } = {}) {
  if (!needQuiz()) return { ok: true, perfect: false };
  return quizRun(id, { n: quizN(), name, pause });
}
// 答題本體（v394 起和「村民考考你」共用）→ { ok, perfect, first: 第一次就答對幾題, total }；lock：不能中途關掉；six：只用 6 個選項的題目
export async function quizRun(id, { n, name = '', pause, lock = false, src = SRC, sub = '', done = '交任務 ▶', six = false, qs: given = null, extra = null, title = '', note = null, redo = false, auto = false }) {
  if (busy) return { ok: false }; busy = true;
  try {
    const all = load(); let R = all[id];
    if (!R || !R.qs?.length || !R.qs.every(mc) || R.qs.slice(R.i).some(q => !QE.askOK(q))) {   // 家長把那科調成 0%：重新抽題
      const qs = given || await QE.draw(n, { ok: six ? q => mc(q) && q.options.length === 6 : mc });
      if (!qs.length) return { ok: true, perfect: false, first: 0, total: 0 };   // 題庫載不到：不要卡住任務
      R = { qs, i: 0, bad: 0, n: 1, c: 0, ...extra };
    }
    const put = () => { const a = load(); if (id.startsWith('train-')) for (const k in a) if (k !== id && k.startsWith('train-')) delete a[k]; for (const k in a) if (k !== id && k.startsWith('req-') && id.startsWith('req-') && k.match(/^req-\d+-\d+-\d+/)?.[0] !== id.match(/^req-\d+-\d+-\d+/)?.[0]) delete a[k]; a[id] = R; save(a); };   // 順便清掉前幾天沒交的請求
    put();
    if (!document.getElementById('tqCss')) { const s = document.createElement('style'); s.id = 'tqCss'; s.textContent = CSS; document.head.appendChild(s); }
    const ok = await new Promise(res => {
      const ask = async () => {
        if (!await picWait(R.qs[R.i])) {   // v470：題圖抓不到（斷網）→ 換一題，不記對錯，題號不變
          const o = R.qs[R.i], mine = q => mc(q) && q.options.length === 6 && picOK(q) && !R.qs.some(x => x.id === q.id || x.q === q.q), ex = QE.isExam(o);
          const x = (await QE.draw(1, { ok: q => mine(q) && q.subj === o.subj && !q.passage && QE.isExam(q) === ex }))[0] || (await QE.draw(1, { ok: mine }))[0]; if (x) { R.qs[R.i] = x; R.n = 1; put(); }
        }
        const q = R.qs[R.i], opts = mix(q.options), waited = waitSec() > 0; let step = false, t0 = 0; const pass = await passage(q);
        const b = open(title || `📝 ${esc(name || '交任務')}的問題`, { pause, page: `第 ${R.i + 1} / ${R.qs.length} 題`, leave: '先離開', lock, shutCb: () => { if (!step) res(R.i >= R.qs.length); },
          key: k => { const i = +k - 1; if (i >= 0 && i < opts.length) b.querySelectorAll('.tq-ops button')[i]?.click(); else if (k === 'Enter') b.querySelector('.go')?.click(); } });
        b.innerHTML = `<div class="tq-sub">${R.n > 1 ? '剛剛看過解說了，再答一次看看！' : sub ? sub : R.bad ? '慢慢想，答對就能交任務' : '✨ 第一次全部答對，獎勵加倍！'}</div>${pass}<div class="q">${esc(q.q)}${picHTML(q)}</div>
          <div class="tq-ops">${opts.map((o, i) => `<button data-i="${i}">${i + 1}. ${esc(o)}</button>`).join('')}</div><div class="end"></div>`;
        b.querySelectorAll('.tq-ops button').forEach(e => e.onclick = () => {
          const o = opts[+e.dataset.i], right = o === q.answer, ms = performance.now() - t0;
          b.querySelectorAll('.tq-ops button').forEach((x, i) => { x.disabled = true; if (opts[i] === q.answer) x.classList.add('ok'); else if (x === e) x.classList.add('no'); });
          if (R.n === 1) QE.record(q, right, ms, src, o, 1, waited); else QE.detail(q, right, ms, src, o, R.n);   // 看過解說再答對，不算學會：錯題照樣留在名單
          if (right) { if (R.n === 1) R.c = (R.c | 0) + 1; (R.fr ||= [])[R.i] ??= R.n === 1 ? 1 : 0; good(); R.i++; R.n = 1; } else { oops(); R.bad = 1; if (redo && R.n === 1 && R.i < (R.base ?? R.qs.length)) R.qs.push(q); R.n++; }   // redo（考前刷題）：答錯的排到最後再考一次；auto：答對自動下一題
          put();
          const end = b.querySelector('.end'), last = R.i >= R.qs.length;
          end.innerHTML = right ? `<div class="msg"><b>⭕ 答對了！</b></div><div class="ft"><button class="go">${last ? done : '下一題 ▶'}</button></div>`
            : `<div class="tq-exp"><b>正確答案：${esc(q.answer)}</b><br>${expHTML(q, o)}${workOut(q.q)}</div>${note?.(q) || ''}<div class="ft"><button class="go">我懂了，再答一次 ▶</button></div>`;
          const go = end.querySelector('.go'); go.onclick = () => { step = true; shut(); if (last) res(true); else ask(); }; go.scrollIntoView({ block: 'nearest' }); if (auto && right && !last) setTimeout(() => { if (go.isConnected) go.click(); }, 900);
        });
        t0 = performance.now(); readFirst(b, R.n > 1, () => { t0 = performance.now(); });   // v447：作答時間從選項能按的那一刻算，不含圖片、短文載入和「先看題目」
      };
      if (R.i >= R.qs.length) res(true); else ask();
    });
    if (!ok) return { ok: false };
    const a = load(); delete a[id]; save(a);
    return { ok: true, perfect: !R.bad, first: R.c | 0, total: R.qs.length, qs: R.qs, fr: R.fr || [] };
  } finally { busy = false; }
}
if (typeof window !== 'undefined') window.__TURNIN = { turnIn, load };   // 測試用
