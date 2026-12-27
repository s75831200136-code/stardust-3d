// ════════ 藥水店（薄荷）＋星眠旅店：買藥水、付金幣住宿回滿 HP ════════
// 金幣用主程式的 window.__G（getGold／addGold，存在 stardust3d-progress-v1）；藥水、血量存在共用背包（資料/背包.js）
import { POTIONS, INN_PRICE, potions, addPotion, hpFrac, setHpFrac } from '../資料/背包.js';
import { openSwap, swapLeft } from './道具交換.js';   // v395
import { itemIcon } from '../資料/道具圖示.js';   // 道具圖示（程式畫的 SVG）

const G = window.__G;
export const sellP = p => Math.floor(p.price / 2);   // 賣回：半價（2026-12-23，yi 定案要能賣回）
const { NPCS, P, toast, TICKS } = G;

const css = document.createElement('style');
css.textContent = `
.pshop{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:#0008;z-index:200;font-family:'Microsoft JhengHei','PingFang TC',sans-serif}
.pshop .box{width:min(620px,94vw);max-height:88vh;overflow:auto;border:3px solid #c9a227;border-radius:18px;box-shadow:0 10px 40px #000a;color:#fff;padding:18px 20px}
.pshop.potion .box{background:linear-gradient(#1f5a48,#143a30)}
.pshop.inn .box{background:linear-gradient(#3a2a5c,#221838)}
.pshop h2{margin:0 0 4px;color:#ffe27a;font-size:24px;letter-spacing:2px}
.pshop .say{color:#d8f5e8;font-size:15.5px;margin-bottom:10px;min-height:22px}
.pshop .gold{float:right;color:#ffe27a;font-weight:bold;font-size:18px}
.pshop .row{display:flex;align-items:center;gap:14px;background:#ffffff12;border:1px solid #ffffff2a;border-radius:12px;padding:12px 14px;margin:8px 0}
.pshop .ic{font-size:46px;width:64px;height:64px;display:flex;align-items:center;justify-content:center;border-radius:14px;background:radial-gradient(#ffffff40,#ffffff08);flex:none}
.pshop .ic svg{width:100%;height:100%;filter:drop-shadow(0 2px 3px #0006)}
.pshop .btns{display:flex;flex-direction:column;gap:6px;flex:none}
.pshop button.psell{flex:none;min-width:110px;padding:7px 12px;border-radius:24px;font-size:14px;font-weight:bold;cursor:pointer;background:#ffffff18;color:#ffe9b0;border:1.5px solid #ffe27a88;font-family:inherit}
.pshop button.psell:disabled{opacity:.35;cursor:default}
.pshop .t{flex:1}.pshop .t b{font-size:19px;color:#fff6c8}.pshop .t .d{font-size:14.5px;color:#bff0dc;margin-top:3px}.pshop .t .l{font-size:13.5px;font-style:italic;color:#ffeab0;margin-top:3px}
.pshop .own{font-size:13px;color:#9ae8ff;margin-left:6px}
.pshop button.buy{flex:none;min-width:110px;padding:10px 14px;border:none;border-radius:24px;font-size:16px;font-weight:bold;cursor:pointer;background:linear-gradient(#ffe27a,#f0a020);color:#4a2a00;box-shadow:0 3px 0 #a86a00}
.pshop button.buy:disabled{background:#556;color:#99a;box-shadow:none;cursor:default}
.pshop button.free{background:linear-gradient(#9ab0ff,#5a6ad8);color:#fff;box-shadow:0 3px 0 #3a4a9a}
.pshop .hp{height:16px;border-radius:8px;background:#00000066;border:1px solid #ffffff44;overflow:hidden;margin:6px 0 2px}
.pshop .hp i{display:block;height:100%;background:linear-gradient(90deg,#3ad06a,#a8ff7a);transition:width .6s}
.pshop .close{display:block;margin:12px auto 0;padding:10px 40px;border:2px solid #c9a227;border-radius:24px;background:transparent;color:#ffe27a;font-size:17px;cursor:pointer}
/* 手機橫向等矮螢幕：兩欄、縮小圖示、藏起小故事、「離開」固定在底部 */
@media (max-height:520px){
.pshop .box{position:relative;width:min(900px,96vw);max-height:94vh;padding:10px 14px;display:grid;grid-template-columns:1fr 1fr;column-gap:10px;align-content:start}
.pshop .box>:not(.row){grid-column:1/-1}
.pshop .gold{position:absolute;right:16px;top:10px;float:none}
.pshop h2{font-size:20px}.pshop h3{margin:6px 0 2px!important;font-size:16px}
.pshop .say{font-size:14px;margin-bottom:4px;min-height:0}
.pshop .row{margin:3px 0;padding:6px 10px;gap:10px}
.pshop .ic{width:40px;height:40px;font-size:28px;border-radius:10px}
.pshop .t b{font-size:16.5px}.pshop .t .d{font-size:13.5px}.pshop .t .l{display:none}
.pshop button.buy{min-width:74px;padding:8px 10px;font-size:15px}
.pshop .big{margin-top:4px!important;padding:9px!important}
.pshop .close{position:sticky;bottom:0;margin:6px auto 0;padding:7px 34px;background:#1a2438f0;z-index:2}
.pshop .quiz .qq{font-size:18px!important;margin:4px 0 8px!important}.pshop .quiz .ops button{padding:8px!important}
}
`;
document.head.appendChild(css);

