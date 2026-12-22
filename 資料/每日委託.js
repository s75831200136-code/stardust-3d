// ════════ 每日委託（星落鎮廣場、迷霧森林存檔石旁的告示板；存檔 stardust3d-daily-v1） ════════
// 每天換 3 個：一個答題、一個打魔物、一個其他（材料／連續答對）。進度自動記錄，回告示板領獎；三個都領完再多拿一份大獎。
// 進度來源：出題引擎 record()（答題）、戰鬥.js 勝利（打怪）、材料掉落 addToBag（材料）
import { addPotion } from './背包.js';

const KEY = 'stardust3d-daily-v1';
export const POOL = [
  { id: 'ans10', kind: 'ans', n: 10, icon: '✏️', text: '答對 10 題（什麼科目都可以）', gold: 40, grp: 0 },
  { id: 'ans20', kind: 'ans', n: 20, icon: '📚', text: '答對 20 題', gold: 70, grp: 0 },
  { id: 'math', kind: 'ans', subj: 'math', n: 6, icon: '🔢', text: '答對 6 題數學', gold: 45, grp: 0 },
  { id: 'eng', kind: 'ans', subj: 'english', n: 6, icon: '🔤', text: '答對 6 題英文', gold: 45, grp: 0 },
  { id: 'chi', kind: 'ans', subj: 'chinese', n: 6, icon: '🀄', text: '答對 6 題國語或古詩', gold: 45, grp: 0 },
  { id: 'kill3', kind: 'kill', n: 3, icon: '⚔️', text: '打倒 3 隻魔物', gold: 40, grp: 1 },
  { id: 'kill5', kind: 'kill', n: 5, icon: '⚔️', text: '打倒 5 隻魔物', gold: 60, grp: 1 },
  { id: 'slime', kind: 'kill', type: '草露史萊姆', n: 2, icon: '🟢', text: '打倒 2 隻草露史萊姆（迷霧森林）', gold: 45, grp: 1 },
  { id: 'wolf', kind: 'kill', type: '裂影狼', n: 1, icon: '🐺', text: '打倒 1 隻裂影狼（迷霧森林）', gold: 50, grp: 1 },
  { id: 'mat5', kind: 'mat', n: 5, icon: '🎒', text: '收集 5 個材料（打倒魔物會掉）', gold: 40, grp: 2 },
  { id: 'streak', kind: 'streak', n: 5, icon: '🔥', text: '連續答對 5 題（中間不能錯）', gold: 60, grp: 2 },
];
export const BONUS = { gold: 50, pot: ['ult', 1], text: '💰 50 ＋ 🌠 流星碎晶 ×1' };

const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
function seedPick(day) {   // 同一天每次開都一樣：用日期當種子
  let h = 0; for (const c of day) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return [0, 1, 2].map(g => { const L = POOL.filter(p => p.grp === g); h = (h * 1103515245 + 12345) >>> 0; return L[h % L.length].id; });
}
function load() {
  let s; try { s = JSON.parse(localStorage.getItem(KEY)); } catch {}
  const d = today();
  if (!s || s.d !== d) s = { d, ids: seedPick(d), p: {}, c: {}, b: 0, run: s?.run || 0 };
  return s;
}
const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
export const state = load;
export const tasks = () => { const s = load(); return s.ids.map(id => ({ ...POOL.find(p => p.id === id), got: Math.min(s.p[id] | 0, POOL.find(p => p.id === id).n), claimed: !!s.c[id] })); };
export const claimable = () => { const t = tasks(); return t.some(x => !x.claimed && x.got >= x.n) || (t.every(x => x.claimed) && !load().b); };

// ── 進度 ──
function add(s, id, k) {
  const def = POOL.find(p => p.id === id), before = s.p[id] | 0; if (before >= def.n) return;
  s.p[id] = Math.min(def.n, before + k);
  if (s.p[id] >= def.n) note(`📋 每日委託完成：${def.text}！回告示板領獎吧`);
}
export function bump(kind, info = {}) {
  const s = load();
  if (kind === 'ans') {
    s.run = info.ok ? (s.run | 0) + 1 : 0;
    if (info.ok) for (const id of s.ids) { const d = POOL.find(p => p.id === id);
      if (d.kind === 'ans' && (!d.subj || d.subj === info.subj)) add(s, id, 1);
      if (d.kind === 'streak' && s.run >= d.n) add(s, id, d.n); }
  } else for (const id of s.ids) { const d = POOL.find(p => p.id === id);
    if (d.kind === kind && (!d.type || d.type === info.type)) add(s, id, info.n || 1); }
  save(s);
}
export const onAnswer = (q, ok) => bump('ans', { ok, subj: q.subj === 'poetry' ? 'chinese' : q.subj });

