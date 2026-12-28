// ════════ 鍛造師傅・岩爺的鍛造坊：合成配方＋合成特效 ════════
// 依賴主程式的 window.__G（NPCS、P、toast、TICKS、label、ground）
// 配方數值：../資料/合成配方.js（遊戲機制.md 第 6 節）；特效：../合成特效試玩/index.html?embed（同一份程式）
// Lv10 開店（YI 2026-12-21 定案）；岩爺也開防具鋪（防具.js），說話時先選一個；網址加 ?craft 可跳過等級限制（測試用）
import { RECIPES, RECIPE_KINDS, MATERIAL_FAMILIES, CRAFT_FAIL_PITY } from '../資料/合成配方.js';
import { brewOf, settleKeeps, setOf, KEEP_GOLD } from '../資料/合成道具.js';
import { GEAR, TEMPER, canTemper, tempered, markTemper, gearOf, effText, RANKS, SLOTS, hasGear, wearGear, wornGear } from '../資料/合成裝備.js';
import { itemIcon } from '../資料/道具圖示.js';   // 道具圖示（程式畫的 SVG）

const G = window.__G;
const { NPCS, P, toast, TICKS } = G;
const OPEN_LV = 10;
const TEST = /[?&]craft\b/.test(location.search);

// ── 存檔：3D 版自己的 key，絕不碰舊版 xiao-si-rpg-* ──
const SAVE_KEY = 'stardust3d-craft-v1';
const S = (() => { try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; } catch { return {}; } })();
S.bag ||= {}; S.made ||= []; S.fails |= 0;
// 2026-12-23：每次打開／合成前重讀存檔（市集賣材料、進化試煉扣石頭、試煉塔送星核都會直接改存檔，不重讀會被舊資料蓋回去）
const reload = () => { let T; try { T = JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; } catch { T = {}; } for (const k of Object.keys(S)) delete S[k]; Object.assign(S, T); S.bag ||= {}; S.made ||= []; S.fails |= 0; };
const persist = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch {} };
const heroLv = () => { try { const h = JSON.parse(localStorage.getItem('stardust3d-heroes-v1')) || {}; return h.lv?.[h.cur || 'sword']?.lv || 1; } catch { return 1; } };
const isOpenShop = () => TEST || heroLv() >= OPEN_LV;
let CMP = null; import('../資料/背包內容.js').then(m => CMP = m.compare).catch(() => {});   // 比較新舊裝備的數字，跟背包同一套
const effOf = r => { const g = gearOf(r.out); if (g) { const n = { ...wornGear(), [g.slot]: g }; if (g.slot === 'weapon') delete n.shop; return `<span style="color:${RANKS[g.rank].c}">${g.rank} ${'★'.repeat(RANKS[g.rank].s)}</span>　${SLOTS[g.slot]}・${effText(g)}${g.slot === 'head' ? '（頭和腳一次只能穿一件）' : ''}${CMP && !g.note && wornGear()[g.slot] !== g ? CMP(n) : ''}`; }
  const b = brewOf(r.out), s = setOf(r.out); return b ? '⚔️ 戰鬥中使用：' + b.desc : r.kind === 'quest' ? `🏅 收藏品：第一次做出來送 💰 ${KEEP_GOLD}${s ? `；${s.n}兩個都有，再送稀有材料` : ''}` : r.kind === 'material' ? '🔨 合成其他東西的材料' : ''; };
const nightOpen = () => { try { return (JSON.parse(localStorage.getItem('stardust3d-diff-v1')).won?.['星焰獅王']?.[0] | 0) > 0; } catch { return false; } };   // 黑夜森林開了，才看得到月露的配方
const has = n => S.bag[n] | 0;
const enough = r => r.need.every(([n, q]) => has(n) >= q);

// 第一次見面送的練習材料（剛好做兩瓶小草藥水）
const STARTER = [['草藥', 4], ['晨露珠', 2]];

