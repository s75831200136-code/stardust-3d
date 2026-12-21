// ════════ 選角系統：在勇者之泉（或 H 鍵、左上角名牌）挑勇者 ════════
// 每位勇者外觀、攻擊方式、數值都不同；等級／經驗各自分開存（換人＝重新練一個角色）
// 存檔用獨立的 key（stardust3d-heroes-v1），不碰正式存檔
// 依賴主程式 window.__G：scene、P、ground、BOXES、CIRCS、TICKS、ACTS、toast、DUMMIES、wearOutfit、setAttack、slashHit
import * as THREE from 'three';

const G = window.__G;
const { scene, P, ground, TICKS, ACTS, toast } = G;
const IMG = f => `../模型/角色/${encodeURIComponent(f)}_預覽.png`;

// ── 勇者資料表（f = 模型檔；null = 模型還沒做，先顯示「製作中」）──
const HEROES = [
  { id: 'sword', name: '星焰劍士', role: '平衡型', f: '勇者_動作', img: null, icon: '⚔️', color: '#3a6fd8',
    hp: 100, atk: 100, def: 100, spd: 100, atkType: '揮劍・近戰', trait: '沒有短板，新手首選；可換裝（Q 鍵）' },
  { id: 'mage', name: '星辰法師', role: '遠程範圍', f: '星辰法師_動作', img: '星辰法師', icon: '🔮', color: '#7a4ad8',
    hp: 70, atk: 140, def: 55, spd: 90, atkType: '施法・遠程', trait: '星光彈會自動瞄準、遠距離命中；被近身很脆' },
  { id: 'knight', name: '鋼盾騎士', role: '坦克', f: null, icon: '🛡️', color: '#7d8c99',
    hp: 150, atk: 80, def: 160, spd: 75, atkType: '重劈・近戰', trait: '正面受到的傷害減半' },
  { id: 'assassin', name: '月影刺客', role: '爆擊', f: null, icon: '🗡️', color: '#5a3a7a',
    hp: 75, atk: 115, def: 60, spd: 140, atkType: '連打・近戰', trait: '爆擊率 30%，從背後攻擊傷害加倍' },
  { id: 'archer', name: '疾風弓手', role: '遠程單體', f: null, icon: '🏹', color: '#2a8a5a',
    hp: 85, atk: 105, def: 70, spd: 120, atkType: '射擊・遠程', trait: '射程最遠，可以邊跑邊射' },
  { id: 'berserker', name: '狂焰鬥士', role: '高攻', f: null, icon: '🪓', color: '#c53030',
    hp: 130, atk: 150, def: 80, spd: 85, atkType: '重劈・近戰', trait: '血量越少，攻擊力越高' },
];
const byId = id => HEROES.find(h => h.id === id);

