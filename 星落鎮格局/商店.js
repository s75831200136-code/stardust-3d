// ════════ 武器商・鐵叔的商店：用金幣買武器、買到的可以切換裝備 ════════
// 依賴主程式的 window.__G（NPCS、P、hero、getGold、addGold、toast、TICKS）
import * as THREE from 'three';
import { GLTFLoader } from '../模型/three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../模型/three/examples/jsm/libs/meshopt_decoder.module.js';

import { clearSlot } from '../資料/合成裝備.js';
const G = window.__G;
const { NPCS, P, toast, TICKS } = G;

// ── 存檔：3D 版自己的 key，絕不碰舊版 xiao-si-rpg-* ──
const SAVE_KEY = 'stardust3d-shop-v1';
const save = (() => { try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; } catch { return {}; } })();
const owned = new Set(save.owned || []);
let equipped = save.equipped || null;
const persist = () => { localStorage.setItem(SAVE_KEY, JSON.stringify({ owned: [...owned], equipped })); if (equipped) clearSlot('weapon'); };   // 武器只有一格：拿商店的，就放下自己做的

// 價格：四個寶箱總共 450 金幣，剛好可以全部買齊
const GOODS = [
  { id: '星落之劍', icon: '🗡️', price: 150, hand: 'R', size: 1.3, name: '斬星・流光聖劍', rank: '傳說', stars: 5,
    lore: '星辰墜落的那一夜，唯有握住此劍之人，能斬開黑暗的盡頭。', desc: '攻擊 +5%。勇者真正的第一把劍。' },
  { id: '星落之盾', icon: '🛡️', price: 90, hand: 'L', size: 0.9, name: '蒼穹守護・星紋聖盾', rank: '史詩', stars: 4,
    lore: '它擋下的不只是攻擊——還有名為「絕望」的東西。', desc: '按住舉盾，展開星光護罩，把星砲台的星球彈反彈回去。' },
  { id: '星弦弓', icon: '🏹', price: 120, hand: 'L', size: 1.3, name: '天狼・破曉之弦', rank: '傳說', stars: 5,
    lore: '弦音響起之時，星光化為箭矢，貫穿千里之外的命運。', desc: '自動瞄準前方目標。射中星靶 💰 +5。' },
  { id: '星輪迴旋鏢', icon: '🌀', price: 60, hand: 'R', size: 0.6, name: '輪迴・星環飛刃', rank: '史詩', stars: 4,
    lore: '無論飛得多遠，它終將回到主人手中——如同命運的輪迴。', desc: '丟出去會飛回來，能把高處、溪上的星光寶石帶回來。' },
  { id: '星爆炸彈', icon: '💣', price: 30, hand: 'R', size: 0.5, name: '星爆・超新星核心', rank: '稀有', stars: 3,
    lore: '裡面封印著一顆小小的超新星。點燃它，世界將為你讓路。', desc: '引信燒 2 秒後爆炸，能炸開有發光裂縫的石頭。' }
];
const RANK_COLOR = { '傳說': '#ffb020', '史詩': '#c07cff', '稀有': '#5ad0ff' };
const nameOf = id => GOODS.find(q => q.id === id)?.name || id;
const sellPrice = w => Math.floor(w.price / 2);   // 賣回：半價（2026-12-23，yi 定案要能賣回）
let askSell = null, askAt = 0;   // 第一次按「賣回」先問一次，再按才真的賣（防手滑）