// ── 介面 ──
const css = document.createElement('style');
css.textContent = `
#craft{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:#0009;z-index:210;font-family:'Microsoft JhengHei','PingFang TC',sans-serif}
#craft .box{width:min(820px,95vw);max-height:90vh;display:flex;flex-direction:column;background:linear-gradient(#3a2716,#22160c);border:3px solid #c9a227;border-radius:18px;box-shadow:0 10px 40px #000a;color:#fff;padding:16px 18px}
#craft h2{margin:0 0 4px;color:#ffe27a;font-size:24px;letter-spacing:2px}
#craft .say{color:#f2dfc0;font-size:15.5px;margin-bottom:8px}
#craft .box{position:relative}#craft .pity{position:absolute;right:22px;top:20px;font-size:14px;color:#ffe27a}
#craft .pity i{display:inline-block;width:13px;height:13px;border-radius:50%;margin-left:4px;background:#2b2119;border:2px solid #7a5a32;vertical-align:-2px}
#craft .pity i.on{background:radial-gradient(#fff6c8,#ffb02e);box-shadow:0 0 8px #ffb02e;border-color:#fff1b0}
#craft .tabs{display:flex;gap:6px;margin:4px 0 8px;flex-wrap:wrap}
#craft .tabs button{padding:7px 14px;border-radius:18px;border:2px solid #6b4a22;background:#3a2716;color:#f2dfc0;font:700 15px inherit;cursor:pointer}
#craft .tabs button.on{background:linear-gradient(#ffcf5a,#e09a22);color:#3a2000;border-color:#fff2b8}
#craft .list{overflow:auto;flex:1;min-height:120px;padding-right:4px}
#craft .row{display:flex;align-items:center;gap:12px;background:#ffffff0d;border:1px solid #ffffff22;border-radius:12px;padding:9px 12px;margin:6px 0}
#craft .row .t{flex:1}
#craft .row .oi{width:54px;height:54px;flex:none;border-radius:12px;background:radial-gradient(#ffffff30,#ffffff06);display:flex;align-items:center;justify-content:center}
#craft .row .oi svg{width:92%;height:92%;filter:drop-shadow(0 2px 3px #0007)}#craft .row .oi.unk{font-size:28px;font-weight:900;color:#ffd77acc;border:1px dashed #c9a22788;text-shadow:0 0 10px #ffb02e88}
#craft .need svg,#craft .bag svg{width:22px;height:22px;vertical-align:-6px;margin-right:2px}
#craft .bag{flex:none}
@media (max-height:520px){#craft .row .oi{width:40px;height:40px}#craft .box{max-height:96vh;padding:8px 14px}#craft h2{font-size:19px}#craft .say{font-size:13.5px;margin-bottom:4px}#craft .tabs{margin:2px 0 4px}#craft .tabs button{padding:4px 12px;font-size:14px}#craft .list{min-height:80px}#craft .row{margin:4px 0;padding:6px 10px}#craft .bag{max-height:60px;margin-top:6px;line-height:1.7}#craft .close{margin-top:6px;padding:6px 34px;font-size:15px}}
#craft .row b{font-size:18px;color:#fff3c8}
#craft .row .rate{font-size:13px;color:#cdb68a;margin-left:6px}
#craft .row .need{font-size:14px;margin-top:3px;color:#e8d8bc}
#craft .row .need span{display:inline-block;margin-right:10px}
#craft .row .need .no{color:#ff8a7a}
#craft .row .need .ok{color:#9fe58a}
#craft .row .hint{font-size:13.5px;color:#ffd77a;font-style:italic;margin-top:3px}
#craft .row.hid{border-color:#c9a22788;background:#c9a2270f}
#craft .row button{flex:none;min-width:96px;padding:10px 14px;border:none;border-radius:22px;font:900 16px inherit;cursor:pointer;background:linear-gradient(#ff9b3d,#d4521b);color:#fff;box-shadow:0 3px 0 #8a3008}
#craft .row button:disabled{background:#4a4038;color:#998a78;box-shadow:none;cursor:default}
#craft .bag{margin-top:10px;font-size:14px;color:#e8d8bc;line-height:1.9;max-height:20vh;overflow:auto}
#craft .eff{font-size:16px;color:#bff0a0;margin:2px 0 4px}
#craft .cp{display:inline-block;margin:2px 8px 2px 0;padding:1px 8px;border-radius:8px;background:#0005;color:#e8e0d0}#craft .cp b{font-size:inherit!important}#craft .cp.up{color:#8dffa0}#craft .cp.dn{color:#ff9a8a}#craft .row button.have{background:#3aa05a;color:#fff}
#craft .bag b{color:#ffe27a}
#craft .bag span{display:inline-block;background:#0005;border-radius:10px;padding:0 8px;margin:0 4px 4px 0}
#craft .close{display:block;margin:10px auto 0;padding:9px 40px;border:2px solid #c9a227;border-radius:24px;background:transparent;color:#ffe27a;font-size:17px;cursor:pointer}
#craftFx{position:fixed;inset:0;width:100%;height:100%;border:0;z-index:220;display:none;background:#120c08}
#craftNext{position:fixed;left:50%;bottom:7%;transform:translateX(-50%);z-index:230;display:none;padding:13px 44px;border-radius:28px;border:2px solid #fff1b0;background:linear-gradient(#ffcf5a,#e09a22);color:#3a2000;font:900 19px 'Microsoft JhengHei',sans-serif;cursor:pointer;box-shadow:0 4px 18px #000a}
`;
document.head.appendChild(css);
const box = document.createElement('div'); box.id = 'craft'; document.body.appendChild(box);
const next = document.createElement('button'); next.id = 'craftNext'; next.textContent = '收下 ▶'; document.body.appendChild(next);
let fx = null;   // 特效 iframe（第一次合成才載入）

