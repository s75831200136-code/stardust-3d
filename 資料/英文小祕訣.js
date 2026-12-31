// ════════ 🔤 英文小祕訣（v453，12/29 yi 要求）：答錯時說「你選的這個為什麼不對」，加一張小規則表 ════════
// tip(題目, 他選的) → { k 小卡, why 原因 }；看不出原因就回傳 null（照舊顯示原本的解說），寧可不說也不要說錯
// tipHTML(題目, 他選的)：答錯的解說框用（六張地圖、鏡之湖的戰鬥、交任務答題、鏡子碎片）；page()：冒險手冊那一頁
// 改規則後要跑 工具/檢查英文小祕訣.mjs（整個題庫、每個錯的選項都過一次）
import { note } from './英文字義.js';
const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])), b = s => `<b class="et">${esc(s)}</b>`, n = s => `<b class="ex">${esc(s)}</b>`;

// ── 7 張小卡：r 口訣；t 每列 [什麼時候, 怎麼寫, 例子, 中文]，例子裡 _ _ 夾住的字會變亮 ──
export const CARDS = {
  apos: { i: '✏️', n: '那一撇放哪裡', c: '#ff9a8a', r: '先問自己：是「很多個」，還是「誰的」？', t: [['只是很多個', '加 s，不用撇', 'two brother_s_', '兩個哥哥'], ['一個人的東西', "加 's", "the doctor_'s_ coat", '一位醫生的外套'], ['很多人的東西', "字尾有 s，只加 '", "the doctors_'_ coats", '很多位醫生的外套'], ['本來就沒有 s 的很多個', "加 's", "children_'s_ toys", '孩子們的玩具']] },
  its: { i: '🐾', n: "It's 和 Its", c: '#d9a6ff', r: "把 It is 放進去念：念得通用 It's，念不通用 Its。", t: [["It's", '就是 It is', "It_'s_ a sunny day.", '今天是晴天'], ['Its', '牠的、它的', 'The dog wags _its_ tail.', '狗搖牠的尾巴']] },
  pron: { i: '🎒', n: 'my 還是 mine', c: '#8accff', r: '看空格後面：有東西，還是沒有東西？', t: [['後面有東西', 'my your her his our their', '_my_ book', '我的書'], ['後面沒有東西', 'mine yours hers his ours theirs', 'The book is _mine_.', '這本書是我的']] },
  past: { i: '⏪', n: '以前的事，動詞要變', c: '#ffb870', r: '看到 yesterday（昨天）、last（上一個）、ago（以前），就用過去式。', t: [['am／is、are', '變 was、were', 'I _was_ sick last week.', '我上週生病'], ['一般的動詞', '加 ed', 'We clean_ed_ our classroom.', '我們打掃了教室'], ['特別的動詞', '多半會變，少數不變', 'eat → _ate_', '吃']] },
  comp: { i: '📏', n: '比一比：er 和 est', c: '#7fe0b0', r: '兩個比用 er，全部一起比用 est。', t: [['兩個比，有 than', '加 er', 'fast_er_ than a dog', '比狗快'], ['全部比，有 the', '加 est', 'the fast_est_ animal', '最快的動物'], ['比較長的字', '前面放 more／most', '_more_ beautiful than…', '比…漂亮']] },
  third: { i: '🧍', n: '一個人做的事，動詞加 s', c: '#ffe07a', r: '主角是 he、she、it，或只有一個人，動詞要加 s。', t: [['he、she、一個人', '加 s 或 es', 'She go_es_ to school.', '她去上學'], ["doesn't、can 後面", '用原來的字', "He doesn't _watch_ TV.", '他不看電視']] },
  yi: { i: '🔀', n: '字尾是 y，先變成 i', c: '#ff9ed8', r: 'y 變 i，再加後面的字母。', t: [['happy 開心', 'happi ＋ ly', 'happ_i_ly', '開心地'], ['busy 忙', 'busi ＋ est', 'bus_i_est', '最忙的'], ['y 前面是 a、e、o、u', 'y 不用變', 'pla_y_ → pla_yed_', '玩']] },
};

