// ════════ 👻 首領變身（v452，12/29 yi 要求）：打贏首領得到牠的「首領之魂」，集滿 3 個就能在首領戰變身 ════════
// 首領之魂＝圖鑑裡打贏那隻首領的次數（時光屋也算，以前打贏的也算），不另外存
// 首領戰裡連續答對 3 題 → 出現「變身」→ 選一隻 → 維持 3 題。每場一次
// 強度用 工具/平衡模擬/首領型態.mjs 算過：勝率最多多 8 個百分點，首領不會變得太好打
// 3D 演出在 首領型態演出.js（戰鬥舞台的 STAGE.soul）
const KEY = 'stardust3d-soul-v1', DEX = 'stardust3d-dex-v1';
const rd = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
const put = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
export const NEED = 3, STREAK = 3, TURNS = 3;
// c1：主色；d：能力；f：變身後的名字
export const SOULS = [
  { n: '古樹守衛', f: '古樹型態', i: '🌳', c1: '#7be06a', bg: '#1d5a2c,#0c2a18', d: '每答對一題，回復一些血量', heal: 0.08 },
  { n: '星焰獅王', f: '星焰型態', i: '🔥', c1: '#ff9a3a', bg: '#8a2a10,#3a0f08', d: '每答對一題，火焰會再燒首領一下', burn: 1 },
  { n: '嵐羽鷹王', f: '嵐羽型態', i: '🪽', c1: '#9fe4ff', bg: '#2a6a8a,#10283f', d: '答錯時，有一半機會躲開攻擊', dodge: 0.5 },
  { n: '星核巨像', f: '巨像型態', i: '🗿', c1: '#5ae8d0', bg: '#1c5c5a,#0c2630', d: '身體變得很硬，受傷少一大半', take: 0.4 },
  { n: '雷霆龍王', f: '雷龍型態', i: '⚡', c1: '#ffe24a', bg: '#4a3a9a,#1a1440', d: '每答對一題，多劈一道雷，能量加倍', bolt: 0.4, energy: 2 },
  { n: '星潮鯨皇', f: '鯨皇型態', i: '🐋', c1: '#6ab8ff', bg: '#174a9a,#0a1c44', d: '大水泡擋掉第一次答錯的攻擊，反擊也變弱', guard: 1, back: 0.5 },
  { n: '月蝕獅王', f: '月蝕型態', i: '🌘', c1: '#c8dcff', bg: '#26397c,#070b26', d: '很容易打出爆擊', crit: 0.5 },
];
const PIC = n => new URL(`../模型/圖鑑/${encodeURIComponent(n)}.webp`, import.meta.url).href;
export const souls = n => Math.min(NEED, rd(DEX).kill?.[n] | 0);
export const learned = () => SOULS.filter(s => souls(s.n) >= NEED);

