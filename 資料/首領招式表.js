// 首領招式表（v324，2026-12-24）：古樹守衛、星焰獅王、嵐羽鷹王、雷霆龍王、星潮鯨皇（星核巨像在 魔物招式.js）
// - 每招三段：背後亮起大圖騰聚氣（power）→ 主攻 → 大爆發（boom）；由各地圖的 bossAttack(kind) 用 key 指定
// - C.ex＝各地圖自己的 3D 道具（樹根、落雷、水柱、海浪），沒有就只用特效圖
// - 傷害規則不變：每招只算一次
import { key, fade, chest, small } from './魔物招式表.js';

// 首領共用的演出工具（最終形態 首領最終形態.js 也用這一份）
export function kit({ sprite, ground, burst, strike }) {
  const sp = (C, n, ...a) => sprite(C, key(n), ...a), gr = (C, n, ...a) => ground(C, key(n), ...a), bu = (C, n, ...a) => burst(C, key(n), ...a), I = l => l.map(key), body = C => C.mon.userData.body || C.mon;
  // 背後的大圖騰＋鏡頭拉遠＋光聚過來
  const power = (C, img, col, ms = 700, s = 6.4, spin = 3) => {
    const { mon, V } = C, h = mon.userData.T?.h || 4; C.cam(-1, 0.9); C.sfx('魔法', 1, 0.45); C.fl.charge(() => C.center(mon, h * 0.6).add(new V(-0.6, 0, 1.2)), col, 30, ms / 1000 + 0.15, 4.4); C.spark(C.center(mon, 0.6), col, 18, 5, 0.6, 0.8);
    sp(C, img, new V(mon.position.x, h * 0.55, -1.1), 0.5, ms / 1000 + 0.5, (k, m) => { m.scale.setScalar(s * (1 - (1 - Math.min(1, k * 2)) ** 3)); m.position.y = h * 0.55 + mon.position.y * 0.6; m.material.rotation = k * spin; m.material.opacity = 0.9 * fade(k, 0.7); });
  };
  const roll = (C, img, x0, s = 7, life = 0.75) => gr(C, img, x0, 1.5, life, (k, m) => { const q = Math.min(1, k * 1.9); m.position.x = x0 + (C.HX - x0) * q; m.scale.setScalar(1.5 + (s - 1.5) * q); m.rotation.z = k * 2; m.material.opacity = fade(k, 0.55); });   // 地面震波推過去
  const mark = (C, img, life, s, spin = 4) => gr(C, img, C.HX, 1, life, (k, m) => { m.scale.setScalar(1 + s * Math.min(1, k * 2)); m.rotation.z = k * spin; m.material.opacity = 0.85 * fade(k, 0.8); });   // 勇者腳下的預告
  const rise = (C, img, x, s, life = 0.75, z = 0.6) => sp(C, img, new C.V(x, 1, z), 1, life, (k, m) => { const g = Math.min(1, k * 6); m.scale.set(s, s * g, 1); m.position.y = s * 0.44 * g; m.material.opacity = fade(k, 0.5); });   // 從地面冒出來
  const boom = (C, img, col, s, pw, rocks = 12, y = 1.3) => { const p = chest(C, y); bu(C, img, p, s, 0.6); C.flashRing(p, 0xffffff, 3); C.spark(p, col, 24, 9, 0.7, 0.6); strike(C, pw, pw * 0.7, col, rocks); };
  const claws = async (C, img, col, col2) => { const p = chest(C); for (let i = 0; i < 2; i++) { sp(C, img, p, 3.6, 0.42, (k, m) => { m.material.rotation = i ? 1.6 : 0; m.scale.setScalar(3 + 0.9 * Math.min(1, k * 4)); m.material.opacity = fade(k, 0.35); }); C.fl.slash(p, 0.5 + i * 1.9, col2, 2.4); if (!i) { C.sfx('揮劍', 1, 1); small(C, p, col); await C.wait(170); } } };
  const tornado = (C, img, col, x0) => { const { V, HX } = C, at = new V(x0, 1.7, 0.8), X = HX + 0.1 - x0; C.fl.charge(at, col, 28, 0.85, 4.2); return sp(C, img, at, 2, 1.28, (k, m) => { const q = Math.min(1, k / 0.62), h = 2.5 + 2.7 * q; m.position.set(x0 + X * q, h * 0.47, 0.4); at.x = m.position.x; m.scale.set(h * (0.9 + 0.1 * Math.sin(k * 60)), h, 1); m.material.opacity = 0.9 * fade(k, 0.72); }); };
  const discs = async (C, img, col, x0, ys) => { const X = C.HX + 0.1 - x0; for (let i = 0; i < 3; i++) { sp(C, img, new C.V(x0, ys[i], 0.7), 1, 0.65, (k, m) => { m.position.set(x0 + X * k, ys[i] + Math.sin(k * Math.PI) * 0.5, 0.7); m.scale.setScalar(1.2 + k); m.material.rotation = k * 22; }).then(() => { if (i < 2) small(C, chest(C), col); }); await C.wait(135); } };

  return { sp, gr, bu, I, body, power, roll, mark, rise, boom, claws, tornado, discs, fade, chest, small, strike };
}

