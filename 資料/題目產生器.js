// ════════ 題目產生器：數學題無限產生（每次數字都不同），錯誤選項是小朋友「真的會錯」的答案 ════════
// 用途：戰鬥的「⭐ 挑戰題」、題庫不夠時補題。難度 1~5（玩家是資優生：5 已到小三、小四程度）。
// id 以「題型」固定（gen-加法進位…），所以錯題加權、間隔複習會以題型累積，不會每題都是新紀錄。
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pickOne = L => L[Math.floor(Math.random() * L.length)];
function opts(ans, wrongs, unit = '') {   // 湊滿 6 個不重複選項（2026-12-24：原本 5 個，漏改；遊戲規則是 6 個）
  const a = String(ans) + unit, set = new Set([a]);
  for (const w of wrongs) { const s = String(w) + unit; if (typeof w === 'number' && w < 0) continue; if (set.size < 6) set.add(s); }
  let k = 1; while (set.size < 6 && typeof ans === 'number' && k < 60) { const v = ans + k * (k % 2 ? 1 : -1) * Math.ceil(k / 2); if (v >= 0) set.add(String(v) + unit); k++; }   // 補選項不補負數
  const fr = typeof ans === 'string' && ans.match(/^(\d+)\/(\d+)$/);   // 分數答案不夠 → 改分子補
  if (fr) for (let j = 1; set.size < 6 && j < 20; j++) { const n = +fr[1] + (j % 2 ? 1 : -1) * Math.ceil(j / 2); if (n > 0) set.add(`${n}/${fr[2]}`); }
  const dc = typeof ans === 'string' && /^\d+\.\d+$/.test(ans) && ans;   // 小數答案不夠 → 加減最小位補
  if (dc) { const p = dc.split('.')[1].length, st = 10 ** -p; for (let j = 1; set.size < 6 && j < 20; j++) { const v = +dc + (j % 2 ? 1 : -1) * Math.ceil(j / 2) * st; if (v > 0) set.add(v.toFixed(p)); } }
  return { answer: a, options: [...set] };
}
const T = {
  加法進位: d => { const big = d >= 3; let a = big ? R(128, 689) : R(27, 68); a += R(3, 9) - a % 10; let b = big ? R(115, 299) : R(15, 39); if (a % 10 + b % 10 < 10) b += 10 - (a % 10 + b % 10) + R(0, 2); const s = a + b;   // 一定要進位
    return { q: `${a} ＋ ${b} ＝ ？`, ...opts(s, [s - 10, s + 10, s - 1, s - 100 * (big ? 1 : 0) || s + 1, s + 1]), exp: `答案：${s}。個位相加滿十要進位到十位${big ? '，十位滿十再進位到百位' : ''}。` }; },
  減法借位: d => { const big = d >= 3; let a = big ? R(402, 905) : R(42, 95); if (a % 10 === 9) a -= R(1, 4); let b = big ? R(128, a - 100) : R(16, a - 10); if (a % 10 >= b % 10) b = b - (b % 10) + Math.min(9, a % 10 + R(1, 3)); const s = a - b;
    const nob = Number(String(a).split('').map((x, i, A) => Math.abs(+x - +String(b).padStart(A.length, '0')[i])).join(''));
    return { q: `${a} － ${b} ＝ ？`, ...opts(s, [nob, s + 10, s - 10, s + 1, s - 1]), exp: `答案：${s}。個位不夠減，要向十位借 1（借來是 10），十位就少 1。` }; },
  乘法: d => { const a = R(3, 9), b = d >= 4 ? R(12, 39) : R(3, 9), s = a * b;
    return { q: `${b} × ${a} ＝ ？`, ...opts(s, [a * (b + 1), a * (b - 1), (a + 1) * b, a + b, s + 10]), exp: `答案：${s}。${b} × ${a} 就是 ${a} 個 ${b} 加起來。` }; },
  缺數: d => { const a = R(18, d >= 4 ? 380 : 75), s = a + R(19, d >= 4 ? 420 : 80);
    return { q: `□ ＋ ${a} ＝ ${s}，□ 是多少？`, ...opts(s - a, [s + a, s - a + 10, s - a - 10, s - a + 1, s]), exp: `答案：${s - a}。□ ＝ ${s} － ${a}，用減法找回不見的數。` }; },
  有餘數除法: d => { const b = R(3, 9), q = R(3, 9), r = R(1, b - 1), a = b * q + r;
    const w = [`${q} 餘 ${r + 1}`, `${q + 1} 餘 ${r}`, `${q - 1} 餘 ${r + b}`, `${q} 餘 ${b - r}`, `${q + 1}`, `${q - 1} 餘 ${r}`, `${q}`, `${q + 1} 餘 ${r + 1}`];
    return { q: `${a} ÷ ${b} ＝ ？`, answer: `${q} 餘 ${r}`, options: [...new Set([`${q} 餘 ${r}`, ...w])].slice(0, 6), exp: `答案：${q} 餘 ${r}。${b} × ${q} ＝ ${b * q}，${a} － ${b * q} ＝ ${r}；餘數一定比除數 ${b} 小。` }; },
  找錢: d => { const n = R(2, 5), p = pickOne([12, 15, 18, 25, 35, 45]), pay = n * p < 100 ? 100 : 500, s = pay - n * p;
    return { q: `一枝筆 ${p} 元，買 ${n} 枝，付 ${pay} 元，可以找回多少元？`, ...opts(s, [pay - p, n * p, s + 10, s - 10, pay - p - n]), unit: '', exp: `答案：${s} 元。先算總價 ${p} × ${n} ＝ ${n * p} 元，再算 ${pay} － ${n * p} ＝ ${s}。` }; },
  時間: d => { const h = R(7, 10), m = pickOne([35, 40, 45, 50]), add = pickOne([25, 35, 40, 45, 55].filter(x => m + x > 60)), t = h * 60 + m + add, H = Math.floor(t / 60), M = t % 60;
    const f = (a, b) => `${a} 點 ${String(b).padStart(2, '0')} 分`;
    return { q: `現在是 ${f(h, m)}，再過 ${add} 分鐘是幾點幾分？`, answer: f(H, M), options: [...new Set([f(H, M), f(H, (M + 5) % 60), f(h, M), f(H + 1, M), f(H, (M + 10) % 60), f(H, (M + 50) % 60), f(H + 1, (M + 5) % 60)])].slice(0, 6), exp: `答案：${f(H, M)}。${m} ＋ ${add} ＝ ${m + add} 分，超過 60 分就進 1 小時。` }; },
  單位換算: d => { const m = R(2, 9), c = R(5, 95);
    return { q: `${m} 公尺 ${c} 公分 ＝ 幾公分？`, ...opts(m * 100 + c, [m * 10 + c, m + c, m * 1000 + c, m * 100 + c + 10, m * 100 - c]), exp: `答案：${m * 100 + c} 公分。1 公尺 ＝ 100 公分，${m} 公尺 ＝ ${m * 100} 公分，再加 ${c}。` }; },
  先乘除後加減: d => { const b = R(3, 6), c = R(3, 7), a = b * c + R(6, 35), s = a - b * c;
    return { q: `${a} － ${b} × ${c} ＝ ？`, ...opts(s, [(a - b) * c, a - b - c, s + 10, a + b * c, s - 1]), exp: `答案：${s}。先乘除、後加減：先算 ${b} × ${c} ＝ ${b * c}，再算 ${a} － ${b * c}。` }; },
  數列規律: d => { const st = R(1, 4), k = R(2, 3), A = [st]; for (let i = 0; i < 4; i++) A.push(A[i] * k + 1); const s = A[4];
    return { q: `找規律：${A.slice(0, 4).join('、')}、？`, ...opts(s, [A[3] * k, A[3] + (A[3] - A[2]), s + 1, A[3] * k + 2, A[3] + A[2]]), exp: `答案：${s}。規律是「前一個 × ${k} 再 ＋ 1」。` }; },
  // ── v249 各範圍都能自動出題（2026-12-23 yi：「各種範圍都可以開始出題目」）──
  位值: d => { const n = R(d >= 3 ? 1000 : 100, d >= 3 ? 9999 : 999), S = String(n), names = S.length === 4 ? ['千', '百', '十', '個'] : ['百', '十', '個'], i = R(0, S.length - 1), v = +S[i] * 10 ** (S.length - 1 - i);
    if (Math.random() < 0.5) return { q: `${n} 的「${names[i]}位」數字代表多少？`, ...opts(v, [+S[i], v * 10, v / 10 >= 1 ? v / 10 : v + 1, +S[(i + 1) % S.length] * 10 ** (S.length - 1 - i), n]), exp: `答案：${v}。${names[i]}位上的 ${S[i]} 代表 ${S[i]} 個${names[i] === '個' ? '一' : names[i]}，也就是 ${v}。` };
    const a = R(1, 9), b = R(0, 9), c = R(1, 9), t = a * 100 + b + c * 10;
    return { q: `${a} 個百、${c} 個十、${b} 個一，合起來是多少？`, ...opts(t, [a * 100 + b * 10 + c, a + b + c, a * 1000 + c * 100 + b, `${a}${b}${c}`, t + 100]), exp: `答案：${t}。百位 ${a}、十位 ${c}、個位 ${b}。` }; },
  分數加減: d => { const den = R(5, 12), a = R(1, den - 2), b = R(1, den - 1 - a), sub = d >= 4 && Math.random() < 0.5 && a !== b, [x, y] = sub ? [Math.max(a, b), Math.min(a, b)] : [a, b], n = sub ? x - y : x + y;
    const w = sub ? [`${n}/0`, `${n}/${den * 2}`, `${x + y}/${den}`, `${n + 1}/${den}`, `${n}/${den - 1}`, `${x}/${den}`] : [`${n}/${den * 2}`, `${x * y}/${den}`, `${n + 1}/${den}`, `${n}/${den + 1}`, `${Math.abs(x - y)}/${den}`];
    return { q: `${x}/${den} ${sub ? '－' : '＋'} ${y}/${den} ＝ ？`, ...opts(`${n}/${den}`, w.filter(z => !/\/0$/.test(z))), exp: `答案：${n}/${den}。分母一樣時，分母不變，分子${sub ? '相減' : '相加'}：${x} ${sub ? '－' : '＋'} ${y} ＝ ${n}。` }; },
  分數比大小: d => { const num = R(1, 3), dens = [...new Set([...Array(9)].map(() => R(num + 1, 12)))].slice(0, 6); while (dens.length < 6) { const k = R(num + 1, 15); if (!dens.includes(k)) dens.push(k); }
    const best = Math.min(...dens); return { q: `下面哪一個分數最大？`, answer: `${num}/${best}`, options: dens.map(k => `${num}/${k}`), exp: `答案：${num}/${best}。分子都是 ${num} 時，分母越小，每一份越大，所以 ${num}/${best} 最大。` }; },
  分數的幾分之幾: d => { const den = pickOne([3, 4, 5, 6, 8]), num = R(1, den - 1), k = R(2, 9), n = den * k, ans = num * k;
    return { q: `${n} 的 ${num}/${den} 是多少？`, ...opts(ans, [k, n - ans, num * den, ans + k, n * num, ans - k]), exp: `答案：${ans}。先把 ${n} 平分成 ${den} 份，一份是 ${k}；取 ${num} 份就是 ${k} × ${num} ＝ ${ans}。` }; },
  小數加減: d => { const two = d >= 4, sc = two ? 100 : 10, a = R(sc / 10 + 1, sc * 9), b = two ? R(1, 9) * 10 + R(1, 9) : R(1, 9), sub = Math.random() < 0.4 && a > b, n = sub ? a - b : a + b;
    const f = v => (v / sc).toFixed(two ? 2 : 1).replace(/0+$/, '').replace(/\.$/, ''), fb = v => (v / 100).toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
    const A = two ? f(a) : f(a), B = two ? (b / 100).toFixed(2) : f(b);
    const mis = two ? (sub ? a / 10 - b : a / 10 + b) : n * 10;
    const W = [fb(Math.abs(mis)), f(n + sc / 10), f(Math.max(1, n - sc / 10)), f(n + sc), f(Math.abs(n * 10)), f(n + 1), f(n + 2 * sc / 10), f(n + 2 * sc), f(n + 3)].filter(z => +z !== +f(n));
    return { q: `${A} ${sub ? '－' : '＋'} ${B} ＝ ？`, ...opts(f(n), W), exp: `答案：${f(n)}。小數點要對齊再${sub ? '相減' : '相加'}，位數不夠的補 0。` }; },
  小數比大小: d => { const base = R(1, 8), dg = R(1, 9), L = [`0.${base}`, `0.${base}${dg}`, `0.${dg}`, `0.${base}0${dg}`, `0.${(base + 1) % 10 || 1}`, `0.0${base}${dg}`, `0.${base}${dg}${base}`, `0.00${dg}`, `0.${(base + 2) % 10 || 2}`];
    const uniq = [...new Set(L)].slice(0, 6), best = uniq.reduce((m, x) => +x > +m ? x : m);
    return { q: `下面哪一個小數最大？`, answer: best, options: uniq, exp: `答案：${best}。比小數要從小數點後第一位開始比，不是看誰的位數比較多。` }; },
  百分率: d => { const p = pickOne([10, 20, 25, 50, 75]), base = pickOne([20, 40, 60, 80, 100, 120, 200]), ans = base * p / 100;
    return { q: `${base} 的 ${p}% 是多少？`, ...opts(ans, [base - ans, p, base * p / 10, ans + 10, base / p > 1 ? base / p : ans * 2, ans / 2 >= 1 ? ans / 2 : ans + 5]), exp: `答案：${ans}。${p}% 就是 ${p}/100，${base} × ${p}/100 ＝ ${ans}。` }; },
  比例: d => { const a = R(2, 5), b = R(a + 1, 9), k = R(2, 6), ans = b * k;
    return { q: `${a}：${b} ＝ ${a * k}：□，□ 是多少？`, ...opts(ans, [b + (a * k - a), a * k + b, b * (k + 1), ans - 1, a * b * k, ans + b]), exp: `答案：${ans}。前項 ${a} 變成 ${a * k} 是乘以 ${k}，後項也要乘以 ${k}：${b} × ${k} ＝ ${ans}。` }; },
  三角形內角: d => { const a = R(30, 80), b = R(30, 150 - a), c = 180 - a - b;
    return { q: `三角形的兩個角是 ${a} 度和 ${b} 度，第三個角是幾度？`, ...opts(c, [360 - a - b, a + b, 90 - Math.min(a, b) > 0 ? 90 - Math.min(a, b) : c + 20, c + 10, c - 10, 180 - a]), unit: ' 度', exp: `答案：${c} 度。三角形三個角加起來是 180 度：180 － ${a} － ${b} ＝ ${c}。` }; },
  立體圖形: d => { const S = pickOne([['正方體', { 面: 6, 邊: 12, 頂點: 8 }], ['長方體', { 面: 6, 邊: 12, 頂點: 8 }], ['三角柱', { 面: 5, 邊: 9, 頂點: 6 }], ['四角錐', { 面: 5, 邊: 8, 頂點: 5 }], ['正六邊形', { 邊: 6, 頂點: 6 }], ['正五邊形', { 邊: 5, 頂點: 5 }]]), ks = Object.keys(S[1]), k = pickOne(ks), ans = S[1][k];
    return { q: `${S[0]}有幾個${k}？`, ...opts(ans, [...ks.filter(x => x !== k).map(x => S[1][x]), ans + 2, ans - 2, ans * 2, ans + 1]), exp: `答案：${ans} 個。${S[0]}：${ks.map(x => `${x} ${S[1][x]} 個`).join('、')}。` }; },
  周長: d => { const L = R(4, d >= 4 ? 25 : 12), W = R(2, L - 1), sq = Math.random() < 0.3, ans = sq ? 4 * L : 2 * (L + W);
    return sq ? { q: `正方形邊長 ${L} 公分，周長是幾公分？`, ...opts(ans, [L * L, 2 * L, L + 4, ans + 4, ans - 4, 3 * L]), exp: `答案：${ans} 公分。正方形四邊一樣長：${L} × 4 ＝ ${ans}。` }
      : { q: `長方形長 ${L} 公分、寬 ${W} 公分，周長是幾公分？`, ...opts(ans, [L * W, L + W, 2 * L + W, L + 2 * W, ans + 2, ans - 2]), exp: `答案：${ans} 公分。周長 ＝（長 ＋ 寬）× 2 ＝（${L} ＋ ${W}）× 2 ＝ ${ans}。` }; },
  面積: d => { const L = R(4, d >= 4 ? 20 : 10), W = R(2, L - 1), tri = d >= 5 && Math.random() < 0.4, ans = tri ? L * W / 2 : L * W;
    if (tri && (L * W) % 2) return T.面積(4);
    return tri ? { q: `三角形底 ${L} 公分、高 ${W} 公分，面積是幾平方公分？`, ...opts(ans, [L * W, L + W, 2 * (L + W), ans + L, ans - W, ans * 3]), exp: `答案：${ans} 平方公分。三角形面積 ＝ 底 × 高 ÷ 2 ＝ ${L} × ${W} ÷ 2 ＝ ${ans}。` }
      : { q: `長方形長 ${L} 公分、寬 ${W} 公分，面積是幾平方公分？`, ...opts(ans, [2 * (L + W), L + W, ans + L, ans - W, ans + W, L * L]), exp: `答案：${ans} 平方公分。長方形面積 ＝ 長 × 寬 ＝ ${L} × ${W} ＝ ${ans}。` }; },
  體積: d => { const a = R(2, 6), b = R(2, 6), c = R(2, 6), cube = Math.random() < 0.4, ans = cube ? a ** 3 : a * b * c;
    return cube ? { q: `正方體邊長 ${a} 公分，體積是幾立方公分？`, ...opts(ans, [3 * a, a * a, 6 * a * a, 12 * a, ans + a]), exp: `答案：${ans} 立方公分。正方體體積 ＝ 邊長 × 邊長 × 邊長 ＝ ${a} × ${a} × ${a} ＝ ${ans}。` }
      : { q: `長方體長 ${a}、寬 ${b}、高 ${c} 公分，體積是幾立方公分？`, ...opts(ans, [a + b + c, a * b, 2 * (a * b + b * c + a * c), ans + c, ans - a, (a + b) * c]), exp: `答案：${ans} 立方公分。長方體體積 ＝ 長 × 寬 × 高 ＝ ${a} × ${b} × ${c} ＝ ${ans}。` }; },
};
// 題型與難度：難度越高可抽的題型越難
const LV = { 加法進位: [1, 3], 減法借位: [2, 4], 乘法: [2, 4], 缺數: [2, 4], 單位換算: [3, 5], 有餘數除法: [4, 5], 找錢: [3, 5], 時間: [4, 5], 先乘除後加減: [5, 5], 數列規律: [5, 5],
  位值: [1, 3], 分數加減: [3, 5], 分數比大小: [3, 5], 分數的幾分之幾: [4, 5], 小數加減: [3, 5], 小數比大小: [3, 5], 百分率: [5, 5], 比例: [5, 5], 三角形內角: [4, 5], 立體圖形: [2, 4], 周長: [2, 4], 面積: [3, 5], 體積: [5, 5] };