// ── 領獎（addGold 由各頁提供：星落鎮、森林的金幣都在記憶體裡，不能直接寫存檔） ──
export function claim(id, addGold) {
  const s = load(), d = POOL.find(p => p.id === id);
  if (!d || s.c[id] || (s.p[id] | 0) < d.n) return false;
  s.c[id] = 1; save(s); addGold(d.gold); return true;
}
export function claimBonus(addGold) {
  const s = load(); if (s.b || !s.ids.every(id => s.c[id])) return false;
  s.b = 1; save(s); addGold(BONUS.gold); addPotion(...BONUS.pot); return true;
}

// ── 小提示（答題、戰鬥中也看得到） ──
let tEl = null, tTm = 0;
function note(msg) {
  if (typeof document === 'undefined') return;
  if (!tEl) { tEl = document.createElement('div'); tEl.style.cssText = 'position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:9999;padding:8px 16px;border-radius:14px;background:#2a1e06f0;border:2px solid #ffd25a;color:#ffe9a8;font:bold 15px "Microsoft JhengHei","PingFang TC",sans-serif;box-shadow:0 0 16px #ffd25a88;pointer-events:none;transition:opacity .4s;opacity:0;max-width:90vw;text-align:center'; document.body.appendChild(tEl); }
  tEl.textContent = msg; tEl.style.opacity = 1; clearTimeout(tTm); tTm = setTimeout(() => tEl.style.opacity = 0, 3200);
}

