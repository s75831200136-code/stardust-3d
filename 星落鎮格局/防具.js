// ════════ 防具：鍛造坊・岩爺的防具鋪 ＝ 買防具、穿上就自動換勇者外觀 ════════
// 星焰劍士有 5 套外觀（布衣＋4 件防具），穿哪一件就換成那一套；其他勇者＝原模型改材質＋光效（檔尾）
// 存檔：stardust3d-armor-v1（自己的 key）；穿著的階級同步寫進選角存檔的 S.armor，讓形態系統認得
// 依賴：window.__G（NPCS、P、getGold、addGold、toast、TICKS）、window.__HEROSEL（S、FORMS、apply、HEROES）
import { clearSlot, wornBody } from '../資料/合成裝備.js';
import * as THREE from 'three';
import { GLTFLoader } from '../模型/three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../模型/three/examples/jsm/libs/meshopt_decoder.module.js';
const G = window.__G, H = window.__HEROSEL;
const { NPCS, P, toast, TICKS } = G;

import { ARMORS, ARMOR_KEY } from '../資料/防具資料.js';
const RANK_COLOR = { '稀有': '#5ad0ff', '史詩': '#c07cff', '傳說': '#ffb020', '星神': '#7cf0ff' };
const byId = id => ARMORS.find(a => a.id === id);
const sellPrice = a => Math.floor(a.price / 2);   // 賣回：半價（2026-12-23，yi 定案要能賣回）
let askSell = null, askAt = 0;   // 第一次按「賣回」先問一次，再按才真的賣（防手滑）

