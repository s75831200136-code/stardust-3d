// ════════ 勇者進化試煉：等級到了不會自動變身，要湊齊材料、通過「三道星門」才解鎖新形態 ════════
// v432：三道門的科目和題數照家長的科目比例（0% 不出）；全部沒設：智之門（數學）→ 文之門（國語／古詩）→ 語之門（英文）；每題限時 40 秒（超時算錯）
// 過關：總答對數達標，而且每道門至少答對一半（不能只靠拿手科目）
// 成功才扣材料；失敗只扣報名費、材料保留。作答也會記進錯題本（出題引擎）
import { picHTML } from '../資料/題圖.js';
import QE from '../資料/出題引擎.js'; import { bankTry } from '../資料/缺題提示.js';
import GEN from '../資料/題目產生器.js';
import { getGold as bagGold, setGold } from '../資料/背包.js';
// 在星落鎮時金幣以城鎮記憶體為準（城鎮存檔會覆蓋 localStorage），所以一律走 __G
const getGold = () => window.__G?.getGold ? window.__G.getGold() : bagGold();
const payGold = v => window.__G?.addGold ? window.__G.addGold(-v) : setGold(bagGold() - v);

// 第 k 次進化（k = 1…）的條件
export const EVO_REQ = [null,
  { stone: 1, shard: 0, fee: 20, n: 10, pass: 8, diff: 4 },
  { stone: 2, shard: 1, fee: 40, n: 12, pass: 10, diff: 4 },
  { stone: 3, shard: 3, fee: 60, n: 12, pass: 10, diff: 5 },
  { stone: 5, shard: 6, fee: 100, n: 15, pass: 13, diff: 5 }];
const CRAFT = 'stardust3d-craft-v1', SHARD = 'stardust3d-shards-v1';
const rd = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
export const stones = () => (rd(CRAFT, {}).bag || {})['形態進化石'] | 0;
export const shards = () => (rd(SHARD, []) || []).length;
function useStones(n) { const S = rd(CRAFT, {}); S.bag ||= {}; S.bag['形態進化石'] = Math.max(0, (S.bag['形態進化石'] | 0) - n); localStorage.setItem(CRAFT, JSON.stringify(S)); }
export function reqCheck(k, lv, needLv) {
  const R = EVO_REQ[Math.min(4, k)];
  const items = [
    { t: `等級 Lv ${needLv}`, have: `Lv ${lv}`, ok: lv >= needLv },
    { t: `形態進化石 ×${R.stone}`, have: `${stones()} 顆`, ok: stones() >= R.stone, tip: '鍛造坊合成：星塵原石＋機關齒輪（森林・裂晶算獸）＋詩劍墨玉（森林・墨焰詩魄）；星塵原石＝蒼穹星砂×3＋星落星核（森林的星焰獅王、草原的古樹守衛、風鳴山谷的嵐羽鷹王、星落遺跡的星核巨像、雷光高原的雷霆龍王、星砂海岸的星潮鯨皇、試煉塔第一次通關）' },
    ...(R.shard ? [{ t: `星燈火種 ${R.shard} 個`, have: `${shards()} 個`, ok: shards() >= R.shard, tip: '星落鎮城裡藏了 7 個（橋邊石縫、四盞星燈、智慧之碑、屋頂觀星台、城牆盡頭、夜光花、夜鴉）' }] : []),
    // ↑ 2026-12-23 修正：這裡算的一直是星落鎮的「星燈火種」（stardust3d-shards-v1），之前誤寫成「星紋碎片」，小朋友會去野外找錯東西
    { t: `報名費 ${R.fee} 金幣`, have: `${getGold()} 金幣`, ok: getGold() >= R.fee, tip: '失敗不退費' }];
  return { R, items, ok: items.every(x => x.ok) };
}

