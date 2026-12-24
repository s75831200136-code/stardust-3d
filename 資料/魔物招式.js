// 魔物專屬招式（v301，2026-12-24）：Kling 特效圖（黑底、加法混合）＋程式打擊感；4 隻遺跡魔物先試做
// - 各地圖的 戰鬥舞台3D.js 在魔物出手時呼叫 play(名字, C)；這裡沒有的魔物回傳 null，照舊用原本的招式
// - iPad 優先：每招同時最多 4 張特效圖（每張 1 次繪製），圖 512、只在遇到那隻魔物時載入
// - 傷害規則不變：每招只呼叫一次 C.onHit()
const DIR = new URL('../模型/魔物技能/', import.meta.url).href;
const IMG = {
  古像守衛: ['古像守衛_星紋震波', '古像守衛_石拳爆'],
  石紋甲蟲: ['石紋甲蟲_旋甲環', '石紋甲蟲_星甲爆'],
  遺跡幽燈: ['遺跡幽燈_幽火彈', '遺跡幽燈_幽火柱'],
  星砂蜥蜴: ['星砂蜥蜴_星砂爪', '星砂蜥蜴_星砂旋'],
};
const tex = {};
const DIM = { 古像守衛_星紋震波: 0x6f8f98, 星砂蜥蜴_星砂旋: 0x9a8468, 遺跡幽燈_幽火彈: 0xb8c8c4 };   // 太亮的圖壓暗，紋路才看得清楚
const getTex = (T, n) => tex[n] ||= (() => { const t = new T.TextureLoader().load(DIR + encodeURIComponent(n) + '.webp', x => { x.userData.ok = 1; }); t.colorSpace = T.SRGBColorSpace; return t; })();
export const has = name => !!IMG[name];
export function preload(name, THREE) { IMG[name]?.forEach(n => getTex(THREE, n)); }   // 戰鬥一開始先載，出招時不會頓一下

// 立著的特效圖（永遠面向鏡頭）；upd(k, 圖)，k 從 0 到 1
function sprite(C, n, pos, size, life, upd) {
  const T = C.THREE, m = new T.Sprite(new T.SpriteMaterial({ map: getTex(T, n), color: DIM[n] ?? 0xffffff, transparent: true, blending: T.AdditiveBlending, depthWrite: false }));
  m.position.copy(pos); m.scale.setScalar(size); C.scene.add(m);
  return new Promise(res => C.FX.push({ o: m, life, max: life, upd: k => upd(k, m), end: () => { m.material.dispose(); res(); } }));
}
// 平貼地面的特效圖
function ground(C, n, x, size, life, upd) {
  const T = C.THREE, m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: getTex(T, n), color: DIM[n] ?? 0xffffff, transparent: true, blending: T.AdditiveBlending, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, 0.07, 0); m.scale.setScalar(size); m.renderOrder = 5; C.scene.add(m);
  return new Promise(res => C.FX.push({ o: m, life, max: life, upd: k => upd(k, m), end: () => { m.material.dispose(); m.geometry.dispose(); res(); } }));
}
const burst = (C, n, pos, size, life = 0.42) => sprite(C, n, pos, size * 0.3, life, (k, m) => { m.scale.setScalar(size * (0.3 + 0.7 * (1 - (1 - k) ** 3))); m.material.opacity = k < 0.45 ? 1 : (1 - k) / 0.55; });
// 命中：勇者被打退、畫面震動、停格一下
function strike(C, pw, shake) { C.hurt(C.hero, -1, pw); C.onHit(); C.shake(shake); C.hitStop(Math.round(50 * pw)); }

