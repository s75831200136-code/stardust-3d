// 2026-12-25 v356：各場景的精緻擺設（Tripo 模型）：主景、路邊／水邊／門口的小物件、首領場地
// - 同一種東西用 InstancedMesh 一次畫完，依 40 公尺方格分組；離勇者太遠的整組不畫（far）
// - 小物件不投影子；大的才有碰撞（solid）；模型載入失敗就少一樣東西，不影響遊戲
// - 每個場景的清單在 資料/擺設/場景名.js：export default (ctx, put) => { … }
import * as THREE from '../模型/three/build/three.module.js';
import { load, fit, fade, floatGeo } from './地標工具.js';

export default async function (map, ctx) {
  const { scene, H, P, nearFade, solidCirc } = ctx, DIR = `../模型/精緻/${encodeURIComponent(map)}`, groups = [], jobs = [];
  // put('模型名', 高度, [[x, z, 轉角, 大小=1, 往上=0], …], { far: 畫多遠, cast: 投影, solid: 碰撞半徑, w/d: 寬深（不給＝等比）, fade: 擋鏡頭時溶掉, cell: 分組邊長, dir })
  const put = (name, h, at, o = {}) => { const j = load(`${o.dir || DIR}/${encodeURIComponent(name)}.glb`).then(src => { if (!src || !at.length) return null;
    const g0 = fit(src, o.w || 0, h, o.d || 0, o.yaw || 0), cell = o.cell || 40, cells = {}, made = []; g0.updateMatrixWorld(true);
    if (o.fade !== false && o.solid && nearFade) fade(g0, nearFade);
    at.forEach(a => (cells[Math.round(a[0] / cell) + ',' + Math.round(a[1] / cell)] ||= []).push(a));
    g0.traverse(m => { if (!m.isMesh) return; const geo = floatGeo(m);
      Object.values(cells).forEach(list => { const im = new THREE.InstancedMesh(geo, m.material, list.length), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
        list.forEach(([x, z, ry = 0, s = 1, dy = 0], i) => { q.setFromAxisAngle(up, ry); m4.compose(new THREE.Vector3(x, (o.y ?? H(x, z)) + dy - (o.sink ?? 0.04), z), q, new THREE.Vector3(s, s, s)); im.setMatrixAt(i, m4); });
        im.castShadow = !!o.cast; im.receiveShadow = true; im.computeBoundingSphere(); im.name = '擺設・' + name; scene.add(im); made.push(im); groups.push({ im, list, far: o.far || 60 }); }); });
    if (o.solid && solidCirc) at.forEach(([x, z, , s = 1]) => solidCirc(x, z, o.solid * s));
    return made; }); jobs.push(j); return j; };
  // glow([[x, z, 離地高], …], 顏色, 大小)：柔和的光暈（燈火、火盆），全部合在一起只多畫 1 次
  const glow = (at, color, size) => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 2, 32, 32, 31); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(at.flatMap(([x, z, h]) => [x, H(x, z) + h, z]), 3)); const m = new THREE.PointsMaterial({ map: new THREE.CanvasTexture(c), color, size, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }); const o = new THREE.Points(geo, m); o.name = '擺設・光'; scene.add(o); return o; };
  const mod = await import(`./擺設/${map}.js`); mod.default({ ...ctx, THREE, load, fit, fade, floatGeo, DIR, glow }, put);
  await Promise.all(jobs); let hid = false;
  const tick = () => { for (const g of groups) { let d = 1e9; for (const [x, z] of g.list) d = Math.min(d, Math.hypot(x - P.x, z - P.z)); g.im.visible = d < g.far; } };
  tick(); setInterval(tick, 400); window.__DECO = { groups, map };
}
// 沿著小路兩邊擺小東西：每隔 step 公尺一個，離路中心 off 公尺，左右交錯；ok(x, z) 不行就跳過
export function along(paths, step, off, ok, seed = 1) { const out = []; let s = seed * 9301 + 49297; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  paths.forEach(pts => { let left = step * (0.4 + r() * 0.5), side = r() < 0.5 ? 1 : -1; for (let i = 1; i < pts.length; i++) { const [ax, az] = pts[i - 1], [bx, bz] = pts[i], L = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / L, dz = (bz - az) / L; let t = left;
    for (; t < L; t += step * (0.75 + r() * 0.5)) { const o = off + r() * 0.9, x = ax + dx * t - dz * o * side, z = az + dz * t + dx * o * side; side = -side; if (ok(x, z)) out.push([+x.toFixed(1), +z.toFixed(1), r() * 6.28, 0.75 + r() * 0.5]); } left = t - L; } });
  return out; }
