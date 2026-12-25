// 雷光高原（v360）：展示台、雲朵踏石和共用植物換新＋主景 3 個（雷王座的雷晶石柱、氣象塔、旅人的避雨棚）＋工坊和礦坑的生活小物
import { along } from '../精緻擺設.js';
export default function ({ freeSpot, PATHS, R8, VILLAGE, LKT, H, glow }, put) {
  const Q = -Math.PI / 2;
  // ── 換掉程式做的形狀：工坊的 6 個展示台、氣象站的 6 塊雲朵踏石（位置照舊）──
  const T = [0, 1, 2, 3, 4, 5].map(i => { const a = i / 6 * Math.PI * 2 + 0.5; return [VILLAGE.x + Math.cos(a) * 4.3, VILLAGE.z + Math.sin(a) * 4.3, a]; });
  put('齒輪展台', 0.94, T, { w: 1.35, d: 1.35, far: 90, sink: 0.02 }).then(m => { if (m) R8.pim.visible = false; });
  const C = [0, 1, 2, 3, 4, 5].map(i => [LKT.x - 3.2 + (i % 3) * 3, LKT.z + 7.4 + (i / 3 | 0) * 2.6, 0]);
  put('雲紋踏石', 0.5, C, { w: 2.15, d: 2.15, far: 90, sink: 0.28 }).then(m => { if (m) R8.tile.visible = false; });
  // ── 主景一：雷王座四周的雷晶石柱，遠遠就看到閃電 ──
  const L = [[50.6, -74.5, 0.4], [76.8, -61.6, 2], [78.6, -69, 3.4, 0.9], [60.5, -85, 5, 0.9]]; put('雷晶石柱', 9.5, L, { solid: 1.7, far: 190, cell: 80, sink: 0.4 }); glow(L.map(([x, z, , s = 1]) => [x, z, 8 * s]), 0xffe04a, 9);
  // ── 主景二：雲海觀景台的氣象塔 ──
  put('氣象塔', 7.2, [[-68.6, -74.5, 0.8]], { solid: 1.1, far: 130, cast: true });
  // ── 主景三：很久以前的旅人躲雷雨的小棚子，燈還亮著 ──
  put('旅人避雨棚', 2.7, [[11.5, 76.6, -1.9]], { yaw: Q, solid: 1.7, far: 80, cast: true }); glow([[11.5, 76.6, 1.2]], 0xffc060, 2.6);
  // ── 生活小物 ──
  put('發明零件', 1.4, [[66.4, 49.6, 1], [47, 60.6, 2.6], [57, 67.4, 4]], { solid: 0.9, far: 60 });
  put('礦工角落', 1.6, [[62.5, -5, 0.6], [79.6, 8, 3], [77, -13, 2]].filter(([x, z]) => freeSpot(x, z, 1)), { solid: 0.9, far: 60 });
  put('閃電花', 0.9, along(PATHS, 8.5, 3.7, freeSpot, 6), { far: 48, cell: 30 });
}
