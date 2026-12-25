// ════════ 石語文（2026-12-24 v311）：12 個古文字＋解讀關卡的出題規則 ════════
// 虛構的古文字，字形用 100×100 的線條畫；關卡全部由程式即時產生，不進題庫。每關 6 個選項、只有 1 個對。
// 規則：字下面兩條線＝大、字上面三個點＝很多、字上劃一條斜線＝沒有；●＝1、▬＝5；「甲 眼 乙」＝甲看見乙
export const GLYPH = {
  日: { w: '太陽', u: '個', d: 'M50 22a28 28 0 1 0 .1 0M50 46a4 4 0 1 0 .1 0' },
  月: { w: '月亮', u: '個', d: 'M62 20a32 32 0 1 0 0 60a24 30 0 0 1 0 -60' },
  星: { w: '星星', u: '顆', d: 'M50 16L58 42L84 50L58 58L50 84L42 58L16 50L42 42Z' },
  山: { w: '山', u: '座', d: 'M12 78L34 36L48 60L64 24L88 78Z' },
  水: { w: '水', u: '', d: 'M14 32q12 -14 24 0t24 0t24 0M14 52q12 -14 24 0t24 0t24 0M14 72q12 -14 24 0t24 0t24 0' },
  火: { w: '火', u: '', d: 'M50 16C56 36 78 44 74 66A24 22 0 0 1 26 66C24 52 38 50 40 34C46 38 48 28 50 16M50 58a8 10 0 1 0 .1 0' },
  樹: { w: '樹', u: '棵', d: 'M50 84V44M50 62L30 46M50 56L70 40M50 16a24 20 0 1 0 .1 0' },
  人: { w: '人', u: '個', d: 'M50 16a10 10 0 1 0 .1 0M50 36V60M28 46H72M50 60L32 84M50 60L68 84' },
  鳥: { w: '鳥', u: '隻', d: 'M12 34Q32 28 50 54Q68 28 88 34M50 54V74M40 82L50 72L60 82' },
  魚: { w: '魚', u: '條', d: 'M14 50Q40 20 68 50Q40 80 14 50M68 50L88 32V68ZM32 46a3 3 0 1 0 .1 0' },
  門: { w: '門', u: '扇', d: 'M22 84V34Q50 8 78 34V84M22 84H78M50 24V84M42 54v6M58 54v6' },
  眼: { w: '看見', u: '', d: 'M10 50Q50 14 90 50Q50 86 10 50M50 36a14 14 0 1 0 .1 0M50 46a4 4 0 1 0 .1 0' }
};
// 6 塊石碑，每塊教 2 個字
export const TABLETS = [['日', '月'], ['星', '山'], ['水', '火'], ['樹', '人'], ['鳥', '魚'], ['門', '眼']];
const MODS = { 大: '<path d="M20 97H80M20 106H80"/>', 多: '<g fill="currentColor"><circle cx="30" cy="2" r="5"/><circle cx="50" cy="2" r="5"/><circle cx="70" cy="2" r="5"/></g>', 無: '<path d="M14 92L86 8" stroke="#ff8a7a"/>' };
export const svg = (k, mod = '', px = 72) => `<svg data-t="古字：${phrase(k, mod)}" viewBox="0 -8 100 120" width="${px}" height="${px * 1.2}" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="${GLYPH[k].d}"/>${mod ? MODS[mod] : ''}</svg>`;
export const numSvg = (n, px = 72) => { const bars = Math.floor(n / 5), dots = n % 5; let s = '';
  for (let i = 0; i < dots; i++) s += `<circle cx="${50 + (i - (dots - 1) / 2) * 20}" cy="${72 - bars * 18}" r="7"/>`;
  for (let i = 0; i < bars; i++) s += `<rect x="12" y="${82 - i * 18}" width="76" height="11" rx="5"/>`;
  return `<svg data-t="古代數字 ${n}" viewBox="0 0 100 100" width="${px}" height="${px}" fill="currentColor">${s}</svg>`; };

