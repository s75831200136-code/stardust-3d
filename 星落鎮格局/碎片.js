// ════════ 星燈火種 ×7（星落鎮城內隱藏要素；與世界地圖的「星紋碎片」不同）：本檔先做 #1 橋邊石縫、#3 四燈謎題、#4 古代石碑 ════════
// 依賴主程式的 window.__G（scene、ground、P、ACTS、TICKS、MINIS…）
import * as THREE from 'three';
import './披風.js';   // 試煉塔的獎勵披風，穿在城鎮的勇者身上

const G = window.__G;
const { scene, ground, P, ACTS, TICKS, MINIS, toast, label } = G;

// ── 存檔：3D 版自己的 key，絕不碰舊版 xiao-si-rpg-* ──
const SAVE_KEY = 'stardust3d-shards-v1';
const TOTAL = 7;
const got = new Set(JSON.parse(localStorage.getItem(SAVE_KEY) || '[]'));
const save = () => localStorage.setItem(SAVE_KEY, JSON.stringify([...got]));

// ── 介面：碎片計數、獲得橫幅、答題視窗 ──
const css = document.createElement('style');
css.textContent = `
#shardHud{position:fixed;top:62px;left:200px;color:#9ae8ff;font:bold 16px 'Microsoft JhengHei',sans-serif;text-shadow:0 2px 6px #0009;z-index:20;pointer-events:none}
#shardBanner{position:fixed;left:50%;top:26%;transform:translate(-50%,-50%) scale(.8);opacity:0;transition:all .45s cubic-bezier(.2,1.4,.4,1);z-index:60;pointer-events:none;text-align:center;
  background:linear-gradient(180deg,#16204af2,#1a3a5cf2);border:3px solid #c9a227;border-radius:18px;padding:18px 34px;color:#fff;font-family:'Microsoft JhengHei',sans-serif;box-shadow:0 0 40px #7ce8ff88}
#shardBanner.on{opacity:1;transform:translate(-50%,-50%) scale(1)}
#shardBanner .t{font-size:30px;font-weight:bold;color:#ffe27a;letter-spacing:4px}
#shardBanner .s{font-size:17px;color:#9ae8ff;margin-top:6px}
.quizM{position:fixed;inset:0;display:none;align-items:center;justify-content:center;z-index:70;background:#0008;font-family:'Microsoft JhengHei',sans-serif}
.quizM .box{width:min(560px,92vw);background:linear-gradient(180deg,#2a2f44,#1a1f30);border:3px solid #c9a227;border-radius:18px;padding:20px 22px;color:#fff;box-shadow:0 0 50px #7ce8ff55}
.quizM .hd{color:#9ae8ff;font-size:15px;letter-spacing:2px}
.quizM .pr{display:flex;gap:8px;margin:8px 0 4px}
.quizM .pr i{flex:1;height:10px;border-radius:5px;background:#ffffff22}
.quizM .pr i.ok{background:#7ce8ff;box-shadow:0 0 8px #7ce8ff}
.quizM .q{font-size:30px;font-weight:bold;text-align:center;margin:16px 0;color:#ffe27a}
.quizM .ch{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.quizM .ch button{font:bold 26px 'Microsoft JhengHei',sans-serif;padding:14px;border-radius:14px;border:2px solid #c9a227;background:#16204a;color:#fff;cursor:pointer}
.quizM .ch button:hover{background:#24306a}
.quizM .ch button.right{background:#2a8a5a;border-color:#7cffb0}
.quizM .ch button.wrong{background:#8a2a3a;border-color:#ff8a9a}
.quizM .msg{min-height:26px;text-align:center;margin-top:12px;font-size:17px;color:#cfe8ff}
.quizM.wd .ch{grid-template-columns:1fr 1fr}.quizM.wd .q{font-size:23px;line-height:1.45}.quizM.wd .ch button{font-size:19px;padding:12px}
.quizM .close{float:right;background:none;border:none;color:#aaa;font-size:15px;cursor:pointer}`;
css.textContent += `
.fbtn{margin-top:10px;margin-right:8px;font:bold 16px 'Microsoft JhengHei',sans-serif;padding:8px 14px;border-radius:10px;border:2px solid #c9a227;background:#16204a;color:#ffe27a;cursor:pointer}
#fadeK{position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .6s;z-index:65}`;
document.head.appendChild(css);
const hud = document.createElement('div'); hud.id = 'shardHud'; document.body.appendChild(hud);
const banner = document.createElement('div'); banner.id = 'shardBanner'; document.body.appendChild(banner);
const updHud = () => { hud.textContent = `🔥 星燈火種 ${got.size}/${TOTAL}`; };
updHud();

// ── 音效（WebAudio 合成的鈴聲，不用任何舊獅吼音檔） ──
let AC = null;
function tone(freq, t0, dur, type = 'triangle', vol = 0.18) {
  AC ||= new (window.AudioContext || window.webkitAudioContext)();
  const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + t0;
  o.type = type; o.frequency.value = freq; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(AC.destination); o.start(t); o.stop(t + dur + 0.05);
}
const SFX = {
  chime: (i = 0) => tone([523, 659, 784, 1047][i % 4], 0, 0.6),
  wrong: () => { tone(220, 0, 0.35, 'sawtooth', 0.08); tone(180, 0.12, 0.4, 'sawtooth', 0.08); },
  fanfare: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.9, 'triangle', 0.16)),
  ok: () => { tone(784, 0, 0.25); tone(1175, 0.1, 0.4); }
};

// ── 碎片本體：發光星晶＋外圈光暈＋環繞星點 ──
const GLOW = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, '#ffffffff'); gr.addColorStop(0.25, '#9ae8ffcc'); gr.addColorStop(1, '#7ce8ff00');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
const glowSprite = (s, col = 0xffffff, op = 0.9) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color: col, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false })); m.scale.set(s, s, 1); return m; };
function makeShard() {
  const g = new THREE.Group();
  const geo = new THREE.OctahedronGeometry(0.42, 0); geo.scale(0.7, 1.35, 0.7);
  const core = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xbff6ff, emissive: 0x3ad8ff, emissiveIntensity: 1.6, metalness: 0.2, roughness: 0.15, flatShading: true }));
  const shell = new THREE.Mesh(geo.clone().scale(1.25, 1.12, 1.25), new THREE.MeshBasicMaterial({ color: 0xffe9a0, wireframe: true, transparent: true, opacity: 0.55 }));
  g.add(core, shell, glowSprite(2.6, 0x9ae8ff));
  const orb = new THREE.Group();
  for (let i = 0; i < 6; i++) { const s = glowSprite(0.32, 0xffe9a0); const a = i / 6 * Math.PI * 2; s.position.set(Math.cos(a) * 0.85, Math.sin(a * 2) * 0.2, Math.sin(a) * 0.85); orb.add(s); }
  g.add(orb);
  const light = new THREE.PointLight(0x7ce8ff, 10, 7); g.add(light);
  g.userData = { core, shell, orb, light };
  return g;
}

// ── 拾取特效：光點爆開往上飄 ──
const BURSTS = [];
function burst(pos, col = 0x9ae8ff, n = 40) {
  const geo = new THREE.BufferGeometry(), p = new Float32Array(n * 3), v = [];
  for (let i = 0; i < n; i++) { p.set([pos.x, pos.y, pos.z], i * 3); const a = Math.random() * 6.28, u = Math.random() * 2 - 1, s = 3 + Math.random() * 4; v.push(new THREE.Vector3(Math.cos(a) * Math.sqrt(1 - u * u) * s, Math.abs(u) * s + 2, Math.sin(a) * Math.sqrt(1 - u * u) * s)); }
  geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'), r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, '#fff'); r.addColorStop(0.35, 'rgba(255,255,255,.85)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c); })(), color: col, size: 0.35, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(pts); BURSTS.push({ pts, v, life: 1.4 });
}

