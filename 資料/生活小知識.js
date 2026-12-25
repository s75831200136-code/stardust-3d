// ════════ 💡 生活小知識小遊戲（2026-12-25 v339）：先觀察 → 用簡單規則算 → 選答案 → 真實生活怎麼用 ════════
// 比照雷光高原「數雷聲」。每個 3 小題，數字每次隨機；答錯不處罰，帶著再算一次。題目即時產生，不進題庫。
// 地圖端呼叫 mount({...}) 就會擺好道具和互動點；星落鎮的望遠鏡直接呼叫 openTip('dipper', ctx)
import { TIPS, TIP_KEY, tipState } from './生活小知識資料.js';
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// 正確答案＋5 個錯的（先放「常見的算錯」，再補接近的數字）；由小排到大
export const six = (ans, traps = [], min = 1) => { const s = new Set([ans]); for (const v of [...traps, ...mix([1, -1, 2, -2, 3, -3]).map(d => ans + d), ans + 4, ans + 5, ans + 6]) { if (s.size >= 6) break; if (v >= min) s.add(v); } return [...s].sort((a, b) => a - b); };

let AC = null;
const audio = () => { try { AC ||= new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch { /* 沒有聲音也能玩，畫面會跳動 */ } };
const tone = (f0, f1, dur, type, vol, t0 = 0) => { if (!AC || AC.state !== 'running') return; const t = AC.currentTime + t0, o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0005, t + dur); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + dur + 0.05); };
const good = () => { tone(523, 523, 0.3, 'triangle', 0.07); tone(784, 784, 0.4, 'triangle', 0.07, 0.13); }, oops = () => tone(300, 200, 0.3, 'sine', 0.05);

const CSS = `
#sdTip{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:#000a;z-index:200;font-family:"Microsoft JhengHei","PingFang TC",sans-serif;touch-action:pan-y;-webkit-user-select:none;user-select:none}
#sdTip .bx{width:min(800px,95vw);max-height:95vh;overflow:auto;box-sizing:border-box;border:3px solid #c9a227;border-radius:18px;box-shadow:0 10px 40px #000a;color:#fff;padding:14px 20px;background:linear-gradient(#2b4a6e,#12213a)}
#sdTip .hd{display:flex;align-items:center;gap:10px;margin-bottom:8px}#sdTip .hd h2{flex:1;margin:0;color:#ffe27a;font-size:24px}#sdTip .pg{color:#9ae8ff;font-size:17px;font-weight:bold}
#sdTip button{font-family:inherit;font-weight:bold;cursor:pointer;touch-action:manipulation}
#sdTip .x{min-height:44px;padding:8px 16px;border:2px solid #c9a227;border-radius:22px;background:transparent;color:#ffe27a;font-size:16px}
#sdTip .q{background:#0004;border-radius:14px;padding:10px 16px;font-size:21px;line-height:1.55;text-align:center}#sdTip .q b,#sdTip .end b{color:#ffe27a}
#sdTip .sc{margin:10px auto;text-align:center;position:relative}#sdTip svg{max-width:100%;height:auto;display:block;margin:0 auto;border-radius:14px}
#sdTip .go{display:inline-block;margin:6px;min-height:54px;padding:10px 34px;border:none;border-radius:28px;font-size:21px;background:linear-gradient(#ffe27a,#f0a020);color:#4a2a00}
#sdTip .go.b{background:#ffffff22;color:#ffe27a;border:2px solid #c9a227;font-size:18px;padding:8px 22px}#sdTip .go:disabled{opacity:.4}
#sdTip .ops{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:10px 0 6px}
#sdTip .ops button{min-height:58px;padding:8px;border:2px solid #ffffff44;border-radius:14px;background:#ffffff18;color:#fff;font-size:20px;line-height:1.35}
#sdTip .ops button.no{opacity:.35;border-color:#ff8a7a}#sdTip .ops button.ok{background:#2f9e5a;border-color:#9affc0;opacity:1}
#sdTip .msg{min-height:30px;text-align:center;font-size:19px;line-height:1.5;color:#ffe9b0}#sdTip .ft{text-align:center}
#sdTip .end{font-size:20px;line-height:1.65}#sdTip .end div{background:#0004;border-radius:14px;padding:10px 16px;margin:8px 0}#sdTip .end i{font-style:normal;color:#9ae8ff;font-weight:bold;display:block}
#sdTip .tb{height:18px;border-radius:9px;background:#0006;overflow:hidden;margin:8px auto;max-width:520px}#sdTip .tb i{display:block;height:100%;width:0;background:#7ce8a0}
@keyframes tpHop{0%{transform:translateY(0) scale(1)}40%{transform:translateY(-9px) scale(1.06)}100%{transform:translateY(0) scale(1)}}
@media (max-width:560px){#sdTip .ops{grid-template-columns:repeat(2,1fr)}}
`;
let el = null, ctx = null, keyFn = null, T = [];
const $ = s => el.querySelector(s), later = (f, ms) => { const t = setTimeout(f, ms); T.push(t); return t; }, stopAll = () => { T.forEach(clearTimeout); T = []; };
export const isTipOpen = () => !!el && el.style.display === 'flex';
function shell() {
  if (el) return; const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
  el = document.createElement('div'); el.id = 'sdTip'; document.body.appendChild(el);
  addEventListener('keydown', e => { if (!isTipOpen()) return; if (e.code === 'Escape') close(); else keyFn?.(e.key); e.stopImmediatePropagation(); }, true);
}
function close() { stopAll(); keyFn = null; el.style.display = 'none'; el.innerHTML = ''; ctx.pause?.(false); }

