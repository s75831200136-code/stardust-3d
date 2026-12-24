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
    let asked = false; const ask = () => { if (asked) return; asked = true; const tried = new Set(); let over = false; $('.q').innerHTML = L.q;
      $('.ops').innerHTML = L.opts.map((o, i) => `<button data-k="${i}">${L.name ? L.name(o) : o + (L.unit || '')}</button>`).join('');
      const next = () => { r++; r < 3 ? round() : end(); };
      const pick = i => { const b = $(`[data-k="${i}"]`); if (!b || over || tried.has(i)) return; tried.add(i);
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
