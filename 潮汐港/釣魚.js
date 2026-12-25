// ════════ 釣魚（2026-12-24 v321）：拋竿 → 浮標沉下去就按 → 收線三次 → 看尺讀出魚有多長 ════════
// openFish(ctx, { log, sold, cap, onCatch(名字, 公分, 金幣) → 顯示文字 })；log = { 魚名: 最長公分 }
import { open, close, box, root, setKey, setClose, mix, near6, ri } from './外框.js';
// [名字, 背色, 肚色, 體型(1 圓、0.45 長), 最短, 最長, 尺的一大格, 價錢, 多容易釣到, 小知識]
export const FISH = [
  ['沙丁魚', '#4a7aa8', '#dfe8ee', 0.42, 10, 18, 1, 6, 10, '沙丁魚會幾千隻游在一起，大魚看得眼花，就不知道要咬哪一隻了。'],
  ['小丑魚', '#f07a28', '#ffb070', 0.62, 6, 10, 1, 9, 6, '小丑魚住在海葵裡。海葵有刺，可是不會刺小丑魚。'],
  ['竹筴魚', '#5a8a6a', '#e8ecd8', 0.46, 12, 19, 1, 8, 9, '摸摸看牠的身體旁邊，有一排硬硬的鱗片，像小鋸子一樣。'],
  ['飛魚', '#3a5ab0', '#d8e4f8', 0.36, 14, 19, 1, 12, 6, '飛魚會跳出水面，張開大大的鰭，像滑翔機一樣飛一段路。'],
  ['河豚', '#b89a58', '#fff6dc', 0.8, 8, 16, 1, 10, 6, '河豚遇到危險，會喝很多水，把自己變成一顆球。牠有毒，不可以隨便吃。'],
  ['鯖魚', '#2f6a8a', '#e6eef2', 0.42, 30, 50, 10, 16, 6, '鯖魚的背上有波浪花紋，從上面看下去，跟海水好像。'],
  ['鯛魚', '#e0606a', '#ffd8d0', 0.7, 30, 60, 10, 18, 5, '鯛魚的牙齒很硬，可以咬碎貝殼和螃蟹的殼。'],
  ['比目魚', '#8a7248', '#d8c8a0', 0.75, 30, 70, 10, 20, 4, '比目魚的兩隻眼睛長在同一邊，這樣躺在沙子上，兩隻眼睛都看得到上面。'],
  ['鰹魚', '#3a4a8a', '#e0e4f0', 0.5, 50, 90, 10, 24, 4, '鰹魚要一直游、一直游，水才會流過牠的鰓。停下來就很難呼吸。'],
  ['石斑魚', '#7a4a32', '#c89a70', 0.75, 40, 100, 10, 26, 3, '很多石斑魚年輕的時候是女生，長得更大以後會變成男生。'],
  ['鬼頭刀', '#2aa88a', '#ffe060', 0.48, 70, 120, 10, 32, 2, '鬼頭刀在水裡是漂亮的藍綠色和金色，離開水以後，顏色會慢慢變淡。'],
  ['燈籠魚', '#2a2a5a', '#8af0ff', 0.6, 6, 14, 1, 50, 1, '燈籠魚住在很深很暗的海裡，肚子上有一點一點的光。晚上才會游到比較淺的地方。'],
];
const svgFish = (f, w) => { const h = w * f[3] * 0.62, b = h / 2;   // 魚：從 0 到 w，剛剛好 w 寬
  return `<g><path d="M0 0 C${w * 0.12} ${-b} ${w * 0.5} ${-b * 1.15} ${w * 0.8} ${-b * 0.18} L${w} ${-b * 0.75} L${w * 0.93} 0 L${w} ${b * 0.75} L${w * 0.8} ${b * 0.18} C${w * 0.5} ${b * 1.15} ${w * 0.12} ${b} 0 0Z" fill="${f[1]}" stroke="#0a1a2a" stroke-width="2" stroke-linejoin="round"/>
    <path d="M${w * 0.03} ${b * 0.12} C${w * 0.2} ${b * 0.95} ${w * 0.5} ${b} ${w * 0.78} ${b * 0.14} C${w * 0.5} ${b * 0.35} ${w * 0.2} ${b * 0.3} ${w * 0.03} ${b * 0.12}Z" fill="${f[2]}"/><path d="M${w * 0.38} ${b * 0.05} L${w * 0.52} ${b * 0.42} L${w * 0.56} ${-b * 0.05}Z" fill="#0003"/>
    <path d="M${w * 0.3} ${-b * 0.86} Q${w * 0.48} ${-b * 1.5} ${w * 0.62} ${-b * 0.62}Z" fill="${f[1]}" stroke="#0a1a2a" stroke-width="2"/><circle cx="${w * 0.12}" cy="${-b * 0.2}" r="${Math.max(3, w * 0.018)}" fill="#fff"/><circle cx="${w * 0.12}" cy="${-b * 0.2}" r="${Math.max(1.8, w * 0.01)}" fill="#111"/></g>`; };
