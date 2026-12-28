// ════════ 市集・小麥：賣材料換金幣、買星星餅乾 ════════
// 材料背包和鍛造坊共用（stardust3d-craft-v1 的 bag）；金幣用 window.__G；餅乾放進共用背包（資料/背包.js）
import { POTIONS, potions, addPotion } from '../資料/背包.js';
import { DROP_TABLE, BOSS_DROPS, CRAFT_SAVE_KEY } from '../資料/材料掉落.js';
import { RECIPES } from '../資料/合成配方.js'; import { gearOf } from '../資料/合成裝備.js';
import { itemIcon } from '../資料/道具圖示.js';   // 道具圖示（程式畫的 SVG）

const G = window.__G;
const { NPCS, P, toast, TICKS } = G;

// 收購價：依材料階級；首領掉的稀有材料（合成要用）不收
const TIER = {}; for (const list of Object.values(DROP_TABLE)) for (const [n, t] of list) TIER[n] = Math.max(TIER[n] ?? 0, t);
const BOSS_ONLY = new Set(Object.values(BOSS_DROPS).flat().map(([n]) => n).filter(n => TIER[n] == null)); BOSS_ONLY.add('傳說之印');
const MOON = new Set(['月露', ...RECIPES.filter(r => r.night).map(r => r.out)]); for (const n of MOON) BOSS_ONLY.add(n);   // v420：月露和月露做的東西不收
const PRICE = [6, 15, 35];
const COST = {}; for (const r of RECIPES) COST[r.out] ??= r.need;
const priceOf = n => TIER[n] != null ? PRICE[TIER[n]] : COST[n] ? Math.min(35, COST[n].reduce((a, [m, q]) => a + priceOf(m) * q, 0)) : 35;   // v414：自己合成的東西，賣價不超過材料的總價
const readBag = () => { try { return JSON.parse(localStorage.getItem(CRAFT_SAVE_KEY)) || {}; } catch { return {}; } };
const writeBag = S => { try { localStorage.setItem(CRAFT_SAVE_KEY, JSON.stringify(S)); } catch {} };

const css = document.createElement('style');
css.textContent = `
.pshop.market .box{background:linear-gradient(#6a4a1a,#3e2a10)}
.pshop .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px;margin-top:6px}
.pshop .mat{display:flex;align-items:center;gap:8px;background:#ffffff12;border:1px solid #ffffff2a;border-radius:12px;padding:8px 10px}
.pshop .mat .mi{width:34px;height:34px;flex:none;margin-right:-2px}.pshop .mat .mi svg{width:100%;height:100%;filter:drop-shadow(0 2px 3px #0006)}
.pshop .mat .n{flex:1;font-size:15.5px}.pshop .mat .n small{display:block;color:#ffe9b0;font-size:13px}
.pshop .mat{flex-wrap:wrap}.pshop .mat button[data-sellall]{background:linear-gradient(#bff0a0,#5cb030);color:#1a3a00}
.pshop .mat button{padding:6px 12px;border:none;border-radius:16px;font-weight:bold;font-size:14.5px;cursor:pointer;background:linear-gradient(#ffe27a,#f0a020);color:#4a2a00}
.pshop .mat.keep{opacity:.6}.pshop .mat.keep button{background:#556;color:#aab;cursor:default}
.pshop h3{margin:14px 0 4px;color:#ffe27a;font-size:18px}
.pshop .empty{color:#e8d8b0;font-size:15px;padding:8px 2px}
`;
document.head.appendChild(css);
const el = document.createElement('div'); el.className = 'pshop market'; document.body.appendChild(el);
const LINES = ['歡迎光臨！今天的星星餅乾剛出爐喔！', '打魔物撿到的材料，用不到就賣給我吧！', '首領身上掉的寶貝我可不收，那要留給岩爺打裝備喔。', '餅乾雖然小小一片，肚子餓的時候最有用！'];