const CSS = `.bt-soul{border:none;border-radius:14px;padding:10px 18px;font:bold 18px "Microsoft JhengHei","PingFang TC",sans-serif;color:#fff;background:linear-gradient(#ff8a4a,#b03ad0);box-shadow:0 0 16px #ff9a5acc;animation:soulB 1.1s ease-in-out infinite alternate;touch-action:manipulation}
.bt-soul:disabled{background:#2a3358;color:#b8c4ea;box-shadow:none;animation:none;font-size:15px}@keyframes soulB{to{box-shadow:0 0 28px #ffd06a;filter:brightness(1.18)}}
.soul-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:9px;margin-top:8px}
#battle .soul-g button,.soul-g button{display:flex;width:auto;margin:0;align-items:center;gap:8px;min-height:84px;padding:6px 10px;border-radius:16px;border:3px solid var(--c);background:linear-gradient(135deg,var(--g));color:#fff;font:bold 18px "Microsoft JhengHei","PingFang TC",sans-serif;text-align:left;touch-action:manipulation}
.soul-g button span{flex:1;min-width:0;text-align:left}.soul-g img{width:58px;height:70px;object-fit:contain;flex:none;filter:drop-shadow(0 0 7px var(--c))}.soul-g small{display:block;font-size:14.5px;font-weight:normal;line-height:1.35;margin-top:2px}
.soul-chip{background:var(--c);color:#14102a;border-radius:10px;padding:2px 9px;font-weight:bold;font-size:14px;box-shadow:0 0 10px var(--c)}
#soulCut{position:fixed;inset:0;z-index:205;overflow:hidden;pointer-events:none;font-family:"Microsoft JhengHei","PingFang TC",sans-serif}
#soulCut .bd{position:absolute;left:-10%;right:-10%;top:24%;height:46%;transform:rotate(-5deg);background:linear-gradient(90deg,var(--g));border-top:6px solid var(--c);border-bottom:6px solid var(--c);box-shadow:0 0 60px var(--c);overflow:hidden;animation:soulBand 1.7s cubic-bezier(.2,1,.3,1) both}
#soulCut .ln{position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 60px,#fff2 60px 64px,transparent 64px 150px);animation:soulLn .5s linear infinite}
#soulCut img{position:absolute;top:47%;height:62vh;max-width:52vw;object-fit:contain;filter:drop-shadow(0 0 26px var(--c))}
#soulCut .bs{right:4%;transform:translateY(-50%);animation:soulR 1.7s cubic-bezier(.15,1,.3,1) both}
#soulCut b{position:absolute;left:7%;top:47%;transform:translateY(-50%);color:#fff;font-size:clamp(34px,7vw,84px);font-weight:900;font-style:italic;letter-spacing:4px;text-shadow:0 0 22px var(--c),0 4px 10px #000;animation:soulT 1.7s cubic-bezier(.15,1,.3,1) both}
#soulCut b small{display:block;font-size:.36em;letter-spacing:2px;color:var(--c)}
@keyframes soulBand{0%{clip-path:inset(50% 0 50% 0)}14%,80%{clip-path:inset(0 0 0 0);opacity:1}100%{clip-path:inset(50% 0 50% 0);opacity:0}}@keyframes soulLn{to{transform:translateX(-150px)}}
@keyframes soulR{0%{transform:translate(60vw,-50%) scale(1.3)}16%{transform:translate(0,-50%)}82%{transform:translate(-26px,-50%);opacity:1}100%{transform:translate(-40vw,-50%) scale(.3);opacity:0}}
@keyframes soulT{0%{transform:translate(-70vw,-50%)}16%{transform:translate(0,-50%)}82%{transform:translate(18px,-50%);opacity:1}100%{transform:translate(18px,-50%);opacity:0}}`;
const css = () => { if (document.getElementById('soulCss')) return; const s = document.createElement('style'); s.id = 'soulCss'; s.textContent = CSS; document.head.appendChild(s); };
const wait = ms => new Promise(r => setTimeout(r, ms));
async function cutIn(s) {   // 變身的全畫面橫幅
  const im = new Image(); im.src = PIC(s.n); await Promise.race([im.decode().catch(() => {}), wait(1200)]);
  const d = document.createElement('div'); d.id = 'soulCut'; d.style.setProperty('--c', s.c1); d.style.setProperty('--g', s.bg);
  d.innerHTML = `<div class="bd"><div class="ln"></div></div><b><small>首領之魂・覺醒</small>${s.f}！</b>`; im.className = 'bs'; d.appendChild(im); document.body.appendChild(d); await wait(1350); setTimeout(() => d.remove(), 400);
}

