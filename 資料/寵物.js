// ════════ 🐾 寵物夥伴（v450，12/29 yi 要求）：答對題目得到星星果，餵大小魔物，跟著勇者到處走 ════════
// 存檔 stardust3d-pet-v1：{ fruit 星星果, on 跟著走的, own:{ 名字:{ x 吃過幾顆 } }, c 離下一份禮物答對幾題, gift 還沒領的禮物 }
// 規則：任何地方答對一題＝1 顆星星果（出題引擎 record 呼叫 onAnswer）。v456 起戰鬥中連對 3 題會上場幫忙，看 寵物技能.js
// 畫面上跟著走的部分在 寵物跟隨.js（要用到 3D，所以分開）
const KEY = 'stardust3d-pet-v1', DEX = 'stardust3d-dex-v1';
const rd = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
export const put = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
export const state = () => { const s = rd(KEY); s.fruit = Math.max(0, s.fruit | 0); s.own ||= {}; s.gift |= 0; s.c |= 0; return s; };

// face＝模型正面要轉多少（和各地圖的 MON3D 一樣）；fly＝離地多高；rare＝稀有
const Q = Math.PI / 2;
export const PETS = [
  { n: '草露史萊姆', face: 0, first: 1 }, { n: '跳跳蘿蔔', face: -Q, first: 1 }, { n: '壁畫狐', face: Math.PI, first: 1 },
  { n: '蒲公英綿羊', face: -Q }, { n: '蜜糖蜂', face: -Math.PI / 4, fly: 0.7 }, { n: '菇菇武士', face: -Q }, { n: '霧燈貓頭鷹', face: -Q, fly: 0.7 },
  { n: '石斑山貓', face: Math.PI }, { n: '風車猴', face: -Q }, { n: '星盤蝸牛', face: Math.PI }, { n: '雷絨鼠', face: -Q }, { n: '磁石刺蝟', face: -Q },
  { n: '雲絮水母', face: -Q, fly: 0.7 }, { n: '寄居星蟹', face: -Q }, { n: '泡泡海馬', face: 0, fly: 0.6 }, { n: '椰殼猴', face: -Q }, { n: '企鵝船長', face: -Q },
  { n: '晨曦小馬', face: 0, rare: 1 }, { n: '月影豹', face: 0, rare: 1 }, { n: '嵐雲麒麟', face: Math.PI, rare: 1 }, { n: '星角鹿', face: Math.PI, rare: 1 }, { n: '紫電白虎', face: -Q, rare: 1 },
  // v451：其他魔物
  { n: '裂影狼', face: 0 }, { n: '岩甲龜', face: 0 }, { n: '裂晶算獸', face: 0 }, { n: '墨焰詩魄', face: 0, fly: 0.5 }, { n: '疾風翼獸', face: -Q, fly: 0.7 }, { n: '苔背野豬', face: -Q }, { n: '星粉蛾', face: -Q * 0.7 - 0.7, fly: 0.7 }, { n: '麥田影貓', face: -Q * 1.5 }, { n: '湖光泡泡魚', face: -Q, fly: 0.6 }, { n: '符紋石偶', face: -Q }, { n: '風鈴雀', face: 0, fly: 0.6 }, { n: '風鈴蛾', face: -0.55, fly: 0.7 }, { n: '峭壁山羊', face: 0 }, { n: '旋風蝠', face: -Q, fly: 0.7 }, { n: '嵐石獸', face: -Q }, { n: '風箏魟', face: -Q, fly: 0.7 }, { n: '石紋甲蟲', face: Math.PI }, { n: '遺跡幽燈', face: -Q, fly: 0.5 }, { n: '星砂蜥蜴', face: Math.PI }, { n: '古像守衛', face: -Q }, { n: '陶罐精', face: -Q }, { n: '雷角犀', face: Math.PI }, { n: '避雷偶', face: -Q }, { n: '雷鼓熊', face: -Q }, { n: '電光鰻', face: -Math.PI * 0.75 - 0.7, fly: 0.6 }, { n: '鼓氣河豚', face: -Q, fly: 0.6 }, { n: '旋星海星', face: -Q }, { n: '章魚墨客', face: -Q }, { n: '珍珠蝦騎士', face: -Q },
  // v451：迷你首領（src＝模型不在 怪物3D；skin＝套月光毛色）
  { n: '古樹守衛', face: -Q, boss: 1 }, { n: '星焰獅王', face: 0, boss: 1, src: '角色/星焰獅王_動作' }, { n: '嵐羽鷹王', face: -Q, fly: 0.7, boss: 1 }, { n: '星核巨像', face: -Q, boss: 1, src: '怪物3D/星核巨像_動作' }, { n: '雷霆龍王', face: 0, boss: 1 }, { n: '星潮鯨皇', face: -Q, fly: 0.7, boss: 1 }, { n: '月蝕獅王', face: 0, boss: 1, src: '角色/星焰獅王_動作', skin: 1 }];