const SK = {
  古像守衛: [
    { name: '星紋震波', async run(C) {   // 高高躍起 → 重重落地 → 星紋陣從腳下一路推到勇者腳邊
      const { mon, tween, wait, HX, V } = C, x0 = mon.position.x;
      await tween(0.25, k => { mon.scale.set(1 + 0.08 * k, 1 - 0.14 * k, 1 + 0.08 * k); });
      await tween(0.42, k => { mon.scale.setScalar(1); mon.position.y = Math.sin(k * Math.PI) * 2.1; });
      mon.position.y = 0; C.shake(0.9); C.sfx('命中', 1.2, 0.6); C.spark(new V(x0, 0.2, 0), 0xd9c9a0, 12, 5, 0.6, 0.5);
      ground(C, '古像守衛_星紋震波', x0, 2, 0.75, (k, m) => { m.position.x = x0 + (HX - x0) * Math.min(1, k / 0.6); m.scale.setScalar(2 + 3.4 * Math.min(1, k / 0.6)); m.rotation.z = k * 2.2; m.material.opacity = k < 0.65 ? 1 : (1 - k) / 0.35; });
      await wait(450); C.spark(C.center(C.hero, 0.4), 0x7ce8ff, 14, 6); strike(C, 1.6, 1.1); await wait(300);
    } },
    { name: '巨石拳', async run(C) {   // 大步走近 → 用骨架的出拳動作 → 拳頭打中的瞬間炸開
      const { mon, wait } = C, home = mon.userData.home ?? 3.1;
      await C.hopX(mon, C.contactX(0.3), 0.45, 2, 0.25); const d = C.monClip('attack') || 0.8;
      await wait(Math.min(700, d * 420)); C.sfx('命中', 1.2, 0.7);
      burst(C, '古像守衛_石拳爆', C.center(C.hero, 1.3).add(new C.V(0.3, 0, 0.6)), 3.6); strike(C, 1.7, 1.1);
      await wait(420); await C.hopX(mon, home, 0.6, 3, 0.25);
    } }],
  石紋甲蟲: [
    { name: '旋甲衝撞', async run(C) {   // 縮起來原地打轉 → 帶著旋甲環貼地衝過去 → 星形爆光 → 彈回來
      const { mon, tween, V } = C, b = mon.userData.body || mon, home = mon.userData.home ?? 3.1, x0 = mon.position.x, x1 = C.contactX();
      let on = true; const ring = sprite(C, '石紋甲蟲_旋甲環', C.center(mon, 0.9), 0.6, 1.02, (k, m) => { m.position.set(mon.position.x, 0.95 + mon.position.y, 0.5); m.scale.setScalar(on ? Math.min(3, 0.6 + k * 6) : 3 * (1 - k)); m.material.rotation = -k * 22; m.material.opacity = on ? 1 : Math.max(0, 1 - k) * 2; });
      await tween(0.5, k => { b.rotation.y = k * k * 14; b.scale.y = 1 - 0.15 * k; }); C.sfx('揮劍', 1, 0.7);
      let n = 0; await tween(0.26, k => { b.rotation.y = 14 + k * 12; mon.position.x = x0 + (x1 - x0) * k * k; if (++n % 5 === 0) C.dashFX(mon, 1); });
      on = false; b.rotation.y = 0; b.scale.y = 1; burst(C, '石紋甲蟲_星甲爆', C.center(C.hero, 1.1).add(new V(0.4, 0, 0.6)), 3.4); strike(C, 1.5, 0.9);
      await C.wait(160); await C.hopX(mon, home, 0.5, 1, 1.3); await ring;
    } }],
  遺跡幽燈: [
    { name: '幽火彈', async run(C) {   // 燈前聚火 → 幽火彈劃弧線飛過來
      const { V } = C, from = C.center(C.mon, 1.9).add(new V(-0.7, 0, 0.4)), to = C.center(C.hero, 1.3).add(new V(0.2, 0, 0.4));
      await sprite(C, '遺跡幽燈_幽火彈', from, 0.2, 0.45, (k, m) => { m.scale.setScalar(0.2 + 1.7 * k); m.material.rotation = k * 5; }); C.sfx('魔法', 0.8, 0.8);
      await sprite(C, '遺跡幽燈_幽火彈', from, 1.9, 0.5, (k, m) => { m.position.lerpVectors(from, to, k); m.position.y += Math.sin(k * Math.PI) * 1.5; m.material.rotation = 5 + k * 9; m.scale.setScalar(1.9 + 0.5 * k); });
      burst(C, '遺跡幽燈_幽火彈', to, 4); C.spark(to, 0x6affe0, 14, 7, 0.5, 0.5); strike(C, 1.4, 0.8); await C.wait(250);
    } },
    { name: '幽火柱', async run(C) {   // 燈火一亮 → 勇者腳下先冒小火苗 → 幽火柱沖天
      const { V, HX } = C; C.flashRing(C.center(C.mon, 1.9), 0x6affe0, 0.9); C.sfx('魔法', 0.7, 0.6);
      const at = (k, m, w, h) => { m.scale.set(w, h, 1); m.position.set(HX + 0.1, h * 0.46, 0.6); };
      await sprite(C, '遺跡幽燈_幽火柱', new V(HX, 0.4, 0.6), 1, 0.45, (k, m) => { at(k, m, 1.6, 0.5 + Math.sin(k * 20) * 0.15); m.material.opacity = 0.7; });
      const up = sprite(C, '遺跡幽燈_幽火柱', new V(HX, 1, 0.6), 1, 0.7, (k, m) => { const g = Math.min(1, k * 5); at(k, m, 2.6 + Math.sin(k * 40) * 0.12, 0.6 + 4 * g); m.material.opacity = k < 0.55 ? 1 : (1 - k) / 0.45; });
      C.sfx('魔法', 1, 1.1); await C.wait(110); strike(C, 1.5, 0.9); await up;
    } }],
  星砂蜥蜴: [
    { name: '星砂爪', async run(C) {   // 壓低身體 → 一瞬間撲到面前 → 兩記爪痕
      const { mon, tween, wait, V } = C, b = mon.userData.body, home = mon.userData.home ?? 3.1, x0 = mon.position.x, x1 = C.contactX();
      await tween(0.28, k => { mon.position.x = x0 + 0.5 * k; if (b) { b.scale.y = 1 - 0.18 * k; } }); if (b) b.scale.y = 1;
      await tween(0.2, k => { mon.position.x = x0 + 0.5 + (x1 - x0 - 0.5) * k; mon.position.y = Math.sin(k * Math.PI) * 1.1; }); mon.position.y = 0; C.dashFX(mon, 1);
      const hc = C.center(C.hero, 1.25).add(new V(0.2, 0, 0.6));
      const claw = (rot, s) => sprite(C, '星砂蜥蜴_星砂爪', hc, s, 0.36, (k, m) => { m.material.rotation = rot; m.scale.setScalar(s * (0.75 + 0.35 * Math.min(1, k * 4))); m.material.opacity = k < 0.35 ? 1 : (1 - k) / 0.65; });
      claw(0, 2.8); C.sfx('揮劍', 1, 1.1); C.hurt(C.hero, -1, 0.6); C.shake(0.4); await wait(170);
      claw(Math.PI / 2, 3.3); C.sfx('揮劍', 1, 0.9); strike(C, 1.4, 0.9);
      await wait(260); await C.hopX(mon, home, 0.45, 2, 0.4);
    } },
    { name: '星砂旋風', async run(C) {   // 原地甩尾 → 捲起星砂旋風，一路捲到勇者身上
      const { mon, tween, HX, V } = C, b = mon.userData.body, x0 = mon.position.x - 1;
      await tween(0.4, k => { if (b) b.rotation.y = Math.PI * 2 * k * k * (3 - 2 * k); }); if (b) b.rotation.y = 0; C.sfx('揮劍', 1, 0.6);
      const go = sprite(C, '星砂蜥蜴_星砂旋', new V(x0, 1.4, 0.5), 1, 1.05, (k, m) => { const q = Math.min(1, k / 0.6), h = 1.6 + 2 * q; m.position.set(x0 + (HX + 0.1 - x0) * q + Math.sin(k * 26) * 0.12, h * 0.47, 0.5); m.scale.set(h * (0.88 + 0.12 * Math.sin(k * 60)), h, 1); m.material.opacity = k < 0.72 ? 1 : (1 - k) / 0.28; });
      await C.wait(640); C.spark(C.center(C.hero, 1), 0xffd070, 14, 6, 0.5, 0.5); strike(C, 1.5, 0.9); await go;
    } }],
};
// 輪流出招；回傳 false＝這隻沒有專屬招式
export async function play(name, C) {
  const L = SK[name]; if (!L) return false;
  const U = C.mon.userData, i = (U.skN = (U.skN ?? -1) + 1) % L.length;
  C.V = C.THREE.Vector3; let hit = false; const cb = C.onHit; C.onHit = () => { if (!hit) { hit = true; cb?.(); } };
  U.busy = true; C.onName?.(L[i].name);
  const M = C.mon, y0 = M.position.y; try { await L[i].run(C); } catch (e) { console.error('魔物招式', e); }
  C.onHit(); M.position.y = y0; M.scale.setScalar(1); if (U.body) { U.body.rotation.set(0, 0, 0); U.body.scale.set(1, 1, 1); } U.busy = false; return true;
}
