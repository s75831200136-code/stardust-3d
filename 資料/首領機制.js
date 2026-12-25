// ════════ 英雄、傳說首領的動腦機制（v401 起）：六張地圖的 戰鬥.js 共用 ════════
// 用法：const MX = mech({...})（普通難度＝null）；每題前 await MX.before()；答對 mult *= MX.ok(q)；一題結束 await MX.after(q, ok)；畫面 MX.tag(q)、MX.text(q)
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const DK = 'stardust3d-diff-v1', rd = () => { try { return JSON.parse(localStorage.getItem(DK)) || {}; } catch { return {}; } };
const seen = k => rd().seen?.[k], mark = k => { const S = rd(); (S.seen ||= {})[k] = 1; try { localStorage.setItem(DK, JSON.stringify(S)); } catch {} };
const CSS = `.mx-card{text-align:center;font-size:19px;line-height:1.6;color:#fff}.mx-card h3{margin:2px 0 6px;font-size:24px;color:#ffe27a}.mx-card svg{width:min(420px,90%);height:auto;max-height:150px}.mx-card b{color:#ffe27a}
.mx-tag{display:block;margin:0 0 6px;padding:5px 12px;border-radius:12px;background:#2f6b3acc;border:2px solid #9be07a;color:#fff;font-size:17px;line-height:1.45;text-align:left}.mx-tag b{color:#ffe27a}
#battle .bt-pass.mx-open{font-size:18px;line-height:1.5;padding:6px 14px}
.bt-pass.mx-open summary{display:none}
@media (max-width:600px),(max-height:520px){#battle .bt-pass.mx-open{font-size:16px}.mx-card,.mx-tag{font-size:16px}.mx-card h3{font-size:19px}.mx-card svg{max-height:90px}}`;

// 第一次遇到：用一張圖說明規則，按了才開始
function card(PANEL, k, title, svg, html) {
  if (seen(k)) return; mark(k);
  return new Promise(r => { PANEL.innerHTML = `<div class="mx-card"><h3>${title}</h3>${svg}<div>${html}</div><div class="bt-row"><button class="bt-go" data-next>我知道了，開始 ▶</button></div></div>`; PANEL.querySelector('[data-next]').onclick = () => { PANEL.innerHTML = ''; r(); }; });
}

// ── 🌳 年輪連環題 ──
// 科目照家長比例抽（比例 0 的不出）；英文＝連環短文.js、國語＝題庫裡同一篇文章的題、數學＝自動出題的兩步驟
const shuf = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]), rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const numOpts = (v, near) => { const L = new Set([v]); for (const n of shuf(near)) if (n >= 0 && L.size < 6) L.add(n); for (let d = 1; L.size < 6; d++) { if (v - d >= 0) L.add(v - d); if (L.size < 6) L.add(v + d); } return [...L].map(String); };
export function ringMath(k = 2) {
  const n = rnd(3, 6), m = rnd(4, 9), a = rnd(3, n * m - 5), left = n * m - a, b = rnd(4, 15), now = left + b, c = rnd(2, 9), end = now - c, id = `rm${n}-${m}-${a}-${b}-${c}`;
  const mk = (i, solo, q, v, near, exp) => ({ id: id + '-' + i, grade: 2, level: 2, diff: 4, subj: 'math', unit: '連環應用題', unitId: 'MATH-RING', tag: '數學・連環應用題', q: solo, text: solo, ringQ: q, answer: String(v), options: numOpts(v, near), exp: `答案：${v}。${exp}` });
  const s1 = `樹上有 ${n} 窩鳥，每窩 ${m} 隻，飛走 ${a} 隻，還剩幾隻？`;
  return [mk(1, s1, s1, left, [n * m, n + m, n * m + a, left + 10, left - 1], `${n} × ${m} ＝ ${n * m}，${n * m} － ${a} ＝ ${left}。`),
    mk(2, `樹上有 ${left} 隻鳥。後來又飛來一些鳥，現在有 ${now} 隻。飛來幾隻？`, `後來又飛來一些鳥，現在有 ${now} 隻。飛來幾隻？`, b, [now, now + left, b + 1, b + 10, a], `${now} － ${left} ＝ ${b}。`),
    mk(3, `樹上有 ${now} 隻鳥。又有 ${c} 隻去找蟲吃，樹上還有幾隻？`, `現在又有 ${c} 隻去找蟲吃，樹上還有幾隻？`, end, [now, now + c, end + 1, end - 1, c], `${now} － ${c} ＝ ${end}。`)].slice(0, k);
}
async function ringSet(QE, k, used) {
  const D = QE.data().q || {}, last = L => Math.max(...L.map(q => D[q.id]?.last || 0)), W = QE.settings().subj || {}, on = ['english', 'chinese', 'math'].filter(s => QE.subjOn(s)), src = {};
  if (on.includes('english')) src.english = (await import('./題庫/連環短文.js')).RING_EN;
  if (on.includes('chinese')) { const g = {}; for (const q of await QE.loadBank()) if (q.subj === 'chinese' && q.passage && q.options?.length >= 6 && QE.zhOK(QE.zhCat(q))) (g[q.passage] ||= []).push(q); src.chinese = Object.values(g).filter(L => L.length >= k).map(L => L.sort((a, b) => (a.passageOrder | 0) - (b.passageOrder | 0))); }
  const pick = s => { const L = shuf((src[s] || []).filter(x => !used.has(x[0].id))).sort((a, b) => last(a.slice(0, k)) - last(b.slice(0, k)))[0]; if (L) used.add(L[0].id); return L?.slice(0, k); };   // 最久沒做過的先出
  const order = on.map(s => [Math.random() * (W[s] ?? 1), s]).sort((a, b) => b[0] - a[0]).map(a => a[1]), T = on.reduce((t, s) => t + (+W[s] || 0), 0);
  let r = Math.random() * T, first = order[0]; if (T > 0) for (const s of on) if ((r -= +W[s] || 0) <= 0) { first = s; break; }
  for (const s of [first, ...order]) { const L = s === 'math' ? ringMath(k) : pick(s); if (L) return L; }
}
const RING_SVG = `<svg viewBox="0 0 420 150"><g fill="none" stroke="#c98d4a" stroke-width="8"><circle cx="85" cy="75" r="66" stroke="#7a4b22"/><circle cx="85" cy="75" r="46"/><circle cx="85" cy="75" r="26"/></g><circle cx="85" cy="75" r="12" fill="#ffe27a"/><g font-size="22" font-weight="bold" text-anchor="middle"><rect x="180" y="45" width="70" height="60" rx="14" fill="#2f6b3a" stroke="#9be07a" stroke-width="3"/><text x="215" y="83" fill="#fff">第1題</text><path d="M256 75h26m-9-9l10 9-10 9" stroke="#ffe27a" stroke-width="5" fill="none"/><rect x="292" y="45" width="70" height="60" rx="14" fill="#2f6b3a" stroke="#9be07a" stroke-width="3"/><text x="327" y="83" fill="#fff">第2題</text><text x="394" y="84" font-size="30" fill="#ffe27a">×2</text></g></svg>`;

