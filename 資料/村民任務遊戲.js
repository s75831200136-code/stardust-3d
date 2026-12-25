// ════════ 村民任務的 6 個小遊戲（v387）：水鐘、送信順序、石板圖案、量石材、潮汐表、補漁網 ════════
// 題目每次隨機產生，答案由程式算出來；選項 6 個，答錯給提示、可以再想（不扣血）
// 用法：const r = await play('clock', { pause, town, spots })  → 完成回傳 true（送信回傳排好的順序），中途離開回傳 false
import { open, shut, good, oops, pip, ri, mix } from './任務面板.js';

// ── 選項：正確答案＋5 個合理的錯誤答案（都不重複）──
const six = (a, wrong, txt = x => x) => { const s = new Set([a]); for (const w of wrong) if (s.size < 6 && w > 0) s.add(w); for (let k = 1; s.size < 6; k++) { s.add(a + k); if (s.size < 6 && a - k > 0) s.add(a - k); } const L = mix([...s]); return { opts: L.map(txt), a: L.indexOf(a) }; };
const hh = h => { const d = ((h % 24) + 24) % 24; return (d === 0 ? '半夜 ' : d < 5 ? '凌晨 ' : d < 12 ? '早上 ' : d === 12 ? '中午 ' : d < 18 ? '下午 ' : '晚上 ') + (d === 0 ? 12 : d > 12 ? d - 12 : d) + ' 點'; };
const hm = m => { m = ((m % 1440) + 1440) % 1440; const h = Math.floor(m / 60), r = m % 60; return hh(h) + (r ? ` ${r} 分` : ''); };
const svg = (w, h, s, W = w) => `<svg viewBox="0 0 ${w} ${h}" width="${W}" class="mg" style="max-width:100%;display:block;margin:0 auto 6px" font-family="Microsoft JhengHei,PingFang TC,sans-serif">${s}</svg>`;

const CSS = '<style>#qPan .mg{max-height:36vh}@media (max-height:520px){#qPan .mg{max-height:27vh}#qPan .pic6{grid-template-columns:repeat(6,1fr)!important}#qPan .pic6 svg{width:52px;height:52px}}</style>';   // 手機：圖小一點、圖案選項排一排

// ── ① 水鐘：每小時升高一樣多 ──
function tank(marks, lv, max) { const y = v => 200 - v / max * 170; let s = `<path d="M120 20V204H280V20" fill="#ffffff14" stroke="#e8c070" stroke-width="7" stroke-linejoin="round"/><rect x="124" y="${y(lv)}" width="152" height="${200 - y(lv)}" fill="#3aa8e8" opacity=".85"/><path d="M124 ${y(lv)}q19 -7 38 0t38 0t38 0t38 0" fill="none" stroke="#c8f0ff" stroke-width="4"/>`;
  for (let i = 0; i <= max; i++) s += `<path d="M280 ${y(i)}h${i % 5 ? 8 : 16}" stroke="#ffe27a" stroke-width="2"/>${i % 5 ? '' : `<text x="302" y="${y(i) + 6}" fill="#ffe27a" font-size="17">${i}</text>`}`;
  for (const [v, t] of marks) s += `<path d="M112 ${y(v)}h-14" stroke="#9affc0" stroke-width="3"/><text x="92" y="${y(v) + 6}" fill="#9affc0" font-size="17" text-anchor="end">${t}</text>`; return svg(400, 215, s, 420); }
