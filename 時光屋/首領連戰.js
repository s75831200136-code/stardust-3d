// ════════ 👑 首領連戰（v476，2027-01-01 yi）：在精神時光屋裡，一口氣打 5 隻首領，血量延續到下一關 ════════
// - 每天的出場順序不一樣（同一天都一樣）；第 5 關一定是「夜晚首領」。題目照時光屋：只出考卷題，整輪不重複
// - 每過一關三選一：補血／首領變弱／必殺能量全滿。不能用道具。輸了就結束，拿到的獎勵都留著
// - 進度每關存一次：關掉、換頁、逃跑都能從同一關繼續
// - 強度用 工具/平衡模擬/首領連戰.mjs 算（晨 Lv52、全英文）：答對 100% 一定全破，97% 約九成、94% 約六成、90% 約三成五；寵物、變身、合體技沒算進去，實際會再好打一點
import { open, shut, good, today } from '../資料/任務面板.js';
import { NB } from '../資料/夜晚首領.js';
import { RUSH, RUSH_TITLE, INF_TITLE, INF_NEED } from '../資料/三段難度.js';
import { addToBag } from '../資料/材料掉落.js';
import { itemIcon } from '../資料/道具圖示.js';
import { expMul, xpTag } from '../資料/首領挑戰.js';
import { SETS, hasGear, restUp } from '../資料/合成裝備.js';
import * as PET from '../資料/寵物.js';

const STAGE = [[0.5, 1.1], [0.55, 1.3], [0.6, 1.5], [0.65, 1.7], [0.8, 1.6]];   // 每一關 [血量, 攻擊]
const HEAL = 0.35, EASE = 0.8, N = STAGE.length;
const PAY = [[30, 30], [40, 40], [50, 50], [60, 60], [100, 120]];   // [經驗, 金幣]
const GIFT = [['星星果', 10], ['星落星核', 1], ['月露', 1], ['形態進化石', 1], ['傳說之印', 1]];   // 每天第一次過那一關才有
// ♾️ 無限首領戰：一隻接一隻、越來越強，打到輸為止；每第 5 隻是夜晚首領
const INF = k => [Math.min(3, 0.5 + 0.05 * k), 1.1 + 0.12 * k], INF_PAY = k => { const v = Math.min(100, 30 + 5 * k); return [v, v]; };
const IGIFT = [[3, '星星果', 10], [6, '星落星核', 2], [10, '月露', 2], [15, '傳說之印', 1]];   // 每天第一次打贏第幾隻
const ISET = '無限首領戰', IGEAR = SETS[ISET].p.map((x, i) => [SETS[ISET].need[i], x[0]]).sort((a, b) => a[0] - b[0]);   // 無限套裝：[打贏第幾隻, 名字]，沒有的就一定給
const DAY = ['古樹守衛', '星焰獅王', '嵐羽鷹王', '星核巨像', '雷霆龍王', '星潮鯨皇'];
const KEY = 'stardust3d-rush-v1', HUE = { 古樹守衛: 60, 嵐羽鷹王: 45, 星核巨像: 60, 雷霆龍王: 100, 星潮鯨皇: 25 };
const isNight = (k, inf) => inf ? k % 5 === 4 : k === N - 1;
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const R = load(); const save = () => { try { localStorage.setItem(KEY, JSON.stringify(R)); } catch {} };   // { mode, run 五連戰進行中, best, win 全破次數, day, got 今天領到第幾關；inf 無限進行中, ib 最佳, iday, igot }

// 今天的出場順序：用日期當種子洗牌
export function orderOf(d = today()) {
  let s = [...d].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7); const rnd = () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const a = [...DAY]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  const last = a.find(n => NB[n]); return [...a.filter(n => n !== last).slice(0, N - 1), last];
}
const nameAt = (o, k, inf) => isNight(k, inf) ? NB[o[k]].n : o[k];
function grow(run) {   // 無限：一直補到後面還有 4 隻；不會連續兩隻一樣
  while (run.o.length < run.k + 5) { const k = run.o.length, L = DAY.filter(n => n !== run.o[k - 1] && n !== run.o[k - 2] && (!isNight(k, 1) || NB[n])); run.o.push(L[Math.floor(Math.random() * L.length)]); }
}
const acc = r => r.q ? Math.round(r.ok / r.q * 100) : 0, mins = ms => Math.max(1, Math.round(ms / 6e4));
const bestTxt = b => !b ? '還沒挑戰過' : `${b.k >= N ? '👑 全破' : `過 ${b.k} 關`}・答對 ${b.a}%・${mins(b.t)} 分鐘`;
const better = (a, b) => !b || a.k > b.k || a.k === b.k && (a.a > b.a || a.a === b.a && a.t < b.t);