const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const mix = o => { o = o.slice(); for (let i = o.length - 1; i > 0; i--) { const j = ri(0, i); [o[i], o[j]] = [o[j], o[i]]; } return o; };
const NOUN = Object.keys(GLYPH).filter(k => k !== '眼');
const ALIVE = ['人', '鳥', '魚'], BIGOK = ['日', '月', '星', '山', '火', '樹', '人', '鳥', '魚', '門'], MANYOK = ['星', '山', '樹', '人', '鳥', '魚', '門'];
export const phrase = (k, mod) => { const g = GLYPH[k]; return mod === '大' ? (k === '人' ? '大大的' : '大') + g.w : mod === '多' ? '很多' + g.w : mod === '無' ? '沒有' + g.w : g.w; };
const seq = (...p) => `<div class="gl">${p.join('')}</div>`;
const ex = (pic, txt) => `<div class="ex">${pic}<span>${txt}</span></div>`;
const wrap = (q, ans, wrong, hint) => { const o = [ans]; for (const w of wrong) if (!o.includes(w) && o.length < 6) o.push(w); return { q, ans, opts: mix(o), hint }; };

const LEVELS = [
  () => { const [k, ...r] = mix(NOUN); return wrap(`這個字是什麼意思？${seq(svg(k, '', 96))}`, GLYPH[k].w, r.map(x => GLYPH[x].w), '看看這個字像什麼東西的樣子。忘記的話，可以打開筆記！'); },
  () => { const [k, ...r] = mix(NOUN); return wrap(`哪一個字是「<b>${GLYPH[k].w}</b>」？`, svg(k, '', 58), r.map(x => svg(x, '', 58)), `想一想，「${GLYPH[k].w}」畫成簡單的圖，會是什麼樣子？`); },
  () => { const ms = mix(['大', '多', '無']), m = ms[0], [a, b, c, k, z] = mix(MANYOK), P = phrase;   // 看例子找出記號的規則
    return wrap(`看懂例子，再猜最後一個：<div class="exs">${mix([['大', a], ['多', b], ['無', c]]).map(([y, x]) => ex(svg(x, y, 54), P(x, y))).join('')}</div>${seq(svg(k, m, 84))}`,
      P(k, m), [P(k, ms[1]), P(k, ms[2]), P(z, m), P(z, ms[1]), P(k, '')], '例子裡的字旁邊多了什麼記號？一樣的記號，意思也一樣。'); },
  () => { const n = ri(11, 19), e1 = ri(2, 4), e2 = 5 + ri(1, 4);   // 數字：●＝1、▬＝5
    return wrap(`看懂古代的數字：<div class="exs">${ex(numSvg(e1, 54), e1)}${ex(numSvg(5, 54), 5)}${ex(numSvg(e2, 54), e2)}</div>${seq(numSvg(n, 84))}這是多少？`, n, mix([n + 1, n - 1, n + 5, n - 5, n % 5 + Math.floor(n / 5), n + 2, n - 2].filter(x => x > 0 && x !== n)), '一條線是 5，一個點是 1。先數線，再加上點！'); },
  () => { const a = ri(3, 9), b = ri(3, 9), minus = Math.random() < 0.5, [p, q] = minus ? [a + b, a] : [a, b], ans = minus ? b : a + b;
    return wrap(`古代學者的算式：${seq(numSvg(p, 76), `<i>${minus ? '−' : '＋'}</i>`, numSvg(q, 76), '<i>＝？</i>')}`, ans, mix([ans + 1, ans - 1, ans + 2, ans - 2, ans + 5, ans + 3, ans + 4].filter(x => x > 0)), `左邊是 ${p}，右邊是 ${q}。${minus ? '用左邊減右邊' : '把兩邊加起來'}看看！`); },
  () => { const [a, b, c] = mix(ALIVE), m1 = mix(['大', ''])[0], m2 = m1 ? mix(['多', ''])[0] : '多', S = (x, mx, y, my) => `${phrase(x, mx)}看見${phrase(y, my)}`;   // 句子：甲 眼 乙
    const [e, f] = [[c, b], [b, c]][ri(0, 1)];
    return wrap(`最後一關，讀懂整句話！<div class="exs">${ex(svg(e, '', 44) + svg('眼', '', 44) + svg(f, '', 44), S(e, '', f, ''))}</div>${seq(svg(a, m1, 78), svg('眼', '', 78), svg(b, m2, 78))}`,
      S(a, m1, b, m2), mix([S(b, m2, a, m1), S(a, m2, b, m1), S(b, m1, a, m2), S(a, m1, c, m2), S(c, m1, b, m2)]).concat(S(a, '無', b, m2), S(c, m2, a, m1), S(c, m1, a, m2), S(b, m1, c, m2)), '從左邊讀到右邊：誰在看？看見誰？再看看字的記號。'); }
];
export const LEVEL_NAME = ['認字', '找字', '記號的祕密', '古代數字', '古代算式', '讀懂句子'];
export const makeLevel = i => LEVELS[i]();