// 開始一個小知識：GAMES[k](第幾題) → { lead 說明, scene(箱子, 完成觀察時呼叫 ask), q, opts, ans, unit, hint, replay }
export function openTip(k, c) {
  const tip = TIPS.find(t => t.k === k), make = GAMES[k]; if (!tip || !make) return;
  shell(); audio(); ctx = c; ctx.pause?.(true); el.style.display = 'flex'; let r = 0;
  const round = () => { stopAll(); keyFn = null; const L = make(r);
    el.innerHTML = `<div class="bx"><div class="hd"><h2>${tip.ic} ${tip.n}</h2><span class="pg">${r + 1} / 3</span><button class="x">離開</button></div><div class="q">${L.lead}</div><div class="sc"></div><div class="ops"></div><div class="msg"></div><div class="ft"></div></div>`; $('.x').onclick = close;
    let asked = false; const ask = () => { if (asked) return; asked = true; const tried = new Set(), t0 = performance.now(), nm = o => L.name ? L.name(o) : o + (L.unit || ''); let over = false; $('.q').innerHTML = L.q;
      $('.ops').innerHTML = L.opts.map((o, i) => `<button data-k="${i}">${L.name ? L.name(o) : o + (L.unit || '')}</button>`).join('');
      const next = () => { r++; r < 3 ? round() : end(); };
      const pick = i => { const b = $(`[data-k="${i}"]`); if (!b || over || tried.has(i)) return; tried.add(i); globalThis.LREC?.({ src: '生活小知識・' + tip.n, s: typeof L.ans === 'number' && !L.name ? 'math' : 'other', u: '生活小知識', q: L.q, a: nm(L.ans), p: nm(L.opts[i]), ok: L.opts[i] === L.ans, ms: performance.now() - t0, n: tried.size });
        if (L.opts[i] !== L.ans) { b.classList.add('no'); oops(); $('.msg').innerHTML = `🤔 沒關係，再算一次：${L.hint}`; L.help?.(); return; }
        over = true; b.classList.add('ok'); good(); $('.msg').innerHTML = `⭕ 答對了！${L.yes}`; L.won?.(); $('.ft').innerHTML = `<button class="go">${r < 2 ? '下一題 ▶' : '真實生活怎麼用？ ▶'}</button>`; $('.ft .go').onclick = next; $('.ft').scrollIntoView({ block: 'nearest' }); };
      el.querySelectorAll('[data-k]').forEach((b, i) => b.onclick = () => pick(i)); keyFn = key => { const i = '123456'.indexOf(key); if (key && i >= 0) pick(i); else if (key === 'Enter' && over) next(); };
      $('.ops').scrollIntoView({ block: 'nearest' }); };
    L.scene($('.sc'), ask); };
  const end = () => { stopAll(); keyFn = key => { if (key === 'Enter') close(); }; const st = tipState(), day = new Date().toLocaleDateString('sv'), o = st[k] || { n: 0 }, first = !o.n, gold = first ? 60 : o.d === day ? 0 : 10;
    st[k] = { n: o.n + 1, d: day }; try { localStorage.setItem(TIP_KEY, JSON.stringify(st)); } catch { /* 存不進去也能繼續玩 */ } if (gold) ctx.pay?.(gold); ctx.done?.();
    el.innerHTML = `<div class="bx"><div class="hd"><h2>💡 學會了：${tip.n}</h2></div><div class="end"><div><i>📏 怎麼算</i>${tip.rule}</div><div><i>🏡 真實生活怎麼用</i>${tip.use}</div><div><i>⚠️ 要記得</i>${tip.care}</div></div><div class="msg">${gold ? `💰 金幣 +${gold}　` : ''}${first ? '📖 收進冒險手冊的「💡 生活小知識」了！' : '複習完成！'}</div><div class="ft"><button class="go">回去冒險</button></div></div>`; $('.go').onclick = close; };
  round();
}

