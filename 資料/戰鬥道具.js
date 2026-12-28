// ════════ 戰鬥中的道具列（v383 從各地圖 戰鬥.js 抽出來共用）：每題最多用一個，不用回答、魔物也不會趁機攻擊 ════════
// 買的藥水＋自己做的藥水、鍊金都在這裡；超過 5 種時只放 4 種，其他收進「更多」
import { ITEMS, counts, takeItem, luckyOn } from './合成道具.js';
import { setHpFrac } from './背包.js';
import { itemIcon } from './道具圖示.js';
import { ST } from './戰鬥狀態.js';
import QE from './出題引擎.js';

export const HINT_MAX = 3;   // v409：首領戰每場最多用幾根鴉羽（一般魔物不限；傳說本來就不能用道具）

const SHORT = { small: '小藥水', big: '大藥水', cookie: '餅乾', hint: '鴉羽', ult: '碎晶' };
const CSS = `.bt-why{display:block;font-size:14px;color:#ffb0a0}.bt-why.ok{color:#bff0dc}
@media (max-width:600px){#battle .bt-row .bt-items{flex-wrap:wrap;justify-content:center;max-width:calc(100vw - 24px);box-sizing:border-box}}
#btMore{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;background:#000a;font-family:"Microsoft JhengHei","PingFang TC",sans-serif}
#btMore .bx{width:min(860px,95vw);max-height:92vh;max-height:92dvh;display:flex;flex-direction:column;box-sizing:border-box;padding:14px 16px;border:3px solid #c9a227;border-radius:20px;background:linear-gradient(#1f2f5c,#101a36);color:#fff}
#btMore .hd{display:flex;align-items:center;font-size:22px;font-weight:bold;color:#ffe27a;margin-bottom:8px}#btMore .hd button{margin-left:auto;min-width:92px;min-height:46px;border-radius:14px;border:2px solid #c9a227;background:#0004;color:#ffe27a;font:bold 18px inherit;cursor:pointer}
#btMore .ls{overflow:auto;min-height:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px;-webkit-overflow-scrolling:touch}
#btMore .ls button{display:flex;align-items:center;gap:10px;min-height:72px;padding:6px 12px;border-radius:14px;border:2px solid #c9a22788;background:#ffffff14;color:#fff;font-family:inherit;text-align:left;cursor:pointer;touch-action:manipulation}
#btMore .ls button:disabled{opacity:.45}#btMore .ls svg{width:48px;height:48px;flex:none}#btMore .ls b{display:block;font-size:18px;color:#ffe9b0}#btMore .ls span{font-size:16px;line-height:1.35}`;