const icon = f => `<svg width="96" height="56" viewBox="-4 -34 108 68">${svgFish(f, 100)}</svg>`;
// 尺：一大格 step 公分。from＝魚嘴巴對準的刻度（0 或別的數字）
function ruler(f, len, from) {
  const step = f[6], max = Math.ceil((from + len) / step + 1) * step, W = 660, px = W / max, fw = len * px, fh = fw * f[3] * 0.47 + 8, y = fh + fw * f[3] * 0.33 + 18; let t = '';
  const sub = step === 1 ? 1 : 5; for (let v = 0; v <= max; v += sub) { const big = v % (step === 1 ? 5 : 10) === 0, lab = step === 1 ? (max <= 14 || big) : big; t += `<line x1="${v * px}" y1="${y}" x2="${v * px}" y2="${y + (big ? 26 : 16)}" stroke="#4a2a00" stroke-width="${big ? 3 : 2}"/>${lab ? `<text x="${v * px}" y="${y + 48}" font-size="20" font-weight="bold" text-anchor="middle" fill="#4a2a00">${v}</text>` : ''}`; }
  const x = from * px; return `<svg viewBox="-20 0 ${W + 40} ${y + 62}" width="660"><rect x="-16" y="${y}" width="${W + 32}" height="58" rx="8" fill="#ffd98a" stroke="#a86a1a" stroke-width="3"/>${t}<g transform="translate(${x} ${fh})">${svgFish(f, fw)}</g>${[x, x + fw].map(k => `<line x1="${k}" y1="${fh}" x2="${k}" y2="${y}" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/>`).join('')}</svg>`;
}
export const pickFish = (r = Math.random()) => { let s = FISH.reduce((a, f) => a + f[8], 0) * r; for (const f of FISH) if ((s -= f[8]) < 0) return f; return FISH[0]; };
export const makeLen = f => f[6] === 1 ? ri(f[4], f[5]) : ri(f[4] / 5, f[5] / 5) * 5;