function clock(r) {
  const up = ri(2, 4), h0 = ri(6, 8), b = ri(1, 4);
  if (r === 0) { const k = ri(3, 5), v = b + up * k, h = h0 + k; return { pic: tank([[b, hh(h0)], [v, '現在']], v, 25), q: `${hh(h0)}水在 <b>${b}</b> 格，每過 1 小時升高 <b>${up}</b> 格。現在水在 <b>${v}</b> 格，是幾點？`, plain: `水鐘：${hh(h0)}在 ${b} 格，每小時升 ${up} 格，現在 ${v} 格，幾點？`, ...six(h, [h - 1, h + 1, h0 + k + 2, h0 + k - 2, h + 3], hh), hint: `水升高了 ${v} － ${b} ＝ ${v - b} 格。每小時 ${up} 格，過了幾小時呢？` }; }
  if (r === 1) { const k = ri(4, 6), v = b + up * k; return { pic: tank([[b, hh(h0)]], b, 30), q: `${hh(h0)}水在 <b>${b}</b> 格，每過 1 小時升高 <b>${up}</b> 格。<b>${hh(h0 + k)}</b>的刻度要畫在第幾格？`, plain: `水鐘：${hh(h0)}在 ${b} 格，每小時升 ${up} 格，${hh(h0 + k)}在第幾格？`, ...six(v, [up * k, v - up, v + up, v + b, v + 1], x => x + ' 格'), hint: `從${hh(h0)}到${hh(h0 + k)}過了 ${k} 小時，一共升高 ${up} × ${k} 格。別忘了一開始就有 ${b} 格！` }; }
  const k = ri(2, 4), v1 = b + up * k; return { pic: tank([[b, hh(h0)], [v1, hh(h0 + k)]], v1, 25), q: `${hh(h0)}水在 <b>${b}</b> 格，${hh(h0 + k)}水在 <b>${v1}</b> 格。每過 1 小時升高幾格？`, plain: `水鐘：${hh(h0)}在 ${b} 格，${hh(h0 + k)}在 ${v1} 格，每小時升高幾格？`, ...six(up, [k, v1 - b, up + 1, up - 1, up + 2], x => x + ' 格'), hint: `一共升高 ${v1} － ${b} ＝ ${v1 - b} 格，用了 ${k} 小時。平均分給每一小時！` };
}

// ── ② 石板：3×3 圖案，少右下角那一格 ──
const COL = ['#ff8a7a', '#ffd84a', '#6ac8ff', '#8ae08a', '#d8a0ff'];
const sh = (k, x, y, s, c, rot = 0) => { const at = `transform="translate(${x} ${y}) rotate(${rot})" fill="${c}" stroke="#2a1a08" stroke-width="2.5" stroke-linejoin="round"`;
  return k === 0 ? `<circle ${at} r="${s}"/>` : k === 1 ? `<rect ${at} x="${-s}" y="${-s}" width="${2 * s}" height="${2 * s}"/>` : k === 2 ? `<path ${at} d="M0 ${-s * 1.1}L${s * 1.1} ${s * 0.85}H${-s * 1.1}Z"/>` : k === 3 ? `<path ${at} d="M0 ${-s * 1.25}L${s * 1.25} 0L0 ${s * 1.25}L${-s * 1.25} 0Z"/>` : `<path ${at} d="M${-s} ${-s * 0.4}H${s * 0.1}V${-s}L${s * 1.2} 0L${s * 0.1} ${s}V${s * 0.4}H${-s}Z"/>`; };
const cellS = c => c.t === 'one' ? sh(c.k, 32, 32, 18, COL[c.c], c.r || 0) : Array.from({ length: c.n }, (_, i) => sh(c.k, 14 + (i % 3) * 18, 14 + Math.floor(i / 3) * 18, 6.5, COL[c.c])).join('');
const key = c => JSON.stringify([c.t, c.k, c.c, c.r || 0, c.n || 0]);
const tile = c => `<svg viewBox="0 0 64 64" width="58" height="58" style="display:block;margin:auto">${cellS(c)}</svg>`;
function slabCells(r) {
  const S3 = mix([0, 1, 2, 3]).slice(0, 3), C3 = mix([0, 1, 2, 3, 4]).slice(0, 3);
  if (r === 0) return { g: (i, j) => ({ t: 'one', k: S3[i], c: C3[j] }), alt: () => [[0, 2], [1, 2], [2, 0], [2, 1], [1, 1], [0, 0]].map(([i, j]) => ({ t: 'one', k: S3[i], c: C3[j] })), hint: '橫的看：形狀一樣。直的看：顏色一樣。' };
  if (r === 1) { const o = ri(0, 3), c = C3[0], g = (i, j) => ({ t: 'one', k: 4, c: C3[i], r: (o + i + j) * 90 % 360 }); const a = g(2, 2); return { g, alt: () => [90, 180, 270].map(d => ({ ...a, r: (a.r + d) % 360 })).concat([{ ...a, c }, { ...a, c: C3[1] }]), hint: '箭頭每往右一格，就轉一次方向，每次轉得一樣多。顏色呢？同一排是一樣的。' }; }
  const n = [[ri(1, 3), ri(1, 3)], [ri(1, 4), ri(1, 3)], [ri(2, 4), ri(2, 4)]], g = (i, j) => ({ t: 'many', k: S3[0], c: C3[j], n: j < 2 ? n[i][j] : n[i][0] + n[i][1] }), a = g(2, 2);
  return { g, alt: () => mix([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== a.n)).sort((x, y) => Math.abs(x - a.n) - Math.abs(y - a.n)).slice(0, 5).map(x => ({ ...a, n: x })), hint: '數一數每一排：第 1 格和第 2 格，跟第 3 格有什麼關係？' };
}
function slab(r) {
  const P = slabCells(r), a = P.g(2, 2), seen = new Set([key(a)]), L = [a]; for (const c of mix(P.alt())) if (L.length < 6 && !seen.has(key(c))) { seen.add(key(c)); L.push(c); }
  let s = '<rect width="228" height="228" rx="14" fill="#8a7a66"/>'; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s += `<g transform="translate(${10 + j * 71} ${10 + i * 71})"><rect width="66" height="66" rx="6" fill="${i + j === 4 ? '#3a3226' : '#e8dcc4'}"/>${i + j === 4 ? '<text x="33" y="46" font-size="38" font-weight="bold" fill="#ffe27a" text-anchor="middle">?</text>' : `<g transform="translate(1 1)">${cellS(P.g(i, j))}</g>`}</g>`;
  const O = mix(L); return { pic: svg(228, 228, s, 260), q: '右下角少的那一格，是哪一個？', plain: `石板圖案規律（第 ${r + 1} 塊）`, opts: O.map(tile), a: O.indexOf(a), names: O.map((c, i) => `圖案 ${i + 1}`), hint: P.hint };
}

