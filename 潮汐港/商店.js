// ════════ 潮汐港的三家店（2026-12-24 v321）：材料交易所（每天不同的換法）、海貓旅店（熱湯、藥水）、航海公會（航海用品） ════════
// openShop('trade' | 'inn' | 'guild', ctx)；ctx = { HERO, hud, save, toast, pause(bool) }
// - 交易：每天 6 種換法，用日期算出來（同一天每次打開都一樣），每種一天最多換 3 次（存在 stardust3d-harbor-shop）
// - 飾品買一次就永久有效，名字存進潮汐港存檔的 items；效果寫在 資料/背包.js applyBooks，改這裡兩邊都要對
import { POTIONS, potions, addPotion, hpFrac, setHpFrac } from '../資料/背包.js';
import { addToBag } from '../資料/材料掉落.js';

export const GEAR = [
  { n: '水手繩環', icon: '🪢', price: 450, desc: '答錯少扣 5%', lore: '用八股繩子編成的手環，再大的浪也拉不斷。' },
  { n: '船長望遠鏡', icon: '🔭', price: 550, desc: '先攻機率 +5%', lore: '先看到對方的人，就能先出手。' },
  { n: '藍海耳環', icon: '💧', price: 500, desc: '閃避率 +3%', lore: '走路的時候，會聽見很小很小的海浪聲。' },
];
// 三個階級的材料：越後面越難拿到
const T = [['草藥', '晨露珠', '狼牙', '松脂塊', '霧嶺鐵砂', '河光貝殼', '風羽'], ['楓火木芯', '強化石', '雲羽鱗片', '琥珀碎片', '機關齒輪', '星塵幻粉', '霧海珍珠', '影貓鬍鬚'], ['星塵原石', '星語羽', '嵐心晶片', '遺跡星紋片']];
const SOUP = { price: 18, icon: '🍲', name: '海鮮濃湯', desc: '現在馬上把 HP 回滿', lore: '橘嬸從早上就開始煮的，裡面有魚、蛤蜊和馬鈴薯。' };
const DAY = 'stardust3d-harbor-shop', MAX = 3;
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const used = () => { try { const d = JSON.parse(localStorage.getItem(DAY)) || {}; return d.d === today() ? d.c || {} : {}; } catch { return {}; } };
const bag = () => { try { return JSON.parse(localStorage.getItem('stardust3d-craft-v1'))?.bag || {}; } catch { return {}; } };
export function trades(day = today()) {   // [要給的, 數量, 換到的, 數量]
  let h = 2166136261; for (const c of day) h = Math.imul(h ^ c.charCodeAt(0), 16777619); const r = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
  const pools = T.map(p => p.map(n => [r(), n]).sort((a, b) => a[0] - b[0]).map(x => x[1])), gi = [0, 0, 0], take = k => pools[k][gi[k]++ % pools[k].length], n = (a, b) => a + Math.floor(r() * (b - a + 1));
  return [[take(0), n(2, 3), take(0), 2], [take(0), n(5, 7), take(1), 1], [take(0), n(4, 6), take(1), 1], [take(1), n(2, 3), take(1), 1], [take(1), n(4, 5), take(2), 1], [take(1), n(3, 5), take(2), 1]];
}
const CSS = `
#syShop{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:#0009;z-index:200;font-family:"Microsoft JhengHei","PingFang TC",sans-serif;touch-action:pan-y}
#syShop .box{width:min(640px,94vw);max-height:92vh;overflow:auto;box-sizing:border-box;border:3px solid #c9a227;border-radius:18px;box-shadow:0 10px 40px #000a;color:#fff;padding:16px 20px;background:linear-gradient(#1f5a7a,#0c2a40)}
#syShop.inn .box{background:linear-gradient(#6a4426,#2e1c10)}#syShop.guild .box{background:linear-gradient(#3a3a6a,#1a1a34)}
#syShop h2{margin:0 0 4px;color:#ffe27a;font-size:24px;letter-spacing:2px}
#syShop .gold{float:right;color:#ffe27a;font-weight:bold;font-size:18px}
#syShop .say{color:#ffeccc;font-size:16px;margin-bottom:8px}
#syShop .row{display:flex;align-items:center;gap:14px;background:#ffffff14;border:1px solid #ffffff2a;border-radius:12px;padding:10px 14px;margin:8px 0}
#syShop .ic{font-size:40px;width:60px;height:60px;display:flex;align-items:center;justify-content:center;border-radius:14px;background:radial-gradient(#ffffff40,#ffffff08);flex:none}
#syShop .t{flex:1}#syShop .t b{font-size:19px;color:#fff6c8}#syShop .t .d{font-size:15px;color:#bff0dc;margin-top:2px}#syShop .t .l{font-size:14px;color:#ffeab0;margin-top:2px}
#syShop .own{font-size:13.5px;color:#9ae8ff;margin-left:6px}
#syShop button{font-family:inherit;font-weight:bold;cursor:pointer}
#syShop .buy{flex:none;min-width:112px;padding:12px 14px;border:none;border-radius:24px;font-size:16px;background:linear-gradient(#ffe27a,#f0a020);color:#4a2a00;box-shadow:0 3px 0 #a86a00}
#syShop .buy:disabled{background:#6668;color:#bbb;box-shadow:none;cursor:default}
#syShop .close{display:block;margin:10px auto 0;padding:10px 40px;border:2px solid #c9a227;border-radius:24px;background:transparent;color:#ffe27a;font-size:17px}
`;
let el = null, C = null, kind = '', msg = '';
const TITLE = { trade: '⚖️ 材料交易所', inn: '🐱 海貓旅店', guild: '⚓ 航海用品' };
const SAY = {
  trade: ['巴魯：「今天的換法都寫在這裡，明天就不一樣囉！」', '巴魯：「很多人想要的東西，就要用比較多東西來換。」'],
  inn: ['橘嬸：「先喝口熱湯，再慢慢說你的冒險！」', '橘嬸：「門口那隻橘貓啊，是我們的老闆喔。」'],
  guild: ['公會的叔叔：「出海以前，東西一定要準備好。」', '公會的叔叔：「這些都是老船長們用過的寶貝。」'],
};
const row = (ic, name, own, desc, lore, id, label, off) => `<div class="row"><div class="ic">${ic}</div><div class="t"><b>${name}</b><span class="own">${own}</span><div class="d">${desc}</div><div class="l">${lore}</div></div><button class="buy" data-id="${id}" ${off ? 'disabled' : ''}>${label}</button></div>`;
function render() {
  const g = C.HERO.gold, S = SAY[kind], have = potions(), full = hpFrac() >= 0.999; let h = '';
  if (kind === 'trade') { const b = bag(), u = used(); h = trades().map(([a, na, w, nw], i) => { const left = MAX - (u[i] | 0), ok = (b[a] | 0) >= na; return row('🔄', `${a} ×${na} → ${w} ×${nw}`, `今天還能換 ${left} 次`, `你有 ${a} ${b[a] | 0} 個${ok ? '' : `，還差 ${na - (b[a] | 0)} 個`}`, `背包裡的${w}：${b[w] | 0} 個`, 't' + i, left > 0 ? '交換' : '明天再來', left <= 0 || !ok); }).join(''); }
  else if (kind === 'guild') h = GEAR.map(o => { const own = C.HERO.items.includes(o.n); return row(o.icon, o.n, own ? '✔ 已經有了' : '', o.desc + '・帶在身上就有效', o.lore, o.n, own ? '已擁有' : `💰 ${o.price}`, own || g < o.price); }).join('');
  else h = row(SOUP.icon, SOUP.name, full ? 'HP 是滿的' : `HP ${Math.round(hpFrac() * 100)}%`, SOUP.desc, SOUP.lore, 'soup', `💰 ${SOUP.price}`, full || g < SOUP.price)
    + POTIONS.filter(p => p.id === 'cookie' || p.id === 'small' || p.id === 'big').map(p => row(p.icon, p.name, `背包裡 ${have[p.id]} 個`, p.desc + '・戰鬥中使用', p.lore, p.id, `💰 ${p.price}`, g < p.price)).join('');
  el.className = kind;
  el.innerHTML = `<div class="box"><span class="gold">💰 ${g}</span><h2>${TITLE[kind]}</h2><div class="say">${msg || S[Math.floor(Math.random() * S.length)]}</div>${h}<button class="close">離開（Esc）</button></div>`;
}
function pay(n) { if (C.HERO.gold < n) return false; C.HERO.gold -= n; C.hud(); C.save(); return true; }
function buy(id) {
  const o = GEAR.find(x => x.n === id), at = el.querySelector('.box').scrollTop;
  if (kind === 'trade') { const i = +id.slice(1), [a, na, w, nw] = trades()[i], u = used(); if ((u[i] | 0) >= MAX || (bag()[a] | 0) < na) return;
    u[i] = (u[i] | 0) + 1; localStorage.setItem(DAY, JSON.stringify({ d: today(), c: u })); addToBag([[a, -na]]); addToBag([[w, nw]]); C.toast(`🔄 換到 ${w} ×${nw}（放進材料背包）`); msg = '巴魯：「成交！跟你做生意真開心！」'; }
  else if (o) { if (C.HERO.items.includes(o.n) || !pay(o.price)) return; C.HERO.items.push(o.n); C.save(); C.toast(`${o.icon} 得到「${o.n}」！${o.desc}`); msg = '公會的叔叔：「戴上它，你就是半個船長了！」'; }
  else if (id === 'soup') { if (hpFrac() >= 0.999 || !pay(SOUP.price)) return; setHpFrac(1); C.toast('🍲 HP 回滿了！'); msg = '橘嬸：「喝得一滴都不剩，真棒！」'; }
  else { const p = POTIONS.find(x => x.id === id); if (!p || !pay(p.price)) return; const n = addPotion(p.id, 1); C.toast(`${p.icon} 買了${p.name}（共 ${n} 個）`); msg = '橘嬸：「路上小心，記得回來吃飯！」'; }
  render(); el.querySelector('.box').scrollTop = at;
}
export function close() { if (!el || el.style.display !== 'flex') return; el.style.display = 'none'; C.pause(false); }
export function openShop(k, ctx) {
  C = ctx; kind = k; msg = '';
  if (!el) { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); el = document.createElement('div'); el.id = 'syShop'; document.body.appendChild(el);
    el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) { if (e.target === el) close(); return; } if (b.classList.contains('close')) return close(); buy(b.dataset.id); });
    addEventListener('keydown', e => { if (el.style.display === 'flex') { if (e.code === 'Escape') close(); e.stopImmediatePropagation(); } }, true); }
  render(); el.style.display = 'flex'; C.pause(true);
}
