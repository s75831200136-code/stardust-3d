// 黑夜森林 5 種魔物的專屬招式（v419）：每隻第一招是新招，第二招用現成的特效換成夜晚的顏色
// 規則跟 魔物招式.js 一樣：同一時間最多 4～5 張特效圖、每招只扣一次血；火花、碎石、光暈走共用的合併繪製
import { chest, small, fade, key } from './魔物招式表.js';
const 月牙 = '夜影狼_月牙斬', 孢 = '夜光菇武士_螢光孢子', 星座 = '星夜算獸_星座盤', 滿月 = '月燈貓頭鷹_滿月', 曇花 = '曇花精靈_曇花';
const out3 = k => 1 - (1 - Math.min(1, k)) ** 3;
export function makeNight({ sprite: sprite0, ground, strike }, L) {
  // 在勇者身前的大圖不要被地面切出一條直線
  const sprite = (C, n, p, s, life, upd) => sprite0(C, n, p, s, life, (k, m) => { m.material.depthTest = p.z < 0.3; upd(k, m); });
  const burst = (C, n, p, s, life) => sprite(C, n, p, s * 0.4, life, (k, m) => { m.scale.setScalar(s * (0.4 + 0.75 * out3(k))); m.material.rotation = k * 0.8; m.material.opacity = 0.8 * fade(k, 0.25); });
  const 光束 = key('天光#dfe8ff'), 晶爆 = key('星爆#8cc8ff'), 影環 = key('月環#c8a8ff');
  const N = (name, imgs, run) => ({ name, imgs, run });
  const New = {
    // 壓低身體 → 一瞬間撲到面前 → 三道銀紫月牙，一道比一道大 → 三道月牙一起亮起來，留下滿地星屑
    夜影狼: N('月牙三連斬', [月牙, 影環], async C => {
      const { mon, tween, wait, V } = C, b = mon.userData.body || mon, home = mon.userData.home ?? 3.1, x0 = mon.position.x, x1 = C.contactX(0.2), col = 0xb890ff;
      C.cam(1.4, 1.2); C.fl.charge(() => C.center(mon, 1.1).add(new V(-0.3, 0, 0.8)), col, 20, 0.6, 2.8); C.sfx('魔法', 0.7, 0.6);
      sprite(C, 影環, new V(x0 + 0.1, 1.5, -0.8), 0.5, 0.8, (k, m) => { m.scale.setScalar(4.2 * out3(k * 2)); m.material.rotation = k * 1.5; m.material.opacity = 0.7 * fade(k, 0.6); });
      await tween(0.36, k => { mon.position.x = x0 + 0.6 * k; b.scale.y = 1 - 0.2 * k; }); b.scale.y = 1; C.cam(2.3, -0.8); C.sfx('揮劍', 1, 0.8);
      await tween(0.18, k => { mon.position.x = x0 + 0.6 + (x1 - x0 - 0.6) * k; mon.position.y = Math.sin(k * Math.PI) * 0.8; }); mon.position.y = 0; C.dashFX(mon, 1);
      const p = chest(C), slash = (r, s, life, dx) => sprite(C, 月牙, p, s, life, (k, m) => { const q = out3(k * 3.2); m.material.rotation = r + (1 - q) * 1.1; m.scale.setScalar(s * (0.55 + 0.45 * q)); m.position.set(p.x + dx * (1 - q), p.y, p.z + 0.1); m.material.opacity = fade(k, 0.4); });
      for (const [i, r] of [[0, -0.55], [1, 0.75]]) { slash(r, 3 + i * 0.4, 0.46, 1.1); C.fl.slash(p, r + 1.4, col, 1.9); C.sfx('揮劍', 1, 1.15 + i * 0.12); small(C, p, 0xe0d0ff); await wait(190); }
      slash(0.1, 4.7, 0.62, 1.6); C.fl.slash(p, 1.5, 0xf0e8ff, 2.5); C.sfx('揮劍', 1.2, 0.75); await wait(70); strike(C, 1.6, 1, col, 5);
      for (const r of [2.1, 4.2]) sprite(C, 月牙, p, 3, 0.6, (k, m) => { m.material.rotation = r + k * 2.4; m.scale.setScalar(2.2 + 2.2 * out3(k)); m.material.opacity = 0.75 * (1 - k); });
      for (let i = 0; i < 3; i++) C.spark(new V(p.x + (i - 1) * 0.9, 0.5 + i * 0.7, 0.7), i % 2 ? 0xffffff : 0xc8a8ff, 9, 2.2, 0.4, 1);
      await wait(330); C.cam(0); await C.hopX(mon, home, 0.45, 2, 0.4);
    }),
    // 舉高雙手 → 天上開出一朵大孢子 → 孢子一顆一顆飄下來，碰到就綻開 → 最後一顆最大
    夜光菇武士: N('螢光孢子雨', [孢], async C => {
      const { mon, wait, HX, V } = C, col = 0x5affd8, sky = new V(HX + 1.1, 4.1, -0.3);
      C.cam(-0.8, 0.6); C.monClip('attack'); C.fl.charge(() => C.center(mon, 1.7).add(new V(-0.3, 0, 0.9)), col, 20, 0.6, 2.8); C.sfx('魔法', 0.9, 0.7); C.spark(C.center(mon, 1.6), col, 12, 5, 0.5, 0.7);
      sprite(C, 孢, C.center(mon, 1.9), 0.4, 0.55, (k, m) => { m.position.lerpVectors(C.center(mon, 1.9), sky, out3(k)); m.scale.setScalar(0.5 + 1.2 * k); m.material.rotation = k * 4; }); await wait(480);
      const cloud = sprite(C, 孢, sky, 1.6, 1.9, (k, m) => { m.scale.setScalar(1.6 + 2.6 * out3(k * 2.6)); m.material.rotation = k * 1.8; m.material.opacity = 0.8 * fade(k, 0.75); }); C.fl.flash(sky, col, 26, 0.5, 4); C.cam(-1.2, 0);
      await wait(260);
      const drop = (dx, z, s, last) => { const from = new V(HX + dx + 0.9, 3.8, z), to = last ? chest(C, 1.2) : new V(HX + dx, 0.7 + Math.abs(dx) * 0.3, z);
        return sprite(C, 孢, from, 0.4, last ? 0.5 : 0.42, (k, m) => { m.position.lerpVectors(from, to, k * k); m.position.x += Math.sin(k * 7) * 0.18 * (1 - k); m.scale.setScalar(s * 0.34); m.material.rotation = k * 5; })
          .then(() => { burst(C, 孢, to, s, last ? 0.7 : 0.5); C.fl.flash(to, col, 16, 0.35, 2.6); C.spark(to, 0xc8fff0, 7, 4, 0.4, 0.6); C.sfx('魔法', 0.6, last ? 0.8 : 1.4); if (last) strike(C, 1.5, 0.9, col, 4); else C.shake(0.25); }); };
      drop(-0.9, 0.4, 2); await wait(210); drop(1.1, 0.7, 2.2); await wait(210); drop(0.1, -0.2, 2.4); await wait(260); await drop(0.2, 0.7, 4.6, true);
      ground(C, 孢, HX, 1, 0.6, (k, m) => { m.scale.setScalar(1 + 4.6 * out3(k)); m.material.opacity = 0.7 * (1 - k); }); await wait(320); await cloud; C.cam(0);
    }),
    // 星座盤在勇者腳下打開 → 星星一顆一顆亮、連成星座 → 往中間收 → 一起炸開
    星夜算獸: N('星座晶爆', [星座, 晶爆], async C => {
      const { mon, wait, HX, V } = C, col = 0x7cc4ff, mid = chest(C, 1.5);
      C.cam(1.2, 1); C.fl.charge(() => C.center(mon, 1.3).add(new V(-0.4, 0, 0.8)), col, 20, 0.55, 2.6); C.sfx('魔法', 0.8, 0.8);
      sprite(C, 星座, C.center(mon, 1.4).add(new V(-0.2, 0, -0.7)), 0.4, 0.75, (k, m) => { m.scale.setScalar(3.6 * out3(k * 2)); m.material.rotation = -k * 1.4; m.material.opacity = fade(k, 0.6); }); await wait(430); C.monClip('attack'); C.cam(-1.2, -0.2);
      ground(C, 星座, HX, 0.5, 1.75, (k, m) => { m.scale.setScalar(0.6 + 4.8 * out3(k * 3)); m.rotation.z = k * 1.2; m.material.opacity = fade(k, 0.8); });
      const T0 = performance.now(), R = () => { const t = (performance.now() - T0) / 1000; return t < 1.1 ? 1 : Math.max(0.05, 1 - (t - 1.1) * 4.5); };
      sprite(C, 星座, mid, 0.5, 1.42, (k, m) => { m.scale.setScalar(4.4 * out3(k * 4) * R()); m.material.rotation = k * 0.5; m.material.opacity = 0.95; });
      await wait(220);
      for (let i = 0; i < 6; i++) { const a = i * 1.047 + 0.4, p = new V(mid.x + Math.cos(a) * 1.6, mid.y + Math.sin(a) * 1.35, mid.z + 0.1); C.fl.flash(p, 0xcfe8ff, 10, 0.3, 1.8); C.spark(p, i % 2 ? 0xffffff : col, 5, 1.8, 0.45, 0.6); C.sfx('魔法', 0.45, 1.2 + i * 0.12); await wait(115); }
      C.shake(0.35); await wait(330); burst(C, 晶爆, mid, 5, 0.6); burst(C, 星座, mid, 5.6, 0.5); C.flashRing(mid, 0xffffff, 1.6); C.sfx('命中', 1.2, 0.8); strike(C, 1.7, 1.1, col, 9); C.spark(mid, 0xe8f6ff, 18, 8, 0.6, 0.6); await wait(420); C.cam(0);
    }),
    // 背後慢慢升起一輪滿月 → 停一下（貓頭鷹盯著你）→ 月光像聚光燈一樣照下來
    月燈貓頭鷹: N('滿月凝視', [滿月, 光束], async C => {
      const { mon, wait, tween, HX, V } = C, col = 0xfff0c0, x = mon.position.x, y0 = mon.position.y;
      C.cam(-0.6, 1); C.sfx('魔法', 0.9, 0.45);
      const moon = sprite(C, 滿月, new V(x + 0.1, 0.4, -1.3), 4.4, 2.15, (k, m) => { const q = out3(k * 1.9); m.position.y = 0.2 + 2.6 * q; m.scale.setScalar(3 + 2.2 * q + Math.sin(k * 20) * 0.05); m.material.rotation = k * 0.25; m.material.opacity = Math.min(1, k * 5) * fade(k, 0.85); });
      await tween(0.75, k => { mon.position.y = y0 + 0.5 * Math.sin(k * Math.PI / 2); }); C.fl.flash(new V(x, 2.6, 0.6), col, 30, 0.6, 4.4); C.flashRing(C.center(mon, 1.6), col, 1.2); C.spark(C.center(mon, 1.9), 0xffffff, 10, 3, 0.4, 0.6); await wait(260);
      C.cam(-1.6, -0.3); C.monClip('attack');
      ground(C, 滿月, HX, 0.4, 1.15, (k, m) => { m.scale.setScalar(0.5 + 3.4 * out3(k * 2.4)); m.rotation.z = k * 0.8; m.material.opacity = 0.75 * fade(k, 0.7); }); await wait(240);
      const beam = sprite(C, 光束, new V(HX, 2.4, 0.6), 1, 0.85, (k, m) => { const g = Math.min(1, k * 5); m.scale.set(1.2 + 2.1 * g + Math.sin(k * 40) * 0.1, 5.6, 1); m.position.set(HX + 0.1, 2.5 + (1 - g) * 2.6, 0.6); m.material.opacity = fade(k, 0.55); });
      C.sfx('魔法', 1.1, 1); await wait(130); C.spark(new V(HX, 0.3, 0.6), col, 16, 5, 0.5, 0.7); strike(C, 1.6, 0.9, col, 4);
      for (let i = 0; i < 3; i++) { await wait(110); C.spark(new V(HX + (i - 1) * 0.6, 2.8, 0.7), 0xffffff, 5, 1.6, 0.35, 0.9); }
      await beam; await tween(0.3, k => { mon.position.y = y0 + 0.5 * (1 - k); }); await moon; C.cam(0);
    }),
    // 花苞在身前亮起 → 花瓣一層一層打開成一朵大曇花 → 整朵花飄過去，花瓣化成光
    曇花精靈: N('一夜花開', [曇花], async C => {
      const { mon, wait, HX, V } = C, col = 0xf0e4ff, at = C.center(mon, 1.7).add(new V(-1.0, 0.25, 0.5)), to = chest(C, 1.35);
      C.cam(-0.6, 1); C.monClip('attack'); C.sfx('魔法', 0.9, 0.55); C.fl.charge(at, 0xffe6a0, 22, 0.7, 3); C.spark(at, 0xffe9b0, 10, 2, 0.4, 0.9);
      const layer = (s, d, r, dir, op) => sprite(C, 曇花, at, 0.1, 1.45, (k, m) => { const q = out3(Math.max(0, k - d) * 2.6), f = Math.max(0, (k - 0.72) / 0.28); m.scale.setScalar(0.05 + s * q * (1 + f * 0.25)); m.material.rotation = r + (1 - q) * 1.6 * dir; m.position.lerpVectors(at, to, f * f); m.material.opacity = q * op * (1 - 0.75 * out3(Math.max(0, k - d - 0.16) * 3) * (op > 0.8 ? 1 : 0)); });
      layer(1.9, 0, 0, 1, 0.9); layer(3.3, 0.14, 0.32, -1, 0.42); const last = layer(5, 0.3, 0.1, 1, 0.5);
      for (let i = 0; i < 3; i++) { await wait(260); C.flashRing(at, i % 2 ? 0xffe6b0 : col, 0.7 + i * 0.35); C.sfx('魔法', 0.6, 1 + i * 0.2); C.spark(at, i % 2 ? 0xffe6a0 : 0xffffff, 8, 3 + i, 0.4, 0.8); }
      C.cam(-1.4, -0.3); await last; ground(C, 曇花, HX, 0.6, 0.9, (k, m) => { m.scale.setScalar(0.8 + 5.4 * out3(k * 1.6)); m.rotation.z = k; m.material.opacity = 0.6 * fade(k, 0.45); });
      burst(C, 曇花, to, 5.2, 0.75); C.fl.flash(to, 0xfff4e0, 30, 0.6, 4.2); strike(C, 1.7, 1, col, 3);
      for (let i = 0; i < 5; i++) { C.spark(new V(HX + (i - 2) * 0.55, 1 + (i % 3) * 0.7, 0.7), i % 2 ? 0xffe6a0 : 0xffffff, 8, 3.2, 0.42, 1.1); await wait(80); }
      await wait(260); C.cam(0);
    }),
  };
  const R = {}; for (const [k, m] of Object.entries(New)) R[k] = [m, ...(L[k] || [])]; return R;
}
