// 🎒 背包畫面的內容（v381）：按下背包按鈕才載入。分頁：身上穿的／裝備／藥水道具／材料／收藏
// 只讀寫原本的存檔：武器 stardust3d-shop-v1、防具 stardust3d-armor-v1＋stardust3d-heroes-v1、藥水 stardust3d-bag-v1、材料 stardust3d-craft-v1（只讀）
import { ARMORS, ARMOR_KEY, wornArmor, curHeroId } from './防具資料.js';
import { hpFrac, setHpFrac, relicAtk, relicHp, applyBooks } from './背包.js';
import { wornGear, wearGear, clearSlot, wornBody, canTemper, hasGear, gearOf, effText, SLOTS, RANKS, isShoe } from './合成裝備.js'; import { setNote } from './首領套裝.js';
import { RECIPES } from './合成配方.js';
import { counts, takeItem, luckyOn, setOf } from './合成道具.js';
import { itemIcon } from './道具圖示.js';
import { battleMods, formTier } from './勇者能力.js';
import { titleTag } from './三段難度.js';
import { matSources, RELICS, openBook } from './冒險手冊.js';
import { fineName } from './勇者動作.js';
import { owned, seen, markSeen, rd, WEAPONS } from './背包清單.js';

const NAME = { sword: '星落勇者・晨', mage: '星辰法師・瑠星', knight: '鋼盾騎士・雷恩', assassin: '月影刺客・夜', archer: '疾風弓手・颯', berserker: '狂焰鬥士・焰牙' };
const WHO = { sword: '晨', mage: '法師', knight: '騎士', assassin: '刺客', archer: '弓手', berserker: '鬥士' };
const FORM = ['初始形態', '霧嶺皮甲', '晨星騎士鎧', '星君星冠鎧', '天璇星神鎧'];
const TABS = [['me', '👕 身上穿的'], ['gear', '⚔️ 裝備'], ['potion', '🧪 藥水道具'], ['mat', '🌿 材料'], ['keep', '🏅 收藏']];
const EMPTY = {
  gear: '還沒有武器和防具。<br>回星落鎮，找武器商「鐵叔」買武器，找鍛造師傅「岩爺」買防具！',
  potion: '還沒有藥水。<br>星落鎮藥草園的「薄荷」有賣藥水，市集的「小麥」有賣星星餅乾！',
  mat: '還沒有材料。<br>到野外打魔物、開寶箱，就會拿到材料！',
  keep: '還沒有收藏品。<br>野外有很多藏起來的寶箱，打開就會拿到寶物！' };
const BASE = new URL('../模型/', import.meta.url).href, img = p => BASE + p.split('/').map(encodeURIComponent).join('/');