// ── 淬鍊（v412）：3 個傳說之印 → 1 件星神裝備主要數值提高、名字變金色；每件一次，先確認再做，一定成功 ──
let askT = null;
function temperList() {
  const n = has(TEMPER.item), L = GEAR.filter(g => g.rank === '星神' && hasGear(g.id)), c = RANKS['星神・淬鍊'].c;
  return `<div class="row"><div class="oi">${itemIcon(TEMPER.item, 54)}</div><div class="t"><b>${TEMPER.item} ${n} 個</b><div class="need">打贏「傳說」難度的首領可以拿到。每 ${TEMPER.n} 個，可以把 1 件星神裝備淬鍊得更強，名字會變成金色。</div></div></div>`
    + (L.length ? L.map(g => { const ok = canTemper(g.id), now = gearOf(g.id); return `<div class="row"><div class="oi">${itemIcon(g.id, 54)}</div><div class="t"><b ${ok ? '' : `style="color:${c}"`}>${ok ? '' : '✨ '}${g.id}</b><div class="eff">${effText(now)}${ok ? ` → <span style="color:${c}">${effText(tempered(g.id))}</span>` : ''}</div></div>${ok ? `<button data-tp="${g.id}" ${n >= TEMPER.n ? '' : 'disabled'}>${askT === g.id ? '確定淬鍊' : `淬鍊（${Math.min(n, TEMPER.n)}/${TEMPER.n}）`}</button>` : '<span class="rate">✔ 淬鍊過了</span>'}</div>`; }).join('')
      : '<div class="row"><div class="t"><div class="need">你還沒有星神裝備。先在「裝備」做一件星神等級的吧！</div></div></div>');
}
function doTemper(id) {
  reload(); if (!canTemper(id) || has(TEMPER.item) < TEMPER.n) return render('傳說之印還不夠喔。');
  if (askT !== id) { askT = id; return render(`要用 ${TEMPER.n} 個${TEMPER.item}淬鍊「${id}」嗎？想好了，再按一次「確定淬鍊」。`); }
  askT = null; if (!markTemper(id)) return render('剛剛沒有存好，再試一次。'); S.bag[TEMPER.item] -= TEMPER.n; persist(); window.dispatchEvent(new Event('gear-change'));
  toast(`✨ ${id} 淬鍊成功！${effText(gearOf(id))}`); render(`看，「${id}」發出金色的光了！`);
}