// ── 告示板面板 ──
const CSS = `
#daily{position:fixed;inset:0;z-index:80;display:none;align-items:center;justify-content:center;background:#0008;font-family:"Microsoft JhengHei","PingFang TC",sans-serif}
#daily .box{width:min(560px,94vw);max-height:92vh;overflow:auto;background:linear-gradient(#f6ead0,#e8d6ae);border:4px solid #7a4a22;border-radius:18px;padding:16px 18px;color:#3a2410;box-shadow:0 10px 40px #000a}
#daily h2{margin:0 0 4px;font-size:24px;color:#6a3a10;text-align:center}
#daily .sub{text-align:center;font-size:14px;color:#7a5a30;margin-bottom:10px}
#daily .t{display:flex;align-items:center;gap:10px;background:#fffaf0;border:2px solid #c9a227;border-radius:14px;padding:9px 12px;margin:8px 0}
#daily .t .ic{font-size:28px;flex:none}
#daily .t .m{flex:1;min-width:0}
#daily .t b{font-size:16.5px;display:block}
#daily .bar{height:10px;border-radius:5px;background:#0002;margin-top:5px;overflow:hidden}
#daily .bar i{display:block;height:100%;background:linear-gradient(90deg,#5ad48a,#c9e86a)}
#daily .t .g{font-size:13.5px;color:#7a5a30;margin-top:3px}
#daily button{font:bold 15px "Microsoft JhengHei",sans-serif;border:none;border-radius:20px;padding:8px 14px;cursor:pointer;flex:none}
#daily .get{background:linear-gradient(#ffe27a,#f0b030);color:#4a2a00;box-shadow:0 0 10px #ffd25a;animation:dlP 1s infinite}
#daily .done{background:#d8d0c0;color:#8a7a60;cursor:default}
#daily .wait{background:#e8e0d0;color:#9a8a70;cursor:default}
#daily .bonus{text-align:center;margin:12px 0 4px;padding:10px;border-radius:14px;border:2px dashed #c9a227;font-size:15.5px}
#daily .close{display:block;margin:10px auto 0;background:#1a3a5c;color:#fff;padding:9px 30px}
@keyframes dlP{50%{transform:scale(1.06)}}
@media (max-height:520px){#daily .box{padding:8px 12px}#daily h2{font-size:18px}#daily .sub{font-size:12px;margin-bottom:4px}#daily .t{padding:5px 9px;margin:5px 0}#daily .t .ic{font-size:22px}#daily .t b{font-size:14.5px}#daily .t .g{font-size:12px}#daily .bonus{margin:6px 0 2px;padding:6px;font-size:13.5px}#daily .close{margin-top:6px;padding:6px 24px;position:sticky;bottom:0}}
`;
let panel = null;
export function openBoard(addGold, onChange) {
  if (!panel) {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    panel = document.createElement('div'); panel.id = 'daily'; document.body.appendChild(panel);
    panel.addEventListener('click', e => { if (e.target === panel) panel.__close?.(); });
    addEventListener('keydown', e => { if (e.code === 'Escape' && panel.style.display === 'flex') panel.__close?.(); });   // Esc 關閉（跟其他商店一樣）
  }
  const close = () => { panel.style.display = 'none'; onChange?.(); }; panel.__close = close;
  const draw = () => {
    const T = tasks(), s = load(), all = T.every(x => x.claimed);
    panel.innerHTML = `<div class="box"><h2>📋 每日委託</h2><div class="sub">每天都會換新的委託・完成後回到告示板領獎</div>
      ${T.map(x => `<div class="t"><span class="ic">${x.icon}</span><div class="m"><b>${x.text}</b><div class="bar"><i style="width:${x.got / x.n * 100}%"></i></div><div class="g">${x.got} / ${x.n}　・　獎勵 💰 ${x.gold}</div></div>
        ${x.claimed ? '<button class="done">✔ 已領</button>' : x.got >= x.n ? `<button class="get" data-id="${x.id}">🎁 領獎</button>` : '<button class="wait">進行中</button>'}</div>`).join('')}
      <div class="bonus">🌟 三個都完成：${BONUS.text}<br>${s.b ? '✔ 今天的大獎已經領了，明天再來！' : all ? '<button class="get" data-bonus>🎁 領大獎</button>' : `還差 ${T.filter(x => !x.claimed).length} 個`}</div>
      <button class="close">離開（Esc）</button></div>`;
    panel.querySelector('.close').onclick = close;
    panel.querySelectorAll('[data-id]').forEach(b => b.onclick = () => { if (claim(b.dataset.id, addGold)) note(`🎁 領到 💰 ${POOL.find(p => p.id === b.dataset.id).gold}！`); draw(); });
    panel.querySelector('[data-bonus]')?.addEventListener('click', () => { if (claimBonus(addGold)) note(`🌟 大獎：${BONUS.text}！`); draw(); });
  };
  draw(); panel.style.display = 'flex';
}

// ── 3D 告示板（兩張地圖共用外型） ──
export function makeBoard(THREE) {
  const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ color: 0x7a4a22, roughness: 0.9 });
  for (const x of [-1.1, 1.1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.6, 0.18), wood); p.position.set(x, 1.3, 0); p.castShadow = true; g.add(p); }
  const b = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.5, 0.14), new THREE.MeshStandardMaterial({ color: 0x9a6a3a, roughness: 0.85 })); b.position.y = 1.95; b.castShadow = true; g.add(b);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.14, 0.5), wood); roof.position.set(0, 2.78, 0.05); roof.rotation.x = 0.15; g.add(roof);
  const paper = new THREE.MeshStandardMaterial({ color: 0xfff4d8, emissive: 0x332200, roughness: 1 });
  [[-0.75, 2.0, 0.05], [0, 1.95, -0.06], [0.75, 2.02, 0.07]].forEach(([x, y, r]) => { const s = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.8), paper); s.position.set(x, y, 0.08); s.rotation.z = r; g.add(s); });
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.22), new THREE.MeshStandardMaterial({ color: 0xffd25a, emissive: 0xffa020, emissiveIntensity: 1.5 }));
  gem.position.y = 3.25; g.add(gem);
  const lt = new THREE.PointLight(0xffc860, 4, 7); lt.position.set(0, 2.4, 1); g.add(lt);
  g.userData.tick = t => { const on = claimable(); gem.visible = on; lt.intensity = on ? 4 + Math.sin(t * 4) * 1.5 : 1.2; gem.rotation.y = t * 2; gem.position.y = 3.25 + Math.sin(t * 3) * 0.1; };
  return g;
}
