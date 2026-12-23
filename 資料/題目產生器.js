// ════════ 題目產生器：數學題無限產生（每次數字都不同），錯誤選項是小朋友「真的會錯」的答案 ════════
// 用途：戰鬥的「⭐ 挑戰題」、題庫不夠時補題。難度 1~5（玩家是資優生：5 已到小三、小四程度）。
// id 以「題型」固定（gen-加法進位…），所以錯題加權、間隔複習會以題型累積，不會每題都是新紀錄。
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pickOne = L => L[Math.floor(Math.random() * L.length)];
function opts(ans, wrongs, unit = '') {   // 湊滿 5 個不重複選項
  const a = String(ans) + unit, set = new Set([a]);
  for (const w of wrongs) { const s = String(w) + unit; if (typeof w === 'number' && w < 0) continue; if (set.size < 5) set.add(s); }
  let k = 1; while (set.size < 5 && typeof ans === 'number') { set.add(String(ans + k * (k % 2 ? 1 : -1) * Math.ceil(k / 2)) + unit); k++; }
  return { answer: a, options: [...set] };
}
const T = {
  加法進位: d => { const big = d >= 3; let a = big ? R(128, 689) : R(27, 68); a += R(3, 9) - a % 10; let b = big ? R(115, 299) : R(15, 39); if (a % 10 + b % 10 < 10) b += 10 - (a % 10 + b % 10) + R(0, 2); const s = a + b;   // 一定要進位
    return { q: `${a} ＋ ${b} ＝ ？`, ...opts(s, [s - 10, s + 10, s - 1, s - 100 * (big ? 1 : 0) || s + 1, s + 1]), exp: `答案：${s}。個位相加滿十要進位到十位${big ? '，十位滿十再進位到百位' : ''}。` }; },
  減法借位: d => { const big = d >= 3; let a = big ? R(402, 905) : R(42, 95), b = big ? R(128, a - 100) : R(16, a - 10); if (a % 10 >= b % 10) b = b - (b % 10) + Math.min(9, a % 10 + R(1, 3)); const s = a - b;
    const nob = Number(String(a).split('').map((x, i, A) => Math.abs(+x - +String(b).padStart(A.length, '0')[i])).join(''));
    return { q: `${a} － ${b} ＝ ？`, ...opts(s, [nob, s + 10, s - 10, s + 1, s - 1]), exp: `答案：${s}。個位不夠減，要向十位借 1（借來是 10），十位就少 1。` }; },
  乘法: d => { const a = R(3, 9), b = d >= 4 ? R(12, 39) : R(3, 9), s = a * b;
    return { q: `${b} × ${a} ＝ ？`, ...opts(s, [a * (b + 1), a * (b - 1), (a + 1) * b, a + b, s + 10]), exp: `答案：${s}。${b} × ${a} 就是 ${a} 個 ${b} 加起來。` }; },
  缺數: d => { const a = R(18, d >= 4 ? 380 : 75), s = a + R(19, d >= 4 ? 420 : 80);
    return { q: `□ ＋ ${a} ＝ ${s}，□ 是多少？`, ...opts(s - a, [s + a, s - a + 10, s - a - 10, s - a + 1, s]), exp: `答案：${s - a}。□ ＝ ${s} － ${a}，用減法找回不見的數。` }; },
  有餘數除法: d => { const b = R(3, 9), q = R(3, 9), r = R(1, b - 1), a = b * q + r;
    const w = [`${q} 餘 ${r + 1}`, `${q + 1} 餘 ${r}`, `${q - 1} 餘 ${r + b}`, `${q} 餘 ${b - r}`, `${q + 1}`];
    return { q: `${a} ÷ ${b} ＝ ？`, answer: `${q} 餘 ${r}`, options: [...new Set([`${q} 餘 ${r}`, ...w])].slice(0, 5), exp: `答案：${q} 餘 ${r}。${b} × ${q} ＝ ${b * q}，${a} － ${b * q} ＝ ${r}；餘數一定比除數 ${b} 小。` }; },
  找錢: d => { const n = R(2, 5), p = pickOne([12, 15, 18, 25, 35, 45]), pay = n * p < 100 ? 100 : 500, s = pay - n * p;
    return { q: `一枝筆 ${p} 元，買 ${n} 枝，付 ${pay} 元，可以找回多少元？`, ...opts(s, [pay - p, n * p, s + 10, s - 10, pay - p - n]), unit: '', exp: `答案：${s} 元。先算總價 ${p} × ${n} ＝ ${n * p} 元，再算 ${pay} － ${n * p} ＝ ${s}。` }; },
  時間: d => { const h = R(7, 10), m = pickOne([35, 40, 45, 50]), add = pickOne([25, 35, 40, 45, 55].filter(x => m + x > 60)), t = h * 60 + m + add, H = Math.floor(t / 60), M = t % 60;
    const f = (a, b) => `${a} 點 ${String(b).padStart(2, '0')} 分`;
    return { q: `現在是 ${f(h, m)}，再過 ${add} 分鐘是幾點幾分？`, answer: f(H, M), options: [...new Set([f(H, M), `${h} 點 ${m + add} 分`, f(h, M), f(H + 1, M), f(H, (M + 10) % 60), f(H, (M + 50) % 60)])].slice(0, 5), exp: `答案：${f(H, M)}。${m} ＋ ${add} ＝ ${m + add} 分，超過 60 分就進 1 小時。` }; },
  單位換算: d => { const m = R(2, 9), c = R(5, 95);
    return { q: `${m} 公尺 ${c} 公分 ＝ 幾公分？`, ...opts(m * 100 + c, [m * 10 + c, m + c, m * 1000 + c, m * 100 + c + 10, m * 100 - c]), exp: `答案：${m * 100 + c} 公分。1 公尺 ＝ 100 公分，${m} 公尺 ＝ ${m * 100} 公分，再加 ${c}。` }; },
  先乘除後加減: d => { const b = R(3, 6), c = R(3, 7), a = b * c + R(6, 35), s = a - b * c;
    return { q: `${a} － ${b} × ${c} ＝ ？`, ...opts(s, [(a - b) * c, a - b - c, s + 10, a + b * c, s - 1]), exp: `答案：${s}。先乘除、後加減：先算 ${b} × ${c} ＝ ${b * c}，再算 ${a} － ${b * c}。` }; },
  數列規律: d => { const st = R(1, 4), k = R(2, 3), A = [st]; for (let i = 0; i < 4; i++) A.push(A[i] * k + 1); const s = A[4];
    return { q: `找規律：${A.slice(0, 4).join('、')}、？`, ...opts(s, [A[3] * k, A[3] + (A[3] - A[2]), s + 1, A[3] * k + 2, A[3] + A[2]]), exp: `答案：${s}。規律是「前一個 × ${k} 再 ＋ 1」。` }; },
};
// 題型與難度：難度越高可抽的題型越難
const LV = { 加法進位: [1, 3], 減法借位: [2, 4], 乘法: [2, 4], 缺數: [2, 4], 單位換算: [3, 5], 有餘數除法: [4, 5], 找錢: [3, 5], 時間: [4, 5], 先乘除後加減: [5, 5], 數列規律: [5, 5] };
// 題型 → 數學範圍（出題設定「數學範圍」關掉的範圍，遊戲自動出題也不出）
const CAT = { 加法進位: 'add', 減法借位: 'sub', 乘法: 'mul', 缺數: 'add', 單位換算: 'unit', 有餘數除法: 'div', 找錢: 'money', 時間: 'time', 先乘除後加減: 'mix', 數列規律: 'logic' };
export function make(diff = 3) {
  diff = Math.max(1, Math.min(5, Math.round(diff)));
  const ok = k => !globalThis.QE?.mathOK || globalThis.QE.mathOK(CAT[k]);
  let kinds = Object.keys(LV).filter(k => diff >= LV[k][0] && diff <= LV[k][1] + 1 && ok(k));
  if (!kinds.length) kinds = Object.keys(LV).filter(ok);   // 這個難度沒有開著的範圍 → 不看難度，只挑開著的
  const k = pickOne(kinds.length ? kinds : ['加法進位']), g = T[k](diff);
  const unit = k === '找錢' ? ' 元' : k === '單位換算' ? ' 公分' : '';
  const options = unit ? g.options.map(o => /元|公分/.test(o) ? o : o + unit) : g.options, answer = unit && !/元|公分/.test(g.answer) ? g.answer + unit : g.answer;
  return { id: 'gen-' + k, gen: true, subj: 'math', cat: CAT[k], unit: '心算挑戰・' + k, tag: '數學・' + k, diff, q: g.q, answer, options, exp: g.exp };
}
export default { make, kinds: Object.keys(T) };
