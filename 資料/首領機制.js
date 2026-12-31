// ════════ 英雄、傳說首領的動腦機制（v401 起）：六張地圖的 戰鬥.js 共用 ════════
// 用法：const MX = mech({...})（普通難度＝null）；每題前 await MX.before()；答對 mult *= MX.ok(q)；一題結束 await MX.after(q, ok)；畫面 MX.tag(q)、MX.text(q)
import { MOON, moonURL } from './月蝕獅王.js';
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const DK = 'stardust3d-diff-v1', rd = () => { try { return JSON.parse(localStorage.getItem(DK)) || {}; } catch { return {}; } };
const seen = k => rd().seen?.[k], mark = k => { const S = rd(); (S.seen ||= {})[k] = 1; try { localStorage.setItem(DK, JSON.stringify(S)); } catch {} };
const CSS = `.mx-card{text-align:center;font-size:19px;line-height:1.6;color:#fff}.mx-card h3{margin:2px 0 6px;font-size:24px;color:#ffe27a}.mx-card svg{width:min(420px,90%);height:auto;max-height:150px}.mx-card b{color:#ffe27a}
.mx-tag{display:block;margin:0 0 6px;padding:5px 12px;border-radius:12px;background:#2f6b3acc;border:2px solid #9be07a;color:#fff;font-size:17px;line-height:1.45;text-align:left}.mx-tag b{color:#ffe27a}
#battle .bt-pass.mx-open{font-size:18px;line-height:1.5;padding:6px 14px}
.bt-pass.mx-open summary{display:none}
.mx-tag.fl{background:#7a2a12dd;border-color:#ffb02a}
.mx-fl{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:14px;margin-top:8px}.mx-fl button{padding:8px 6px 12px;border:3px solid #ffb02a;border-radius:20px;background:radial-gradient(circle at 50% 25%,#ffcf5a,#e0521a 45%,#5a1408);color:#fff;font:bold 20px/1.35 inherit;font-family:inherit;text-shadow:0 2px 4px #000a;cursor:pointer;touch-action:manipulation}
.mx-fl button>*{display:block}.mx-fl i{font-style:normal;font-size:44px;line-height:1.15}.mx-fl .s2 i{font-size:54px;line-height:.94}.mx-fl .s3 i{font-size:64px;line-height:.8}.mx-fl b{font-size:21px;color:#fff}.mx-fl span{font-size:24px;color:#ffe27a;letter-spacing:2px}.mx-fl em{font-style:normal;font-size:18px}.mx-fl .s3{box-shadow:0 0 22px #ffb02a}
.mx-tag.bo{background:#5a4a10dd;border-color:#ffe27a}.mx-tag.td{background:#14508add;border-color:#7ce8ff}
.mx-seq{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:7px;margin:4px 0 12px}.mx-seq>b{font-size:28px;color:#ffe27a}
.mx-c{display:grid;justify-items:center;width:66px;padding:4px 0 6px;border:3px solid #ffffff44;border-radius:14px;background:#0e1c44;line-height:1.15}.mx-c i{font-style:normal;font-size:30px}.mx-c small{font-size:16px;color:#fff}.mx-c.big{background:#6a5208;border-color:#ffd34a}.mx-c.up{background:#1450a0;border-color:#7ce8ff}.mx-c.dn{background:#6a5426;border-color:#e8c98a}.mx-c.on{box-shadow:0 0 0 3px #7cff9a}
.mx-way .on{border-color:#7cff9a}.mx-way.two,.mx-way.show:has(>:nth-child(2):last-child){grid-template-columns:1fr 1fr}
@media (max-width:600px),(max-height:520px){.mx-c{width:46px}.mx-c i{font-size:21px}.mx-seq{gap:4px}}
.mx-tag.mo{background:#1a2c6add;border-color:#bcd6ff}
.mx-tag.rn{background:#4a2f86dd;border-color:#c9a6ff}
.mx-tag.wd{background:#1d5a7add;border-color:#9ae8ff}
.mx-wind{display:grid;gap:8px}.mx-wind>*{padding:9px 16px;border:2px solid #9ae8ff;border-radius:14px;background:#173a66;color:#fff;font:600 21px/1.4 inherit;font-family:inherit;text-align:left;touch-action:manipulation}.mx-wind .on,.mx-wind .out{background:#5a4a1a;border-color:#ffd75a}.mx-wind .out{text-decoration:line-through;color:#ffe9a8}.mx-wind.show{margin:6px 0 8px}
@media (min-width:900px){.mx-wind{grid-template-columns:1fr 1fr}}@media (max-width:600px),(max-height:520px){.mx-wind{gap:5px}.mx-wind>*{font-size:16px;padding:6px 10px}}
.mx-tip{font-size:22px;margin:6px 0 10px;color:#fff}.mx-tip b{color:#ffe27a}
.mx-way{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.mx-way>*{padding:8px 6px 12px;border:3px solid #7cc8ff;border-radius:20px;background:linear-gradient(#2c5aa8,#1a2f66);color:#fff;font-family:inherit;touch-action:manipulation}.mx-way>*>*{display:block}
.mx-way i{font-style:normal;font-size:46px;line-height:1.2}.mx-way b{font-size:24px;color:#fff}.mx-way span{font-size:18px;color:#cfe4ff}.mx-way.show>*{background:#0e1c44;border-color:#7cc8ff66}.mx-way.show{margin-bottom:8px}
@media (max-width:600px),(max-height:520px){.mx-way{gap:6px}.mx-way i{font-size:32px}.mx-way b{font-size:18px}.mx-way span,.mx-tip{font-size:16px}.mx-fl{gap:6px}.mx-fl b,.mx-fl em{font-size:16px}#battle .bt-pass.mx-open{font-size:16px}.mx-card,.mx-tag{font-size:16px}.mx-card h3{font-size:19px}.mx-card svg{max-height:90px}}`;

