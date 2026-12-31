// ════════ 稀有商人・夜鴉（戰鬥道具）＋ 秘笈書庫・墨老（錯題複習、永久秘笈） ════════
import { picHTML, picOK } from '../資料/題圖.js';
import { POTIONS, potions, addPotion, BOOKS, books, addBook, libLeft, libEarn } from '../資料/背包.js';
import QE from '../資料/出題引擎.js';
const noNet = e => { if (e) console.warn('書庫', e); toast('📡 還沒下載好，連上網路再試一次！'); };
let TRN = null; import('../資料/弱點特訓.js').then(m => { TRN = m; }).catch(e => console.warn('弱點特訓', e));   // v411（載不到也不影響書庫）
import { itemIcon } from '../資料/道具圖示.js';   // 道具圖示（程式畫的 SVG）

const G = window.__G;
const { NPCS, P, toast, TICKS } = G;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const css = document.createElement('style');
css.textContent = `
.pshop.raven .box{background:linear-gradient(#3a2458,#1c1030);border-color:#b8a8ff}
.pshop.lib .box{background:linear-gradient(#2a3050,#141a30)}
.pshop .own.got{color:#7cff9a}
.pshop .quiz .qq{font-size:21px;font-weight:900;margin:10px 0 12px;line-height:1.5}
.pshop .quiz .ops{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.pshop .quiz .ops button{padding:12px;border-radius:14px;border:2px solid #ffffff33;background:#ffffff14;color:#fff;font-weight:bold;font-size:18px;font-family:inherit;cursor:pointer;text-align:left}
.pshop .quiz .ops button.ok{background:#2e8b57;border-color:#7cff9a}.pshop .quiz .ops button.no{background:#a33;border-color:#ff8a8a}
.pshop .quiz .exp{margin-top:10px;font-size:15.5px;color:#cfe4ff;line-height:1.6}
.pshop .quiz .pg{font-size:14px;color:#9ac8ff}
.pshop .big{display:block;width:100%;margin-top:8px;padding:12px;border:none;border-radius:16px;font-weight:900;font-size:17px;font-family:inherit;cursor:pointer;background:linear-gradient(#ffe27a,#f0a020);color:#4a2a00}
.pshop .big:disabled{background:#556;color:#aab;cursor:default}
`;
document.head.appendChild(css);

// ── 共用：開關、離太遠自動關 ──
function panel(cls, npcName, btn) {
  const el = document.createElement('div'); el.className = 'pshop ' + cls; document.body.appendChild(el);
  const st = { el, npc: null, open: false };
  st.show = () => { st.open = true; el.style.display = 'flex'; };
  st.hide = () => { st.open = false; el.style.display = 'none'; };
  addEventListener('keydown', e => { if (st.open && e.code === 'Escape') { st.hide(); e.stopImmediatePropagation(); } }, true);
  TICKS.push(() => { if (st.open && st.npc && Math.hypot(st.npc.x - P.x, st.npc.z - P.z) > 6) st.hide(); });
  (function hook(n = 0) {
    st.npc = NPCS.find(q => q.name === npcName);
    if (!st.npc) { if (n < 50) setTimeout(() => hook(n + 1), 200); return; }
    st.npc.btn = btn; st.npc.act = () => st.onOpen();
  })();
  return st;
}