// ── 藥水店 ──
const pot = document.createElement('div'); pot.className = 'pshop potion'; document.body.appendChild(pot);
const POT_LINES = ['藥草園的藥水，喝了馬上有精神！', '去打首領之前，記得多帶幾瓶喔。', '戰鬥中按「🧪 藥水」就能喝，不會浪費題目！', '答錯題目受傷了？一瓶小藥水就好起來了。'];
function renderPot(msg) {
  const g = G.getGold(), have = potions();
  pot.innerHTML = `<div class="box"><span class="gold">💰 ${g}</span><h2>🧪 藥草園・藥水店</h2>
    <div class="say">薄荷：「${msg || POT_LINES[Math.floor(Math.random() * POT_LINES.length)]}」</div>
    ${POTIONS.filter(p => !p.shop).map(p => `<div class="row"><div class="ic">${itemIcon(p.name, 64)}</div><div class="t"><b>${p.name}</b><span class="own">背包裡 ${have[p.id]} 瓶</span>
      <div class="d">${p.desc}・戰鬥中使用</div><div class="l">${p.lore}</div></div>
      <div class="btns"><button class="buy" data-buy="${p.id}" ${g < p.price ? 'disabled' : ''}>💰 ${p.price}</button>
      <button class="psell" data-sell="${p.id}" ${have[p.id] ? '' : 'disabled'}>賣一瓶 +${sellP(p)}</button></div></div>`).join('')}
    <div class="row"><div class="ic">🔄</div><div class="t"><b>道具交換</b><span class="own">今天還能換 ${swapLeft()} 次</span><div class="d">用不到的流星碎晶、藥水、餅乾、鴉羽，可以換合成材料</div></div><button class="buy free" data-swap>打開</button></div>
    <button class="close">離開（Esc）</button></div>`;
}
pot.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) { if (e.target === pot) close(); return; }
  if (pot.__swap) return pot.__swap(b);
  if ('swap' in b.dataset) return openSwap(pot, { back: () => renderPot(), toast });
  if (b.classList.contains('close')) return close();
  if (b.dataset.sell) { const p = POTIONS.find(q => q.id === b.dataset.sell); if (!p || !potions()[p.id]) return;
    const n = addPotion(p.id, -1); G.addGold(sellP(p)); toast(`💰 賣出一瓶${p.name}，+${sellP(p)} 金幣（剩 ${n} 瓶）`); return renderPot(`收到一瓶${p.name}，謝謝你！`); }
  const p = POTIONS.find(q => q.id === b.dataset.buy); if (!p) return;
  if (G.getGold() < p.price) return renderPot('金幣不夠喔，去野外打魔物、開寶箱再來吧！');
  G.addGold(-p.price); const n = addPotion(p.id, 1); toast(`${p.icon} 買了一瓶${p.name}（共 ${n} 瓶）`);
  renderPot(`謝謝惠顧！${p.name}已經放進背包了。`);
});