const ZH = { my: '我的', mine: '我的', your: '你的', yours: '你的', her: '她的', hers: '她的', his: '他的', our: '我們的', ours: '我們的', their: '他們的', theirs: '他們的', its: '牠的（它的）' };
const NOM = { my: 'mine', your: 'yours', her: 'hers', his: 'his', our: 'ours', their: 'theirs' }, ADJ = { mine: 'my', yours: 'your', hers: 'her', ours: 'our', theirs: 'their' };
const OBJ = { me: '我', him: '他', us: '我們', them: '他們', you: '你', it: '牠（它）' }, SUB = { i: '我', he: '他', she: '她', we: '我們', they: '他們' };
const CON = { "it's": 'it is', "they're": 'they are', "you're": 'you are', "we're": 'we are', "he's": 'he is', "she's": 'she is', "i'm": 'I am', "who's": 'who is' };
const OF = { me: 'my', i: 'my', him: 'his', he: 'his', she: 'her', us: 'our', we: 'our', them: 'their', they: 'their', you: 'your', it: 'its' };   // 這個人的「的」是哪個字
// 特別的過去式：原來的字 → 過去式
const IRR = Object.fromEntries('go went,see saw,eat ate,write wrote,sing sang,swim swam,ride rode,draw drew,run ran,come came,give gave,take took,buy bought,think thought,teach taught,catch caught,make made,lose lost,sleep slept,begin began,break broke,choose chose,drink drank,drive drove,fall fell,forget forgot,get got,grow grew,hear heard,hold held,know knew,pay paid,say said,sell sold,send sent,do did,have had,bend bent,dig dug,fly flew,speak spoke,find found,leave left,bring brought,feel felt,keep kept,meet met,sit sat,stand stood,tell told,build built,win won,wear wore,spend spent,steal stole,understand understood,shine shone,blow blew,throw threw,freeze froze,hide hid,lay laid,rise rose,shake shook,ring rang,bite bit,lie lay,put put,cut cut,shut shut,hit hit,read read'.split(',').map(x => x.split(' ')));
const MANY = { children: 'child', men: 'man', women: 'woman', mice: 'mouse', policemen: 'policeman', fishermen: 'fisherman' }, ONE = Object.fromEntries(Object.entries(MANY).map(([k, v]) => [v, k]));
const third = v => v === 'have' ? 'has' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ies' : /(s|sh|ch|x|o)$/.test(v) ? v + 'es' : v + 's';
const plural = s => ONE[s] || (/[^aeiou]y$/.test(s) ? s.slice(0, -1) + 'ies' : /(s|sh|ch|x)$/.test(s) ? s + 'es' : s + 's');
const ings = v => [v + 'ing', v.replace(/e$/, '') + 'ing', v + v.slice(-1) + 'ing'];

const WHEN = [[/yesterday/i, 'yesterday', '昨天'], [/last night/i, 'last night', '昨天晚上'], [/last (week|month|year|summer|winter|Sunday|Monday|Friday|Saturday)/i, null, '上一個，已經過了'], [/\bago\b/i, 'ago', '以前'], [/this morning/i, 'this morning', '今天早上，已經過了'], [/just now/i, 'just now', '剛剛']];
function when(q) { for (const [re, w, z] of WHEN) { const m = q.match(re); if (m) return `題目有 ${b(w || m[0])}（${z}），`; } return ''; }