// 第一次遇到：用一張圖說明規則，按了才開始
function card(PANEL, k, title, svg, html) {
  if (seen(k)) return; mark(k);
  return new Promise(r => { PANEL.innerHTML = `<div class="mx-card"><h3>${title}</h3>${svg}<div>${html}</div><div class="bt-row"><button class="bt-go" data-next>我知道了，開始 ▶</button></div></div>`; PANEL.querySelector('[data-next]').onclick = () => { PANEL.innerHTML = ''; r(); }; });
}

// v455：家長開「只出考卷題」時，自己寫的英文機關題（年輪、風捲、符文）先不出，機關照樣有，改考考卷題（練最少次的先出）
async function examQ(QE, k, qs) { const had = new Set(qs.map(q => q.id)); return QE.pick((await QE.loadBank()).filter(q => QE.isExam(q) && !had.has(q.id) && q.q && !q.words && q.options?.length === 6), k, { any: true, newMin: 0 }).map(q => ({ ...q, plain: 1 })); }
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
async function ringSet(QE, k, used, qs) {
  const D = QE.data().q || {}, last = L => Math.max(...L.map(q => D[q.id]?.last || 0)), W = QE.settings().subj || {}, on = ['english', 'chinese', 'math'].filter(s => QE.subjOn(s)), src = {};
  if (on.includes('english') && QE.examOn()) { const L = await examQ(QE, k, qs); if (L.length === k) src.english = [L]; } else if (on.includes('english')) src.english = (await import('./題庫/連環短文.js')).RING_EN;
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
      const L = await ringSet(QE, k, used, qs).catch(() => null); if (!L) return;
      cur = L; bad = 0; qs.splice(B.i, 0, ...L);   // 插進來，後面拿掉一樣多題（錯題、挑戰題留著）
      for (let n = L.length; n--;) { let i = qs.length - 1; while (i > B.i + k - 1 && (qs[i].retry || qs[i].challenge)) i--; if (i < B.i + k) i = qs.length - 1; qs.splice(i, 1); }
      await card(PANEL, 'ring', '🌳 年輪連環題', RING_SVG, `${L[0].plain ? `${k} 題連在一起，<b>要一題接一題都答對</b>。` : `${k} 題連在一起，<b>後面的題要用到前面的答案</b>。`}<br>全部答對：最後一下傷害 <b>×2</b>！有答錯：首領會回一點血。`);
      pop('mon', '🌳 年輪連環題！', '#9be07a'); STAGE.aura?.('mon', 0x9be07a); await wait(450);
    },
    text: q => cur?.includes(q) && !q.plain ? q.ringQ : null, open: q => !!cur?.includes(q) && !q.plain,
    tag(q) { const i = cur ? cur.indexOf(q) : -1; if (i < 0) return ''; const p = cur[i - 1];
      return `<span class="mx-tag">🌳 <b>年輪 ${i + 1}／${k}</b>　${p && !p.plain ? `上一題的答案：<b>${esc(p.answer)}</b>` : `${k} 題都答對，傷害 ×2！`}</span>`; },
    ok(q) { if (!cur || q !== cur[k - 1] || bad) return 1; pop('hero', '🌳 年輪全部答對！×2', '#ffe27a'); STAGE.aura?.('hero', 0xffe27a); return 2; },
    async after(q, ok) { if (!cur?.includes(q)) return; if (!ok) bad++; if (q !== cur[k - 1]) return; cur = null;
      if (bad && B.hp > 0) { const h = Math.min(B.max - B.hp, Math.round(B.max * 0.05)); if (h > 0) { B.hp += h; pop('mon', '🌳 年輪癒合 +' + h, '#9be07a'); STAGE.aura?.('mon', 0x9be07a); drawBars(); await wait(600); } } },
  };
}

