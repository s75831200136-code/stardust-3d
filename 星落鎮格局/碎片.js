// ════════ 星燈火種 ×7（星落鎮城內隱藏要素；與世界地圖的「星紋碎片」不同）：本檔先做 #1 橋邊石縫、#3 四燈謎題、#4 古代石碑 ════════
// 依賴主程式的 window.__G（scene、ground、P、ACTS、TICKS、MINIS…）
import * as THREE from 'three';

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
#quiz{position:fixed;inset:0;display:none;align-items:center;justify-content:center;z-index:70;background:#0008;font-family:'Microsoft JhengHei',sans-serif}
#quiz .box{width:min(560px,92vw);background:linear-gradient(180deg,#2a2f44,#1a1f30);border:3px solid #c9a227;border-radius:18px;padding:20px 22px;color:#fff;box-shadow:0 0 50px #7ce8ff55}
#quiz .hd{color:#9ae8ff;font-size:15px;letter-spacing:2px}
#quiz .pr{display:flex;gap:8px;margin:8px 0 4px}
#quiz .pr i{flex:1;height:10px;border-radius:5px;background:#ffffff22}
#quiz .pr i.ok{background:#7ce8ff;box-shadow:0 0 8px #7ce8ff}
#quiz .q{font-size:30px;font-weight:bold;text-align:center;margin:16px 0;color:#ffe27a}
#quiz .ch{display:grid;grid-template-columns:1fr 1fr;gap:12px}
#quiz .ch button{font:bold 26px 'Microsoft JhengHei',sans-serif;padding:14px;border-radius:14px;border:2px solid #c9a227;background:#16204a;color:#fff;cursor:pointer}
#quiz .ch button:hover{background:#24306a}
#quiz .ch button.right{background:#2a8a5a;border-color:#7cffb0}
#quiz .ch button.wrong{background:#8a2a3a;border-color:#ff8a9a}
#quiz .msg{min-height:26px;text-align:center;margin-top:12px;font-size:17px;color:#cfe8ff}
#quiz .close{float:right;background:none;border:none;color:#aaa;font-size:15px;cursor:pointer}`;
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
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: col, size: 0.35, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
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
  if (got.size === TOTAL) setTimeout(() => toast('🌟 七顆火種到齊！星辰觀測塔頂層的門好像開了……'), 2800);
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

  // 題庫：依年級出題（目前預設二年級；之後接 3D 存檔的年級）
  const grade = +(localStorage.getItem('stardust3d-grade') || 2);
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  function makeQ() {
    let q, ans;
    const pick = R(0, 3);
    if (grade <= 1) { const a = R(2, 9), b = R(1, 9); [q, ans] = pick % 2 ? [`${a + b} − ${b} = ?`, a] : [`${a} + ${b} = ?`, a + b]; }
    else if (grade === 2) {
      if (pick === 0) { const a = R(12, 68), b = R(11, 29); [q, ans] = [`${a} + ${b} = ?`, a + b]; }
      else if (pick === 1) { const a = R(40, 95), b = R(12, 38); [q, ans] = [`${a} − ${b} = ?`, a - b]; }
      else if (pick === 2) { const a = R(2, 5), b = R(2, 9); [q, ans] = [`${a} × ${b} = ?`, a * b]; }
      else { const n = R(3, 9); [q, ans] = [`${n} 個 5 元硬幣是幾元？`, n * 5]; }
    } else {
      if (pick === 0) { const a = R(6, 9), b = R(6, 9); [q, ans] = [`${a} × ${b} = ?`, a * b]; }
      else if (pick === 1) { const b = R(3, 9), ans2 = R(4, 12); [q, ans] = [`${b * ans2} ÷ ${b} = ?`, ans2]; }
      else if (pick === 2) { const a = R(120, 480), b = R(110, 390); [q, ans] = [`${a} + ${b} = ?`, a + b]; }
      else { const a = R(500, 900), b = R(120, 380); [q, ans] = [`${a} − ${b} = ?`, a - b]; }
    }
    const ch = new Set([ans]);
    while (ch.size < 4) { const d = ans + [-10, -2, -1, 1, 2, 10, -5, 5][R(0, 7)]; if (d >= 0) ch.add(d); }
    return { q, ans, ch: [...ch].sort(() => Math.random() - .5) };
  }
  const box = document.createElement('div'); box.id = 'quiz'; document.body.appendChild(box);
  let streak = 0;
  function open() {
    if (got.has('tablet')) { toast('🗿 石碑安靜地發著光。'); return; }
    streak = 0; box.style.display = 'flex'; ask('石碑上的文字亮了起來：「答對三題，智慧之門就會打開。」');
  }
  function ask(msg = '') {
    const Q = makeQ();
    box.innerHTML = `<div class="box"><button class="close">✕ 先離開</button><div class="hd">🗿 智慧之碑・${grade} 年級</div>
      <div class="pr">${[0, 1, 2].map(i => `<i class="${i < streak ? 'ok' : ''}"></i>`).join('')}</div>
      <div class="q">${Q.q}</div><div class="ch">${Q.ch.map(c => `<button>${c}</button>`).join('')}</div><div class="msg">${msg}</div></div>`;
    box.querySelector('.close').onclick = () => { box.style.display = 'none'; };
    box.querySelectorAll('.ch button').forEach(b => b.onclick = () => {
      const v = +b.textContent; box.querySelectorAll('.ch button').forEach(x => x.disabled = true);
      if (v === Q.ans) {
        b.classList.add('right'); streak++; SFX.ok();
        if (streak >= 3) { setTimeout(() => { box.style.display = 'none'; solveTablet(); }, 700); }
        else setTimeout(() => ask(['答對了！石碑的光更亮了。', '再一題就好！'][streak - 1]), 700);
      } else {
        b.classList.add('wrong'); SFX.wrong();
        box.querySelectorAll('.ch button').forEach(x => { if (+x.textContent === Q.ans) x.classList.add('right'); });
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