// ── 存檔 ──
const KEY = ARMOR_KEY;
let A; try { A = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { A = {}; }
A.owned ||= []; A.worn ||= {};   // worn：{ 勇者id: 防具id }
const saveA = () => { try { localStorage.setItem(KEY, JSON.stringify(A)); } catch {} };
const saveHeroes = () => { try { localStorage.setItem('stardust3d-heroes-v1', JSON.stringify(H.S)); } catch {} };

// 讓形態系統知道「穿上第 i 階防具＝解鎖第 i 套外觀」
H.FORMS.sword.forEach((fm, i) => { if (i > 0) fm.armor = i; });
// 其他勇者的第 4 階：天璇星神鎧專屬 Tripo 模型（模型/角色/勇者_<勇者名>_天璇星神鎧_動作.glb）；有檔的才加進形態清單
const TIANXUAN = { mage: '星辰法師', knight: '鋼盾騎士', assassin: '月影刺客', archer: '疾風弓手', berserker: '狂焰鬥士' };
for (const [id, nm] of Object.entries(TIANXUAN)) if (H.FORMS[id] && !H.FORMS[id].some(fm => fm.armor === 4))
  H.FORMS[id].push({ lv: 50, f: `勇者_${nm}_天璇星神鎧_動作`, name: '天璇星神鎧', armor: 4 });
// 穿的防具有專屬模型 → 形態指到那一套；脫掉或換成沒有模型的防具 → 回到原本形態
function syncForm(h, a) {
  if (h === 'sword') { H.S.form[h] = a ? a.tier : 0; return; }
  const fs = H.FORMS[h] || [];
  let ai = -1; if (a) fs.forEach((fm, i) => { if (fm.f && fm.armor && fm.armor <= a.tier) ai = i; });   // 這件防具的外觀還沒做 → 用低一階、已經有的外觀
  if (ai >= 0) H.S.form[h] = ai; else if (fs[H.S.form[h]]?.armor) H.S.form[h] = 0;
}

const cur = () => H.S.cur;
const worn = () => byId(A.worn[cur()]);
const hasLook = () => cur() === 'sword';

// 穿上／脫下：寫入兩邊存檔 → 重新套用勇者（形態系統會換上對應外觀）
function wear(id, quiet) {
  const a = byId(id), h = cur();
  if (a) { A.worn[h] = id; clearSlot('body'); } else delete A.worn[h];   // 身體只有一格：穿鎧甲就放下自己做的
  H.S.armor[h] = a ? a.tier : 0;
  syncForm(h, a);
  saveA(); saveHeroes(); H.apply(h);
  if (quiet) return;
  if (!a) toast('🧥 脫下防具，換回初始裝束');
  else toast(hasLook() ? `🛡 換上「${a.id}」！防禦 +${a.def}%` : `🛡 穿上「${a.id}」，防禦 +${a.def}%，換上星光外觀`);
  renderChip();
}

// ── 介面 ──
const css = document.createElement('style');
css.textContent = `
#armory{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:#0008;z-index:200;font-family:'Microsoft JhengHei','PingFang TC',sans-serif}
#armory .box{width:min(740px,94vw);max-height:88vh;overflow:auto;background:linear-gradient(#3a2a22,#1e1a2a);border:3px solid #c9a227;border-radius:18px;box-shadow:0 10px 40px #000a;color:#fff;padding:18px 20px}
#armory h2{margin:0 0 4px;color:#ffe27a;font-size:24px;letter-spacing:2px}
#armory .say{color:#ffe6c8;font-size:15px;margin-bottom:10px;line-height:1.6}
#armory .gold{float:right;color:#ffe27a;font-weight:bold;font-size:18px}
#armory .row{position:relative;display:flex;align-items:center;gap:12px;background:#ffffff10;border:1px solid var(--rc);border-radius:12px;padding:10px 12px;margin:8px 0;box-shadow:0 0 14px -4px var(--rc),inset 0 0 18px -10px var(--rc)}
#armory .row.worn{background:#ffe27a1c}
#armory .row.focus{animation:afocus 1.6s ease-out 2}
@keyframes afocus{0%{background:#ffe27a55;transform:scale(1.02)}100%{background:#ffffff10;transform:none}}
#armory .row img{width:84px;height:96px;object-fit:cover;object-position:50% 30%;background:radial-gradient(#ffffff,#d8e4f2);border-radius:12px;flex:none;box-shadow:0 0 12px var(--rc)}
#armory .t{flex:1}
#armory .t b{font-size:20px;letter-spacing:1px;color:#fff6c8}
#armory .rank{display:inline-block;margin-left:8px;padding:1px 8px;border-radius:10px;font-size:12px;font-weight:bold;color:#1a1a2a;background:var(--rc);vertical-align:3px}
#armory .stars{color:var(--rc);font-size:13px;letter-spacing:1px;margin-left:4px;vertical-align:2px}
#armory .lore{font-style:italic;color:#ffeab0;font-size:14.5px;margin-top:4px}
#armory .desc{color:#e6dccf;font-size:13.5px;margin-top:2px}
#armory .row button{flex:none;min-width:110px;padding:10px 14px;border:none;border-radius:24px;font-size:16px;font-weight:bold;cursor:pointer}
#armory .buy{background:linear-gradient(#ffe27a,#f0a020);color:#4a2a00;box-shadow:0 3px 0 #a86a00}
#armory .buy:disabled{background:#556;color:#99a;box-shadow:none;cursor:default}
#armory .eq{background:#2a8ae0;color:#fff;box-shadow:0 3px 0 #155a9a}
#armory .on{background:#3aa05a;color:#fff}
#armory .btns{display:flex;flex-direction:column;gap:6px;flex:none}
#armory .sell{background:#ffffff18;color:#ffe9b0;border:1.5px solid #ffe27a88!important;font-size:14px!important;padding:7px 12px!important}
#armory .sell.ask{background:linear-gradient(#ff9a6a,#e05a3a);color:#fff;border-color:#fff8!important}
#armory .note{font-size:13px;color:#cfc2b0;text-align:center;margin-top:6px}
#armory .close{display:block;margin:12px auto 0;padding:10px 40px;border:2px solid #c9a227;border-radius:24px;background:transparent;color:#ffe27a;font-size:17px;cursor:pointer}
#armorChip{position:fixed;left:14px;top:182px;z-index:50;padding:5px 12px;border:2px solid #c9a22799;border-radius:16px;background:#16204ad0;color:#fff;font:bold 13.5px 'Microsoft JhengHei',sans-serif;cursor:pointer}
#armorChip b{color:#ffe27a}
`;
document.head.appendChild(css);
const box = document.createElement('div'); box.id = 'armory'; document.body.appendChild(box);
const chipEl = document.createElement('div'); chipEl.id = 'armorChip'; document.body.appendChild(chipEl);
function renderChip() { const a = wornBody(); chipEl.innerHTML = `🛡 防具：<b>${a ? a.id : (hasLook() ? '初始裝束' : '未穿戴')}</b>${a ? `　防禦 +${a.def}%` : ''}`; }
addEventListener('gear-change', () => renderChip());
chipEl.onclick = () => { const a = worn(); if (!a && !A.owned.length) toast('去鍛造坊找岩爺買防具吧！'); else cycle(); };

let yan = null, isOpen = false;
const LINES = ['鎧甲不是用來好看的……好吧，也是用來好看的。', '每一片甲，我都在星火裡淬了三天三夜！', '穿上去，你就會變成另一個人——更強的那一個。', '金幣不夠就多去練習場跑跑，哈哈哈！'];
function render(msg) {
  const g = G.getGold(), w = A.worn[cur()];
  const who = H.HEROES.find(h => h.id === cur());
  box.innerHTML = `<div class="box"><span class="gold">💰 ${g}</span><h2>🔨 岩爺的防具鋪</h2>
    <div class="say">岩爺：「${msg || LINES[Math.floor(Math.random() * LINES.length)]}」${!msg && yan?.line ? `<br><span style="font-size:13.5px;color:#cfc2b0">${yan.line.replace(/^[^<]*<br>?/, '')}</span>` : ''}</div>
    ${ARMORS.map(a => {
      const has = A.owned.includes(a.id), on = w === a.id;
      const btn = !has ? `<button class="buy" data-buy="${a.id}" ${g < a.price ? 'disabled' : ''}>💰 ${a.price}</button>`
        : `<div class="btns"><button class="${on ? 'on' : 'eq'}" data-eq="${a.id}">${on ? '✔ 穿著中' : '穿上'}</button>`
          + `<button class="sell${askSell === a.id ? ' ask' : ''}" data-sell="${a.id}">${askSell === a.id ? '確定賣出' : '賣回'} 💰 ${sellPrice(a)}</button></div>`;
      return `<div class="row${on ? ' worn' : ''}" data-row="${a.id}" style="--rc:${RANK_COLOR[a.rank]}"><img src="../模型/角色/${encodeURI(a.img)}" alt=""><div class="t"><b>🛡 ${a.id}</b><span class="rank">${a.rank}</span><span class="stars">${'★'.repeat(a.stars)}</span><div class="lore">「${a.lore}」</div><div class="desc">${a.desc}</div></div>${btn}</div>`;
    }).join('')}
    <div class="note">${who.icon} 目前勇者：${who.name}${hasLook() ? '　穿上防具，外觀會跟著改變' : '　穿上防具會換上對應的星光外觀'}　・點「穿著中」可以脫下</div>
    <button class="close">離開（Esc）</button></div>`;
}
box.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) { if (e.target === box) close(); return; }
  if (b.classList.contains('close')) return close();
  if (b.dataset.buy) {
    const a = byId(b.dataset.buy); if (G.getGold() < a.price || A.owned.includes(a.id)) return;
    G.addGold(-a.price); A.owned.push(a.id); saveA(); wear(a.id);
    render(`${a.id}……好！它跟你很配。已經幫你穿上了！`);
  }
  if (b.dataset.eq) { askSell = null; wear(A.worn[cur()] === b.dataset.eq ? null : b.dataset.eq); render(); }
  if (b.dataset.sell) {
    const a = byId(b.dataset.sell); if (!a || !A.owned.includes(a.id)) return;
    const wearers = Object.keys(A.worn).filter(h => A.worn[h] === a.id);
    if (askSell === a.id && performance.now() - askAt < 700) return;   // v440：連點兩下不算「再按一次」
    if (askSell !== a.id) { askSell = a.id; askAt = performance.now(); return render(`真的要把「${a.id}」賣回給我嗎？我用 💰 ${sellPrice(a)} 收。${wearers.length ? '穿著它的勇者會換回原本的衣服。' : ''}想好了就再按一次「確定賣出」。`); }
    askSell = null; A.owned = A.owned.filter(x => x !== a.id);
    for (const h of wearers) if (h !== cur()) { delete A.worn[h]; H.S.armor[h] = 0; syncForm(h, null); }   // 其他勇者：直接脫下
    if (wearers.includes(cur())) wear(null, true); else { saveA(); saveHeroes(); }
    G.addGold(sellPrice(a)); renderChip(); toast(`💰 賣出「${a.id}」，+${sellPrice(a)} 金幣`);
    render(`「${a.id}」我先掛回架子上。想穿的時候，再來買回去吧！`);
  }
});
function open(focus, from) {
  anchor = from || null; isOpen = true; askSell = null; render(); box.style.display = 'flex';
  const r = focus && box.querySelector(`[data-row="${focus}"]`); if (r) { r.classList.add('focus'); r.scrollIntoView({ block: 'center' }); }
}
function close() { isOpen = false; box.style.display = 'none'; }
addEventListener('keydown', e => { if (isOpen && e.code === 'Escape') { close(); e.stopImmediatePropagation(); } }, true);
let anchor = null;   // 從哪裡打開的（岩爺或某座展示台），走離那裡 6 公尺就自動關
TICKS.push(() => { const o = anchor || yan; if (isOpen && o && Math.hypot(o.x - P.x, o.z - P.z) > 6) close(); });