// ── 🔥 三道火焰（傳說兩道）──
// 先看科目範圍和星數，自己選一題；星越多傷害越高，答錯灼傷 2 回合；不會連續出現同一種。全英文時：單字、文法、發音、短文閱讀各算一種
const enKind = q => q.words || /排句/.test(q.unit) ? '排句子' : /閱讀理解|短文/.test(q.unit) ? '短文閱讀' : /自然發音/.test(q.unit) ? '自然發音' : /單字/.test(q.unit) ? '單字' : '文法';
const SN = { english: '英文', chinese: '國語', math: '數學' }, sj = q => q.subj === 'poetry' ? 'chinese' : q.subj;
export const FLAME_MUL = [0, 1.2, 1.5, 2];
const starOf = q => { const d = q.diff ?? 3; return sj(q) === 'english' ? (/短文/.test(q.unit) || d >= 5 ? 3 : d >= 4 ? 2 : 1) : d >= 4 ? 3 : d >= 3 ? 2 : 1; };
const FLAME_SVG = `<svg viewBox="0 0 420 130"><defs><radialGradient id="mxf" cx=".5" cy=".75" r=".7"><stop offset="0" stop-color="#fff6b0"/><stop offset=".45" stop-color="#ffb02a"/><stop offset="1" stop-color="#d8301a"/></radialGradient></defs>${[[70, .7, '★', '×1.2'], [205, .85, '★★', '×1.5'], [345, 1, '★★★', '×2']].map(([x, k, t, m]) => `<path transform="translate(${x} 92) scale(${k})" d="M0-88C8-58 40-44 34-8 31 12 16 18 0 18S-31 12-34-8C-37-30-18-36-16-60-6-52-2-46 0-88Z" fill="url(#mxf)"/><text x="${x}" y="90" text-anchor="middle" font-size="20" font-weight="bold" fill="#5a1200">${m}</text><text x="${x}" y="126" text-anchor="middle" font-size="18" fill="#ffe27a">${t}</text>`).join('')}</svg>`;
function flames({ DF, B, qs, QE, PANEL, pop, STAGE, wait, addSt }) {
  const n = DF.id > 2 ? 2 : 3, at = n < 3 ? [2, 6, 10, 14, 18, 22] : [2, 8, 12, 17, 22]; let cur = null, last = '', kinds = null;
  const catName = (C, id) => { const c = Array.isArray(C) ? C.find(c => (Array.isArray(c) ? c[0] : c.id) === id) : C?.[id]; return typeof c === 'string' ? c : Array.isArray(c) ? c[1] : c?.name; };
  const kindOf = q => { const s = sj(q); return SN[s] + '・' + (s === 'english' ? enKind(q) : s === 'math' ? catName(QE.MATH_CATS, QE.mathCat(q)) || '應用題' : catName(QE.ZH_CATS, QE.zhCat(q)) || '語文'); };
  async function deal() {
    if (!kinds) { const L = (await QE.loadBank()).filter(q => SN[sj(q)] && QE.subjOn(q.subj) && !q.words && q.options?.length >= 6 && (q.subj !== 'math' || QE.mathOK(QE.mathCat(q))) && (sj(q) !== 'chinese' || QE.zhOK(QE.zhCat(q))));
      if (QE.subjOn('english') && !QE.examOn()) L.push(...(await import('./題庫/連環短文.js')).RING_EN.flat()); kinds = L.map(q => ({ q, k: kindOf(q), s: sj(q), star: starOf(q) })); }
    const W = QE.settings().subj || {}, had = new Set(qs.map(q => q.id)), use = new Set([last]), out = [], pool = kinds.filter(c => !had.has(c.q.id) && !QE.doneToday(c.q));
    const get = (star, subj) => { const f = pool.filter(c => !use.has(c.k) && (!star || c.star === star) && (!subj || c.s === subj)); if (!f.length) return false;
      const ks = [...new Set(f.map(c => c.k))], k = ks[Math.floor(Math.random() * ks.length)], q = QE.pick(f.filter(c => c.k === k).map(c => c.q), 1)[0]; if (!q) return false; use.add(k); out.push(f.find(c => c.q === q || c.q.id === q.id)); return true; };
    const subj = () => { const on = Object.keys(SN).filter(s => QE.subjOn(s)), T = on.reduce((t, s) => t + (+W[s] || 0), 0); let r = Math.random() * T; for (const s of on) if ((r -= +W[s] || 0) < 0) return s; return on[Math.floor(Math.random() * on.length)]; };
    const hard = n < 3 && strongOf(QE);   // 傳說：其中一道是首領的強項（家長沒開這科就換成星數最多的）
    for (const star of n < 3 ? [3, 1 + Math.floor(Math.random() * 2)] : [1, 2, 3]) { const s = star === 3 && hard ? hard : subj(); get(star, s) || get(star) || get(0, s) || get(0); }
    return out;
  }
  return {
    async before() {
      if (!at.length || B.i < at[0] || cur) return; at.shift(); const L = await deal().catch(() => []); if (L.length < 2) return;
      await card(PANEL, 'flame', '🔥 ' + (n < 3 ? '兩' : '三') + '道火焰', FLAME_SVG, `獅王吐出火焰，<b>由你選一題</b>！星越多越難，答對傷害也越高。<br>答錯會<b>灼傷 2 回合</b>。同一種題目不會連續出現。`);
      pop('mon', '🔥 選一道火焰！', '#ffb02a'); STAGE.aura?.('mon', 0xff7a2a);
      const c = await new Promise(r => { PANEL.innerHTML = `<div class="mx-card"><h3>🔥 選一道火焰</h3><div class="mx-fl">${L.sort((a, b) => a.star - b.star).map((c, i) => `<button data-fl="${i}" class="s${c.star}"><i>🔥</i><b>${esc(c.k)}</b><span>${'★'.repeat(c.star)}${'☆'.repeat(3 - c.star)}</span><em>答對傷害 ×${FLAME_MUL[c.star]}</em></button>`).join('')}</div></div>`;
        PANEL.querySelectorAll('[data-fl]').forEach(b => b.onclick = () => { PANEL.innerHTML = ''; r(L[+b.dataset.fl]); }); });
      cur = { ...c, q: { ...c.q } }; last = c.k; qs.splice(B.i, 0, cur.q);
      let i = qs.length - 1; while (i > B.i && (qs[i].retry || qs[i].challenge)) i--; qs.splice(i > B.i ? i : qs.length - 1, 1); await wait(150);
    },
    text: () => null, open: q => q === cur?.q && !!q.passage,
    tag: q => q === cur?.q ? `<span class="mx-tag fl">🔥 <b>${'★'.repeat(cur.star)} 火焰</b>　答對傷害 ×${FLAME_MUL[cur.star]}，答錯灼傷 2 回合</span>` : '',
    ok(q) { if (q !== cur?.q) return 1; pop('hero', `🔥 火焰反彈！×${FLAME_MUL[cur.star]}`, '#ffe27a'); STAGE.aura?.('hero', 0xffb02a); return FLAME_MUL[cur.star]; },
    async after(q, ok) { if (q !== cur?.q) return; cur = null; if (!ok && B.hp > 0) { addSt('h', 'burn', 2); await wait(400); } },
  };
}
const strongOf = QE => QE.subjOn('math') ? 'math' : null;   // 星焰獅王的強項＝數學（資料/戰鬥狀態.js 的 STRONG）

// ── 第 3 批共用：照家長比例抽科目、抽最久沒做過的題、把題目插進這場 ──
function subjBy(QE, src) { const W = QE.settings().subj || {}, on = Object.keys(src).filter(s => QE.subjOn(s) && src[s]); let r = Math.random() * on.reduce((t, s) => t + (+W[s] || 0), 0); for (const s of on) if ((r -= +W[s] || 0) < 0) return s; return on[0]; }
function oldest(QE, L, used) { const D = QE.data().q || {}, q = shuf(L.filter(q => !used.has(q.id))).sort((a, b) => (D[a.id]?.last || 0) - (D[b.id]?.last || 0))[0]; if (q) used.add(q.id); return q; }
function putQ(B, qs, q) { qs.splice(B.i, 0, q); let i = qs.length - 1; while (i > B.i && (qs[i].retry || qs[i].challenge)) i--; qs.splice(i > B.i ? i : qs.length - 1, 1); }   // 插進來，後面拿掉一題（錯題、挑戰題留著）

