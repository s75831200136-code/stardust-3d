// ════════ 考前刷題（v437）：選範圍、選題數，想刷幾回合都可以 ════════
// 入口：冒險手冊「🎯 弱點特訓」最上面、秘笈書庫・墨老（三座城鎮都能開始）
// 分類輪流出題，看 pickQ。答錯看規則、再答對；這回合最後再考一次
// 只出 yi 拍的考卷轉成的英文題（12/28 yi：給的檔案全部都是考試範圍）：文法 gp2／tr、自然發音 ph、單字 voc-wonders2。之後有新考卷，單元代號照這幾種就會自動加進來；家長把英文調成 0% 就不能刷。不扣血
import QE from './出題引擎.js';
import { open, shut, mix } from './任務面板.js';
import { quizRun, load as turnLoad } from './交任務答題.js';
import { skill, noteHTML, css } from './弱點特訓.js'; import { picOK } from './題圖.js';

const KEY = 'stardust3d-cram-v1', MAXR = 5, SRC = '村莊・考前刷題', SIZES = [10, 20, 40];   // 存檔 { d 日期, r 今天領過幾次獎勵, n 今天刷了幾題, size 上次選的題數 }
const day = () => new Date().toLocaleDateString('sv');
const load = () => { let s; try { s = JSON.parse(localStorage.getItem(KEY)); } catch {} s ||= {}; const d = day(); if (s.d !== d) { s.d = d; s.r = 0; s.n = 0; } return s; };
const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const PAST = new Set(['過去式（規則 -ed）', '不規則過去式', '字尾雙寫過去式', '字尾 y 變化', 'was 和 were']);
const st = q => QE.data().q[q.id], wrong = q => { const s = st(q); return !!s && s.w > 0 && s.box === 0; }, known = q => { const s = st(q); return !!s && s.box > 0; }, slow = q => !!st(q) && !wrong(q) && !known(q);   // slow：答對過，但想很久、還沒算學會
export const SCOPE = [   // [代號, 圖, 名字, 哪些題]
  ['exam', '📄', '全部考試範圍', () => true],
  ['past', '⏪', '過去式', q => PAST.has(skill(q)) && (skill(q) !== '字尾 y 變化' || /ied$/.test(q.answer))],
  ['comp', '📏', '比較級、最高級', q => /^(比較級|最高級)$/.test(skill(q))],
  ['poss', '🎒', '所有格', q => /所有格/.test(skill(q) + (q.tag || ''))],
  ['voc', '📖', '單字', q => /單字/.test(q.unit || '')],
  ['ph', '🔤', '自然發音', q => /^en-ph/.test(q.unitId || '')],
  ['read', '✍️', '閱讀寫作', q => /^en-tr-(story|write|berry)$/.test(q.unitId || '')],
  ['miss', '❗', '我的錯題', wrong]
];
export async function pool() { const has = new Set(), L = await QE.loadBank(); return L.filter(q => { if (!QE.isExam(q) || !q.q || q.options?.length !== 6 || !q.options.includes(q.answer) || q.passage) return false; const k = q.q + '|' + q.answer; if (has.has(k)) return false; has.add(k); return true; }); }
// 分類輪流出題（12/28 yi）：一類一題照順序輪，下一回合從上次停的下一類開始；v455（12/29 yi：沒考過的優先、每題平均練到）：練最少次的先出，全部練過一輪才出第二次；次數一樣多時，錯過的 → 想很久的 → 最久沒做的；今天答對過的放最後
const ORDER = ['所有格', '比較級', '最高級', '過去式（規則 -ed）', '不規則過去式', '代名詞', '閱讀單字', '自然發音', '字尾雙寫過去式', '字尾 y 變化', 'was 和 were', '閱讀故事', '閱讀寫句子', '閱讀・草莓的一生'];
export const kind = q => { const u = q.unitId || ''; return /^en-ph/.test(u) ? '自然發音' : /^en-voc/.test(u) ? '閱讀單字' : /poss/.test(u) ? '所有格' : skill(q); };
// v477：刷「全部考試範圍」時，單字約 1/3、閱讀寫作約 1/6（比例在 出題引擎.js 的 BOOST），平均穿插；今天答對過的不算，不夠就由其他類補
export function pickQ(L, n, scope = 'exam') {
  if (scope !== 'exam') return pickIn(L, n, scope);
  const cut = k => pickIn(L.filter(q => QE.part(q) === k && !QE.doneToday(q)), Math.floor(n * QE.BOOST[k] + Math.random()), 'exam-' + k), a = mix([...cut('voc'), ...cut('read')]).slice(0, n), has = new Set(a);
  const out = pickIn(L.filter(q => QE.part(q) === 'rest'), n - a.length, 'exam'); out.forEach(q => has.add(q)); if (out.length + a.length < n) out.push(...pickIn(L.filter(q => !has.has(q)), n - a.length - out.length, 'exam'));
  const t = out.length + a.length; a.forEach((q, i) => out.splice(Math.min(out.length, Math.floor((i + Math.random()) * t / a.length)), 0, q)); return out;
}
function pickIn(L, n, scope) {
  if (n <= 0 || !L.length) return [];
  L = L.filter(picOK);   // v470：圖還沒抓到的看圖題先不出
  const old = a => a.sort((x, y) => (st(x)?.last || 0) - (st(y)?.last || 0)), G = {};
  for (const q of L) (G[/^exam/.test(scope) || scope === 'miss' || scope === 'past' || scope === 'comp' ? kind(q) : q.unit] ||= []).push(q);   // 只刷一類時，照單元再細分輪流
  const ks = Object.keys(G).sort((a, b) => (ORDER.indexOf(a) + 99) % 99 - (ORDER.indexOf(b) + 99) % 99 || (a < b ? -1 : 1)), s = load(), T = s.turn ||= {};
  const lvl = q => (QE.doneToday(q) ? 1e4 : 0) + QE.practiced(q), parts = [...new Set(L.map(lvl))].sort((a, b) => a - b);
  for (const k of ks) { const g = {}; for (const q of G[k]) (g[lvl(q)] ||= []).push(q); for (const p in g) g[p] = [...mix(g[p].filter(q => !st(q))), ...mix(g[p].filter(wrong)), ...old(g[p].filter(slow)), ...old(g[p].filter(known))]; G[k] = g; }
  const due = L.filter(q => QE.isDue(q) && !QE.doneToday(q)).sort((a, b) => QE.overdue(b) - QE.overdue(a)).slice(0, Math.floor(n * 0.15 + Math.random())), D = new Set(due); n -= due.length;   // v470：錯過的題隔 1、3、7 天再考，最多佔 15%
  const out = []; let i = Math.max(0, ks.indexOf(T[scope]) + 1);
  for (const part of parts) for (let miss = 0; out.length < n && miss < ks.length; i++) { const g = G[ks[i % ks.length]][part]; let q; while ((q = g?.shift()) && D.has(q)); if (q) { out.push(q); miss = 0; T[scope] = ks[i % ks.length]; } else miss++; }
  due.forEach((q, j) => out.splice(Math.min(out.length, 3 + j * 6), 0, q));   // 穿插在中間
  save(s); return out;
}
const CSS = `
#qPan .cr-g{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:10px 0}#qPan .cr-g button{min-height:104px;padding:8px 6px;border:2px solid #ffffff44;border-radius:14px;background:#ffffff18;color:#fff;font-size:19px;line-height:1.3}
#qPan .cr-g .ic{display:block;font-size:28px}#qPan .cr-g small{display:block;font-size:16px;font-weight:normal;color:#cfe6ff}#qPan .cr-g .on,#qPan .cr-s .on{border-color:#ffe27a;background:#ffe27a33}#qPan .cr-g button:disabled{opacity:.4}
#qPan .cr-bar{display:block;height:7px;border-radius:4px;background:#0006;margin:5px 8px 0;overflow:hidden}#qPan .cr-bar i{display:block;height:100%;background:#8dffb0}
#qPan .cr-s{display:flex;justify-content:center;align-items:center;gap:10px;font-size:19px}#qPan .cr-s button{min-width:96px;min-height:50px;border:2px solid #ffffff44;border-radius:14px;background:#ffffff18;color:#fff;font-size:20px}
#qPan .cr-k{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:10px}#qPan .cr-k span{padding:5px 12px;border-radius:12px;background:#a0503a88;font-size:17px}#qPan .cr-k .ok{background:#2f9e5a99}
#qPan .cr-w{max-height:32vh;overflow:auto;background:#0004;border-radius:14px;padding:8px 16px;margin-top:10px;font-size:18px;line-height:1.55;text-align:left}#qPan .cr-w b{color:#8dffb0}
@media (max-width:600px){#qPan .cr-g{grid-template-columns:repeat(2,1fr);gap:6px}#qPan .cr-g button{min-height:78px;font-size:16px}#qPan .cr-g .ic{font-size:20px}#qPan .cr-g small{font-size:14px}#qPan .cr-s{font-size:15px}#qPan .cr-s button{min-width:70px;font-size:16px}#qPan .cr-w{font-size:15px}}`;
const fill = q => /_{2,}/.test(q.q) ? esc(q.q).replace(/_{2,}/, `<b>${esc(q.answer)}</b>`) : `${esc(q.q)} → <b>${esc(q.answer)}</b>`;
let busy = false, last = 'exam';
// scope：先選好的範圍、exp(第一次就答對幾題)：時光屋用，回傳要顯示的字
export async function cram({ pause, gold, done, scope, exp } = {}) {
  if (busy) return; busy = true; if (scope) last = scope;
  try {
    css(); if (!document.getElementById('crCss')) { const s = document.createElement('style'); s.id = 'crCss'; s.textContent = CSS; document.head.appendChild(s); }
    for (let again = null; ;) {
      const L = QE.subjOn('english') ? await pool() : [], s0 = load(); let size = SIZES.includes(s0.size) ? s0.size : 20;
      const G = SCOPE.map(([id, ic, n, f]) => { const a = L.filter(f); return { id, ic, n, a, k: a.filter(known).length, old: turnLoad()['cram-' + id] }; });
      const pick = again || await new Promise(r => { let v = null; if (!G.find(g => g.id === last)?.a.length) last = 'exam';
        const b = open('📚 考前刷題', { pause, page: `今天刷了 ${s0.n} 題`, leave: '先離開', key: k => { if (k === 'Enter') b.querySelector('.go')?.click(); }, shutCb: () => r(v) });
        const draw = () => { const g = G.find(x => x.id === last), m = Math.min(size, g.a.length), go = g.old?.i < g.old?.qs?.length && g.old.qs.every(QE.isExam);
          b.innerHTML = L.length ? `<div class="tq-sub" style="text-align:center;font-size:18px;color:#9ae8ff">沒考過的先出，每一題都會輪到。答錯不扣血，最後會再考一次！<br>考試題已經練過 <b style="color:#ffe27a">${L.filter(q => QE.practiced(q)).length}／${L.length}</b> 題</div>
            <div class="cr-g">${G.map(x => `<button data-s="${x.id}" class="${x.id === last ? 'on' : ''}" ${x.a.length ? '' : 'disabled'}><span class="ic">${x.ic}</span>${x.n}<small>${x.id === 'miss' ? (x.a.length ? `${x.a.length} 題等你打敗` : '沒有錯題，好棒！') : `學會 ${x.k}／${x.a.length}`}</small>${x.id === 'miss' ? '' : `<span class="cr-bar"><i style="width:${x.a.length ? Math.round(x.k / x.a.length * 100) : 0}%"></i></span>`}</button>`).join('')}</div>
            <div class="cr-s">一回合 ${SIZES.map(n => `<button data-n="${n}" class="${n === size ? 'on' : ''}">${n} 題</button>`).join('')}</div>
            <div class="ft" style="margin-top:10px"><button class="go">${go ? `接著刷 ▶ 第 ${g.old.i + 1} 題` : `開始刷 ${m} 題 ▶`}</button></div>`
            : `<div class="q">${QE.subjOn('english') ? '📡 英文題庫尚未下載，請連網後再試' : '家長設定裡的英文是 0%，請爸爸媽媽打開英文再來刷題。'}</div>`;
          b.querySelectorAll('[data-s]').forEach(e => e.onclick = () => { last = e.dataset.s; draw(); }); b.querySelectorAll('[data-n]').forEach(e => e.onclick = () => { size = +e.dataset.n; const s = load(); s.size = size; save(s); draw(); });
          const g0 = b.querySelector('.go'); if (g0) g0.onclick = () => { v = { id: last, size }; shut(); }; };
        draw(); });
      again = null; if (!pick) return;
      const g = G.find(x => x.id === pick.id), id = 'cram-' + g.id, old = g.old, qs = old?.i < old?.qs?.length && old.qs.every(QE.isExam) ? old.qs : pickQ(g.a, pick.size, g.id); if (!qs.length) return;
      const base = qs === old?.qs && old.base || qs.length;
      const r = await quizRun(id, { qs, extra: { base }, title: `📚 考前刷題・${g.n}`, pause, src: SRC, sub: '看清楚題目，再選答案', done: '看結果 ▶', note: noteHTML, redo: true, auto: true });
      if (!r.ok || !r.total) return;
      const B = r.qs.slice(0, base), ok = B.filter((_, i) => r.fr[i]).length, bad = B.filter((_, i) => !r.fr[i]), s = load(); s.n += base;
      const pay = s.r < MAXR ? base * 2 : 0; if (pay) { s.r++; gold?.(pay); } save(s); const xp = exp?.(ok);
      const K = {}; B.forEach((q, i) => { const a = K[kind(q)] ||= [0, 0]; a[1]++; if (r.fr[i]) a[0]++; });
      const kinds = Object.keys(K).length > 1 ? `<div class="cr-k">${Object.entries(K).map(([k, [a, n]]) => `<span class="${a === n ? 'ok' : ''}">${esc(k)} ${a}/${n}</span>`).join('')}</div>` : '';
      const go = await new Promise(res => { let v = false; const pc = Math.round(ok / base * 100), b = open('📚 這回合完成！', { pause, page: `今天刷了 ${s.n} 題`, leave: '休息', key: k => { if (k === 'Enter') b.querySelector('.go').click(); }, shutCb: () => res(v) });
        b.innerHTML = `<div class="q">第一次就答對 <b>${ok} / ${base}</b> 題（<b>${pc} 分</b>）${pc === 100 ? ' 🎉 滿分！' : pc >= 90 ? ' 👏 好厲害！' : ''}<br>${pay ? `得到 <b>${xp ? xp + '　' : ''}💰 ${pay}</b>` : xp ? `得到 <b>${xp}</b>（今天的金幣領滿了）` : '今天的金幣領滿了，你的努力都有記下來！'}${s.n >= 100 ? '<br>👀 已經刷很多題了，先讓眼睛休息一下再繼續' : ''}</div>
          ${kinds}
          ${bad.length ? `<div class="cr-w">考試前再看一次：${bad.map(q => `<div>・${fill(q)}</div>`).join('')}</div>` : ''}<div class="ft" style="margin-top:12px"><button class="go">再刷一回合 ▶</button><button class="go b">換範圍</button></div>`;
        const [a, c] = b.querySelectorAll('.go'); a.onclick = () => { v = 'same'; shut(); }; c.onclick = () => { v = 'menu'; shut(); }; });
      if (!go) return; if (go === 'same') again = pick.id === 'miss' && !(await pool()).some(wrong) ? null : pick;
    }
  } finally { busy = false; done?.(); }
}
// 冒險手冊、書庫用的一張卡
export const cardLine = () => { const s = load(); return s.n ? `今天刷了 ${s.n} 題` : '題目都來自考卷，沒考過的先出。想刷幾題都可以'; };
if (typeof window !== 'undefined') window.__CRAM = { cram, pool, pickQ, SCOPE, load };   // 測試用