// Q 鍵／🛡 鈕：在「布衣＋已買的防具」之間輪流穿（取代原本的形態切換）
function cycle() {
  const list = [null, ...ARMORS.filter(a => A.owned.includes(a.id)).map(a => a.id)];
  if (list.length < 2) { toast('還沒有防具，去鍛造坊找岩爺吧！'); return; }
  const i = list.indexOf(A.worn[cur()] || null); wear(list[(i + 1) % list.length]);
}
if (window.__FORM) window.__FORM.cycle = cycle;

// ── 接到岩爺身上 ──
(function hook(n = 0) {
  yan = NPCS.find(q => q.name === '鍛造師傅・岩爺');
  if (!yan) { if (n < 50) setTimeout(() => hook(n + 1), 200); return; }
  yan.btn = '🛡 防具'; yan.act = open;
})();

// 換勇者（殿堂進入世界）後，把那位勇者穿著的防具同步回去
const apply0 = H.apply;
H.apply = id => { const a = byId(A.worn[id]); H.S.armor[id] = a ? a.tier : 0; syncForm(id, a); apply0(id); renderChip(); };
renderChip();
window.__ARMOR = { ARMORS, A, wear, open, cycle, get worn() { return worn(); } };

// ════════ 鍛造坊前的「鎧甲展示台」：4 件防具穿在勇者身上，站在旋轉台上展示 ════════
// 模型＝真正換穿用的那 4 套（模型/角色/勇者_XX_展示.glb：只留待機動作、減面到 2 成、貼圖 1024，工具/防具展示.mjs 產生）
// 位置：鍛造坊東南、大路對面的草地（避開西牆裂岩 -55,10），一排面向岩爺；走近按 E 直接打開防具鋪並跳到那一件
// 勇者靠近（40 公尺內）才載入，不拖慢開場
{
  const { scene, ground, label, ACTS, CIRCS } = G;
  const Z = 5.2, XS = [-51.6, -48.4, -45.2, -42], H0 = 0.55, HT = 1.95;   // 台高、模型身高
  const RC = a => new THREE.Color(RANK_COLOR[a.rank]);
  // 台面魔法陣貼圖（跟武器展示台同款）
  const circ = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    g.translate(128, 128); g.strokeStyle = g.fillStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 6;
    for (const [r, w] of [[120, 4], [104, 2], [70, 2.5]]) { g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.stroke(); }
    g.lineWidth = 2.5;   // 六芒星（武器台是八芒星，防具台換一款）
    for (const off of [0, Math.PI / 3]) { g.beginPath(); for (let i = 0; i <= 3; i++) { const a = off + i * Math.PI * 2 / 3; const p = [Math.sin(a) * 104, -Math.cos(a) * 104]; i ? g.lineTo(...p) : g.moveTo(...p); } g.stroke(); }
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; g.beginPath(); g.arc(Math.sin(a) * 112, -Math.cos(a) * 112, i % 3 ? 2 : 4, 0, Math.PI * 2); g.fill(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const beamT = (() => { const c = document.createElement('canvas'); c.width = 4; c.height = 128; const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.75, 'rgba(255,255,255,0.3)'); gr.addColorStop(1, 'rgba(255,255,255,0.85)');
    g.fillStyle = gr; g.fillRect(0, 0, 4, 128); return new THREE.CanvasTexture(c); })();
  const dotT = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d');
    const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, '#fff'); gr.addColorStop(0.3, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c); })();
  const glow = (color, map, opacity) => new THREE.MeshBasicMaterial({ color, map, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const stoneM = new THREE.MeshStandardMaterial({ color: 0x6f6a66, roughness: 0.9 });
  const navyM = new THREE.MeshStandardMaterial({ color: 0x1a2a4a, roughness: 0.6 });
  const goldM = new THREE.MeshStandardMaterial({ color: 0xc9a227, metalness: 0.8, roughness: 0.3, emissive: 0x3a2a00 });

  const STANDS = ARMORS.map((a, i) => {
    const x = XS[i], y = ground(x, Z), col = RC(a);
    const g = new THREE.Group(); g.position.set(x, y, Z); scene.add(g);
    // 石台：底座＋深藍台面＋金邊，階級越高台子多一圈
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.08, 0.32, 28), stoneM); base.position.y = 0.16;
    const mid = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.9, 0.18, 28), stoneM); mid.position.y = 0.41;
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.86, 0.06, 28), navyM); top.position.y = H0 - 0.03;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.035, 8, 40), goldM); rim.rotation.x = Math.PI / 2; rim.position.y = H0;
    [base, mid, top].forEach(m => { m.castShadow = m.receiveShadow = true; });
    g.add(base, mid, top, rim);
    for (let k = 0; k < a.stars - 2; k++) {   // 稀有 1 顆、史詩 2、傳說 3、星神 4 顆小星晶嵌在台座邊
      const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.07), new THREE.MeshBasicMaterial({ color: col }));
      const ang = Math.PI + (k - (a.stars - 3) / 2) * 0.32; s.position.set(Math.sin(ang) * 1.03, 0.2, Math.cos(ang) * 1.03); g.add(s);
    }
    // 光效：魔法陣、光柱、星屑
    const c1 = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), glow(col, circ, 0.9)); c1.rotation.x = -Math.PI / 2; c1.position.y = H0 + 0.01;
    const bh = HT + 1.2, beam = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.78, bh, 24, 1, true), glow(col, beamT, 0.32)); beam.position.y = H0 + bh / 2;
    g.add(c1, beam);
    const N = 14 + a.stars * 4, pos = new Float32Array(N * 3), seed = [];
    for (let k = 0; k < N; k++) seed.push({ a: Math.random() * 6.28, r: 0.35 + Math.random() * 0.45, y: Math.random() * bh, s: 0.35 + Math.random() * 0.6 });
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: col, map: dotT, size: 0.16, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    pts.position.y = H0; g.add(pts);
    const lamp = new THREE.PointLight(col, 5, 4.5); lamp.position.set(0, H0 + 1.4, 1.2); g.add(lamp);
    // 名牌＋價格（買了換成「已擁有」）
    const ny = y + H0 + HT + 0.55;
    const nm = label(`${a.rank}・${a.id}`, x, ny + 0.42, Z, RANK_COLOR[a.rank], 0.4);
    const pr = label(`💰 ${a.price}　防禦 +${a.def}%`, x, ny, Z, '#ffe27a', 0.3);
    const ow = label(`✔ 已擁有　防禦 +${a.def}%`, x, ny, Z, '#9cf0b0', 0.3); ow.visible = false;
    CIRCS.push({ x, z: Z, r: 1.15 });
    ACTS.push({ x, z: Z, r: 2.6, btn: `🛡 看看「${a.id}」`, act: () => open(a.id, { x, z: Z }) });
    return { a, g, c1, beam, pts, pos, seed, bh, pr, ow, lamp, ph: i * 1.3, turn: null, mixer: null };
  });
  label('🔨 岩爺的鎧甲展示', (XS[0] + XS[3]) / 2, ground(-46.8, Z) + H0 + HT + 2.5, Z, '#ffe27a', 0.62);

  // 模型：勇者走近才載入
  let loading = false;
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  function loadAll() {
    loading = true;
    STANDS.forEach(st => loader.load(`../模型/角色/精緻/${encodeURIComponent('晨' + (st.a.tier + 1))}_展示.glb`, gl => {
      const m = gl.scene; m.updateMatrixWorld(true);
      const bb = new THREE.Box3().setFromObject(m), sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3());
      const k = HT / sz.y; m.scale.setScalar(k); m.position.set(-c.x * k, -bb.min.y * k, -c.z * k);
      m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
      const turn = new THREE.Group(); turn.position.y = H0; turn.add(m); st.g.add(turn); st.turn = turn;
      turn.rotation.y = Math.PI;   // 先面向北邊的大路（鍛造坊）
      const clip = gl.animations.find(q => q.name === 'idle') || gl.animations[0];
      if (clip) { st.mixer = new THREE.AnimationMixer(m); const ac = st.mixer.clipAction(clip); ac.timeScale = 0.7; ac.time = Math.random() * clip.duration; ac.play(); }
    }, undefined, () => {}));
  }
  TICKS.push((t, dt) => {
    const near = Math.hypot(P.x + 46.8, P.z - Z) < 40;
    if (!loading && near) loadAll();
    if (!near) return;   // 遠了就不更新（省電）
    for (const st of STANDS) {
      const pulse = 0.5 + 0.5 * Math.sin(t * 2 + st.ph);
      st.c1.rotation.z += dt * 0.5; st.c1.material.opacity = 0.55 + pulse * 0.4; st.beam.material.opacity = 0.18 + pulse * 0.18;
      for (let k = 0; k < st.seed.length; k++) { const s = st.seed[k]; s.y += dt * s.s; if (s.y > st.bh) s.y = 0;
        const an = s.a + t * 0.7; st.pos[k * 3] = Math.cos(an) * s.r; st.pos[k * 3 + 1] = s.y; st.pos[k * 3 + 2] = Math.sin(an) * s.r; }
      st.pts.geometry.attributes.position.needsUpdate = true;
      if (st.turn) { st.turn.rotation.y += dt * 0.45; st.mixer?.update(dt); }
      const has = A.owned.includes(st.a.id); st.pr.visible = !has; st.ow.visible = has;
    }
  });
  window.__ARMOR_STANDS = STANDS;
}

