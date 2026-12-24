// ════════ 石語城的兩家店（2026-12-24 v310）：石匠鋪（遺跡風飾品、星紋片）、茗香茶館（熱茶、點心） ════════
// openShop('mason' | 'tea', ctx)；ctx = { HERO, hud, save, toast, pause(bool) }
// - 飾品買一次就永久有效，名字存進石語城存檔的 items；效果寫在 資料/背包.js applyBooks，改這裡兩邊都要對
// - 星紋片每天限量（存在 stardust3d-shiyu-shop）
import { POTIONS, potions, addPotion, hpFrac, setHpFrac } from '../資料/背包.js';

export const GEAR = [
  { n: '石紋護腕', icon: '🪨', price: 400, desc: '答錯少扣 5%', lore: '用古城的石頭磨成的護腕，戴起來卻一點也不重。' },
  { n: '星文指環', icon: '💍', price: 500, desc: '爆擊率 +3%', lore: '指環裡面刻著一個很小的古文字，意思是「瞄準」。' },
  { n: '古語墜鍊', icon: '📿', price: 450, desc: '必殺能量累積 +8%', lore: '答對題目的時候，墜子會輕輕發光。' },
];
const PIECE = { n: '遺跡星紋片', icon: '🌟', price: 180, max: 3, desc: '合成用的稀有材料', lore: '在遺跡旁邊的工地撿到的，一天最多賣 3 片。' };
const TEA = { price: 18, icon: '🍵', name: '石語熱茶', desc: '現在馬上把 HP 回滿', lore: '用墨池旁邊的薄荷葉泡的，喝完整個人都暖暖的。' };
const DAY = 'stardust3d-shiyu-shop';
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const bought = () => { try { const d = JSON.parse(localStorage.getItem(DAY)) || {}; return d.d === today() ? d.n | 0 : 0; } catch { return 0; } };

const CSS = `
#syShop{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:#0009;z-index:200;font-family:"Microsoft JhengHei","PingFang TC",sans-serif;touch-action:pan-y}
#syShop .box{width:min(640px,94vw);max-height:92vh;overflow:auto;box-sizing:border-box;border:3px solid #c9a227;border-radius:18px;box-shadow:0 10px 40px #000a;color:#fff;padding:16px 20px;background:linear-gradient(#5a4a34,#2e2418)}
#syShop.tea .box{background:linear-gradient(#2f5a4a,#173228)}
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
const SAY = {
  mason: ['磐叔：「這些都是照古城的樣子做的，每一件只有一個喔！」', '磐叔：「石頭很硬，可是只要慢慢磨，它就會聽話。」'],
  tea: ['茗姨：「先坐下來喘口氣吧，茶還熱著呢。」', '茗姨：「讀書讀累了的人，都會來我這裡。」'],
};
const row = (ic, name, own, desc, lore, id, label, off) => `<div class="row"><div class="ic">${ic}</div><div class="t"><b>${name}</b><span class="own">${own}</span><div class="d">${desc}</div><div class="l">${lore}</div></div><button class="buy" data-id="${id}" ${off ? 'disabled' : ''}>${label}</button></div>`;
function render() {
  const g = C.HERO.gold, S = SAY[kind], left = PIECE.max - bought(), have = potions(), full = hpFrac() >= 0.999;
  el.className = kind;
  el.innerHTML = `<div class="box"><span class="gold">💰 ${g}</span><h2>${kind === 'mason' ? '⚒ 石匠鋪' : '🍵 茗香茶館'}</h2><div class="say">${msg || S[Math.floor(Math.random() * S.length)]}</div>${kind === 'mason'
    ? GEAR.map(o => { const own = C.HERO.items.includes(o.n); return row(o.icon, o.n, own ? '✔ 已經有了' : '', o.desc + '・帶在身上就有效', o.lore, o.n, own ? '已擁有' : `💰 ${o.price}`, own || g < o.price); }).join('')
      + row(PIECE.icon, PIECE.n, `今天還有 ${left} 片`, PIECE.desc, PIECE.lore, 'piece', left > 0 ? `💰 ${PIECE.price}` : '明天再來', left <= 0 || g < PIECE.price)
    : row(TEA.icon, TEA.name, full ? 'HP 是滿的' : `HP ${Math.round(hpFrac() * 100)}%`, TEA.desc, TEA.lore, 'tea', `💰 ${TEA.price}`, full || g < TEA.price)
      + POTIONS.filter(p => p.id === 'cookie' || p.id === 'small' || p.id === 'big').map(p => row(p.icon, p.name, `背包裡 ${have[p.id]} 個`, p.desc + '・戰鬥中使用', p.lore, p.id, `💰 ${p.price}`, g < p.price)).join('')}
    <button class="close">離開（Esc）</button></div>`;
}
function pay(n) { if (C.HERO.gold < n) return false; C.HERO.gold -= n; C.hud(); return true; }
function buy(id) {
  const o = GEAR.find(x => x.n === id);
  if (o) { if (C.HERO.items.includes(o.n) || !pay(o.price)) return; C.HERO.items.push(o.n); C.save(); C.toast(`${o.icon} 得到「${o.n}」！${o.desc}`); msg = '磐叔：「很適合你！要好好珍惜喔。」'; }
  else if (id === 'piece') { const n = bought(); if (n >= PIECE.max || !pay(PIECE.price)) return; localStorage.setItem(DAY, JSON.stringify({ d: today(), n: n + 1 }));
    import('../資料/材料掉落.js').then(D => D.addToBag([[PIECE.n, 1]])).catch(() => {}); C.toast('🌟 遺跡星紋片 ×1（放進材料背包）'); msg = '磐叔：「這可是好東西，拿去合成吧！」'; }
  else if (id === 'tea') { if (hpFrac() >= 0.999 || !pay(TEA.price)) return; setHpFrac(1); C.toast('🍵 HP 回滿了！'); msg = '茗姨：「臉色好多了呢！」'; }
  else { const p = POTIONS.find(x => x.id === id); if (!p || !pay(p.price)) return; const n = addPotion(p.id, 1); C.toast(`${p.icon} 買了${p.name}（共 ${n} 個）`); msg = '茗姨：「路上小心喔！」'; }
  render();
}
export function close() { if (!el || el.style.display !== 'flex') return; el.style.display = 'none'; C.pause(false); }
export function openShop(k, ctx) {
  C = ctx; kind = k; msg = '';
  if (!el) { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); el = document.createElement('div'); el.id = 'syShop'; document.body.appendChild(el);
    el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) { if (e.target === el) close(); return; } if (b.classList.contains('close')) return close(); buy(b.dataset.id); });
    addEventListener('keydown', e => { if (el.style.display === 'flex') { if (e.code === 'Escape') close(); e.stopImmediatePropagation(); } }, true); }
  render(); el.style.display = 'flex'; C.pause(true);
}