let isOpen = false, tab = 'potion', busy = false;
const LINES = ['材料帶來了嗎？爐火已經燒得正旺！', '失敗也不怕，材料我不會收走的。', '保底燈亮滿兩格，下一次一定成功！', '配方書裡還有好幾頁，我自己都忘了……'];
function render(msg) {
  const list = RECIPES.filter(r => r.kind === tab && (!r.night || nightOpen() || has(r.out))), T = tab === 'temper';
  box.innerHTML = `<div class="box">
    <span class="pity">保底燈${[0, 1].map(i => `<i class="${i < S.fails ? 'on' : ''}"></i>`).join('')}</span><h2>🔨 岩爺的鍛造坊</h2>
    <div class="say">岩爺：「${msg || LINES[Math.floor(Math.random() * LINES.length)]}」</div>
    <div class="tabs">${Object.entries(RECIPE_KINDS).map(([k, v]) => `<button data-tab="${k}" class="${k === tab ? 'on' : ''}">${v}</button>`).join('')}<button data-tab="temper" class="${T ? 'on' : ''}">🌟 淬鍊</button></div>
    <div class="list">${T ? temperList() : list.map(r => {
      const known = !r.hidden || S.made.includes(r.id) || enough(r);
      const need = r.need.map(([n, q]) => `<span class="${has(n) >= q ? 'ok' : 'no'}">${itemIcon(n, 22)}${n} ${has(n)}/${q}</span>`).join('');
      return `<div class="row ${r.hidden ? 'hid' : ''}">${known ? `<div class="oi">${itemIcon(r.out, 54)}</div>` : '<div class="oi unk">？</div>'}<div class="t"><b>${known ? (gearOf(r.out)?.tp ? `<span style="color:${RANKS['星神・淬鍊'].c}">✨ ${r.out}</span>` : r.out) : '？？？'}</b><span class="rate">成功率 ${Math.round(r.rate * 100)}%${r.hidden ? '・隱藏配方' : r.night ? '・黑夜森林' : r.town ? '・村民訂製（信物＝城鎮任務、村民請求）' : ''}</span>
        ${known && effOf(r) ? `<div class="eff">${effOf(r)}</div>` : ''}${known ? `<div class="need">${need}</div>` : ''}${r.hidden && !known ? `<div class="hint">${r.hint || '隱藏配方'}</div>` : ''}</div>
        ${gearOf(r.out) && hasGear(r.out) ? `<button data-wear="${r.out}" class="have">${wornGear()[gearOf(r.out).slot]?.id === r.out ? (r.out === '夜行提燈' ? '✔ 帶著' : '✔ 穿著中') : r.out === '夜行提燈' ? '帶著走' : '穿上'}</button>` : `<button data-go="${r.id}" ${enough(r) ? '' : 'disabled'}>合成</button>`}</div>`;
    }).join('')}</div>
    <div class="bag"><b>🎒 背包：</b>${Object.entries(S.bag).filter(([, q]) => q > 0).map(([n, q]) => `<span>${itemIcon(n, 22)}${n} ×${q}</span>`).join('') || '（空空的，去冒險撿材料吧）'}</div>
    <button class="close">離開鍛造坊（Esc）</button></div>`;
}
box.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) { if (e.target === box) closeCraft(); return; }
  if (b.classList.contains('close')) return closeCraft();
  if (b.dataset.tab) { tab = b.dataset.tab; askT = null; return render(); }
  if (b.dataset.tp) return doTemper(b.dataset.tp);
  if (b.dataset.wear) { wearGear(b.dataset.wear); const y = box.querySelector('.list')?.scrollTop | 0; render(wornGear()[gearOf(b.dataset.wear).slot]?.id === b.dataset.wear ? (b.dataset.wear === '夜行提燈' ? '帶著它，走夜路就不怕黑了！' : `${b.dataset.wear}，穿起來真好看！`) : '先收起來也好。'); const l = box.querySelector('.list'); if (l) l.scrollTop = y; return; }
  if (b.dataset.go) craft(RECIPES.find(r => r.id === b.dataset.go));
});