// ── 🦅 風捲線索 ──
// 風把用不到的句子吹進題目（英雄 1 句、傳說 2 句）。先找出來，剩下的線索就是題目。找對又答對：傷害 ×2；有一步錯：破甲 2 回合
export function windMath() {
  const c = rnd(2, 6), mkQ = (k, need, junk, ask, v, near, exp) => ({ id: 'wind-ma-' + k, grade: 2, level: 2, diff: 4, subj: 'math', unit: '風捲線索', unitId: 'WIND', tag: '數學・風捲線索', need, junk, ask, q: need.join('') + ask, text: ask, answer: String(v), options: numOpts(v, near), exp });
  const T = rnd(0, 2);
  if (T === 0) { const v = rnd(3, 9), t = v * c, a = rnd(1, t - 1), b = t - a; return mkQ(`f${a}-${b}-${c}`, [`老鷹早上抓 ${a} 條魚。`, `下午抓 ${b} 條魚。`, `牠把魚全部平分給 ${c} 隻小鷹。`], [`鷹巢在 ${rnd(2, 9) * 100} 公尺高的山上。`, `老鷹今年 ${rnd(3, 9)} 歲。`], '每隻小鷹分到幾條魚？', v, [t, a, b, v + 1, v + c], `${a} ＋ ${b} ＝ ${t}，${t} ÷ ${c} ＝ ${v}。`); }
  if (T === 1) { const m = rnd(3, 9), t = m * c, b = rnd(2, t - 1), v = t - b; return mkQ(`e${c}-${m}-${b}`, [`媽媽買了 ${c} 盒蛋，每盒 ${m} 顆。`, `做蛋糕用掉 ${b} 顆蛋。`], [`媽媽走了 ${rnd(5, 20)} 分鐘到商店。`, `店裡有 ${rnd(3, 9)} 個客人。`], '還剩幾顆蛋？', v, [t, t + b, c + m, v + 1, v + 10], `${c} × ${m} ＝ ${t}，${t} － ${b} ＝ ${v}。`); }
  const m = rnd(4, 9), b = rnd(2, 15), v = c * m + b; return mkQ(`s${c}-${m}-${b}`, [`小美有 ${c} 包貼紙，每包 ${m} 張。`, `哥哥又給她 ${b} 張貼紙。`], [`小美的書包重 ${rnd(2, 4)} 公斤。`, `哥哥今年 ${rnd(9, 15)} 歲。`], '小美現在一共有幾張貼紙？', v, [c * m, c + m + b, v + 1, v - 1, v + 10], `${c} × ${m} ＝ ${c * m}，${c * m} ＋ ${b} ＝ ${v}。`);
}
const WIND_SVG = `<div class="mx-wind show"><div>🔑 鑰匙在藍盒子裡。</div><div>🔑 藍盒子在床底下。</div><div class="out">🌪️ 床是新買的。</div></div>`;
function wind({ DF, B, qs, QE, PANEL, pop, STAGE, wait, addSt }) {
  const n = DF.id > 2 ? 2 : 1, at = [2, 8, 14, 20], used = new Set(); let cur = null, src = null;
  return {
    async before() {
      if (!at.length || B.i < at[0] || cur) return; at.shift(); if (B.i + 1 >= qs.length) return;
      if (!src) { const m = await import('./題庫/線索題.js').catch(() => null); if (!m) return; src = { english: QE.examOn() ? 1 : m.WIND_EN, chinese: m.WIND_ZH, math: 1 }; }
      const s = subjBy(QE, src), ex = s === 'english' && QE.examOn();
      if (ex) { const [x] = await examQ(QE, 1, qs); if (!x) return; await card(PANEL, 'wind-ex', '🦅 狂風挑戰', '', '大風越吹越強！<b>站穩腳步，答對下一題</b>。<br>答對：傷害 <b>×2</b>！答錯：<b>破甲 2 回合</b>。'); pop('mon', '🌪️ 狂風挑戰！', '#9ae8ff'); STAGE.aura?.('mon', 0x9ae8ff); await wait(300); cur = { q: x, ok: true }; return putQ(B, qs, x); }
      const q0 = s === 'math' ? windMath() : s && oldest(QE, src[s], used); if (!q0) return; const q = { ...q0, dl: 2 };
      await card(PANEL, 'wind', '🦅 風捲線索', WIND_SVG, `大風把<b>用不到的句子</b>吹進題目裡了！先看問題，<b>找出用不到的${n > 1 ? '兩' : '那一'}句</b>，再作答。<br>都對：傷害 <b>×2</b>！有錯：<b>破甲 2 回合</b>。`);
      pop('mon', '🌪️ 風捲線索！', '#9ae8ff'); STAGE.aura?.('mon', 0x9ae8ff); await wait(300);
      const junk = shuf(q.junk).slice(0, n), L = shuf([...q.need, ...junk]), got = new Set();
      await new Promise(done => { const draw = () => { PANEL.innerHTML = `<div class="mx-card"><h3>🌪️ 哪${n > 1 ? '兩' : '一'}句用不到？${n > 1 ? `（${got.size}／2）` : ''}</h3><p class="mx-tip">❓ ${esc(q.ask)}</p><div class="mx-wind">${L.map((t, i) => `<button data-mx="${i}" class="${got.has(i) ? 'on' : ''}">${got.has(i) ? '🌪️ ' : ''}${esc(t)}</button>`).join('')}</div></div>`;
        PANEL.querySelectorAll('[data-mx]').forEach(b => b.onclick = () => { const i = +b.dataset.mx; got.has(i) ? got.delete(i) : got.add(i); if (got.size >= n) done(); else draw(); }); }; draw(); });
      const ok = [...got].every(i => junk.includes(L[i])); PANEL.innerHTML = `<div class="mx-card"><h3>${ok ? '✅ 找對了！' : '❌ 用不到的是這' + (n > 1 ? '兩' : '一') + '句：'}</h3><div class="mx-wind show">${junk.map(t => `<div class="out">🌪️ ${esc(t)}</div>`).join('')}</div></div>`;
      if (!ok) addSt('h', 'brk', 2); await wait(ok ? 900 : 2400); PANEL.innerHTML = ''; cur = { q, ok }; putQ(B, qs, q);
    },
    text: () => null, open: q => q === cur?.q && !q.plain,
    tag: q => q === cur?.q ? q.plain ? '<span class="mx-tag wd">🦅 <b>狂風挑戰</b>　答對傷害 ×2，答錯破甲 2 回合</span>' : `<span class="mx-tag wd">🦅 <b>風捲線索</b>　${cur.ok ? '線索找對了！答對傷害 ×2' : '用剩下的線索作答'}，答錯破甲 2 回合</span>` : '',
    ok(q) { if (q !== cur?.q || !cur.ok) return 1; pop('hero', '🌪️ 看穿大風！×2', '#ffe27a'); STAGE.aura?.('hero', 0x9ae8ff); return 2; },
    async after(q, ok) { if (q !== cur?.q) return; cur = null; if (!ok && B.hp > 0) { addSt('h', 'brk', 2); await wait(400); } },
  };
}