const CSS = `#bagPanel{position:fixed;inset:0;z-index:95;align-items:center;justify-content:center;background:#000a;font-family:"Microsoft JhengHei","PingFang TC",sans-serif}
#bagPanel *{box-sizing:border-box}#bagPanel button{font-family:inherit;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#bagPanel .bx{width:min(1040px,96vw);height:min(720px,94vh);height:min(720px,94dvh);display:flex;flex-direction:column;background:linear-gradient(#4a3118,#241608);border:3px solid #c9a227;border-radius:20px;color:#fff;padding:14px 16px;box-shadow:0 10px 40px #000a}
#bagPanel .hd{display:flex;align-items:center;gap:12px}#bagPanel .hd b{font-size:26px;color:#ffe27a;letter-spacing:2px}#bagPanel .hd span{margin-left:auto;font-size:20px;font-weight:bold;color:#ffe27a}
#bagPanel .x{min-width:96px;min-height:48px;border-radius:14px;border:2px solid #c9a227;background:#0004;color:#ffe27a;font-size:19px;font-weight:bold;cursor:pointer}
#bagPanel .tb{display:flex;gap:8px;margin:10px 0}#bagPanel .tb button{position:relative;flex:1;min-height:50px;padding:4px 6px;border-radius:14px;border:2px solid #8a6430;background:#3a2716;color:#f2dfc0;font-size:19px;font-weight:bold;cursor:pointer}
#bagPanel .tb button.on{background:linear-gradient(#ffcf5a,#e09a22);color:#3a2000;border-color:#fff2b8}
#bagPanel .new::after{content:"";position:absolute;right:-4px;top:-4px;width:16px;height:16px;border-radius:50%;background:#e02020;border:2px solid #fff}
#bagPanel .bd{flex:1;min-height:0;display:flex;gap:14px}
#bagPanel .ls{flex:1;overflow:auto;min-height:0;padding:6px 6px 6px 4px;-webkit-overflow-scrolling:touch}
#bagPanel .gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(142px,1fr));gap:10px}
#bagPanel h4{margin:12px 2px 8px;font-size:19px;color:#ffd98a}#bagPanel h4:first-child{margin-top:0}
#bagPanel .it{position:relative;min-height:138px;padding:8px 6px;border-radius:14px;border:2px solid #ffffff2e;background:#ffffff14;color:#fff;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px}
#bagPanel .it.sel{border-color:#ffe27a;background:#ffe27a2e}#bagPanel .it .pi{height:70px;display:flex;align-items:center;justify-content:center;font-size:48px}#bagPanel .pi img{border-radius:12px;height:100%;max-width:110px;object-fit:contain}
#bagPanel .it .pi svg{width:66px;height:66px}#bagPanel .ls,#bagPanel .dt,#bagPanel .me{scrollbar-width:thin;scrollbar-color:#c9a227 #0004}
#bagPanel .it b{font-size:17px;line-height:1.25}#bagPanel .it small{font-size:16px;color:#ffe9b0;font-weight:bold}#bagPanel .it small.on{color:#8dffa0}
#bagPanel .dt{flex:0 0 320px;overflow:auto;border-radius:16px;background:#0004;border:2px solid #c9a22766;padding:14px;text-align:center;font-size:18px;line-height:1.6}
#bagPanel .dt .pi{height:128px;display:flex;align-items:center;justify-content:center;font-size:90px}#bagPanel .dt h3{margin:6px 0 2px;font-size:23px;color:#ffe27a}#bagPanel .dt p{margin:8px 0;text-align:left}#bagPanel .dt p b{color:#ffd98a}
#bagPanel .go{display:block;width:100%;min-height:54px;margin-top:10px;border:none;border-radius:27px;background:linear-gradient(#ffe27a,#f0a020);color:#4a2a00;font-size:20px;font-weight:bold;cursor:pointer;box-shadow:0 3px 0 #a86a00}
#bagPanel .go.off{background:#3aa05a;color:#fff;box-shadow:0 3px 0 #1f6a38}#bagPanel .nt{margin-top:10px;padding:10px;border-radius:14px;background:#ffffff1c;color:#ffe9b0;font-size:18px;font-weight:bold}
#bagPanel .cp{margin:5px 0;padding:6px 10px;border-radius:10px;background:#0005;font-size:18px;color:#e8e0d0}#bagPanel .cp b{font-size:20px;color:#fff}#bagPanel .cp.up{color:#8dffa0}#bagPanel .cp.dn{color:#ff9a8a}
#bagPanel .dt .go{position:sticky;bottom:0;z-index:1}
#bagPanel .em{height:100%;display:flex;align-items:center;justify-content:center;text-align:center;font-size:22px;line-height:1.8;color:#ffe9b0;padding:20px}
#bagPanel .me{flex:1;display:flex;gap:18px;min-height:0;overflow:auto}#bagPanel .me .po{flex:0 0 38%;display:flex;align-items:center;justify-content:center;border-radius:16px;background:radial-gradient(#6a8ad0,#22305c)}#bagPanel .me .po img{width:100%;height:100%;max-height:500px;object-fit:contain}
#bagPanel .me .rt{flex:1;min-width:0}#bagPanel .me h3{margin:2px 0;font-size:26px;color:#ffe27a}#bagPanel .me .lv{font-size:20px;margin-bottom:8px}
#bagPanel .sl{display:flex;align-items:center;gap:12px;width:100%;min-height:72px;margin:8px 0;padding:6px 14px;border-radius:14px;border:2px solid #c9a22777;background:#ffffff14;color:#fff;font-size:19px;text-align:left;cursor:pointer}#bagPanel .sl .pi{width:58px;height:58px;font-size:38px;display:flex;align-items:center;justify-content:center;flex:none}#bagPanel .sl .pi img{max-width:58px}#bagPanel .sl small{display:block;font-size:16px;color:#ffd98a}#bagPanel .sl i{margin-left:auto;font-style:normal;color:#ffe27a;font-weight:bold;white-space:nowrap}
#bagPanel .st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}#bagPanel .st div{padding:10px 4px;border-radius:14px;background:#0004;text-align:center;font-size:17px}#bagPanel .st b{display:block;font-size:25px;color:#ffe27a}
@media (orientation:portrait){#bagPanel .bx{height:94vh;height:94dvh}#bagPanel .bd.two{flex-direction:column}#bagPanel .dt{flex:0 0 auto;max-height:46%}#bagPanel .dt .pi{height:84px;font-size:62px}#bagPanel .tb{flex-wrap:wrap}#bagPanel .tb button{flex:1 0 30%}}
@media (max-width:600px){#bagPanel .bx{padding:10px}#bagPanel .hd b{font-size:21px}#bagPanel .tb{gap:6px}#bagPanel .tb button{font-size:15.5px;padding:4px 0;white-space:nowrap}#bagPanel .gr{grid-template-columns:repeat(auto-fill,minmax(104px,1fr))}#bagPanel .me{flex-direction:column}#bagPanel .me .po{flex:0 0 230px;height:230px}#bagPanel .me .po img{height:230px}#bagPanel .me .rt{flex:none}#bagPanel .st b{font-size:18px;white-space:nowrap}}
@media (max-height:520px){#bagPanel .bx{height:98vh;height:98dvh;padding:6px 10px}#bagPanel .hd b{font-size:20px}#bagPanel .x{min-height:40px}#bagPanel .tb{margin:5px 0}#bagPanel .tb button{min-height:42px;font-size:16px}#bagPanel .dt{flex-basis:270px;padding:8px}#bagPanel .dt{font-size:16px;line-height:1.4}#bagPanel .dt .pi{height:46px;font-size:36px}#bagPanel .dt .pi svg{width:46px;height:46px}#bagPanel .dt h3{font-size:19px;margin:2px 0}#bagPanel .dt p{margin:4px 0}#bagPanel .it{min-height:112px}#bagPanel .it .pi{height:48px;font-size:34px}#bagPanel .it .pi svg{width:46px;height:46px}#bagPanel .sl{min-height:54px;margin:5px 0}}`;
let root = null, close = null, tab = 'me', sel = null, msg = '';

