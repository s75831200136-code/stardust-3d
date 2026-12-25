// ════════ 潮汐港的支線小遊戲（2026-12-24 v322）：貨物平衡、燈塔暗號、三國海圖、船鐘、航海羅盤 ════════
import { open, close, box, root, setKey, setClose, mix, near6, ri } from './外框.js';
const $ = s => root().querySelector(s);
const end = (title, line) => { setKey(null); box(`<div class="hd"><h2>${title}</h2></div><div class="q">${line}</div><button class="next">回到潮汐港</button>`); $('.next').onclick = close; };

// ── 貨物剛剛好：左邊、右邊要一樣重，船才不會歪（3 回合）──
export const makeCargo = r => { for (;;) { const L = [ri(12, 30 + r * 8), ri(11, 25 + r * 8)], R = r < 2 ? [ri(12, 40)] : [ri(10, 25), ri(10, 25)], a = L[0] + L[1], b = R.reduce((x, y) => x + y), need = a - b; if (a < 100 && need >= 8 && need <= 60) return { L, R, a, b, need }; } };
function shipSvg(L, R, tilt) {
  const crate = (n, x, y) => `<g transform="translate(${x} ${y})"><rect width="54" height="42" rx="4" fill="#c88a48" stroke="#5a3414" stroke-width="3"/><path d="M0 12H54M0 30H54" stroke="#8a5a28" stroke-width="2"/><text x="27" y="29" font-size="21" font-weight="bold" text-anchor="middle" fill="#fff" stroke="#3a1a04" stroke-width="4" paint-order="stroke">${n}</text></g>`;
  const col = (a, x0, d) => a.map((n, i) => crate(n, x0 + d * (i % 2) * 58, 92 - Math.floor(i / 2) * 44)).join('');
  return `<svg viewBox="0 0 520 230" width="520"><rect y="170" width="520" height="60" rx="8" fill="#2a8ab8"/><g transform="rotate(${tilt} 260 165)"><rect x="255" y="20" width="10" height="116" fill="#7a4a22"/><path d="M265 24 L330 60 L265 80Z" fill="#ffe27a"/><path d="M90 134 H430 L392 196 H128Z" fill="#8a4a22" stroke="#3a1a08" stroke-width="4"/><path d="M96 148 H424" stroke="#ffd98a" stroke-width="5"/>${col(L, 186, -1)}${col(R, 280, 1)}</g><path d="M0 184 Q32 172 65 184 T130 184 T195 184 T260 184 T325 184 T390 184 T455 184 T520 184 V230 H0Z" fill="#1a6a98" opacity=".85"/></svg>`;
}
export function openCargo(ctx, done) {
  open(ctx); let r = 0;
  const round = () => { const c = makeCargo(r), opts = near6(c.need), tried = new Set(), t0 = performance.now(); let over = false, tk = 0; const tilt = d => Math.max(-14, Math.min(14, -d / 2.5));
    box(`<div class="hd"><h2>📦 貨物剛剛好</h2><span class="pg">${r + 1} / 3</span><button class="sm" data-x>離開</button></div><div class="q"><span id="shp">${shipSvg(c.L, c.R, tilt(c.need))}</span><br>右邊再放一個幾公斤的箱子，兩邊就<b>一樣重</b>？</div><div class="ops">${opts.map((o, k) => `<button data-k="${k}">📦 ${o} 公斤</button>`).join('')}</div><div class="msg"></div>`); $('[data-x]').onclick = close;
    const pick = k => { const b = $(`[data-k="${k}"]`); if (!b || over || tried.has(k)) return; tried.add(k); globalThis.LREC?.({ src: '潮汐港・📦 貨物剛剛好', s: 'math', u: '加減應用', q: `左邊有 ${c.L.join(' ＋ ')} 公斤，右邊有 ${c.R.join(' ＋ ')} 公斤。右邊再放幾公斤，兩邊就一樣重？`, a: c.need + ' 公斤', p: opts[k] + ' 公斤', ok: opts[k] === c.need, ms: performance.now() - t0, n: tried.size }); const d = c.need - opts[k], me = ++tk; $('#shp').innerHTML = shipSvg(c.L, [...c.R, opts[k]], tilt(d));
      if (d) { b.classList.add('no'); ctx.tone(300, 200, 0.3, 'sine', 0.05); $('.msg').textContent = `${d > 0 ? '左邊還是比較重！' : '哎呀，換右邊太重了！'}　左邊是 ${c.L.join(' + ')}，右邊已經有 ${c.R.join(' + ')}。`; setTimeout(() => { if (!over && me === tk && $('#shp')) $('#shp').innerHTML = shipSvg(c.L, c.R, tilt(c.need)); }, 1400); return; }
      over = true; b.classList.add('ok'); ctx.tone(523, 784, 0.3, 'triangle', 0.06); $('.msg').textContent = `⭐ 平平穩穩！兩邊都是 ${c.a} 公斤。`; $('.msg').insertAdjacentHTML('afterend', `<button class="next">${r < 2 ? '下一艘 ▶' : '出港 ▶'}</button>`);
      const nx = () => { r++; if (r < 3) round(); else end('📦 貨物剛剛好', `三艘船都裝好了，可以安心出海！<br>${done()}`); }; $('.next').onclick = nx; $('.next').scrollIntoView({ block: 'nearest' }); setKey(key => { if (key === 'Enter') nx(); }); };
    root().querySelectorAll('[data-k]').forEach((b, k) => b.onclick = () => pick(k)); setKey(key => { const k = '123456'.indexOf(key); if (key && k >= 0) pick(k); }); };
  round();
}