export function openFish(ctx, O) {
  open(ctx); let T = 0, iv = 0, alive = true; const stop = () => { clearTimeout(T); clearInterval(iv); }; setClose(() => { alive = false; stop(); });
  const $ = s => root().querySelector(s), head = (r = '') => `<div class="hd"><h2>🎣 釣魚碼頭</h2>${r}<button class="sm" data-log>📒 魚的紀錄</button><button class="sm" data-x>離開</button></div>`;
  const bind = () => { $('[data-x]').onclick = close; const l = $('[data-log]'); if (l) l.onclick = book; };
  function home(m = '') { stop(); box(`${head()}<div class="q">🌊 海水輕輕晃呀晃……<br>把魚鉤拋出去，看看今天會遇到誰！</div><div class="msg">${m || (O.sold() >= O.cap ? '今天賣魚的錢已經拿滿了，不過還是可以釣魚、記紀錄喔。' : '')}</div><button class="big">拋竿！</button>`); bind(); $('.big').onclick = cast; setKey(k => { if (k === 'Enter' || k === ' ') cast(); }); }
  function book() { stop(); setKey(null); const L = O.log(); box(`<div class="hd"><h2>📒 魚的紀錄（${Object.keys(L).length} / ${FISH.length} 種）</h2><button class="sm" data-x>離開</button></div><div class="log">${FISH.map(f => L[f[0]] ? `<div>${icon(f)}${f[0]}<span>最長 ${L[f[0]]} 公分</span></div>` : '<div class="un"><svg width="96" height="56" viewBox="0 0 96 56"><text x="48" y="40" font-size="36" text-anchor="middle" fill="#9ac">？</text></svg>還沒釣到<span>　</span></div>').join('')}</div><button class="next">回去釣魚</button>`); $('[data-x]').onclick = close; $('.next').onclick = () => home(); }
  function cast() {   // 等魚上鉤：浮標沉下去（很明顯、不用搶快）
    stop(); let bite = false; ctx.tone(700, 300, 0.25, 'sine', 0.05);
    box(`${head()}<div class="q"><svg viewBox="0 0 400 150" width="480"><rect y="70" width="400" height="80" rx="10" fill="#2a8ab8"/><g id="fl"><circle cx="200" cy="66" r="15" fill="#fff"/><path d="M185 66 a15 15 0 0 1 30 0Z" fill="#e84a3a"/><rect x="198" y="36" width="4" height="18" fill="#444"/></g><path d="M0 78 Q50 66 100 78 T200 78 T300 78 T400 78 V150 H0Z" fill="#1a6a98" opacity=".75"/></svg></div><div class="msg">噓……看著浮標，<b>沉下去</b>的時候就拉竿！</div><button class="big">拉竿！</button>`); bind();
    const fl = $('#fl'); let t0 = performance.now(); iv = setInterval(() => { const t = (performance.now() - t0) / 1000; fl?.setAttribute('transform', `translate(0 ${bite ? 34 + Math.sin(t * 14) * 5 : Math.sin(t * 2.4) * 4})`); }, 40);
    const wait = () => { T = setTimeout(() => { bite = true; ctx.tone(880, 660, 0.18, 'square', 0.04); $('.msg').innerHTML = '❗ 沉下去了！快拉！'; T = setTimeout(() => { bite = false; $('.msg').textContent = '魚跑掉了……沒關係，牠還會再來，繼續看著浮標。'; wait(); }, 2200); }, 1500 + Math.random() * 2600); }; wait();
    const pull = () => { if (!bite) { $('.msg').textContent = '還沒有喔，等浮標沉下去再拉。'; return; } stop(); reel(); }; $('.big').onclick = pull; setKey(k => { if (k === 'Enter' || k === ' ') pull(); });
  }
  function reel() {   // 收線：白線跑進綠色裡就按，成功 3 次
    stop(); const f = pickFish(); let ok = 0, z = 35, w = 26, p = 0, lock = 0; const sp = 42 + (12 - f[8]) * 2.6;
    box(`${head()}<div class="q">🐟 有魚！白色的線跑到<b>綠色</b>的地方，就按「收線」！</div><div class="bar"><div class="z"></div><div class="m"></div></div><div class="msg">○ ○ ○</div><button class="big">收線！</button>`); bind();
    const place = () => { w = 28 - ok * 3; z = 8 + Math.random() * (84 - w); $('.z').style.left = z + '%'; $('.z').style.width = w + '%'; }; place(); let t0 = performance.now();
    iv = setInterval(() => { const t = (performance.now() - t0) / 1000 * sp % 200; p = t < 100 ? t : 200 - t; $('.m').style.left = p + '%'; }, 16);
    const hit = () => { const now = performance.now(); if (now < lock) return; lock = now + 250; if (p >= z - 1.5 && p <= z + w + 1.5) { ok++; ctx.tone(500 + ok * 120, 700 + ok * 120, 0.16, 'triangle', 0.05); if (ok >= 3) { stop(); return measure(f); } place(); $('.msg').textContent = '● '.repeat(ok) + '○ '.repeat(3 - ok); } else { ctx.tone(260, 200, 0.18, 'sine', 0.04); $('.msg').textContent = '● '.repeat(ok) + '○ '.repeat(3 - ok) + '　差一點點！看準綠色再按。'; } };
    $('.big').onclick = hit; setKey(k => { if (k === 'Enter' || k === ' ') hit(); });
  }
  function measure(f) {   // 量長度：魚嘴巴有時候不是對準 0
    const len = makeLen(f), n = Object.keys(O.log()).length, step = f[6] === 1 ? 1 : 5, from = n >= 2 && Math.random() < 0.55 ? (step === 1 ? ri(1, 4) : ri(1, 4) * 5) : 0, end = from + len;
    let opts = step === 1 ? near6(len, from ? [from, 1, 2, 3] : [1, 2, 3, 4]) : near6(len / 5, from ? [from / 5, 1, 2] : [1, 2, 3]).map(v => v * 5); const tried = new Set(), T0 = performance.now(); let over = false;
    if (from && !opts.includes(end)) { const k = opts.findIndex(v => v !== len); opts[k] = end; opts.sort((a, b) => a - b); }
    box(`${head()}<div class="q">釣到<b>${f[0]}</b>了！看看尺，牠有幾公分長？${ruler(f, len, from)}</div><div class="ops">${opts.map((o, k) => `<button data-k="${k}">${o} 公分</button>`).join('')}</div><div class="msg">${from ? '小心，魚的嘴巴不是對準 0 喔！' : ''}</div>`); bind(); $('[data-log]').remove();
    const pick = k => { const b = root().querySelector(`[data-k="${k}"]`); if (!b || over || tried.has(k)) return; tried.add(k); globalThis.LREC?.({ src: '潮汐港・🎣 釣魚', s: 'math', u: '量長度', q: `魚的嘴巴對準尺上的 ${from}，尾巴對到 ${end}，這條${f[0]}有幾公分長？`, a: len + ' 公分', p: opts[k] + ' 公分', ok: opts[k] === len, ms: performance.now() - T0, n: tried.size });
      if (opts[k] !== len) { b.classList.add('no'); ctx.tone(300, 200, 0.3, 'sine', 0.05); $('.msg').textContent = '🤔 再看一次：' + (from ? `嘴巴在 ${from}，尾巴在 ${end}。從 ${from} 到 ${end}，一共是多長？` : `嘴巴對準 0，尾巴對到哪一個數字？${step === 5 ? '兩個大數字的中間，是 5 公分的地方。' : ''}`); return; }
      over = true; b.classList.add('ok'); ctx.tone(523, 784, 0.3, 'triangle', 0.06); const first = tried.size === 1, isNew = !O.log()[f[0]], price = Math.round(f[7] * (0.7 + 0.6 * (len - f[4]) / Math.max(1, f[5] - f[4])) * (first ? 1.5 : 1)), r = O.onCatch(f[0], len, price);
      $('.msg').innerHTML = `${first ? '⭐ 一次就量對！' : '⭕ 量對了！'}${isNew ? '　📒 新的魚！' : ''}<br>${r}<br><span style="color:#bff0ff">💡 ${f[9]}</span>`; $('.msg').insertAdjacentHTML('afterend', '<button class="next">再釣一次 ▶</button>'); $('.next').onclick = () => home(); $('.next').scrollIntoView({ block: 'nearest' }); setKey(key => { if (key === 'Enter') home(); }); };
    root().querySelectorAll('[data-k]').forEach((b, k) => b.onclick = () => pick(k)); setKey(key => { const k = '123456'.indexOf(key); if (key && k >= 0) pick(k); });
  }
  home(); window.__FISH = { cast, reel, measure, home, alive: () => alive };
}