let shown = [];
function render(msg) {
  const g = G.getGold(), bag = readBag().bag || {}, have = potions();
  for (const n in bag) if (bag[n] > 0 && !shown.includes(n)) shown.push(n);
  const mats = shown.map(n => [n, bag[n] | 0]), y = el.querySelector('.box')?.scrollTop | 0;   // v440：賣完的格子先留著，連按才不會賣到別的東西
  const cookie = POTIONS.find(p => p.id === 'cookie');
  el.innerHTML = `<div class="box"><span class="gold">💰 ${g}</span><h2>🌾 星落市集</h2>
    <div class="say">小麥：「${msg || LINES[Math.floor(Math.random() * LINES.length)]}」</div>
    <h3>🛒 買東西</h3>
    <div class="row"><div class="ic">${itemIcon(cookie.name, 64)}</div><div class="t"><b>${cookie.name}</b><span class="own">背包裡 ${have.cookie} 片</span>
      <div class="d">${cookie.desc}・戰鬥中使用</div><div class="l">${cookie.lore}</div></div>
      <button class="buy" data-buy="cookie" ${g < cookie.price ? 'disabled' : ''}>💰 ${cookie.price}</button></div>
    <h3>💰 賣材料</h3>
    ${mats.length ? `<div class="grid">${mats.map(([n, q]) => !q ? `<div class="mat keep"><div class="mi">${itemIcon(n, 40)}</div><div class="n">${n}<small>賣完了</small></div><button disabled>沒有了</button></div>` : gearOf(n) ? `<div class="mat keep"><div class="mi">${itemIcon(n, 40)}</div><div class="n">${n} ×${q}<small>自己打造的裝備，不收購</small></div><button disabled>留著</button></div>` : BOSS_ONLY.has(n)
      ? `<div class="mat keep"><div class="mi">${itemIcon(n, 40)}</div><div class="n">${n} ×${q}<small>${MOON.has(n) ? '月光的寶物，不收購' : '首領的寶物，不收購'}</small></div><button disabled>留著</button></div>`
      : `<div class="mat"><div class="mi">${itemIcon(n, 40)}</div><div class="n">${n} ×${q}<small>一個 💰 ${priceOf(n)}</small></div><button data-sell="${n}">賣 1 個</button>${q > 1 ? `<button data-sellall="${n}">全部賣（💰 ${priceOf(n) * q}）</button>` : ''}</div>`).join('')}</div>`
      : '<div class="empty">背包裡還沒有材料。去草原、森林打魔物，就會掉材料喔！</div>'}
    <button class="close">離開（Esc）</button></div>`;
  el.querySelector('.box').scrollTop = y;
}
el.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) { if (e.target === el) close(); return; }
  if (b.classList.contains('close')) return close();
  if (b.dataset.buy === 'cookie') {
    const c = POTIONS.find(p => p.id === 'cookie'); if (G.getGold() < c.price) return render('金幣不夠喔……賣一點材料就有了！');
    G.addGold(-c.price); const n = addPotion('cookie', 1); toast(`🍪 買了一片星星餅乾（共 ${n} 片）`); render('熱呼呼的，趁熱帶走吧！');
  }
  const all = b.dataset.sellall;   // 2026-12-23：一次賣掉同一種材料
  if (all) {
    const S = readBag(), q = S.bag?.[all] || 0; if (!(q > 0) || BOSS_ONLY.has(all) || gearOf(all)) return;
    delete S.bag[all]; writeBag(S); G.addGold(priceOf(all) * q);
    toast(`💰 賣出${all} ×${q}，+${priceOf(all) * q} 金幣`); return render(`${q} 個${all}全部收下了，謝謝你！`);
  }
  const n = b.dataset.sell;
  if (n) {
    const S = readBag(); if (!S.bag || !(S.bag[n] > 0) || BOSS_ONLY.has(n) || gearOf(n)) return;
    S.bag[n]--; if (!S.bag[n]) delete S.bag[n]; writeBag(S); G.addGold(priceOf(n));
    toast(`💰 賣出${n}，+${priceOf(n)} 金幣`); render(`${n}收下了，謝謝你！`);
  }
});

let isOpen = false, wheat = null;
function open() { isOpen = true; shown = []; render(); el.style.display = 'flex'; }
function close() { isOpen = false; el.style.display = 'none'; }
addEventListener('keydown', e => { if (isOpen && e.code === 'Escape') { close(); e.stopImmediatePropagation(); } }, true);
TICKS.push(() => { if (isOpen && wheat && Math.hypot(wheat.x - P.x, wheat.z - P.z) > 6) close(); });
(function hook(n = 0) {
  wheat = NPCS.find(q => q.name === '市集・小麥');
  if (!wheat) { if (n < 50) setTimeout(() => hook(n + 1), 200); return; }
  wheat.btn = '🌾 市集'; wheat.act = open;
})();
window.__MARKET = { open };   // 測試用
