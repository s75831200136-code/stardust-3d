// 🌘 月蝕獅王的 4 招（v422）：兩個型態共用；全部用特效圖，沒有純色圖形
// 規則同 首領招式表.js：每招只扣一次血，同一時間最多 4～5 張圖
import { kit } from './首領招式表.js';
const 環 = '月蝕獅王_月蝕光環', 碎 = '月蝕獅王_月亮碎片', 浪 = '月蝕獅王_月光浪', 牙 = '月蝕獅王_銀月牙', 月 = '月燈貓頭鷹_滿月#b8d0ff', 吼 = '獅吼#9cc8ff', 陣 = '法陣#a8ccff';
const out3 = k => 1 - (1 - Math.min(1, k)) ** 3;
export function makeEclipse(tools) {
  const { sp, gr, bu, I, body, power, roll, mark, boom, fade, chest, small, strike } = kit(tools), col = 0xa8d0ff;
  const L = [
    { key: 'eclaw', name: '銀月三裂爪', imgs: I([環, 牙, 月]), async run(C) {   // 月光聚在爪子上 → 撲過去 → 三道巨大月牙一道比一道大 → 三道一起亮起來炸開
      const { mon, tween, wait, V } = C, b = body(C), home = mon.userData.home ?? 3.1, x0 = mon.position.x, tx = C.contactX(0.1);
      power(C, 環, col, 560, 6.6, 2); await tween(0.5, k => { mon.position.x = x0 + 0.7 * k; b.scale.y = 1 - 0.14 * k; }); b.scale.y = 1; C.cam(1.8, -0.6); C.sfx('揮劍', 1.2, 0.5); C.monClip('attack');
      await tween(0.36, k => { mon.position.x = x0 + 0.7 + (tx - x0 - 0.7) * k; mon.position.y = Math.sin(k * Math.PI) * 2.4; }); mon.position.y = 0; C.shake(0.8); C.fl.rocks(new V(C.HX + 0.8, 0.2, 0.4), 10, 6);
      const p = chest(C, 1.5), slash = (r, s, life, dx) => sp(C, 牙, p, s, life, (k, m) => { const q = out3(k * 3); m.material.rotation = r + (1 - q) * 1.2; m.scale.setScalar(s * (0.5 + 0.5 * q)); m.position.set(p.x + dx * (1 - q), Math.max(p.y, m.scale.y * 0.46), p.z + 0.1); m.material.opacity = fade(k, 0.45); });
      for (const [i, r] of [-0.6, 0.7, 0.05].entries()) { slash(r, 3.6 + i * 0.9, 0.6, 1.3); C.fl.slash(p, r + 1.4, i > 1 ? 0xffffff : col, 2.3 + i * 0.4); C.sfx('揮劍', 1.1, 1.1 - i * 0.15); if (i < 2) { small(C, p, col); await wait(190); } }
      await wait(90); bu(C, 月, p, 5, 0.6); C.flashRing(p, 0xffffff, 3.2); C.spark(p, 0xe8f2ff, 24, 9, 0.7, 0.6); strike(C, 1.8, 1.3, col, 12); await wait(420); C.cam(0); await C.hopX(mon, home, 0.55, 2, 0.5);
    } },
    { key: 'eroar', name: '月光潮吼', imgs: I([吼, 浪, 月, 陣]), async run(C) {   // 吸進月光 → 獅吼變成三層光浪，一層比一層高，推到勇者面前
      const { mon, tween, wait, HX, V } = C, b = body(C), x0 = mon.position.x; power(C, 月, col, 720, 7, 0.6); await tween(0.66, k => { b.scale.setScalar(1 + 0.1 * Math.sin(k * Math.PI / 2)); b.rotation.z = -0.1 * k; }); C.monClip('attack'); b.scale.setScalar(1); b.rotation.z = 0; C.shake(0.9); C.sfx('命中', 1.2, 0.4); C.cam(-1.6, -0.4);
      const from = C.center(mon, 2).add(new V(-1, 0, 0.6)), at = from.clone(); C.fl.charge(at, col, 32, 0.8, 5); mark(C, 陣, 1.1, 4); sp(C, 吼, from, 1.6, 0.6, (k, m) => { m.scale.setScalar(2 + 2.6 * out3(k)); m.position.x = from.x - 1.2 * k; m.material.opacity = 0.9 * fade(k, 0.5); });
      const X0 = x0 - 1.2, X1 = HX + 0.2; let end;
      for (let i = 0; i < 3; i++) { const s = 3.2 + i * 1.3, z = -0.2 + i * 0.4; end = sp(C, 浪, new V(X0, s * 0.4, z), s, 0.66 + i * 0.06, (k, m) => { const q = k * k * 0.4 + k * 0.6, h = s * (0.45 + 0.55 * out3(k * 1.6)); m.position.set(X0 + (X1 - X0) * q, h * 0.44, z); if (i === 2) at.copy(m.position); m.scale.set(s * 1.25, h, 1); m.material.opacity = fade(k, 0.85); }).then(() => { if (i < 2) small(C, chest(C), col); }); C.sfx('魔法', 0.9, 0.7 - i * 0.1); await wait(170); }
      await end; boom(C, 浪, col, 6.4, 1.7, 8, 1.7); await wait(460);
    } },
    { key: 'erain', name: '墜月星雨', imgs: I([月, 碎, 陣, 環]), async run(C) {   // 背後升起大月亮 → 月亮碎片拖著光尾落下 → 最後一塊最大
      const { mon, tween, wait, HX, V } = C, y0 = mon.position.y; C.monClip('attack'); power(C, 月, col, 900, 8, 0.4); mark(C, 陣, 1.7, 4.4); await tween(0.55, k => { mon.position.y = y0 + Math.sin(k * Math.PI) * 0.7; }); mon.position.y = y0; C.cam(-2.1, -0.4); await wait(160);
      for (let i = 0; i < 6; i++) { const last = i === 5, to = new V(HX + (last ? 0.1 : [-1.5, 1.6, -0.6, 1, -1][i]), last ? 1.3 : 0.7, last ? 0.7 : 0.2 + (i % 2) * 0.3), from = to.clone().add(new V(5.4, 7.2, 0)), s = last ? 5.2 : 2.5 + (i % 3) * 0.3;
        const f = sp(C, 碎, from, s, last ? 0.46 : 0.36, (k, m) => { m.position.lerpVectors(from, to, k * k); m.position.x += s * 0.22; m.position.y += s * 0.22; }).then(() => { if (last) return; C.sfx('命中', 0.8, 1.05 + i * 0.05); C.spark(to, 0xe0ecff, 10, 7, 0.5, 0.45); C.fl.flash(to, col, 16, 0.3, 2.6); C.fl.rocks(to, 4, 5); C.shake(0.45); }); if (last) await f; else await wait(135); }
      C.sfx('命中', 1.4, 0.5); boom(C, 環, col, 6, 1.9, 14, 1.4); await wait(560);
    } },
    { key: 'etotal', name: '月全蝕', imgs: I([環, 陣, 月]), async run(C) {   // 天空只剩一圈銀光 → 光圈越縮越小、鎖住勇者 → 停一拍 → 炸開
      const { mon, tween, wait, HX, V } = C, x0 = mon.position.x, y0 = mon.position.y, sky = new V((x0 + HX) / 2, 4.4, -1.6), p = chest(C, 1.5);
      C.sfx('魔法', 1.2, 0.35); C.cam(-2.2, 0.2); C.monClip('attack'); C.fl.charge(sky, col, 26, 1.1, 6); mark(C, 陣, 2.3, 5.4, -3);
      const ring = sp(C, 環, sky, 1, 1.9, (k, m) => { const a = Math.min(1, k / 0.45), q = Math.max(0, (k - 0.55) / 0.45), e = q * q; m.position.lerpVectors(sky, p, e); m.scale.setScalar(9.5 * out3(a) * (1 - e * 0.72)); m.material.rotation = k * 1.6; m.material.opacity = 1; });
      await tween(0.7, k => { mon.position.y = y0 + 0.5 * Math.sin(k * Math.PI / 2); }); for (let i = 0; i < 3; i++) { sp(C, 環, C.center(C.hero, 0.6 + i * 0.7), 4, 0.6, (k, m) => { m.scale.setScalar(5 * (1 - k) + 1.2); m.material.opacity = 0.7 * Math.sin(k * Math.PI); }); C.sfx('魔法', 0.6, 0.8 + i * 0.25); C.shake(0.3 + i * 0.15); await tween(0.22, k => { mon.position.x = x0 + Math.sin(k * 40) * 0.05; }); }
      mon.position.x = x0; await ring; await wait(110); C.sfx('命中', 1.6, 0.35); C.fl.flash(p, 0xffffff, 60, 0.6, 7); bu(C, 環, p, 9, 0.7); gr(C, 環, HX, 1, 0.8, (k, m) => { m.scale.setScalar(1 + 9 * out3(k)); m.material.opacity = 0.8 * (1 - k); }); boom(C, 月, 0xe8f2ff, 6.6, 2.2, 18, 1.5);
      await wait(520); await tween(0.3, k => { mon.position.y = y0 + 0.5 * (1 - k * k); }); C.shake(0.5);
    } }];
  return { 月蝕獅王: L, 月蝕獅皇: L };
}