// ── 介面 ──
const css = document.createElement('style');
css.textContent = `
#shop{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:#0008;z-index:200;font-family:'Microsoft JhengHei','PingFang TC',sans-serif}
#shop .box{width:min(720px,94vw);max-height:88vh;overflow:auto;background:linear-gradient(#1f4268,#16304e);border:3px solid #c9a227;border-radius:18px;box-shadow:0 10px 40px #000a;color:#fff;padding:18px 20px}
#shop h2{margin:0 0 4px;color:#ffe27a;font-size:24px;letter-spacing:2px}
#shop .say{color:#cfe2ff;font-size:15px;margin-bottom:10px}
#shop .gold{float:right;color:#ffe27a;font-weight:bold;font-size:18px}
#shop .row{display:flex;align-items:center;gap:12px;background:#ffffff10;border:1px solid #ffffff22;border-radius:12px;padding:10px 12px;margin:8px 0}
#shop .row img{width:72px;height:72px;object-fit:contain;background:radial-gradient(#ffffff,#d8e4f2);border-radius:12px;flex:none;box-shadow:0 0 12px var(--rc)}
#shop .row .t{flex:1}
#shop .row .t b{font-size:20px;letter-spacing:1px;background:linear-gradient(90deg,#fff6c8,#ffe27a 30%,#fff 50%,#ffe27a 70%,#fff6c8);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 3s linear infinite}
@keyframes shine{to{background-position:-200% 0}}
#shop .row{position:relative;border-color:var(--rc)!important;box-shadow:0 0 14px -4px var(--rc),inset 0 0 18px -10px var(--rc)}
#shop .row .rank{display:inline-block;margin-left:8px;padding:1px 8px;border-radius:10px;font-size:12px;font-weight:bold;color:#1a1a2a;background:var(--rc);vertical-align:3px}
#shop .row .stars{color:var(--rc);font-size:13px;letter-spacing:1px;margin-left:4px;vertical-align:2px}
#shop .row .t .lore{font-style:italic;color:#ffeab0;font-size:14.5px;margin-top:4px}
#shop .row .t .desc{color:#cfe2ff;font-size:13.5px}
#shop .row .t div{font-size:14px;color:#dbe6f5;margin-top:2px}
#shop .row button{flex:none;min-width:110px;padding:10px 14px;border:none;border-radius:24px;font-size:16px;font-weight:bold;cursor:pointer}
#shop .buy{background:linear-gradient(#ffe27a,#f0a020);color:#4a2a00;box-shadow:0 3px 0 #a86a00}
#shop .buy:disabled{background:#556;color:#99a;box-shadow:none;cursor:default}
#shop .eq{background:#2a8ae0;color:#fff;box-shadow:0 3px 0 #155a9a}
#shop .on{background:#3aa05a;color:#fff}
#shop .btns{display:flex;flex-direction:column;gap:6px;flex:none}
#shop .sell{background:#ffffff18;color:#ffe9b0;border:1.5px solid #ffe27a88!important;font-size:14px!important;padding:7px 12px!important}
#shop .sell.ask{background:linear-gradient(#ff9a6a,#e05a3a);color:#fff;border-color:#fff8!important}
#shop .close{display:block;margin:12px auto 0;padding:10px 40px;border:2px solid #c9a227;border-radius:24px;background:transparent;color:#ffe27a;font-size:17px;cursor:pointer}
#bag{position:fixed;left:14px;top:92px;display:flex;gap:6px;z-index:5}
#bag div{width:40px;height:40px;border-radius:10px;background:#1a3a5ccc;border:2px solid #ffffff33;display:flex;align-items:center;justify-content:center;font-size:22px;cursor:pointer;pointer-events:auto}
#bag div.sel{border-color:#ffe27a;box-shadow:0 0 10px #ffe27a}
`;
document.head.appendChild(css);
const shop = document.createElement('div'); shop.id = 'shop'; document.body.appendChild(shop);
const bag = document.createElement('div'); bag.id = 'bag'; document.body.appendChild(bag);

const LINES = ['來了啊，被星星選中的孩子。這裡的每一件，都在等它真正的主人。', '這些都是我用墜落的星鐵，敲了一千個夜晚打出來的！', '錢不夠？去鎮上找找寶箱、射射星靶吧，哈哈！', '武器會挑人的。你看，它在對你發光呢。'];
function render(msg) {
  const g = G.getGold();
  shop.innerHTML = `<div class="box">
    <span class="gold">💰 ${g}</span><h2>⚔️ 鐵叔的武器店</h2>
    <div class="say">鐵叔：「${msg || LINES[Math.floor(Math.random() * LINES.length)]}」</div>
    ${GOODS.map(w => {
      const has = owned.has(w.id), on = equipped === w.id;
      const btn = !has ? `<button class="buy" data-buy="${w.id}" ${g < w.price ? 'disabled' : ''}>💰 ${w.price}</button>`
        : `<div class="btns"><button class="${on ? 'on' : 'eq'}" data-eq="${w.id}">${on ? '✔ 裝備中' : '裝備'}</button>`
          + `<button class="sell${askSell === w.id ? ' ask' : ''}" data-sell="${w.id}">${askSell === w.id ? '確定賣出' : '賣回'} 💰 ${sellPrice(w)}</button></div>`;
      return `<div class="row" style="--rc:${RANK_COLOR[w.rank]}"><img src="../模型/武器/${encodeURIComponent(w.id)}_預覽.png" alt=""><div class="t"><b>${w.icon} ${w.name}</b><span class="rank">${w.rank}</span><span class="stars">${'★'.repeat(w.stars)}</span><div class="lore">「${w.lore}」</div><div class="desc">${w.desc}</div></div>${btn}</div>`;
    }).join('')}
    <button class="close">離開商店（Esc）</button></div>`;
}
shop.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) { if (e.target === shop) closeShop(); return; }
  if (b.classList.contains('close')) return closeShop();
  if (b.dataset.buy) {
    const w = GOODS.find(q => q.id === b.dataset.buy); if (G.getGold() < w.price || owned.has(w.id)) return;
    G.addGold(-w.price); owned.add(w.id); equip(w.id); persist();
    render(`${w.name}……它選擇了你。已經幫你裝備上了！`); renderBag();
  }
  if (b.dataset.eq) { askSell = null; equip(equipped === b.dataset.eq ? null : b.dataset.eq); persist(); render(); renderBag(); }
  if (b.dataset.sell) {
    const w = GOODS.find(q => q.id === b.dataset.sell); if (!w || !owned.has(w.id)) return;
    if (askSell === w.id && performance.now() - askAt < 700) return;   // v440：連點兩下不算「再按一次」
    if (askSell !== w.id) { askSell = w.id; askAt = performance.now(); return render(`真的要把${w.name}賣回給我嗎？我用 💰 ${sellPrice(w)} 收。想好了就再按一次「確定賣出」。`); }
    askSell = null; owned.delete(w.id); if (equipped === w.id) equip(null); G.addGold(sellPrice(w)); persist();
    toast(`💰 賣出${w.name}，+${sellPrice(w)} 金幣`); render(`${w.name}我先幫你收著。想要的時候，再來買回去吧！`); renderBag();
  }
});
let isOpen = false;
function openShop() { isOpen = true; askSell = null; render(); shop.style.display = 'flex'; }
function closeShop() { isOpen = false; shop.style.display = 'none'; }
addEventListener('keydown', e => {
  if (isOpen && (e.code === 'Escape')) { closeShop(); e.stopImmediatePropagation(); }
  if (!isOpen && /^Digit[1-5]$/.test(e.code)) { const w = [...owned][+e.code.slice(5) - 1]; if (w) { equip(equipped === w ? null : w); persist(); renderBag(); } }
}, true);
// 走遠了自動關店
TICKS.push(() => { if (isOpen && tie && Math.hypot(tie.x - P.x, tie.z - P.z) > 6) closeShop(); });