// ── 🗿 符文密碼 ──
// 看線索猜出胸口的鎖（英雄 3 條線索、傳說 2 條）。解開：護盾打開，首領破甲 3 回合；解錯：護盾關上，接下來 4 題傷害減半
export function runeMath(legend) {
  const mkQ = (k, clues, ask, v, near, exp) => ({ id: 'rune-ma-' + k, grade: 2, level: 2, diff: 4, subj: 'math', unit: '符文密碼', unitId: 'RUNE', tag: '數學・符文密碼', q: clues.join('　') + '　' + ask, text: ask, answer: String(v), options: numOpts(v, near), exp });
  if (legend) { const b = rnd(2, 5), a = rnd(b + 1, 9); return mkQ(`p${a}-${b}`, [`☾ × ✦ ＝ ${a * b}`, `☾ ＋ ✦ ＝ ${a + b}`, '☾ 比 ✦ 大'], '☾ 是多少？', a, [b, a + b, a - b, a + 1, a - 1], `${a} × ${b} ＝ ${a * b}，${a} ＋ ${b} ＝ ${a + b}，所以 ☾ 是 ${a}。`); }
  const a = rnd(3, 15); let b = rnd(2, 15); if (b === a) b++; return mkQ(`s${a}-${b}`, [`☾ ＋ ☾ ＝ ${a * 2}`, `☾ ＋ ✦ ＝ ${a + b}`], '✦ 是多少？', b, [a, a * 2, a + b, b + 1, b + 2], `☾ 是 ${a}，${a + b} － ${a} ＝ ${b}。`);
}
const RUNE_SVG = `<svg viewBox="0 0 420 130"><g font-weight="bold" text-anchor="middle"><g fill="#2a2048" stroke="#c9a6ff" stroke-width="3"><rect x="14" y="36" width="64" height="58" rx="12"/><rect x="90" y="36" width="64" height="58" rx="12"/><rect x="166" y="36" width="64" height="58" rx="12"/></g><g fill="#ffe27a" font-size="30"><text x="46" y="76">①</text><text x="122" y="76">②</text><text x="198" y="76">③</text></g><path d="M242 65h34m-12-12l14 12-14 12" stroke="#ffe27a" stroke-width="6" fill="none"/><path d="M318 58V42a27 27 0 0 1 54 0v4" stroke="#c9a6ff" stroke-width="9" fill="none"/><rect x="304" y="58" width="82" height="58" rx="12" fill="#6a45b8" stroke="#ffe27a" stroke-width="3"/><circle cx="345" cy="82" r="8" fill="#ffe27a"/><path d="M345 84v18" stroke="#ffe27a" stroke-width="7"/></g></svg>`;
function rune({ DF, B, qs, QE, PANEL, pop, STAGE, wait, addSt }) {
  const hard = DF.id > 2, at = [2, 8, 14, 20], used = new Set(); let cur = null, src = null, seal = 0;
  return {
    async before() {
      if (!at.length || B.i < at[0] || cur) return; at.shift(); if (B.i + 1 >= qs.length) return;
      if (!src) { const m = await import('./題庫/符文題.js').catch(() => null); if (!m) return; src = { english: QE.examOn() ? 1 : m.RUNE_EN, chinese: m.RUNE_ZH, math: 1 }; }
      const s = subjBy(QE, src), ex = s === 'english' && QE.examOn(), q0 = ex ? (await examQ(QE, 1, qs))[0] : s === 'math' ? runeMath(hard) : s && oldest(QE, src[s], used); if (!q0) return;
      await card(PANEL, ex ? 'rune-ex' : 'rune', '🗿 符文密碼', RUNE_SVG, `巨像的胸口上了鎖。${ex ? '<b>答對下一題</b>就能開鎖！' : '<b>把線索合在一起想</b>，猜出密碼！'}<br>答對：護盾打開，巨像<b>破甲 3 回合</b>。答錯：接下來 <b>4 題傷害減半</b>。`);
      pop('mon', '🗿 符文密碼！', '#c9a6ff'); STAGE.aura?.('mon', 0xc9a6ff); await wait(300); cur = ex ? q0 : { ...q0, dl: s === 'math' && hard ? 3 : 2 }; seal = 0; putQ(B, qs, cur);
    },
    text: q => q === cur && q.clues ? q.clues.slice(0, hard ? 2 : 3).map((c, i) => '①②③'[i] + ' ' + c).join('　') + '　' + q.ask : null, open: q => q === cur && !q.plain,
    tag: q => q === cur ? '<span class="mx-tag rn">🗿 <b>符文密碼</b>　答對：巨像破甲 3 回合　答錯：4 題傷害減半</span>' : seal > 0 ? `<span class="mx-tag rn">🔒 護盾關著，傷害減半（還有 ${seal} 題）</span>` : '',
    ok(q) { if (q === cur) { addSt('m', 'brk', 3); pop('hero', '🔓 護盾打開了！', '#ffe27a'); STAGE.aura?.('hero', 0xc9a6ff); return 1; } return seal > 0 ? 0.5 : 1; },
    async after(q, ok) { if (q === cur) { cur = null; if (!ok && B.hp > 0) { seal = 4; pop('mon', '🔒 護盾關上了', '#c9a6ff'); STAGE.aura?.('mon', 0xc9a6ff); await wait(500); } } else if (seal > 0) seal--; },
  };
}

