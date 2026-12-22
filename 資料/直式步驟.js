// 答錯時的「一步一步算」：題目是單純的 A ＋ B、A － B、A × B（整數）時，自動產生逐位計算步驟
// workOut('計算 458 - 365 = ?') → HTML（直式＋每一位怎麼算）；不是這種題目就回傳 ''
const PLACE = ['個位', '十位', '百位', '千位', '萬位', '十萬位'];
const N = s => s.replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));

export function workOut(text) {
  const t = N(String(text || '')).replace(/[,，]/g, '');
  const m = t.match(/(?:^|[^\d.])(\d{2,6})\s*([+＋\-－−×xX*])\s*(\d{1,6})\s*[=＝]\s*[?？□]/);
  if (!m || /[÷/()（）]/.test(t) || (t.match(/[+＋\-－−×*]/g) || []).length > 1) return '';   // 混合運算不處理
  const a = +m[1], b = +m[3], op = '+＋'.includes(m[2]) ? '+' : '-－−'.includes(m[2]) ? '-' : '×';
  if (op === '-' && b > a) return '';
  if (op === '×' && b >= 100) return '';
  let steps = [], res;
  if (op === '+') res = add(a, b, steps);
  else if (op === '-') res = sub(a, b, steps);
  else res = mul(a, b, steps);
  if (!steps.length) return '';
  const w = Math.max(String(a).length, String(b).length + 1, String(res).length);
  const pad = s => String(s).padStart(w, ' ');
  const sym = op === '+' ? '＋' : op === '-' ? '－' : '×';
  const vert = `<div class="ws-vert">${pad(a)}<br><u>${sym}${pad(b).slice(1)}</u><br>${pad(res)}</div>`;
  return `<div class="ws-box"><div class="ws-t">✏️ 一步一步算</div><div class="ws-in">${vert}<ol>${steps.map(s => `<li>${s}</li>`).join('')}</ol></div></div>`;
}

function digits(n) { return String(n).split('').reverse().map(Number); }

function add(a, b, st) {
  const A = digits(a), B = digits(b), L = Math.max(A.length, B.length); let c = 0, out = [];
  for (let i = 0; i < L; i++) {
    const x = A[i] || 0, y = B[i] || 0, s = x + y + c, carry = c;
    let line = `${PLACE[i]}：${x} ＋ ${y}${carry ? ' ＋ 進位的 1' : ''} ＝ ${s}`;
    if (s >= 10) line += `，滿十 → 寫 <b>${s - 10}</b>，進 1 到${PLACE[i + 1]}`; else line += ` → 寫 <b>${s}</b>`;
    st.push(line); out.push(s % 10); c = s >= 10 ? 1 : 0;
  }
  if (c) { st.push(`最後還有進位的 1 → 寫在${PLACE[L]}`); out.push(1); }
  return a + b;
}

function sub(a, b, st) {
  const A = digits(a), B = digits(b); let borrow = 0;
  for (let i = 0; i < A.length; i++) {
    let x = A[i] - borrow; const y = B[i] || 0, had = borrow;
    if (i >= B.length && !had) { if (!(i === A.length - 1 && x === 0)) st.push(`${PLACE[i]}：沒有要減的，直接寫 <b>${x}</b>`); continue; }
    if (had && A[i] === 0) { st.push(`${PLACE[i]}是 0，被借走 1 不夠，再向${PLACE[i + 1]}借 1 → 變成 9；9 － ${y} ＝ <b>${9 - y}</b>`); borrow = 1; continue; }
    const pre = had ? `${PLACE[i]}被借走 1，剩 ${x}` : `${PLACE[i]}：${x}`;
    if (x < y) { st.push(`${had ? pre + '；' : pre + ' '}不夠減 ${y}，向${PLACE[i + 1]}借 1 → ${x + 10} － ${y} ＝ <b>${x + 10 - y}</b>`); borrow = 1; }
    else if (i === A.length - 1 && x - y === 0) { st.push(`${had ? pre : PLACE[i] + '：' + x} － ${y} ＝ 0，最前面的 0 不用寫`); borrow = 0; }
    else { st.push(`${had ? pre + '，' : PLACE[i] + '：'}${x} － ${y} ＝ <b>${x - y}</b>`); borrow = 0; }
  }
  return a - b;
}

function mul(a, b, st) {
  if (b < 10) {
    const A = digits(a); let c = 0;
    for (let i = 0; i < A.length; i++) { const p = A[i] * b + c, had = c;
      st.push(`${PLACE[i]}：${A[i]} × ${b}${had ? ` ＋ 進位的 ${had}` : ''} ＝ ${p}${p >= 10 ? ` → 寫 <b>${p % 10}</b>，進 ${Math.floor(p / 10)}` : ` → 寫 <b>${p}</b>`}`);
      c = Math.floor(p / 10); }
    if (c) st.push(`最後進位的 ${c} 寫在最前面`);
    return a * b;
  }
  const b1 = b % 10, b10 = b - b1;
  st.push(`把 ${b} 拆成 ${b10} ＋ ${b1}`);
  if (b1) st.push(`${a} × ${b1} ＝ <b>${a * b1}</b>`);
  st.push(b10 === 10 ? `${a} × 10 ＝ 後面補一個 0 ＝ <b>${a * 10}</b>` : `${a} × ${b10} ＝ ${a} × ${b10 / 10} ＝ ${a * b10 / 10}，再補一個 0 ＝ <b>${a * b10}</b>`);
  if (b1) st.push(`加起來：${a * b1} ＋ ${a * b10} ＝ <b>${a * b}</b>`);
  return a * b;
}

export const WS_CSS = `.ws-box{margin:8px 0 2px;padding:8px 12px;border-radius:10px;background:#ffffff10;border:1px dashed #ffd84a66;text-align:left}
.ws-t{font-weight:bold;color:#ffd84a;margin-bottom:4px}
.ws-in{display:flex;gap:16px;align-items:flex-start}
.ws-vert{font:bold 20px/1.35 Consolas,"Courier New",monospace;text-align:right;white-space:pre;color:#fff;padding:2px 10px;border-right:2px solid #ffffff22}
.ws-vert u{text-decoration:none;border-bottom:2px solid #fff;display:inline-block}
.ws-in ol{margin:0;padding-left:20px;font-size:15px;line-height:1.6}
.ws-in b{color:#8affc1}
@media (max-height:520px){.ws-vert{font-size:15px}.ws-in ol{font-size:13px;line-height:1.4}.ws-box{padding:4px 8px;margin:4px 0 0}}`;
