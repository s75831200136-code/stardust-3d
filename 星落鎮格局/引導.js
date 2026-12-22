// ════════ 新手引導（第一次玩才出現；存檔 stardust3d-guide-v1） ════════
// 步驟：① 去廣場找鎮長婆婆（聽完故事）→ ② 找頭上有 ❗ 的村民接一個任務 → ③ 走到南門打開冒險地圖 → 完成
// 目標上方會有金色光柱，小地圖上有閃爍的點；畫面上方有提示條（可以按 ✕ 跳過引導）
import * as THREE from 'three';

const G = window.__G;
const { scene, ground, NPCS, TICKS, MINIS, P, toast } = G;
const KEY = 'stardust3d-guide-v1';
let step; try { step = JSON.parse(localStorage.getItem(KEY)); } catch {}
const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
// 已經玩過的人（有野外存檔、等級超過 1、接過任務）就不出現
if (step == null) {
  const h = read('stardust3d-heroes-v1'), lv = Math.max(1, ...Object.values(h?.lv || {}).map(p => p.lv | 0));
  const q = read('stardust3d-townquest-v1') || {};
  step = (read('stardust3d-forest-v1')?.beaten || lv > 1 || Object.values(q).some(x => x.s && x.s !== 'none')) ? 9 : 0;
}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(step)); } catch {} };
save();

const STEPS = [
  { text: '⭐ 去<b>星落廣場</b>找<b>鎮長・星語婆婆</b>，聽她說說星核的故事', target: () => NPCS.find(n => n.name === '鎮長・星語婆婆') },
  { text: '📜 鎮上的村民有事拜託你！找<b>頭上有 ❗ 的人</b>，接一個任務吧', target: () => NPCS.find(n => n.name === '市集・小麥') },
  { text: '🗺️ 準備好了嗎？走到<b>南門</b>，打開冒險地圖出發！', target: () => ({ x: 0, z: 66 }) },
];

// ── 提示條 ──
const css = document.createElement('style');
css.textContent = `
#guide{position:fixed;left:340px;right:250px;margin:0 auto;width:fit-content;top:64px;z-index:45;display:none;align-items:center;gap:10px;max-width:640px;padding:9px 12px 9px 16px;border-radius:16px;background:linear-gradient(#3a2a0aee,#241a06ee);border:2px solid #ffd25a;color:#fff6d8;font:bold 16px 'Microsoft JhengHei','PingFang TC',sans-serif;box-shadow:0 0 18px #ffd25a66;animation:gdIn .5s}
#guide b{color:#ffe27a}
#guide .n{flex:none;width:26px;height:26px;border-radius:50%;background:#ffd25a;color:#3a2a00;display:flex;align-items:center;justify-content:center;font-size:14px}
#guide .x{flex:none;border:none;background:#ffffff22;color:#fff;border-radius:10px;padding:3px 8px;font:bold 13px inherit;cursor:pointer;white-space:nowrap}
@keyframes gdIn{from{opacity:0;transform:translateY(-12px)}}
@media (max-height:520px){#guide{left:12px;right:auto;margin:0;transform:none;font-size:13.5px;padding:5px 8px 5px 10px;max-width:min(360px,45vw);animation:none}}
`;
document.head.appendChild(css);
const bar = document.createElement('div'); bar.id = 'guide'; document.body.appendChild(bar);
bar.addEventListener('click', e => { if (e.target.closest('.x')) { step = 9; save(); show(); toast('👌 引導關掉了。需要幫忙時，可以找鎮長婆婆聊聊喔'); } });

// ── 光柱（目標上方） ──
const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 26, 20, 1, true),
  new THREE.MeshBasicMaterial({ color: 0xffd25a, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
const ring = new THREE.Mesh(new THREE.RingGeometry(1.4, 1.9, 32), new THREE.MeshBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false }));
ring.rotation.x = -Math.PI / 2; scene.add(beam, ring); beam.visible = ring.visible = false;

function ready() {   // 開場故事、選角畫面都關掉後才開始引導
  const hall = document.getElementById('hall'), intro = document.getElementById('intro');
  return !intro && (!hall || hall.style.display === 'none');
}
function show() {
  const s = STEPS[step];
  if (!s || !ready()) { bar.style.display = 'none'; beam.visible = ring.visible = false; return; }
  bar.innerHTML = `<span class="n">${step + 1}</span><span>${s.text}</span><button class="x">✕ 跳過引導</button>`;
  bar.style.display = 'flex';
  if (innerHeight <= 520) {   // 手機：放在左邊名牌下面
    const tags = [...document.querySelectorAll('body *')].filter(e => /防具[：:]/.test(e.textContent) && e.children.length < 4 && e.getBoundingClientRect().left < 200);
    bar.style.top = (Math.max(150, ...tags.map(e => e.getBoundingClientRect().bottom)) + 8) + 'px';
  } else bar.style.top = '';
}
addEventListener('resize', show);
function next(msg) { step++; save(); if (msg) toast(msg); if (step >= STEPS.length) { step = 9; save(); toast('🎉 新手引導完成！去冒險吧，勇者！'); } show(); }

// ── 進度判斷 ──
addEventListener('talkdone', e => { if (step === 0 && e.detail === '鎮長・星語婆婆') next('✨ 聽完故事了！接下來看看鎮上有誰需要幫忙'); });
const origMap = () => window.__WORLDMAP;
let wrapped = false, wasReady = false;
setInterval(() => {
  const r = ready(); if (r !== wasReady) { wasReady = r; show(); }
  if (!wrapped && origMap()) { const f = origMap(); window.__WORLDMAP = (...a) => { if (step === 2) next(); return f(...a); }; wrapped = true; }
  if (step === 1) {   // 接了任何一個村民任務
    const q = window.__TQ?.S || {};
    if (Object.values(q).some(x => x.s && x.s !== 'none')) next('👍 接到任務了！任務進度會顯示在左上角');
  }
}, 300);   // 選角畫面開著時遊戲迴圈會暫停，所以用計時器
TICKS.push(() => {
  const r = wasReady;
  if (step > 2 || !r) { beam.visible = ring.visible = false; return; }
  const t = STEPS[step].target(); if (!t) return;
  const y = ground(t.x, t.z), k = performance.now() / 1000;
  beam.position.set(t.x, y + 13, t.z); ring.position.set(t.x, y + 0.08, t.z); ring.scale.setScalar(1 + (k % 1.2) * 0.6); ring.material.opacity = 0.7 * (1 - (k % 1.2) / 1.2);
  beam.visible = ring.visible = true;
});
MINIS.push((g, T) => {
  if (step > 2 || !ready()) return; const t = STEPS[step].target(); if (!t) return;
  const a = 0.5 + 0.5 * Math.sin(performance.now() / 200);
  g.fillStyle = `rgba(255,210,90,${a})`; g.beginPath(); g.arc(T(t.x), T(t.z), 7, 0, 7); g.fill();
  g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke();
});
wasReady = ready(); show();
window.__GUIDE = { get step() { return step; }, next, reset: () => { step = 0; save(); show(); } };   // 測試用