// ── 🐉 雷雲預告 ──
// 雷一直照規律打。先看打過的 8 次（傳說有 1 格看不清，要自己補），推出接下來 3 次哪兩次是重擊，放 2 支避雷針。不算題目，不進學習紀錄
// 接下來 3 題照這 3 次打：重擊有避雷針＝整下擋掉；重擊沒擋到＝傷害 ×1.5；輕雷＝一般傷害
const BOLT = ['重輕', '重重輕', '重輕重', '輕重重', '重重輕輕', '重重重輕'], cyc = (p, i) => p[i % p.length];
export function boltSet(hard) {
  for (;;) { const p = BOLT[rnd(0, BOLT.length - 1)], o = rnd(0, p.length - 1), seen = Array.from({ length: 8 }, (_, i) => cyc(p, o + i)), next = [8, 9, 10].map(i => cyc(p, o + i)); if (next.filter(c => c === '重').length === 2) return { seen, next, hide: hard ? rnd(1, 6) : -1 }; }
}
const boltCell = (c, on = '') => `<span class="mx-c ${c === '重' ? 'big' : c === '輕' ? 'low' : 'q'} ${on}"><i>${c === '重' ? '⚡' : c === '輕' ? '💨' : '❓'}</i><small>${c === '重' ? '重擊' : c === '輕' ? '輕雷' : '？'}</small></span>`;
const BOLT_SVG = `<div class="mx-seq">${['重', '重', '輕', '重', '重', '輕'].map(c => boltCell(c)).join('')}<b>➜</b>${boltCell('重', 'on')}${boltCell('重', 'on')}${boltCell('輕')}</div>`;
function cloud({ DF, B, PANEL, pop, STAGE, wait }) {
  const hard = DF.id > 2, at = [2, 9, 16, 23]; let cur = null, start = 0;
  const now = () => { const j = cur ? B.i - start : -1; return j >= 0 && j < 3 ? j : -1; };
  let hitAt = -1;   // 這一下打的是第幾次雷（作答前記下，因為作答後 B.i 會 +1）
  return {
    async before() {
      if (cur && B.i >= start + 3) cur = null; hitAt = now(); if (cur || !at.length || B.i < at[0]) return; at.shift();
      const S = boltSet(hard), rod = new Set();
      await card(PANEL, 'cloud', '🐉 雷雲預告', BOLT_SVG, `龍王的雷<b>照規律</b>打。先找出規律，在<b>兩次重擊</b>的位置放避雷針 📍。<br>放對：重擊<b>完全擋下</b>！沒擋到：傷害變大。`);
      pop('mon', '⛈️ 雷雲預告！', '#ffe27a'); STAGE.aura?.('mon', 0xffe27a); await wait(300);
      await new Promise(done => { const draw = () => { PANEL.innerHTML = `<div class="mx-card"><h3>⛈️ 接下來 3 次，哪兩次是重擊？放 2 支避雷針（${rod.size}／2）</h3><div class="mx-seq">${S.seen.map((c, i) => boltCell(i === S.hide ? '?' : c)).join('')}</div><div class="mx-way">${[0, 1, 2].map(i => `<button data-mx="${i}" class="${rod.has(i) ? 'on' : ''}"><i>${rod.has(i) ? '📍' : '❓'}</i><b>第 ${i + 1} 次</b></button>`).join('')}</div></div>`;
        PANEL.querySelectorAll('[data-mx]').forEach(b => b.onclick = () => { const i = +b.dataset.mx; rod.has(i) ? rod.delete(i) : rod.add(i); if (rod.size > 1) done(); else draw(); }); }; draw(); });
      const good = S.next.every((c, i) => (c === '重') === rod.has(i));
      PANEL.innerHTML = `<div class="mx-card"><h3>${good ? '✅ 規律看穿了！重擊全部擋下' : '⚡ 規律是這樣：'}</h3><div class="mx-seq">${S.seen.map(c => boltCell(c)).join('')}<b>➜</b>${S.next.map((c, i) => boltCell(c, rod.has(i) ? 'on' : '')).join('')}</div></div>`; await wait(good ? 1300 : 2800); PANEL.innerHTML = '';
      cur = { next: S.next, rod }; start = B.i; hitAt = 0;
    },
    text: () => null, open: () => false, ok: () => 1, async after() {},
    tag() { const j = now(); if (j < 0) return ''; const big = cur.next[j] === '重'; return `<span class="mx-tag bo">⛈️ <b>第 ${j + 1}／3 次雷</b>　${big ? (cur.rod.has(j) ? '⚡ 重擊・📍 避雷針會擋下' : '⚡ 重擊・沒有避雷針，小心！') : '💨 輕雷・一般傷害'}</span>`; },
    hitMul() { if (!cur || hitAt < 0) return 1; const big = cur.next[hitAt] === '重'; return big ? (cur.rod.has(hitAt) ? 0 : 1.5) : 1; }, block: '📍 避雷針擋下！',
  };
}