// ── 燈塔的暗號：記住燈光的長短，照著打回去。第三關是真的求救信號 SOS ──
export function openLight(ctx, done) {
  open(ctx); let r = 0, T = [], seq = [], at = 0, playing = false, hint = false; const clear = () => { T.forEach(clearTimeout); T = []; }; setClose(clear);
  const make = n => { for (;;) { const s = Array.from({ length: n }, () => ri(0, 1)); if (s.includes(0) && s.includes(1)) return s; } }, SEQ = [make(3), make(5), [0, 0, 0, 1, 1, 1, 0, 0, 0]], dot = s => s ? '▬' : '●';
  const lamp = on => $('.lamp')?.classList.toggle('on', on), show = () => { $('#ans').textContent = seq.map((s, i) => i < at ? dot(s) : '＿').join(' '); };
  const play = () => { clear(); playing = true; at = 0; show(); $('.msg').textContent = '👀 仔細看……'; let t = 700;
    seq.forEach((s, i) => { const d = s ? 950 : 320; T.push(setTimeout(() => { lamp(true); ctx.tone(s ? 440 : 660, s ? 440 : 660, d / 1000, 'sine', 0.05); if (hint) $('#ans').textContent = seq.map((q, j) => j <= i ? dot(q) : '＿').join(' '); }, t), setTimeout(() => lamp(false), t + d)); t += d + (r === 2 && i % 3 === 2 ? 900 : 480); });
    T.push(setTimeout(() => { playing = false; show(); $('.msg').textContent = '換你了！照一樣的順序按。'; }, t)); };
  const round = () => { seq = SEQ[r]; at = 0; hint = false; box(`<div class="hd"><h2>💡 燈塔的暗號</h2><span class="pg">${r + 1} / 3</span><button class="sm" data-re>👀 再看一次</button><button class="sm" data-x>離開</button></div><div class="q">${r === 2 ? '這一次有 9 個！別怕，<b>三個三個</b>一起記。' : '燈會短短地亮，或長長地亮。記住順序！'}<div class="lamp"></div><span id="ans" style="font-size:26px;letter-spacing:4px"></span></div><div class="msg"></div><div class="two"><button class="big" data-s="0">● 短</button><button class="big" data-s="1">▬ 長</button></div>`);
    $('[data-x]').onclick = close; $('[data-re]').onclick = play; root().querySelectorAll('[data-s]').forEach(b => b.onclick = () => press(+b.dataset.s)); setKey(k => { if (k === '1') press(0); if (k === '2') press(1); }); play(); };
  const press = s => { if (playing || at >= seq.length) return; ctx.tone(s ? 440 : 660, s ? 440 : 660, s ? 0.4 : 0.15, 'sine', 0.05); lamp(true); T.push(setTimeout(() => lamp(false), s ? 380 : 160));
    if (s !== seq[at] || at === seq.length - 1) globalThis.LREC?.({ src: '潮汐港・💡 燈塔的暗號', u: '記憶順序', q: `記住燈光的長短，照順序打出來（第 ${r + 1} 關）`, a: seq.map(dot).join(' '), p: [...seq.slice(0, at), s].map(dot).join(' '), ok: s === seq[at] }); if (s !== seq[at]) { playing = true; hint = true; $('.msg').textContent = '🤔 這裡不太一樣，我們再看一次。這次會把記號寫下來。'; T.push(setTimeout(play, 1500)); return; }
    at++; show(); if (at < seq.length) return; ctx.tone(523, 784, 0.35, 'triangle', 0.06); setKey(null); r++; if (r < 3) { $('.msg').textContent = '⭐ 對了！下一個暗號……'; T.push(setTimeout(round, 1300)); }
    else T.push(setTimeout(() => end('💡 燈塔的暗號', `<b>● ● ●　▬ ▬ ▬　● ● ●</b><br>這是全世界都看得懂的求救信號「<b>SOS</b>」！<br>船遇到危險的時候，就用燈光打這個暗號，看到的人會趕快來幫忙。<br>${done()}`), 900)); };
  round();
}