// ── 目前的勇者 ──
const lv = () => { const H = rd('stardust3d-heroes-v1'); return H.lv?.[curHeroId()]?.lv || 1; };
const maxHp = g => Math.round((100 + (lv() - 1) * 12) * battleMods().hp * relicHp(g));   // 跟各地圖 戰鬥.js 的 maxHp、heroAtk 同一套算法
const atk = g => Math.round((18 + lv() * 3) * battleMods().atk * relicAtk(g));
// ── 比一比：換上之後，哪些數字會變（變多綠色 ▲、變少紅色 ▼）──
const pct = v => Math.round(v * 100) + '%';
const numbers = g => { const m = applyBooks({ ...battleMods() }, g); return [['⚔ 攻擊', atk(g), v => v], ['🛡 防禦', wornBody(g)?.def || 0, v => `+${v}%`], ['❤️ 最大血量', maxHp(g), v => v], ['💥 爆擊率', m.crit, pct], ['📈 連擊加成', m.comboCap, v => '+' + pct(v)], ['✨ 每題能量', Math.round(m.energy), v => '+' + v], ['💰 多拿金幣的機會', m.luck, pct], ['💨 先攻機會', m.first || 0, pct]]; };
export function compare(next) {   // next：換上之後身上的樣子
  const a = numbers(), b = numbers(next), L = a.map(([n, x, f], i) => [n, f(x), f(b[i][1]), b[i][1] - x]).filter(r => r[1] !== r[2]);
  return L.length ? L.map(([n, x, y, d]) => `<div class="cp ${d > 0 ? 'up' : 'dn'}">${n} <b>${x} → ${y}</b> ${d > 0 ? '▲' : '▼'}</div>`).join('') : '<div class="cp">數字跟現在一樣</div>';
}
const wearNext = x => { const g = wornGear(); if (x.c === 'craft') { const n = { ...g, [x.o.slot]: x.o }; if (x.o.slot === 'weapon') delete n.shop; return n; }
  if (x.c === 'weapon') { const n = { ...g, shop: x.k }; delete n.weapon; return n; } const n = { ...g, armor: { id: x.k, def: x.o.def } }; delete n.body; return n; };