// ── 🐋 潮汐規律 ──
// 潮水照規律漲退（英雄 3 個一組、傳說 5 個一組）。推出接下來 2 次，每次選攻擊或守護。不算題目
// 退潮＋攻擊＝傷害 ×1.5；漲潮＋攻擊＝傷害減半；漲潮＋守護＝整下擋掉；退潮＋守護＝沒有好處
const TIDE3 = ['漲退退', '漲漲退'], TIDE5 = ['漲退退漲退', '漲漲退漲退', '漲漲退退退', '漲漲漲退退'];
export function tideSet(hard) { const L = hard ? TIDE5 : TIDE3, p = L[rnd(0, L.length - 1)], o = rnd(0, p.length - 1), n = p.length * 2; return { seen: Array.from({ length: n }, (_, i) => cyc(p, o + i)), next: [n, n + 1].map(i => cyc(p, o + i)) }; }
const tideCell = (c, on = '') => `<span class="mx-c ${c === '漲' ? 'up' : 'dn'} ${on}"><i>${c === '漲' ? '🌊' : '🏖️'}</i><small>${c}潮</small></span>`;
const TIDE_SVG = `<div class="mx-way show"><div><i>🌊</i><b>漲潮 → 🛡️ 守護</b><span>完全擋下一次攻擊</span></div><div><i>🏖️</i><b>退潮 → ⚔️ 攻擊</b><span>傷害 ×1.5</span></div></div>`;
function tide({ DF, B, PANEL, pop, STAGE, wait }) {
  const hard = DF.id > 2, at = [1, 8, 15, 22]; let cur = null, start = 0, hitAt = -1;
  const now = () => { const j = cur ? B.i - start : -1; return j >= 0 && j < 2 ? j : -1; };
  return {
    async before() {
      if (cur && B.i >= start + 2) cur = null; hitAt = now(); if (cur || !at.length || B.i < at[0]) return; at.shift();
      const S = tideSet(hard), pick = [];
      await card(PANEL, 'tide', '🐋 潮汐規律', TIDE_SVG, `潮水<b>照規律</b>漲退。先找出規律，想一想接下來是漲潮還是退潮，再選攻擊或守護。<br>漲潮時攻擊，傷害會<b>減半</b>！`);
      pop('mon', '🌊 潮汐規律！', '#7ce8ff'); STAGE.aura?.('mon', 0x7ce8ff); await wait(300);
      for (const k of [0, 1]) await new Promise(done => { PANEL.innerHTML = `<div class="mx-card"><h3>🐋 接下來第 ${k + 1} 次，要攻擊還是守護？</h3><div class="mx-seq">${S.seen.map(c => tideCell(c)).join('')}<b>➜</b>${[0, 1].map(i => `<span class="mx-c q ${i === k ? 'on' : ''}"><i>${pick[i] === 'a' ? '⚔️' : pick[i] === 'g' ? '🛡️' : '❓'}</i><small>第 ${i + 1} 次</small></span>`).join('')}</div><div class="mx-way two"><button data-mx="a"><i>⚔️</i><b>攻擊</b></button><button data-mx="g"><i>🛡️</i><b>守護</b></button></div></div>`;
        PANEL.querySelectorAll('[data-mx]').forEach(b => b.onclick = () => { pick[k] = b.dataset.mx; done(); }); });
      const good = S.next.every((c, i) => (c === '漲') === (pick[i] === 'g'));
      PANEL.innerHTML = `<div class="mx-card"><h3>${good ? '✅ 潮汐看穿了！' : '🌊 潮水是這樣：'}</h3><div class="mx-seq">${S.seen.map(c => tideCell(c)).join('')}<b>➜</b>${S.next.map((c, i) => tideCell(c, (c === '漲') === (pick[i] === 'g') ? 'on' : '')).join('')}</div></div>`; await wait(good ? 1300 : 2800); PANEL.innerHTML = '';
      cur = { next: S.next, pick }; start = B.i; hitAt = 0;
    },
    text: () => null, open: () => false, async after() {},
    tag() { const j = now(); if (j < 0) return ''; const up = cur.next[j] === '漲', a = cur.pick[j] === 'a'; return `<span class="mx-tag td">${up ? '🌊 <b>漲潮</b>' : '🏖️ <b>退潮</b>'}　${a ? (up ? '⚔️ 攻擊：傷害減半' : '⚔️ 攻擊：傷害 ×1.5') : up ? '🛡️ 守護：擋下鯨皇的攻擊' : '🛡️ 守護：這次用不到'}</span>`; },
    ok() { if (!cur || hitAt < 0 || cur.pick[hitAt] !== 'a') return 1; return cur.next[hitAt] === '退' ? 1.5 : 0.5; },
    hitMul: () => cur && hitAt >= 0 && cur.next[hitAt] === '漲' && cur.pick[hitAt] === 'g' ? 0 : 1, block: '🌊 守護擋下浪頭！',
  };
}

// ── 🌘 月蝕（v422）：月亮 6 格。答對亮回 1 格、答錯遮住 2 格、每 4 題獅王吼一聲再遮 1 格；全亮時答對更痛，全黑時放「月全蝕」──
const MOON_CARD = (who = '獅王') => `<div class="mx-way show moon">${[[6, '滿月 6／6', '答對傷害更高'], [3, '半月 3／6', '答對亮 1 格，答錯暗 2 格'], [0, '全黑 0／6', who + '放大招「月全蝕」']].map(([n, b, d]) => `<div><i><img alt="" src="${moonURL(n)}" style="width:92px;height:92px"></i><b>${b}</b><span>${d}</span></div>`).join('')}</div>`;
function moon({ B, PANEL, pop, STAGE, wait, drawBars, eclipse, alive, who = '獅王' }) {
  let n = MOON.START, roar = 0, met = 0; const show = () => { B.moon = n; STAGE.moon?.(n); drawBars(); };
  const dark = async () => { pop('mon', '🌑 月亮全黑了！', '#bcd6ff'); STAGE.aura?.('mon', 0xbcd6ff); await wait(600);
    const ok = await counter(PANEL, wait, '🌑 月全蝕', '天空只剩一圈銀光，光要從四面八方炸開，哪裡都躲不掉！', 'guard');
    await eclipse(ok); n = MOON.BACK; show(); if (alive()) { pop('hero', `🌓 月亮回來了 ${n}／6`, '#dfeaff'); await wait(500); } };
  B.moon = n; STAGE.moon?.(n);
  return {
    async before() {
      if (!met) { met = 1; await card(PANEL, 'moon', '🌘 天上的月亮', MOON_CARD(who), `看天上的月亮！一共 6 格，現在亮 ${n} 格。<b>答對亮回 1 格，答錯被遮住 2 格</b>。<br>每 4 題，${who}會吼一聲，再遮住 1 格。`); }
      if (!B.i || B.i % MOON.ROAR || roar === B.i || !n) return; roar = B.i; n--; show(); pop('mon', `${who === '獅王' ? '🦁' : '🌙'} ${who}吼了一聲！月亮 ${n}／6`, '#bcd6ff'); STAGE.aura?.('mon', 0xbcd6ff); await wait(700); if (!n) await dark();
    },
    text: () => null, open: () => false,
    tag: () => n >= MOON.FULL ? B.ulting?.duo && B.ulting.step === 2 ? '' : `<span class="mx-tag mo">🌕 <b>滿月</b>：這題答對，傷害 ×${MOON.BRIGHT}！</span>` : n <= MOON.WRONG ? '<span class="mx-tag mo">🌘 <b>月亮快要全黑了</b>：答對就會亮回來！</span>' : '',
    ok() { const full = n >= MOON.FULL; if (!full) { n++; show(); } else pop('hero', '🌕 滿月的力量！', '#fff4c8'); return full ? MOON.BRIGHT : 1; },
    async after(q, ok) { if (ok || !alive()) return; n = Math.max(0, n - MOON.WRONG); show(); pop('mon', `🌘 月亮被遮住了 ${n}／6`, '#bcd6ff'); await wait(450); if (!n) await dark(); },
    evolve() { n = Math.max(n, MOON.BACK); show(); },
  };
}

