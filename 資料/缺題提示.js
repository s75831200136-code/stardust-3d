// ════════ 題庫沒下載到時的提示（v431）：再試一次／先離開。不扣血、不扣錢、不判輸贏，也不拿 0% 的科目頂替 ════════
// 用法：const r = await bankTry(() => 取題函式, { leave: '先離開' }) → 取到就回傳結果；孩子選「先離開」→ null
import QE from './出題引擎.js';
const CSS = `#noBank{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:#050a20cc;font-family:"Microsoft JhengHei","PingFang TC",sans-serif}
#noBank .b{width:min(560px,90vw);box-sizing:border-box;padding:26px 24px;border-radius:20px;border:3px solid #c9a227;background:linear-gradient(#1c2a5e,#101a40);color:#fff;text-align:center;box-shadow:0 10px 40px #000a}
#noBank h3{margin:0 0 10px;font-size:25px;line-height:1.5;color:#ffe27a}#noBank p{margin:0 0 18px;font-size:19px;line-height:1.6;color:#dfe8ff}
#noBank button{font:bold 20px "Microsoft JhengHei","PingFang TC",sans-serif;padding:13px 26px;margin:4px 6px;border-radius:14px;border:2px solid #c9a227;background:#16204a;color:#fff;cursor:pointer}#noBank .go{background:linear-gradient(#ffd34a,#c98a10);color:#2a1800}#noBank button:disabled{opacity:.5}`;
// 連點或同時有兩個地方缺題：共用同一個提示、同一個回答，不會疊好幾層
let now = null;
function ask(msg, leave) {
  return now ||= new Promise(r => {
    if (!document.getElementById('nbCss')) { const s = document.createElement('style'); s.id = 'nbCss'; s.textContent = CSS; document.head.appendChild(s); }
    const el = document.createElement('div'); el.id = 'noBank';
    el.innerHTML = `<div class="b"><h3>📡 ${msg}</h3><p>現在沒有扣任何東西，也不算輸贏。</p><button class="go">🔄 再試一次</button><button class="lv">${leave}</button></div>`;
    document.body.appendChild(el); for (const t of ['click', 'pointerdown', 'touchstart']) el.addEventListener(t, x => x.stopPropagation());
    const end = v => { el.querySelectorAll('button').forEach(b => { b.disabled = true; }); if (v) { el.querySelector('.go').textContent = '下載中…'; QE.again(); } else el.remove(); now = null; r({ v, el }); };
    el.querySelector('.go').onclick = () => end(true); el.querySelector('.lv').onclick = () => end(false);
  });
}
export async function bankTry(fn, { leave = '先離開' } = {}) {
  let el = null;
  try {
    for (;;) {
      try { return await fn(); } catch (e) {
        if (!e?.nobank) throw e; console.warn(e.message); el?.remove();
        const a = await ask(e.message, leave); el = a.el; if (!a.v) return null;
      }
    }
  } finally { el?.remove(); }
}
export default bankTry;