// ── 碎片登記：每片有 id、名稱、位置、出現條件 ──
const SHARDS = [];
function addShard(def) {
  const S = Object.assign({ visible: true }, def);
  S.obj = makeShard(); S.obj.position.set(S.x, S.y, S.z); scene.add(S.obj);
  S.obj.visible = S.visible && !got.has(S.id);
  S.act = { x: S.x, z: S.z, y: S.py ?? S.y, r: S.r || 2.6, btn: S.btn || '🔥 收下火種', act: () => collect(S) };
  S.act.off = !S.obj.visible; ACTS.push(S.act); SHARDS.push(S); return S;
}
function reveal(S) { S.visible = true; S.obj.visible = !got.has(S.id); S.act.off = !S.obj.visible; }
function collect(S) {
  if (got.has(S.id)) return;
  got.add(S.id); save(); updHud();
  S.obj.visible = false; S.act.off = true;
  burst(S.obj.position); burst(S.obj.position, 0xffe9a0, 24); SFX.fanfare();
  banner.innerHTML = `<div class="t">🔥 獲得 星燈火種 🔥</div><div class="s">${S.name}　（${got.size}/${TOTAL}）</div>`;
  banner.classList.add('on'); clearTimeout(banner.h); banner.h = setTimeout(() => banner.classList.remove('on'), 2600);
  if (got.size === TOTAL) setTimeout(() => toast('🌟 七顆火種到齊！觀測塔下的星門亮起來了……'), 2800);
}

// 小地圖：已找到的碎片位置畫一顆小星（找到前不洩漏位置）
MINIS.push((g, T) => {
  g.fillStyle = '#9ae8ff';
  for (const S of SHARDS) if (got.has(S.id)) { g.save(); g.translate(T(S.x), T(S.z)); g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 3 : 7, a = i * Math.PI / 5; g.lineTo(Math.sin(a) * r, -Math.cos(a) * r); } g.fill(); g.restore(); }
});

// ════════ #1 橋邊石縫：西岸石牆裡的發光凹洞，藤蔓半遮 ════════
{
  const x = 35.0, z = -5.0, y = -0.45;   // x = 西岸石塊朝東的牆面
  // 凹洞：嵌在溪岸石塊的東側牆面（從橋上往下看、或從對岸看得到光）
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.62, 20), new THREE.MeshBasicMaterial({ color: 0x0a0c18 }));
  hole.rotation.y = Math.PI / 2; hole.scale.set(1.25, 0.85, 1); hole.position.set(x + 0.02, y, z); scene.add(hole);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.1, 6, 18), new THREE.MeshLambertMaterial({ color: 0x7a7468 }));
  rim.rotation.y = Math.PI / 2; rim.scale.set(1.25, 0.85, 1); rim.position.set(x + 0.04, y, z); scene.add(rim);
  // 藤蔓：從岸頂垂下的幾條綠葉帶
  const leaf = new THREE.MeshLambertMaterial({ color: 0x4f9a3e, side: THREE.DoubleSide });
  for (let i = 0; i < 7; i++) {
    const len = 0.7 + Math.random() * 0.9, v = new THREE.Mesh(new THREE.PlaneGeometry(0.16, len), leaf);
    v.position.set(x + 0.08, 0 - len / 2, z - 0.65 + i * 0.22); v.rotation.y = Math.PI / 2; v.rotation.z = (Math.random() - 0.5) * 0.25; scene.add(v);
  }
  // 螢火蟲在洞口繞
  const flies = []; for (let i = 0; i < 5; i++) { const f = glowSprite(0.22, 0xd8ff8a); scene.add(f); flies.push({ f, a: i * 1.3, r: 0.8 + Math.random() * 0.6, h: Math.random() }); }
  TICKS.push(t => flies.forEach(q => q.f.position.set(x + 0.7 + Math.cos(t * 0.9 + q.a) * q.r * 0.6, y + 0.4 + Math.sin(t * 1.7 + q.a) * 0.35, z + Math.sin(t * 0.9 + q.a) * q.r)));
  const S = addShard({ id: 'bridge', name: '橋邊的石縫', x: x + 0.3, y, z, py: 0, r: 2.4, btn: '🔍 伸手進石縫' });
  S.act.x = 32.9; S.act.z = z;   // 從西岸岸頂伸手去拿
  S.obj.scale.setScalar(0.8);
}

// ════════ #3 四燈謎題：燈柱上的小旗星星數 1→2→3→4 依序點亮 ════════
{
  const LAMPS = [   // 位置對應主程式的路燈；stars = 旗子上的星數（點燈順序）
    { x: 6, z: 26, stars: 1 }, { x: 22, z: 5, stars: 2 }, { x: 6, z: -20, stars: 3 }, { x: -22, z: 5, stars: 4 }
  ];
  const flagTex = n => {
    const c = document.createElement('canvas'); c.width = 128; c.height = 192; const g = c.getContext('2d');
    g.fillStyle = '#16204a'; g.fillRect(0, 0, 128, 176); g.fillStyle = '#c9a227'; g.fillRect(0, 0, 128, 8); g.fillRect(0, 0, 6, 176); g.fillRect(122, 0, 6, 176);
    g.beginPath(); g.moveTo(0, 176); g.lineTo(64, 192); g.lineTo(128, 176); g.fill();
    const pos = { 1: [[64, 92]], 2: [[64, 60], [64, 124]], 3: [[64, 46], [64, 92], [64, 138]], 4: [[38, 62], [90, 62], [38, 124], [90, 124]] }[n];
    g.fillStyle = '#7ce8ff';
    for (const [cx, cy] of pos) { g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 9 : 22, a = i * Math.PI / 5; g.lineTo(cx + Math.sin(a) * r, cy - Math.cos(a) * r); } g.fill(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  let step = 0, solved = got.has('lamps');
  const runeTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.beginPath(); g.arc(128, 128, 110, 0, 7); g.stroke(); g.lineWidth = 3; g.beginPath(); g.arc(128, 128, 88, 0, 7); g.stroke();
    for (let i = 0; i < 8; i++) { g.save(); g.translate(128, 128); g.rotate(i * Math.PI / 4); g.fillStyle = '#fff'; g.fillRect(-4, -108, 8, 20); g.restore(); }
    const t = new THREE.CanvasTexture(c); return t; })();
  LAMPS.forEach(L => {
    const y = ground(L.x, L.z);
    // 小旗：掛在燈柱半腰，朝向廣場中心
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.35), new THREE.MeshLambertMaterial({ map: flagTex(L.stars), side: THREE.DoubleSide }));
    const ang = Math.atan2(-L.x, -L.z); fl.position.set(L.x + Math.sin(ang) * 0.42, y + 2.6, L.z + Math.cos(ang) * 0.42); fl.rotation.y = ang; scene.add(fl);
    // 地上符文環（點亮時發光）
    const ring = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), new THREE.MeshBasicMaterial({ map: runeTex, color: 0x5a6a8a, transparent: true, opacity: 0.55, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.set(L.x, y + 0.06, L.z); scene.add(ring);
    const glow = glowSprite(3.2, 0x7ce8ff, 0); glow.position.set(L.x, y + 5, L.z); scene.add(glow);
    const light = new THREE.PointLight(0x7ce8ff, 0, 14); light.position.set(L.x, y + 4.6, L.z); scene.add(light);
    Object.assign(L, { ring, glow, light, lit: false });
    L.act = { x: L.x, z: L.z, r: 2.8, btn: '🕯️ 點亮星燈', off: solved, act: () => touch(L) }; ACTS.push(L.act);
  });
  const setLit = (L, on) => { L.lit = on; L.ring.material.color.setHex(on ? 0x9ae8ff : 0x5a6a8a); L.ring.material.opacity = on ? 0.95 : 0.55; L.glow.material.opacity = on ? 0.9 : 0; L.light.intensity = on ? 40 : 0; };
  function touch(L) {
    if (solved || L.lit) return;
    if (L.stars === step + 1) {
      setLit(L, true); SFX.chime(step); step++;
      if (step < 4) toast(['✨ 星燈亮了……', '✨ 又亮了一盞！', '✨ 還差一盞……'][step - 1]);
      else { solved = true; LAMPS.forEach(l => l.act.off = true); setTimeout(fountainShard, 700); }
    } else {
      SFX.wrong(); toast('💨 燈全熄了……看看旗子上的星星數'); step = 0; LAMPS.forEach(l => setLit(l, false));
    }
  }
  // 解開後：泉水中央射出光柱，碎片緩緩降到噴泉南側
  const S = addShard({ id: 'lamps', name: '四盞星燈的指引', x: 0, y: 1.6, z: 11, visible: false });
  let fall = null;
  function fountainShard() {
    SFX.fanfare(); toast('🌟 勇者之泉發出光芒！');
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 1.6, 40, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0x9ae8ff, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    beam.position.set(0, 20, 0); scene.add(beam);
    reveal(S); S.act.off = true; fall = { t: 0, beam };
  }
  if (solved) LAMPS.forEach(L => setLit(L, true));
  TICKS.push((t, dt) => {
    if (!fall) return; fall.t += dt; const k = Math.min(1, fall.t / 2.4), e = 1 - (1 - k) ** 3;
    S.obj.position.set(0, 14 + (1.6 - 14) * e, 11 * e);
    fall.beam.material.opacity = 0.5 * (1 - k * 0.8);
    if (k >= 1) { S.act.off = got.has(S.id); scene.remove(fall.beam); fall = null; }
  });
}

