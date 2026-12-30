// 魔物專屬招式（v301，2026-12-24）：Kling 特效圖（黑底、加法混合）＋程式打擊感；4 隻遺跡魔物先試做
// - 各地圖的 戰鬥舞台3D.js 在魔物出手時呼叫 play(名字, C)；這裡沒有的魔物回傳 null，照舊用原本的招式
// - iPad 優先：每招同時最多 4 張特效圖（每張 1 次繪製），圖 512、只在遇到那隻魔物時載入
// - 傷害規則不變：每招只呼叫一次 C.onHit()
import { make } from './魔物招式表.js'; import { makeNight } from './黑夜招式.js'; import { makeEclipse } from './月蝕招式.js';   // v324 其他 5 張地圖的魔物
import { makeBoss } from './首領招式表.js'; import { makeFinal } from './首領最終形態.js';   // v324 其他 5 張地圖的首領
const DIR = new URL('../模型/魔物技能/', import.meta.url).href;
const IMG = {
  古像守衛: ['古像守衛_星紋震波', '古像守衛_石拳爆'],
  石紋甲蟲: ['石紋甲蟲_旋甲環', '石紋甲蟲_星甲爆'],
  遺跡幽燈: ['遺跡幽燈_幽火彈', '遺跡幽燈_幽火柱'],
  星砂蜥蜴: ['星砂蜥蜴_星砂爪', '星砂蜥蜴_星砂旋'],
  星盤蝸牛: ['星盤蝸牛_星盤', '石紋甲蟲_星甲爆'], 壁畫狐: ['壁畫狐_彩尾'], 陶罐精: ['陶罐精_陶片爆'], 星角鹿: ['星角鹿_星月環', '形態/mage_t4_effect_金色流星'],   // v305
  星核巨像: ['古像守衛_石拳爆', '古像守衛_星紋震波', '形態/mage_t4_effect_金色流星', '形態/mage_t5_ult_effect_星河爆'],   // 首領（v303）：沿用現成的特效圖
};
const tex = {};
const DIM = { 古像守衛_星紋震波: 0x6f8f98, 星砂蜥蜴_星砂旋: 0x9a8468, 遺跡幽燈_幽火彈: 0xb8c8c4 };   // 太亮的圖壓暗，紋路才看得清楚
const urlOf = n => (n.startsWith('形態/') ? new URL('../模型/形態技能/', import.meta.url).href : DIR) + encodeURIComponent(n.replace('形態/', '')) + '.webp';
let RD = null, old = []; const ready = t => { if (t.userData.dead) return; t.userData.ok = 1; try { RD?.initTexture(t); } catch {} };   // 載好就先送進顯示卡，出招那一格不會頓
// 換色：圖名後面加 #色碼 → 把亮度轉成「黑→那個顏色→白」（載入時做一次；載好之前是全黑，加法混合看不見，不會閃）
function tinted(T, n, hex) {
  const S = 384, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d', { willReadFrequently: true }), t = new T.CanvasTexture(c), im = new Image(), C = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16));
  t.colorSpace = T.SRGBColorSpace; g.fillRect(0, 0, S, S);
  im.onload = () => { if (t.userData.dead) return; g.drawImage(im, 0, 0, S, S); const D = g.getImageData(0, 0, S, S), d = D.data;
    for (let i = 0; i < d.length; i += 4) { const v = Math.max(d[i], d[i + 1], d[i + 2]) * 0.75 + (d[i] + d[i + 1] + d[i + 2]) / 12, a = Math.min(1, v / 205), w = Math.max(0, (v - 205) / 70); for (let j = 0; j < 3; j++) d[i + j] = C[j] * a + (255 - C[j]) * w; }
    g.putImageData(D, 0, 0); t.needsUpdate = true; ready(t); };
  im.src = urlOf(n); return t;
}
const getTex = (T, n) => tex[n] ||= n.includes('#') ? tinted(T, ...n.split('#')) : (() => { const t = new T.TextureLoader().load(urlOf(n), ready); t.colorSpace = T.SRGBColorSpace; return t; })();
export const freshTex = (T, n) => n.includes('#') ? tinted(T, ...n.split('#')) : (() => { const t = new T.TextureLoader().load(urlOf(n), ready); t.colorSpace = T.SRGBColorSpace; return t; })();   // v456 寵物技能：自己一份，用完自己放掉
// 白天的戰場（星砂海岸）：發光疊加會洗成一片白，改成「亮的地方蓋住背景」，顏色才看得出來
export const solid = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <fog_fragment>', '#include <fog_fragment>\n vec3 q = gl_FragColor.rgb * gl_FragColor.a; gl_FragColor = vec4( q, min( 1.0, max( q.r, max( q.g, q.b ) ) * 1.15 ) );'); };
const mix = (C, o) => { if (C.day) { const T = C.THREE, m = o.material; m.blending = T.CustomBlending; m.blendSrc = T.OneFactor; m.blendDst = T.OneMinusSrcAlphaFactor; m.onBeforeCompile = solid; } return o; };
export const has = name => !!IMG[name];
export function preload(name, THREE, R) {   // 戰鬥一開始先載，出招時不會頓一下；上一隻魔物的圖用不到就放掉（iPad 記憶體）
  const L = IMG[name] || []; RD = R;
  // v429：放掉的圖做記號，還在下載的不會載完又塞回顯示卡；變身時畫面上還在用的，下次進來再放一次
  old.forEach(t => t.dispose()); old = []; for (const k in tex) if (!L.includes(k)) { const t = tex[k]; t.userData.dead = 1; t.dispose(); old.push(t); delete tex[k]; }
  L.forEach(n => getTex(THREE, n));
}