// ════════ 夜鴉的稀有商店 ════════
const R = panel('raven', '稀有商人・夜鴉', '🦉 稀有商店');
const RL = ['嘿嘿……這些可不是隨便哪裡都買得到的。', '咕咕說你看起來很聰明，嘿嘿。', '星星掉下來的那晚，我撿了好多好東西……', '用得好，一顆碎晶就能扭轉戰局喔。'];
function renderR(msg) {
  const g = G.getGold(), have = potions();
  R.el.innerHTML = `<div class="box"><span class="gold">💰 ${g}</span><h2>🦉 夜鴉的稀有商店</h2>
    <div class="say">夜鴉：「${msg || RL[Math.floor(Math.random() * RL.length)]}」</div>
    ${POTIONS.filter(p => p.shop === 'raven').map(p => `<div class="row"><div class="ic">${itemIcon(p.name, 64)}</div><div class="t"><b>${p.name}</b><span class="own">背包裡 ${have[p.id]} 個</span>
      <div class="d">${p.desc}・戰鬥中選擇題使用</div><div class="l">${p.lore}</div></div>
      <div class="btns"><button class="buy" data-buy="${p.id}" ${g < p.price ? 'disabled' : ''}>💰 ${p.price}</button>
      <button class="psell" data-sell="${p.id}" ${have[p.id] ? '' : 'disabled'}>賣一個 +${Math.floor(p.price / 2)}</button></div></div>`).join('')}
    <button class="close">離開（Esc）</button></div>`;
}
R.onOpen = () => { renderR(); R.show(); };
R.el.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) { if (e.target === R.el) R.hide(); return; }
  if (b.classList.contains('close')) return R.hide();
  if (b.dataset.sell) { const p = POTIONS.find(q => q.id === b.dataset.sell); if (!p || !potions()[p.id]) return;   // 賣回半價（2026-12-23）
    const n = addPotion(p.id, -1), v = Math.floor(p.price / 2); G.addGold(v); toast(`💰 賣出${p.name}，+${v} 金幣（剩 ${n} 個）`); return renderR('嘿嘿，這個我收了。'); }
  const p = POTIONS.find(q => q.id === b.dataset.buy); if (!p) return;
  if (G.getGold() < p.price) return renderR('嘿嘿，金幣不夠喔。');
  G.addGold(-p.price); const n = addPotion(p.id, 1); toast(`${p.icon} 買了${p.name}（共 ${n} 個）`); renderR('嘿嘿，好眼光。');
});