const look = () => { const id = curHeroId(), L = rd('stardust3d-look'), a = wornArmor(); if (id === 'sword' && a) return fineName(a.f, ''); return (L.id || 'sword') === id && fineName(L.f || '勇者_動作', L.tint || '') || WHO[id] + '1'; };

// ── 換裝：星落鎮用原本商店的程式；其他地圖直接改同一份存檔，再請地圖換上模型 ──
function wear(id) {
  if (window.__ARMOR) return window.__ARMOR.wear(id);
  if (id) clearSlot('body');
  const h = curHeroId(), a = ARMORS.find(x => x.id === id), A = rd(ARMOR_KEY), H = rd('stardust3d-heroes-v1'); A.owned ||= []; A.worn ||= {}; H.cur ||= h; H.form ||= {}; H.armor ||= {};
  if (a && !A.owned.includes(id)) return;
  if (a) A.worn[h] = id; else delete A.worn[h];
  H.armor[h] = a ? a.tier : 0; const evo = H.evo?.[h] | 0;   // 形態規則跟 防具.js 的 syncForm、選角.js 的 formIdx 一樣
  if (h === 'sword' || a) H.form[h] = a ? a.tier : 0; else if (H.form[h]) H.form[h] = 0;
  const i = H.form[h] ?? evo; const F = { sword: ARMORS.map(x => x.f) }[h];
  const T = { mage: '星辰法師', knight: '鋼盾騎士', assassin: '月影刺客', archer: '疾風弓手', berserker: '狂焰鬥士' }[h];
  const [f, tint] = F ? [i ? F[i - 1] : '勇者_動作', null] : [[`${T}_動作`, null], [`${T}_動作`, 'leather'], [`${T}_進階_動作`, null], [`${T}_進階_動作`, 'gold'], [`勇者_${T}_天璇星神鎧_動作`, null]][i];
  const L = rd('stardust3d-look'), base = L.id === h ? L : { id: h, clip: 'slash', ranged: false };
  try { localStorage.setItem(ARMOR_KEY, JSON.stringify(A)); localStorage.setItem('stardust3d-heroes-v1', JSON.stringify(H)); localStorage.setItem('stardust3d-look', JSON.stringify({ ...base, f, tint })); } catch { return; }
  window.__WEAR?.();
}
function hold(id) {
  if (window.__SHOP?.use) return window.__SHOP.use(id);
  const S = rd('stardust3d-shop-v1'); if (id && !(S.owned || []).includes(id)) return; S.equipped = id; if (id) clearSlot('weapon'); try { localStorage.setItem('stardust3d-shop-v1', JSON.stringify(S)); } catch {}
}
const held = () => window.__SHOP ? window.__SHOP.equipped : rd('stardust3d-shop-v1').equipped || null;
function drink(p) {
  if (p.lucky) { if (!luckyOn() && takeItem(p)) msg = '🍀 幸運符生效了！下一次打贏，一定多拿 1 個材料。'; return; }
  if (!p.heal || counts()[p.id] <= 0 || hpFrac() >= 0.999 || !takeItem(p)) return;
  const f = Math.min(1, hpFrac() + p.heal); setHpFrac(f); if (window.__HERO?.hp != null) window.__HERO.hp = maxHp() * f;
  msg = `❤️ 喝下去了！血量回到 ${Math.round(maxHp() * f)}／${maxHp()}`;
}

