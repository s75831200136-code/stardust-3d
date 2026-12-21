// 披風.js — 星階試煉塔的獎勵披風，真的穿在勇者背上
// 掛在兩側鎖骨（L_Clavicle／R_Clavicle）之間，跟著動作走；走、跑、跳時往後飄
// 6 位勇者共用同一套骨架，所以都穿得上。存檔讀 stardust3d-tower-v1 的 cape
import * as THREE from 'three';

export const CAPES = {
  '星藍披風': { base: '#2a5fd0', dark: '#122a6a', trim: '#ffd76a', star: '#bfe8ff', glow: 0.18 },
  '紫星光披風': { base: '#6230c0', dark: '#220c50', trim: '#ffb0f0', star: '#ffe6ff', glow: 0.28 },
  '星金披風': { base: '#e0a828', dark: '#7a4a10', trim: '#fff4c0', star: '#ffffff', glow: 0.35 },
};
export const savedCape = () => { try { return JSON.parse(localStorage.getItem('stardust3d-tower-v1') || '{}').cape || null; } catch { return null; } };

// 布面圖：上亮下暗＋金邊＋背後大星徽＋散落小星
function capeTex(C) {
  const W = 128, H = 256, mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const a = mk(), x = a.getContext('2d'), e = mk(), y = e.getContext('2d');
  const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, C.base); gr.addColorStop(1, C.dark);
  x.fillStyle = gr; x.fillRect(0, 0, W, H);
  y.fillStyle = '#000'; y.fillRect(0, 0, W, H);
  // 金邊（左右＋下襬）
  for (const g of [x, y]) { g.fillStyle = C.trim; g.fillRect(0, 0, 7, H); g.fillRect(W - 7, 0, 7, H); g.fillRect(0, H - 12, W, 12); }
  x.fillStyle = C.dark; x.fillRect(0, H - 18, W, 3);
  const star = (g, cx, cy, r, col) => {
    g.fillStyle = col; g.beginPath();
    for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * 0.42 : r, t = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(cx + Math.cos(t) * rr, cy + Math.sin(t) * rr); }
    g.closePath(); g.fill();
  };
  // 星徽（背後中央偏上）
  for (const g of [x, y]) { star(g, W / 2, 70, 26, C.trim); star(g, W / 2, 70, 13, C.star); }
  // 散落小星（固定亂數，每次長一樣）
  let s = 7; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 26; i++) { const cx = 14 + rnd() * (W - 28), cy = 110 + rnd() * (H - 140), r = 2 + rnd() * 4; star(x, cx, cy, r, C.star); star(y, cx, cy, r, C.star); }
  const t1 = new THREE.CanvasTexture(a), t2 = new THREE.CanvasTexture(e);
  t1.colorSpace = t2.colorSpace = THREE.SRGBColorSpace; t1.anisotropy = 4;
  return [t1, t2];
}

// 自己有長袍／斗篷的勇者，披風要離背遠一點才不會被穿出來
const EXTRA_BACK = { mage: 0.16 };