// ── ③ 量石材：斷掉的尺、排石頭、鋪格子 ──
function stone(r) {
  if (r === 0) { const a = ri(2, 6), n = ri(5, 12), b = a + n, x = v => 20 + (v - a + 1) * 24, W = (n + 2) * 24 + 40; let s = `<rect x="${x(a)}" y="18" width="${n * 24}" height="46" rx="5" fill="#b0a08a" stroke="#4a3a2a" stroke-width="3"/><path d="M${x(a - 1)} 70H${x(b + 1)}V112H${x(a - 1) + 5}L${x(a - 1) - 4} 98L${x(a - 1) + 6} 84Z" fill="#ffe0a0" stroke="#6a4a1a" stroke-width="2"/>`;
    for (let v = a; v <= b; v++) s += `<path d="M${x(v)} 70v14" stroke="#4a2a00" stroke-width="2"/><text x="${x(v)}" y="103" font-size="15" text-anchor="middle" fill="#4a2a00" font-weight="bold">${v}</text>`;
    return { pic: svg(W, 118, s, Math.min(640, W * 1.5)), q: '尺斷掉了一截。這塊石頭長幾公分？', plain: `石頭從尺上的 ${a} 排到 ${b}，長幾公分？`, ...six(n, [b, a, n + 1, n - 1, b + 1], v => v + ' 公分'), hint: `石頭從 ${a} 開始，到 ${b} 結束。中間差多少？` }; }
  if (r === 1) { const w = ri(3, 8), n = ri(4, 8), g = ri(1, w - 1), T = w * n + g; return { pic: svg(420, 90, `<rect x="10" y="20" width="400" height="50" fill="#5a4a3a" stroke="#ffe27a" stroke-width="3"/>${[0, 1].map(i => `<rect x="${12 + i * 52}" y="23" width="48" height="44" rx="4" fill="#c8b89a" stroke="#4a3a2a" stroke-width="2"/><text x="${36 + i * 52}" y="51" font-size="17" text-anchor="middle" fill="#3a2a10" font-weight="bold">${w}</text>`).join('')}<text x="260" y="52" font-size="21" text-anchor="middle" fill="#fff">……</text>`, 460), q: `城牆的洞長 <b>${T}</b> 公分，每塊石頭長 <b>${w}</b> 公分。一塊接一塊，最多可以放進幾塊完整的石頭？`, plain: `洞長 ${T} 公分，每塊石頭長 ${w} 公分，最多放幾塊完整的？`, ...six(n, [n + 1, g, n - 1, w, n + 2], v => v + ' 塊'), hint: `${w} 的乘法：${w} × ${n - 1} ＝ ${w * (n - 1)}，還放得下嗎？再多一塊試試看，不能超過 ${T}。` }; }
  const a = ri(5, 7), b = ri(4, 5), c = ri(1, 2), d = ri(1, 2), n = a * b - c * d, x0 = ri(1, a - c - 1), y0 = ri(1, b - d - 1); let s = ''; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const hole = i >= x0 && i < x0 + c && j >= y0 && j < y0 + d; s += `<rect x="${4 + i * 38}" y="${4 + j * 38}" width="36" height="36" rx="3" fill="${hole ? '#12213a' : '#c8b89a'}" stroke="${hole ? '#ffffff33' : '#5a4a3a'}" stroke-width="2"/>`; }
  return { pic: svg(a * 38 + 8, b * 38 + 8, s, a * 48), q: '牆的中間有一個窗戶（黑色的地方不用放石頭）。一共要幾塊方石頭？', plain: `每排 ${a} 塊、${b} 排的牆，中間有 ${c}×${d} 的窗戶，要幾塊石頭？`, ...six(n, [a * b, a * b + c * d, n - 1, n + 1, n - 2], v => v + ' 塊'), hint: `如果沒有窗戶，是 ${a} × ${b} ＝ ${a * b} 塊。再拿掉窗戶的 ${c * d} 塊！` };
}