// 背包列（左上）：點一下切換裝備，鍵盤 1～5 也可以
function renderBag() {
  bag.innerHTML = [...owned].map((id, i) => { const w = GOODS.find(q => q.id === id);
    return `<div class="${equipped === id ? 'sel' : ''}" data-id="${id}" title="${i + 1}・${w.name}">${w.icon}</div>`; }).join('');
}
bag.addEventListener('click', e => { const d = e.target.closest('[data-id]'); if (!d) return; equip(equipped === d.dataset.id ? null : d.dataset.id); persist(); renderBag(); });

// ── 拿在手上：找勇者骨架的手，把武器模型掛上去 ──
const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const cache = {};
const loadW = id => cache[id] ||= new Promise(ok => loader.load(`../模型/武器/遊戲用/${encodeURIComponent(id)}.glb`, gl => ok(gl.scene), undefined, () => ok(null)));
let held = null;
function findHand(side) {
  let hit = null;
  const re = side === 'R' ? /(right.?hand|hand.?r\b|r.?hand|hand_r|righthand)/i : /(left.?hand|hand.?l\b|l.?hand|hand_l|lefthand)/i;
  G.hero.traverse(o => { if (!hit && o.isBone && re.test(o.name)) hit = o; });
  return hit;
}
async function equip(id) {
  setTimeout(() => window.__HANDSWORD?.(), 0);
  equipped = id;
  if (held) { held.parent?.remove(held); held = null; }
  if (!id) { toast('收起武器'); return; }
  const w = GOODS.find(q => q.id === id); toast(`${w.icon} 裝備：${w.name}`);
  const src = await loadW(id); if (!src || equipped !== id) return;
  const hand = findHand(w.hand); if (!hand) return;   // 勇者還沒換成有骨架的模型時，只記錄不顯示
  const m = src.clone(true); m.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(m), sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3());
  const k = w.size / Math.max(sz.x, sz.y, sz.z); m.scale.setScalar(k);
  // 劍、弓、迴旋鏢、炸彈抓在握把附近；盾的中心貼在手背
  m.position.set(-c.x * k, (w.id === '星落之劍' || w.id === '星弦弓') ? -bb.min.y * k - w.size * 0.12 : -c.y * k, -c.z * k);
  const wrap = new THREE.Group(); wrap.add(m);
  // 抵消骨架的縮放，讓武器維持真實大小
  hand.updateMatrixWorld(true); const ws = new THREE.Vector3(); hand.getWorldScale(ws); wrap.scale.set(1 / ws.x, 1 / ws.y, 1 / ws.z);
  hand.add(wrap); held = wrap; window.__HANDSWORD?.();
}

// ── 接到鐵叔身上 ──
let tie = null;
(function hook(n = 0) {
  tie = NPCS.find(q => q.name === '武器商・鐵叔');
  if (!tie) { if (n < 50) setTimeout(() => hook(n + 1), 200); return; }
  tie.btn = '🛒 商店'; tie.act = openShop;
})();
renderBag();
if (equipped) setTimeout(() => equip(equipped), 3000);   // 等勇者模型載完再掛上
window.__SHOP = { use: id => { if (id && !owned.has(id)) return; equip(id); persist(); renderBag(); }, nameOf, owned, GOODS, equip, openShop, get equipped() { return equipped; }, get held() { return held; } };
