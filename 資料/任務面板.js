// ════════ 任務小遊戲共用面板（2026-12-25 v343）：外框、按鈕、音效、「再玩一次」════════
// 草原任務.js、森林任務.js 共用。字級比照 v342：內文 23、標題 26；手機自動縮小
let AC = null, el = null, onKey = null, onShut = null, TT = [], LOCK = false;
export const audio = () => { try { AC ||= new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch { /* 沒聲音也能玩 */ } };
addEventListener('pointerdown', audio, { once: true }); addEventListener('keydown', audio, { once: true });
export const tone = (f0, f1, dur, type = 'triangle', vol = 0.06, t0 = 0) => { if (!AC || AC.state !== 'running') return; const t = AC.currentTime + t0, o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0005, t + dur); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + dur + 0.05); };
export const good = () => { tone(523, 523, 0.3); tone(659, 659, 0.3, 'triangle', 0.06, 0.12); tone(784, 784, 0.4, 'triangle', 0.06, 0.24); }, oops = () => tone(320, 240, 0.25, 'sine', 0.05), pip = () => tone(880, 990, 0.12, 'sine', 0.05);
export const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const later = (f, ms) => { const t = setTimeout(f, ms); TT.push(t); return t; };
const CSS = `
#qPan{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:#000a;z-index:200;font-family:"Microsoft JhengHei","PingFang TC",sans-serif;-webkit-user-select:none;user-select:none;touch-action:manipulation;color:#fff}
#qPan .bx{width:min(860px,95vw);max-height:95vh;overflow:auto;box-sizing:border-box;border:3px solid #c9a227;border-radius:18px;box-shadow:0 10px 40px #000a;padding:14px 20px 16px;background:linear-gradient(#2b4a6e,#12213a)}
#qPan .hd{display:flex;align-items:center;gap:12px;margin-bottom:8px}#qPan h2{flex:1;margin:0;color:#ffe27a;font-size:26px}#qPan .pg{color:#9ae8ff;font-size:20px;font-weight:bold}
#qPan button{font-family:inherit;font-weight:bold;cursor:pointer;touch-action:manipulation}
#qPan .x{min-height:46px;padding:8px 18px;border:2px solid #c9a227;border-radius:23px;background:transparent;color:#ffe27a;font-size:18px}
#qPan .q{background:#0004;border-radius:14px;padding:10px 16px;font-size:23px;line-height:1.55;text-align:center}#qPan .q b,#qPan .msg b{color:#ffe27a}
#qPan .msg{min-height:34px;text-align:center;font-size:21px;line-height:1.5;color:#ffe9b0;margin:8px 0 4px}#qPan .ft{text-align:center}
#qPan .go{display:inline-block;margin:6px;min-height:58px;padding:10px 32px;border:none;border-radius:29px;font-size:23px;background:linear-gradient(#ffe27a,#f0a020);color:#4a2a00}#qPan .go.b{background:#ffffff22;color:#ffe27a;border:2px solid #c9a227}#qPan .go:disabled{opacity:.4}
#qPan .ops{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:12px 0 4px}#qPan .ops button{min-height:62px;border:2px solid #ffffff44;border-radius:14px;background:#ffffff18;color:#fff;font-size:24px}#qPan .ops .no{opacity:.35}#qPan .ops .ok{background:#2f9e5a;border-color:#9affc0}
@media (max-width:600px),(max-height:520px){#qPan .bx{padding:8px 12px 10px}#qPan h2{font-size:20px}#qPan .q{font-size:17px;padding:6px 10px}#qPan .msg{font-size:16px;min-height:24px;margin:4px 0}#qPan .go{font-size:18px;min-height:46px;padding:8px 20px}#qPan .ops button{min-height:46px;font-size:19px}#qPan .x{font-size:15px;min-height:40px}}
`;
export const isOpen = () => !!el && el.style.display === 'flex';
export function shut() { if (!isOpen()) return; TT.forEach(clearTimeout); TT = []; onKey = null; el.style.display = 'none'; el.innerHTML = ''; const f = onShut; onShut = null; f?.(); }
// 打開面板；pause(true/false) 由地圖提供；回傳外框（自己往 .body 放東西）
export function open(title, { pause, page = '', key = null, shutCb = null, leave = '離開', lock = false, low = false } = {}) {   // lock：不能直接關掉；low：放在畫面下方、背景看得清楚（v394 村民考考你）
  if (!el) { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); el = document.createElement('div'); el.id = 'qPan'; document.body.appendChild(el);
    addEventListener('keydown', e => { if (!isOpen()) return; if (e.code === 'Escape') { if (!LOCK) shut(); } else onKey?.(e.key); e.stopImmediatePropagation(); }, true); }
  if (isOpen()) shut(); audio(); pause?.(true); onKey = key; LOCK = lock; onShut = () => { pause?.(false); shutCb?.(); };
  el.innerHTML = `<div class="bx"><div class="hd"><h2>${title}</h2><span class="pg">${page}</span>${lock ? '' : `<button class="x">${leave}</button>`}</div><div class="body"></div></div>`; el.style.display = 'flex'; el.style.alignItems = low ? 'flex-end' : ''; el.style.background = low ? '#0003' : ''; if (!lock) el.querySelector('.x').onclick = shut; return el.querySelector('.body');
}
// 問一個問題：按鈕清單 [[文字, 按了做什麼]]，第一個是主要按鈕
export function ask(title, text, btns, pause) { const b = open(title, { pause, leave: '關閉' }); b.innerHTML = `<div class="q">${text}</div><div class="ft" style="margin-top:12px">${btns.map((x, i) => `<button class="go${i ? ' b' : ''}">${x[0]}</button>`).join('')}</div>`; b.querySelectorAll('.go').forEach((e, i) => e.onclick = () => { shut(); btns[i][1]?.(); }); }
// 再玩一次的小獎勵：每個任務每天第一次 10 金幣
export const today = () => new Date().toLocaleDateString('sv');
export function replayGold(rp, k) { if (rp[k] === today()) return 0; rp[k] = today(); return 10; }