function loadFx() {
  if (fx) return fx.ready;
  fx = document.createElement('iframe'); fx.id = 'craftFx'; fx.src = '../合成特效試玩/index.html?embed';
  // v440：特效頁讀不到（沒網路）就放棄，合成照樣完成；以前會一直等，鍛造坊關不掉
  const me = fx; let end = 0;
  me.ready = new Promise(ok => { const no = () => { end = 1; me.remove(); if (fx === me) fx = null; ok(false); }, t = setTimeout(no, 12000);
    const wait = () => { if (end) return; let D = null, C = null; try { D = me.contentDocument; C = me.contentWindow?.__C?.play; } catch {} if (C) { clearTimeout(t); return ok(true); } if (!D || D.getElementById('boot')) { clearTimeout(t); return no(); } setTimeout(wait, 100); };
    me.onload = wait; me.onerror = no; });
  document.body.appendChild(fx); return fx.ready;
}
async function craft(r) {
  if (busy || !r) return; reload(); if (!enough(r)) { render('材料不夠喔！'); return; } busy = true;
  const guaranteed = S.fails >= CRAFT_FAIL_PITY || r.rate >= 1;
  const ok = guaranteed || Math.random() < r.rate;
  const first = !S.made.includes(r.id);
  const result = !ok ? 'fail' : (r.hidden && first ? 'hidden' : 'ok');
  const pity = ok && S.fails >= CRAFT_FAIL_PITY && r.rate < 1;
  // 先算好、存檔，特效只是播放（中途關掉也不會少東西）
  if (ok) { r.need.forEach(([n, q]) => S.bag[n] = has(n) - q); S.bag[r.out] = has(r.out) + 1; if (first) S.made.push(r.id); S.fails = 0; }
  else S.fails = Math.min(CRAFT_FAIL_PITY, S.fails + 1);   // 失敗不扣材料
  const gift = settleKeeps(S);
  persist(); if (gift.gold) G.addGold(gift.gold);
  box.style.display = 'none';
  try {
  if (await loadFx()) { fx.style.display = 'block'; fx.focus();
  const fails = result === 'fail' ? S.fails - 1 : 0;
  await fx.contentWindow.__C.play({ kind: r.kind, out: r.out, rate: r.rate, need: r.need, result, pity, hint: r.hint, fails, seen: !first });
  next.textContent = ok ? '收下 ▶' : '再來一次 ▶'; next.style.display = 'block';
  await new Promise(res => next.onclick = res);
  } else toast(ok ? `🎉 合成成功：${r.out}` : '💨 這次沒有成功，材料都還在'); } catch (e) { console.warn('合成特效', e); }
  next.style.display = 'none'; if (fx) fx.style.display = 'none'; busy = false;
  if (isOpen) { box.style.display = 'flex'; render(ok ? `${r.out} 放進背包了！${gearOf(r.out) ? (r.out === '夜行提燈' ? '按「帶著走」試試看！' : '按「穿上」試試看！') : ''}${gift.msgs.join('；')}` : '別灰心，材料都還在，再試一次！'); }
}