const MECH = { 月蝕獅王: moon, 古樹守衛: ring, 星焰獅王: flames, 嵐羽鷹王: wind, 星核巨像: rune, 雷霆龍王: cloud, 星潮鯨皇: tide };
// ── 👀 看招應對：第一次、第二次變身時的大招 ──
// 先看提示，再選防禦／閃避／反擊；選對傷害減半，選錯照一般傷害。規則全部首領一樣（三個圖），每隻首領的兩招固定，記住就會贏
const WAYS = [['guard', '🛡️', '防禦', '滿天都是，躲不掉'], ['dodge', '💨', '閃避', '看得出會打在哪裡'], ['hit', '⚔️', '反擊', '集氣很久，露出弱點']];
const GUESS = {   // [招式代號, 名稱, 提示, 正確應對]
  古樹守衛: [['leaf', '🍂 落葉迷蹤', '樹葉從四面八方飛過來，整片天空都是葉子！', 'guard'], ['skyfall', '🌳 森羅天墜', '一棵大樹從天上掉下來，影子就在你的腳下！', 'dodge']],
  星焰獅王: [['roar', '📢 咆哮衝擊波', '牠一直吸氣、一直吸氣，肚子完全沒有保護！', 'hit'], ['sunfall', '☀️ 皇焰滅世', '整片天空都燒起來了，到處都是火！', 'guard']],
  嵐羽鷹王: [['gale', '🌪️ 旋風羽刃', '大風和羽毛從四面八方吹過來，到處都是！', 'guard'], ['rend', '🦅 蒼穹裂天擊', '牠舉高翅膀，慢慢集氣，胸口完全沒有保護！', 'hit']],
  星核巨像: [['rain', '☄️ 落星雨', '地上先亮起一個圓圈，石頭會掉在圓圈裡！', 'dodge'], ['fall', '🌟 古神星墜滅', '牠胸口的星核打開了，正在慢慢集氣！', 'hit']],
};
const GUESS_SVG = `<div class="mx-way show">${WAYS.map(([, i, n, d]) => `<div><i>${i}</i><b>${n}</b><span>${d}</span></div>`).join('')}</div>`;
// 一張「看招應對」的卡：回傳選對了沒
async function counter(PANEL, wait, nm, tip, right) {
  const W = WAYS.find(w => w[0] === right), got = await new Promise(r => { PANEL.innerHTML = `<div class="mx-card"><h3>⚠️ 大招要來了！${nm}</h3><p class="mx-tip">👀 ${tip}</p><div class="mx-way">${WAYS.map(([id, i, n, d]) => `<button data-way="${id}"><i>${i}</i><b>${n}</b><span>${d}</span></button>`).join('')}</div></div>`;
    PANEL.querySelectorAll('[data-way]').forEach(b => b.onclick = () => r(b.dataset.way)); });
  const ok = got === right; PANEL.innerHTML = `<div class="mx-card"><h3>${ok ? '✅ 看穿了！傷害減半' : '❌ 這招要用' + W[1] + W[2]}</h3><p class="mx-tip">${tip}<br>${W[3]} → <b>${W[1]} ${W[2]}</b></p></div>`; await wait(ok ? 1100 : 2400); PANEL.innerHTML = '';
  return ok;
}
const css = () => { if (!document.getElementById('mxCss')) { const s = document.createElement('style'); s.id = 'mxCss'; s.textContent = CSS; document.head.appendChild(s); } };
export function guess({ name, DF, PANEL, wait }) {   // 回傳 k（1、2）→ { kind, ok }；普通難度、沒有這個機制的首領＝null
  const G = DF?.id > 1 && !DF.night && GUESS[name]; if (!G) return null; css();
  return async k => {
    const [kind, nm, tip, right] = G[k - 1], W = WAYS.find(w => w[0] === right);
    await card(PANEL, 'guess', '👀 看招應對', GUESS_SVG, '首領變身時會放大招。<b>先看提示，再選怎麼應對</b>，選對傷害減半。<br>每隻首領的招式都固定，記住就會贏！');
    const got = await new Promise(r => { PANEL.innerHTML = `<div class="mx-card"><h3>⚠️ 大招要來了！${nm}</h3><p class="mx-tip">👀 ${tip}</p><div class="mx-way">${WAYS.map(([id, i, n]) => `<button data-way="${id}"><i>${i}</i><b>${n}</b></button>`).join('')}</div></div>`;
      PANEL.querySelectorAll('[data-way]').forEach(b => b.onclick = () => r(b.dataset.way)); });
    const ok = got === right; PANEL.innerHTML = `<div class="mx-card"><h3>${ok ? '✅ 看穿了！傷害減半' : '❌ 這招要用' + W[1] + W[2]}</h3><p class="mx-tip">${tip}<br>${W[3]} → <b>${W[1]} ${W[2]}</b></p></div>`; await wait(ok ? 1100 : 2400);
    return { kind, ok };
  };
}

export function mech(o) {
  const f = o.DF?.id > 1 && (o.DF.night ? moon : MECH[o.name]); if (!f) return null;
  css(); return f(o);
}