// ── 三國的海圖：三條線索合起來，6 個地方只剩 1 個 ──
export const PLACES6 = [['鯨歌海', '西邊', '沒有島', '很深'], ['綠藻海', '西邊', '沒有島', '很淺'], ['雙子島', '東邊', '有兩座島', '很深'], ['月牙灣', '東邊', '有一座島', '很淺'], ['霧燈礁', '東邊', '沒有島', '很淺'], ['深藍海溝', '東邊', '沒有島', '很深']];
export const CLUES = ['❄️ 雪國：「它掉在燈塔的一邊，早上的太陽也從<b>那一邊</b>升起來。」', '🏜️ 沙漠國：「它掉下去的地方，<b>一塊陸地也沒有</b>。」', '⚓ 潮汐港：「漁夫的繩子放了又放，<b>碰不到海底</b>。」'];
export function openChart(ctx, bits, done) {
  open(ctx); const list = mix(PLACES6), n = [0, 1, 2].filter(i => bits & (1 << i)).length;
  box(`<div class="hd"><h2>🗺️ 三國的海圖</h2><button class="sm" data-x>離開</button></div><div class="q" style="font-size:18px;text-align:left">${CLUES.map((c, i) => bits & (1 << i) ? c : '❔ 還有一條線索沒問到……').join('<br>')}</div><div class="cards">${list.map((p, k) => `<button data-k="${k}"><b>${p[0]}</b><br>在燈塔的${p[1]}<br>${p[2]}・海水${p[3]}</button>`).join('')}</div><div class="msg">${n < 3 ? '線索還不夠，先去問問雪國使者、交易商巴魯和港務長海晴。' : '星核掉在哪裡？三條線索都要符合喔！'}</div>`); $('[data-x]').onclick = close; if (n < 3) return;
  root().querySelectorAll('[data-k]').forEach((b, k) => b.onclick = () => { const p = list[k]; if (b.classList.contains('no')) return; const bad = p[1] !== '東邊' ? '太陽是從哪一邊升起來的呢？再看看雪國的線索。' : p[2] !== '沒有島' ? '這裡有島，跟沙漠國說的不一樣。' : p[3] !== '很深' ? '這裡的水很淺，繩子一下子就碰到海底了。' : ''; globalThis.LREC?.({ src: '潮汐港・🗺️ 三國的海圖', u: '線索推理', q: '星核掉在哪裡？' + CLUES.join(' '), a: '深藍海溝', p: p[0], ok: !bad });
    if (bad) { b.classList.add('no'); ctx.tone(300, 200, 0.3, 'sine', 0.05); $('.msg').textContent = '🤔 ' + bad; return; } ctx.tone(523, 1047, 0.5, 'triangle', 0.06); end('🗺️ 三國的海圖', `找到了！就是<b>深藍海溝</b>！<br>三個王國各有一條線索，要合在一起，才看得到答案。<br>${done()}`); });
}