// 立著的特效圖（永遠面向鏡頭）；upd(k, 圖)，k 從 0 到 1
function sprite(C, n, pos, size, life, upd) {
  const T = C.THREE, m = mix(C, new T.Sprite(new T.SpriteMaterial({ map: getTex(T, n), color: DIM[n] ?? 0xffffff, transparent: true, blending: T.AdditiveBlending, depthWrite: false })));
  m.position.copy(pos); m.scale.setScalar(size); C.scene.add(m);
  return new Promise(res => C.FX.push({ o: m, life, max: life, upd: k => upd(k, m), end: () => { m.material.dispose(); res(); } }));
}
// 平貼地面的特效圖（形狀共用一片）
let PLANE = null;
function ground(C, n, x, size, life, upd) {
  const T = C.THREE, m = mix(C, new T.Mesh(PLANE ||= new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: getTex(T, n), color: DIM[n] ?? 0xffffff, transparent: true, blending: T.AdditiveBlending, depthWrite: false })));
  m.rotation.x = -Math.PI / 2; m.position.set(x, 0.07, 0); m.scale.setScalar(size); m.renderOrder = 5; C.scene.add(m);
  return new Promise(res => C.FX.push({ o: m, life, max: life, upd: k => upd(k, m), end: () => { m.material.dispose(); res(); } }));
}
const burst = (C, n, pos, size, life = 0.42) => sprite(C, n, pos, size * 0.3, life, (k, m) => { m.scale.setScalar(size * (0.3 + 0.7 * (1 - (1 - k) ** 3))); m.material.opacity = k < 0.45 ? 1 : (1 - k) / 0.55; });
// 命中：勇者被打退、畫面震動、停格一下
// v304：同時照亮勇者、噴碎石，再接一小段慢動作（col＝這招的光色）
function strike(C, pw, shake, col = 0xfff0c0, rocks = 6) { C.hurt(C.hero, -1, pw); C.onHit(); C.shake(shake); C.hitStop(Math.round(50 * pw)); C.slowmo(Math.round(50 * pw) + 150);
  const c = C.center(C.hero, 1.2); c.x += 0.5; c.z += 0.8; C.fl.flash(c, col, 13 * pw, 0.5, 3.6); C.fl.rocks(new C.V(C.HX + 0.3, 0.2, 0.4), rocks, 5); C.spark(c, col, 10, 8, 0.45, 0.4);
  if (C.fx) { const r = (C.boss ? 3.5 : 1.9) + Math.max(0, pw - 1.4) * (C.boss ? 1 : 1.3), el = C.fx.ctx?.el; C.fx.wave(c, col, r, { el }); C.fx.wave(new C.V(C.HX + 0.2, 0.1, 0), col, r * 0.95, { el }); if (!C.boss) C.fx.residue(c, el || 'star', C.fx.ctx?.col ?? col, 3, 0.9); } }   // v329：命中點一圈、地面一圈＋屬性殘留；首領用全尺寸
const NOFL = { flash() {}, charge() {}, slash() {}, rocks() {} };   // 還沒接光影的地圖