// ════════ #4 古代石碑：觀測台西側，答對 3 題石碑打開 ════════
{
  const x = -18, z = -46, y = ground(x, z);
  const runeFace = (() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 384; const g = c.getContext('2d');
    g.fillStyle = '#6e6a78'; g.fillRect(0, 0, 256, 384);
    for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '255,255,255' : '0,0,0'},.06)`; g.fillRect(Math.random() * 256, Math.random() * 384, 6, 6); }
    g.strokeStyle = '#c9a227'; g.lineWidth = 6; g.strokeRect(18, 18, 220, 348);
    g.fillStyle = '#7ce8ff'; g.font = 'bold 34px "Microsoft JhengHei",sans-serif'; g.textAlign = 'center';
    ['智', '慧', '之', '碑'].forEach((ch, i) => g.fillText(ch, 128, 90 + i * 52));
    g.fillStyle = '#c9a227'; g.font = '22px sans-serif';
    for (let r = 0; r < 3; r++) g.fillText('ᚠ ᛉ ᛟ ᚱ ᛞ'.split(' ').sort(() => Math.random() - .5).join(' '), 128, 312 + r * 0);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const stone = new THREE.MeshLambertMaterial({ color: 0x8a8698 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.5, 2), stone); base.position.set(x, y + 0.25, z); base.castShadow = base.receiveShadow = true; scene.add(base);
  const slabMats = [stone, stone, stone, stone, new THREE.MeshLambertMaterial({ map: runeFace }), stone];
  const slab = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3.3, 0.55), slabMats); slab.position.set(x, y + 2.15, z); slab.castShadow = true; scene.add(slab);
  const capGeo = new THREE.ConeGeometry(1.35, 0.7, 4); capGeo.rotateY(Math.PI / 4);
  const cap = new THREE.Mesh(capGeo, stone); cap.scale.set(1.15, 1, 0.45); cap.position.set(x, y + 4.15, z); scene.add(cap);
  const eye = glowSprite(1.4, 0x7ce8ff, 0.7); eye.position.set(x, y + 3.2, z + 0.32); scene.add(eye);
  G.CIRCS.push({ x, z, r: 1.4 });
  label('🗿 古代石碑', x, y + 5.2, z, '#9ae8ff', 0.8);
  const S = addShard({ id: 'tablet', name: '智慧之碑', x, y: y + 1.4, z: z + 1.6, visible: got.has('tablet') });
  S.obj.visible = false;   // 已拿過就不再出現；還沒解開時藏著

  // 題庫：依年級出題；接上出題引擎（錯題更常出、答對越來越少出，每題都記錄）
  // 年級跟著家長設定（出題設定頁），每一題都重新讀；6 個選項（2026-12-25）
  const gradeNow = () => Math.max(1, window.QE?.settings?.().grade || 2), GNAME = ['', '小一', '小二', '小三', '小四', '小五', '小六', '國一', '國二', '國三', '高一', '高二', '高三'];
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), fix = v => Math.round(v * 100) / 100;
  const GENS = [null, {
    '20以內加法': () => { const a = R(2, 9), b = R(1, 9); return `${a} + ${b} = ?`; },
    '20以內減法': () => { const a = R(2, 9), b = R(1, 9); return `${a + b} − ${b} = ?`; }
  }, {
    '二位數加法': () => `${R(12, 68)} + ${R(11, 29)} = ?`,
    '二位數減法': () => `${R(40, 95)} − ${R(12, 38)} = ?`,
    '乘法（2~5的段）': () => `${R(2, 5)} × ${R(2, 9)} = ?`,
    '錢幣計算': () => `${R(3, 9)} 個 5 元硬幣是幾元？`
  }, {
    '乘法（6~9的段）': () => `${R(6, 9)} × ${R(6, 9)} = ?`,
    '除法': () => { const b = R(3, 9), c = R(4, 12); return `${b * c} ÷ ${b} = ?`; },
    '三位數加法': () => `${R(120, 480)} + ${R(110, 390)} = ?`,
    '三位數減法': () => `${R(500, 900)} − ${R(120, 380)} = ?`
  }, {
    '二位數乘二位數': () => `${R(12, 39)} × ${R(11, 25)} = ?`,
    '三位數除以一位數': () => { const b = R(3, 9), c = R(34, 98); return `${b * c} ÷ ${b} = ?`; },
    '四位數加法': () => `${R(1200, 4800)} + ${R(1100, 3900)} = ?`,
    '四位數減法': () => `${R(5000, 9000)} − ${R(1200, 3800)} = ?`
  }, {
    '小數加法': () => `${R(12, 89) / 10} + ${R(12, 89) / 10} = ?`,
    '小數減法': () => `${R(60, 99) / 10} − ${R(12, 55) / 10} = ?`,
    '小數乘整數': () => `${R(12, 49) / 10} × ${R(3, 9)} = ?`,
    '三位數除以二位數': () => { const b = R(12, 25), c = R(12, 38); return `${b * c} ÷ ${b} = ?`; }
  }, {
    '百分率計算': () => `${R(2, 18) * 20} 的 ${R(1, 19) * 5}% 是多少？`,
    '小數乘小數': () => `${R(12, 49) / 10} × ${R(3, 9) / 10} = ?`,
    '除以小數': () => { const b = R(3, 9), c = R(12, 48); return `${b * c / 10} ÷ ${b / 10} = ?`; }
  }];
  const nums = t => t.match(/\d+(\.\d+)?/g).map(Number);
  const ansOf = t => { const n = nums(t);
    return fix(t.includes('%') ? n[0] * n[1] / 100 : t.includes('+') ? n[0] + n[1] : t.includes('−') ? n[0] - n[1] : t.includes('×') ? n[0] * n[1] : t.includes('÷') ? n[0] / n[1] : n[0] * 5); };
  // 錯誤選項＝小朋友常犯的錯：進位／借位忘記、背到隔壁一句、位數弄錯；不夠再用接近的數補
  function choices(t, ans) {
    const [a, b] = nums(t), dp = v => (String(v).split('.')[1] || '').length, u = t.includes('÷') || t.includes('%') ? 1 : fix(10 ** -Math.max(dp(ans), dp(a), dp(b || 0))), ok = new Set([ans]), W = [];
    if (t.includes('%')) W.push(ans * 2, ans / 2, a * (b + 5) / 100, a * (b - 5) / 100, a - ans);
    else if (t.includes('÷')) W.push(ans + 1, ans - 1, ans + 2, ans - 2, ans + 10, ans - 10);
    else if (t.includes('×')) W.push(ans + a, ans - a, ans + b, ans - b, ans + 10 * u, ans - 10 * u);
    else if (/[+−]/.test(t)) W.push(ans + 10 * u, ans - 10 * u, ans + u, ans - u, ans + 2 * u, ans + (t.includes('+') ? -11 : 11) * u);
    else W.push(ans + 5, ans - 5, ans + 10, a + 5, ans + 1);
    for (const v of W.map(fix).sort(() => Math.random() - .5)) if (!(ans < 20 * u && Math.abs(v - ans) >= 10 * u) && ok.size < 6 && v > 0 && (u < 1 || !Number.isInteger(ans) || Number.isInteger(v))) ok.add(v);
    for (let k = 1; ok.size < 6; k++) for (const v of [fix(ans + k * u), fix(ans - k * u)]) if (ok.size < 6 && v >= 0) ok.add(v);
    return [...ok].sort(() => Math.random() - .5);
  }
  const mk = (unit, text) => ({ id: 'tab:' + text, unit, subj: 'math', text });
  function makeQ() {
    const QE = window.QE, GEN = GENS[Math.min(6, gradeNow())];   // 國中以上用小六的題型
    const cands = [];
    for (const [u, f] of Object.entries(GEN)) for (let i = 0; i < 4; i++) { const t = f(); if (!cands.some(c => c.text === t)) cands.push(mk(u, t)); }
    // 以前做過的石碑題（含錯題）也放進候選，錯過的就有機會再出現
    if (QE) for (const [id, st] of Object.entries(QE.data().q)) if (id.startsWith('tab:') && GEN[st.unit] && !cands.some(c => c.id === id)) cands.push(mk(st.unit, id.slice(4)));
    const Q = QE ? QE.pick(cands, 1, { any: true })[0] : cands[0]; if (!Q) return null; const ans = ansOf(Q.text);   // v441：石碑的算術題都在「不出」的範圍 → 交給題庫
    return { ...Q, q: Q.text, ans, ch: choices(Q.text, ans), t0: performance.now() };
  }
  // v432：照家長的科目比例出題。抽到數學用石碑自己的算術題；英文、國語從題庫抽；數學 0% 又抽不到題 → 提示，不改出數學
  async function nextT() {
    const QE = window.QE; if (!QE) return makeQ();
    const q = (await QE.draw(1, { ok: q => Array.isArray(q.options) && q.options.length === 6 && q.options.includes(q.answer) && !q.words && !q.passage && !q.pic }))[0];
    if (!q && !QE.subjOn('math')) throw QE.noBank(); if (!q || q.subj === 'math') { const m = makeQ(); if (m) return m; if (!q) throw QE.noBank(); }
    return { ...q, word: 1, ans: String(q.answer), ch: [...q.options].map(String).sort(() => Math.random() - .5), t0: performance.now() };
  }
  const escT = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  window.__TABLET = { GENS, ansOf, choices, makeQ, nextT };   // 測試用
  const box = document.createElement('div'); box.className = 'quizM'; document.body.appendChild(box);
  let streak = 0;
  function open() {
    if (got.has('tablet')) { toast('🗿 石碑安靜地發著光。'); return; }
    streak = 0; box.style.display = 'flex'; ask('石碑上的文字亮了起來：「答對三題，智慧之門就會打開。」');
  }
  async function ask(msg = '') {
    const Q0 = await (await import('../資料/缺題提示.js')).bankTry(nextT); if (!Q0) { box.style.display = 'none'; return; }
    const { word, ...Q } = Q0; Q.t0 = performance.now(); box.classList.toggle('wd', !!word);
    box.innerHTML = `<div class="box"><button class="close">✕ 先離開</button><div class="hd">🗿 智慧之碑・${GNAME[gradeNow()]}</div>
      <div class="pr">${[0, 1, 2].map(i => `<i class="${i < streak ? 'ok' : ''}"></i>`).join('')}</div>
      <div class="q">${escT(Q.q)}</div><div class="ch">${Q.ch.map(c => `<button>${escT(c)}</button>`).join('')}</div><div class="msg">${escT(msg)}</div></div>`;
    box.querySelector('.close').onclick = () => { box.style.display = 'none'; };
    box.querySelectorAll('.ch button').forEach(b => b.onclick = () => {
      const v = b.textContent, A = String(Q.ans); box.querySelectorAll('.ch button').forEach(x => x.disabled = true);
      window.QE?.record(Q, v === A, performance.now() - Q.t0, '古代石碑', b.textContent);
      if (v === A) {
        b.classList.add('right'); streak++; SFX.ok();
        if (streak >= 3) { setTimeout(() => { box.style.display = 'none'; solveTablet(); }, 700); }
        else setTimeout(() => ask(['答對了！石碑的光更亮了。', '再一題就好！'][streak - 1]), 700);
      } else {
        b.classList.add('wrong'); SFX.wrong();
        box.querySelectorAll('.ch button').forEach(x => { if (x.textContent === A) x.classList.add('right'); });
        streak = 0; setTimeout(() => ask(`沒關係！答案是 ${Q.ans}。換一題，從頭再來～`), 1400);
      }
    });
  }
  let rise = null;
  function solveTablet() {
    SFX.fanfare(); toast('🗿 智慧之門打開了！');
    burst(new THREE.Vector3(x, y + 3, z + 0.4), 0x7ce8ff, 50);
    reveal(S); S.act.off = true; rise = { t: 0 };
    tabletAct.off = true;
  }
  TICKS.push((t, dt) => {
    eye.material.opacity = got.has('tablet') ? 0.25 : 0.55 + Math.sin(t * 2.2) * 0.25;
    if (!rise) return; rise.t += dt; const k = Math.min(1, rise.t / 1.6);
    S.obj.position.set(x, y + 0.3 + 1.1 * (1 - (1 - k) ** 3), z + 1.6);
    if (k >= 1) { S.act.off = got.has(S.id); rise = null; }
  });
  const tabletAct = { x, z: z + 1.4, r: 3, btn: '🗿 觸摸石碑', off: got.has('tablet'), act: open };
  ACTS.push(tabletAct);
}

// ── NPC 提示：小朋友卡住時可以問人 ──
const hint = (name, extra) => { const n = G.NPCS.find(n => n.name.includes(name)); if (n) n.line += `<br><span style="color:#9ae8ff">${extra}</span>`; };
hint('小麥', '廣場四周的星燈，旗子上的星星好像在數數……一、二、三、四？');
hint('夜鴉', '嘿嘿，石橋邊的溪岸，晚上會有螢火蟲聚在一個地方喔。');
hint('墨老', '觀測台西邊有一塊古老的石碑，只對聰明的孩子打開。');

// ── 每幀：碎片旋轉漂浮、爆光點 ──
TICKS.push((t, dt) => {
  for (const S of SHARDS) {
    if (!S.obj.visible) continue; const u = S.obj.userData;
    u.core.rotation.y += dt * 1.6; u.shell.rotation.y -= dt * 0.9; u.orb.rotation.y += dt * 2.2;
    u.core.position.y = Math.sin(t * 2 + S.x) * 0.12; u.light.intensity = 8 + Math.sin(t * 3) * 3;
  }
  for (let i = BURSTS.length - 1; i >= 0; i--) {
    const b = BURSTS[i], p = b.pts.geometry.attributes.position; b.life -= dt;
    b.v.forEach((v, k) => { v.y -= dt * 4; p.setXYZ(k, p.getX(k) + v.x * dt, p.getY(k) + v.y * dt, p.getZ(k) + v.z * dt); });
    p.needsUpdate = true; b.pts.material.opacity = Math.max(0, b.life / 1.4);
    if (b.life <= 0) { scene.remove(b.pts); BURSTS.splice(i, 1); }
  }
});

window.__SHARDS = { SHARDS, got, reset: () => { localStorage.removeItem(SAVE_KEY); location.reload(); } };   // 測試用

// ════════════════════════════════════════════════════════════════════
// 第二批：#2 屋頂鷹架、#5 城牆巡邏道、#6 夜晚星紋、#7 夜鴉暗號
// ════════════════════════════════════════════════════════════════════
const { PADS } = G;
const WOOD = new THREE.MeshLambertMaterial({ color: 0x8a5a32 }), WOOD2 = new THREE.MeshLambertMaterial({ color: 0x6a4426 });
const GOLD = new THREE.MeshLambertMaterial({ color: 0xc9a227 });
const mk = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; scene.add(m); return m; };
const plank = (x0, x1, z0, z1, h, mat = WOOD) => mk(new THREE.BoxGeometry(x1 - x0, 0.25, z1 - z0), mat, (x0 + x1) / 2, h - 0.125, (z0 + z1) / 2);
function lantern(x, y, z) { mk(new THREE.BoxGeometry(0.35, 0.5, 0.35), GOLD, x, y, z); const s = glowSprite(1.6, 0xffd27a, 0.85); s.position.set(x, y, z); scene.add(s); }

// ════════ #2 屋頂觀星台：住宅高台的修屋鷹架，跳 14 層到屋頂上 ════════
{ const g0 = scene.children.length;   // 2026-12-23：整座鷹架最後合併
  const cx = -60, cz = -51, base = 2.5, top = 16.1, N = 14;
  const C = [[1.9, 1.9], [1.9, -1.9], [-1.9, -1.9], [-1.9, 1.9]], PW = 1.2;   // 平台半寬 1.2 → 相鄰平台間隔 1.4 公尺   // 依序繞圈往上
  // 鷹架四根主柱＋每 4 公尺一圈橫梁
  for (const [dx, dz] of [[0.45, 0.45], [0.45, -0.45], [-0.45, -0.45], [-0.45, 0.45]]) mk(new THREE.BoxGeometry(0.28, top - base + 1.2, 0.28), WOOD2, cx + dx, (base + top + 1.2) / 2, cz + dz);
  G.CIRCS.push({ x: cx, z: cz, r: 0.7 });
  for (let h = base + 3; h < top; h += 4) { mk(new THREE.BoxGeometry(1.1, 0.18, 0.18), WOOD2, cx, h, cz + 0.45); mk(new THREE.BoxGeometry(1.1, 0.18, 0.18), WOOD2, cx, h, cz - 0.45);
    mk(new THREE.BoxGeometry(0.18, 0.18, 1.1), WOOD2, cx + 0.45, h, cz); mk(new THREE.BoxGeometry(0.18, 0.18, 1.1), WOOD2, cx - 0.45, h, cz); }
  for (let i = 0; i < N; i++) {
    const h = base + (top - base) * (i + 1) / N, [dx, dz] = C[i % 4], x = cx + dx, z = cz + dz;
    PADS.push({ x0: x - PW, x1: x + PW, z0: z - PW, z1: z + PW, h, tol: 0.9 });
    plank(x - PW, x + PW, z - PW, z + PW, h, i % 2 ? WOOD : WOOD2);
    const br = mk(new THREE.BoxGeometry(0.12, 0.12, 2.2), WOOD2, cx + dx * 0.45, h - 0.3, cz + dz * 0.45); br.rotation.y = Math.atan2(dx, dz);   // 托架接回主柱
    if (i % 4 === 3) lantern(x + Math.sign(dx) * 1.0, h + 0.6, z + Math.sign(dz) * 1.0);
  }
  // 起點木箱（看起來是「從這裡爬上去」）
  label('🪜 修屋鷹架', cx + 2.4, base + 3.2, cz + 3.6, '#ffffff', 0.6);
  // 最上層 → 木橋 → 屋頂觀星台
  const last = C[(N - 1) % 4], lx = cx + last[0];
  PADS.push({ x0: lx - 0.6, x1: lx + 0.6, z0: -57.4, z1: cz + last[1] - PW + 0.05, h: top }); plank(lx - 0.6, lx + 0.6, -57.4, cz + last[1] - PW + 0.05, top);
  const dk = { x0: -62.5, x1: -57.5, z0: -62.5, z1: -57.4 };
  PADS.push({ ...dk, h: top }); plank(dk.x0, dk.x1, dk.z0, dk.z1, top, WOOD2);
  for (const [x, z] of [[-62.3, -62.3], [-57.7, -62.3], [-62.3, -57.6]]) mk(new THREE.BoxGeometry(0.15, 1.1, 0.15), GOLD, x, top + 0.55, z);
  mk(new THREE.BoxGeometry(4.8, 0.1, 0.1), GOLD, -60, top + 1.05, -62.3); mk(new THREE.BoxGeometry(0.1, 0.1, 4.8), GOLD, -62.3, top + 1.05, -60);
  // 小望遠鏡＋旗子
  const tel = mk(new THREE.CylinderGeometry(0.12, 0.2, 1.3, 10), GOLD, -61.5, top + 1.1, -61.3); tel.rotation.z = 0.9; tel.rotation.y = 0.6;
  mk(new THREE.CylinderGeometry(0.05, 0.05, 1, 6), WOOD2, -61.5, top + 0.5, -61.3);
  lantern(-57.8, top + 1.2, -62.2);
  label('🔭 屋頂觀星台', -60, top + 3.2, -60, '#ffe27a', 0.75);
  G.bakeStatic?.(scene.children.slice(g0).filter(o => o.isMesh));   // 約 120 根柱子／橫梁／平台 → 依材質合併
  addShard({ id: 'roof', name: '屋頂觀星台', x: -59.6, y: top + 1.1, z: -59.8, py: top, r: 2.2 });
}

// ════════ #5 城牆巡邏道：鍛造坊後的長梯 → 西牆木棧道 → 西北角瞭望台 ════════
{ const g0 = scene.children.length;
  const lz0 = -17.6, lz1 = -16.4, xb = -61, xt = -67, H = 7;
  // 長梯（功能上是陡坡，走得上去）
  PADS.push({ x0: xt, x1: xb, z0: lz0, z1: lz1, tol: 1.6, h: x => Math.max(0, Math.min(H, H * (xb - x) / (xb - xt))) });
  const len = Math.hypot(xb - xt, H), ang = Math.atan2(H, xb - xt);
  for (const zz of [lz0 + 0.1, lz1 - 0.1]) { const rail = mk(new THREE.BoxGeometry(len, 0.14, 0.14), WOOD2, (xb + xt) / 2, H / 2, zz); rail.rotation.z = -ang; }
  for (let i = 1; i < 20; i++) { const t = i / 20; mk(new THREE.BoxGeometry(0.1, 0.1, 1.2), WOOD, xb + (xt - xb) * t, H * t, (lz0 + lz1) / 2); }
  // 木棧道：貼著西牆內側，從梯子頂一路到西北角
  const wz0 = -68.4, wz1 = -15.8, wx0 = -69.0, wx1 = -67.0;
  PADS.push({ x0: wx0, x1: wx1, z0: wz0, z1: wz1, h: H, tol: 1.2 });
  plank(wx0, wx1, wz0, wz1, H, WOOD2);
  for (let z = wz1 - 1; z > wz0; z -= 4) { mk(new THREE.BoxGeometry(0.22, H, 0.22), WOOD2, wx1 - 0.2, H / 2, z); }   // 撐柱（底下照樣能走）
  mk(new THREE.BoxGeometry(0.1, 0.1, wz1 - wz0), GOLD, wx1 - 0.05, H + 0.9, (wz0 + wz1) / 2);                       // 欄杆
  for (let z = wz1 - 2; z > wz0; z -= 3) mk(new THREE.BoxGeometry(0.1, 0.9, 0.1), WOOD, wx1 - 0.05, H + 0.45, z);
  // 西北角瞭望台
  const lk = { x0: -68.6, x1: -63.5, z0: -68.6, z1: -65.2 };
  PADS.push({ ...lk, h: H, tol: 1.2 }); plank(lk.x0, lk.x1, lk.z0, lk.z1, H, WOOD);
  lantern(-63.8, H + 1.1, -65.4);
  label('🛡️ 西北瞭望台', -66, H + 3.2, -67, '#ffe27a', 0.75);
  G.bakeStatic?.(scene.children.slice(g0).filter(o => o.isMesh));   // 長梯＋棧道＋撐柱＋欄杆 → 依材質合併
  addShard({ id: 'wall', name: '城牆巡邏道的盡頭', x: -66.2, y: H + 1.1, z: -67.0, py: H, r: 2.2 });
}

// ════════ #6 夜晚星紋：住旅店到晚上 → 勇者之泉的劍光指路 → 東北角夜光花 ════════
const NIGHT = { v: 0, target: 0 };
{
  // 找到主程式的燈光，晚上調暗
  const lights = []; scene.traverse(o => { if (o.isHemisphereLight || o.isDirectionalLight) lights.push({ o, base: o.intensity }); });
  const fogDay = scene.fog.color.clone(), fogNight = new THREE.Color(0x1a2448), envBase = scene.environmentIntensity;
  const veil = new THREE.Mesh(new THREE.SphereGeometry(290, 24, 12), new THREE.MeshBasicMaterial({ color: 0x070c26, transparent: true, opacity: 0, side: THREE.BackSide, depthWrite: false, fog: false }));
  veil.renderOrder = -1; scene.add(veil);
  const sp = []; for (let i = 0; i < 500; i++) { const u = Math.random() * 0.85 + 0.12, a = Math.random() * 6.283, r = Math.sqrt(1 - u * u); sp.push(Math.cos(a) * r * 280, u * 280, Math.sin(a) * r * 280); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false }));
  scene.add(stars);
  // 路燈夜光
  const LAMPS = [[6, 26], [-6, 40], [6, 54], [-6, 64], [-22, 5], [-40, -5], [22, 5], [48, 5], [6, -20], [6, -44], [-6, -60], [57, 24], [57, -24]];
  const lampGlows = LAMPS.map(([x, z]) => { const s = glowSprite(4, 0xffd27a, 0); s.position.set(x, ground(x, z) + 4.9, z); scene.add(s); return s; });
  // 星紋路線：噴泉 → 東路 → 石橋 → 東岸北路 → 繞過藥水店 → 東北角
  const PATH = [[9, 0], [13, 0], [17, 0], [21, 0], [25, 0], [29, 0], [33, 0], [37, 0], [41, 0], [45, 0], [49, -1], [52, -5], [52, -9], [52, -13], [52, -17], [52, -21], [52, -25], [52, -29], [52, -33], [52, -37], [55, -41], [59, -44], [63, -46], [66.5, -49], [66.5, -53], [66.5, -57], [65.5, -61]];
  const starTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.translate(64, 64); g.beginPath();
    for (let i = 0; i < 10; i++) { const r = i % 2 ? 22 : 56, a = i * Math.PI / 5; g.lineTo(Math.sin(a) * r, -Math.cos(a) * r); } g.fill(); const t = new THREE.CanvasTexture(c); return t; })();
  const marks = PATH.map(([x, z], i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), new THREE.MeshBasicMaterial({ map: starTex, color: 0x9ae8ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.rotation.z = i * 0.7; m.position.set(x, ground(x, z) + 0.08, z); scene.add(m); return m; });
  // 雕像的劍光：從泉頂斜斜指向東方
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.5, 14, 10, 1, true), new THREE.MeshBasicMaterial({ color: 0x9ae8ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  beam.position.set(5.5, 8, 0); beam.rotation.z = Math.atan2(-0.81, -0.59); scene.add(beam);   // 從泉頂 (0,12) 斜向下指到星紋起點 (11,4)
  // 夜光花圈（白天是普通花，晚上發光）
  const fx = 62.5, fz = -63.5, flowers = [];
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, f = glowSprite(0.7, i % 2 ? 0xb8a8ff : 0x9ae8ff, 0); f.position.set(fx + Math.cos(a) * 1.6, 0.35, fz + Math.sin(a) * 1.6); scene.add(f); flowers.push(f);
    mk(new THREE.ConeGeometry(0.18, 0.5, 5), new THREE.MeshLambertMaterial({ color: i % 2 ? 0x8a7aff : 0x6ad8ff }), fx + Math.cos(a) * 1.6, 0.25, fz + Math.sin(a) * 1.6); }
  const S6 = addShard({ id: 'night', name: '夜光花的守護', x: fx, y: 1.3, z: fz, visible: false });

  const fade = document.createElement('div'); fade.id = 'fadeK'; document.body.appendChild(fade);
  window.__fire = window.__fire || {};
  window.__fire.rest = () => {
    document.getElementById('dlg').style.display = 'none';
    fade.style.opacity = 1;
    setTimeout(() => { NIGHT.target = NIGHT.target ? 0 : 1; NIGHT.v = NIGHT.target; fade.style.opacity = 0; toast(NIGHT.target ? '🌙 夜晚降臨了……勇者之泉在發光？' : '☀️ 天亮了！'); }, 900);
  };
  TICKS.push((t, dt) => {
    NIGHT.v += (NIGHT.target - NIGHT.v) * Math.min(1, dt * 2); const n = NIGHT.v;
    lights.forEach(L => L.o.intensity = L.base * (1 - (L.o.isHemisphereLight ? (window.__FX?.on ? 0.3 : 0.55) : 0.8) * n));
    scene.fog.color.copy(fogDay).lerp(fogNight, n); scene.environmentIntensity = envBase * (1 - 0.55 * n);
    veil.position.copy(G.camera.position); stars.position.copy(G.camera.position);
    veil.material.opacity = 0.82 * n; stars.material.opacity = n;
    lampGlows.forEach(s => s.material.opacity = 0.85 * n);
    beam.material.opacity = (0.35 + Math.sin(t * 2.5) * 0.12) * n;
    marks.forEach((m, i) => m.material.opacity = n * (0.35 + 0.65 * Math.max(0, Math.sin(t * 3 - i * 0.45))));
    flowers.forEach((f, i) => f.material.opacity = n * (0.6 + Math.sin(t * 2 + i) * 0.3));
    const show = n > 0.6 && !got.has('night'); S6.visible = show; S6.obj.visible = show; S6.act.off = !show;
  });
}

// ════════ #7 夜鴉的暗號：三個關於他的問題，線索在其他 NPC 的對話裡 ════════
{
  const QS = [
    { q: '我的斗篷是什麼顏色？', ch: ['紫色', '紅色', '藍色', '綠色', '黃色', '橘色'], a: '紫色' },
    { q: '我的貓頭鷹叫什麼名字？', ch: ['咕咕', '喵喵', '小白', '阿福', '嘟嘟', '小黑'], a: '咕咕' },
    { q: '我的幸運數字是多少？', ch: ['7', '3', '5', '9', '6', '8'], a: '7' }
  ];
  const S7 = addShard({ id: 'crow', name: '夜鴉的秘密寶物', x: 52.6, y: 1.3, z: 1.8, visible: false });
  const box = document.createElement('div'); box.className = 'quizM'; document.body.appendChild(box);
  let k = 0;
  function ask(msg = '') {
    const Q = QS[k], ch = [...Q.ch].sort(() => Math.random() - .5), t0 = performance.now();
    box.innerHTML = `<div class="box"><button class="close">✕ 先離開</button><div class="hd">🦉 稀有商人・夜鴉的暗號</div>
      <div class="pr">${QS.map((_, i) => `<i class="${i < k ? 'ok' : ''}"></i>`).join('')}</div>
      <div class="q" style="font-size:26px">「${Q.q}」</div><div class="ch">${ch.map(c => `<button>${c}</button>`).join('')}</div><div class="msg">${msg}</div></div>`;
    box.querySelector('.close').onclick = () => { box.style.display = 'none'; };
    box.querySelectorAll('.ch button').forEach(b => b.onclick = () => {
      box.querySelectorAll('.ch button').forEach(x => x.disabled = true); globalThis.LREC?.({ src: '夜鴉的暗號', u: '記得線索', q: Q.q, a: Q.a, p: b.textContent, ok: b.textContent === Q.a, ms: performance.now() - t0 });
      if (b.textContent === Q.a) { b.classList.add('right'); SFX.ok(); k++;
        if (k >= QS.length) setTimeout(() => { box.style.display = 'none'; reveal(S7); burst(S7.obj.position, 0xb8a8ff, 40); SFX.fanfare(); toast('🦉 嘿嘿……你真的認識我呢。寶物送你！'); }, 700);
        else setTimeout(() => ask('嘿嘿，答對了……下一題。'), 700);
      } else { b.classList.add('wrong'); SFX.wrong(); setTimeout(() => { box.style.display = 'none'; toast('🦉 嘿嘿，不對喔～去鎮上多問問吧。'); }, 900); }
    });
  }
  window.__fire = window.__fire || {};
  window.__fire.crow = () => {
    document.getElementById('dlg').style.display = 'none';
    if (got.has('crow') || S7.visible) { toast('🦉 寶物已經給你囉，嘿嘿。'); return; }
    k = 0; box.style.display = 'flex'; ask('「想要我的秘密寶物？答對三個關於我的問題……鎮上的人都知道一點點。」');
  };
}

// ── 第二批的 NPC 線索與按鈕 ──
hint('鐵叔', '住宅高台在修屋頂，搭了好高的鷹架……爬上去能看見整座鎮！');
hint('岩爺', '我鋪子後面靠城牆有把長梯，以前衛兵都從那裡上巡邏道。');
hint('岩爺', '夜鴉每次都要我在刀柄刻 <b>7</b> 顆星，說那是他的幸運數字。');
hint('薄荷', '夜鴉養了一隻叫「<b>咕咕</b>」的貓頭鷹，常常來偷吃藥草！');
hint('星眠', '夜鴉總是穿著一身<b>紫色</b>的斗篷，好神秘喔。');
hint('星眠', '聽說晚上勇者之泉的劍會發光，好像在指路呢。<br><button class="fbtn" onclick="__fire.rest()">🛏️ 住一晚（切換白天／晚上）</button>');
hint('夜鴉', '對了……我藏著一樣<b>秘密寶物</b>。想要？就說出關於我的暗號吧——鎮上的人都知道我一點點事，嘿嘿。<br><button class="fbtn" onclick="__fire.crow()">🗝️ 說出暗號</button>');
window.__NIGHT = NIGHT;   // 測試用

// ════════════════════════════════════════════════════════════════════
// 星門：觀測塔南面大門。七顆火種嵌進門框 → 門前星盤連續答對 10 題 → 永久開啟（遊戲機制 §9、§13）
// ════════════════════════════════════════════════════════════════════
{
  const GX = 0, GZ = -45.2, GY = ground(0, -42);
  const GATE_KEY = 'stardust3d-stargate-v1';
  let opened = localStorage.getItem(GATE_KEY) === '1';
  const ORDER = ['bridge', 'roof', 'lamps', 'tablet', 'wall', 'night', 'crow'];

  // 門框上 7 個火種凹槽（半圓拱排列）
  const ringMat = new THREE.MeshStandardMaterial({ color: 0x3a3550, metalness: 0.6, roughness: 0.4 });
  const sockets = ORDER.map((id, i) => {
    const a = Math.PI * (1 - i / 6), sx = GX + Math.cos(a) * 3.4, sy = GY + 2.2 + Math.sin(a) * 3.6;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.09, 8, 20), ringMat); ring.position.set(sx, sy, GZ + 0.25); scene.add(ring);
    const geo = new THREE.OctahedronGeometry(0.2, 0); geo.scale(0.75, 1.35, 0.75);
    const gem = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x3a3f55, emissive: 0x000000, flatShading: true }));
    gem.position.set(sx, sy, GZ + 0.3); scene.add(gem);
    const glow = glowSprite(1.5, 0xffc46a, 0); glow.position.set(sx, sy, GZ + 0.45); scene.add(glow);
    return { id, gem, glow, lit: false };
  });

  // 門洞裡的星光漩渦（開門後才亮）
  const swirl = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    const gr = g.createRadialGradient(128, 128, 4, 128, 128, 128); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.3, '#9ae8ff'); gr.addColorStop(0.75, '#3a4aaa'); gr.addColorStop(1, '#10183a00');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#ffffffaa'; g.lineWidth = 3;
    for (let k = 0; k < 5; k++) { g.beginPath(); for (let i = 0; i < 80; i++) { const a = k * 1.256 + i * 0.07, r = i * 1.5; g.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); } g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const portal = new THREE.Mesh(new THREE.CircleGeometry(1.5, 40), new THREE.MeshBasicMaterial({ map: swirl, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  portal.scale.set(1, 1.55, 1); portal.position.set(GX, GY + 2.3, GZ + 0.35); scene.add(portal);
  const pLight = new THREE.PointLight(0x7ce8ff, 0, 14); pLight.position.set(GX, GY + 2.5, GZ + 2); scene.add(pLight);

  // 門前星盤：石台＋一圈 10 顆星（答對一題亮一顆）
  const PX = GX, PZ = GZ + 4.2;
  const stone = new THREE.MeshLambertMaterial({ color: 0x8a8698 });
  // 2026-12-23：石台加一圈發光符文、星盤面畫上金色刻度環＋10 個星座插槽＋中央星座（原本是素面石柱＋深藍圓片）
  const runeTex = (() => { const W = 512, H = 64, c = document.createElement('canvas'), e = document.createElement('canvas'); c.width = e.width = W; c.height = e.height = H;
    const g = c.getContext('2d'), ge = e.getContext('2d'); g.fillStyle = '#8a8698'; g.fillRect(0, 0, W, H); ge.fillStyle = '#000'; ge.fillRect(0, 0, W, H);
    for (let i = 0; i < 400; i++) { const v = 120 + Math.random() * 40 | 0; g.fillStyle = `rgba(${v},${v - 4},${v + 14},0.4)`; g.fillRect(Math.random() * W, Math.random() * H, 2 + Math.random() * 5, 2 + Math.random() * 5); }
    for (const ctx of [g, ge]) { ctx.strokeStyle = ctx === g ? '#3a3a5a' : '#000'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(W, 18); ctx.moveTo(0, 46); ctx.lineTo(W, 46); ctx.stroke(); }
    let sd = 31; const rr = () => ((sd = (sd * 16807) % 2147483647) - 1) / 2147483646;
    for (let k = 0; k < 16; k++) { const x0 = k * 32 + 8, s0 = sd; for (const [ctx, col, w] of [[g, '#5ad8ff', 2.6], [ge, '#7ae8ff', 2.6]]) { sd = s0; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath();
        let x = x0 + rr() * 6, y = 24 + rr() * 6; ctx.moveTo(x, y); for (let j = 0; j < 3; j++) { x = x0 + rr() * 16; y = 24 + rr() * 16; ctx.lineTo(x, y); } ctx.stroke(); } }   // 兩張圖畫同一個符文（同一段亂數）
    const t1 = new THREE.CanvasTexture(c), t2 = new THREE.CanvasTexture(e); t1.colorSpace = t2.colorSpace = THREE.SRGBColorSpace; return [t1, t2]; })();
  const pedM = new THREE.MeshLambertMaterial({ color: 0xffffff, map: runeTex[0], emissive: 0xffffff, emissiveMap: runeTex[1], emissiveIntensity: 0.9 });
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.9, 1.1, 20, 1, true), pedM); ped.position.set(PX, GY + 0.55, PZ); ped.castShadow = true; scene.add(ped);
  const goldM = new THREE.MeshStandardMaterial({ color: 0xd8a830, metalness: 0.7, roughness: 0.35 });
  for (const [y, r] of [[0.06, 0.92], [1.06, 0.74]]) { const band = new THREE.Mesh(new THREE.TorusGeometry(r, 0.05, 6, 28), goldM); band.rotation.x = Math.PI / 2; band.position.set(PX, GY + y, PZ); scene.add(band); }
  const dialTex = (() => { const S = 512, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), C = S / 2;
    const bg = g.createRadialGradient(C, C, 10, C, C, C); bg.addColorStop(0, '#2a3878'); bg.addColorStop(1, '#10163a'); g.fillStyle = bg; g.fillRect(0, 0, S, S);
    g.strokeStyle = '#e8c050'; g.lineWidth = 6; g.beginPath(); g.arc(C, C, C - 8, 0, Math.PI * 2); g.stroke();
    g.lineWidth = 2.5; for (const r of [C * 0.92, C * 0.62]) { g.beginPath(); g.arc(C, C, r, 0, Math.PI * 2); g.stroke(); }
    for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, r1 = C * (i % 6 ? 0.88 : 0.84); g.lineWidth = i % 6 ? 1.5 : 3; g.beginPath(); g.moveTo(C + Math.cos(a) * r1, C + Math.sin(a) * r1); g.lineTo(C + Math.cos(a) * C * 0.92, C + Math.sin(a) * C * 0.92); g.stroke(); }
    g.strokeStyle = 'rgba(232,192,80,0.45)'; g.lineWidth = 1.5; g.beginPath(); g.arc(C, C, C * 0.773, 0, Math.PI * 2); g.stroke();   // 星星插槽的軌道（星盤會慢慢轉，插槽另外做成不會轉的金環）
    const P = [[0, -0.32], [0.18, -0.12], [0.36, -0.2], [0.12, 0.1], [-0.16, 0.06], [-0.34, 0.24], [0.28, 0.3]];   // 中央的小星座
    g.strokeStyle = 'rgba(160,220,255,0.7)'; g.lineWidth = 2; g.beginPath(); [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [3, 6]].forEach(([a, b]) => { g.moveTo(C + P[a][0] * C, C + P[a][1] * C); g.lineTo(C + P[b][0] * C, C + P[b][1] * C); }); g.stroke();
    for (const [x, y] of P) { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(C + x * C, C + y * C, 5, 0, Math.PI * 2); g.fill(); }
    for (let i = 0; i < 70; i++) { const a = Math.random() * 6.28, r = Math.random() * C * 0.58; g.fillStyle = `rgba(255,255,255,${0.2 + Math.random() * 0.5})`; g.fillRect(C + Math.cos(a) * r, C + Math.sin(a) * r, 1.6, 1.6); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; })();
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.16, 40), [goldM, new THREE.MeshStandardMaterial({ map: dialTex, metalness: 0.3, roughness: 0.45, emissive: 0xffffff, emissiveMap: dialTex, emissiveIntensity: 0.35 }), goldM]);
  disc.position.set(PX, GY + 1.18, PZ); scene.add(disc);
  { const ringI = new THREE.InstancedMesh(new THREE.TorusGeometry(0.075, 0.016, 5, 16), goldM, 10), holeI = new THREE.InstancedMesh(new THREE.CircleGeometry(0.075, 14), new THREE.MeshBasicMaterial({ color: 0x080c20 }), 10);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, v = new THREE.Vector3(PX + Math.sin(a) * 0.85, GY + 1.268, PZ - Math.cos(a) * 0.85);
      ringI.setMatrixAt(i, m4.compose(v, q, new THREE.Vector3(1, 1, 1))); holeI.setMatrixAt(i, m4.compose(v.setY(GY + 1.264), q, new THREE.Vector3(1, 1, 1))); }
    scene.add(ringI, holeI); }   // 10 個插槽：跟 10 顆星同一個位置，不跟著星盤轉
  const dial = [...Array(10)].map((_, i) => { const a = i / 10 * Math.PI * 2, s = glowSprite(0.45, 0x9ae8ff, 0.15); s.position.set(PX + Math.sin(a) * 0.85, GY + 1.32, PZ - Math.cos(a) * 0.85); scene.add(s); return s; });
  G.CIRCS.push({ x: PX, z: PZ, r: 1.0 });
  label('✨ 星門', GX, GY + 7.4, GZ + 0.6, '#ffe27a', 0.9);

  // ── 星盤題目：從出題引擎的年級題庫抽（錯題加權）；沒題庫時用算術題 ──
  const gradeNow = () => window.QE?.settings?.().grade ?? +(localStorage.getItem('stardust3d-grade') || 2);
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  async function nextQ() {
    const gr = gradeNow();
    if (window.QE) {
      try {
        const pool = await window.QE.draw(1, { grade: gr, ok: q => Array.isArray(q.options) && q.options.includes(q.answer) && !q.words && !q.passage && !q.pic });   // 這裡沒有放圖和短文的地方
        if (pool.length) { const q = pool[0]; return { src: q, q: q.q, a: String(q.answer), ch: [...q.options].map(String).sort(() => Math.random() - .5) }; }
      } catch (e) { }
    }
    if (window.QE && !window.QE.subjOn('math')) throw window.QE.noBank();   // v431：數學 0% 就不用算術題頂替
    const a = R(2, 9), b = R(2, 9), ans = gr <= 1 ? a + b : a * b, ch = new Set([ans]);
    while (ch.size < 6) { const d = ans + [-3, -2, -1, 1, 2, 3][R(0, 5)]; if (d >= 0) ch.add(d); }
    return { src: null, q: gr <= 1 ? `${a} + ${b} = ?` : `${a} × ${b} = ?`, a: String(ans), ch: [...ch].map(String).sort(() => Math.random() - .5) };
  }
  const css2 = document.createElement('style');
  css2.textContent = `.quizM.gate .ch{grid-template-columns:1fr 1fr}.quizM.gate .q{font-size:24px;line-height:1.45}.quizM.gate .ch button{font-size:19px;padding:12px}.quizM.gate .pr i{height:12px}
  .quizM.gate .ok2{font-size:17px;line-height:1.8;color:#cfe8ff;text-align:center;margin:14px 0}`;
  document.head.appendChild(css2);
  const box = document.createElement('div'); box.className = 'quizM gate'; document.body.appendChild(box);
  let streak = 0, busy = false;
  const close = () => { box.style.display = 'none'; };
  async function ask(msg = '') {
    const Q = await (await import('../資料/缺題提示.js')).bankTry(nextQ); if (!Q) return close(); Q.t0 = performance.now();
    box.innerHTML = `<div class="box"><button class="close">✕ 先離開</button><div class="hd">✨ 星盤・${gradeNow()} 年級・連續答對 10 題</div>
      <div class="pr">${[...Array(10)].map((_, i) => `<i class="${i < streak ? 'ok' : ''}"></i>`).join('')}</div>
      <div class="q">${Q.q}</div><div class="ch">${Q.ch.map(c => `<button>${c}</button>`).join('')}</div><div class="msg">${msg}</div></div>`;
    box.querySelector('.close').onclick = close;
    box.querySelectorAll('.ch button').forEach(b => b.onclick = () => {
      box.querySelectorAll('.ch button').forEach(x => x.disabled = true);
      const ok = b.textContent === Q.a;
      if (Q.src) window.QE?.record(Q.src, ok, performance.now() - Q.t0, '星門', b.textContent); else globalThis.LREC?.({ src: '星門', s: 'math', u: '算術', q: Q.q, a: Q.a, p: b.textContent, ok, ms: performance.now() - Q.t0, n: 1 });
      if (ok) {
        b.classList.add('right'); streak++; SFX.chime(streak); 
        if (streak >= 10) setTimeout(() => { close(); openGate(); }, 700);
        else setTimeout(() => ask(streak >= 7 ? `還差 ${10 - streak} 顆星！` : '答對了！星盤又亮了一顆星。'), 650);
      } else {
        b.classList.add('wrong'); SFX.wrong();
        box.querySelectorAll('.ch button').forEach(x => { if (x.textContent === Q.a) x.classList.add('right'); });
        streak = 0; setTimeout(() => ask(`星星全熄了……答案是「${Q.a}」。沒關係，從頭再來！`), 1600);
      }
    });
  }
  function openGate() {
    opened = true; localStorage.setItem(GATE_KEY, '1');
    SFX.fanfare(); burst(new THREE.Vector3(GX, GY + 2.5, GZ + 1), 0x9ae8ff, 70); burst(new THREE.Vector3(GX, GY + 4, GZ + 1), 0xffe9a0, 40);
    toast('🌌 星門打開了！星階試煉塔在等著你。');
  }
  function enter() {   // 走進星門 → 載入星階試煉塔（試煉塔.js）
    import('./試煉塔.js').then(m => m.default.open()).catch(e => { console.error(e); toast('星門的光閃了一下……試煉塔暫時進不去'); });
  }
  const lit = () => ORDER.filter(id => got.has(id)).length;
  const gateAct = {
    x: PX, z: PZ, y: GY, r: 2.6,
    get btn() { return opened ? '🌌 走進星門' : lit() >= 7 ? '✨ 轉動星盤' : '✨ 查看星門'; },
    act() {
      if (opened) return enter();
      const n = lit();
      if (n < 7) { toast(`門框上有 7 個火種凹槽，已經亮了 ${n} 個。找齊星燈火種再來吧！`); return; }
      streak = 0; box.style.display = 'flex'; ask('七顆火種在門框上燃燒……星盤轉動了：「連續答對十題，星門就為你打開。」');
    }
  };
  ACTS.push(gateAct);

  TICKS.push((t, dt) => {
    const nv = window.__NIGHT ? window.__NIGHT.v : 0;
    for (const s of sockets) {
      const on = got.has(s.id);
      if (on !== s.lit) { s.lit = on; s.gem.material.color.set(on ? 0xffe0a0 : 0x3a3f55); s.gem.material.emissive.set(on ? 0xff9a2a : 0x000000); s.gem.material.emissiveIntensity = on ? 1.4 : 0; }
      s.glow.material.opacity = on ? 0.65 + Math.sin(t * 3 + s.gem.position.x) * 0.2 : 0.08 * nv;
      if (on) s.gem.rotation.y += dt * 1.5;
    }
    const all = lit() >= 7;
    const target = opened ? 0.95 : all ? 0.25 + Math.sin(t * 2) * 0.1 : 0.06 * nv;   // §9：平時沒反應、晚上微微發光
    portal.material.opacity += (target - portal.material.opacity) * Math.min(1, dt * 3);
    portal.rotation.z -= dt * (opened ? 1.2 : 0.3);
    pLight.intensity = portal.material.opacity * 30;
    const on = box.style.display === 'flex' ? streak : opened ? 10 : 0;
    dial.forEach((s, i) => { s.material.opacity = i < on ? 0.95 : all ? 0.25 : 0.1; s.material.color.set(i < on ? 0xffe27a : 0x9ae8ff); });
    disc.rotation.y += dt * (all ? 0.4 : 0.05);
  });
  hint('墨老', '觀測塔的星門……星星只回應<b>連續答對</b>的人。');
  window.__GATE = { open: openGate, reset: () => { localStorage.removeItem(GATE_KEY); opened = false; }, get opened() { return opened; }, pos: { x: PX, z: PZ, y: GY } };   // 測試用
}