// ════════ 其他勇者的防具外觀：改材質＋光效（星落勇者・晨有整套換穿模型，不套這個）════════
// 1 霧嶺皮甲＝藍色微光＋腳下光環；2 晨星騎士鎧＝紫色金屬光澤＋胸口星芒；3 星君星冠鎧＝金色＋3 顆繞肩星球＋頭頂星冠；
// 4 天璇星神鎧＝青色＋頭頂星環＋繞身星屑（專屬 Tripo 模型做好、FORMS 有那一階的 f 之後，自動改用模型，只留淡淡光環）
{
  const TIER_FX = [null,
    { col: 0x5ad0ff, em: 0x0f2a40, ei: 0.35, metal: 0 },
    { col: 0xc07cff, em: 0x2a1048, ei: 0.45, metal: 0.25 },
    { col: 0xffc040, em: 0x4a3000, ei: 0.5, metal: 0.35 },
    { col: 0x7cf0ff, em: 0x0a3a48, ei: 0.6, metal: 0.4 }];
  const dot = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d');
    const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, '#fff'); gr.addColorStop(0.3, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c); })();
  const star = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.translate(32, 32);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, 30); gr.addColorStop(0, '#fff'); gr.addColorStop(0.25, 'rgba(255,255,255,.7)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? 7 : 30, a = i * Math.PI / 4; g.lineTo(Math.sin(a) * r, -Math.cos(a) * r); } g.fill();
    return new THREE.CanvasTexture(c); })();
  const addM = (color, map, opacity = 1) => new THREE.MeshBasicMaterial({ color, map, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const spr = (color, s) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color, blending: THREE.AdditiveBlending, depthWrite: false })); m.scale.setScalar(s); return m; };
  let fx = null;   // { g, tier, parts... }
  const HH = 2.6;   // 勇者身高（index.html fitChar 2.6）
  function clearFx() { if (fx) { fx.g.parent?.remove(fx.g); fx = null; } }
  function decorate() {
    clearFx();
    const h = cur(), a = worn(); if (h === 'sword' || !a) return;
    const hasModel = (H.FORMS[h] || []).some(fm => fm.armor === a.tier && fm.f);
    const T = TIER_FX[a.tier], hero = G.hero, model = hero.children.filter(o => o.visible).at(-1);
    if (model && !hasModel) model.traverse(o => {   // 材質：加自發光與金屬感（每次換裝都是新模型，不用還原）
      if (!o.isMesh) return;
      o.material = (Array.isArray(o.material) ? o.material : [o.material]).map(m => { m = m.clone();
        if (m.emissive) { m.emissive.setHex(T.em); m.emissiveIntensity = T.ei; }
        if ('metalness' in m) { m.metalness = Math.min(1, (m.metalness || 0) + T.metal); m.roughness = Math.max(0.25, (m.roughness ?? 1) - T.metal * 0.6); }
        return m; });
      if (o.material.length === 1) o.material = o.material[0];
    });
    const g = new THREE.Group(); hero.add(g);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.75, 40), addM(T.col, null, hasModel ? 0.25 : 0.45)); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.04; g.add(ring);
    fx = { g, tier: a.tier, ring, orbs: [], sparks: [], halo: null, chest: null };
    if (!hasModel) {
      for (let k = 0; k < 4 + a.tier * 3; k++) { const s = spr(T.col, 0.12 + Math.random() * 0.08); s.userData = { a: Math.random() * 6.28, r: 0.4 + Math.random() * 0.3, y: Math.random() * HH, v: 0.4 + Math.random() * 0.5 }; g.add(s); fx.sparks.push(s); }
      if (a.tier >= 2) { const c = new THREE.Sprite(new THREE.SpriteMaterial({ map: star, color: T.col, blending: THREE.AdditiveBlending, depthWrite: false })); c.scale.setScalar(0.45); c.position.set(0, HH * 0.62, 0.32); g.add(c); fx.chest = c; }
      if (a.tier >= 3) for (let k = 0; k < 3; k++) { const o = spr(0xfff0b0, 0.32); g.add(o); fx.orbs.push(o); }
      if (a.tier >= 3) {   // 頭頂星冠（3 階）／星環（4 階）
        const halo = new THREE.Group(); halo.position.y = HH + 0.22;
        halo.add(new THREE.Mesh(new THREE.TorusGeometry(a.tier === 4 ? 0.42 : 0.3, 0.025, 8, 40), addM(T.col, null, 0.9)));
        halo.children[0].rotation.x = Math.PI / 2;
        for (let k = 0; k < (a.tier === 4 ? 8 : 5); k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: star, color: T.col, blending: THREE.AdditiveBlending, depthWrite: false }));
          const an = k / (a.tier === 4 ? 8 : 5) * Math.PI * 2, r = a.tier === 4 ? 0.42 : 0.3; s.position.set(Math.cos(an) * r, 0, Math.sin(an) * r); s.scale.setScalar(0.18); halo.add(s); }
        g.add(halo); fx.halo = halo;
      }
    }
  }
  TICKS.push((t, dt) => {
    if (!fx) return;
    fx.ring.rotation.z += dt * 0.8; fx.ring.material.opacity = (fx.sparks.length ? 0.35 : 0.18) + 0.15 * Math.sin(t * 2.4);
    for (const s of fx.sparks) { const u = s.userData; u.y += dt * u.v; if (u.y > HH) u.y = 0.1; const an = u.a + t * 1.2; s.position.set(Math.cos(an) * u.r, u.y, Math.sin(an) * u.r); s.material.opacity = Math.sin(u.y / HH * Math.PI); }
    if (fx.chest) { const p = 0.85 + 0.25 * Math.sin(t * 3); fx.chest.scale.setScalar(0.45 * p); fx.chest.material.rotation = t * 0.5; }
    fx.orbs.forEach((o, k) => { const an = t * 1.8 + k * Math.PI * 2 / 3; o.position.set(Math.cos(an) * 0.7, HH * 0.72 + Math.sin(t * 2 + k) * 0.12, Math.sin(an) * 0.7); });
    if (fx.halo) { fx.halo.rotation.y += dt * 0.9; fx.halo.position.y = HH + 0.22 + Math.sin(t * 1.6) * 0.05; }
  });
  // 每次換外觀（選角.js 透過 G.wearOutfit）之後重新套光效
  const wo = G.wearOutfit;
  G.wearOutfit = (...args) => Promise.resolve(wo(...args)).then(r => { decorate(); return r; });
  setTimeout(decorate, 3500);
  window.__ARMOR_FX = { decorate, get fx() { return fx; } };
}