export function makeBoss(tools) {
  const { sp, bu, I, body, power, roll, mark, rise, boom, claws, tornado, discs, strike } = kit(tools);
  return {
    古樹守衛: [
      { key: 'root', name: '根鬚纏繞', imgs: I(['落葉環#7aff6a', '震波#7aff6a', '法陣#8aff6a']), async run(C) {   // 樹根一路竄過去纏住勇者 → 把力量吸回樹心
        const { mon, tween, wait, HX, V, ex } = C, b = body(C), x0 = mon.position.x; C.monClip('attack'); power(C, '落葉環#7aff6a', 0x8aff6a, 600);
        await tween(0.5, k => { b.rotation.z = 0.1 * Math.sin(k * Math.PI); mon.position.y = -0.2 * Math.sin(k * Math.PI); }); C.shake(0.7); C.fl.rocks(new V(x0 - 1.2, 0.2, 0.4), 12, 5); C.cam(-1.4, -0.4); roll(C, '震波#7aff6a', x0 - 1, 5.5);
        for (let i = 0; i < 4; i++) { ex.rootSpike?.(new V(x0 - 1.4 - (x0 - 1.4 - HX) * (i + 1) / 5, 0, (i % 2 - 0.5) * 0.7), 1 + i * 0.2, 0x6a4a2a); C.shake(0.3); await wait(85); }
        C.cam(1.6, -0.9); for (let i = 0; i < 4; i++) { const a = i / 4 * 6.28 + 0.4; ex.rootSpike?.(new V(HX + Math.cos(a) * 0.9, 0, Math.sin(a) * 0.7), 2.4, 0x7a5a2a, true); }
        mark(C, '法陣#8aff6a', 1.1, 3, -5); await wait(180); boom(C, '法陣#8aff6a', 0x9aff6a, 4, 1.3, 8); await wait(220);
        const c = C.center(mon, 2.4), f = chest(C), at = f.clone(); C.cam(0); C.fl.charge(at, 0x9aff6a, 22, 0.6, 3);
        await sp(C, '法陣#8aff6a', f, 1.6, 0.6, (k, m) => { m.position.lerpVectors(f, c, k * k); m.position.y += Math.sin(k * Math.PI) * 1.2; at.copy(m.position); m.material.rotation = k * 12; m.scale.setScalar(1.7 - 0.8 * k); }); C.flashRing(c, 0x9aff6a, 2.2); await wait(200);
      } },
      { key: 'leaf', name: '落葉迷蹤', imgs: I(['落葉環', '砂旋#c8e070']), async run(C) {   // 落葉捲成龍捲風，三圈葉刃跟著飛過去
        const { mon, tween, wait } = C, b = body(C), x0 = mon.position.x; C.monClip('attack'); power(C, '落葉環', 0xe0c060, 650, 6.8, 6); await tween(0.55, k => b.scale.setScalar(1 + Math.sin(k * Math.PI) * 0.07));
        C.sfx('揮劍', 1, 0.5); C.cam(-1.6, -0.3); const tw = tornado(C, '砂旋#c8e070', 0xe0d060, x0 - 1); await discs(C, '落葉環', 0xe0c060, x0 - 1, [0.9, 2.1, 1.4]); await wait(480); boom(C, '落葉環', 0xe0c060, 5, 1.2, 5); await tw;
      } },
      { key: 'smash', name: '巨木重擊', imgs: I(['星盤#ffd070', '震波#ffc060', '岩刺', '拳爆#ffd27a']), async run(C) {   // 後仰蓄力 → 重重砸地 → 岩刺一根根冒過去
        const { mon, tween, wait, HX, V } = C, b = body(C), x0 = mon.position.x; power(C, '星盤#ffd070', 0xffd27a, 700, 7); await tween(0.6, k => { b.rotation.z = -0.2 * k; mon.position.x = x0 + 0.5 * k; mon.position.y = 0.5 * k; }); C.monClip('attack'); await wait(160);
        await tween(0.16, k => { b.rotation.z = -0.2 + 0.4 * k; mon.position.x = x0 + 0.5 - 1.7 * k; mon.position.y = 0.5 * (1 - k); }); C.cam(-1.8, -0.5); C.sfx('命中', 1.4, 0.45); C.shake(1.3); C.hitStop(90); C.fl.rocks(new V(x0 - 1.6, 0.2, 0.5), 16, 7); roll(C, '震波#ffc060', x0 - 1.6, 7.5);
        for (let i = 0; i < 3; i++) { rise(C, '岩刺', x0 - 2.4 - i * (x0 - 2.4 - HX) / 3.2, 2 + i * 0.6, 0.5, 0.3); C.shake(0.5); await wait(100); } boom(C, '拳爆#ffd27a', 0xffd27a, 5, 1.9, 16);
        await wait(300); await tween(0.4, k => { b.rotation.z = 0.2 * (1 - k); mon.position.x = x0 - 1.2 * (1 - k); });
      } }],
    星焰獅王: [
      { key: 'roar', name: '咆哮衝擊波', imgs: I(['獅吼', '火環', '震波#ff9a40']), async run(C) {   // 吸氣 → 火焰獅頭怒吼著衝過去
        const { mon, tween, wait, V } = C, b = body(C), x0 = mon.position.x; C.monClip('attack'); power(C, '火環', 0xff8a30, 600, 6.6); await tween(0.55, k => { b.scale.setScalar(1 + 0.1 * Math.sin(k * Math.PI / 2)); b.rotation.z = -0.1 * k; }); b.scale.setScalar(1); b.rotation.z = 0; C.shake(0.9); C.sfx('命中', 1.2, 0.4); C.cam(-1.4, -0.4);
        const from = C.center(mon, 2).add(new V(-1, 0, 0.7)), to = chest(C, 1.5), at = from.clone(); C.fl.charge(at, 0xff9a30, 32, 0.62, 5); roll(C, '震波#ff9a40', x0 - 1, 6.5);
        await sp(C, '獅吼', from, 1.4, 0.6, (k, m) => { m.position.lerpVectors(from, to, k * k); at.copy(m.position); m.scale.setScalar(1.6 + 2.8 * k); }); boom(C, '獅吼', 0xffa040, 6, 1.5, 8, 1.6); await wait(420);
      } },
      { key: 'pounce', name: '烈焰飛撲', imgs: I(['火環', '三爪#ff9a40', '熔岩']), async run(C) {   // 全身著火撲過去 → 兩記火爪 → 腳下熔岩噴發
        const { mon, tween, wait, HX, V } = C, b = body(C), home = mon.userData.home ?? 3.1, x0 = mon.position.x, tx = C.contactX(-0.1); let fire = true; C.monClip('attack'); power(C, '火環', 0xff7a30, 450, 5.6); await tween(0.42, k => { mon.position.x = x0 + 0.7 * k; b.scale.y = 1 - 0.14 * k; }); b.scale.y = 1; C.cam(1.6, -0.6); C.sfx('揮劍', 1.2, 0.5);
        const f = sp(C, '火環', C.center(mon, 1.4), 3, 0.5, (k, m) => { m.position.set(mon.position.x + 0.3, 1.4 + mon.position.y, 0.5); m.scale.setScalar(fire ? 3.6 : 0.01); m.material.rotation = -k * 14; });
        await tween(0.4, k => { mon.position.x = x0 + 0.7 + (tx - x0 - 0.7) * k; mon.position.y = Math.sin(k * Math.PI) * 2.6; }); mon.position.y = 0; fire = false; C.shake(0.9); C.fl.rocks(new V(HX + 0.8, 0.2, 0.4), 10, 6);
        await claws(C, '三爪#ff9a40', 0xff9a40, 0xffb050); rise(C, '熔岩', HX + 0.1, 4.4); strike(C, 1.8, 1.3, 0xff8a30, 12); await wait(360); C.cam(0); await C.hopX(mon, home, 0.55, 2, 0.5); await f;
      } },
      { key: 'meteor', name: '星焰流星雨', imgs: I(['隕星', '火山', '獅吼', '法陣#ffb040']), async run(C) {   // 獅頭圖騰 → 四顆火流星 → 最後一顆巨大流星引爆火山
        const { mon, tween, wait, HX, V } = C; C.monClip('attack'); power(C, '獅吼', 0xffa040, 700, 6.6, 0); await tween(0.5, k => { mon.position.y = Math.sin(k * Math.PI) * 0.7; }); mon.position.y = 0; C.cam(-2, -0.4); mark(C, '法陣#ffb040', 1.5, 4); await wait(200);
        for (let i = 0; i < 5; i++) { const last = i === 4, to = new V(HX + (last ? 0.1 : [-1.4, 1.5, -0.5, 0.8][i]), last ? 1.1 : 0.6, last ? 0.6 : 0.2), from = to.clone().add(new V(5, 7.5, 0)), s = last ? 4.6 : 2.2;
          const f = sp(C, '隕星', from, s, last ? 0.42 : 0.34, (k, m) => { m.position.lerpVectors(from, to, k * k); m.material.rotation = -Math.PI / 2; }).then(() => { if (last) return; C.sfx('命中', 0.8, 0.9); C.spark(to, 0xffa040, 10, 7, 0.5, 0.45); C.fl.rocks(to, 4, 5); C.shake(0.5); }); if (last) await f; else await wait(150); }
        C.sfx('命中', 1.4, 0.45); rise(C, '火山', HX + 0.1, 5.4, 0.85); strike(C, 2, 1.5, 0xffa040, 16); await wait(650);
      } }],
    嵐羽鷹王: [
      { key: 'gale', name: '旋風羽刃', imgs: I(['砂旋#b8ecff', '羽環', '渦#9ae0ff']), async run(C) {   // 振翅捲起龍捲風，三圈羽刃跟著飛
        const { mon, tween, wait } = C, b = body(C), x0 = mon.position.x; power(C, '渦#9ae0ff', 0x9ae8ff, 600, 6.8, 8); await tween(0.55, k => { b.rotation.z = 0.15 * Math.sin(k * Math.PI * 2); b.scale.setScalar(1 + 0.06 * Math.sin(k * Math.PI * 2)); });
        C.sfx('揮劍', 1.1, 0.5); C.cam(-1.7, -0.3); const tw = tornado(C, '砂旋#b8ecff', 0x9ae8ff, x0 - 1); await discs(C, '羽環', 0x9ae8ff, x0 - 1, [2.4, 1, 1.7]); await wait(460); boom(C, '羽環', 0xbff0ff, 5.2, 1.4, 5); await tw;
      } },
      { key: 'dive', name: '俯衝雙爪', imgs: I(['鳳#9ae8ff', '三爪#9ae8ff', '星爆#9ae8ff', '羽環']), async run(C) {   // 飛高 → 化成光鷹俯衝 → 兩記巨爪
        const { mon, tween, wait } = C, b = body(C), x0 = mon.position.x, y0 = mon.position.y, cx = C.contactX(0.2); power(C, '羽環', 0x9ae8ff, 420, 5.6, 6); await tween(0.45, k => { mon.position.y = y0 + 4.5 * Math.sin(k * Math.PI / 2); mon.position.x = x0 + 1.2 * k; b.rotation.z = -0.3 * k; }); await wait(140); C.cam(1.6, -0.7); C.sfx('揮劍', 1.2, 0.55);
        sp(C, '鳳#9ae8ff', C.center(mon, 2), 4, 0.3, (k, m) => { m.position.set(mon.position.x - 0.7, mon.position.y + 1.8, 0.6); m.scale.setScalar(4.6); m.material.rotation = Math.PI + 0.6; m.material.opacity = fade(k, 0.6); });
        await tween(0.2, k => { mon.position.y = y0 + 4.5 * (1 - k); mon.position.x = x0 + 1.2 + (cx - x0 - 1.2) * k; b.rotation.z = -0.3 + 0.6 * k; }); C.dashFX(mon, 1);
        await claws(C, '三爪#9ae8ff', 0x9ae8ff, 0xc8f4ff); bu(C, '星爆#9ae8ff', chest(C), 4.6, 0.5); strike(C, 1.7, 1.2, 0x9ae8ff, 8); await wait(300); C.cam(0); await tween(0.5, k => { mon.position.x = cx + (x0 - cx) * k; mon.position.y = y0 + Math.sin(k * Math.PI) * 2; b.rotation.z = 0.3 * (1 - k); });
      } },
      { key: 'storm', name: '嵐羽裂空', imgs: I(['星河#9ae8ff', '新月#c8f4ff', '落雷#9ae8ff', '震波#7ce8ff']), async run(C) {   // 飛高蓄力 → 巨大風刃劃過去 → 天空劈下風雷
        const { mon, tween, wait, HX, V } = C, x0 = mon.position.x, y0 = mon.position.y; power(C, '星河#9ae8ff', 0x9ae8ff, 1000, 8, 5); await tween(0.6, k => { mon.position.y = y0 + 1.6 * k; }); await tween(0.4, k => { mon.position.x = x0 + Math.sin(k * 80) * 0.05; C.shake(0.2 + 0.3 * k); }); mon.position.x = x0; await wait(110); C.cam(-2, -0.5); C.sfx('命中', 1.3, 0.5);
        const from = C.center(mon, 2.2).add(new V(-0.8, 0, 0.7)), to = chest(C, 1.4), at = from.clone(); C.fl.charge(at, 0xc8f4ff, 34, 0.42, 5); roll(C, '震波#7ce8ff', x0 - 1, 7); await sp(C, '新月#c8f4ff', from, 3, 0.4, (k, m) => { m.position.lerpVectors(from, to, k * k); at.copy(m.position); m.scale.set(2.4 + 1.6 * k, 3.4 + 3 * k, 1); m.material.rotation = 1.3 + k * 0.8; });
        rise(C, '落雷#9ae8ff', HX + 0.1, 5.4); boom(C, '新月#c8f4ff', 0xc8f4ff, 5.6, 2, 14); await wait(480); await tween(0.4, k => { mon.position.y = y0 + 1.6 * (1 - k); });
      } }],
    雷霆龍王: [
      { key: 'bolt', name: '天雷擊', imgs: I(['雷球', '落雷', '法陣#ffe27a']), async run(C) {   // 腳下出現預告圖 → 三道雷一道比一道近
        const { mon, tween, wait, HX, ex } = C, b = body(C); power(C, '雷球', 0xffe27a, 650, 6.6, 2); mark(C, '法陣#ffe27a', 1.5, 3.4); await tween(0.62, k => { b.scale.setScalar(1 + 0.08 * k); b.rotation.z = -0.1 * k; }); b.scale.setScalar(1); C.cam(-1.7, -0.4);
        for (const x of [HX + 3, HX + 1.5]) { ex.boltHit?.(x, 0xffe27a, 0.36); C.shake(0.5); C.sfx('命中', 0.8, 1.1); await wait(180); } ex.boltHit?.(HX, 0xffe27a, 0.6); rise(C, '落雷', HX + 0.1, 5); C.sfx('命中', 1.2, 0.7); strike(C, 1.5, 1.2, 0xffe27a, 12); await tween(0.3, k => { b.rotation.z = -0.1 * (1 - k); }); await wait(260);
      } },
      { key: 'tail', name: '雷尾橫掃', imgs: I(['新月#c8a8ff', '衝盾#c8a8ff', '雷球#c8a8ff']), async run(C) {   // 帶著電光衝過來 → 轉一圈，尾巴畫出巨大弧光
        const { mon, tween, wait } = C, b = body(C), x0 = mon.position.x, cx = C.contactX(1); let hit = false; power(C, '雷球#c8a8ff', 0xc8a8ff, 420, 5.6, 3); await tween(0.38, k => { mon.position.x = x0 + 0.6 * k; b.scale.y = 1 - 0.1 * k; }); b.scale.y = 1; C.cam(1.2, -0.6); C.sfx('揮劍', 1.2, 0.5);
        sp(C, '衝盾#c8a8ff', C.center(mon, 1.6), 4, 0.3, (k, m) => { m.position.set(mon.position.x - 1.2, 1.6, 0.6); m.scale.setScalar(4.2); m.material.rotation = Math.PI; m.material.opacity = 0.8 * fade(k); }); await tween(0.26, k => { mon.position.x = x0 + 0.6 + (cx - x0 - 0.6) * k; }); C.dashFX(mon, 1);
        const p = chest(C); sp(C, '新月#c8a8ff', p, 4, 0.62, (k, m) => { const q = Math.min(1, k * 2.2); m.scale.setScalar(3.6 + 2.4 * q); m.material.rotation = 2.4 - 4.4 * q; m.material.opacity = fade(k, 0.5); });
        await tween(0.44, k => { b.rotation.y = Math.PI * 2 * k; if (k > 0.45 && !hit) { hit = true; C.fl.slash(p, 0.4, 0xe0c8ff, 2.8); boom(C, '雷球#c8a8ff', 0xc8a8ff, 4.8, 1.7, 9); } }); b.rotation.y = 0; if (!hit) strike(C, 1.7, 1.1, 0xc8a8ff); await wait(200); C.cam(0); await C.hopX(mon, x0, 0.5, 1, 1);
      } },
      { key: 'storm', name: '萬雷天降', imgs: I(['星河', '震波#a8e4ff', '落雷#c8e8ff', '渦#a090e0']), async run(C) {   // 飛起來召喚雷雲 → 雷一路打過來 → 最後一道巨雷
        const { mon, tween, wait, HX, V, ex } = C, x0 = mon.position.x, y0 = mon.position.y; power(C, '星河', 0xb890ff, 1100, 8.4, 5); sp(C, '渦#a090e0', new V(HX + 1.5, 6, -1), 1, 2.3, (k, m) => { const g = Math.min(1, k * 4); m.scale.set(9 * g, 3 * g, 1); m.material.opacity = 0.75 * fade(k, 0.8); });
        await tween(0.55, k => { mon.position.y = y0 + 1.7 * Math.sin(k * Math.PI / 2); }); await tween(0.45, k => { mon.position.x = x0 + Math.sin(k * 80) * 0.05; C.shake(0.2 + 0.4 * k); }); mon.position.x = x0; C.cam(-2.1, -0.5); roll(C, '震波#a8e4ff', x0 - 1, 7.5, 1);
        for (let i = 0; i < 4; i++) { ex.boltHit?.(x0 - 1.6 - i * (x0 - 1.6 - HX - 1) / 4, i % 2 ? 0xc0a0ff : 0xa8e4ff, 0.36, i % 2 ? -0.7 : 0.4); C.sfx('命中', 0.7, 1 + i * 0.1); C.shake(0.5); await wait(120); }
        ex.boltHit?.(HX, 0xffe27a, 0.8); C.sfx('命中', 1.4, 0.45); rise(C, '落雷#c8e8ff', HX + 0.1, 6.2, 0.9); C.flashRing(chest(C), 0xffffff, 3.4); strike(C, 2.1, 1.6, 0xa8e4ff, 16); await wait(480); await tween(0.4, k => { mon.position.y = y0 + 1.7 * (1 - k * k); }); C.shake(0.5);
      } }],
    星潮鯨皇: [
      { key: 'spout', name: '噴泉水柱', imgs: I(['泡泡', '水花', '渦#6ad0ff']), async run(C) {   // 頭上噴水 → 三道水柱一道比一道近
        const { mon, tween, wait, HX, V, ex } = C, b = body(C), x0 = mon.position.x; power(C, '泡泡', 0x9ae8ff, 650, 6.4, 0); ex.geyser?.(x0, 0xd8f8ff, 0.35, 6.5, 0.8, -0.2); mark(C, '渦#6ad0ff', 1.6, 4, -7); await tween(0.66, k => { b.rotation.z = -0.16 * k; b.scale.y = 1 - 0.08 * Math.sin(k * Math.PI); }); C.cam(-1.7, -0.4);
        for (let i = 0; i < 2; i++) { const x = HX + 3 - i * 1.5; ex.geyser?.(x, 0x9ae8ff, 0.65, 3.8, 0.7); sp(C, '水花', new V(x, 0.7, 0.5), 2, 0.45, (k, m) => { m.scale.setScalar(1.6 + k); m.material.opacity = fade(k); }); C.shake(0.4); C.sfx('命中', 0.7, 1.1); await wait(190); }
        ex.geyser?.(HX, 0x9ae8ff, 1, 6, 0.8); boom(C, '水花', 0xb8f0ff, 5, 1.5, 0, 1.1); await tween(0.3, k => { b.rotation.z = -0.16 * (1 - k); }); await wait(260);
      } },
      { key: 'fluke', name: '鯨尾拍浪', imgs: I(['水花', '震波#7ce0ff', '新月#a8ecff']), async run(C) {   // 跳起來重重拍下 → 浪花衝過去
        const { mon, tween, wait, HX, V, ex } = C, b = body(C), x0 = mon.position.x, y0 = mon.position.y, sx = x0 - 1.4; C.cam(-0.8, 0.8); C.fl.charge(() => C.center(mon, 1.6).add(new V(0, 0, 1.2)), 0x9ae8ff, 28, 0.6, 4);
        await tween(0.45, k => { mon.position.y = y0 + 2.6 * Math.sin(k * Math.PI / 2); mon.position.x = x0 - 0.8 * k; b.rotation.z = -0.5 * k; }); await wait(90); await tween(0.18, k => { mon.position.y = y0 + 2.6 * (1 - k * k); b.rotation.z = -0.5 + 0.7 * k; });
        C.shake(1.2); C.hitStop(80); C.sfx('命中', 1.4, 0.45); C.cam(-1.5, -0.4); sp(C, '水花', new V(sx, 1.6, 0.6), 2, 0.7, (k, m) => { m.scale.setScalar(3 + 3 * Math.min(1, k * 3)); m.material.opacity = fade(k, 0.4); }); roll(C, '震波#7ce0ff', sx, 6.5); C.fl.flash(new V(sx, 1, 1), 0x9ae8ff, 30, 0.5, 4);
        const wv = ex.waveMesh?.(3.4), put = f => { if (wv) f(wv); }; put(w => { w.scale.setScalar(0.42); w.position.set(sx - 0.8, 0, 0.4); C.scene.add(w); });
        await tween(0.42, k => { b.rotation.z = 0.2 * (1 - k); put(w => { w.position.x = sx - 0.8 + (HX + 0.7 - sx + 0.8) * k; w.scale.setScalar(0.42 + 0.14 * Math.sin(k * Math.PI)); }); });
        sp(C, '新月#a8ecff', chest(C), 4, 0.5, (k, m) => { m.scale.setScalar(3.4 + 1.6 * k); m.material.rotation = 1.8 - k * 2; m.material.opacity = fade(k, 0.4); }); boom(C, '水花', 0xb8f0ff, 4.6, 1.7, 3, 1.1);
        await tween(0.3, k => put(w => { w.position.x = HX + 0.7 - 2.6 * k; w.scale.y = 0.42 * (1 - k); w.material.opacity = 0.92 * (1 - k); })); put(w => { C.scene.remove(w); w.geometry.dispose(); w.material.dispose(); }); await tween(0.3, k => { mon.position.x = x0 - 0.8 * (1 - k); });
      } },
      { key: 'tide', name: '滔天星潮', imgs: I(['月環#fff0b8', '渦#6ad0ff', '水花', '星河#7ce0ff']), async run(C) {   // 滿月升起 → 整片大浪蓋過來 → 星潮炸開
        const { mon, tween, HX, ex } = C, b = body(C), x0 = mon.position.x, y0 = mon.position.y; power(C, '月環#fff0b8', 0xffeeb0, 1000, 7.6, 0); mark(C, '渦#6ad0ff', 2.2, 6, -9); await tween(0.6, k => { mon.position.y = y0 + 1.5 * Math.sin(k * Math.PI / 2); b.rotation.z = -0.2 * k; }); C.cam(-2, -0.3);
        const wv = ex.waveMesh?.(9), put = f => { if (wv) f(wv); }; put(w => { w.position.set(x0 + 5, -4, -1.6); C.scene.add(w); }); await tween(0.6, k => { put(w => { w.position.y = -4 * (1 - k); w.position.x = x0 + 5 - 1.6 * k; }); C.shake(0.2); });
        const wx = x0 + 3.4; let hit = false; await tween(0.72, k => { const X = wx + (HX - 1.6 - wx) * k * k * (3 - 2 * k); put(w => { w.position.x = X; w.rotation.z = 0.08 * Math.sin(k * Math.PI); });
          if (!hit && X < HX + 1.6) { hit = true; sp(C, '星河#7ce0ff', chest(C, 1.6), 3, 0.8, (q, m) => { m.scale.setScalar(3 + 4 * Math.min(1, q * 3)); m.material.rotation = q * 3; m.material.opacity = fade(q, 0.4); }); C.sfx('命中', 1.4, 0.45); boom(C, '水花', 0xffffff, 6, 2.1, 6, 1.4); } }); if (!hit) strike(C, 2, 1.4, 0x9ae8ff);
        await tween(0.45, k => put(w => { w.position.x = HX - 1.6 - 3.5 * k; w.position.y = -4 * k * k; w.material.opacity = 0.92 * (1 - k); })); put(w => { C.scene.remove(w); w.geometry.dispose(); w.material.dispose(); }); await tween(0.4, k => { mon.position.y = y0 + 1.5 * (1 - k * k); b.rotation.z = -0.2 * (1 - k); });
      } }],
  };
}