// C：{ fight 打一場, pay 給經驗金幣, pic 首領圖, find 用編號找題目, esc, done 關掉以後重畫房間 }
export function make(C) {
  let busy = false; const inf = () => R.mode === 'inf', cur = () => inf() ? R.inf : R.run, put = v => { R[inf() ? 'inf' : 'run'] = v; };
  const line = (o, k) => `<div class="ru-l">${o.map((n, i) => [n, i]).slice(inf() ? Math.max(0, k - 1) : 0).slice(0, 5).map(([n, i]) => `<div class="${i < k ? 'ok' : i === k ? 'now' : ''}"><i style="background-image:url('${C.pic(n)}')${isNight(i, inf()) ? `;filter:hue-rotate(${HUE[n]}deg) brightness(.85)` : ''}"></i><b>${i < k ? '✅' : isNight(i, inf()) ? '🌙' : i + 1} ${nameAt(o, i, inf())}</b></div>`).join('')}</div>`;
  const hpBar = h => `<div class="ru-h"><span>❤️ 剩下的血量</span><i><u style="width:${Math.round(h * 100)}%"></u></i><b>${Math.round(h * 100)}%</b></div>`;
  const gf = i => inf() ? IGIFT[i].slice(1) : GIFT[i], gift = (i, got) => `<span class="ru-g ${got ? 'got' : ''}">${inf() ? `第 ${IGIFT[i][0]} 隻 ` : ''}${gf(i)[0] === '星星果' ? '<em>⭐</em>' : itemIcon(gf(i)[0], 34)}${gf(i)[0]} ×${gf(i)[1]}</span>`;
  const gotN = () => inf() ? R.iday === today() ? R.igot | 0 : 0 : R.day === today() ? R.got | 0 : 0;   // 今天領到第幾個

  function menu() {
    if (busy) return; const run = cur(), I = inf(), o = run?.o || (I ? [] : orderOf()), k = run?.k | 0;
    const b = open(I ? '♾️ 無限首領戰' : '👑 首領連戰', { page: run ? I ? `第 ${k + 1} 隻` : `第 ${k + 1}／${N} 關` : I ? '' : `今天的 ${N} 隻`, leave: '回時光屋', shutCb: C.done });
    const tabs = `<div class="ru-t"><button data-m="run" class="${I ? '' : 'on'}">👑 五連戰<small>打贏 5 隻就全破${R.run ? '・打到一半' : ''}</small></button><button data-m="inf" class="${I ? 'on' : ''}">♾️ 無限首領戰<small>越來越強，能打贏幾隻？${R.inf ? '・打到一半' : ''}</small></button></div>`;
    b.innerHTML = tabs + (I ? `${run ? line(o, k) + hpBar(run.hp) : ''}<div class="q ru-q">首領一隻接一隻，<b>越來越強</b>，打到輸為止！每第 5 隻是<b>夜晚的首領</b>。<br>血量會延續，不能用道具。每打贏一隻，選一個<b>祝福</b>。</div>
      <div class="ru-gs"><small>♾️ 超強的<b>無限裝備</b>：打贏第幾隻，就一定拿到</small>${IGEAR.map(([n, x]) => `<span class="ru-g ru-i">${itemIcon(x, 46)}<span>第 ${n} 隻${hasGear(x) ? ' ✅' : ''}<br><b>${x}</b></span></span>`).join('')}</div>
      <div class="ru-gs"><small>每天第一次打贏的獎勵</small>${IGIFT.map((_, i) => gift(i, i < gotN())).join('')}</div>
      <div class="msg">🏆 最佳紀錄：<b>${R.ib ? `打贏 ${R.ib.k} 隻・答對 ${R.ib.a}%` : '還沒挑戰過'}</b>${(R.ib?.k | 0) < INF_NEED ? `<br>打贏 ${INF_NEED} 隻，得到稱號「<b>${INF_TITLE}</b>」` : ''}</div>` : `${line(o, run ? k : -1)}${run ? hpBar(run.hp) : ''}<div class="q ru-q">一口氣打贏 <b>${N} 隻首領</b>！血量會<b>延續到下一關</b>，不能用道具。<br>每過一關，選一個<b>祝福</b>。沒打贏也不會扣東西，拿到的都留著。</div>
      <div class="ru-gs"><small>今天第一次過關的獎勵</small>${GIFT.map((_, i) => gift(i, i < gotN())).join('')}</div>
      <div class="msg">🏆 最佳紀錄：<b>${bestTxt(R.best)}</b>${R.win ? `　全破 ${R.win} 次` : `<br>第一次全破，得到稱號「<b>${RUSH_TITLE}</b>」`}</div>`) + `
      <div class="ft"><button class="go" data-go>${run ? `繼續第 ${k + 1} ${I ? '隻' : '關'} ▶` : I ? '開始挑戰 ▶' : '開始連戰 ▶'}</button>${run ? '<button class="go b" data-new>從頭開始</button>' : ''}</div>`;
    b.querySelector('[data-go]').onclick = () => { if (!cur()) fresh(); shut(); cur().wait ? bless() : stage(); };
    b.querySelectorAll('[data-m]').forEach(x => x.onclick = () => { if (x.dataset.m === (I ? 'inf' : 'run')) return; R.mode = x.dataset.m; save(); menu(); });
    const n = b.querySelector('[data-new]'); if (n) n.onclick = () => { if (!n.dataset.ask) { n.dataset.ask = 1; n.textContent = `真的要從第 1 ${I ? '隻' : '關'}開始嗎？`; return; } fresh(); shut(); menu(); };
  }
  function fresh() { const run = { o: inf() ? [] : orderOf(), k: 0, hp: 1, ease: 1, q: 0, ok: 0, t: 0, used: [], bad: [], e: 0, g: 0, it: [] }; if (inf()) grow(run); put(run); save(); }

  // 換地圖的首領要重開這一頁：用一張畫面蓋住，不會看到房間閃來閃去（戰鬥畫面會蓋在它上面）
  function cover(run) { let c = document.getElementById('ruCov'); if (!run) return c?.remove(); if (!c) { c = document.createElement('div'); c.id = 'ruCov'; document.body.appendChild(c); } c.innerHTML = `<b>👑 第 ${run.k + 1}${inf() ? ' 隻' : `／${N} 關`}</b><i style="background-image:url('${C.pic(run.o[run.k])}')${isNight(run.k, inf()) ? `;filter:hue-rotate(${HUE[run.o[run.k]]}deg) brightness(.85)` : ''}"></i><span>${nameAt(run.o, run.k, inf())}正在趕來……</span>`; }
  async function stage() {
    const run = cur(), I = inf(); if (!run || busy) return; busy = true; const k = run.k, last = isNight(k, I), n = run.o[k], nm0 = nameAt(run.o, k, I), no = I ? `第 ${k + 1} 隻` : `第 ${k + 1} 關`, [hp, hit] = I ? INF(k) : STAGE[k], [e, g] = I ? INF_PAY(k) : PAY[k], t0 = Date.now(); let r; cover(run);
    RUSH.df = { id: last ? 2 : 1, night: last ? 1 : 0, rush: 1, name: I ? '無限' : '連戰', icon: I ? '♾️' : '👑', color: '#ffd75a', hp: hp * run.ease, hit, backCut: 0.05, backMin: 0.8, ail: 0.5, n: last ? 28 : 20, noItems: true };
    try { r = await C.fight(n, 'exam', { rush: 1, hp: run.hp, used: run.used, src: `${I ? '無限首領戰' : '首領連戰'}・${nm0}`, title: `${I ? '♾️ 無限' : '👑 連戰'}${no}　${nm0}`, sub: I ? last ? '夜晚的首領來了！' : '越來越強，撐住！' : last ? '最後一關！夜晚的首領來了' : `還有 ${N - 1 - k} 關`, reward: `⭐ EXP +${e * expMul()}${xpTag()}　💰 +${g}　👑 首領再戰 ${no}` }); }
    finally { RUSH.df = null; busy = false; cover(); }
    if (!r || r.r === 'off' || r.r === 'run' && !r.T.length) return C.note('先休息一下', `進度有留著，下次可以從<b>${no}</b>繼續。`);
    run.q += r.T.length; run.ok += r.T.filter(x => x[1]).length; run.t += Date.now() - t0; run.hp = Math.min(1, Math.max(0.3, r.hp) + (r.r === 'win' ? restUp() : 0)); run.g += r.luck;
    for (const [q, ok] of r.T) { run.used.push(q.id); if (!ok && !run.bad.includes(q.id)) run.bad.push(q.id); }
    if (r.r === 'run') { C.pay(0, r.luck); save(); return C.note('先休息一下', `進度有留著，下次可以從<b>${no}</b>繼續。`); }
    if (r.r !== 'win') { C.pay(0, r.luck); return end(false); }
    run.ease = 1; run.k++; if (I) grow(run); const ee = e * expMul(); run.e += ee; run.up = (run.up | 0) + C.pay(ee, g + r.luck); run.g += g;
    const gi = I ? IGIFT.findIndex(x => x[0] === k + 1) : k; if (gi >= 0 && gi >= gotN()) { if (I) { R.iday = today(); R.igot = gi + 1; } else { R.day = today(); R.got = gi + 1; } const [nm, c] = gf(gi); run.it.push(gi); if (nm === '星星果') { const s = PET.state(); s.fruit += c; PET.put(s); } else addToBag([[nm, c]]); }
    if (!I && run.k >= N) return end(true);
    run.wait = 1; save(); good(); bless();
    const gear = I ? IGEAR.filter(([m, x]) => m <= k + 1 && !hasGear(x)).map(x => x[1]) : [];
    if (gear.length) { addToBag(gear.map(x => [x, 1])); import('../資料/首領套裝.js').then(m => m.card(gear)).catch(e => console.warn('無限裝備', e)); }
  }

  // 過關以後：三選一。沒選就關掉也沒關係，下次打開會再問
  function bless() {
    const run = cur(), I = inf(), k = run.k, full = run.hp > 0.99, gi = I ? IGIFT.findIndex(x => x[0] === k) : k - 1, it = run.it.includes(gi);
    const b = open(I ? `🎉 打贏 ${k} 隻了！` : `🎉 第 ${k} 關過關！`, { page: `下一${I ? '隻' : '關'}：${nameAt(run.o, k, I)}`, leave: '先休息', shutCb: () => C.done() });
    b.innerHTML = `${line(run.o, k)}${hpBar(run.hp)}${it ? `<div class="ru-gs"><small>得到</small>${gift(gi)}</div>` : ''}<div class="msg">選一個祝福，帶去下一${I ? '隻' : '關'}${I && k % 5 === 0 ? '<br>👀 眼睛累了嗎？按「先休息」，進度會幫你記住' : ''}</div>
      <div class="ru-b"><button data-b="hp" ${full ? 'disabled' : ''}><i>❤️</i><b>生命祝福</b><span>${full ? '血量已經是滿的' : `補 ${Math.round(HEAL * 100)}% 的血`}</span></button><button data-b="ease"><i>⚔️</i><b>勇氣祝福</b><span>下一隻首領血量少 ${Math.round((1 - EASE) * 100)}%</span></button><button data-b="ult"><i>✨</i><b>星光祝福</b><span>必殺技能量全滿</span></button></div>`;
    b.querySelectorAll('[data-b]').forEach(x => x.onclick = () => {
      if (!run.wait) return; const w = x.dataset.b; if (w === 'hp') run.hp = Math.min(1, run.hp + HEAL); else if (w === 'ease') run.ease = EASE; else try { localStorage.setItem('stardust3d-energy', '100'); } catch {}
      delete run.wait; save(); shut(); stage();
    });
  }

  function end(win) {
    const run = cur(), I = inf(), bk = I ? 'ib' : 'best', rec = { k: run.k, a: acc(run), t: run.t }, isNew = better(rec, R[bk]), first = I ? run.k >= INF_NEED && !((R.ib?.k | 0) >= INF_NEED) : win && !(R.win | 0), T = I ? INF_TITLE : RUSH_TITLE; if (isNew) R[bk] = rec; if (win) R.win = (R.win | 0) + 1; put(null); save(); good();
    const bad = run.bad.map(C.find).filter(Boolean).slice(0, 8), b = open(I && run.k ? `♾️ 打贏了 ${run.k} 隻首領！` : win ? '👑 五連勝！你是連戰霸主！' : run.k ? `💪 過了 ${run.k} 關！` : '💪 再試一次！', { page: isNew ? '🏆 新紀錄' : '', leave: '回時光屋', shutCb: C.done });
    b.innerHTML = `${line(run.o, run.k)}<div class="q">答對 <b>${run.ok} / ${run.q}</b> 題（${rec.a}%）・${mins(run.t)} 分鐘<br>一共得到 <b>⭐ EXP +${run.e}</b>　<b>💰 +${run.g}</b>${run.up ? `　🎉 升了 <b>${run.up}</b> 級！` : ''}${first ? `<br>🏅 得到稱號「<b>${T}</b>」！在冒險手冊可以換` : ''}</div>
      ${run.it.length ? `<div class="ru-gs"><small>今天的過關獎勵</small>${run.it.map(i => gift(i)).join('')}</div>` : ''}
      ${bad.length ? `<div class="cr-w">再看一次：${bad.map(q => `<div>・${/_{2,}/.test(q.q) ? C.esc(q.q).replace(/_{2,}/, `<b>${C.esc(q.answer)}</b>`) : `${C.esc(q.q)} → <b>${C.esc(q.answer)}</b>`}</div>`).join('')}</div>` : '<div class="msg">🎉 一題都沒有錯！</div>'}
      <div class="ft" style="margin-top:8px"><button class="go">再挑戰一次 ▶</button></div>`;
    b.querySelector('.go').onclick = () => { shut(); menu(); };
  }
  return { menu, stage, cover: () => cover(cur()), R, get going() { return R.run || R.inf; }, get ready() { return cur(); } };
}