let windLast = -1, dipTurn = ri(0, 2);
const GAMES = {
  // ── 蟋蟀：8 秒叫 N 聲 → N＋5 度；第三題反過來，從溫度猜聲音 ──
  cricket(r) {
    const n = r === 0 ? ri(8, 11) : r === 1 ? ri(12, 16) : ri(9, 17), t = n + 5;
    const svg = `<svg viewBox="0 0 520 190" width="520"><rect width="520" height="190" fill="#1c3350"/><circle cx="450" cy="38" r="20" fill="#fff3c0"/><path d="M0 160 Q130 138 260 156 T520 150 V190 H0Z" fill="#2f6a3a"/><g stroke="#4f9a4a" stroke-width="5" stroke-linecap="round" fill="none"><path d="M70 164 Q74 120 62 96M84 164 Q90 130 104 112M420 160 Q424 122 410 98M436 160 Q444 130 458 116"/></g>
      <g class="ck" style="transform-origin:260px 130px"><path d="M300 128 L330 92 L346 146" fill="none" stroke="#3f7a2c" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="262" cy="126" rx="50" ry="20" fill="#6cb545"/><path d="M232 118 Q276 96 316 124 Q276 128 232 118Z" fill="#a8dc78"/><circle cx="212" cy="116" r="19" fill="#7cc653"/><circle cx="206" cy="112" r="5" fill="#152010"/><circle cx="204" cy="110" r="1.6" fill="#fff"/><path d="M200 122 Q206 128 213 124" stroke="#23401a" stroke-width="2.5" fill="none"/><path d="M204 100 Q184 70 150 72M212 98 Q204 62 176 48" stroke="#3f7a2c" stroke-width="3" fill="none"/><path d="M236 142 L230 160M262 146 L262 162M286 142 L294 160" stroke="#3f7a2c" stroke-width="5" stroke-linecap="round"/></g>
      <text class="nt" x="130" y="46" font-size="34" fill="#ffe27a" font-weight="bold" opacity="0">♪ 唧！</text></svg>`;
    const sing = (box, show, done) => { stopAll(); audio(); const bar = box.querySelector('.tb i'), ck = box.querySelector('.ck'), nt = box.querySelector('.nt'); bar.style.transition = 'none'; bar.style.width = '0'; bar.getBoundingClientRect(); bar.style.transition = 'width 8s linear'; bar.style.width = '100%';
      for (let i = 0; i < n; i++) later(() => { for (let j = 0; j < 3; j++) tone(4300, 4500, 0.045, 'square', 0.03, j * 0.055); ck.style.animation = 'none'; ck.getBoundingClientRect(); ck.style.animation = 'tpHop .26s'; nt.textContent = show ? `♪ ${i + 1}` : '♪ 唧！'; nt.setAttribute('opacity', 1); later(() => nt.setAttribute('opacity', 0), 200); }, 250 + i * (7500 / Math.max(1, n - 1)));
      later(done, 8100); };
    const listen = (box, ask) => { box.innerHTML = `${svg}<div class="tb"><i></i></div><button class="go">👂 開始聽（8 秒）</button>`; const b = box.querySelector('.go');
      b.onclick = () => { b.disabled = true; b.textContent = '🤫 數一數，叫了幾聲？'; sing(box, false, () => { b.disabled = false; b.textContent = '👂 再聽一次'; b.classList.add('b'); ask(); }); }; };
    if (r < 2) { let box = null; return { lead: '現在天氣大約幾度？<b>蟋蟀</b>可以告訴你！<br>按「開始聽」，數一數牠 <b>8 秒</b>叫了幾聲。', scene: (b, ask) => { box = b; listen(b, ask); },
      q: '你數到幾聲？<b>聲音的次數 ＋ 5</b>，大約就是攝氏幾度！<br>現在大約幾度？', opts: six(t, [n, t + 1, t - 1, n + 8]), ans: t, unit: ' 度', hint: `這次叫了 <b>${n}</b> 聲。${n} ＋ 5 ＝ ？`, help: () => { const g = box.querySelector('.go'); if (g) g.textContent = '👂 再聽一次（有數字）'; g.onclick = () => { g.disabled = true; sing(box, true, () => { g.disabled = false; }); }; }, yes: `${n} ＋ 5 ＝ ${t}，大約 ${t} 度。` }; }
    return { lead: `最後一題反過來想！<br>溫度計說，現在是 <b>${t} 度</b>。`, scene: (b, ask) => { b.innerHTML = `${svg}<div class="tb"><i></i></div>`; ask(); later(() => { b.querySelector('.nt').textContent = `🌡️ ${t} 度`; b.querySelector('.nt').setAttribute('opacity', 1); }, 50); },
      q: `溫度計說，現在是 <b>${t} 度</b>。<br>那麼這隻蟋蟀，8 秒大約會叫幾聲？`, opts: six(n, [t, t + 5, n + 1, n - 1]), ans: n, unit: ' 聲', hint: `次數 ＋ 5 ＝ ${t}，所以次數 ＝ ${t} － 5。`, yes: `${t} － 5 ＝ ${n}，大約叫 ${n} 聲。`, won: () => sing(el.querySelector('.sc'), true, () => {}) };
  },
  // ── 年輪：數圈數、找最寬的一圈、每 10 圈做記號 ──
  rings(r) {
    const n = r === 0 ? ri(7, 11) : r === 1 ? ri(8, 10) : ri(21, 34), wide = ri(3, n - 2), W = [...Array(n)].map((_, i) => r === 1 ? (i + 1 === wide ? 2.5 : 0.85 + Math.random() * 0.3) : 0.85 + Math.random() * 0.4), sum = W.reduce((a, b) => a + b), R = 138; let acc = 8; const rad = W.map(w => (acc += w / sum * (R - 8)));
    const draw = (upto = 0) => `<svg viewBox="0 0 360 320" width="${r === 2 ? 350 : 330}"><circle cx="180" cy="160" r="156" fill="#4a2f1a"/><circle cx="180" cy="160" r="${R + 7}" fill="#e8c48c"/>${rad.map((a, i) => { const ten = r === 2 && (i + 1) % 10 === 0; return `<circle cx="180" cy="160" r="${a.toFixed(1)}" fill="none" stroke="${i < upto ? '#ffe04a' : ten ? '#d8281e' : '#8a5426'}" stroke-width="${i === upto - 1 ? 4 : i < upto ? (r === 2 ? 1.8 : 3.4) : ten ? 3.4 : r === 2 ? 1.5 : 3}"/>`; }).reverse().join('')}<circle cx="180" cy="160" r="3" fill="#6a3c18"/>${upto ? `<text x="180" y="${(160 - rad[upto - 1] - 3).toFixed(1)}" font-size="22" font-weight="bold" text-anchor="middle" fill="#fff" stroke="#3a1a04" stroke-width="5" paint-order="stroke">${upto}</text>` : ''}</svg>`;
    let box = null; const count = to => { stopAll(); for (let i = 1; i <= to; i++) later(() => { box.querySelector('.pic').innerHTML = draw(i); tone(500 + i * 18, 520 + i * 18, 0.12, 'triangle', 0.05); }, i * (r === 2 ? 200 : 480)); };
    const scene = to => (b, ask) => { box = b; b.innerHTML = `<div class="pic">${draw()}</div><button class="go b">☝️ 幫我一圈一圈數</button>`; b.querySelector('.go').onclick = () => { audio(); count(to); }; later(ask, r === 0 ? 2600 : 300); };
    if (r === 0) return { lead: '這是一棵老樹的樹幹切片。<br>從正中間開始，往外數一數<b>深色的圈</b>。', scene: scene(n), q: '一圈淺色加一圈深色，大約是<b>一年</b>。<br>這棵樹大約活了幾年？（最外面深咖啡色的是樹皮，不算）', opts: six(n, [n + 1, n - 1, n * 2]), ans: n, unit: ' 年', hint: '從中間往外，一圈一圈慢慢數。看，圈圈亮起來了！', help: () => count(n), yes: `${n} 圈，大約 ${n} 年。` };
    if (r === 1) return { lead: '圈圈有寬有窄。找找看，<b>最寬</b>的是哪裡？', scene: scene(wide), q: '圈圈越寬，表示樹幹那一年長得比較粗。<br>從中間往外數，樹在<b>第幾年</b>長得最多？', opts: six(wide, [n + 1 - wide, wide + 1, wide - 1]).filter(v => v), ans: wide, name: o => `第 ${o} 年`, hint: '先找到最寬的淺色地方，再從中間數到它外面的深色圈。', help: () => count(wide), yes: `第 ${wide} 年長得最多，那年的雨水和陽光可能剛剛好。` };
    const a = Math.floor(n / 10), b = n % 10; return { lead: '這棵樹更老，圈圈好多！', scene: scene(n), q: `每數完 <b>10 圈</b>，就畫一條<b>紅線</b>。<br>先數紅線，再數最後一條紅線外面的圈。大約幾年？`, opts: six(n, [n + 10, n - 10, a + b, n + 1, n - 1].filter(v => v > 0)), ans: n, unit: ' 年', hint: `有 <b>${a}</b> 條紅線，就是 ${a} 個十。外面還有 <b>${b}</b> 圈。`, help: () => count(n), yes: `${a} 個十，再加 ${b}，大約 ${n} 年。` };
  },
  // ── 風力：看煙、樹葉、旗子、小樹，猜大約幾級風（蒲福風級）；第三題再加上預報 ──
  wind(r) {
    const n = r === 2 ? [2, 3, 4][ri(0, 2)] : (windLast = mix([0, 2, 3, 4, 5, 6].filter(v => v !== windLast))[0]), add = ri(2, 4);
    const S = n === 0 ? 0 : 3.2 - n * 0.35, fly = n >= 3, an = (nm, d, extra = '') => `style="animation:${nm} ${d.toFixed(2)}s ease-in-out infinite${extra}"`;
    const css = `<style>@keyframes wSmoke{0%{transform:translateY(0);opacity:.9}100%{transform:translateY(-84px);opacity:0}}@keyframes wLeaf{0%,100%{transform:translate(0,0)}50%{transform:translate(4px,-3px)}}@keyframes wFlag{0%,100%{transform:skewY(-5deg)}50%{transform:skewY(7deg)}}@keyframes wDroop{0%,100%{transform:rotate(0)}50%{transform:rotate(-7deg)}}@keyframes wSway{0%,100%{transform:rotate(3deg)}50%{transform:rotate(15deg)}}@keyframes wBig{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(9deg)}}@keyframes wPaper{0%{transform:translate(-90px,20px) rotate(0)}50%{transform:translate(280px,-60px) rotate(260deg)}100%{transform:translate(660px,0) rotate(560deg)}}@keyframes wUmb{0%,100%{transform:rotate(16deg)}50%{transform:rotate(34deg)}}</style>`;
    const leaves = (cx, cy, R, m, c) => [...Array(m)].map((_, i) => { const a = i * 2.4, q = R * Math.sqrt((i + 0.5) / m); return `<circle cx="${(cx + Math.cos(a) * q).toFixed(0)}" cy="${(cy + Math.sin(a) * q * 0.85).toFixed(0)}" r="${(R * 0.34).toFixed(0)}" fill="${c[i % 3]}" ${n >= 2 ? an('wLeaf', n === 2 ? 1.1 : 0.5, `;animation-delay:-${(i * 0.17).toFixed(2)}s`) : ''}/>`; }).join('');
    const tilt = [0, 0, 32, 55, 68, 76, 82][n];
    const svg = `<svg viewBox="0 0 640 250" width="600">${css}<rect width="640" height="250" fill="${n >= 5 ? '#8fa6b8' : '#8fd0f0'}"/><rect y="200" width="640" height="50" fill="#6cb04a"/>
      <g transform="rotate(${tilt} 78 122)">${[0, 1, 2, 3, 4].map(i => `<circle cx="78" cy="118" r="${9 + i}" fill="#f4f4f4" style="animation:wSmoke 3s linear infinite;animation-delay:-${i * 0.6}s"/>`).join('')}</g>
      <rect x="69" y="120" width="18" height="34" fill="#9a5a3a"/><path d="M26 164 L78 130 L130 164Z" fill="#c8503a"/><rect x="38" y="162" width="80" height="44" fill="#f0dcb0"/><rect x="68" y="176" width="20" height="30" fill="#8a5a2a"/>
      <rect x="196" y="66" width="6" height="140" fill="#7a5230"/>${fly ? `<path d="M202 70 Q226 60 250 71 T296 70 V104 Q272 113 248 103 T202 104Z" fill="#e84a4a" ${an('wFlag', S * 0.42, ';transform-origin:202px 87px')}/>` : `<path d="M202 70 Q214 74 215 90 L212 132 Q207 124 202 126Z" fill="#e84a4a" ${n === 2 ? an('wDroop', 1.7, ';transform-origin:202px 70px') : ''}/>`}
      <g ${n >= 5 ? an('wSway', 0.9, ';transform-origin:356px 206px') : ''}><rect x="351" y="146" width="9" height="60" fill="#7a5230"/>${leaves(356, 126, 32, 12, ['#4f9a3a', '#66b848', '#3f8430'])}</g>
      <rect x="494" y="120" width="26" height="88" fill="#6a4424"/><g ${n >= 6 ? an('wBig', 1.1, ';transform-origin:507px 140px') : ''}><path d="M507 140 L450 88 M507 136 L566 82" stroke="#6a4424" stroke-width="13" stroke-linecap="round"/>${leaves(507, 76, 66, 22, ['#3f8a34', '#57a542', '#2f7228'])}</g>
      <g transform="translate(428 150)"><circle cx="0" cy="8" r="11" fill="#ffd9b0"/><path d="M-11 6 Q-8 -8 4 -6 Q13 -4 11 5Z" fill="#4a2f1a"/><rect x="-9" y="19" width="18" height="25" rx="5" fill="#3a7ad8"/><path d="M-5 44 V56 M5 44 V56" stroke="#2a3a5a" stroke-width="5"/>${n >= 6 ? `<g ${an('wUmb', 0.7, ';transform-origin:10px 28px')}><path d="M10 28 V-18" stroke="#444" stroke-width="3"/><path d="M-20 -16 Q10 -50 40 -16Z" fill="#ffb43a"/></g>` : ''}</g>
      ${n >= 4 ? [0, 1, 2, 3].map(i => `<rect x="0" y="${130 + i * 18}" width="15" height="11" fill="#fff" stroke="#bbb" style="transform-box:fill-box;transform-origin:center;animation:wPaper ${(5.4 - n * 0.55).toFixed(1)}s linear infinite;animation-delay:-${i * 0.9}s"/>`).join('') + `<g fill="#d8b878" opacity=".75">${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="0" cy="${188 + (i % 3) * 8}" r="${3 + i % 3}" style="animation:wPaper 3s linear infinite;animation-delay:-${i * 0.5}s"/>`).join('')}</g>` : ''}</svg>`;
    const D = { 0: '煙直直往上', 2: '臉上有風，樹葉沙沙響', 3: '樹葉動不停，小旗飄開', 4: '灰塵和小紙片飛起來', 5: '有葉子的小樹在搖擺', 6: '大樹枝搖動，撐傘很難' }, find = '從大的風往回找：大樹枝在搖嗎？小樹在搖嗎？紙片在飛嗎？小旗飄開了嗎？';
    if (r < 2) return { lead: '風有幾級？不用機器，用<b>眼睛</b>就能猜！', scene: (b, ask) => { b.innerHTML = svg; ask(); }, q: '仔細看<b>煙、小旗、樹葉、小樹、大樹枝</b>。<br>現在大約是幾級風？', opts: [0, 2, 3, 4, 5, 6], ans: n, name: o => `<span>${o} 級<br><small style="font-size:16px;font-weight:normal">${D[o]}</small></span>`, hint: find, yes: `${D[n]}，大約是 ${n} 級風。` };
    return { lead: '', scene: (b, ask) => { b.innerHTML = `${svg}<div style="font-size:16px;line-height:1.6;color:#cfe8ff;margin-top:6px">${[0, 2, 3, 4, 5, 6].map(k => `<span style="display:inline-block;margin:0 8px"><b style="color:#ffe27a">${k} 級</b> ${D[k]}</span>`).join('')}</div>`; ask(); },
      q: `先看圖，現在大約幾級風？<br>氣象預報說，晚上會再增加 <b>${add} 級</b>。晚上大約是幾級？`, opts: six(n + add, [n, add, n + add + 1, n + add - 1]), ans: n + add, unit: ' 級', hint: `現在「${D[n]}」，是 <b>${n}</b> 級。${n} ＋ ${add} ＝ ？`, yes: `${n} ＋ ${add} ＝ ${n + add}，大約 ${n + add} 級。` };
  },
  // ── 影子量高塔：自己的影子和身高一樣長時，塔的影子多長，塔就大約多高 ──
  shadow(r) {
    const N = r === 0 ? ri(12, 24) : r === 1 ? ri(3, 7) * 5 : ri(8, 20), G = [3, 4, 6, 9, 12]; let at = r === 2 ? 4 : r === 0 ? 0 : 4, box = null;
    const draw = ruler => { const g = G[at], k = g / 6, u = 9, tx = 270, gy = 200, h = 130, end = tx + h * k, sx = 28 + at * 6, sy = 32 + at * 16, m = h / N; let rl = '';
      if (ruler && r === 0) { for (let i = 0; i <= N + 2; i++) rl += `<path d="M${(tx + i * m).toFixed(1)} 208 v${i % 5 ? 7 : 14}" stroke="#fff" stroke-width="${i % 5 ? 1.2 : 2.4}"/>${i % 5 ? '' : `<text x="${(tx + i * m).toFixed(1)}" y="240" font-size="17" font-weight="bold" text-anchor="middle" fill="#fff">${i}</text>`}`; rl += `<path d="M${tx} 208 H${(tx + (N + 2) * m).toFixed(1)}" stroke="#fff" stroke-width="2"/><text x="${(tx + (N + 2) * m + 12).toFixed(0)}" y="240" font-size="16" fill="#fff">公尺</text>`; }
      if (ruler && r === 1) for (let i = 0; i < N / 5; i++) rl += `<rect x="${(tx + i * 5 * m).toFixed(1)}" y="208" width="${(5 * m).toFixed(1)}" height="14" fill="${i % 2 ? '#fff' : '#ff8a4a'}" stroke="#333"/>`;
      if (ruler && r === 2) rl += `<path d="M${tx} 214 H${end}" stroke="#ffe27a" stroke-width="3"/><path d="M${tx} 207 v14 M${end} 207 v14" stroke="#ffe27a" stroke-width="3"/><text x="${(tx + end) / 2}" y="240" font-size="19" font-weight="bold" text-anchor="middle" fill="#fff">${N * 2} 公尺</text>`;
      return `<svg viewBox="0 0 640 250" width="600"><rect width="640" height="250" fill="#8fd0f0"/><rect y="${gy}" width="640" height="50" fill="#b89a5e"/><circle cx="${sx}" cy="${sy}" r="19" fill="#ffd84a" stroke="#fff3b0" stroke-width="5"/>
      <rect x="110" y="${gy}" width="${g * u}" height="6" fill="#3a3020"/>${[...Array(g)].map((_, i) => `<rect x="${110 + i * u}" y="${gy + 9}" width="${u - 1}" height="9" fill="${i < 6 ? '#7ce8ff' : '#ff9a7a'}"/>`).join('')}${[...Array(6)].map((_, i) => `<rect x="88" y="${gy - (i + 1) * u}" width="8" height="${u - 1}" fill="#7ce8ff"/>`).join('')}
      <circle cx="110" cy="${gy - 46}" r="8" fill="#ffd9b0"/><path d="M102 ${gy - 47} Q104 ${gy - 57} 112 ${gy - 54} Q119 ${gy - 53} 118 ${gy - 46}Z" fill="#2a4ab8"/><rect x="103" y="${gy - 38}" width="14" height="21" rx="4" fill="#2a5ac8"/><path d="M107 ${gy - 18} V${gy} M113 ${gy - 18} V${gy}" stroke="#4a3020" stroke-width="5"/><path d="M110 ${gy - 54} L${110 + g * u} ${gy}" stroke="#fff6" stroke-width="2" stroke-dasharray="5 5"/>
      <rect x="${tx}" y="${gy}" width="${h * k}" height="7" fill="#3a3020"/><path d="M${tx} ${gy - h} L${tx + 11} ${gy - h + 24} L${tx + 17} ${gy} H${tx - 17} L${tx - 11} ${gy - h + 24}Z" fill="#a8a0c0" stroke="#4a4468" stroke-width="3"/><path d="M${tx - 12} ${gy - 82} H${tx + 12} M${tx - 14} ${gy - 46} H${tx + 14}" stroke="#4a4468" stroke-width="2.5"/><circle cx="${tx}" cy="${gy - 100}" r="5" fill="#ffe27a"/><path d="M${tx} ${gy - h} L${end} ${gy}" stroke="#fff6" stroke-width="2" stroke-dasharray="7 6"/>${rl}</svg>`; };
    const scene = (b, ask) => { box = b; if (r === 2) { b.innerHTML = draw(true); ask(); return; }
      const paint = () => { b.innerHTML = `${draw(false)}<div><button class="go b" data-d="-1" ${at === 0 ? 'disabled' : ''}>☀️ 太陽高一點</button><button class="go b" data-d="1" ${at === 4 ? 'disabled' : ''}>🌅 太陽低一點</button></div>`; b.querySelectorAll('[data-d]').forEach(q => q.onclick = () => { at += +q.dataset.d; tone(500 + at * 60, 520 + at * 60, 0.12, 'triangle', 0.05); if (G[at] === 6) { b.innerHTML = draw(true); good(); ask(); } else paint(); }); }; paint(); };
    const lead = '你的身高是 <b>6 格</b>。按按鈕移動太陽，<br>等到你的<b>影子也剛好 6 格</b>，就可以量塔了！';
    if (r === 0) return { lead, scene, q: '現在，你的影子和身高<b>一樣長</b>！<br>這時候，塔的影子也和塔<b>一樣長</b>。看尺，塔大約多高？', opts: six(N, [N + 1, N - 1, N + 5, N - 5]), ans: N, unit: ' 公尺', hint: '看影子的尖端對到尺上的哪裡？長的刻度是 5 公尺，短的刻度是 1 公尺。', yes: `影子 ${N} 公尺，塔大約也是 ${N} 公尺高。` };
    if (r === 1) return { lead, scene, q: '影子和身高一樣長了！這次用繩子量塔的影子，<br><b>一段繩子是 5 公尺</b>。塔大約多高？', opts: six(N, [N / 5, N + 5, N - 5, N / 5 + 5, N + 10]), ans: N, unit: ' 公尺', hint: `數一數，影子下面有 <b>${N / 5}</b> 段繩子，一段 5 公尺。`, yes: `${N / 5} × 5 ＝ ${N}，塔大約 ${N} 公尺高。` };
    return { lead: '', scene, q: `太陽比較低，你的影子有 12 格，是<b>身高的 2 倍</b>。<br>塔的影子也是塔的 2 倍，有 <b>${N * 2} 公尺</b>。塔大約多高？`, opts: six(N, [N * 2, N * 4, N + 2, N * 2 - 2]), ans: N, unit: ' 公尺', hint: `哪一個數字的 2 倍是 ${N * 2}？把 ${N * 2} 平分成 2 份。`, yes: `${N} × 2 ＝ ${N * 2}，塔大約 ${N} 公尺高。` };
  },
  // ── 雞蛋浮起來：一匙一匙加鹽，數到第幾匙蛋才浮 ──
  egg(r) {
    const need = r === 0 ? ri(4, 8) : ri(5, 9), a = ri(1, need - 2), cups = ri(2, 3);
    const draw = s => { const up = s >= need, stand = s === need - 1; return `<svg viewBox="0 0 520 230" width="500"><rect width="520" height="230" fill="#24466a"/><rect y="196" width="520" height="34" fill="#8a5a30"/>
      <path d="M176 26 L190 198 H330 L344 26Z" fill="#dff4ff22"/><path d="M181 62 L191 194 H329 L339 62Z" fill="${s ? '#8fd0e8' : '#7cc4f0'}"/><path d="M181 62 H339" stroke="#e8fbff" stroke-width="4"/><g fill="#fff" opacity=".75">${[...Array(Math.min(40, s * 5))].map((_, i) => `<circle cx="${198 + (i * 47) % 124}" cy="${80 + (i * 31) % 108}" r="2"/>`).join('')}</g>
      <g style="transition:transform 1s;transform:translate(260px,${up ? 66 : stand ? 160 : 168}px) rotate(${up || stand ? 0 : 82}deg)"><path d="M0 -34 C20 -34 27 -4 27 7 A27 25 0 0 1 -27 7 C-27 -4 -20 -34 0 -34Z" fill="#fff4e0" stroke="#d8b890" stroke-width="2.5"/></g>
      <path d="M176 26 L190 198 H330 L344 26" fill="none" stroke="#f4fcff" stroke-width="6" stroke-linejoin="round"/><path d="M400 130 Q392 196 404 200 H474 Q486 196 478 130 Q440 116 400 130Z" fill="#e0c898"/><path d="M402 132 Q440 100 476 132 Q440 146 402 132Z" fill="#fff"/><text x="439" y="178" font-size="26" font-weight="bold" text-anchor="middle" fill="#6a4420">鹽</text></svg>`; };
    const egg = (box, s) => { const t = document.createElement('div'); t.innerHTML = draw(s); const o = box.querySelector('svg'), n = t.firstChild; if (!o) { box.querySelector('.pic').append(n); return; } const g0 = o.querySelector('g[style]'), g1 = n.querySelector('g[style]'), to = g1.style.transform; g1.style.transform = g0.style.transform; o.replaceWith(n); g1.getBoundingClientRect(); g1.style.transform = to; };
    if (r === 0) { let box = null; const play = (b, ask, show) => { let s = 0; b.innerHTML = '<div class="pic"></div><button class="go">🥄 加一匙鹽，攪一攪</button>'; egg(b, 0); const g = b.querySelector('.go'); g.onclick = () => { if (s >= need) { play(b, ask, true); return; } s++; g.disabled = true; tone(1500, 1900, 0.12, 'sine', 0.04); egg(b, s); $('.msg').innerHTML = s >= need ? '🥚 蛋浮起來了！' : s === need - 1 ? '👀 咦？蛋站起來了！' : show ? `第 ${s} 匙` : '蛋還在杯子底下。'; if (show && s >= need) $('.msg').innerHTML = `🥚 第 ${s} 匙，蛋浮起來了！`; later(() => { g.disabled = false; if (s >= need) { g.textContent = '🔄 再做一次'; g.classList.add('b'); ask(); } }, 650); }; };
      return { lead: '這是<b>淡水</b>，新鮮的生雞蛋沉在底下。<br>一匙一匙加鹽，<b>數一數</b>第幾匙蛋才浮起來！', scene: (b, ask) => { box = b; play(b, ask, false); }, q: '水變得很鹹，蛋就浮起來了！<br>你一共加了<b>幾匙鹽</b>？', opts: six(need, [need - 1, need + 1]), ans: need, unit: ' 匙', hint: '忘記了嗎？按「再做一次」，這次會幫你數。', yes: `加到第 ${need} 匙，蛋才浮起來。` }; }
    const st = s => (b, ask) => { b.innerHTML = '<div class="pic"></div>'; egg(b, s); ask(); };
    if (r === 1) return { lead: '', scene: st(a), q: `另一顆蛋，要加到 <b>${need} 匙</b>鹽才會浮起來。<br>現在已經加了 <b>${a} 匙</b>，還要再加幾匙？`, opts: six(need - a, [need, a, need + a]), ans: need - a, unit: ' 匙', hint: `${a} 匙，再加幾匙會變成 ${need} 匙？算算看 ${need} － ${a}。`, yes: `${need} － ${a} ＝ ${need - a}，再加 ${need - a} 匙。`, won: () => egg(el.querySelector('.sc'), need) };
    return { lead: '', scene: st(need), q: `<b>1 杯</b>水加 <b>${need} 匙</b>鹽，蛋會浮起來。<br>換成 <b>${cups} 杯</b>水，要一樣鹹，大約要幾匙鹽？`, opts: six(need * cups, [need, need + cups, need * cups + need, need * cups - need]), ans: need * cups, unit: ' 匙', hint: `每一杯都要 ${need} 匙，有 ${cups} 杯，就是 ${cups} 個 ${need}。`, yes: `${need} × ${cups} ＝ ${need * cups}，大約 ${need * cups} 匙。` };
  },
  // ── 北斗七星找北方：星星位置是真的（赤經赤緯換算）；每次轉到不一樣的角度 ──
  dipper(r) {
    const lst = 165 - [-48, -8, 34][(dipTurn = (dipTurn + ri(1, 2)) % 3)] + ri(-6, 6), px = 230, py = 232, U = 5.1, pos = ([ra, dec]) => { const a = (ra - lst) * Math.PI / 180, d = (90 - dec) * U; return [px + d * Math.sin(a), py - d * Math.cos(a)]; };
    const D = [['天樞', 165.9, 61.75], ['天璇', 165.5, 56.4], ['天璣', 178.5, 53.7], ['天權', 183.9, 57], ['玉衡', 193.5, 56], ['開陽', 201, 54.9], ['搖光', 206.9, 49.3]].map(([n, ...p]) => [n, ...pos(p)]), pole = pos([38, 89.26]);
    const others = [[211.1, 64.4], [222.7, 74.2], [246, 61.5], [127.6, 60.7], [73.5, 66.3], [354.8, 77.6], [230.2, 71.8]].map(pos).filter(([x, y]) => x > 16 && x < 444 && y > 14 && y < 300).slice(0, 5), C = mix([pole, ...others]), at = C.indexOf(pole), L = 'ABCDEF', dx = D[0][1] - D[1][1], dy = D[0][2] - D[1][2];
    let on = [], step = 0, bx = null, asked = false; const bg = [...Array(70)].map(() => `<circle cx="${ri(0, 460)}" cy="${ri(0, 318)}" r="${(0.5 + Math.random() * 0.8).toFixed(1)}" fill="#fff" opacity=".5"/>`).join('');
    const draw = (end = false) => `<svg viewBox="0 0 460 330" width="${Math.min(500, innerHeight * 0.58)}"><rect width="460" height="330" fill="#0b1436"/>${bg}<path d="M0 330 V312 Q90 298 170 312 T330 310 T460 306 V330Z" fill="#04070f"/>
      <path d="M${D.slice(0, 4).map(s => s[1].toFixed(0) + ' ' + s[2].toFixed(0)).join('L')}Z M${D.slice(3).map(s => s[1].toFixed(0) + ' ' + s[2].toFixed(0)).join('L')}" fill="none" stroke="#9ae8ff88" stroke-width="2"/>${step ? `<path d="M${D[0][1]} ${D[0][2]} l${dx * step} ${dy * step}" stroke="#ffe27a" stroke-width="2.5" stroke-dasharray="6 5"/>${[...Array(step)].map((_, i) => `<circle cx="${D[0][1] + dx * (i + 1)}" cy="${D[0][2] + dy * (i + 1)}" r="3" fill="#ffe27a"/><text x="${D[0][1] + dx * (i + 1) + 8}" y="${D[0][2] + dy * (i + 1) - 5}" font-size="14" font-weight="bold" fill="#ffe27a">${i + 1}</text>`).join('')}` : ''}
      ${D.map(([, x, y], i) => `<g data-s="${i}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="17" fill="transparent"/><circle cx="${x}" cy="${y}" r="${on.includes(i) ? 8 : 5.5}" fill="${on.includes(i) ? '#ffe27a' : '#fff'}"/></g>`).join('')}
      ${asked || end ? C.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5" fill="${end && i === at ? '#ffe27a' : '#dfe8ff'}"/><text x="${x - 9}" y="${y + 22}" font-size="17" font-weight="bold" text-anchor="middle" fill="${end && i === at ? '#ffe27a' : '#ffb46a'}">${end && i === at ? '北極星' : r === 0 ? L[i] : ''}</text>`).join('') : C.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#dfe8ff"/>`).join('')}${end ? `<text x="${pole[0]}" y="324" font-size="17" font-weight="bold" text-anchor="middle" fill="#ffe27a">⬇ 北方</text>` : ''}</svg>`;
    const scene = (b, ask) => { bx = b; const paint = () => { b.innerHTML = draw(step >= 5 && r > 0) + (on.length === 2 && step < 5 ? '<button class="go">➡️ 往外延長一格</button>' : ''); const g = b.querySelector('.go'); if (g) g.onclick = () => { step++; tone(500 + step * 70, 520 + step * 70, 0.14, 'triangle', 0.05); $('.msg').textContent = `延長 ${step} 格`; if (step >= 5) { asked = true; $('.msg').textContent = ''; ask(); } paint(); };
        if (on.length < 2) b.querySelectorAll('[data-s]').forEach(q => q.onclick = () => { const i = +q.dataset.s; if (on.includes(i)) return; if (i > 1) { oops(); $('.msg').textContent = i > 3 ? '🤔 那是湯匙的把手。找裝湯那一頭，最外面的兩顆！' : '🤔 很接近！這顆靠近把手，要找離把手最遠的兩顆。'; return; } on.push(i); tone(660, 880, 0.2, 'triangle', 0.05); $('.msg').textContent = on.length === 2 ? '⭐ 就是這兩顆！從勺底那顆，往勺口那顆的方向延長。' : '對了！還有一顆。'; paint(); }); }; paint(); };
    const lead = '北斗七星像一支大<b>湯匙</b>。<br>點一點湯匙<b>離把手最遠</b>的兩顆星！', far = () => { bx.innerHTML = draw(true); };
    if (r === 0) return { lead, scene, q: '延長 5 格，附近那顆亮亮的星，就是<b>北極星</b>！<br>它是哪一顆？', opts: [...Array(C.length).keys()], ans: at, name: i => `${L[i]} 星`, hint: '看黃色的線，走到第 5 格的旁邊，哪一顆星最近？', yes: '找到北極星了！面向它，就是大約的北方。', won: far };
    if (r === 1) { const [w, d, h] = [['右手邊', '東方', '面向北方時，右手邊是太陽升起的那一邊。'], ['左手邊', '西方', '面向北方時，左手邊是太陽下山的那一邊。'], ['背後', '南方', '北方的正對面是哪裡？']][ri(0, 2)]; return { lead: `北斗七星會慢慢轉，今天的樣子不一樣了。<br>再點一次湯匙<b>離把手最遠</b>的兩顆星！`, scene, q: `找到北極星了！你面向它，就是面向<b>北方</b>。<br>這時候，你的<b>${w}</b>是哪一個方向？`, opts: ['東方', '西方', '南方', '北方', '東北方', '西南方'], ans: d, name: o => o, hint: h, yes: `面向北方，${w}就是${d}。` }; }
    const c = ri(2, 6); on = [0, 1]; return { lead: '', scene: (b, ask) => { bx = b; b.innerHTML = draw(); ask(); }, q: `在星空圖上，黃色的兩顆星相距 <b>${c} 公分</b>。<br>北極星大約在它的 <b>5 倍</b>遠。從<b>勺口那顆星</b>開始，要往外量大約幾公分？`, opts: six(c * 5, [c + 5, c * 4, c * 6, c * 5 + 5]), ans: c * 5, unit: ' 公分', hint: `${c} 公分的 5 倍，就是 5 個 ${c}。`, yes: `${c} × 5 ＝ ${c * 5}，大約 ${c * 5} 公分。`, won: () => { step = 5; far(); } };
  },
};

// 地圖：擺道具＋互動點。m：{ k, x, z, THREE, scene, loader, EXTRA, H, free, others, solid, label, toast, pay, pause }
export function mount(m) {
  const tip = TIPS.find(t => t.k === m.k); if (!tip) return null; let P = null;
  // 從指定位置往外找：空地，而且離其他互動點 6 公尺以上（免得按鈕搶來搶去）
  const O = m.others(); for (let r = 0; r <= 24 && !P; r += 1.5) for (let i = 0; i < 16 && !P; i++) { const a = i / 16 * Math.PI * 2, x = m.x + Math.sin(a) * r, z = m.z + Math.cos(a) * r; if (m.free(x, z, 1.6) && O.every(o => Math.hypot(o.x - x, o.z - z) > 6)) P = [x, z]; }
  const [x, z] = P || [m.x, m.z], y = m.H(x, z), g = new m.THREE.Group(); g.position.set(x, y - 0.04, z); g.rotation.y = Math.atan2(m.x - x, m.z - z) + (m.ry || 0); m.scene.add(g); m.solid(x, z, 0.8);
  m.loader.loadAsync(new URL(`../模型/生活小知識/${tip.model}.glb`, import.meta.url).href).then(gl => { const o = gl.scene, b = new m.THREE.Box3().setFromObject(o), s = tip.h / (b.max.y - b.min.y); o.scale.setScalar(s); o.position.set(-(b.min.x + b.max.x) / 2 * s, -b.min.y * s, -(b.min.z + b.max.z) / 2 * s); o.traverse(q => { if (q.isMesh) { q.castShadow = false; q.receiveShadow = false; } }); g.add(o); }).catch(() => {});
  m.label('💡', x, y + tip.h + 0.7, z, '#ffe27a', 0.7);
  setInterval(() => { if (document.hidden) return; const d = m.where ? Math.hypot(m.where().x - x, m.where().z - z) : 0; g.visible = d < 60; }, 500);   // 走遠就不畫，省效能
  m.EXTRA.push({ x, z, r: 2.8, txt: `${tip.ic} ${tip.n}`, ok: () => true, act: () => openTip(m.k, m) });
  return { x, z, g };
}
