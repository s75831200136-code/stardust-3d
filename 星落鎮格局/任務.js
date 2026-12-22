// ════════ 星落鎮村民小任務（存檔 stardust3d-townquest-v1） ════════
// 1. 小麥：撿回 3 束金麥穗（做星星餅乾）
// 2. 薄荷：晚上才會發光的 3 株月光草（要先去星眠旅店睡到晚上）
// 3. 星眠：把熱湯送給北門的守衛隊長葛隆
// 4. 鐵叔：找回掉在觀測塔下的星鐵（和晨撿到劍柄那晚有關）
// 對話：鎮民.js 開對話時會先問 window.__TQ.pages(名字)；頭上會出現 ❗（可接）／❔（進行中）／⭐（可以回報）
import * as THREE from 'three';
import { addPotion } from '../資料/背包.js';

const G = window.__G;
const { scene, ground, P, NPCS, ACTS, TICKS, MINIS, toast, label } = G;
const KEY = 'stardust3d-townquest-v1';
let S; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { S = {}; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const st = id => (S[id] ||= { s: 'none', got: [] });   // s：none 還沒接／on 進行中／ready 可以回報／done 完成
const night = () => (window.__NIGHT?.target || 0) > 0.5;

// ── 撿東西的小道具 ──
const MATS = {
  wheat: new THREE.MeshStandardMaterial({ color: 0xffd25a, emissive: 0xc88a10, emissiveIntensity: 0.6, roughness: 0.6 }),
  herb: new THREE.MeshStandardMaterial({ color: 0x9af4ff, emissive: 0x58c8ff, emissiveIntensity: 1.6, roughness: 0.4 }),
  iron: new THREE.MeshStandardMaterial({ color: 0x8aa8d8, emissive: 0x4a78c8, emissiveIntensity: 0.9, metalness: 0.7, roughness: 0.3 }),
};
function makeItem(kind) {
  const g = new THREE.Group();
  if (kind === 'wheat') { for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.1, 5), MATS.wheat); s.position.set(Math.sin(i * 1.3) * 0.12, 0.55, Math.cos(i * 1.3) * 0.12); s.rotation.z = (i - 2) * 0.12; g.add(s);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 5), MATS.wheat); h.scale.y = 2.2; h.position.set(s.position.x + (i - 2) * 0.07, 1.15, s.position.z); g.add(h); } }
  if (kind === 'herb') { for (let i = 0; i < 4; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), MATS.herb); l.scale.set(0.5, 1.4, 0.25); l.position.set(Math.sin(i * 1.57) * 0.18, 0.35, Math.cos(i * 1.57) * 0.18); l.rotation.set(Math.cos(i * 1.57) * 0.5, 0, -Math.sin(i * 1.57) * 0.5); g.add(l); }
    const lt = new THREE.PointLight(0x7ad8ff, 5, 6); lt.position.y = 0.8; g.add(lt); }
  if (kind === 'iron') { const c = new THREE.Mesh(new THREE.OctahedronGeometry(0.45), MATS.iron); c.scale.y = 1.5; c.position.y = 0.8; g.add(c); }
  return g;
}

