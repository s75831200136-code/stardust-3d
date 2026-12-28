// ════════ 英雄、傳說難度的題目（v413）：數學每次自動換數字；英文、國語在 題庫/挑戰題.js ════════
// 英雄：多步驟、小二會的加減和九九乘法；傳說：小三、小四的應用題。出題引擎.js 用 hardPool(科目, 難度, 引擎) 拿候選題
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), shuf = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
// 6 個不同的選項：v 是答案，near 是常見的錯誤答案；不夠再補附近的數字。u 是單位
const opts = (v, near, u = '', dec = 0, step = 1) => { const f = n => (dec ? n.toFixed(dec) : String(n)) + u, L = new Set([f(v)]); for (const n of shuf(near)) if (n >= 0 && L.size < 6) L.add(f(n)); for (let d = step; L.size < 6; d = +(d + step).toFixed(2)) { if (v - d >= 0) L.add(f(+(v - d).toFixed(2))); if (L.size < 6) L.add(f(+(v + d).toFixed(2))); } return [...L]; };
const Q = (dl, k, cat, q, v, near, exp, u = '', dec, step) => { const o = opts(v, near, u, dec, step); return { id: `gen-hard-${dl}${k}`, gen: 'hard', grade: dl > 2 ? 4 : 2, level: dl, diff: dl > 2 ? 5 : 4, subj: 'math', cat, unit: dl > 2 ? '應用題（傳說）' : '多步驟應用題（英雄）', unitId: 'HARD', tag: '數學・多步驟', dl, q, text: q, answer: o[0], options: o, exp: `答案：${o[0]}。${exp}` }; };
const pick = a => a[Math.floor(Math.random() * a.length)];