// ── ④ 潮汐表：滿潮 → 6 小時 → 乾潮 → 6 小時 → 滿潮 ──
function wave(marks) { let d = 'M0 90'; for (let x = 0; x <= 480; x += 8) d += `L${x} ${(75 - Math.cos((x - 60) / 120 * Math.PI) * 38).toFixed(1)}`; return svg(480, 160, `<rect width="480" height="160" rx="12" fill="#0e2a4a"/><path d="${d}L480 160H0Z" fill="#2a8ad0"/>${marks.map((m, i) => { const x = 60 + i * 120, hi = i % 2 === 0, y = hi ? 37 : 113; return `<circle cx="${x}" cy="${y}" r="6" fill="#ffe27a"/><text x="${x}" y="${hi ? y - 13 : y + 25}" font-size="16" font-weight="bold" fill="#fff" text-anchor="middle">${hi ? '滿潮' : '乾潮'} ${m}</text>`; }).join('')}`, 600); }
function tide(r) {
  if (r === 0) { const h = ri(1, 5), L = [h, h + 6, h + 12, h + 18], k = ri(1, 3), a = L[k]; return { pic: wave(L.map((v, i) => i === k ? '？' : hh(v))), q: `滿潮和乾潮，中間隔 <b>6 小時</b>。「？」是幾點？`, plain: `滿潮和乾潮隔 6 小時，${L.map((v, i) => i === k ? '？' : hh(v)).join('、')}，？是幾點？`, ...six(a, [a - 6, a + 1, a - 1, a + 2, a - 2, a + 3], hh), hint: `前一個是${hh(L[k - 1])}，再過 6 小時就是答案。` }; }
  if (r === 1) { const m = ri(1, 4) * 60 + ri(1, 5) * 10 + 12 * 60, a = m + 50; return { pic: svg(420, 110, `<rect width="420" height="110" rx="12" fill="#0e2a4a"/><circle cx="60" cy="52" r="30" fill="#ffe9a8"/><circle cx="72" cy="46" r="26" fill="#0e2a4a"/><text x="120" y="44" font-size="20" fill="#fff">今天滿潮：${hm(m)}</text><text x="120" y="82" font-size="20" fill="#ffe27a">明天滿潮：？（晚 50 分鐘）</text>`, 480), q: `月亮每天晚一點出來，所以滿潮每天也晚 <b>50 分鐘</b>。今天是${hm(m)}，明天是幾點幾分？`, plain: `今天滿潮${hm(m)}，明天晚 50 分鐘，是幾點幾分？`, ...six(a, [m - 50, m + 60, m + 40, m + 5, a + 10, a - 60], hm), hint: `先加 1 小時，再往回 10 分鐘，就是晚 50 分鐘！` }; }
  const lo = ri(9, 15), a = lo * 60 + (ri(0, 1) ? 40 : -40), bad = [lo * 60 - 90, lo * 60 + 90, lo * 60 + 180, lo * 60 - 180, lo * 60 + 240], L = mix([a, ...bad]);   /* 只有一個在前後 1 小時裡面 */
  return { pic: wave([hh(lo - 6), hh(lo), hh(lo + 6), hh(lo + 12)]), q: `乾潮的<b>前後 1 小時</b>，才能走到沙灘上撿貝殼。今天乾潮是<b>${hh(lo)}</b>，哪個時間可以去？`, plain: `乾潮${hh(lo)}，前後 1 小時內可以撿貝殼，哪個時間可以去？`, opts: L.map(hm), a: L.indexOf(a), hint: `乾潮是${hh(lo)}，所以從${hh(lo - 1)}到${hh(lo + 1)}都可以。哪一個在這中間？` };
}

