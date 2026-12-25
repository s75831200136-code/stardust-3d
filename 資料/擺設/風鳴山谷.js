// 風鳴山谷（v358）：共用植物和石頭換新、麥田換模型＋主景 4 個（旅人風標、風鈴拱門、風蝕石拱、鷹王石柱）＋山谷的生活小物
import { along } from '../精緻擺設.js';
export default function ({ solidCirc, freeSpot, PATHS }, put) {
  const Q = -Math.PI / 2, gate = (name, h, x, z, dx, dz, half, r, o) => { const ry = Math.atan2(dx, dz); put(name, h, [[x, z, ry]], { yaw: Q, far: 120, cast: true, sink: 0.25, ...o }); for (const s of [-1, 1]) solidCirc(x + Math.cos(ry) * half * s, z - Math.sin(ry) * half * s, r); };
  // ── 主景一：很久以前的旅人立的風標，深藍長布條永遠指著風的方向 ──
  put('旅人風標', 6.4, [[4.2, 64.5, 0.6]], { solid: 0.9, far: 120, cast: true });
  // ── 主景二：風鈴林的入口拱門（小路從中間穿過）──
  gate('風鈴拱門', 6.6, -29.6, 46.9, 20, 4, 3.6, 0.8);
  // ── 主景三：嵐石原的風蝕石拱（小路從中間穿過）──
  gate('風蝕石拱', 9, -52.8, -55.9, 18, 12, 4.4, 1.6);
  // ── 主景四：鷹王之巔兩側的鷹石柱，從山腳下就看得到 ──
  put('鷹石柱', 10.5, [[-13.2, -78.5, 0.5], [13.4, -90.5, -1.2], [-12, -96, 1.2, 0.9]], { yaw: Q, solid: 1.3, far: 170, cell: 80, sink: 0.3 });
  // ── 生活小物 ──
  put('風車稻草人', 2.9, [[66, 50.6, 2.4], [80, 47, 4, 0.95], [58, 66, 1.6]], { yaw: Q, solid: 0.5, far: 75 });
  put('牧羊角落', 1.5, [[49.5, -35.4, 0.8], [66, -52, 3.4]].filter(([x, z]) => freeSpot(x, z, 1.2)), { solid: 1.1, far: 60 });
  put('蒲公英', 0.75, along(PATHS, 7, 3, freeSpot, 8), { far: 46, cell: 30 });
}