// ── 任務資料 ──
const Q = {
  wheat: { npc: '市集・小麥', kind: 'wheat', name: '🌾 金麥穗', need: 3, spots: [[-22, 22], [24, 30], [-14, -26]],
    offer: ['你可以幫我一個忙嗎？', '早上一陣怪風，把我要做星星餅乾的<b>金麥穗</b>吹散到鎮上了……', '一共 <b>3 束</b>，會閃金色的光。找到的話拿回來給我好嗎？'],
    doing: n => [`金麥穗找到 ${n} / 3 束了！剩下的應該還在鎮上某個角落……`],
    finish: ['哇！3 束都找回來了！', '這是謝禮：<b>💰 50</b> 和剛烤好的 <b>🍪 星星餅乾 ×3</b>！戰鬥中肚子餓可以吃喔。'],
    reward: () => { G.addGold(50); addPotion('cookie', 3); } },
  herb: { npc: '藥水店・薄荷', kind: 'herb', name: '🌿 月光草', need: 3, nightOnly: true, spots: [[46, -30], [10, -44], [-28, -22]],
    offer: ['勇者，我在找一種很特別的藥草——<b>月光草</b>。', '它只有在<b>晚上</b>才會發出藍色的光，白天根本看不見。', '去<b>星眠旅店</b>睡一覺到晚上，再到鎮上找找看吧！一共要 <b>3 株</b>。'],
    doing: n => night() ? [`月光草找到 ${n} / 3 株了，晚上它們會發藍光喔！`] : [`月光草找到 ${n} / 3 株了。白天看不見……去星眠旅店睡到晚上吧！`],
    finish: ['真的是月光草！好漂亮的藍光……', '我馬上做成藥水。這 <b>🧪 星露小藥水 ×2</b> 和 <b>💰 30</b> 給你！'],
    reward: () => { G.addGold(30); addPotion('small', 2); } },
  soup: { npc: '旅店老闆・星眠', name: '🍲 熱湯', need: 1, to: '守衛隊長・葛隆',
    offer: ['北門的葛隆隊長，已經好幾天沒回來吃飯了。', '他說深淵惡魔醒來以後，城門一刻都不能沒人守。', '可以幫我把這碗<b>熱湯</b>送去北門給他嗎？趁熱喔！'],
    doing: () => ['熱湯要趁熱！<b>北門</b>的葛隆隊長在等你。'],
    deliver: ['……熱湯？是星眠送來的？', '謝謝你，勇者。守了一整夜，喝到熱湯真的好幸福。', '回去幫我跟星眠說聲謝謝吧。'],
    finish: ['葛隆喝到了嗎？太好了。', '這是跑腿的謝禮 <b>💰 40</b>。今晚想住的話，房間永遠幫你留著。'],
    reward: () => G.addGold(40) },
  iron: { npc: '武器商・鐵叔', kind: 'iron', name: '⭐ 星鐵', need: 1, spots: [[-6, -42]],
    offer: () => [
      cur() === 'sword' ? '晨，你還記得嗎？星星墜落那晚，你在勇者之泉撿到了劍柄……' : '星星墜落那晚，晨在勇者之泉撿到了一塊劍柄。',
      '那晚還有一塊<b>星鐵</b>掉在<b>觀測塔</b>附近，我一直沒找到。', '用它的話，說不定能打出配得上那塊劍柄的劍刃。幫我找找看好嗎？'],
    doing: () => ['星鐵應該掉在<b>觀測塔</b>附近，會發出藍色的光。'],
    finish: () => ['就是它！跟劍柄一樣，摸起來暖暖的……', cur() === 'sword' ? '晨，等我把它打好，這把劍就是你的。' : '等我把它打好，一定要讓晨看看。', '謝謝你！這是 <b>💰 60</b>。'],
    reward: () => G.addGold(60) },
};
const cur = () => { try { return (JSON.parse(localStorage.getItem('stardust3d-heroes-v1')) || {}).cur || 'sword'; } catch { return 'sword'; } };
const L = v => typeof v === 'function' ? v() : v;

// ── 場景裡的道具 ──
const ITEMS = [];
for (const [id, q] of Object.entries(Q)) (q.spots || []).forEach(([x, z], i) => {
  const g = makeItem(q.kind), y = ground(x, z); g.position.set(x, y, z); scene.add(g);
  const it = { id, i, g, x, z, y };
  it.act = { x, z, r: 2.8, btn: `✋ 撿起${q.name}`, off: true, act: () => pick(it) }; ACTS.push(it.act); ITEMS.push(it);
});
function pick(it) {
  const s = st(it.id), q = Q[it.id]; if (s.s !== 'on' || s.got.includes(it.i)) return;
  s.got.push(it.i); save(); toast(`${q.name} ×1（${s.got.length} / ${q.need}）`);
  if (s.got.length >= q.need) { s.s = 'ready'; save(); setTimeout(() => toast(`✔ ${q.name}找齊了！回去找${q.npc.split('・')[1]}吧`), 1600); }
  refresh();
}
function refresh() {
  for (const it of ITEMS) {
    const s = st(it.id), q = Q[it.id];
    const show = s.s === 'on' && !s.got.includes(it.i) && (!q.nightOnly || night());
    it.g.visible = show; it.act.off = !show;
  }
  for (const [id, q] of Object.entries(Q)) {
    const n = NPCS.find(o => o.name === q.npc); if (!n) continue;
    const s = st(id).s, mark = s === 'none' ? '❗' : s === 'ready' ? '⭐' : s === 'on' ? '❔' : '';
    if (n.__qm?.__txt !== mark) { if (n.__qm) { scene.remove(n.__qm); n.__qm = null; }
      if (mark) { n.__qm = label(mark, n.x, ground(n.x, n.z) + 5.6, n.z, '#ffe27a', 0.9); n.__qm.__txt = mark; } }
  }
}