// 建一件披風，掛到 group（勇者的外層群組，+Z 是前方）
// opts.height：勇者身高（決定披風長度）
export function makeCape(group, opts = {}) {
  const COLS = 6, ROWS = 12;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array((COLS + 1) * (ROWS + 1) * 3), uv = new Float32Array((COLS + 1) * (ROWS + 1) * 2), idx = [];
  for (let r = 0; r <= ROWS; r++) for (let c = 0; c <= COLS; c++) { const i = r * (COLS + 1) + c; uv[i * 2] = c / COLS; uv[i * 2 + 1] = 1 - r / ROWS; }
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { const a = r * (COLS + 1) + c, b = a + 1, d = a + COLS + 1, e = d + 1; idx.push(a, d, b, b, d, e); }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx);
  const mat = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.75, metalness: 0.05, emissive: 0xffffff, emissiveIntensity: 0.2 });
  const mesh = new THREE.Mesh(geo, mat); mesh.castShadow = true; mesh.frustumCulled = false; mesh.visible = false; mesh.name = '披風';
  group.add(mesh);

  let name = null, root = null, bL = null, bR = null, bS = null, swing = 0.15, lift = 0, t = 0;
  const last = new THREE.Vector3(), cur = new THREE.Vector3(), vL = new THREE.Vector3(), vR = new THREE.Vector3(), vS = new THREE.Vector3(), fwd = new THREE.Vector3();
  let first = true;

  function set(n) {
    if (n === name) return; name = n;
    const C = CAPES[n]; if (!C) { mesh.visible = false; return; }
    const [m, e] = capeTex(C); mat.map?.dispose(); mat.emissiveMap?.dispose();
    mat.map = m; mat.emissiveMap = e; mat.emissiveIntensity = C.glow; mat.needsUpdate = true;
  }
  function bind(r) {
    root = r; bL = bR = bS = null;
    r?.traverse(o => { if (!o.isBone) return; if (o.name === 'L_Clavicle') bL = o; else if (o.name === 'R_Clavicle') bR = o; else if (o.name === 'Spine02') bS = o; });
  }

  function update(dt) {
    t += dt;
    // 換了勇者模型 → 重新找骨頭
    const r = opts.root ? opts.root() : group.children.filter(c => c !== mesh && c.visible).at(-1);
    if (r !== root) bind(r);
    if (!CAPES[name] || !bL || !bR) { mesh.visible = false; return; }
    mesh.visible = true;
    // 速度：用群組在世界中的位移算，城鎮和試煉塔都通用
    group.getWorldPosition(cur);
    let sp = 0, vy = 0;
    if (!first && dt > 0) { const dx = cur.x - last.x, dz = cur.z - last.z; sp = Math.hypot(dx, dz) / dt; vy = (cur.y - last.y) / dt; }
    first = false; last.copy(cur);
    const want = 0.12 + Math.min(1, sp / 12) * 0.85 + Math.sin(t * 1.3) * 0.03;
    swing += (want - swing) * Math.min(1, dt * 4);
    lift += (Math.max(-0.4, Math.min(0.7, -vy * 0.06)) - lift) * Math.min(1, dt * 6);   // 往下掉時披風往上翻
    // 骨頭位置轉成群組座標
    group.updateMatrixWorld(true);
    bL.getWorldPosition(vL); bR.getWorldPosition(vR); (bS || bL).getWorldPosition(vS);
    group.worldToLocal(vL); group.worldToLocal(vR); group.worldToLocal(vS);
    const H = opts.height || 2.6, k = H / 2.6;
    const back = Math.min(vL.z, vR.z, vS.z) - (0.2 + (EXTRA_BACK[window.__HEROSEL?.S?.cur] || 0)) * k;   // 貼在背後
    const top = (vL.y + vR.y) / 2 + 0.04 * k, cx = (vL.x + vR.x) / 2;
    const w0 = Math.max(0.5 * k, Math.abs(vL.x - vR.x) * 1.15), L = top * 0.62, dl = L / ROWS;
    const amp = 0.05 + Math.min(1, sp / 12) * 0.09;
    for (let rr = 0; rr <= ROWS; rr++) {
      const v = rr / ROWS;
      // 每一列：往下長，並依擺動角度往後翻
      let y = top, z = back;
      for (let q = 1; q <= rr; q++) { const vq = q / ROWS, th = 0.05 + vq * 0.18 + (swing + lift) * Math.pow(vq, 0.9) + Math.sin(t * (4 + sp * 0.4) - vq * 5) * amp * vq; y -= Math.cos(th) * dl; z -= Math.sin(th) * dl; }
      const w = w0 * (1 + v * 0.45);
      for (let c = 0; c <= COLS; c++) {
        const u = c / COLS - 0.5, i = (rr * (COLS + 1) + c) * 3;
        pos[i] = cx + u * w; pos[i + 1] = y; pos[i + 2] = z + Math.sin(t * 5 + u * 6 + v * 3) * 0.025 * v - (u * u) * 0.12 * k;   // 兩側微微往前包
      }
    }
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere();
  }
  return { mesh, set, update, get name() { return name; } };
}

// ── 城鎮：自動穿在目前的勇者身上 ──
const G = window.__G;
if (G?.hero && G.TICKS) {
  const cape = makeCape(G.hero, { height: 2.6 });
  let chk = 0;
  cape.set(savedCape());
  G.TICKS.push((t, dt) => {
    if ((chk += dt) > 1) { chk = 0; cape.set(savedCape()); }   // 試煉塔拿到新披風後自動換上
    cape.update(Math.min(dt, 0.05));
  });
  window.__CAPE = { cape, refresh: () => cape.set(savedCape()) };   // 測試用
}