// ── 圖 ──
const pic = x => x.c === 'weapon' ? `<img alt="" src="${img(`武器/${x.k}_預覽.png`)}">` : x.c === 'armor' ? `<img alt="" src="${img(`角色/立像/${WHO[curHeroId()]}${x.o.tier + 1}.webp`)}">`
  : x.c === 'relic' ? (RELICS.find(r => r[0] === x.k)?.[1] || '🎁') : x.c === 'book' ? x.o.icon : itemIcon(x.k, 120);
const nameOf = x => x.c === 'weapon' ? x.o.name : x.o?.tp ? `<span style="color:#ffd83a">✨ ${x.k}</span>` : x.k;
const isOn = x => x.c === 'craft' ? wornGear()[x.o?.slot]?.id === x.k : x.c === 'weapon' ? !wornGear().weapon && held() === x.k : x.c === 'armor' && !wornGear().body && wornArmor()?.id === x.k;
const tag = x => isOn(x) ? '<small class="on">✔ 裝備中</small>' : x.c === 'craft' && x.o ? `<small style="color:${RANKS[x.o.rank].c}">${x.o.rank}</small>` : ['pot', 'brew', 'mat', 'quest'].includes(x.c) ? `<small>${x.n} 個</small>` : x.c === 'relic' || x.c === 'book' ? '<small class="on">✔ 有效</small>' : '<small>可以裝備</small>';