// ── 船鐘：每過半小時多敲一下 ──
export const BELLS = [['早上 9 點', 2], ['早上 10 點半', 5], ['早上 11 點半', 7]];
export function openBell(ctx, opened, done) {
  open(ctx); let r = 0, n = 0; const dong = () => { ctx.tone(880, 860, 0.9, 'sine', 0.07); ctx.tone(1760, 1740, 0.5, 'sine', 0.02); };
  const draw = (m = '') => { box(`<div class="hd"><h2>🔔 老船鐘</h2>${opened ? '' : `<span class="pg">${r + 1} / 3</span>`}<button class="sm" data-x>離開</button></div><div class="q" style="font-size:18px;text-align:left">鐘上刻著：「早上 <b>8 點半</b>敲 <b>1</b> 下，<b>9 點</b>敲 <b>2</b> 下，<b>9 點半</b>敲 <b>3</b> 下……每過半小時，就多敲一下。」</div><div class="q" style="margin-top:8px">${opened ? '想敲就敲吧！噹～' : `現在是<b>${BELLS[r][0]}</b>，要敲幾下？`}<br><span style="font-size:30px">${'🔔'.repeat(n) || '　'}</span></div><div class="msg">${m}</div><div class="two"><button class="big" data-d>噹！敲一下</button>${opened ? '' : '<button class="big" data-ok>敲完了</button>'}</div>`);
    $('[data-x]').onclick = close; $('[data-d]').onclick = hit; const o = $('[data-ok]'); if (o) o.onclick = ok; };
  const hit = () => { if (n >= 12) n = 0; n++; dong(); draw(); }, ok = () => { globalThis.LREC?.({ src: '潮汐港・🔔 老船鐘', s: 'math', u: '時間', q: `早上 8 點半敲 1 下，每過半小時多敲一下。${BELLS[r][0]}要敲幾下？`, a: BELLS[r][1] + ' 下', p: n + ' 下', ok: n === BELLS[r][1] }); if (n !== BELLS[r][1]) { ctx.tone(300, 200, 0.3, 'sine', 0.05); n = 0; return draw('🤔 好像不對。從 8 點半開始，半小時、半小時慢慢數。'); } ctx.tone(523, 784, 0.3, 'triangle', 0.06); r++; n = 0; if (r >= 3) { close(); done(); } else draw('⭐ 對了！'); };
  draw(); setKey(k => { if (k === ' ') hit(); if (k === 'Enter' && !opened) ok(); });
}