// ── 撇：很多個／一個人的／很多人的 ──
function apos(q, a, p, A, P) {
  const sp = a.split(' '), pre = sp.slice(0, -1).join(' '), w = sp.at(-1), pp = p.startsWith(pre + ' ') && pre ? p.slice(pre.length + 1) : p, show = P;
  if (/^(o'clock|it's|they're|himself)$/.test(w)) return null;
  // 答案是「很多個」（沒有撇）
  if (!w.includes("'") && !pre) {
    if (!p.includes("'") || p in CON || !/\b(two|three|four|five|ten|many)\b[^.]*___/i.test(q)) return null;
    const one = p.replace(/'s$|'$/, ''); if (one !== w && plural(one) !== w) return null;
    return `有撇的 ${n(show)} 是「…<b>的</b>」。這題只是說<b>有好幾個</b>，不用撇：${b(A)}`;
  }
  if (!/'s$|s'$/.test(w)) return null;
  const st = w.slice(0, w.endsWith("'s") ? -2 : -1), many = w.endsWith("s'") || st in MANY;
  if (!pp.includes("'")) { if (/ is$/.test(p)) return `${n(show)} 的 is 是「是」。要說「…<b>的</b>」，用撇：${b(A)}`;
    const base = many ? (MANY[st] || null) : st; if (![st, plural(st), base, st + 's', st.replace(/ies$/, 'y'), st.replace(/s$/, ''), (base || st) + 's', st.replace(/ies$/, 'ys')].includes(pp)) return null;
    return `${n(show)} 少了那一撇，就沒有「<b>的</b>」的意思了。這裡要寫 ${b(A)}`; }
  if (!many) {   // 一個人的
    if (pp === st + "'") return `這題是<b>一個</b>的東西，只有撇不夠，要加 ${b("'s")}：${b(A)}`;
    if (pp === st + "s's") return `s 太多了。<b>一個</b>的東西，直接加 ${b("'s")}：${b(A)}`;
    if (pp === st + "s'" || pp === plural(st) + "'") { const s = q.match(/___[^.]*\. (She|He) /) || q.match(/^(This|That)(?! is\b)( \w+)? ___/);
      return `撇在 s 後面，是「<b>好幾個</b>」的。這題只有<b>一個</b>${s ? `（看 ${b(s[1])} 就知道）` : ''}：${b(A)}`; }
    if (/y$/.test(st) && pp === st.slice(0, -1) + "ie's") return `只有<b>一個</b>，${esc(st)} 不用變，直接加 ${b("'s")}：${b(A)}`;
    if (st in ONE && pp === ONE[st] + "'s") return `${n(show)} 是「<b>好幾個</b>」的。這題只有<b>一個</b>：${b(A)}`;
    return null;
  }
  const one = MANY[st] || (/ies$/.test(st) ? st.slice(0, -3) + 'y' : st.slice(0, -1));   // 很多人的
  if (pp === one + "'s") return `${n(show)} 是「<b>一個</b>」的。這題有<b>好幾個</b>：${b(A)}`;
  if (st in MANY) return [st + "s'", st + "'", one + "s'", one + "ss'"].includes(pp) || pp === st + "s's" ? `很多個 ${esc(one)} 就是 ${b(st)}，字尾本來沒有 s，直接加 ${b("'s")}：${b(A)}` : null;
  if (pp === st + "'s") return `${esc(st)} 後面<b>已經有 s</b> 了，只要加一撇：${b(A)}`;
  if (/ies$/.test(st) && pp === st.slice(0, -1) + "'s") return `先寫好「很多個」${b(st)}，撇要放在<b>最後面</b>：${b(A)}`;
  if (pp.endsWith("s'")) return `很多個要寫成 ${b(st)}，再加一撇：${b(A)}`;
  return null;
}
// ── 我的、你的、牠的 ──
function pron(q, a, p, A, P) {
  if (a === 'her' && /___[.?!]?\s*(（|$)/.test(q)) return null;   // 「她」，不是「她的」
  const after = (q.split('___')[1] || '').trim().match(/^[A-Za-z]+/)?.[0];
  if (a === 'its' || a === "it's") {
    if (p === "its'") return ['its', `沒有 ${n(P)} 這個字。${a === 'its' ? `「牠的、它的」是 ${b(A)}` : `這裡是 ${b('It is')}，寫成 ${b(A)}`}`];
    if (a === 'its' && (p === "it's" || p === 'it is')) return ['its', `${n(P)} 是「它<b>是</b>」。這題要說「牠<b>的</b>、它<b>的</b>」：${b(A)}`];
    if (a === 'its' && p === 'it') return ['its', `${n(P)} 是「牠、它」，少了「<b>的</b>」：${b(A)}`];
    if (a === "it's" && p === 'its') return ['its', `${n(P)} 是「牠<b>的</b>、它<b>的</b>」。這裡念 ${b('It is')} 才通，寫成 ${b(A)}`];
    if (a === "it's" && p === 'it') return ['its', `只寫 ${n(P)} 少了「<b>是</b>」。It is 寫在一起就是 ${b(A)}`];
    if (a === "it's") return null;
  }
  if (a === 'whose') return p === "who's" ? ['pron', `${n(P)} 是 who is（誰<b>是</b>）。問「誰<b>的</b>」用 ${b(A)}`] : p === 'who' || p === 'whom' ? ['pron', `${n(P)} 是「誰」。問「誰<b>的</b>」用 ${b(A)}`] : p === 'what' ? ['pron', `${n(P)} 是「什麼」。答案說的是<b>誰的</b>，所以用 ${b(A)} 來問`] : null;
  if (!(a in ZH)) return null; const nom = a in ADJ || (a === 'his' && (!after || after === 'is' || after === 'not'));
  if (/^(your|her|our|their)'s$|^(mines|hims)$/.test(p)) return ['pron', `沒有 ${n(P)} 這個字。「${ZH[a]}」是 ${b(A)}`];
  if (p in CON) return ['pron', `${n(P)} 是 ${CON[p]}，有「<b>是</b>」。這題要說「${ZH[a]}」：${b(A)}`];
  if (NOM[p] === a && p !== a) return ['pron', `${n(P)} 後面一定要接東西。這裡後面<b>沒有東西</b>，用 ${b(A)}`];
  if (ADJ[p] === a) return ['pron', `${n(P)} 後面不能再接東西。這裡後面<b>有 ${esc(after || '東西')}</b>，用 ${b(A)}`];
  if (/^(she|he|they|you|we|i)( is| are)$/.test(p)) return ['pron', `${n(P)} 有「<b>是</b>」。這題要說「${ZH[a]}」：${b(A)}`];
  if (p in OF) { const who = OBJ[p] || SUB[p]; return OF[p] === a || NOM[OF[p]] === a ? ['pron', `${n(P)} 是「${who}」，少了「<b>的</b>」：${b(A)}`] : ['pron', `${n(P)} 是「${who}」。這題要說「${ZH[a]}」：${b(A)}`]; }
  if (p in ZH) return ['pron', `${n(P)} 是「${ZH[p]}」。這題要說「${ZH[a]}」${nom ? '，後面沒有東西' : ''}：${b(A)}`];
  return null;
}
// ── 比一比 ──
const WEIRD = { better: 'good → better → best', best: 'good → better → best', worse: 'bad → worse → worst', worst: 'bad → worse → worst' };
function comp(q, a, p, A, P) {
  const th = / than$/.test(a), aw = a.replace(/ than$/, ''), pw = p.replace(/^the /, '').replace(/ than$/, ''), er = !/^most /.test(aw) && (/^more /.test(aw) || /er$/.test(aw) || ['better', 'worse'].includes(aw)), est = /^most /.test(aw) || /est$/.test(aw) || ['best', 'worst'].includes(aw);
  if (!(er || est) || !(/\bthan\b|\bthe (\w+ )?___|the ___|two|兩個/.test(q) || th)) return null;
  const long = /^(more|most) /.test(aw), base = long ? aw.replace(/^(more|most) /, '') : null, rule = er ? `<b>兩個</b>比，用 ${b(long ? 'more' : 'er')}` : `<b>全部</b>一起比，用 ${b(long ? 'most' : 'est')}`;
  if (long) {
    if (pw === (er ? 'most ' : 'more ') + base) return er ? `${n(P)} 是「<b>最</b>…」，全部一起比才用。這題是${rule}：${b(A)}` : `${n(P)} 是兩個比的時候用。這題是${rule}：${b(A)}`;
    if (/^(more|most) .*(er|est)$/.test(pw) && pw.startsWith(aw.split(' ')[0]) && pw.length > aw.length) return `用了 ${b(aw.split(' ')[0])}，後面就<b>不要再加</b> er 或 est：${b(A)}`;
    if (pw === base || pw === base.replace(/y$/, 'ie')) return th && p === base ? null : `${n(P)} 還沒有變。${rule}：${b(A)}`;
    if (pw.startsWith(base.slice(0, -1)) && /(er|est)$/.test(pw)) { const o = /est$/.test(pw) ? 'est' : 'er'; return base === 'clever' || base === 'narrow' ? null : `${esc(base)} 是<b>比較長的字</b>，不加 ${o}，前面放 ${b(aw.split(' ')[0])}：${b(A)}`; }
    if (th && p === aw) return `少了 ${b('than')}（比）：${b(A)}`;
    return null;
  }
  const irr = WEIRD[aw]; if (irr) { const L = irr.split(' → '); if (pw === L[0] || pw === 'well') return `${n(P)} 還沒有變。${rule.split('，')[0]}要用 ${b(A)}（${irr}）`; if (pw === L[er ? 2 : 1]) return er ? `${n(P)} 是「<b>最</b>…」，全部一起比才用。這題是<b>兩個</b>比：${b(A)}` : `${n(P)} 是兩個比的時候用。這題是<b>全部</b>一起比：${b(A)}`; return /good|badd|bad$|best|better|worse|well|worst/.test(pw) ? `這個字很特別，要記起來：${b(irr)}` : null; }
  const suf = er ? 'er' : 'est', stem = aw.slice(0, -suf.length), dbl = stem.slice(-1) === stem.slice(-2, -1) && !/(ll|ss)$/.test(stem), yb = /i$/.test(stem) ? stem.slice(0, -1) + 'y' : null;
  const word = yb || (dbl ? stem.slice(0, -1) : null), bases = [word, word ? null : stem, word ? null : stem + 'e'].filter(Boolean), other = stem + (er ? 'est' : 'er');
  if (pw === other) return er ? `${n(P)} 是「<b>最</b>…」，全部一起比才用。這題是${rule}：${b(A)}` : `${n(P)} 是兩個比的時候用。這題是${rule}：${b(A)}`;
  if (th && p === aw) return `少了 ${b('than')}（比）：${b(A)}`;
  if (bases.includes(pw) && !(p === a)) return `${n(P)} 還沒有變。這題是${rule}：${b(A)}`;
  if (/^(more|most) /.test(pw)) { const r = pw.replace(/^(more|most) /, ''); return r === aw || r === other ? `${b(suf)} 和 ${esc(pw.split(' ')[0])} <b>選一個</b>就好：${b(A)}` : bases.includes(r) ? `${esc(r)} 是<b>短的字</b>，不用 ${esc(pw.split(' ')[0])}，加 ${b(suf)} 就好：${b(A)}` : null; }
  if (yb) return pw === yb + 'er' || pw === yb + 'est' ? ['yi', `字尾的 y 要<b>先變成 i</b>：${esc(yb)} → ${esc(stem)} ＋ ${suf} ＝ ${b(aw)}`] : pw.startsWith(stem.slice(0, -2)) ? ['yi', `拼的時候一步一步來：${esc(yb)} → ${esc(stem)} ＋ ${suf} ＝ ${b(aw)}`] : null;
  if (dbl && [word + 'er', word + 'est'].includes(pw)) return `${esc(word)} 是短短的字，最後的 ${b(word.slice(-1))} 要<b>寫兩次</b>${pw.endsWith(suf) ? '' : `。這題是${rule}`}：${b(A)}`;
  if ([stem + 'ier', stem + 'iest'].includes(pw)) return `${esc(word || (/(av|af|ic|rg|id)$/.test(stem) ? stem + 'e' : stem))} 不是 y 結尾，不用加 i：${b(A)}`;
  if (!dbl && [stem + stem.slice(-1) + 'er', stem + stem.slice(-1) + 'est'].includes(pw)) return `最後的 ${esc(stem.slice(-1))} <b>不用寫兩次</b>：${b(A)}`;
  if (est && pw === stem + 'ist') return `字尾是 ${b('est')}，不是 ist：${b(A)}`;
  return null;
}
// ── 過去式 ──
// v470：動詞要怎麼加 ed（和弱點特訓的小卡同一套說法）：字尾 e 只加 d、短的字雙寫、子音＋y 變 i，其他直接加 ed
const edKind = (v, av) => /e$/.test(v) && av === v + 'd' ? 'e' : av === v + v.slice(-1) + 'ed' ? 'dbl' : /[^aeiou]y$/.test(v) && av === v.slice(0, -1) + 'ied' ? 'y' : '';
const edRule = (v, av) => ({ e: '字尾<b>已經有 e</b>，只加 <b>d</b>', dbl: `最後的 <b>${v.slice(-1)}</b> 要<b>寫兩次</b>，再加 ed`, y: '字尾的 y 要<b>先變成 i</b>，再加 ed' }[edKind(v, av)] || '動詞要加 ed');
function past(q, a, p, A, P, O) {
  const ask = /過去式/.test(q) || /→ ___/.test(q), w = when(q); if (!ask && !w) return null; const up = / up$/.test(a) ? ' up' : '', av = a.replace(/ up$/, ''), pv = p.replace(/ up$/, '');
  if (a === 'was' || a === 'were') { if (['am', 'is', 'are'].includes(p)) return `${w ? w + '是<b>以前的事</b>。' : '過去式是說<b>以前的事</b>。'}am、is 變 was，are 變 were：${b(A)}`; if ((p === 'was' || p === 'were') && /(^|\W)there(\W|$)/i.test(q)) return / and an? /.test(q) ? '有兩樣東西時，只看<b>最前面</b>（離空格最近）的那一樣：一個用 was，兩個以上用 were：' + b(A) : '看 there 後面說的東西：一個、或不能數的（milk、juice）用 was；兩個以上用 were：' + b(A); if (p === 'was' || p === 'were') return 'was 給 I、he、she、it；were 給 we、you、they：' + b(A); return null; }
  let v = Object.keys(IRR).find(k => IRR[k] === av && (k !== 'lie' || /lie/.test(q)) && (k !== 'lay' || av !== 'lay')), irr = !!v;
  if (av === 'lied') v = 'lie';
  if (!v && /ed$/.test(av)) { const s = av.slice(0, -2); v = /i$/.test(s) ? s.slice(0, -1) + 'y' : [s, s + 'e', s.slice(0, -1)].find(x => q.includes(` ${x} `)) || (/^(bak|plac|invit|clos|lik|arriv|decid|lov|liv|sav|mov|danc|smil|hop|chas|us|shar|wav|chang|tast|rac|hat|believ|solv|hik|carv|scar|receiv|not|practic|surpris|pleas|excit)$/.test(s) || (O || []).some(o => o === s + 'eed') ? s + 'e' : s); if (/([bdgmnprt])\1$/.test(s)) v = s.slice(0, -1); }
  if (!v) return null; const why = ask ? '' : `${w}是<b>以前的事</b>。`;
  if (v === av) return pv === v + 'ed' || pv === v + v.slice(-1) + 'ed' ? `${esc(v)} 很特別，過去式<b>不用變</b>：${b(A)}` : [third(v), ...ings(v)].includes(pv) ? `${why}${esc(v)} 很特別，過去式<b>不用變</b>：${b(A)}` : null;
  if (pv === v || pv === third(v) || pv === 'to ' + v || pv === v + 's' || ings(v).includes(pv)) return ask ? `${n(P)} 還不是過去式。${irr ? '這個字很特別，' : edRule(v, av) + '：'}${esc(v + up)} → ${b(A)}` : `${why}${irr ? `${esc(v)} 要變成` : `${edRule(v, av)}：${esc(v + up)} →`} ${b(A)}`;
  if (irr) return /(ed|d)$/.test(pv) && pv[0] === v[0] ? `${esc(v)} 很特別，<b>不加 ed</b>，要記起來：${esc(v)} → ${b(av)}` : null;
  if (edKind(v, av) === 'e') return pv === v + 'ed' || pv === v.slice(0, -1) + 'eed' ? `${esc(v)} 的字尾<b>已經有 e</b>，只加 <b>d</b>，不用再加 ed：${b(A)}` : pv === v.slice(0, -1) + v.slice(-2, -1) + 'ed' ? `${esc(v)} 的 ${b(v.slice(-2, -1))} <b>不用寫兩次</b>。字尾已經有 e，只加 <b>d</b>：${b(A)}` : null;
  const y = /y$/.test(v), con = /[^aeiou]y$/.test(v);
  if (con) return pv === v + 'ed' ? ['yi', `字尾的 y 要<b>先變成 i</b>：${esc(v)} → ${esc(v.slice(0, -1))}i ＋ ed ＝ ${b(av)}`] : pv.startsWith(v.slice(0, 2)) && /d$/.test(pv) ? ['yi', `拼的時候一步一步來：${esc(v)} → ${esc(v.slice(0, -1))}i ＋ ed ＝ ${b(av)}`] : null;
  if (y && pv === v.slice(0, -1) + 'ied') return ['yi', `y 前面是 ${b(v.slice(-2, -1))}，y <b>不用變</b>，直接加 ed：${b(A)}`];
  if (pv === v + 'd' || pv === v + 't' || pv === v + 'ted') return av === v + v.slice(-1) + 'ed' ? `要加的是 ${b('ed')}，而且最後的 ${b(v.slice(-1))} 要<b>寫兩次</b>：${b(A)}` : `要加的是 ${b('ed')}：${esc(v)} ＋ ed ＝ ${b(A)}`;
  if (av === v + 'ed' && pv === v + v.slice(-1) + 'ed') return `最後的 ${esc(v.slice(-1))} <b>不用寫兩次</b>：${b(A)}`;
  if (av === v + v.slice(-1) + 'ed' && pv === v + 'ed') return `${esc(v)} 最後的 ${b(v.slice(-1))} 要<b>寫兩次</b>：${b(A)}`;
  return null;
}
// ── 一個人做的事加 s；can、doesn't 後面用原來的字；很多個加 s ──
function verb(q, a, p, A, P, O) {
  const aux = q.match(/\b(doesn't|don't|didn't|can't|can|will|Does|Do|Did)\b(?: (?:you|he|she|they|your \w+))? ___/);
  if (aux && /^[a-z]+$/.test(a)) return [third(a), a + 's', 'to ' + a, IRR[a], a + 'ed', ...ings(a)].includes(p) ? ['third', `${b(aux[1])} 後面用<b>原來的字</b>，不用變：${b(A)}`] : null;
  const many = q.match(/\b(two|three|four|five|ten|many)\b[^.]*___/i), one = [...O].find(o => o !== a && plural(o) === a);
  if (many && one) { if (p === one || p === 'a ' + one) return ['apos', `題目有 ${b(many[1])}，是<b>好幾個</b>，要加 s：${b(A)}`]; if (/[^aeiou]y$/.test(one) && /^(\w+)(ys|yes|ie)$/.test(p) && p.startsWith(one.slice(0, -1))) return ['yi', `字尾的 y 要<b>先變成 i</b>：${esc(one)} → ${esc(one.slice(0, -1))}i ＋ es ＝ ${b(a)}`]; if (/[aeiou]y$/.test(one) && /ies$|is$/.test(p)) return ['yi', `y 前面是 ${b(one.slice(-2, -1))}，y <b>不用變</b>，直接加 s：${b(A)}`]; return null; }
  const v = [...O].find(o => o !== a && third(o) === a) || (a === 'goes' ? 'go' : null); if (!v || !/^[A-Z]/.test(q) || when(q) || many) return null;
  if (!/\b(He|She|It|Tom|Dad|Mom|My \w+|The (baby|bird)|Emily|Kevin)\b[^.]*___/.test(q)) return null;
  const who = q.split('___')[0].trim(); if (/\b(usually|always)$/.test(who)) return null;
  if (p === v) return ['third', `主角 ${b(who)} 只有<b>一個</b>，動詞要加 s：${b(A)}`];
  if (ings(v).includes(p)) return ['third', `前面沒有 is，不能用 ing。主角只有<b>一個</b>，動詞加 s：${b(A)}`];
  if (p === (IRR[v] || v + 'ed')) return ['third', `${n(P)} 是以前的事。${/every/.test(q) ? `題目有 ${b('every')}（每一個），是<b>常常做</b>的事` : '這題說的是平常的事'}：${b(A)}`];
  if (/[^aeiou]y$/.test(v) && [v + 's', v + 'es'].includes(p)) return ['yi', `字尾的 y 要<b>先變成 i</b>：${esc(v)} → ${esc(v.slice(0, -1))}i ＋ es ＝ ${b(a)}`];
  if (/[aeiou]y$/.test(v) && p === v.slice(0, -1) + 'ies') return ['yi', `y 前面是 ${b(v.slice(-2, -1))}，y <b>不用變</b>，直接加 s：${b(A)}`];
  if (a === v + 'es' && p === v + 's') return ['third', `${esc(v)} 後面要加 ${b('es')}：${b(A)}`];
  if (a === v + 's' && p === v + 'es') return ['third', `${esc(v)} 後面加 ${b('s')} 就好：${b(A)}`];
  return null;
}
function ily(q, a, p, A) {   // happy → happily
  if (!/[^aeiou]ily$/.test(a)) return null; const s = a.slice(0, -3), y = s + 'y';
  return ['yi', p === y + 'ly' ? `字尾的 y 要<b>先變成 i</b>：${esc(y)} → ${esc(s)}i ＋ ly ＝ ${b(a)}` : p === s + 'ly' ? `y 不能<b>不見</b>，要變成 i：${esc(y)} → ${esc(s)}i ＋ ly ＝ ${b(a)}` : p === s + 'yily' || p === s + 'illy' ? `拼的時候一步一步來：${esc(y)} → ${esc(s)}i ＋ ly ＝ ${b(a)}` : null];
}
export function tip(q, pick) {
  if (q?.subj !== 'english' || pick == null || pick === q.answer || q.passage || /推理|閱讀|發音|線索|符文|短文/.test(q.unit || '')) return null;
  const T = String(q.q), N = s => String(s).trim().replace(/’/g, "'"), A = N(q.answer), P = N(pick), a = A.toLowerCase(), p = P.toLowerCase(), O = (q.options || []).map(o => N(o).toLowerCase());
  if (/yesterday|tomorrow/.test(p)) return null;   // 湊數的選項：不解釋
  if (/^the (most )?[a-z]+$/.test(a) && /(sup|comp)$/.test(q.unitId || '') && !/ than$/.test(p)) { const w = comp(T + ' the ___', a.slice(4), p.replace(/^the /, ''), A, P); return Array.isArray(w) ? { k: w[0], why: w[1] } : w ? { k: 'comp', why: w } : null; }   // v472：答案有 the
  for (const [k, f] of [['pron', pron], ['yi', ily], ['past', past], ['comp', comp], ['apos', apos], ['third', verb]]) { const r = f(T, a, p, A, P, O); if (Array.isArray(r) ? r[1] : r) return Array.isArray(r) ? { k: r[0], why: r[1] } : { k, why: r }; }
  return null;
}

const hi = s => esc(s).replace(/_([^_]+)_/g, '<u>$1</u>');
// v470：過去式的小表格，中間那一列跟著這一題的規則（以前一律寫「加 ed」，和上面的說明對不起來）
const EDROW = [[/已經有 e/, ['字尾是 e 的字', '只加 d', 'close → close_d_', '關']], [/要寫兩次/, ['短短的字', '最後一個字母寫兩次，加 ed', 'stop → stop_ped_', '停']], [/先變成 i/, ['子音＋y', 'y 變 i，加 ed', 'cry → cr_ied_', '哭']]];
const cardOf = (k, why) => { const c = CARDS[k], x = k === 'past' && EDROW.find(([re]) => re.test(why.replace(/<[^>]+>/g, ''))); return x ? { ...c, t: [c.t[0], x[1], c.t[2]] } : c; };
export const table = (k, why = '') => { const c = cardOf(k, why); return `<div class="etc" style="--c:${c.c}"><div class="eth">${c.i} ${c.n}</div><div class="etr">${esc(c.r)}</div><table>${c.t.map(([w, h, e, z]) => `<tr><td>${esc(w)}</td><td>${esc(h)}</td><td>${hi(e)}<small>${esc(z)}</small></td></tr>`).join('')}</table></div>`; };
const CSS = `.etw{font-size:1.06em;line-height:1.55}.etw .et,#qPan .etw .et{color:#8dffb0}.etw .ex,#qPan .etw .ex{color:#ffaaa0}.etw b{color:#ffe27a}
.etc{margin:6px 0 2px;border:2px solid var(--c);border-radius:12px;padding:5px 10px 6px;background:#0a1230cc;text-align:left;color:#eef3ff}.etc .eth{font-weight:900;color:var(--c)}.etc .etr{font-weight:bold;margin:1px 0 3px}
.etc table{width:100%;border-collapse:collapse}.etc td{padding:3px 6px;border-top:1px solid #ffffff2a;vertical-align:middle;line-height:1.3}.etc td:nth-child(1){width:27%}.etc td:nth-child(2){width:32%;color:var(--c);font-weight:bold}.etc u{text-decoration:none;color:var(--c);font-weight:900}.etc small{margin-left:8px;opacity:.8}`;
const css = () => { if (!document.getElementById('etCss')) { const s = document.createElement('style'); s.id = 'etCss'; s.textContent = CSS; document.head.appendChild(s); } };
// 答錯的解說：說得出原因就用「為什麼＋小卡」，不然照舊用題目原本的解說
// v472：這題原本的解說裡，還有用得到的話才接在下面（音標、重複的「答案：…」拿掉）
const more = q => { const x = /^en-(tr-(berry|be)|ph-pic|voc-wonders2-pic)$/.test(q.unitId || '') ? String(q.exp || '').replace(`答案：${q.answer}。`, '').trim() : ''; return x ? `<div>${x}</div>` : ''; };
export function expHTML(q, pick) { let r = null; try { r = tip(q, pick); } catch (e) { console.warn('英文小祕訣', e); } if (!r) { let w = null; try { w = note(q, pick); } catch (e) { console.warn('英文字義', e); } if (!w) return q.exp || q.hint || ''; css(); return `<div class="etw">${w}</div>${more(q)}`; } css(); return `<div class="etw">${r.why}</div>${table(r.k, r.why)}`; }
export function page() { css(); return `<div class="sum">🔤 英文小祕訣：最容易搞混的 7 件事。打首領之前，先來看一下！</div><div class="etp">${Object.keys(CARDS).map(table).join('')}</div><style>.etp{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(440px,100%),1fr));gap:10px;font-size:17px}.etp .etc{margin:0;padding:10px 14px}.etp .eth{font-size:21px}</style>`; }