// 一場首領戰一份。沒有學會任何型態＝只在贏的時候告訴他拿到首領之魂
export function battle({ name, B, PANEL, STAGE, HERO, maxHp, hit, pop, drawBars }) {
  const me = SOULS.find(s => s.n === name), had = me ? souls(name) : NEED; let L = learned(), on = null, left = 0, streak = 0, used = false, guard = 0; css();
  const S = {
    get on() { return on; }, get left() { return left; },
    btn() { if (!L.length || used || B.ulting) return ''; return streak >= STREAK ? '<button class="bt-soul" data-soul>👻 首領變身</button>' : `<button class="bt-soul" disabled title="連續答對 ${STREAK} 題就能變身">👻 變身 連對 ${streak}/${STREAK}</button>`; },
    wire(res) { PANEL.querySelector('[data-soul]')?.addEventListener('click', () => { if (!PANEL.querySelector('.bt-judge')) res({ soul: true }); }); },
    // 選一隻變身（不算作答，回到同一題）
    async pick() {
      const last = rd(KEY).last, K = [...L].sort((a, b) => (b.n === last) - (a.n === last));
      const s = await new Promise(res => { PANEL.innerHTML = `<div class="bt-q">👻 要變成誰？<br><small style="font-size:16px;color:#ffe27a">變身後維持 ${TURNS} 題，每場可以變一次</small></div><div class="soul-g">${K.map(x => `<button data-so="${x.n}" style="--c:${x.c1};--g:${x.bg}"><img alt="" src="${PIC(x.n)}"><span>${x.i} ${x.f}<small>${x.d}</small></span></button>`).join('')}</div><div class="bt-row"><button class="bt-run" data-back>↩ 先不用，回去答題</button></div>`; PANEL.scrollTop = 0;
        PANEL.querySelectorAll('[data-so]').forEach(b => b.onclick = () => res(L.find(x => x.n === b.dataset.so))); PANEL.querySelector('[data-back]').onclick = () => res(null); });
      if (!s) return; used = true; on = s; left = TURNS; guard = s.guard | 0; put({ ...rd(KEY), last: s.n });
      PANEL.innerHTML = `<div class="bt-q" style="text-align:center;color:${s.c1}">${s.i} ${s.f}！<br><small style="font-size:16px;color:#dfe8ff">${s.d}</small></div>`;
      const go = STAGE.soul?.load(s); await cutIn(s); await go; await STAGE.soul?.start(s).catch(e => console.warn('首領變身', e)); drawBars();
    },
    get energy() { return on?.energy || 1; }, get crit() { return on?.crit || 0; }, get dodge() { return on?.dodge || 0; },
    take: counter => (on?.take || 1) * (counter && on?.back || 1),
    guard(counter) { if (counter || !on || !guard) return false; guard = 0; return true; },
    // 答對、勇者打完之後
    async hit() {
      if (!on) return; await STAGE.soul?.hit(on).catch(() => {}); const H = HERO();
      if (on.heal && H.hp > 0) { const h0 = H.hp; H.hp = Math.min(maxHp(), H.hp + maxHp() * on.heal); const up = Math.round(H.hp - h0); if (up > 0) pop('hero', `🌳 +${up}`, on.c1); drawBars(); }
      if (on.burn && B.hp > 0) B.burn = Math.max(B.burn, 1);
      if (on.bolt && B.hp > 0) hit(on.bolt, on.c1);
    },
    // 每一題結束
    async after(ok) {
      if (!L.length) return; const was = streak; streak = ok ? streak + 1 : 0; if (!used && was >= STREAK) streak = Math.max(streak, STREAK);   // 集滿就留著，等他想用再用
      if (!used && was < STREAK && streak >= STREAK) { pop('hero', '👻 可以變身了！', '#ffb06a'); await wait(300); }
      if (on && --left <= 0) { const s = on; on = null; pop('hero', `${s.i} 變身結束`, s.c1); await STAGE.soul?.end().catch(() => {}); } drawBars();
    },
    chip: () => on ? `<span class="soul-chip" style="--c:${on.c1}">${on.i} ${on.f} 還有 ${left} 題</span>` : '',
    // 贏了：結算畫面多一行
    reward: () => !me || had >= NEED ? '' : had + 1 >= NEED ? `　👻 首領之魂 3/3，學會「${me.f}」！` : `　👻 首領之魂 ${had + 1}/${NEED}`,
  };
  if (typeof window !== 'undefined') window.__SOUL = S; return S;   // __SOUL：測試用
}

// ── 冒險手冊「👻 首領變身」這一頁 ──
export const hasNew = () => learned().length > (rd(KEY).seen | 0);
export function page() {
  css(); const L = learned(); put({ ...rd(KEY), seen: L.length }); const sn = rd(DEX).seen || {};
  return `<div class="sum">👻 學會 <b>${L.length} / ${SOULS.length}</b> 種變身・打贏首領會得到牠的首領之魂，集滿 ${NEED} 個就能變身</div>
  <div class="q"><div class="n"><b>怎麼變身？</b><small>首領戰裡<b>連續答對 ${STREAK} 題</b>，會出現「👻 首領變身」。選一隻，力量維持 ${TURNS} 題，每場可以變一次。六位勇者都能用，在精神時光屋打贏的也算</small></div></div>
  <div class="soul-g" style="grid-template-columns:repeat(auto-fill,minmax(270px,1fr))">${SOULS.map(s => { const k = souls(s.n), ok = k >= NEED, known = k > 0 || sn[s.n];
    return `<div style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:16px;border:3px solid ${ok ? s.c1 : '#a89878'};background:linear-gradient(135deg,${ok ? s.bg : '#6a604e,#4a4236'});color:#fff"><img alt="" src="${PIC(s.n)}" style="width:84px;height:92px;--c:${ok ? s.c1 : '#0000'};${known ? ok ? '' : 'filter:grayscale(.6)' : 'filter:brightness(0) opacity(.5)'}"><div><b style="font-size:19px">${known ? `${s.i} ${s.f}` : '❔ ？？？'}</b><div style="font-size:15px;line-height:1.45;margin:3px 0 5px">${known ? s.d : '還沒遇過這隻首領'}</div><b style="font-size:15px;color:${ok ? s.c1 : '#ffe27a'}">${ok ? '✔ 學會了' : `首領之魂 ${'👻'.repeat(k)}${'○'.repeat(NEED - k)} ${k}/${NEED}`}</b></div></div>`; }).join('')}</div>`;
}