// ── 航海：畫面下方的羅盤海圖（遊戲不暫停，船在後面開）──
export const DIR = ['北', '東北', '東', '東南', '南', '西南', '西', '西北'];
const SCSS = `#hbSail{position:fixed;inset:0;z-index:200;display:none;font-family:"Microsoft JhengHei","PingFang TC",sans-serif;color:#fff;touch-action:none}
#hbSail .p{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);width:min(860px,96vw);box-sizing:border-box;display:flex;gap:14px;align-items:center;background:#0c2338e6;border:3px solid #c9a227;border-radius:18px;padding:12px 16px}
#hbSail .p svg{flex:none;width:170px;height:170px}#hbSail .r{flex:1}#hbSail .t{font-size:18px;line-height:1.5}#hbSail .t b{color:#ffe27a}#hbSail .o{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}
#hbSail button{font:bold 19px "Microsoft JhengHei",sans-serif;min-height:52px;border:2px solid #ffffff44;border-radius:14px;background:#ffffff1c;color:#fff;cursor:pointer}#hbSail button.no{opacity:.35;border-color:#ff8a7a}#hbSail .q{position:absolute;left:50%;transform:translateX(-50%);top:14px;padding:0 18px;border-color:#c9a227;color:#ffe27a;background:#0c2338cc}
@media (max-width:620px){#hbSail .p svg{width:110px;height:110px}#hbSail .t{font-size:16px}#hbSail button{font-size:16px}}`;
let S = null, SK = null;
export function sailUI(ctx, quit) {
  if (!S) { const s = document.createElement('style'); s.textContent = SCSS; document.head.appendChild(s); S = document.createElement('div'); S.id = 'hbSail'; document.body.appendChild(S);
    addEventListener('keydown', e => { if (S.style.display !== 'block') return; SK?.(e.key); e.stopImmediatePropagation(); }, true); for (const ev of ['pointerdown', 'pointermove', 'touchstart', 'wheel']) S.addEventListener(ev, e => e.stopPropagation(), { passive: true }); }
  S.style.display = 'block';
  const put = (h, svg = '') => { S.innerHTML = `<button class="q">回港口</button><div class="p">${svg}<div class="r">${h}</div></div>`; S.querySelector('.q').onclick = quit; };
  const map = (from, to) => { const p = k => { const a = k * Math.PI / 4; return [Math.sin(a), -Math.cos(a)]; }, [tx, ty] = p(to);
    return `<svg viewBox="-100 -100 200 200"><circle r="97" fill="#f0dfb0" stroke="#8a5a20" stroke-width="5"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(k => { const [x, y] = p(k), L = k % 2 ? 46 : 66; return `<path d="M${x * L} ${y * L} L${y * 9} ${-x * 9} L${-y * 9} ${x * 9}Z" fill="${k ? '#9ab8c8' : '#e0a020'}" opacity="${k ? 0.6 : 1}"/>`; }).join('')}<text y="-72" font-size="22" font-weight="bold" text-anchor="middle" fill="#b06a00">北</text>
      <path d="M${tx * 24} ${ty * 24} L${tx * 56} ${ty * 56}" stroke="#c03a2a" stroke-width="5" stroke-dasharray="7 6"/><text x="${tx * 72 + (to ? 0 : 26)}" y="${ty * 72 + 11}" font-size="32" text-anchor="middle" fill="#c03a2a">★</text><g transform="rotate(${from * 45})"><path d="M0 -20 L11 8 L0 16 L-11 8Z" fill="#1a4a7a" stroke="#fff" stroke-width="2"/></g></svg>`; };
  return {
    say: t => { SK = null; put(`<div class="t">🧔 老鬍子：「${t}」</div>`); },
    ask: (from, to, line) => new Promise(res => { const o = [to], rest = mix([0, 1, 2, 3, 4, 5, 6, 7].filter(k => k !== to)); while (o.length < 6) o.push(rest.pop()); o.sort((a, b) => a - b); const tried = new Set(), t0 = performance.now();
      put(`<div class="t">🧔 老鬍子：「${line}」<br>紅色星星在小船的<b>哪一個方向</b>？</div><div class="o">${o.map((k, i) => `<button data-k="${i}">${DIR[k]}</button>`).join('')}</div>`, map(from, to));
      const pick = i => { const b = S.querySelector(`[data-k="${i}"]`); if (!b || tried.has(i)) return; tried.add(i); globalThis.LREC?.({ src: '潮汐港・⛵ 航海', u: '方向', q: '海圖上，紅色星星在小船的哪一個方向？', a: DIR[to], p: DIR[o[i]], ok: o[i] === to, ms: performance.now() - t0, n: tried.size }); if (o[i] !== to) { b.classList.add('no'); ctx.tone(300, 200, 0.3, 'sine', 0.05); S.querySelector('.t').innerHTML = '🧔 老鬍子：「再看一次！金色尖角是<b>北</b>，北的對面是南。面對北邊，右手邊是東，左手邊是西。兩個方向的中間，就合起來唸。」'; return; } SK = null; ctx.tone(523, 784, 0.3, 'triangle', 0.06); res(tried.size === 1); };
      S.querySelectorAll('[data-k]').forEach((b, i) => b.onclick = () => pick(i)); SK = k => { const i = '123456'.indexOf(k); if (k && i >= 0) pick(i); }; }),
    close: () => { SK = null; S.style.display = 'none'; S.innerHTML = ''; } };
}
