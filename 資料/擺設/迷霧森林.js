// 迷霧森林（v357）：泉水石圈換模型＋主景 3 個（獅王巢穴的石門、沿路的老提燈、詩碑林的石桌）＋森林裡的生活小物
import { along } from '../精緻擺設.js';
export default function ({ solidCirc, freeSpot, PATHS, SPRING, REST }, put) {
  // ── 泉水：原本一圈方塊石頭，換成長青苔的石圈 ──
  put('泉緣石', 1.5, [[REST.x, REST.z, 0.4]], { w: 8.2, d: 8.2, far: 90 }).then(m => { if (m) SPRING.old?.forEach(b => b.visible = false); });
  // ── 主景一：獅王巢穴的石門，小路從門中間穿過去 ──
  const gx = -51.4, gz = 68, ry = Math.atan2(16, -12); put('獅門', 9.4, [[gx, gz, ry]], { far: 130, cast: true, sink: 0.3, yaw: -Math.PI / 2 });
  for (const s of [-1, 1]) solidCirc(gx + Math.cos(ry) * 4 * s, gz - Math.sin(ry) * 4 * s, 1.5);
  // ── 主景二：很久以前的旅人一路點著的提燈，綁著深藍布條，從入口一路到巢穴前 ──
  put('提燈路標', 3.6, [[88, -57.6, 2.4], [49.6, -44.6, 0.6], [8, -20.2, 3.6], [-40.4, -23.8, 1], [37.6, 13, 4.2], [-32.6, 40.2, 2.2]], { solid: 0.7, far: 85, cell: 30 });
  // ── 主景三：詩碑林的石桌，筆還沒收 ──
  put('詩人石桌', 1.5, [[48.6, 19.2, 3.8]], { solid: 1.3, far: 60 });
  // ── 生活小物 ──
  put('獵人營地', 2.6, [[97, -51.5, 3.6]], { solid: 2.3, far: 80 });
  put('青苔倒木', 1.7, [[72, -68.6, 0.4], [20, -14, 2, 0.9], [-26, -11.6, 1.2], [-62.4, 4, 0.2, 1.1], [22.4, 56.6, 2.6], [-16, 53, 0.8, 0.9]].filter(([x, z]) => freeSpot(x, z, 1.5)), { solid: 1.2, far: 60 });
  put('蘑菇蕨', 1.15, along(PATHS, 12, 3.1, freeSpot, 5), { far: 46, cell: 30 });
}