// ── 存檔：目前勇者＋每位勇者各自的等級／經驗 ──
const KEY = 'stardust3d-heroes-v1';
let S; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { S = {}; }
S.cur = byId(S.cur)?.f ? S.cur : 'sword'; S.lv ||= {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const prog = id => (S.lv[id] ||= { lv: 1, exp: 0 });
const needExp = lv => lv * 50;
const stat = (h, k) => Math.round(h[k] * (1 + 0.06 * (prog(h.id).lv - 1)));   // 每升 1 級，四項數值 +6%
function gainExp(n) {
  const p = prog(S.cur); p.exp += n; let up = false;
  while (p.lv < 99 && p.exp >= needExp(p.lv)) { p.exp -= needExp(p.lv); p.lv++; up = true; }
  save(); chip();
  return up;
}

// ── 命中稻草人：算傷害、給經驗 ──
function onHit(h) {
  const dmg = Math.round(stat(h, 'atk') * (0.9 + Math.random() * 0.2));
  const up = gainExp(10);
  toast(up ? `🎉 ${h.name} 升到 Lv ${prog(h.id).lv}！` : `${h.icon} 命中！-${dmg}　EXP +10`);
}
// 劍士：沿用主程式的揮劍判定，看稻草人有沒有被打到
function swordHit() {
  const before = G.DUMMIES.map(d => d.wob);
  G.slashHit();
  if (G.DUMMIES.some((d, i) => d.wob === 1 && before[i] !== 1)) onHit(byId('sword'));
}

// ── 法師：星光彈（自動瞄準 16 公尺內、前方 ±35° 的稻草人）──
const BOLTS = [];
const coreGeo = new THREE.SphereGeometry(0.22, 14, 10), haloGeo = new THREE.SphereGeometry(0.5, 14, 10);
const coreMat = new THREE.MeshBasicMaterial({ color: 0xe8fdff });
const haloMat = new THREE.MeshBasicMaterial({ color: 0x7ce8ff, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false });
function castBolt() {
  const o = new THREE.Vector3(P.x + Math.sin(P.yaw) * 0.9, P.y + 1.7, P.z + Math.cos(P.yaw) * 0.9);
  let dir = new THREE.Vector3(Math.sin(P.yaw), 0, Math.cos(P.yaw)), best = 16;
  for (const d of G.DUMMIES) {
    const dx = d.x - P.x, dz = d.z - P.z, dist = Math.hypot(dx, dz);
    let a = Math.atan2(dx, dz) - P.yaw; a = Math.atan2(Math.sin(a), Math.cos(a));
    if (dist < best && Math.abs(a) < 0.6) { best = dist; dir.set(d.x - o.x, ground(d.x, d.z) + 1.6 - o.y, d.z - o.z).normalize(); }
  }
  const g = new THREE.Group(); g.add(new THREE.Mesh(coreGeo, coreMat), new THREE.Mesh(haloGeo, haloMat.clone()));
  g.add(new THREE.PointLight(0x7ce8ff, 4, 7)); g.position.copy(o); scene.add(g);
  BOLTS.push({ g, v: dir.multiplyScalar(26), life: 0.75, boom: 0 });
}
function hitWorld(p) {
  if (p.y < ground(p.x, p.z) + 0.05) return true;
  for (const b of G.BOXES || []) if (p.x > b.x0 && p.x < b.x1 && p.z > b.z0 && p.z < b.z1 && p.y < (b.y0 || 0) + 12) return true;
  for (const c of G.CIRCS || []) if (c.r > 0 && Math.hypot(p.x - c.x, p.z - c.z) < c.r && p.y < 8) return true;
  return false;
}
TICKS.push((t, dt) => {
  for (let i = BOLTS.length - 1; i >= 0; i--) {
    const B = BOLTS[i];
    if (B.boom > 0) {   // 命中後的光爆：放大、變淡
      B.boom -= dt; const k = 1 - B.boom / 0.3; B.g.scale.setScalar(1 + k * 3); B.g.children[1].material.opacity = 0.45 * (1 - k);
      if (B.boom <= 0) { scene.remove(B.g); BOLTS.splice(i, 1); } continue;
    }
    B.g.position.addScaledVector(B.v, dt); B.life -= dt; B.g.rotation.y += dt * 8;
    const p = B.g.position; let hit = null;
    for (const d of G.DUMMIES) if (Math.hypot(p.x - d.x, p.z - d.z) < 0.9 && Math.abs(p.y - (ground(d.x, d.z) + 1.6)) < 1.4) { hit = d; break; }
    if (hit) { hit.wob = 1; onHit(byId('mage')); B.boom = 0.3; continue; }
    if (hitWorld(p) || B.life <= 0) { B.boom = 0.3; }
  }
  // 攻擊鈕文字：法師沒裝特殊武器時顯示「施法」（弓箭.js 每幀會改回揮劍，這裡在它之後跑）
  const btn = document.getElementById('slash'), lbl = (window.__ATK_LABELS || {})[window.__SHOP?.equipped];
  if (btn && S.cur === 'mage' && !lbl && btn.textContent !== '✨ 施法') btn.textContent = '✨ 施法';
});

// ── 換勇者 ──
function apply(id, announce) {
  const h = byId(id); if (!h?.f) return;
  S.cur = id; save();
  window.__heroLock = id !== 'sword';
  const outfitBtn = document.getElementById('outfit'); if (outfitBtn) outfitBtn.style.display = id === 'sword' ? '' : 'none';
  if (id === 'sword') G.wearOutfit(+(localStorage.getItem('stardust3d-outfit') || 0), false);
  else G.wearOutfit(0, false, { f: h.f, name: h.name });
  G.setAttack(id === 'mage' ? { clip: 'cast_a_spell', delay: 650, hit: castBolt } : { clip: 'slash', delay: 380, hit: swordHit });
  P.spd = h.spd / 100 * 0.15 + 0.85;   // 速度差距放小一點，避免太慢的角色難操作
  chip();
  if (announce) toast(`${h.icon} 換成「${h.name}」Lv ${prog(id).lv}`);
}

// ── 畫面：左上角名牌＋選角視窗 ──
const css = document.createElement('style');
css.textContent = `
#heroChip{position:fixed;left:14px;top:140px;z-index:50;padding:7px 14px;border:2px solid #c9a227;border-radius:20px;background:#16204aE0;color:#fff;font:bold 15px 'Microsoft JhengHei',sans-serif;cursor:pointer}
#heroChip b{color:#ffe27a}
#heroSel{position:fixed;inset:0;z-index:200;display:none;align-items:center;justify-content:center;background:#0b1430c0;font-family:'Microsoft JhengHei',sans-serif}
#heroSel .pn{width:min(1000px,94vw);max-height:90vh;overflow:auto;background:#faf7f2;border:3px solid #c9a227;border-radius:18px;padding:18px 22px;box-shadow:0 10px 40px #000a}
#heroSel h2{margin:0 0 4px;color:#1a3a5c;font-size:26px}
#heroSel .sub{color:#555;font-size:14.5px;margin-bottom:14px}
#heroSel .x{float:right;border:none;background:#1a3a5c;color:#fff;font-size:18px;border-radius:50%;width:38px;height:38px;cursor:pointer}
#heroSel .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(285px,1fr));gap:14px}
#heroSel .cd{background:#fff;border:2px solid #d8d0c0;border-radius:14px;padding:12px 14px;position:relative;transition:transform .15s,box-shadow .15s}
#heroSel .cd:hover{transform:translateY(-3px);box-shadow:0 6px 16px #0002}
#heroSel .cd.on{border-color:#c9a227;box-shadow:0 0 0 3px #c9a22766}
#heroSel .cd.lock{opacity:.62}
#heroSel .hd{display:flex;gap:12px;align-items:center}
#heroSel .pt{width:74px;height:74px;border-radius:12px;flex:none;display:flex;align-items:center;justify-content:center;font-size:38px;overflow:hidden}
#heroSel .pt img{width:100%;height:100%;object-fit:cover;object-position:50% 22%;transform:scale(1.7)}
#heroSel .nm{font-size:19px;font-weight:bold;color:#1a3a5c}
#heroSel .tg{display:inline-block;font-size:12.5px;color:#fff;border-radius:8px;padding:1px 8px;margin-top:3px}
#heroSel .lv{font-size:14px;color:#c53030;font-weight:bold;margin-top:3px}
#heroSel .st{margin:10px 0 6px;font-size:13.5px}
#heroSel .row{display:flex;align-items:center;gap:8px;margin:3px 0}
#heroSel .row span{width:34px;color:#555}
#heroSel .bar{flex:1;height:9px;background:#eee8dc;border-radius:5px;overflow:hidden}
#heroSel .bar i{display:block;height:100%;border-radius:5px}
#heroSel .row em{width:34px;text-align:right;font-style:normal;color:#1a3a5c;font-weight:bold}
#heroSel .tr{font-size:14px;color:#333;min-height:38px}
#heroSel .ex{height:6px;background:#eee8dc;border-radius:3px;margin:6px 0 8px;overflow:hidden}
#heroSel .ex i{display:block;height:100%;background:#c9a227}
#heroSel .go{width:100%;padding:9px;border:none;border-radius:10px;font:bold 16px 'Microsoft JhengHei',sans-serif;cursor:pointer;background:#1a3a5c;color:#ffe27a}
#heroSel .on .go{background:#c9a227;color:#1a3a5c;cursor:default}
#heroSel .lock .go{background:#bbb;color:#fff;cursor:default}
`;
document.head.appendChild(css);
const chipEl = document.createElement('div'); chipEl.id = 'heroChip'; document.body.appendChild(chipEl);
function chip() { const h = byId(S.cur); chipEl.innerHTML = `${h.icon} <b>${h.name}</b> Lv ${prog(h.id).lv}　👥 選勇者（H）`; }
chipEl.onclick = () => openSel();

const sel = document.createElement('div'); sel.id = 'heroSel'; document.body.appendChild(sel);
const BARS = [['HP', 'hp', '#2f9e44'], ['攻擊', 'atk', '#c53030'], ['防禦', 'def', '#1a3a5c'], ['速度', 'spd', '#c9a227']];
function render() {
  sel.innerHTML = `<div class="pn"><button class="x" title="關閉（Esc）">✕</button>
    <h2>👥 選擇勇者</h2><div class="sub">每位勇者的等級各自分開練；攻擊稻草人可以拿經驗值。🔒 的勇者模型製作中。</div>
    <div class="grid">${HEROES.map(h => {
      const p = prog(h.id), on = S.cur === h.id, lock = !h.f;
      const pt = h.img ? `<img src="${IMG(h.img)}" alt="">` : h.icon;
      return `<div class="cd ${on ? 'on' : ''} ${lock ? 'lock' : ''}">
        <div class="hd"><div class="pt" style="background:${h.color}22;border:2px solid ${h.color}">${pt}</div>
          <div><div class="nm">${h.icon} ${h.name}</div><span class="tg" style="background:${h.color}">${h.role}・${h.atkType}</span>
          <div class="lv">${lock ? '🔒 製作中' : `Lv ${p.lv}`}</div></div></div>
        <div class="st">${BARS.map(([n, k, c]) => `<div class="row"><span>${n}</span><div class="bar"><i style="width:${Math.min(100, stat(h, k) / 1.8)}%;background:${c}"></i></div><em>${stat(h, k)}</em></div>`).join('')}</div>
        <div class="tr">✦ ${h.trait}</div>
        ${lock ? '' : `<div class="ex" title="經驗值 ${p.exp}/${needExp(p.lv)}"><i style="width:${p.exp / needExp(p.lv) * 100}%"></i></div>`}
        <button class="go" data-id="${h.id}">${lock ? '🔒 製作中' : on ? '✔ 使用中' : '選擇'}</button></div>`;
    }).join('')}</div></div>`;
}
sel.addEventListener('click', e => {
  if (e.target === sel || e.target.classList.contains('x')) return closeSel();
  const id = e.target.dataset?.id; if (!id || !byId(id).f || id === S.cur) return;
  apply(id, true); closeSel();
});
function openSel() { render(); sel.style.display = 'flex'; }
function closeSel() { sel.style.display = 'none'; }
addEventListener('keydown', e => {
  if (e.code === 'Escape' && sel.style.display === 'flex') closeSel();
  else if (e.code === 'KeyH' && !e.repeat) sel.style.display === 'flex' ? closeSel() : openSel();
});

// 勇者之泉四周 8 個點都能選角（泉水本身擋住，站在池邊就會出現按鈕）
for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ACTS.push({ x: Math.sin(a) * 7.6, z: Math.cos(a) * 7.6, r: 3.4, btn: '👥 選勇者', act: openSel }); }

apply(S.cur, false);
window.__HEROSEL = { HEROES, S, apply, openSel, gainExp };   // 測試用