const css = document.createElement('style');
css.textContent = `
#evoT{position:fixed;inset:0;z-index:650;display:flex;align-items:center;justify-content:center;font-family:'Microsoft JhengHei',sans-serif;color:#eef;
  background:radial-gradient(ellipse at 50% 30%,#2a2a7acc,#0a0c2af2 60%,#04051af8)}
#evoT .box{width:min(920px,94vw);max-height:94vh;overflow:auto;padding:18px 22px;border-radius:18px;background:linear-gradient(#1b2458f0,#0e1336f5);border:2px solid #e8c45a;box-shadow:0 0 40px #ffd34a44}
#evoT h2{margin:0 0 4px;text-align:center;font-size:26px;color:#ffe27a;letter-spacing:4px;text-shadow:0 0 14px #ffb43a}
#evoT .sub{text-align:center;color:#bcd;font-size:14px;margin-bottom:10px}
#evoT .req{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}
#evoT .req div{background:#0008;border-radius:10px;padding:8px 12px;border-left:4px solid #ff6a7a;font-size:15px}
#evoT .req div.ok{border-left-color:#5ae89a}#evoT .req small{display:block;color:#9ab;font-size:12.5px}
#evoT .rules{font-size:14px;color:#cde;line-height:1.7;background:#0006;border-radius:10px;padding:8px 14px}
#evoT .row{display:flex;gap:10px;justify-content:center;margin-top:12px}
#evoT button{font:bold 17px 'Microsoft JhengHei',sans-serif;padding:9px 20px;border-radius:12px;border:2px solid #c9a227;background:#16204a;color:#fff;cursor:pointer}
#evoT button.go{background:linear-gradient(#ffd34a,#c98a10);color:#2a1800}#evoT button:disabled{opacity:.4;cursor:default}
#evoT .gates{display:flex;gap:8px;justify-content:center;margin-bottom:8px}
#evoT .gate{flex:1;max-width:220px;text-align:center;padding:6px;border-radius:10px;background:#0007;border:2px solid #ffffff22;font-size:14px}
#evoT .gate.cur{border-color:#ffe27a;box-shadow:0 0 12px #ffe27a66}#evoT .gate.done{border-color:#5ae89a}#evoT .gate.bad{border-color:#ff6a7a}
#evoT .gate b{display:block;font-size:16px}
#evoT .tm{height:8px;border-radius:4px;background:#ffffff22;overflow:hidden;margin:6px 0 10px}#evoT .tm i{display:block;height:100%;background:linear-gradient(90deg,#ff6a3a,#ffe27a);transform-origin:left}
#evoT .q{font-size:21px;font-weight:bold;line-height:1.5;margin:4px 0 12px}
#evoT .opts{display:grid;grid-template-columns:1fr 1fr;gap:9px}
#evoT .opts button{text-align:left;display:flex;gap:10px;align-items:center;border-color:#c9a22799;background:linear-gradient(#26366e,#172352)}
#evoT .opts button i{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:#ffe27a;color:#2a1a00;font-style:normal;font-size:14px}
#evoT .opts button.sel{outline:3px solid #ffe27a;outline-offset:1px;background:linear-gradient(#3a4a8a,#24306a)}
#evoT .cf{margin-top:8px}#evoT .cf .go:not(:disabled){box-shadow:0 0 0 3px #ffe27a,0 0 16px #ffd34a}
#evoT .opts button.ok{background:#1f6a44;border-color:#7cffb0}#evoT .opts button.no{background:#6a1f2a;border-color:#ff7a8a}
#evoT .score{text-align:center;font-size:15px;color:#ffe27a;margin-top:8px}
#evoT .exp{margin-top:10px;background:#0008;border-radius:10px;padding:8px 12px;font-size:14.5px;color:#dde}
#evoT .big{text-align:center;font-size:44px;margin:6px 0}
@media (max-height:520px){#evoT .box{padding:10px 14px}#evoT h2{font-size:19px}#evoT .q{font-size:16px;margin:2px 0 6px}#evoT .opts{grid-template-columns:repeat(3,1fr);gap:5px}
  #evoT .opts button{font-size:14px;padding:5px 8px}#evoT .gate{font-size:11.5px;padding:3px}#evoT .gate b{font-size:13px}#evoT .req{grid-template-columns:1fr 1fr 1fr 1fr;gap:5px}#evoT .req div{font-size:12.5px;padding:5px 8px}
  #evoT .rules{font-size:12px;line-height:1.5}#evoT .tm{margin:3px 0 5px}#evoT button{font-size:14px;padding:6px 14px}#evoT .big{font-size:30px}}
@media (max-width:720px) and (min-height:521px){#evoT .opts{grid-template-columns:1fr}#evoT .req{grid-template-columns:1fr}}
`;
document.head.appendChild(css);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const wait = ms => new Promise(r => setTimeout(r, ms));
const GATES0 = [{ n: '智之門', s: ['math'], ic: '🔷' }, { n: '文之門', s: ['chinese', 'poetry'], ic: '🔶' }, { n: '語之門', s: ['english'], ic: '🟢' }];
const LIMIT = 40;