export const petOf = n => PETS.find(p => p.n === n);
export const STAGES = [{ at: 0, n: '寶寶', h: 0.8, g: 10 }, { at: 30, n: '小夥伴', h: 1.1, g: 15 }, { at: 80, n: '大夥伴', h: 1.45, g: 20 }, { at: 150, n: '閃亮夥伴', h: 1.7, g: 30 }];
export const MAX = STAGES.at(-1).at, GIFT_EVERY = 20, GIFT_MAX = 5;
export const stageOf = x => { let i = 0; STAGES.forEach((s, k) => { if (x >= s.at) i = k; }); return i; };
export const need = p => p.boss ? { kill: 3, fruit: 80 } : p.rare ? { kill: 3, fruit: 40 } : { kill: 5, fruit: 20 };
const kills = n => rd(DEX).kill?.[n] | 0;
const changed = (type = 'pet-change', detail) => { try { window.dispatchEvent(new CustomEvent(type, { detail })); } catch {} };

// 🥚 第一顆蛋（v459）：有寵物、還沒送過才送，只送一次。選第一隻寵物時就放好；舊存檔在答對第一題時先補上再計數，不用先開手冊
export function firstEgg(s) { if (!Object.keys(s.own).length) return false; const e = s.egg ||= {}; if (e.gave) return false; e.gave = 1; if (e.nest) (e.bag ||= []).push('a'); else e.nest = { k: 'a', n: 0 }; return true; }
export function onAnswer(ok) {
  if (!ok) return; let D = null; try { D = DN?.onAnswer(); } catch (e) { console.warn('每日新驚喜', e); }   // 🌟 v461 今日玩法：算幾倍
  const s = state(); s.fruit += 1 + (D?.fruit | 0); firstEgg(s); if (s.egg?.nest) s.egg.nest.n = (s.egg.nest.n | 0) + (D?.egg || 1); if (D?.gold) { const t = s.tr ||= {}; t.owe = (t.owe | 0) + D.gold; }   // 🥚 v457 孵蛋
  { const t = s.tr?.now; if (t && (t.n | 0) < 10) t.n = Math.min(10, (t.n | 0) + (D?.trip || 1)); }   // 🎒 v460 探險：10 題就回來
 
  if (s.on && s.own[s.on] && s.gift < GIFT_MAX && (s.c += D?.gift || 1) >= GIFT_EVERY) { s.c = 0; s.gift++; }
  put(s); if (D?.gold) TR?.pay(); changed('pet-fruit', s.fruit);
}
export function choose(n) { const s = state(), p = petOf(n); if (!p?.first || Object.keys(s.own).length) return false; s.own[n] = { x: 0 }; s.on = n; s.fruit += 10; firstEgg(s); put(s); changed(); return true; }   // 第一隻：免費，再送 10 顆星星果
export function befriend(n) { const s = state(), p = petOf(n); if (!p || s.own[n] || !Object.keys(s.own).length) return false; const d = need(p); if (kills(n) < d.kill || s.fruit < d.fruit) return false;
  s.fruit -= d.fruit; s.own[n] = { x: 0 }; s.on = n; put(s); changed(); return true; }