// ════════ 墨老的秘笈書庫 ════════
const L = panel('lib', '秘笈書庫・墨老', '📚 秘笈書庫');
const PER = 5, ROUND = 5;
let quiz = null;   // { qs, i, right, earned, picked }
function renderL(msg) {
  const g = G.getGold(), own = books(), wb = QE.report().wrongBook.filter(w => QE.subjOn(QE.data().q[w.id]?.subj)).length, left = libLeft();
  L.el.innerHTML = `<div class="box"><span class="gold">💰 ${g}</span><h2>📚 秘笈書庫</h2>
    <div class="say">墨老：「${msg || '知識就是光。錯過的題目，正是讓你變強的地方。'}」</div>
    <h3 style="margin:12px 0 4px;color:#ffe27a">📚 考前刷題</h3>
    <div class="row"><div class="ic">📚</div><div class="t"><b>選範圍，想刷幾題都可以</b><div class="d">過去式、比較級、所有格、代名詞、單字、自然發音，答錯不扣血</div></div></div>
    <button class="big" data-cram>開始刷題 ▶</button>
    <h3 style="margin:12px 0 4px;color:#ffe27a">🎯 弱點特訓</h3>
    <div class="row"><div class="ic">🎯</div><div class="t"><b>每天 10 題，專門練最常錯的題型</b><div class="d">先看規則小卡再練，答錯不扣血</div><div class="l">${TRN?.today().got ? '今天的獎勵領過了，還可以再練' : '今天完成：💰 60、🧪 星露小藥水 ×1'}</div></div></div>
    <button class="big" data-train>開始特訓 ▶</button>
    <h3 style="margin:14px 0 4px;color:#ffe27a">📖 錯題複習</h3>
    <div class="row"><div class="ic">📖</div><div class="t"><b>和墨老一起複習 ${ROUND} 題</b><span class="own">錯題本裡 ${wb} 題</span>
      <div class="d">先出你答錯過的題目；每答對一題 💰 ${PER}</div><div class="l">今天還能從書庫拿到 💰 ${left}（每天最多 60）</div></div></div>
    <button class="big" data-start>開始複習 ▶</button>
    <h3 style="margin:14px 0 4px;color:#ffe27a">📚 古代勇者的秘笈（買了永久有效）</h3>
    ${BOOKS.map(k => `<div class="row"><div class="ic">${itemIcon(k.name, 64)}</div><div class="t"><b>${k.name}</b>${own[k.id] ? '<span class="own got">✔ 已學會</span>' : ''}
      <div class="d">${k.desc}・戰鬥開打時生效</div><div class="l">${k.lore}</div></div>
      ${own[k.id] ? '<button class="buy" disabled>已學會</button>' : `<button class="buy" data-book="${k.id}" ${g < k.price ? 'disabled' : ''}>💰 ${k.price}</button>`}</div>`).join('')}
    <button class="close">離開（Esc）</button></div>`;
}
async function startQuiz() {
  const bank = await QE.loadBank(), byId = new Map(bank.map(q => [q.id, q]));
  const mc = q => q && !q.passage && Array.isArray(q.options) && q.options.length >= 2 && q.answer != null;   // v441：這裡看不到文章，不出閱讀題
  let qs = QE.report().wrongBook.map(w => byId.get(w.id)).filter(q => mc(q) && picOK(q) && QE.subjOn(q.subj) && QE.weight(q) > 0 && !QE.doneToday(q)).slice(0, ROUND);
  if (qs.length < ROUND) { const more = (await QE.draw(ROUND, { ok: q => mc(q) && !qs.includes(q) })); qs = qs.concat(more).slice(0, ROUND); }
  if (!qs.length) return renderL('題庫還沒準備好，等一下再來吧。');
  quiz = { qs, i: 0, right: 0, earned: 0, t0: performance.now() }; renderQ();
}
function renderQ(after) {
  const { qs, i } = quiz, q = qs[i];
  if (!quiz.opts) quiz.opts = [...q.options].sort(() => Math.random() - 0.5);
  L.el.innerHTML = `<div class="box quiz"><span class="gold">💰 ${G.getGold()}</span><h2>📖 錯題複習</h2>
    <div class="pg">第 ${i + 1} / ${qs.length} 題・${esc(q.tag || q.unit || '')}</div>
    <div class="qq">${esc(q.q)}${picHTML(q)}</div>
    <div class="ops">${quiz.opts.map((o, k) => `<button data-k="${k}" ${after ? 'disabled' : ''} class="${after ? (o === q.answer ? 'ok' : k === after.k ? 'no' : '') : ''}">${esc(o)}</button>`).join('')}</div>
    ${after ? `<div class="exp">${after.ok ? `✔ 答對了！${after.got ? ` 💰 +${after.got}` : ''}` : `正確答案：<b>${esc(q.answer)}</b>`}${!after.ok && (q.exp || q.hint) ? '<br>' + (q.exp || q.hint) : ''}</div>
      <button class="big" data-next>${i < qs.length - 1 ? '下一題 ▶' : '看結果 ▶'}</button>` : ''}
    <button class="close">先離開（Esc）</button></div>`;
}
L.onOpen = () => { quiz = null; renderL(); L.show(); };
L.el.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) { if (e.target === L.el) L.hide(); return; }
  if (b.classList.contains('close')) { quiz = null; return L.hide(); }
  if (b.hasAttribute('data-cram')) return import('../資料/考前刷題.js').then(c => { L.hide(); return c.cram({ pause: v => { window.__MIRP = v ? 1 : 0; }, gold: n => G.addGold(n) }); }).catch(noNet);   // v440：沒網路、還沒存過：書庫不關，跳提示
  if (b.hasAttribute('data-train')) { if (!TRN) return noNet(); L.hide(); return TRN.train({ pause: v => { window.__MIRP = v ? 1 : 0; }, gold: n => G.addGold(n) }); }
  if (b.hasAttribute('data-start')) return startQuiz();
  if (b.dataset.book) {
    const k = BOOKS.find(x => x.id === b.dataset.book); if (!k || books()[k.id]) return;
    if (G.getGold() < k.price) return renderL('金幣還不夠。多去冒險，或來複習錯題吧。');
    G.addGold(-k.price); addBook(k.id); toast(`${k.icon} 學會了「${k.name}」：${k.desc}`); return renderL(`好，「${k.name}」就交給你了。`);
  }
  if (quiz && b.dataset.k != null) {
    const q = quiz.qs[quiz.i], k = +b.dataset.k, ok = quiz.opts[k] === q.answer;
    QE.record(q, ok, performance.now() - quiz.t0, '秘笈書庫', quiz.opts[k]);
    let got = 0; if (ok) { quiz.right++; got = libEarn(PER); if (got) { G.addGold(got); quiz.earned += got; } }
    return renderQ({ k, ok, got });
  }
  if (quiz && b.hasAttribute('data-next')) {
    quiz.i++; quiz.opts = null; quiz.t0 = performance.now();
    if (quiz.i < quiz.qs.length) return renderQ();
    const { right, qs, earned } = quiz; quiz = null;
    return renderL(`${right} / ${qs.length} 題答對${earned ? `，拿到 💰 ${earned}` : ''}。${right === qs.length ? '全對！你心裡的星光又亮了一分。' : '答錯的題目，下次還會再見面的。'}`);
  }
});
window.__RARE = { R, L };   // 測試用