// ── 星眠旅店 ──
const inn = document.createElement('div'); inn.className = 'pshop inn'; document.body.appendChild(inn);
function renderInn(msg) {
  const g = G.getGold(), f = hpFrac(), full = f >= 0.999;
  inn.innerHTML = `<div class="box"><span class="gold">💰 ${g}</span><h2>🛏️ 星眠旅店</h2>
    <div class="say">星眠：「${msg || (full ? '你看起來精神很好呢！想看看夜晚的星落鎮，也可以小睡一下。' : '辛苦了，勇者。住一晚，明天又是全新的冒險。')}」</div>
    <div class="row"><div class="ic">❤️</div><div class="t"><b>目前 HP ${Math.round(f * 100)}%</b><div class="hp"><i style="width:${f * 100}%"></i></div>
      <div class="d">${full ? 'HP 是滿的' : '野外會慢慢回血；住一晚馬上回滿'}</div></div></div>
    <div class="row"><div class="ic">🛏️</div><div class="t"><b>住一晚</b><div class="d">HP 全部回滿，醒來時白天／晚上會交換</div></div>
      <button class="buy" data-stay ${g < INN_PRICE ? 'disabled' : ''}>💰 ${INN_PRICE}</button></div>
    <div class="row"><div class="ic">🌙</div><div class="t"><b>小睡一下</b><div class="d">不回血，只把白天／晚上交換（晚上有些地方會發光喔）</div></div>
      <button class="buy free" data-nap>免費</button></div>
    <button class="close">離開（Esc）</button></div>`;
}
inn.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) { if (e.target === inn) close(); return; }
  if (b.classList.contains('close')) return close();
  if (b.hasAttribute('data-stay')) {
    if (G.getGold() < INN_PRICE) return renderInn('金幣不夠呢……先小睡一下也可以喔。');
    G.addGold(-INN_PRICE); setHpFrac(1); close(); window.__fire?.rest?.(); setTimeout(() => toast('❤️ 睡得好飽！HP 全部回滿了'), 1100);
  }
  if (b.hasAttribute('data-nap')) { close(); window.__fire?.rest?.(); }
});

// ── 開關、Esc、走遠自動關 ──
let cur = null, who = null;
function open(el, npc, render) { el.__swap = null; cur = el; who = npc; render(); el.style.display = 'flex'; }
function close() { if (cur) cur.style.display = 'none'; cur = who = null; }
addEventListener('keydown', e => { if (cur && e.code === 'Escape') { close(); e.stopImmediatePropagation(); } }, true);
TICKS.push(() => { if (cur && who && Math.hypot(who.x - P.x, who.z - P.z) > 6) close(); });

(function hook(n = 0) {
  const mint = NPCS.find(q => q.name === '藥水店・薄荷'), host = NPCS.find(q => q.name === '旅店老闆・星眠');
  if (!mint || !host) { if (n < 50) setTimeout(() => hook(n + 1), 200); return; }
  mint.btn = '🧪 藥水店'; mint.act = () => open(pot, mint, renderPot);
  host.btn = '🛏️ 旅店'; host.act = () => open(inn, host, renderInn);
})();
window.__POTSHOP = { open: () => open(pot, null, renderPot), inn: () => open(inn, null, renderInn) };   // 測試用