// ── ⑤ 補漁網：6×6 花樣，少一塊 2×2 ──
function netRule(r) {
  const c = mix([0, 1, 2, 3, 4]);
  if (r === 0) { const p = ri(0, 1), n = 3; return { f: (i, j) => c[(p ? i + j : i + 2 * j) % n], say: '花樣一直重複。', hint: '沿著斜斜的方向看，顏色都一樣。橫的看，是哪幾個顏色輪流出現？' }; }
  if (r === 1) { const R = Array.from({ length: 6 }, () => [0, 1, 2].map(() => c[ri(0, 2)])); return { f: (i, j) => R[i][j < 3 ? j : 5 - j], say: '左邊和右邊，像<b>照鏡子</b>一樣。', hint: '破洞在右邊，就去看左邊。最中間的對最中間，最旁邊的對最旁邊。' }; }
  const R = Array.from({ length: 3 }, () => Array.from({ length: 6 }, () => c[ri(0, 2)])); return { f: (i, j) => i < 3 ? R[i][j] : R[5 - i][j], say: '上面和下面，像<b>照鏡子</b>一樣。', hint: '破洞在下面，就去看上面。最下面一排，要跟最上面一排一樣。' };
}
const knot = (x, y, c, s) => `<path d="M${x} ${y - s}L${x + s} ${y}L${x} ${y + s}L${x - s} ${y}Z" fill="${COL[c]}" stroke="#fff8" stroke-width="1.5"/>`;
const patch = p => `<svg viewBox="0 0 72 72" width="62" height="62" style="display:block;margin:auto"><path d="M0 18H72M0 54H72M18 0V72M54 0V72" stroke="#ffffff66" stroke-width="2"/>${p.map((c, i) => knot(18 + (i % 2) * 36, 18 + (i >> 1) * 36, c, 14)).join('')}</svg>`;
function net(r) {
  for (;;) { const R = netRule(r), i0 = r === 2 ? ri(3, 4) : ri(0, 4), j0 = r === 1 ? ri(3, 4) : ri(0, 4), a = [R.f(i0, j0), R.f(i0, j0 + 1), R.f(i0 + 1, j0), R.f(i0 + 1, j0 + 1)], pal = [...new Set(Array.from({ length: 36 }, (_, k) => R.f(k / 6 | 0, k % 6)))];
    if (new Set(a).size < 2 || pal.length < 3) continue;
    const L = [a], seen = new Set([a.join()]), add = p => { if (L.length < 6 && !seen.has(p.join())) { seen.add(p.join()); L.push(p); } };
    add([a[1], a[0], a[3], a[2]]); add([a[2], a[3], a[0], a[1]]); for (let t = 0; t < 200 && L.length < 6; t++) { const p = [...a]; p[ri(0, 3)] = pal[ri(0, pal.length - 1)]; add(p); } if (L.length < 6) continue;
    let s = '<rect width="244" height="244" rx="12" fill="#123a5a"/>'; for (let k = 0; k < 6; k++) s += `<path d="M22 ${22 + k * 40}H222M${22 + k * 40} 22V222" stroke="#ffffff55" stroke-width="2"/>`;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) if (!(i >= i0 && i < i0 + 2 && j >= j0 && j < j0 + 2)) s += knot(22 + j * 40, 22 + i * 40, R.f(i, j), 15);
    s += `<rect x="${4 + j0 * 40}" y="${4 + i0 * 40}" width="76" height="76" rx="8" fill="#061422" stroke="#ffe27a" stroke-width="3" stroke-dasharray="7 5"/><text x="${42 + j0 * 40}" y="${56 + i0 * 40}" font-size="40" font-weight="bold" fill="#ffe27a" text-anchor="middle">?</text>`;
    const O = mix(L); return { pic: svg(244, 244, s, 270), q: `${R.say}破洞要補哪一塊？`, plain: `漁網花樣（第 ${r + 1} 個破洞）`, opts: O.map(patch), a: O.indexOf(a), names: O.map((_, i) => `花樣 ${i + 1}`), hint: R.hint, dbg: { r, i0, j0, a } }; }
}