export function feed(n, k) { const s = state(), o = s.own[n]; if (!o) return null; k = Math.min(k, s.fruit, MAX - o.x); if (k <= 0) return null; const a = stageOf(o.x); s.fruit -= k; o.x += k; put(s); const b = stageOf(o.x); changed('pet-change', { fed: 1, up: b > a }); return { k, up: b > a, stage: b }; }
export function follow(n) { const s = state(); if (n && s.tr?.now?.who?.includes(n)) return; s.on = n && s.own[n] ? n : ''; put(s); changed(); }
export const giftGold = s => (STAGES[stageOf(s.own[s.on]?.x | 0)].g) * s.gift;
export function takeGift(gold) { const s = state(); if (!s.gift || !gold) return 0; const g = giftGold(s); s.gift = 0; put(s); gold(g); return g; }   // 先清掉再給，連點也只會拿到一次
export const hasNew = () => { const s = state(); return !Object.keys(s.own).length || s.gift > 0 || !!EG?.ready() || !!TR?.back(); };   // 手冊紅點

let EG = null; if (typeof window !== 'undefined') import('./孵蛋.js').then(m => { EG = m; }).catch(e => console.warn('孵蛋', e));
let DN = null; if (typeof window !== 'undefined') import('./每日新驚喜.js').then(m => { DN = m; }).catch(e => console.warn('每日新驚喜', e));   // 🌟 v461
let TR = null; if (typeof window !== 'undefined') import('./寵物探險.js').then(m => { TR = m; }).catch(e => console.warn('寵物探險', e));   // 🎒 v460
let SK = null; if (typeof window !== 'undefined') import('./寵物技能.js').then(m => { SK = m; }).catch(e => console.warn('寵物技能', e));
let RD = null; if (typeof window !== 'undefined') import('./騎寵物.js').then(m => { RD = m; }).catch(e => console.warn('騎寵物', e));   // 🐎 v458
// ── 冒險手冊「🐾 寵物」這一頁 ──
let msg = '', sub = 'me';   // sub：小分頁 me 我的夥伴／egg 孵蛋／trip 探險／all 全部夥伴（v462）
export function page(IMG) {
  const I0 = IMG; IMG = n => petOf(n)?.boss ? `../模型/圖鑑/${encodeURIComponent(n)}.webp` : I0(n);
  const s = state(), ids = Object.keys(s.own), pic = (n, css = '') => { const one = /怪物\//.test(IMG(n)); return `<div class="pic" style="background-image:url('${IMG(n)}')${one ? '' : ';background-size:contain;background-position:center bottom'}${css}"></div>`; };
  const bag = `<div class="sum">🍎 星星果 <b style="font-size:19px">${s.fruit}</b> 顆・答對一題就有一顆，在哪裡答題都算</div>`, m = msg ? `<div class="q" style="background:#fff3c4;border-color:#e0a020"><div class="n"><b>${msg}</b></div></div>` : ''; msg = '';
  if (!ids.length) return `${bag}<div class="q"><div class="n"><b>🎉 選一隻當你的第一個夥伴！</b><small>牠會跟著你到處走。答對題目、餵牠星星果，牠就會長大</small></div></div>
    <div class="grid" style="grid-template-columns:repeat(3,1fr)">${PETS.filter(p => p.first).map(p => `<div class="card">${pic(p.n)}<b>${p.n}</b><button class="tab on" style="margin-top:8px;padding:11px 20px" data-pick="${p.n}">選牠！</button></div>`).join('')}</div>`;
  let top = ''; const n = s.on;
  if (n) { const x = s.own[n].x | 0, i = stageOf(x), nx = STAGES[i + 1], full = x >= MAX, w = nx ? (x - STAGES[i].at) / (nx.at - STAGES[i].at) * 100 : 100;
    const b = (k, t) => `<button class="tab on" style="padding:11px 18px" data-feed="${k}" ${s.fruit < 1 ? 'disabled' : ''}>${t}</button>`;
    top = `<div class="q" style="padding:12px 16px;border-color:#c9a227">${pic(n, ';margin:0;flex:none;height:130px')}<div class="n"><b style="font-size:21px">${n}・${'⭐'.repeat(i + 1)} ${STAGES[i].n}</b>
      <div style="height:16px;border-radius:9px;background:#e0cfa0;overflow:hidden;margin:9px 0 5px"><div style="height:100%;width:${w}%;background:linear-gradient(90deg,#f0a020,#ffe27a)"></div></div>
      <small>${full ? '已經長到最大，全身閃閃發光！' : `再吃 ${nx.at - x} 顆，就會變成「${nx.n}」`}</small>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:9px">${full ? '' : b(5, '🍎 餵 5 顆') + b(999, '🍎 餵到升級')}<button class="tab" style="padding:11px 18px" data-on="">🏠 讓牠休息</button></div></div></div>
      <div class="q"><div class="n"><b>🎁 牠找到的禮物 ${s.gift} / ${GIFT_MAX} 份</b><small>${s.gift ? (window.__TRAIN?.gold ? `打開可以拿到 💰 ${giftGold(s)}` : '回到城鎮就能打開') : `帶著牠再答對 ${GIFT_EVERY - s.c} 題，牠就會找到一份禮物`}</small></div>${s.gift && window.__TRAIN?.gold ? '<button class="tab on" style="flex:none;padding:11px 20px" data-gift>打開 🎁</button>' : ''}</div>`;
    if (RD) top += `<div class="q ride"><div class="n"><b>${RD.SEAT[n] ? full ? '🐎 可以騎了！' : '🔒 長大就能騎' : '🐾 牠喜歡跟在你旁邊走'}</b><small>${RD.SEAT[n] ? full ? '在地圖上按右下角的「騎上寵物」，跑得更快！碰到魔物會先下來再戰鬥' : '長成「閃亮夥伴」，就能騎著牠在地圖上跑，還會跑得更快' : '名字旁邊有 🐎 的夥伴，長成「閃亮夥伴」就能騎'}</small></div></div>`;
    top += SK?.skillHTML(n, x) || '';
  } else top = '<div class="q"><div class="n"><b>🏠 夥伴都在休息</b><small>選一隻夥伴，請牠出來一起走</small></div><button class="tab on" style="flex:none;padding:13px 18px" data-ps="all">選夥伴 ▶</button></div>';
  const own = PETS.filter(p => s.own[p.n]), sn = rd(DEX).seen || {}, rank = p => { const k = kills(p.n), d = need(p); return k >= d.kill ? 0 : k || sn[p.n] ? 1 : 2; }, rest = PETS.filter(p => !s.own[p.n]).sort((a, b) => rank(a) - rank(b));   // 可以做朋友的排前面，沒遇過的排最後
  const cards = f => own.filter(f).map(p => `<div class="card">${pic(p.n)}<b>${p.n}${RD?.SEAT[p.n] ? ' 🐎' : ''}</b><span class="st">${'⭐'.repeat(stageOf(s.own[p.n].x | 0) + 1)}</span><button class="tab ${p.n === n ? '' : 'on'}" style="display:block;width:100%;margin-top:6px;padding:10px 4px" data-on="${p.n}" ${p.n === n || TR?.away(p.n) ? 'disabled' : ''}>${p.n === n ? '正跟著你' : TR?.away(p.n) ? '🎒 探險中' : '帶牠出門'}</button></div>`)
    .concat(rest.filter(f).map(p => { const d = need(p), k = kills(p.n), known = sn[p.n] || k > 0, can = k >= d.kill, ok = can && s.fruit >= d.fruit;
      return `<div class="card">${pic(p.n, known ? '' : ';filter:brightness(0) opacity(.45)')}<b>${known ? p.n + (RD?.SEAT[p.n] ? ' 🐎' : '') : '？？？'}${p.rare ? ' ✨' : p.boss ? ' 👑' : ''}</b>${can ? `<button class="tab ${ok ? 'on' : ''}" style="display:block;width:100%;margin-top:6px;padding:10px 4px" data-friend="${p.n}" ${ok ? '' : 'disabled'}>${ok ? '做朋友' : '果子不夠'} 🍎${d.fruit}</button>` : `<small style="display:block;margin-top:8px;line-height:1.5;font-size:13.5px;color:#7a5a30">${known ? `打贏牠 ${k} / ${d.kill} 次` : '還沒遇過牠'}</small>`}</div>`; })).join('');
  TR?.pay(); const dot = { me: s.gift > 0 && !!window.__TRAIN?.gold, egg: !!EG?.ready(), trip: !!TR?.back() }, tabs = [['me', '💛 我的夥伴'], ['egg', '🥚 孵蛋'], ['trip', '🎒 探險'], ['all', `🐾 全部 ${own.length}/${PETS.length}`]];
  const bar = `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 10px">${tabs.map(([k, l]) => `<button class="tab ${sub === k ? 'on' : ''}" data-ps="${k}" style="position:relative;padding:12px 4px;font-size:clamp(13px,2.1vw,16px);white-space:normal">${l}${dot[k] ? '<i class="stDot"></i>' : ''}</button>`).join('')}</div>`;
  return bar + bag + m + (sub === 'egg' ? EG?.html() || '' : sub === 'trip' ? TR?.html() || '' : sub === 'all' ? `<div class="sum" style="margin-top:12px">夥伴 <b>${own.length} / ${PETS.length}</b>・打贏一種魔物幾次，再送牠星星果，就能做朋友（✨ 是稀有的）</div><div class="grid">${cards(p => !p.boss)}</div><div class="sum" style="margin-top:14px">👑 <b>迷你首領</b>・打贏首領 3 次，再送 80 顆星星果，牠就會變成小小隻跟著你</div><div class="grid">${cards(p => p.boss)}</div>` : top);
}
let onEgg = null; if (typeof window !== 'undefined') window.addEventListener('egg-done', () => onEgg?.());   // 蛋孵完，手冊重畫
export function wire(el, redraw) {
  const on = (q, f) => el.querySelectorAll(q).forEach(b => b.addEventListener('click', () => { f(b); redraw(); }));
  onEgg = () => { if (el.isConnected && getComputedStyle(el).display !== 'none') redraw(); };
  el.querySelectorAll('[data-ps]').forEach(b => b.addEventListener('click', () => { sub = b.dataset.ps; redraw(); el.querySelector('.bd').scrollTop = 0; }));
  TR?.wire(el, redraw);
  on('[data-pick]', b => { if (choose(b.dataset.pick)) msg = `💛 ${b.dataset.pick}成為你的夥伴了！送你 10 顆星星果，餵牠吃吃看`; });
  on('[data-friend]', b => { if (befriend(b.dataset.friend)) msg = `💛 ${b.dataset.friend}和你做朋友了！`; });
  on('[data-on]', b => follow(b.dataset.on));
  on('[data-feed]', b => { const s = state(), x = s.own[s.on]?.x | 0, nx = STAGES[stageOf(x) + 1], r = feed(s.on, Math.min(+b.dataset.feed, nx ? nx.at - x : 0)); if (r) msg = r.up ? `🎉 ${s.on}長大了！變成「${STAGES[r.stage].n}」${SK ? `，學會新招式「${SK.newSkill(s.on, r.stage)}」！` : ''}` : `😋 ${s.on}吃了 ${r.k} 顆星星果，好開心！`; });
  on('[data-gift]', () => { const g = takeGift(window.__TRAIN?.gold); if (g) msg = `🎁 打開禮物，得到 💰 ${g}！`; });
}
