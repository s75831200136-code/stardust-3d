// ════════ 🎒 背包按鈕（v381，yi 指定）：每張地圖、每座城鎮都有；點開才載入 背包內容.js ════════
// 由 星門傳送.js 的 mount() 一起掛上。只放按鈕、紅點、開關；戰鬥、對話、過場時跟星門傳送一起藏起來
import { busy } from './星門傳送.js';
import { owned, seen, markOld } from './背包清單.js';
let panel = null, C = null;
export const isOpen = () => !!panel && panel.style.display === 'flex';
const CSS = `#bpBtn{position:fixed;z-index:42;left:12px;top:120px;min-height:44px;padding:6px 14px;border-radius:14px;border:2px solid #c9a227;background:linear-gradient(#6a4420f2,#40260ef2);color:#ffe27a;font:bold 18px "Microsoft JhengHei","PingFang TC",sans-serif;cursor:pointer;white-space:nowrap;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
#bpBtn:active{transform:scale(.96)}#bpBtn.new::after{content:"";position:absolute;right:-6px;top:-6px;width:16px;height:16px;box-sizing:border-box;border-radius:50%;background:#e02020;border:2px solid #fff}`;
export function mount(here) {
  if (document.getElementById('bpBtn')) return;
  markOld();   // 舊存檔第一次更新：已經有的東西不算新的
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const btn = document.createElement('button'); btn.id = 'bpBtn'; btn.textContent = '🎒 背包'; btn.title = '背包（I）'; document.body.appendChild(btn);
  panel = document.createElement('div'); panel.id = 'bagPanel'; panel.style.display = 'none'; document.body.appendChild(panel);
  let loading = false;
  const hold = v => { if (window.__PAUSE) window.__PAUSE(v); else window.__MIRP = v ? 1 : 0; };   // 野外、石語城、潮汐港有暫停；星落鎮、鏡之湖借用「面板開著」的記號
  const open = async t => { if (isOpen() || loading || busy() || window.__MIRP) return; loading = true;
    try { C ||= await import('./背包內容.js'); if (busy()) return; C.show(panel, close, t); panel.style.display = 'flex'; hold(true);
      for (const code of ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight', 'Space']) dispatchEvent(new KeyboardEvent('keyup', { code })); }   // 放開正在按的方向鍵，關掉後不會自己走
    catch (e) { console.warn('背包', e); } finally { loading = false; } };
  const close = () => { if (!isOpen()) return; panel.style.display = 'none'; panel.innerHTML = ''; hold(false); dot(); };
  btn.addEventListener('click', e => { e.stopPropagation(); open(); });
  panel.addEventListener('click', e => { if (e.target === panel) close(); });
  addEventListener('keydown', e => { if (isOpen()) { if (e.code === 'Escape' || e.code === 'KeyI') close(); e.stopImmediatePropagation(); if (e.code === 'Space') e.preventDefault(); return; }
    if (e.code === 'KeyI' && !e.repeat && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName)) open(); }, true);
  const dot = () => { const s = seen(); btn.classList.toggle('new', owned().some(x => !s[x.k])); };
  // 位置：接在「📖 冒險手冊」右邊；會碰到右邊的小地圖或星門傳送（手機直拿）就改放到手冊下面
  const R = id => { const e = document.getElementById(id), r = e?.getBoundingClientRect(); return r && r.width && r.height ? r : null; };
  const place = () => { const hide = !isOpen() && (busy() || window.__MIRP); btn.style.display = hide ? 'none' : ''; if (hide) return;
    const b = R('bookBtn'), w = btn.offsetWidth, h = btn.offsetHeight; if (!b) return;
    let x = b.right + 10, y = Math.max(6, b.top + b.height / 2 - h / 2);
    const hit = r => r && x < r.right + 6 && x + w > r.left - 6 && y < r.bottom + 6 && y + h > r.top - 6;
    if (x + w > innerWidth - 8 || hit(R('mini')) || hit(R('sgBtn'))) { x = b.left; y = b.bottom + 8; }
    btn.style.left = Math.round(x) + 'px'; btn.style.top = Math.round(y) + 'px'; };
  place(); dot(); setInterval(place, 300); setInterval(() => { if (!busy()) dot(); }, 4000); addEventListener('resize', place);
  window.__BAG = { open, close, isOpen, here };
}