// 題型最低年級（台灣課綱大約）：低於這個年級預設不自動出
const GRADE_MIN = { 分數加減: 3, 分數的幾分之幾: 3, 小數加減: 3, 小數比大小: 3, 百分率: 5, 比例: 6, 三角形內角: 4, 面積: 4, 體積: 5 };
// 題型 → 數學範圍（出題設定「數學範圍」關掉的範圍，遊戲自動出題也不出）
const CAT = { 加法進位: 'add', 減法借位: 'sub', 乘法: 'mul', 缺數: 'add', 單位換算: 'unit', 有餘數除法: 'div', 找錢: 'money', 時間: 'time', 先乘除後加減: 'mix', 數列規律: 'logic',
  位值: 'place', 分數加減: 'frac', 分數比大小: 'frac', 分數的幾分之幾: 'frac', 小數加減: 'dec', 小數比大小: 'dec', 百分率: 'pct', 比例: 'pct', 三角形內角: 'shape', 立體圖形: 'shape', 周長: 'area', 面積: 'area', 體積: 'area' };
const okKind = () => {
  // 超出年級的題型（例：小二的小數、百分率）預設不出；家長把那個範圍設「加強」或「只練這個」才出（2026-12-23 yi：目前小二）
  const st = globalThis.QE?.settings?.() || {}, gr = st.grade || 2, mc = st.mathCat || {}, on = Object.keys(CAT).map(x => CAT[x]).filter((c, i, A) => A.indexOf(c) === i && mc[c] !== 'off');
  return k => st.unitPri?.['心算挑戰・' + k] !== 'off' && (!globalThis.QE?.mathOK || globalThis.QE.mathOK(CAT[k])) && (gr >= (GRADE_MIN[k] || 1) || mc[CAT[k]] === 'focus' || (on.length === 1 && on[0] === CAT[k]));
};
// v441：家長開著的範圍裡，有沒有自動出題做得出來的（沒有就改用題庫，不硬出加法）
export const can = () => Object.keys(LV).some(okKind());
export function make(diff = 3) {
  diff = Math.max(1, Math.min(5, Math.round(diff))); const ok = okKind();
  let kinds = Object.keys(LV).filter(k => diff >= LV[k][0] && diff <= LV[k][1] + 1 && ok(k));
  if (!kinds.length) kinds = Object.keys(LV).filter(ok);   // 這個難度沒有開著的範圍 → 不看難度，只挑開著的
  const k = pickOne(kinds.length ? kinds : ['加法進位']), g = T[k](diff);
  const unit = k === '找錢' ? ' 元' : k === '單位換算' ? ' 公分' : g.unit || '';
  const has = o => /元|公分|度/.test(o), options = unit ? g.options.map(o => has(o) ? o : o + unit) : g.options, answer = unit && !has(g.answer) ? g.answer + unit : g.answer;
  return { id: 'gen-' + k, gen: true, subj: 'math', cat: CAT[k], unit: '心算挑戰・' + k, tag: '數學・' + k, diff, q: g.q, answer, options, exp: g.exp };
}
export default { make, can, kinds: Object.keys(T) };