export function battlePots({ boss = false, noItems = false, healMax = Infinity, hard = false, B, HERO, maxHp, PANEL, pop, SFX, drawBars, aura }) {
  if (!document.getElementById('btMoreCss')) { const s = document.createElement('style'); s.id = 'btMoreCss'; s.textContent = CSS; document.head.appendChild(s); }
  QE.hint(null);   // 上一場用了提示卻沒作答就離開：不要算到這一場
  const full = () => HERO().hp >= maxHp() - 0.01, enFull = () => B.energy >= 100 || B.ultUsed;
  const healLeft = () => Math.max(0, healMax - (B.heals | 0));   // 這場還能喝幾瓶補血的（v390）
  const hintLeft = () => Math.max(0, HINT_MAX - (B.hints | 0));
  // v395：首領戰不能用流星碎晶；其他能量藥合計 1 瓶。開場帶進來的能量不受影響
  const why = p => !boss ? (hard && p.kind === 'hint' && !hintLeft() ? `英雄難度最多 ${HINT_MAX} 根，用完了` : '') : p.kind === 'ult' ? '首領戰不能用' : p.en && B.ens ? '能量藥這場喝過了' : p.kind === 'hint' && !hintLeft() ? `首領戰最多 ${HINT_MAX} 根，用完了` : '';
  const off = p => why(p) || (p.heal && !healLeft()) ? true : p.kind === 'hint' ? false : p.kind === 'ult' ? enFull() : p.lucky ? luckyOn()
    : !((p.heal && !full()) || (p.en && !enFull()) || (p.cure && Object.keys(B.st.h).some(k => ST[k]?.bad)));
  const have = () => { const n = counts(); return ITEMS.filter(p => n[p.id] > 0).map(p => ({ ...p, n: n[p.id] })); };
  const btn = p => `<button class="bt-run bt-pot" data-pot="${p.id}" title="${p.name}：${p.desc}" ${off(p) ? 'disabled' : ''}>${itemIcon(p.name, 24, 'bt-pi')}${p.short || SHORT[p.id] || p.name} ×${p.n}${(boss || hard) && p.kind === 'hint' && hintLeft() ? `<small class="bt-why ok">還能用 ${hintLeft()} 根</small>` : ''}${why(p) ? `<small class="bt-why">🔒 ${why(p)}</small>` : ''}</button>`;
  const potBtns = () => { if (noItems) return '<span class="bt-items"><i>🔒 傳說難度不能用道具</i></span>'; if (B.potQ === B.i) return ''; const L = have(); if (!L.length) return '';
    const few = L.length <= 5 ? L : L.slice().sort((a, b) => off(a) - off(b)).slice(0, 4);
    return '<span class="bt-items"><i>🎒 道具</i>' + (healMax < 99 && L.some(p => p.heal) ? `<i class="bt-heal">${healLeft() ? `❤️ 補血還能喝 ${healLeft()} 瓶` : '❤️ 補血這場喝完了'}</i>` : '') + few.map(btn).join('') + (few.length < L.length ? `<button class="bt-run bt-pot" data-pot="+">更多 ▸ ${L.length} 種</button>` : '') + '</span>'; };
  let box = null;
  const shut = () => { box?.remove(); box = null; removeEventListener('keydown', key, true); };
  const key = e => { e.stopImmediatePropagation(); if (e.code === 'Escape') shut(); };   // 開著的時候按數字鍵不會變成作答
  function more() {
    if (box) return;
    box = document.createElement('div'); box.id = 'btMore';
    box.innerHTML = `<div class="bx"><div class="hd">🎒 選一個道具（這題只能用一個${healMax < 99 ? `，補血還能喝 ${healLeft()} 瓶` : ''}）<button data-x>✕ 關閉</button></div><div class="ls">${have().map(p => `<button data-use="${p.id}" ${off(p) ? 'disabled' : ''}>${itemIcon(p.name, 48)}<span><b>${p.name} ×${p.n}</b>${why(p) ? `🔒 ${why(p)}` : p.desc + (boss && p.kind === 'hint' ? `（還能用 ${hintLeft()} 根）` : '')}</span></button>`).join('')}</div></div>`;
    box.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('button'); if (e.target === box || (b && 'x' in b.dataset)) return shut(); if (b?.dataset.use && !b.disabled) { shut(); use(b.dataset.use); } });
    document.body.appendChild(box); addEventListener('keydown', key, true);
  }
  const done = () => { B.potQ = B.i; SFX.ok(); PANEL.querySelectorAll('[data-pot]').forEach(x => x.remove()); };
  const ultBtn = () => { if (!B.ulting && B.energy >= 100 && !B.ultUsed && !PANEL.querySelector('[data-ult]') && B.ultRes) { const u = document.createElement('button'); u.className = 'bt-ult'; u.dataset.ult = ''; u.textContent = '✨ 必殺技'; u.onclick = B.ultRes; PANEL.querySelector('.bt-row')?.prepend(u); } };
  function use(id) {
    const p = ITEMS.find(q => q.id === id), H = HERO(); if (!p || B.potQ === B.i || off(p) || !PANEL.querySelector('[data-pot]')) return;
    if (p.kind === 'hint') {   // 鴉羽提示：刪掉 2 個錯的選項
      const wrong = [...PANEL.querySelectorAll('[data-o]')].filter(x => B.curOpts?.[+x.dataset.o] !== B.curAns && !x.disabled).sort(() => Math.random() - 0.5).slice(0, 2);
      if (!wrong.length || !takeItem(p)) return;
      B.hints = (B.hints | 0) + 1; QE.hint(B.curAns);   // 這題的作答紀錄要註明用了提示
      B.cut = [...(B.cut || []), ...wrong.map(x => +x.dataset.o)];   // 重畫同一題時記得刪掉哪幾個
      wrong.forEach(x => { x.disabled = true; x.classList.remove('sel'); x.style.opacity = '0.25'; x.style.textDecoration = 'line-through'; });
      pop('hero', '🪶 刪掉 2 個錯的選項', '#c8b0ff'); return done();
    }
    if (!takeItem(p)) return;
    if (p.en) B.ens = (B.ens | 0) + 1;
    if (p.kind === 'ult') { B.energy = 100; pop('hero', '🌠 能量充滿！', '#ffe27a'); }
    if (p.lucky) { pop('hero', '🍀 下次打贏多拿 1 個材料！', '#a8ff8a'); aura?.('hero', 0xa8ff8a); }
    if (p.heal) { B.heals = (B.heals | 0) + 1; const h0 = H.hp; H.hp = Math.min(maxHp(), H.hp + maxHp() * p.heal); setHpFrac(H.hp / maxHp()); pop('hero', `${p.icon} +${Math.round(H.hp - h0)}`, '#7cff9a'); if (p.craft) aura?.('hero', 0x7cff9a); }
    if (p.cure) { let c = 0; for (const k of Object.keys(B.st.h)) if (ST[k]?.bad) { delete B.st.h[k]; c++; } if (c) setTimeout(() => pop('hero', '✨ 壞狀態清掉了！', '#bfe8ff'), 350); }
    if (p.en && !B.ultUsed) { B.energy = Math.min(100, B.energy + p.en); setTimeout(() => pop('hero', B.energy >= 100 ? '🌠 能量充滿！' : `⚡ 能量 +${p.en}`, '#ffe27a'), p.heal ? 350 : 0); if (p.craft && !p.heal) aura?.('hero', 0xffe27a); }
    drawBars(); done(); if (p.kind === 'ult' || p.en) ultBtn();
  }
  const onPot = e => { const b = e.target.closest('[data-pot]'); if (!b || b.disabled) return; b.dataset.pot === '+' ? more() : use(b.dataset.pot); };
  return { potBtns, onPot };
}