// 照科目比例分配三道門：每科一道門，題數照比例（有開的科目至少 2 題）；只開一、兩科時，把題數多的那科再分成兩道門
let GATES = GATES0; const SUBJ_N = { math: '數學', chinese: '國語', english: '英文' };
function planGates(n) {
  const set = QE.settings().subj || {}, on = GATES0.filter(g => set[g.s[0]] > 0);
  if (!on.length) { const a = Math.ceil(n * 0.4), b = Math.round(n * 0.3); GATES = GATES0; return [a, b, n - a - b]; }
  const sum = on.reduce((t, g) => t + set[g.s[0]], 0), L = on.map(g => ({ s: g.s, c: Math.max(2, Math.round(n * set[g.s[0]] / sum)) })), big = () => L.reduce((a, b) => b.c > a.c ? b : a);
  for (let d; (d = n - L.reduce((t, x) => t + x.c, 0));) big().c += Math.sign(d);
  while (L.length < 3) { const x = big(), i = L.indexOf(x), k = L.filter(y => y.s === x.s).length; if (on.length === 1 && k === 1) { const a = Math.ceil(n * 0.4), b = Math.round(n * 0.3); L.splice(0, 1, { s: x.s, c: a }, { s: x.s, c: b }, { s: x.s, c: n - a - b }); } else L.splice(i, 1, { s: x.s, c: Math.ceil(x.c / 2) }, { s: x.s, c: Math.floor(x.c / 2) }); }
  GATES = L.map((x, i) => ({ ...GATES0[i], s: x.s })); return L.map(x => x.c);
}
const qk = q => (q.q || '') + '|' + q.answer;
async function drawGate(g, cnt, diff, used = new Set()) {   // used：前面的門出過的題，同一場不重複
  const free = q => !q.words && !q.passage && !used.has(qk(q)), gen = () => { let q; for (let i = 0; i < 20; i++) { q = GEN.make(diff); if (!used.has(qk(q))) break; } used.add(qk(q)); return q; };
  const pool = await QE.draw(cnt * 6, { subj: g.s, diff, ok: free }), math = g.s[0] === 'math';
  if (math && !GEN.can()) for (const grade of [2, 3, 4, 5, 6]) if (pool.length < cnt) pool.push(...await QE.draw(cnt, { subj: g.s, grade, ok: q => free(q) && !pool.includes(q) }));   // v442：只開了這個年級沒有的範圍 → 從別的年級找
  let L = pool.filter(q => (q.diff ?? 3) >= diff);   // 先拿難度達標的題，不夠再往下補一級
  for (const q of pool) if (L.length < cnt && (q.diff ?? 3) === diff - 1 && !L.includes(q)) L.push(q);
  L = L.slice(0, cnt); const useGen = g.s[0] === 'math' && GEN.can(); if (useGen) L = L.slice(0, cnt - Math.ceil(cnt / 2)); L.forEach(q => used.add(qk(q)));   // 數學門一半用產生器（每次都不同）
  while (L.length < cnt) { const q = useGen ? gen() : pool.find(q => free(q) && !L.includes(q)) || (await QE.draw(1, { subj: g.s, ok: free }))[0] || (math && GEN.can() ? gen() : null); if (!q) throw await lack(g); used.add(qk(q)); L.push(q); }   // v431：國語、英文讀不到就提示，不改出數學；v445：自動出題做不出家長開的範圍時，也不硬出
  return L.sort(() => Math.random() - 0.5);
}
// v445：題目不夠時，分清楚是題庫沒下載到，還是家長開的範圍裡沒有題目
async function lack(g) { for (const y of [undefined, 2, 3, 4, 5, 6]) if ((await QE.loadBank(y)).some(q => g.s.includes(q.subj))) return QE.noFit(g.s[0]); return QE.noBank(g.s[0]); }

