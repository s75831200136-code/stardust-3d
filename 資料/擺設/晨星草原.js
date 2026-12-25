// 晨星草原（v356）：蘋果樹換模型＋主景 3 個（旅人的小樹苗、祭壇樹根柱、瀑布岩）＋路邊與各處的生活小物
import { along } from '../精緻擺設.js';
export default function ({ scene, THREE, H, DIR, load, fit, fade, nearFade, floatGeo, freeSpot, PATHS, APPLE_TREES, APPLE_BARK, APPLE_RED, FALL_X = 30 }, put) {
  // ── 蘋果樹 ×3：整棵換成一個模型（搖樹時整棵一起晃）；蘋果照舊可以摘，每顆合併成一個網格 ──
  load(`${DIR}/${encodeURIComponent('蘋果樹')}.glb`).then(src => { if (!src) return;
    APPLE_TREES.forEach((T, i) => { const g = new THREE.Group(), y = H(T.x, T.z), f = fade(fit(src, 6.2, 6.8, 6.2, i * 2.1), nearFade); g.add(f); g.position.set(T.x, y - 0.08, T.z); scene.add(g);
      T.crown.visible = false; T.crown = g; if (T.trunk) T.trunk.visible = false;
      T.apples.forEach(a => { a.children.forEach((c, k) => { c.castShadow = false; if (k) c.visible = false; }); }); }); });
  // ── 主景一：十字路口往北的路邊，很久以前的旅人留下的小樹苗、提燈和深藍布條 ──
  put('旅人樹苗', 3.2, [[-4.2, -13, 0.6]], { solid: 1.3, far: 90, cast: true });
  // ── 主景二：祭壇兩側的樹根爪柱，遠遠就看得出是古樹的地盤 ──
  put('樹根爪柱', 9.5, [[-13.5, -84, 0], [13.5, -84, Math.PI], [-14.5, -96, 0.5, 0.85], [14.5, -96, Math.PI - 0.5, 0.85]], { solid: 1.5, far: 130, cell: 80 });
  // ── 主景三：晨曦瀑布兩旁的濕岩柱（原本是一片平平的水）──
  put('瀑布岩', 15, [[FALL_X - 11.4, -72.4, 0.3, 0.8], [FALL_X + 11.6, -72.4, 2.9, 0.86]], { solid: 2.4, far: 200, cell: 80 }).then(ms => ms && ms[0].material.color.setRGB(1.9, 1.8, 1.6));   // v365：往兩側讓開、調亮，瀑布整片露出來
  // ── 生活小物 ──
  put('花車', 2.3, [[-7.2, 91.5, 0.9], [-19, 57, 0.4]], { solid: 1.4, far: 75 });
  put('野餐', 0.9, [[37.2, 45.8, 0.5], [-40, 24, 2]], { far: 45 });
  put('蜂箱', 1.9, [[-25.5, 30, 0.2], [-23, 31.5, 1.4, 0.9], [-26.5, 33.2, 2.6, 0.95]], { solid: 0.6, far: 60 });
  put('小船', 1.15, [[22.3, 19.6, 0.9]], { solid: 1.2, far: 60, dy: 0 });
  put('農家雜物', 1.7, [[83, 47.5, 1.2], [44.2, 67, 2.8], [84.5, 41, 4]], { solid: 0.9, far: 60 });
  put('路邊花石', 0.85, along(PATHS, 13, 3.3, freeSpot, 3), { far: 48, cell: 30 });
}