function ring({ DF, B, qs, QE, N, PANEL, pop, STAGE, drawBars, wait }) {
  const k = DF.id > 2 ? 3 : 2, at = [3, 9, 15, 21], used = new Set(); let cur = null, bad = 0;
  return {
    async before() {
      if (!at.length || B.i < at[0] || cur) return; at.shift(); if (B.i + k > N) return;
      const L = await ringSet(QE, k, used).catch(() => null); if (!L) return;
      cur = L; bad = 0; qs.splice(B.i, 0, ...L);   // 插進來，後面拿掉一樣多題（錯題、挑戰題留著）
      for (let n = L.length; n--;) { let i = qs.length - 1; while (i > B.i + k - 1 && (qs[i].retry || qs[i].challenge)) i--; if (i < B.i + k) i = qs.length - 1; qs.splice(i, 1); }
      await card(PANEL, 'ring', '🌳 年輪連環題', RING_SVG, `${k} 題連在一起，<b>後面的題要用到前面的答案</b>。<br>全部答對：最後一下傷害 <b>×2</b>！有答錯：首領會回一點血。`);
      pop('mon', '🌳 年輪連環題！', '#9be07a'); STAGE.aura?.('mon', 0x9be07a); await wait(450);
    },
    text: q => cur?.includes(q) ? q.ringQ : null, open: q => !!cur?.includes(q),
    tag(q) { const i = cur ? cur.indexOf(q) : -1; if (i < 0) return ''; const p = cur[i - 1];
      return `<span class="mx-tag">🌳 <b>年輪 ${i + 1}／${k}</b>　${p ? `上一題的答案：<b>${esc(p.answer)}</b>` : `${k} 題都答對，傷害 ×2！`}</span>`; },
    ok(q) { if (!cur || q !== cur[k - 1] || bad) return 1; pop('hero', '🌳 年輪全部答對！×2', '#ffe27a'); STAGE.aura?.('hero', 0xffe27a); return 2; },
    async after(q, ok) { if (!cur?.includes(q)) return; if (!ok) bad++; if (q !== cur[k - 1]) return; cur = null;
      if (bad && B.hp > 0) { const h = Math.min(B.max - B.hp, Math.round(B.max * 0.05)); if (h > 0) { B.hp += h; pop('mon', '🌳 年輪癒合 +' + h, '#9be07a'); STAGE.aura?.('mon', 0x9be07a); drawBars(); await wait(600); } } },
  };
}

const MECH = { 古樹守衛: ring };
export function mech(o) {
  const f = o.DF?.id > 1 && MECH[o.name]; if (!f) return null;
  if (!document.getElementById('mxCss')) { const s = document.createElement('style'); s.id = 'mxCss'; s.textContent = CSS; document.head.appendChild(s); }
  return f(o);
}