// ── ⑥ 送信順序：看線索，把 5 個人排好 ──
const CORNER = ['左上角', '右上角', '左下角', '右下角', '正中間'];
export const MAIL = ['秘笈書庫・墨老', '藥水店・薄荷', '武器商・鐵叔', '旅店老闆・星眠', '鎮長・星語婆婆'];   // 跟 CORNER 的位置一一對應（地圖上面是北邊）
const sn = n => n.split('・')[1];
const PERM = (() => { const o = []; (function f(a, r) { if (!r.length) o.push(a); r.forEach((x, i) => f([...a, x], r.filter((_, k) => k !== i))); })([], [0, 1, 2, 3, 4]); return o; })();
export function makeMail() {
  const p = PERM[ri(0, 119)], at = x => p.indexOf(x), T = [];
  for (let i = 0; i < 5; i++) { T.push({ m: 1, t: `住在地圖<b>${CORNER[i]}</b>的人，第 <b>${at(i) + 1}</b> 個收到信。`, f: q => q.indexOf(i) === at(i) }); if (at(i) > 0 && at(i) < 4) T.push({ t: `<b>${sn(MAIL[i])}</b>不是第一個，也不是最後一個。`, f: q => q.indexOf(i) > 0 && q.indexOf(i) < 4 });
    for (let j = 0; j < 5; j++) if (at(i) < at(j)) T.push({ t: `<b>${sn(MAIL[i])}</b>比<b>${sn(MAIL[j])}</b>早收到信。`, f: q => q.indexOf(i) < q.indexOf(j) }); if (at(i) < 4) { const j = p[at(i) + 1]; T.push({ t: `送完<b>${sn(MAIL[i])}</b>，馬上送給<b>${sn(MAIL[j])}</b>。`, f: q => q.indexOf(j) === q.indexOf(i) + 1 }); } }
  for (;;) { const m = mix(T.filter(x => x.m)).slice(0, 2), rest = mix(T.filter(x => !x.m)), C = [...m]; let left = PERM.filter(q => C.every(c => c.f(q)));
    for (const c of rest) { if (left.length === 1 || C.length >= 5) break; const n = left.filter(c.f); if (n.length < left.length) { C.push(c); left = n; } } if (left.length === 1 && C.length >= 3) return { p, C: mix(C) }; }
}
function mailMap(spots) { const E = Object.fromEntries(MAIL.map((n, i) => [n, spots?.[i] || [[-40, -34], [55, -46], [-46, 44], [56, 48], [-7, 12]][i]])), X = v => 200 + v * 2.7, Y = v => 112 + v * 1.55;
  return svg(400, 224, `<rect width="400" height="224" rx="12" fill="#5a8a4a"/><path d="M200 8V216M20 112H380" stroke="#e0cc9a" stroke-width="16"/><circle cx="200" cy="112" r="24" fill="#e0cc9a"/><circle cx="200" cy="112" r="11" fill="#4ab0e8"/><text x="200" y="20" font-size="14" font-weight="bold" text-anchor="middle" fill="#4a2a00">北</text>${MAIL.map(n => { const [x, z] = E[n], a = X(x), b = Y(z); return `<path d="M${a - 16} ${b}V${b - 12}L${a} ${b - 25}L${a + 16} ${b - 12}V${b}Z" fill="#c85a3a" stroke="#fff" stroke-width="2"/><text x="${a}" y="${b + 17}" font-size="16" font-weight="bold" text-anchor="middle" fill="#fff" stroke="#1a2a10" stroke-width="4" paint-order="stroke">${sn(n)}</text>`; }).join('')}`, 460); }