const SK = {
  古像守衛: [
    { name: '星紋震波', async run(C) {   // 高高躍起 → 重重落地 → 星紋陣從腳下一路推到勇者腳邊
      const { mon, tween, wait, HX, V } = C, x0 = mon.position.x;
      C.cam(1.8, 1.4); C.fl.charge(() => C.center(mon, 1.6).add(new V(0, 0, 0.9)), 0x7ce8ff, 14, 0.65, 2.6);
      await tween(0.25, k => { mon.scale.set(1 + 0.08 * k, 1 - 0.14 * k, 1 + 0.08 * k); });
      await tween(0.42, k => { mon.scale.setScalar(1); mon.position.y = Math.sin(k * Math.PI) * 2.1; });
      mon.position.y = 0; C.cam(-1.8); C.shake(0.9); C.sfx('命中', 1.2, 0.6); C.fl.rocks(new V(x0 - 0.4, 0.2, 0.5), 12, 6);
      { const T0 = performance.now(); C.fl.flash(() => new V(x0 + (HX - x0) * Math.min(1, (performance.now() - T0) / 450), 0.5, 0.3), 0x7ce8ff, 30, 0.8, 3.4); } C.spark(new V(x0, 0.2, 0), 0xd9c9a0, 12, 5, 0.6, 0.5);
      ground(C, '古像守衛_星紋震波', x0, 2, 0.75, (k, m) => { m.position.x = x0 + (HX - x0) * Math.min(1, k / 0.6); m.scale.setScalar(2 + 3.4 * Math.min(1, k / 0.6)); m.rotation.z = k * 2.2; m.material.opacity = k < 0.65 ? 1 : (1 - k) / 0.35; });
      await wait(450); C.spark(C.center(C.hero, 0.4), 0x7ce8ff, 14, 6); strike(C, 1.6, 1.1, 0x7ce8ff, 8); await wait(300);
    } },
    { name: '巨石拳', async run(C) {   // 大步走近 → 用骨架的出拳動作 → 拳頭打中的瞬間炸開
      const { mon, wait } = C, home = mon.userData.home ?? 3.1;
      C.cam(1.6, 0.2); await C.hopX(mon, C.contactX(0.3), 0.45, 2, 0.25); C.fl.charge(() => C.center(mon, 2.2).add(new C.V(-0.6, 0, 0.8)), 0xffb060, 14, 0.4, 1.8); const d = C.monClip('attack') || 0.8;
      await wait(Math.min(700, d * 420)); C.sfx('命中', 1.2, 0.7);
      C.cam(2.6, -0.8); C.fl.slash(C.center(C.hero, 1.5).add(new C.V(0.7, 0, 0.7)), 0.3, 0xffd090, 1.9);
      burst(C, '古像守衛_石拳爆', C.center(C.hero, 1.3).add(new C.V(0.3, 0, 0.6)), 3.6); strike(C, 1.7, 1.1, 0xffb060, 12);
      await wait(420); C.cam(0); await C.hopX(mon, home, 0.6, 3, 0.25);
    } }],
  石紋甲蟲: [
    { name: '旋甲衝撞', async run(C) {   // 縮起來原地打轉 → 帶著旋甲環貼地衝過去 → 星形爆光 → 彈回來
      const { mon, tween, V } = C, b = mon.userData.body || mon, home = mon.userData.home ?? 3.1, x0 = mon.position.x, x1 = C.contactX();
      C.cam(1.8, 1.4); C.fl.charge(() => C.center(mon, 0.9).add(new V(0, 0, 0.8)), 0x7ce8ff, 18, 0.8, 2.6); let on = true; const ring = sprite(C, '石紋甲蟲_旋甲環', C.center(mon, 0.9), 0.6, 1.02, (k, m) => { m.position.set(mon.position.x, 0.95 + mon.position.y, 0.5); m.scale.setScalar(on ? Math.min(3, 0.6 + k * 6) : 3 * (1 - k)); m.material.rotation = -k * 22; m.material.opacity = on ? 1 : Math.max(0, 1 - k) * 2; });
      await tween(0.5, k => { b.rotation.y = k * k * 14; b.scale.y = 1 - 0.15 * k; }); C.sfx('揮劍', 1, 0.7);
      C.cam(1.4, -0.6); let n = 0; await tween(0.26, k => { b.rotation.y = 14 + k * 12; mon.position.x = x0 + (x1 - x0) * k * k; if (++n % 5 === 0) C.dashFX(mon, 1); });
      on = false; b.rotation.y = 0; b.scale.y = 1; burst(C, '石紋甲蟲_星甲爆', C.center(C.hero, 1.1).add(new V(0.4, 0, 0.6)), 3.4); strike(C, 1.5, 0.9, 0x9ae8ff, 8);
      await C.wait(160); C.cam(0); await C.hopX(mon, home, 0.5, 1, 1.3); await ring;
    } }],
  遺跡幽燈: [
    { name: '幽火彈', async run(C) {   // 燈前聚火 → 幽火彈劃弧線飛過來
      const { V } = C, from = C.center(C.mon, 1.9).add(new V(-0.7, 0, 0.4)), to = C.center(C.hero, 1.3).add(new V(0.2, 0, 0.4));
      C.cam(1.8, 1.4); C.fl.charge(from, 0x6affe0, 20, 0.45, 2.4);
      await sprite(C, '遺跡幽燈_幽火彈', from, 0.2, 0.45, (k, m) => { m.scale.setScalar(0.2 + 1.7 * k); m.material.rotation = k * 5; }); C.sfx('魔法', 0.8, 0.8);
      C.cam(0.8, -0.4); const at = from.clone(); C.fl.charge(at, 0x6affe0, 24, 0.5, 3);
      await sprite(C, '遺跡幽燈_幽火彈', from, 1.9, 0.5, (k, m) => { m.position.lerpVectors(from, to, k); m.position.y += Math.sin(k * Math.PI) * 1.5; at.copy(m.position); m.material.rotation = 5 + k * 9; m.scale.setScalar(1.9 + 0.5 * k); });
      burst(C, '遺跡幽燈_幽火彈', to, 4); C.spark(to, 0x6affe0, 14, 7, 0.5, 0.5); strike(C, 1.4, 0.8, 0x6affe0, 5); await C.wait(250);
    } },
    { name: '幽火柱', async run(C) {   // 燈火一亮 → 勇者腳下先冒小火苗 → 幽火柱沖天
      const { V, HX } = C; C.cam(1.2, -0.6); C.fl.charge(new V(HX + 0.2, 0.7, 0.8), 0x6affe0, 16, 0.45, 2); C.flashRing(C.center(C.mon, 1.9), 0x6affe0, 0.9); C.sfx('魔法', 0.7, 0.6);
      const at = (k, m, w, h) => { m.scale.set(w, h, 1); m.position.set(HX + 0.1, h * 0.46, 0.6); };
      await sprite(C, '遺跡幽燈_幽火柱', new V(HX, 0.4, 0.6), 1, 0.45, (k, m) => { at(k, m, 1.6, 0.5 + Math.sin(k * 20) * 0.15); m.material.opacity = 0.7; });
      C.cam(-1.8); const up = sprite(C, '遺跡幽燈_幽火柱', new V(HX, 1, 0.6), 1, 0.7, (k, m) => { const g = Math.min(1, k * 5); at(k, m, 2.6 + Math.sin(k * 40) * 0.12, 0.6 + 4 * g); m.material.opacity = k < 0.55 ? 1 : (1 - k) / 0.45; });
      C.sfx('魔法', 1, 1.1); await C.wait(110); strike(C, 1.5, 0.9, 0x6affe0, 9); await up;
    } }],
  星砂蜥蜴: [
    { name: '星砂爪', async run(C) {   // 壓低身體 → 一瞬間撲到面前 → 兩記爪痕
      const { mon, tween, wait, V } = C, b = mon.userData.body, home = mon.userData.home ?? 3.1, x0 = mon.position.x, x1 = C.contactX();
      C.cam(1.6, 1.2); await tween(0.28, k => { mon.position.x = x0 + 0.5 * k; if (b) { b.scale.y = 1 - 0.18 * k; } }); if (b) b.scale.y = 1;
      C.cam(2.4, -0.8); await tween(0.2, k => { mon.position.x = x0 + 0.5 + (x1 - x0 - 0.5) * k; mon.position.y = Math.sin(k * Math.PI) * 1.1; }); mon.position.y = 0; C.dashFX(mon, 1);
      const hc = C.center(C.hero, 1.25).add(new V(0.2, 0, 0.6));
      const claw = (rot, s) => sprite(C, '星砂蜥蜴_星砂爪', hc, s, 0.36, (k, m) => { m.material.rotation = rot; m.scale.setScalar(s * (0.75 + 0.35 * Math.min(1, k * 4))); m.material.opacity = k < 0.35 ? 1 : (1 - k) / 0.65; });
      claw(0, 2.8); C.fl.slash(hc, 0.4, 0xffd070, 1.7); C.fl.flash(hc, 0xffd070, 20, 0.2, 2.6); C.sfx('揮劍', 1, 1.1); C.hurt(C.hero, -1, 0.6); C.shake(0.4); await wait(170);
      claw(Math.PI / 2, 3.3); C.fl.slash(hc, 2.4, 0xfff0b0, 2); C.sfx('揮劍', 1, 0.9); strike(C, 1.4, 0.9, 0xffd070, 6);
      await wait(260); C.cam(0); await C.hopX(mon, home, 0.45, 2, 0.4);
    } },
    { name: '星砂旋風', async run(C) {   // 原地甩尾 → 捲起星砂旋風，一路捲到勇者身上
      const { mon, tween, HX, V } = C, b = mon.userData.body, x0 = mon.position.x - 1;
      C.cam(1.6, 1.4); const at = new V(x0, 1, 0.8); C.fl.charge(at, 0xffd070, 12, 0.4, 2.2); await tween(0.4, k => { if (b) b.rotation.y = Math.PI * 2 * k * k * (3 - 2 * k); }); if (b) b.rotation.y = 0; C.sfx('揮劍', 1, 0.6);
      C.cam(-1.6); C.fl.charge(at, 0xffd070, 24, 0.63, 3.4); const go = sprite(C, '星砂蜥蜴_星砂旋', new V(x0, 1.4, 0.5), 1, 1.05, (k, m) => { const q = Math.min(1, k / 0.6), h = 1.6 + 2 * q; m.position.set(x0 + (HX + 0.1 - x0) * q + Math.sin(k * 26) * 0.12, h * 0.47, 0.5); at.x = m.position.x; m.scale.set(h * (0.88 + 0.12 * Math.sin(k * 60)), h, 1); m.material.opacity = k < 0.72 ? 1 : (1 - k) / 0.28; });
      await C.wait(640); C.spark(C.center(C.hero, 1), 0xffd070, 14, 6, 0.5, 0.5); strike(C, 1.5, 0.9, 0xffd070, 9); await go;
    } }],
  星盤蝸牛: [
    { name: '星盤光陣', async run(C) {   // 背上的星盤升起來轉 → 光陣鋪到勇者腳下 → 光柱爆開
      const { mon, wait, HX, V } = C, up = C.center(mon, 2.3).add(new V(-0.2, 0, 0.6)); C.cam(1.8, 1.3); C.sfx('魔法', 0.8, 0.7); C.fl.charge(up, 0xffd070, 20, 0.6, 2.8);
      await sprite(C, '星盤蝸牛_星盤', up, 0.4, 0.6, (k, m) => { m.scale.setScalar(0.4 + 1.9 * k); m.material.rotation = k * 4; m.material.opacity = k < 0.8 ? 1 : (1 - k) * 5; });
      C.cam(-1.6); const g = ground(C, '星盤蝸牛_星盤', HX, 0.6, 1.15, (k, m) => { m.scale.setScalar(0.6 + 3.8 * Math.min(1, k * 2.5)); m.rotation.z = -k * 5; m.material.opacity = k < 0.7 ? 1 : (1 - k) / 0.3; }); C.fl.charge(new V(HX, 0.5, 0.6), 0x7ce8ff, 18, 0.5, 2.4);
      await wait(620); C.sfx('魔法', 1, 1.1); burst(C, '石紋甲蟲_星甲爆', C.center(C.hero, 1.2).add(new V(0.2, 0, 0.6)), 3.6); C.spark(C.center(C.hero, 0.6), 0xffd070, 16, 7, 0.6, 0.5); strike(C, 1.4, 0.8, 0xffd070, 5); await g;
    } },
    { name: '星盤飛輪', async run(C) {   // 星盤像飛盤一樣貼地滾過去
      const { mon, V } = C, from = C.center(mon, 1.5).add(new V(-0.6, 0, 0.5)), to = C.center(C.hero, 1.2).add(new V(0.2, 0, 0.5)), at = from.clone(); C.cam(1.6, 1.2); C.fl.charge(at, 0xffd070, 22, 0.95, 3);
      await sprite(C, '星盤蝸牛_星盤', from, 0.3, 0.4, (k, m) => { m.scale.setScalar(0.3 + 1.7 * k); m.material.rotation = -k * 8; }); C.sfx('揮劍', 1, 0.7); C.cam(1, -0.6);
      await sprite(C, '星盤蝸牛_星盤', from, 2, 0.48, (k, m) => { m.position.lerpVectors(from, to, k * k); at.copy(m.position); m.material.rotation = -8 - k * 26; });
      burst(C, '星盤蝸牛_星盤', to, 4); strike(C, 1.5, 0.9, 0xffd070, 6); await C.wait(260);
    } }],
  壁畫狐: [
    { name: '彩尾橫掃', async run(C) {   // 壓低身體 → 撲過去轉一圈 → 尾巴的顏料畫出一道大弧
      const { mon, tween, wait, V } = C, b = mon.userData.body || mon, home = mon.userData.home ?? 3.1, x0 = mon.position.x, x1 = C.contactX(0.3);
      C.cam(1.7, 1.2); C.fl.charge(() => C.center(mon, 1.2).add(new V(0.6, 0, 0.6)), 0x7ce8ff, 16, 0.4, 2.4); await tween(0.3, k => { mon.position.x = x0 + 0.5 * k; b.scale.y = 1 - 0.16 * k; }); b.scale.y = 1;
      C.cam(2.2, -0.8); C.sfx('揮劍', 1, 0.8); await tween(0.24, k => { mon.position.x = x0 + 0.5 + (x1 - x0 - 0.5) * k; mon.position.y = Math.sin(k * Math.PI) * 1.2; }); mon.position.y = 0; C.dashFX(mon, 1);
      const hc = C.center(C.hero, 1.25).add(new V(0.3, 0, 0.6)); sprite(C, '壁畫狐_彩尾', hc, 3, 0.62, (k, m) => { const q = Math.min(1, k * 2.4); m.material.rotation = 2.4 - 3.6 * q; m.scale.setScalar(2.4 + 1.8 * q); m.material.opacity = k < 0.5 ? 1 : (1 - k) / 0.5; });
      await tween(0.2, k => { b.rotation.y = Math.PI * 2 * k; }); b.rotation.y = 0; C.fl.slash(hc, 0.5, 0x7ce8ff, 2.1); C.spark(hc, 0xffa070, 12, 7, 0.5, 0.5); strike(C, 1.5, 0.9, 0x7ce8ff, 5);
      await wait(260); C.cam(0); await C.hopX(mon, home, 0.45, 2, 0.4);
    } },
    { name: '畫筆旋風', async run(C) {   // 尾巴在空中畫圈，彩色顏料捲成一團飛過去
      const { mon, tween, V } = C, b = mon.userData.body || mon, from = C.center(mon, 1.6).add(new V(-0.7, 0, 0.5)), to = C.center(C.hero, 1.2).add(new V(0.2, 0, 0.5)), at = from.clone(); C.cam(1.7, 1.3); C.fl.charge(at, 0x7ce8ff, 20, 0.95, 2.8);
      const c = sprite(C, '壁畫狐_彩尾', from, 0.4, 0.42, (k, m) => { m.scale.setScalar(0.4 + 1.8 * k); m.material.rotation = k * 9; }); await tween(0.42, k => { b.rotation.y = Math.PI * 2 * k * k * (3 - 2 * k); }); b.rotation.y = 0; await c; C.sfx('魔法', 0.9, 1.1); C.cam(0.8, -0.5);
      await sprite(C, '壁畫狐_彩尾', from, 2.2, 0.5, (k, m) => { m.position.lerpVectors(from, to, k); m.position.y += Math.sin(k * Math.PI) * 0.9; at.copy(m.position); m.material.rotation = 9 + k * 18; });
      burst(C, '壁畫狐_彩尾', to, 4.2); C.spark(to, 0xffa070, 14, 7, 0.5, 0.5); strike(C, 1.4, 0.8, 0x7ce8ff, 4); await C.wait(260);
    } }],
  陶罐精: [
    { name: '陶罐頭錘', async run(C) {   // 助跑跳過去揮拳 → 陶片四散
      const { mon, wait, V } = C, home = mon.userData.home ?? 3.1; C.cam(1.6, 0.6); await C.hopX(mon, C.contactX(0.3), 0.5, 3, 0.45); const d = C.monClip('attack') || 0.7; await wait(Math.min(600, d * 400));
      C.cam(2.4, -0.8); C.sfx('命中', 1.1, 1.1); burst(C, '陶罐精_陶片爆', C.center(C.hero, 1.2).add(new V(0.3, 0, 0.6)), 3.6, 0.5); strike(C, 1.6, 1, 0xffb060, 10); await wait(380); C.cam(0); await C.hopX(mon, home, 0.55, 3, 0.35);
    } },
    { name: '爆裂陶罐', async run(C) {   // 跳起來丟出小陶罐，落地炸開
      const { mon, tween, HX, V } = C, from = C.center(mon, 2).add(new V(-0.4, 0, 0.5)), to = new V(HX + 0.2, 0.9, 0.6); C.cam(1.4, 1); C.monClip('attack'); await tween(0.3, k => { mon.position.y = Math.sin(k * Math.PI) * 0.8; }); mon.position.y = 0; C.sfx('揮劍', 1, 0.6);
      const at = from.clone(); C.fl.charge(at, 0xffb060, 16, 0.5, 2.2); await sprite(C, '陶罐精_陶片爆', from, 1.1, 0.5, (k, m) => { m.position.lerpVectors(from, to, k); m.position.y += Math.sin(k * Math.PI) * 2.2; at.copy(m.position); m.material.rotation = k * 12; });
      C.cam(-1.4); C.sfx('命中', 1.2, 0.8); burst(C, '陶罐精_陶片爆', to.clone().setY(1.2), 4.2, 0.55); strike(C, 1.6, 1.1, 0xffb060, 12); await C.wait(320);
    } }],
  星角鹿: [
    { name: '星月衝角', async run(C) {   // 角上聚起星月環 → 低頭衝刺 → 環在勇者身上炸開
      const { mon, tween, wait, V } = C, home = mon.userData.home ?? 3.1, x0 = mon.position.x, x1 = C.contactX(0.4), head = () => C.center(mon, 2.5).add(new V(-0.9, 0, 0.6)); C.cam(1.8, 1.4); C.sfx('魔法', 0.9, 1.2); C.fl.charge(head, 0x9ab8ff, 24, 0.95, 3);
      let on = true; const r = sprite(C, '星角鹿_星月環', head(), 0.4, 1.0, (k, m) => { m.position.copy(head()); m.scale.setScalar(on ? Math.min(2.6, 0.4 + k * 5) : 0.01); m.material.rotation = k * 9; });
      await tween(0.45, k => { mon.position.x = x0 + 0.6 * k; }); C.cam(2.2, -0.8); C.sfx('揮劍', 1, 0.7); let n = 0; await tween(0.28, k => { mon.position.x = x0 + 0.6 + (x1 - x0 - 0.6) * k * k; mon.position.y = Math.abs(Math.sin(k * Math.PI * 2)) * 0.5; if (++n % 5 === 0) C.dashFX(mon, 1); }); mon.position.y = 0;
      on = false; burst(C, '星角鹿_星月環', C.center(C.hero, 1.3).add(new V(0.3, 0, 0.6)), 4.6, 0.55); C.spark(C.center(C.hero, 1), 0xffe27a, 18, 8, 0.6, 0.5); strike(C, 1.7, 1.1, 0x9ab8ff, 7); await wait(300); C.cam(0); await C.hopX(mon, home, 0.55, 2, 0.6); await r;
    } },
    { name: '星月流光', async run(C) {   // 仰頭 → 天上張開星月環 → 三道流星落下
      const { mon, wait, tween, HX, V } = C, sky = new V(HX + 1.4, 4.2, 0.4); C.cam(-1.2); C.sfx('魔法', 0.9, 0.8); C.fl.charge(sky, 0x9ab8ff, 24, 1.3, 4);
      const ring = sprite(C, '星角鹿_星月環', sky, 0.5, 1.55, (k, m) => { m.scale.setScalar(0.5 + 3.2 * Math.min(1, k * 4)); m.material.rotation = k * 4; m.material.opacity = k < 0.8 ? 1 : (1 - k) * 5; }); await tween(0.45, k => { mon.position.y = Math.sin(k * Math.PI) * 0.6; }); mon.position.y = 0;
      for (let i = 0; i < 3; i++) { const to = new V(HX + [-0.7, 0.7, 0][i], 0.8, 0.6), last = i === 2; const f = sprite(C, '形態/mage_t4_effect_金色流星', sky, last ? 2.8 : 1.8, 0.34, (k, m) => { m.position.lerpVectors(sky, to, k * k); m.material.rotation = METEOR; }); const e = f.then(() => { C.spark(to, 0xffe27a, last ? 18 : 8, 6, 0.5, 0.45); if (last) { C.sfx('命中', 1, 0.8); strike(C, 1.7, 1.1, 0x9ab8ff, 7); } else C.shake(0.35); }); if (last) await e; else await wait(180); } await ring;
    } }],
  // 首領・星核巨像：由 bossAttack(kind) 指定招式（key）
  星核巨像: [
    { key: 'fist', name: '星石重拳', async run(C) {   // 踏地走近 → 高舉石拳 → 砸下去，拳光＋地面震波
      const { mon, wait, tween, HX } = C, home = mon.userData.home ?? 3.1;
      C.flashRing(C.center(mon, 2.6), 0x7ce8ff, 1.6); await C.hopX(mon, C.contactX(0.5), 0.6, 2, 0.35); C.shake(0.6);
      const d = C.monClip('attack') || 0.9; await tween(Math.min(0.45, d * 0.3), k => mon.scale.setScalar(1 + 0.08 * k)); mon.scale.setScalar(1); await wait(120);
      C.sfx('命中', 1.3, 0.55); burst(C, '古像守衛_石拳爆', C.center(C.hero, 1.2).add(new C.V(0.3, 0, 0.6)), 4.6);
      ground(C, '古像守衛_星紋震波', HX, 1.5, 0.6, (k, m) => { m.scale.setScalar(1.5 + 5 * k); m.material.opacity = 1 - k; }); C.spark(C.center(C.hero, 0.4), 0xd9c9a0, 16, 7, 0.6, 0.5); strike(C, 1.9, 1.3);
      await wait(420); await C.hopX(mon, home, 0.7, 3, 0.3);
    } },
    { key: 'rain', name: '落星雨', async run(C) {   // 胸口星核射向天空 → 三顆落星從右上方砸下來，最後一顆最大
      const { mon, wait, HX, V } = C, core = C.center(mon, 2.6); C.monClip('attack'); C.sfx('魔法', 0.9, 0.6);
      sprite(C, '形態/mage_t5_ult_effect_星河爆', core, 0.4, 0.6, (k, m) => { m.position.y = core.y + k * k * 7; m.scale.setScalar(0.4 + 1.2 * k); m.material.rotation = k * 6; }); await wait(520);
      for (let i = 0; i < 3; i++) { const big = i === 2, to = new V(HX + [-0.9, 0.8, 0][i], big ? 1.1 : 0.7, 0.6), from = to.clone().add(new V(5.5, 8, 0));
        const f = sprite(C, '形態/mage_t4_effect_金色流星', from, big ? 3.6 : 2.2, big ? 0.42 : 0.36, (k, m) => { m.position.lerpVectors(from, to, k * k); m.material.rotation = METEOR; });
        const end = f.then(() => { C.sfx('命中', 1, big ? 0.6 : 0.9); C.spark(to, big ? 0x7ce8ff : 0xffd070, big ? 20 : 9, 6, 0.5, 0.45); if (big) { burst(C, '形態/mage_t5_ult_effect_星河爆', to, 4.4, 0.5); strike(C, 1.7, 1.2); } else { C.hurt(C.hero, -1, 0.4); C.shake(0.5); } });
        if (big) await end; else await wait(230); }
      await wait(450);
    } },
    { key: 'nova', name: '星核爆發', async run(C) {   // 四面八方的光被吸進胸口 → 停一拍 → 巨大星爆一路炸到勇者面前
      const { mon, wait, tween, HX, V } = C, core = C.center(mon, 2.6).add(new V(-0.4, 0, 0.9)), b = mon.userData.body || mon; C.sfx('魔法', 1, 0.45);
      sprite(C, '形態/mage_t5_ult_effect_星河爆', core, 5, 1.0, (k, m) => { m.scale.setScalar(5 * (1 - k) + 0.7); m.material.rotation = -k * 9; m.material.opacity = 0.35 + 0.65 * k; });
      for (let i = 0; i < 3; i++) setTimeout(() => C.flashRing(core, 0x7ce8ff, 2.4 - i * 0.6), i * 260);
      await tween(0.95, k => { b.position.x = Math.sin(k * 90) * 0.05 * k; C.shake(0.2 + 0.4 * k); }); b.position.x = 0; await wait(130); C.monClip('attack');
      C.sfx('命中', 1.4, 0.45); const to = C.center(C.hero, 1.2);
      ground(C, '古像守衛_星紋震波', 3.1, 2, 0.7, (k, m) => { m.position.x = 3.1 + (HX - 3.1) * Math.min(1, k * 2); m.scale.setScalar(2 + 7 * k); m.material.opacity = 1 - k; });
      sprite(C, '形態/mage_t5_ult_effect_星河爆', core, 1, 0.75, (k, m) => { const q = Math.min(1, k * 2.6); m.position.lerpVectors(core, to, q); m.position.z = 0.8; m.scale.setScalar(1 + 6 * q); m.material.rotation = k * 3; m.material.opacity = k < 0.5 ? 1 : (1 - k) / 0.5; });
      await wait(280); C.flashRing(to, 0xffffff, 3.4); C.spark(to, 0x9ae8ff, 24, 9, 0.7, 0.6); strike(C, 2.1, 1.6); await wait(600);
    } }],
};
const BASE = make({ sprite, ground, burst, strike }); for (const [n, l] of Object.entries({ ...BASE, ...makeNight({ sprite, ground, burst, strike }, BASE), ...makeBoss({ sprite, ground, burst, strike }), ...makeFinal({ sprite, ground, burst, strike }), ...makeEclipse({ sprite, ground, burst, strike }) })) { SK[n] = l; IMG[n] = [...new Set(l.flatMap(q => q.imgs))]; }   // v324
const METEOR = 0;   // 流星圖的轉向（圖本身的飛行方向和「右上→左下」的差角）
// 輪流出招；回傳 false＝這隻沒有專屬招式
export async function play(name, C, key) {   // key＝指定哪一招（首領用）
  const L = SK[name]; if (!L) return false;
  const U = C.mon.userData, i = key ? Math.max(0, L.findIndex(q => q.key === key)) : (U.skN = (U.skN ?? -1) + 1) % L.length;
  C.V = C.THREE.Vector3; C.fl ||= NOFL; C.slowmo ||= () => {}; C.cam ||= () => {}; C.ex ||= {}; C.y0 = C.mon.position.y; let hit = false; const cb = C.onHit; C.onHit = () => { if (!hit) { hit = true; cb?.(); } };
  U.busy = true; C.onName?.(L[i].name);
  const M = C.mon, y0 = M.position.y; try { await L[i].run(C); } catch (e) { console.error('魔物招式', e); }
  C.onHit(); C.cam(0, 0); M.position.y = y0; M.scale.setScalar(1); if (U.body) { U.body.rotation.set(0, 0, 0); U.body.scale.set(1, 1, 1); } U.busy = false; return true;
}