// ── 給鎮民.js 用：這位 NPC 有沒有任務要說 ──
function pages(name) {
  for (const [id, q] of Object.entries(Q)) {
    const s = st(id);
    if (q.to === name && s.s === 'on') { s.s = 'ready'; save(); refresh(); toast(`🍲 熱湯送到了！回去找${q.npc.split('・')[1]}吧`); return { pages: L(q.deliver), only: true }; }
    if (q.npc !== name) continue;
    if (s.s === 'none') { s.s = 'on'; save(); refresh(); toast(`📜 接下任務：${q.name}`); return { pages: L(q.offer), only: true }; }
    if (s.s === 'on') return { pages: L(q.doing(s.got.length)), only: false };
    if (s.s === 'ready') { s.s = 'done'; save(); q.reward(); refresh(); toast(`🎉 任務完成：${q.name}`); return { pages: L(q.finish), only: true }; }
  }
  return null;
}
const pending = name => Object.entries(Q).some(([id, q]) => { const s = st(id).s; return (q.npc === name && (s === 'none' || s === 'ready')) || (q.to === name && s === 'on'); });

// ── 任務追蹤（左側小卡） ──
const box = document.createElement('div');
box.style.cssText = 'position:fixed;left:12px;top:150px;z-index:40;display:none;padding:8px 12px;border-radius:12px;background:#16204acc;border:2px solid #c9a227;color:#fff;font:bold 14px "Microsoft JhengHei",sans-serif;line-height:1.6;pointer-events:none;max-width:240px';
document.body.appendChild(box);
function drawBox() {
  const rows = Object.entries(Q).filter(([id]) => ['on', 'ready'].includes(st(id).s)).map(([id, q]) => {
    const s = st(id), who = (s.s === 'ready' ? q.npc : q.to || q.npc).split('・')[1];
    return s.s === 'ready' ? `⭐ ${q.name}：回去找${who}` : q.to ? `❔ ${q.name}：送去給${q.to.split('・')[1]}` : `❔ ${q.name} ${s.got.length}/${q.need}${q.nightOnly && !night() ? '（晚上才看得到）' : ''}`;
  });
  box.innerHTML = rows.length ? '📜 任務<br>' + rows.join('<br>') : ''; box.style.display = rows.length ? 'block' : 'none';
  if (!rows.length) return;
  // 位置：放在左上角名牌（勇者、防具）下面；矮螢幕（手機橫向）放到畫面上方正中間，才不會被擋住或擋到按鈕
  const tags = [...document.querySelectorAll('body *')].filter(e => /防具[：:]/.test(e.textContent) && e.children.length < 4 && e.getBoundingClientRect().left < 200);
  const bottom = Math.max(0, ...tags.map(e => e.getBoundingClientRect().bottom));
  if (innerHeight < 520 || bottom + 90 > innerHeight * 0.6) { const mm = [...document.querySelectorAll('canvas')].find(c => c.getBoundingClientRect().right > innerWidth - 40 && c.getBoundingClientRect().top < 60 && c.getBoundingClientRect().width < 300); box.style.left = 'auto'; box.style.right = ((mm ? innerWidth - mm.getBoundingClientRect().left : 190) + 8) + 'px'; box.style.transform = ''; box.style.top = '6px'; box.style.fontSize = '13px'; box.style.padding = '4px 10px'; }
  else { box.style.left = '12px'; box.style.right = 'auto'; box.style.transform = ''; box.style.top = (bottom ? bottom + 8 : 150) + 'px'; box.style.fontSize = '14px'; box.style.padding = '8px 12px'; }
}

let tk = 0, lastNight = null;
TICKS.push(() => {
  const t = performance.now() / 1000;
  for (const it of ITEMS) if (it.g.visible) { it.g.position.y = it.y + 0.15 + Math.sin(t * 2 + it.i) * 0.12; it.g.rotation.y = t * 0.8; }
  if (++tk % 20) return;
  if (night() !== lastNight) { lastNight = night(); refresh(); }
  drawBox();
});
MINIS.push((g, T) => { g.fillStyle = '#ffe27a'; for (const it of ITEMS) if (it.g.visible) { g.beginPath(); g.arc(T(it.x), T(it.z), 3.5, 0, 7); g.fill(); } });
setTimeout(refresh, 1500); refresh();
window.__TQ = { pages, pending, S, Q, refresh };