// opts = { hero, form, k, lv, needLv, onPass }
export function openTrial(o) {
  const el = document.createElement('div'); el.id = 'evoT'; document.body.appendChild(el);
  const close = () => el.remove();
  const intro = () => {
    const C = reqCheck(o.k, o.lv, o.needLv), R = C.R, per = planGates(R.n);
    el.innerHTML = `<div class="box"><h2>⚔ 進化試煉</h2><div class="sub">${esc(o.hero.name)} → 「${esc(o.form.name)}」</div>
      <div class="req">${C.items.map(x => `<div class="${x.ok ? 'ok' : ''}">${x.ok ? '✔' : '✘'} ${x.t}<small>目前：${x.have}${x.tip && !x.ok ? '・' + x.tip : ''}</small></div>`).join('')}</div>
      <div class="rules">🚪 依序通過三道星門：${GATES.map((g, i) => `${g.ic}${g.n}（${SUBJ_N[g.s[0]]} ${per[i]} 題）`).join('、')}<br>
      ⏱ 每題限時 ${LIMIT} 秒，超時算答錯・題目難度 ${R.diff}（最難是 5）<br>
      🏆 過關：${R.n} 題答對 <b>${R.pass}</b> 題以上，<b>而且每道門至少答對一半</b><br>
      💎 過關才扣材料；失敗只扣報名費，材料保留</div>
      <div class="row"><button class="bk">↩ 先不要</button><button class="go" ${C.ok ? '' : 'disabled'}>⚔ 開始試煉（報名費 ${R.fee} 金幣）</button></div></div>`;
    el.querySelector('.bk').onclick = close;
    el.querySelector('.go').onclick = () => { if (!reqCheck(o.k, o.lv, o.needLv).ok) return intro(); run(R, per); };
  };
  async function run(R, per) {
    el.innerHTML = `<div class="box"><h2>⚔ 進化試煉</h2><div class="sub">星門開啟中…</div></div>`;
    const sets = await bankTry(async () => { const a = [], used = new Set(); for (let i = 0; i < 3; i++) a.push(await drawGate(GATES[i], per[i], R.diff, used)); return a; }); if (!sets) return intro();
    payGold(R.fee);   // v431：題目準備好了才收報名費
    const right = [0, 0, 0]; let total = 0;
    for (let gi = 0; gi < 3; gi++) for (let qi = 0; qi < sets[gi].length; qi++) {
      const q = sets[gi][qi], ok = await ask(q, gi, qi, sets, right, total, R);
      if (ok) { right[gi]++; total++; }
      const done = sets.slice(0, gi).reduce((a, s) => a + s.length, 0) + qi + 1, left = R.n - done;
      if (total + left < R.pass) return finish(false, right, total, R, sets, '剩下的題目全對也不夠過關了');   // 已經不可能過關就提早結束
    }
    const gateOk = sets.every((s, i) => right[i] >= Math.ceil(s.length / 2));
    finish(total >= R.pass && gateOk, right, total, R, sets, gateOk ? '' : '有一道門答對不到一半');
  }
  function ask(q, gi, qi, sets, right, total, R) {
    return new Promise(res => {
      const opts = [...q.options].sort(() => Math.random() - 0.5), t0 = performance.now(); let over = false, cur = -1; window.__EVOT_ANS = q.answer;   // 測試用
      el.innerHTML = `<div class="box"><div class="gates">${GATES.map((g, i) => `<div class="gate ${i === gi ? 'cur' : i < gi ? (right[i] >= Math.ceil(sets[i].length / 2) ? 'done' : 'bad') : ''}"><b>${g.ic} ${g.n}</b>${i < gi ? `答對 ${right[i]}/${sets[i].length}` : i === gi ? `第 ${qi + 1}/${sets[i].length} 題・對 ${right[i]}` : `${sets[i].length} 題`}</div>`).join('')}</div>
        <div class="tm"><i></i></div><div class="q">${esc(q.q)}${picHTML(q)}</div>
        <div class="opts">${opts.map((x, i) => `<button data-i="${i}"><i>${i + 1}</i>${esc(x)}</button>`).join('')}</div>
        <div class="row cf" style="display:none"><button class="go" disabled>✔ 確定</button></div>
        <div class="score">總共答對 ${total} 題・過關要 ${R.pass}/${R.n}</div></div>`;
      const bar = el.querySelector('.tm i');
      const tick = () => { if (over) return; const k = 1 - (performance.now() - t0) / 1000 / LIMIT; bar.style.transform = `scaleX(${Math.max(0, k)})`; if (k <= 0) pickIt(cur); else requestAnimationFrame(tick); };   // 時間到：送出已選的答案（沒選就算錯）
      const pickIt = async i => {
        if (over) return; over = true; el.querySelector('.cf')?.remove(); const ok = i >= 0 && opts[i] === q.answer;
        el.querySelectorAll('.opts button').forEach((b, j) => { b.disabled = true; if (opts[j] === q.answer) b.classList.add('ok'); else if (j === i) b.classList.add('no'); });
        QE.record(q, ok, performance.now() - t0, '進化試煉', i < 0 ? '（時間到，沒有選）' : opts[i]);
        if (!ok) { el.querySelector('.box').insertAdjacentHTML('beforeend', `<div class="exp"><b>${i < 0 ? '⏱ 時間到！' : '❌ 答錯了'}</b>　正確答案：${esc(q.answer)}<br>${q.exp || q.hint || ''}</div><div class="row"><button class="nx">繼續 ▶</button></div>`);
          el.querySelector('.nx').onclick = () => res(false); }
        else { await wait(700); res(true); }
      };
      const go = el.querySelector('.cf .go');   // 點答案只是「選」，按 ✔ 確定 才送出
      el.querySelectorAll('.opts button').forEach(b => b.onclick = () => { if (over) return; cur = +b.dataset.i; el.querySelectorAll('.opts button').forEach(x => x.classList.toggle('sel', x === b)); go.disabled = false; pickIt(cur); });   // 2026-12-22 yi 要求：按下選項就直接送出
      go.onclick = () => { if (cur >= 0) pickIt(cur); };
      requestAnimationFrame(tick);
    });
  }
  function finish(pass, right, total, R, sets, why) {
    if (pass) { o.onSave?.(); useStones(R.stone); }   // v440：通過的當下就把新形態存好，沒按「進化」就關掉也不會白扣
    el.innerHTML = `<div class="box"><div class="big">${pass ? '🌟' : '💫'}</div><h2>${pass ? '試煉通過！' : '試煉失敗'}</h2>
      <div class="sub">答對 ${total} / ${R.n} 題（過關要 ${R.pass}）${why ? '・' + why : ''}</div>
      <div class="gates">${GATES.map((g, i) => `<div class="gate ${right[i] >= Math.ceil(sets[i].length / 2) ? 'done' : 'bad'}"><b>${g.ic} ${g.n}</b>答對 ${right[i]}/${sets[i].length}</div>`).join('')}</div>
      <div class="rules">${pass ? `消耗：形態進化石 ×${R.stone}・${esc(o.hero.name)} 解鎖「${esc(o.form.name)}」！` : '材料都還在，只扣了報名費。答錯的題目已記進錯題本，複習後再來挑戰吧！'}</div>
      <div class="row"><button class="${pass ? 'go' : ''} ok">${pass ? '✨ 進化！' : '↩ 回勇者殿堂'}</button></div></div>`;
    el.querySelector('.ok').onclick = () => { close(); if (pass) o.onPass(); else o.onFail?.(); };
  }
  intro();
  window.__EVOT = { el, planGates, drawGate, gates: () => GATES };   // 測試用
}