const HERO = {
  buy() { const a = rnd(2, 5), b = rnd(3, 9), c = rnd(2, 5), d = rnd(3, 9), v = a * b + c * d; return Q(2, 'buy', 'mix', `鉛筆一枝 ${b} 元，橡皮擦一個 ${d} 元。小安買了 ${a} 枝鉛筆和 ${c} 個橡皮擦，一共要付多少元？`, v, [a * b, c * d, a + b + c + d, v + 10, v - 1], `鉛筆 ${a} × ${b} ＝ ${a * b}，橡皮擦 ${c} × ${d} ＝ ${c * d}，合起來 ${v}。`, ' 元'); },
  times() { const a = rnd(3, 9), k = rnd(2, 5), v = a + a * k; return Q(2, 'times', 'mix', `哥哥有 ${a} 顆彈珠，姐姐的彈珠是哥哥的 ${k} 倍。兩個人一共有幾顆彈珠？`, v, [a * k, a + k, v + a, v - 1, v + 1], `姐姐 ${a} × ${k} ＝ ${a * k}，再加哥哥的 ${a}，一共 ${v}。`, ' 顆'); },
  share() { const c = rnd(2, 6), v = rnd(3, 9), t = c * v, a = rnd(2, t - 2), b = t - a; return Q(2, 'share', 'mix', `媽媽有 ${a} 顆草莓，奶奶又給她 ${b} 顆。她把草莓全部平分給 ${c} 個小朋友，每人分到幾顆？`, v, [t, a, b, v + 1, v + c, v - 1], `${a} ＋ ${b} ＝ ${t}，${t} ÷ ${c} ＝ ${v}。`, ' 顆'); },
  change() { const a = rnd(2, 6), b = rnd(5, 9), c = rnd(5, 30), t = a * b + c, v = 100 - t; return Q(2, 'change', 'money', `小美帶 100 元去買東西。貼紙一張 ${b} 元，她買了 ${a} 張，又買了一瓶 ${c} 元的果汁。還剩多少元？`, v, [t, 100 - a * b, 100 - c, v + 10, v - 10, 100 - b - c], `貼紙 ${a} × ${b} ＝ ${a * b}，加果汁 ${c} 是 ${t}，100 － ${t} ＝ ${v}。`, ' 元'); },
  back() { const a = rnd(6, 25), b = rnd(5, 25), c = rnd(4, 30), v = a + b + c; return Q(2, 'back', 'mix', `小強有一些卡片。他送給弟弟 ${a} 張，又送給同學 ${b} 張，自己還剩 ${c} 張。小強原來有幾張卡片？`, v, [a + b, a + c, b + c, v - 10, v + 10, Math.abs(a + b - c)], `把送出去的加回來：${c} ＋ ${a} ＋ ${b} ＝ ${v}。`, ' 張'); },
  cycle() { const [p, w, ch] = pick([['紅、黃、藍', 3, ['紅色', '黃色', '藍色']], ['紅、紅、綠', 3, ['紅色', '紅色', '綠色']], ['紅、黃、綠、藍', 4, ['紅色', '黃色', '綠色', '藍色']]]), n = rnd(2 * w + 1, 5 * w), v = ch[(n - 1) % w], all = ['紅色', '黃色', '藍色', '綠色', '白色', '黑色']; const o = [v, ...all.filter(x => x !== v)];
    return { ...Q(2, 'cycle', 'logic', `燈籠照「${p}」的順序一直重複掛。第 ${n} 個燈籠是什麼顏色？`, 1, [], ''), answer: v, options: o, exp: `答案：${v}。每 ${w} 個重複一次，${n} 個是 ${Math.floor((n - 1) / w)} 組再多 ${(n - 1) % w + 1} 個，所以是${v}。` }; },
  chain() { const a = rnd(20, 50), b = rnd(3, 15), c = rnd(3, 15), v = a + b - c; return Q(2, 'chain', 'mix', `小明有 ${a} 元，小華比小明多 ${b} 元，小玉比小華少 ${c} 元。小玉有多少元？`, v, [a + b, a - c, a + b + c, a, v + 10], `小華 ${a} ＋ ${b} ＝ ${a + b}，小玉 ${a + b} － ${c} ＝ ${v}。`, ' 元'); },
  line() { const a = rnd(4, 14), b = rnd(4, 14), v = a + b + 1; return Q(2, 'line', 'logic', `大家排成一排買冰淇淋。小文前面有 ${a} 個人，後面有 ${b} 個人。這一排一共有幾個人？`, v, [a + b, a + b - 1, v + 1, a + 1, b + 1], `前面 ${a} 個、後面 ${b} 個，再加小文自己：${a} ＋ ${b} ＋ 1 ＝ ${v}。`, ' 個人'); },
  compare() { const a = rnd(3, 6), b = rnd(4, 9); let c = rnd(3, 6), d = rnd(4, 9); while (a * b === c * d || (a === c && b === d)) { c = rnd(3, 6); d = rnd(4, 9); } const x = a * b, y = c * d, v = Math.abs(x - y); return Q(2, 'compare', 'mix', `紅隊有 ${a} 組，每組 ${b} 人；藍隊有 ${c} 組，每組 ${d} 人。兩隊的人數相差多少人？`, v, [x, y, x + y, v + 1, v + 10, Math.abs(a - c) + Math.abs(b - d)], `紅隊 ${a} × ${b} ＝ ${x}，藍隊 ${c} × ${d} ＝ ${y}，相差 ${v}。`, ' 人'); }
};
const LEGEND = {
  divsub() { const c = rnd(3, 6), v = rnd(6, 25), b = rnd(3, 12), t = c * (v + b); return Q(3, 'divsub', 'mix', `${t} 顆火種平均分給 ${c} 隻小獅子，每隻用掉 ${b} 顆以後，每隻還剩幾顆？`, v, [v + b, t - b, Math.abs(t - c * b), v + 10, v + 1], `${t} ÷ ${c} ＝ ${v + b}，${v + b} － ${b} ＝ ${v}。`, ' 顆'); },
  days() { const a = rnd(25, 60), b = rnd(8, 35), s = a * 2, t = s - b, v = a + s + t; return Q(3, 'days', 'mix', `小安看一本書。第一天看 ${a} 頁，第二天看的是第一天的 2 倍，第三天比第二天少 ${b} 頁，三天剛好看完。全書有幾頁？`, v, [a + s, s + t, v + b, v - 10, v + 10], `第二天 ${s} 頁，第三天 ${s} － ${b} ＝ ${t} 頁，一共 ${a} ＋ ${s} ＋ ${t} ＝ ${v}。`, ' 頁'); },
  trees() { const g = rnd(4, 9), k = rnd(6, 15), L = g * k, v = k + 1; return Q(3, 'trees', 'logic', `一條路長 ${L} 公尺，從頭到尾每隔 ${g} 公尺放一盞燈，兩端都要放。一共要放幾盞燈？`, v, [k, k - 1, v + 1, v * 2, g + k], `${L} ÷ ${g} ＝ ${k} 段，兩端都放，燈比段數多 1：${v}。`, ' 盞'); },
  runes() { const b = rnd(3, 7), a = rnd(b + 1, 9), v = a - b; return Q(3, 'runes', 'logic', `☾ × ✦ ＝ ${a * b}，☾ ＋ ✦ ＝ ${a + b}，而且 ☾ 比 ✦ 大。☾ － ✦ 是多少？`, v, [a, b, a + b, v + 1, v + 2], `${a} × ${b} ＝ ${a * b}，${a} ＋ ${b} ＝ ${a + b}，所以 ☾ 是 ${a}、✦ 是 ${b}，相差 ${v}。`); },
  clock() { const h = rnd(1, 5), m = pick([35, 40, 45, 50]), all = rnd(14, 26) * 5, stop = pick([10, 15, 20]), e = h * 60 + m + all, v = all - stop, T = n => n < 60 ? `${n} 分` : n % 60 ? `${Math.floor(n / 60)} 小時 ${n % 60} 分` : `${n / 60} 小時`, o = new Set([T(v)]); for (const x of shuf([all, all + stop, v - 5, v + 5, v + 60, v - 10, v + 10])) if (o.size < 6 && x > 0) o.add(T(x));
    return { ...Q(3, 'clock', 'time', `雷雨從下午 ${h} 點 ${m} 分下到 ${Math.floor(e / 60)} 點${e % 60 ? ` ${e % 60} 分` : '整'}，中間停了 ${stop} 分鐘。真正下雨多久？`, 1, []), answer: T(v), options: [...o], exp: `答案：${T(v)}。從頭到尾是 ${T(all)}，扣掉停的 ${stop} 分鐘。` }; },
  water() { const a = rnd(25, 60) / 10, b = rnd(5, 19) / 10, c = rnd(5, 19) / 10, r = n => +n.toFixed(1), v = r(a - b + c); return Q(3, 'water', 'dec', `水深 ${a.toFixed(1)} 公尺，退潮時少了 ${b.toFixed(1)} 公尺，漲潮時又多了 ${c.toFixed(1)} 公尺。現在水深幾公尺？`, v, [r(a - b), r(a + b + c), r(Math.max(0, a - b - c)), r(a + c), r(v + 1)], `${a.toFixed(1)} － ${b.toFixed(1)} ＝ ${r(a - b).toFixed(1)}，再加 ${c.toFixed(1)} 是 ${v.toFixed(1)}。`, ' 公尺', 1, 0.1); },
  shop() { const a = rnd(3, 6), b = rnd(12, 48), c = rnd(20, 90), t = a * b + c, v = 500 - t; return Q(3, 'shop', 'money', `筆記本一本 ${b} 元，小庭買了 ${a} 本，又買了一個 ${c} 元的鉛筆盒，付了 500 元。要找回多少元？`, v, [t, 500 - a * b, 500 - b - c, v + 10, v - 10, v + 100], `${a} × ${b} ＝ ${a * b}，加 ${c} 是 ${t}，500 － ${t} ＝ ${v}。`, ' 元'); },
  rect() { const w = rnd(3, 9), l = rnd(w + 1, 14), p = 2 * (w + l), v = w * l; return Q(3, 'rect', 'area', `一塊長方形花圃，周長是 ${p} 公尺，長是 ${l} 公尺。它的面積是幾平方公尺？`, v, [p, p - l, l * (p - l), w + l, v + l, w], `長加寬是 ${p} ÷ 2 ＝ ${p / 2}，寬是 ${p / 2} － ${l} ＝ ${w}，面積 ${l} × ${w} ＝ ${v}。`); },
  part() { const d = pick([3, 4, 5, 6, 8]), n = rnd(1, d - 1), k = rnd(3, 9), t = d * k, v = t - n * k; return Q(3, 'part', 'frac', `一盒餅乾有 ${t} 片，小強吃了全部的 ${n}/${d}。還剩幾片？`, v, [n * k, k, t - n, t - d, v + 1, v + k], `${t} 的 1/${d} 是 ${k} 片，吃了 ${n} 份是 ${n * k} 片，剩下 ${v} 片。`, ' 片'); },
  legs() { const c = rnd(3, 12), r = rnd(3, 12), n = c + r, t = 2 * c + 4 * r; return Q(3, 'legs', 'logic', `雞和兔子一共 ${n} 隻，腳一共 ${t} 隻。兔子有幾隻？`, r, [c, n, t / 2, r + 1, r - 1, r + 2], `先當作全部是雞：${n} × 2 ＝ ${2 * n} 隻腳，多出 ${t - 2 * n} 隻腳，每隻兔子多 2 隻腳，所以兔子有 ${r} 隻。`, ' 隻'); },
  grow() { const g = rnd(6, 15), v = rnd(3, 8), a = rnd(45, 90), b = a + g * v, T = b >= 100 ? `${Math.floor(b / 100)} 公尺${b % 100 ? ` ${b % 100} 公分` : ''}` : `${b} 公分`; return Q(3, 'grow', 'mix', `小樹高 ${a} 公分，每年長高 ${g} 公分。幾年後剛好是 ${T}？`, v, [v + 1, v - 1, v + 2, b - a, g, v * 2], `${b} － ${a} ＝ ${b - a} 公分，${b - a} ÷ ${g} ＝ ${v} 年。`, ' 年'); },
  rate() { const a = rnd(3, 6), u = rnd(6, 15), b = a + rnd(2, 5), v = u * b; return Q(3, 'rate', 'mix', `一台機器 ${a} 分鐘可以做 ${a * u} 個零件。照這樣的速度，${b} 分鐘可以做幾個？`, v, [a * u, a * u + b, u, v + u, v - u, v + 10], `1 分鐘做 ${a * u} ÷ ${a} ＝ ${u} 個，${b} 分鐘做 ${u} × ${b} ＝ ${v} 個。`, ' 個'); }
};
export const TYPES = { 2: HERO, 3: LEGEND };
// 數學一次給 n 題，題型先不重複
export function hardMath(dl, n) { const F = Object.values(TYPES[dl]), out = []; while (out.length < n) out.push(...shuf(F).map(f => f())); return out.slice(0, n); }

let BANK = null, G4 = null;
export async function hardPool(sub, dl, QE) {
  BANK ||= await import('./題庫/挑戰題.js');
  if (sub === 'english') return dl > 2 ? BANK.EN_LEGEND : BANK.EN_HERO;
  if (dl <= 2) return sub === 'chinese' ? BANK.ZH_HERO : hardMath(2, 27);
  // 傳說：小四題庫挑過的題。單元名稱加「（傳說）」，成績和小二的單元分開算
  if (!G4) { const B = await QE.loadBank(4); if (!B.length) return sub === 'math' ? hardMath(3, 24) : BANK.ZH_HERO;
    const ok = new Set(BANK.G4_OK.id), ps = new Set(BANK.G4_OK.passage); G4 = B.filter(q => (ok.has(q.id) || ps.has(q.passage)) && !BANK.G4_OK.no.includes(q.id)).map(q => ({ ...q, dl: 3, ...(q.subj === 'math' ? { cat: QE.mathCat(q) } : { zc: QE.zhCat(q) }), unit: q.unit + '（傳說）' })); }
  const L = G4.filter(q => (q.subj === 'math') === (sub === 'math'));
  return sub === 'math' ? L.concat(hardMath(3, 24)) : L;
}