function detail(x) {
  if (!x && msg) return `<div class="nt">${msg}</div>`;
  if (!x) return '<div class="em" style="font-size:19px">點一下東西，<br>就能看它有什麼用</div>';
  let s = `<div class="pi">${pic(x)}</div><h3>${nameOf(x)}</h3>`; const on = isOn(x);
  if (x.c === 'weapon') s += `<p>${x.o.eff}</p>${on ? '' : compare(wearNext(x))}<button class="go ${on ? 'off' : ''}" data-hold="${x.k}">${on ? '收起來' : '裝備'}</button>`;
  else if (x.c === 'armor') s += `<p>🛡 防禦 +${x.o.def}%，答錯時少扣一些血。</p>${on ? '' : compare(wearNext(x))}<button class="go ${on ? 'off' : ''}" data-wear="${x.k}">${on ? '脫下來' : '穿上'}</button>`;
  else if (x.c === 'craft' && x.o) { const g = x.o; s += `<div style="color:${RANKS[g.rank].c};font-weight:bold">${g.rank} ${'★'.repeat(RANKS[g.rank].s)}・${SLOTS[g.slot]}</div><p><b>${effText(g)}</b><br>${g.lore}</p>${g.set ? setNote(g.set) : ''}${on || g.note ? '' : compare(wearNext(x))}${canTemper(g.id) ? '<div class="nt">🌟 找岩爺，用 3 個傳說之印可以淬鍊得更強</div>' : ''}`
    + (g.slot === 'head' ? '<div class="nt">👑👢 頭和腳共用一格，一次只能穿一件</div>' : '') + `<button class="go ${on ? 'off' : ''}" data-gear="${g.id}">${on ? (g.slot === 'lamp' ? '收起來' : '脫下來') : g.slot === 'weapon' ? '拿起來' : g.slot === 'lamp' ? '帶在身邊' : '穿上'}</button>`; }
  else if (x.c === 'pot' || x.c === 'brew') { const full = hpFrac() >= 0.999, p = x.o; s += `<p>${p.desc.replace(/的 HP/, '的血量').replace(/^HP /, '血量')}。<br>還有 <b>${x.n}</b> 個。</p>`
    + (p.lucky ? (luckyOn() ? '<div class="nt">🍀 已經有一張生效了，打贏一場後再用</div>' : `<button class="go" data-drink="${p.id}">現在使用</button>`) : !p.heal ? '<div class="nt">⚔️ 戰鬥中使用</div>' : full ? '<div class="nt">❤️ 血量是滿的，先留著吧！<br>戰鬥中也能用</div>' : `<p>❤️ 現在血量 <b>${Math.round(maxHp() * hpFrac())}／${maxHp()}</b></p><button class="go" data-drink="${p.id}">${p.id === 'cookie' ? '吃一個' : '喝一瓶'}</button>`);
    const r = x.c === 'brew' ? RECIPES.filter(q => q.need.some(a => a[0] === x.k)) : []; if (r.length) s += `<p><b>也能用來做：</b>${r.map(q => q.out).join('、')}</p>`; }
  else if (x.c === 'mat') { const src = matSources(x.k), r = RECIPES.filter(q => q.need.some(a => a[0] === x.k) && !q.hidden);
    s += `<p>有 <b>${x.n}</b> 個。</p><p><b>哪裡拿得到：</b><br>${src.length ? src.slice(0, 5).join('<br>') + (src.length > 5 ? '<br>還有其他地方' : '') : '目前沒有固定的地方'}</p><p><b>能做什麼：</b><br>${r.length ? r.slice(0, 8).map(q => q.out).join('、') + (r.length > 8 ? '……' : '') : x.k === '傳說之印' ? '集滿 3 個，找岩爺把 1 件星神裝備淬鍊得更強' : '先收藏起來'}</p>`; }
  else if (x.c === 'quest') s += `<p>你做出來的紀念品，有 <b>${x.n}</b> 個。</p>${(q => q ? `<p><b>${q.n}</b>（兩個都做出來，岩爺會再送稀有材料）：<br>${q.need.join('、')}</p>` : '')(setOf(x.k))}<div class="nt">🏅 收藏品</div>`;
  else if (x.c === 'relic') { const r = RELICS.find(q => q[0] === x.k); s += `<p>${r ? `${r[2]}。<br><b>在哪裡拿到：</b>${r[3]}` : '冒險拿到的寶物。'}</p><div class="nt">✔ 帶在身上就有效，不用裝備</div>`; }
  else if (x.c === 'book') s += `<p>${x.o.desc}。</p><div class="nt">✔ 讀過就一直有效</div>`;
  return s + (msg ? `<div class="nt">${msg}</div>` : '');
}
function me() {
  const id = curHeroId(), G = wornGear(), a = wornBody(G), w = G.weapon ? { id: G.weapon.id, name: G.weapon.id, own: 1 } : WEAPONS.find(q => q.id === held()), L = look(), t = +L.slice(-1) - 1, mh = maxHp();
  return `<div class="me"><div class="po"><img alt="" src="${img(`角色/立像/${L}.webp`)}"></div><div class="rt"><h3>${NAME[id]} ${titleTag()}</h3><div class="lv">⭐ 等級 ${lv()}・${FORM[t] || ''}</div>
    <button class="sl" data-to="${w ? w.id : ''}"><span class="pi">${!w ? '🗡️' : w.own ? itemIcon(w.id, 56) : `<img alt="" src="${img(`武器/${w.id}_預覽.png`)}">`}</span><span><small>武器</small>${w ? w.name : '沒有拿'}</span><i>換 ▶</i></button>
    <button class="sl" data-to="${a ? a.id : ''}"><span class="pi">${a ? itemIcon(a.id, 56) : '🧥'}</span><span><small>身體</small>${a ? a.id : '沒有穿'}</span><i>換 ▶</i></button>
    ${[['head', '👑', '頭或腳（只能穿一件）'], ['acc', '💍', '飾品'], ...(hasGear('月光披風') ? [['cape', '🌙', '披風']] : []), ...(hasGear('夜行提燈') ? [['lamp', '🏮', '提燈']] : [])].map(([s, ic, n]) => `<button class="sl" data-to="${G[s]?.id || ''}"><span class="pi">${G[s] ? itemIcon(G[s].id, 56) : ic}</span><span><small>${n}</small>${G[s] ? `${G[s].id}<small>${effText(G[s])}</small>` : '沒有穿'}</span><i>換 ▶</i></button>`).join('')}
    <div class="st"><div>⚔ 攻擊<b>${atk()}</b></div><div>🛡 防禦<b>+${a ? a.def : 0}%</b></div><div>❤️ 血量<b>${Math.round(mh * hpFrac())}／${mh}</b></div></div></div></div>`;
}
const SEC = { weapon: '⚔️ 武器', armor: '🛡 防具', craft: '🔨 自己做的裝備', weapon2: '🔨 自己做的武器', body2: '🔨 自己做的鎧甲', head2: '🔨 頭或腳（一次只能穿一件）', acc2: '🔨 飾品', cape2: '🌙 披風', lamp2: '🏮 提燈', pot: '🧪 藥水和道具', brew: '⚗️ 自己做的藥水', mat: '', relic: '🎁 寶物', book: '📚 秘笈', quest: '🏅 自己做的紀念品' };
function draw(keep) {
  const S = seen(), all = owned(), y = keep ? root.querySelector('.ls')?.scrollTop | 0 : 0, L = all.filter(x => x.t === tab), gold = rd('stardust3d-progress-v1').gold | 0;
  const x = L.find(q => q.k === sel); if (!x) sel = null;
  const tabs = TABS.map(([k, n]) => `<button data-t="${k}" class="${tab === k ? 'on' : ''} ${tab !== k && all.some(q => q.t === k && !S[q.k]) ? 'new' : ''}">${n}</button>`).join('');
  let body;
  if (tab === 'me') body = `<div class="bd">${me()}</div>`;
  else if (!L.length) body = `<div class="bd"><div class="ls"><div class="em">${EMPTY[tab]}</div></div></div>`;
  else { let h = '', c = null; for (const q of L) { const qc = q.c === 'craft' && q.o ? q.o.slot + '2' : q.c; if (qc !== c) { if (c) h += '</div>'; c = qc; h += (SEC[c] ? `<h4>${SEC[c]}</h4>` : '') + '<div class="gr">'; }
      h += `<button class="it ${q.k === sel ? 'sel' : ''} ${NEW.has(q.k) || !S[q.k] ? 'new' : ''}" data-k="${q.k}"><span class="pi">${pic(q)}</span><b>${nameOf(q)}</b>${tag(q)}</button>`; }
    body = `<div class="bd two"><div class="ls">${h}</div>${tab === 'mat' ? '<button class="go" data-book style="width:auto;padding:0 24px">📖 看全部材料在哪裡拿</button>' : ''}</div><div class="dt">${detail(x)}</div></div>`; }
  root.innerHTML = `<div class="bx"><div class="hd"><b>🎒 背包</b><span>💰 ${window.__G?.getGold?.() ?? window.__HERO?.gold ?? gold}</span><button class="x">✕ 關閉</button></div><div class="tb">${tabs}</div>${body}</div>`;
  for (const q of L) if (!S[q.k]) NEW.add(q.k); markSeen(L.map(q => q.k));   // 看過這一頁：紅點熄掉（這次打開期間卡片上還看得到）
  if (keep) { const l = root.querySelector('.ls'); if (l) l.scrollTop = y; }
}
const NEW = new Set();
function click(e) {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset; e.stopPropagation();
  if (b.classList.contains('x')) return close();
  if (d.t) { tab = d.t; sel = null; msg = ''; return draw(); }
  if (d.k) { sel = d.k; msg = ''; return draw(true); }
  if (d.to != null) { tab = 'gear'; sel = d.to || null; msg = ''; return draw(); }
  if (d.hold) { hold(held() === d.hold ? null : d.hold); return draw(true); }
  if (d.wear) { wear(wornArmor()?.id === d.wear ? null : d.wear); return draw(true); }
  if (d.gear) { const f = hpFrac(); wearGear(d.gear); setHpFrac(f); if (window.__HERO?.hp != null) window.__HERO.hp = maxHp() * f; return draw(true); }
  if (d.drink) { const x = owned().find(q => q.o?.id === d.drink); if (x) drink(x.o); return draw(true); }
  if ('book' in d) { close(); openBook('mat'); }
}
export function show(el, onClose, t) {
  if (root !== el) { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); el.addEventListener('click', click); }
  root = el; close = onClose; tab = t || 'me'; sel = null; msg = ''; NEW.clear(); draw();
}