function openCraft() {
  if (!isOpenShop()) { toast(`🔨 鍛造坊準備中・Lv${OPEN_LV} 開放（目前 Lv ${heroLv()}）`); return; }
  reload(); isOpen = true; let msg;
  if (!S.greeted) {
    S.greeted = true; STARTER.forEach(([n, q]) => S.bag[n] = has(n) + q); persist(); tab = 'potion';
    msg = '你也到 Lv10 啦！來，這些草藥和晨露送你，先做一瓶「小草藥水」試試看——兩份草藥、一顆晨露就行！';
  }
  const gift = settleKeeps(S); if (gift.msgs.length) { persist(); if (gift.gold) G.addGold(gift.gold); msg = '之前做的紀念品，我補禮物給你！' + gift.msgs.join('；'); }   // 舊存檔已經做好的，第一次打開時補發
  render(msg); box.style.display = 'flex';
}
function closeCraft() { if (busy) return; isOpen = false; box.style.display = 'none'; }
addEventListener('keydown', e => {
  if (!isOpen) return;
  if (e.code === 'Escape') closeCraft();
  e.stopImmediatePropagation();   // 開著鍛造坊時，不讓勇者在背後亂跑
}, true);

// ── 接到岩爺身上：岩爺同時開防具鋪（防具.js），說話時先選「防具鋪／合成」 ──
let iwa = null, sign = null, tk = 0, armorOpen = null;
const pick = document.createElement('div'); pick.id = 'craftPick';
pick.style.cssText = 'position:fixed;left:50%;bottom:120px;transform:translateX(-50%);z-index:205;display:none;gap:12px;font-family:Microsoft JhengHei,sans-serif';
document.body.appendChild(pick);
function chooser() {
  const lv = heroLv(), open = isOpenShop();
  pick.innerHTML = `<button data-p="armor">🛡 防具鋪</button><button data-p="craft">${open ? '🔨 合成' : `🔒 合成（Lv${OPEN_LV} 開放，目前 Lv ${lv}）`}</button><button data-p="x">✖</button>`;
  pick.querySelectorAll('button').forEach(b => b.style.cssText = 'padding:12px 20px;border-radius:24px;border:2px solid #c9a227;background:#3a2716ee;color:#ffe27a;font:900 17px inherit;cursor:pointer;box-shadow:0 4px 14px #0008' + (b.dataset.p === 'craft' && !open ? ';opacity:.6' : ''));
  pick.style.display = 'flex';
}
pick.addEventListener('click', e => {
  const p = e.target.closest('button')?.dataset.p; if (!p) return; pick.style.display = 'none';
  if (p === 'armor') (window.__ARMOR?.open || armorOpen)?.(); if (p === 'craft') openCraft();   // 2026-12-23：直接開防具鋪（以前 armorOpen 會被鎮民.js 的包裝換掉，按了只會再跳出這個選單）
});
(function hook(n = 0) {
  iwa = NPCS.find(q => q.name === '鍛造師傅・岩爺');
  if (!iwa) { if (n < 50) setTimeout(() => hook(n + 1), 200); return; }
  sign = G.label(`合成・Lv${OPEN_LV} 開放`, iwa.x, G.ground(iwa.x, iwa.z) + 4.4, iwa.z, '#ffd77a', 0.55);
  TICKS.push(() => {
    // 防具.js 晚一點才掛上自己的 act：把它收下來，換成選單
    if (iwa.act !== chooser && iwa.__shopAct !== chooser) { if (iwa.act) armorOpen = iwa.act; iwa.act = chooser; iwa.btn = '🔨 找岩爺'; }   // 鎮民.js 已經包好（有任務先講任務、講完才開選單）就不要再換掉
    if (++tk % 30) return;
    sign.visible = !isOpenShop();
    const far = Math.hypot(iwa.x - P.x, iwa.z - P.z) > 6;
    if (far) pick.style.display = 'none';
    if (isOpen && !busy && far) closeCraft();
  });
})();
window.__CRAFT = { S, openCraft, craft: id => craft(RECIPES.find(r => r.id === id)), get open() { return isOpen; }, get busy() { return busy; } };