function mail(ctx, res) {
  const M = makeMail(); let pick = [], tries = 0, t0 = performance.now(), over = false; const b = open('✉️ 五封信', { pause: ctx.pause, leave: '先離開', shutCb: () => res(over ? M.p.map(i => MAIL[i]) : false), key: k => { const i = '12345'.indexOf(k); if (k && i >= 0) b.querySelectorAll('[data-n]')[i]?.click(); } });
  const draw = (msg = '') => { b.innerHTML = `${CSS}${mailMap(ctx.spots?.())}<div class="q" style="text-align:left;font-size:19px">${M.C.map((c, i) => `${i + 1}. ${c.t}`).join('<br>')}</div>
      <div class="ops" style="grid-template-columns:repeat(5,1fr)">${MAIL.map((n, i) => { const k = pick.indexOf(i); return `<button data-n="${i}" class="${k >= 0 ? 'ok' : ''}" style="font-size:19px">${k >= 0 ? `<b>第 ${k + 1}</b> ` : ''}${sn(n)}</button>`; }).join('')}</div><div class="msg">${msg || (pick.length ? '再點一次可以拿掉。' : '照收信的順序，一個一個點名字。')}</div><div class="ft"><button class="go" ${pick.length < 5 && !over ? 'disabled' : ''}>${over ? '出發送信 ▶' : '排好了 ✔'}</button></div>`;
    b.querySelectorAll('[data-n]').forEach(e => e.onclick = () => { if (over) return; const i = +e.dataset.n, k = pick.indexOf(i); if (k >= 0) pick.splice(k); else pick.push(i); pip(); draw(); });
    b.querySelector('.go').onclick = () => { if (over) return shut(); const bad = M.C.findIndex(c => !c.f(pick)); tries++; log('線索推理', 'other', M.C.map(c => c.t).join(' '), M.p.map(i => sn(MAIL[i])).join('→'), pick.map(i => sn(MAIL[i])).join('→'), bad < 0, performance.now() - t0, tries, ctx);
      if (bad >= 0) { oops(); draw(`🤔 看看第 <b>${bad + 1}</b> 條線索，好像不太對喔。`); return; } over = true; good(); draw('⭐ 順序全部正確！'); }; };
  draw();
}

const log = (u, s, q, a, p, ok, ms, n, ctx) => globalThis.LREC?.({ src: `${ctx.town || '村莊'}・村民任務`, s, u, q, a, p, ok, ms, n });
export const GEN = { clock, slab, stone, tide, net };
const TITLE = { clock: '⏳ 修好水鐘', slab: '🧩 破掉的石板', stone: '📏 量石材', tide: '🌊 潮汐時間表', net: '🕸️ 補漁網' }, UNIT = { clock: '水鐘與時間', slab: '圖形規律', stone: '長度與數量', tide: '時間計算', net: '圖形規律' };
export function play(kind, ctx = {}) {
  import('./學習紀錄.js').then(m => { globalThis.LREC ||= m.LREC; }).catch(() => {});
  if (kind === 'mail') return new Promise(res => mail(ctx, res));
  return new Promise(res => { let r = 0, step = false, won = false;
    const round = () => { const Q = GEN[kind](r), t0 = performance.now(), tried = new Set(); let over = false; step = false;
      const next = () => { if (r >= 2) { won = true; shut(); return; } r++; step = true; shut(); round(); };
      const b = open(TITLE[kind], { pause: ctx.pause, page: `${r + 1} / 3`, leave: '先離開', shutCb: () => { if (!step) res(won || (over && r >= 2)); }, key: k => { const i = '123456'.indexOf(k); if (k && i >= 0) pick(i); else if (k === 'Enter' && over) next(); } });
      b.innerHTML = `${CSS}${Q.pic}<div class="q">${Q.q}</div><div class="ops${Q.names ? ' pic6' : ''}">${Q.opts.map((o, i) => `<button data-i="${i}">${o}</button>`).join('')}</div><div class="msg"></div>`;
      const pick = i => { const e = b.querySelector(`[data-i="${i}"]`); if (!e || over || tried.has(i)) return; tried.add(i); const ok = i === Q.a, N = Q.names || Q.opts; log(UNIT[kind], 'math', Q.plain, N[Q.a], N[i], ok, performance.now() - t0, tried.size, ctx);
        if (!ok) { oops(); e.classList.add('no'); b.querySelector('.msg').innerHTML = '🤔 ' + Q.hint; return; }
        over = true; good(); e.classList.add('ok'); b.querySelector('.msg').innerHTML = `<b>⭐ 答對了！</b><br><button class="go">${r < 2 ? '下一個 ▶' : '完成 ▶'}</button>`; const g = b.querySelector('.go'); g.onclick = next; g.scrollIntoView({ block: 'nearest' }); };
      b.querySelectorAll('[data-i]').forEach(e => e.onclick = () => pick(+e.dataset.i)); };
    round(); });
}
