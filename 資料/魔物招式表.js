// 魔物招式表（v324，2026-12-24）：草原、森林、山谷、高原、海岸的魔物，每隻都有自己的招式名稱與特效（首領在 首領招式表.js）
// - 打法寫成 10 種「樣板」（下面的 P），每隻魔物只填：名稱、用哪些圖、顏色、節奏 → 同一份程式，不用每張地圖各寫一份
// - 圖名後面加 #色碼＝換色（載入時把圖轉成那個顏色），同一張圖可以變成很多種魔物的招式，不用另外下載
// - iPad 優先：每招同時最多 4～5 張特效圖（每張 1 次繪製）；火花、碎石、光暈都走 戰鬥光影.js 的合併繪製
// - 傷害規則不變：每招只算一次（多段攻擊只有最後一下扣血）
const F = '形態/';
const A = {   // 圖的簡稱
  三爪: '共用_三爪', 蒲公英: '共用_蒲公英', 蜂蜜: '共用_蜂蜜', 落葉環: '共用_落葉環', 岩刺: '共用_岩刺', 水花: '共用_水花', 泡泡: '共用_泡泡', 雷球: '共用_雷球', 羽環: '共用_羽環', 獅吼: '共用_獅吼', 音波: '共用_音波', 墨花: '共用_墨花', 珠貝: '共用_珠貝', 孢子: '共用_孢子', 彩虹: '共用_彩虹',
  震波: '古像守衛_星紋震波', 拳爆: '古像守衛_石拳爆', 星盤: '星盤蝸牛_星盤', 砂旋: '星砂蜥蜴_星砂旋', 月環: '星角鹿_星月環', 旋環: '石紋甲蟲_旋甲環', 星爆: '石紋甲蟲_星甲爆', 火彈: '遺跡幽燈_幽火彈', 火柱: '遺跡幽燈_幽火柱', 陶爆: '陶罐精_陶片爆',
  箭: F + 'archer_t3_effect_晨星貫穿箭', 鳳: F + 'archer_t4_ult_effect_星冠鳳凰箭', 針: F + 'assassin_t3_effect_晨星瞬步刺', 影輪: F + 'assassin_t3_ult_effect_晨星影襲', 月輪: F + 'assassin_t4_effect_星冠月輪斬', 新月: F + 'assassin_t4_ult_effect_星冠新月舞', 光爆: F + 'assassin_t5_effect_天璇千影殺', 月蝕: F + 'assassin_t5_ult_effect_天璇月影滅',
  火劍: F + 'berserker_t3_effect_晨星爆炎劈', 火環: F + 'berserker_t3_ult_effect_晨星烈焰旋', 熔岩: F + 'berserker_t4_effect_星冠熔岩震', 火山: F + 'berserker_t4_ult_effect_星冠火山崩', 地爆: F + 'knight_t2_effect_霧嶺震地錘', 光柱: F + 'knight_t3_ult_effect_晨星聖錘裁', 衝盾: F + 'knight_t4_effect_星冠聖盾衝鋒', 落雷: F + 'knight_t4_ult_effect_星冠雷霆錘',
  渦: F + 'mage_t2_ult_effect_霧嶺星霧陣', 法陣: F + 'mage_t3_effect_晨星法陣', 天光: F + 'mage_t3_ult_effect_晨星審判光', 隕星: F + 'mage_t4_ult_effect_星冠隕星墜', 星河: F + 'mage_t5_ult_effect_星河爆', 風環: F + 'sword_t2_ult_effect_霧嶺旋風斬', 光雨: F + 'sword_t4_ult_effect_星冠千星連斬',
};
const RIGHT = new Set(['箭', '針', '衝盾', '鳳']);   // 圖本身朝右的：飛向左邊的勇者要轉半圈
export const key = s => { const [n, c] = s.split('#'); return (A[n] || n) + (c ? '#' + c : ''); };
export const fade = (k, q = 0.6) => k < q ? 1 : (1 - k) / (1 - q);   // 前 q 段全亮，之後淡掉
export const chest = (C, y = 1.25) => C.center(C.hero, y).add(new C.V(0.25, 0, 0.65));   // 勇者身前
export const small = (C, p, col) => { C.hurt(C.hero, -1, 0.5); C.shake(0.35); C.spark(p, col, 8, 6, 0.45, 0.35); };   // 多段攻擊的前幾下（不扣血）

export function make({ sprite, ground, burst, strike }) {
  const sp = (C, n, ...a) => sprite(C, key(n), ...a), gr = (C, n, ...a) => ground(C, key(n), ...a), bu = (C, n, ...a) => burst(C, key(n), ...a);
  const mouth = (C, o) => C.center(C.mon, (C.mon.userData.T?.h || 2) * (o.my ?? 0.6)).add(new C.V(-0.7, 0, 0.6));
  // 稀有魔物：出招前背後先亮起一個大圖騰，鏡頭拉遠
  async function aura(C, o, col) {
    if (!o.aura) return; const { mon, V } = C, h = mon.userData.T?.h || 3, S = h * 1.75;
    C.cam(-0.6, 0.9); C.sfx('魔法', 0.9, 0.55); C.fl.charge(() => C.center(mon, h * 0.7).add(new V(-0.4, 0, 0.9)), col, 24, 0.55, 3.4);
    sp(C, o.aura, new V(mon.position.x + 0.2, h * 0.55 + mon.position.y, -0.9), 0.5, 1.05, (k, m) => { m.scale.setScalar(S * (1 - (1 - Math.min(1, k * 2.2)) ** 3)); m.material.rotation = o.still ? 0 : k * 2.4; m.material.opacity = 0.85 * fade(k, 0.7); });
    C.spark(C.center(mon, 0.5), col, 14, 4, 0.5, 0.7); C.shake(0.25); await C.wait(480);
  }
  const P = {
    // 衝撞／連爪：後縮 → 衝到面前 → n 下 → 跳回原位。fol＝衝刺時跟著身體的圖、img＝每一下的圖、end＝最後一下爆開的圖、punch＝用骨架的攻擊動作
    async dash(C, o, col) {
      const { mon, tween, wait, V } = C, b = mon.userData.body || mon, home = mon.userData.home ?? 3.1, x0 = mon.position.x, y0 = mon.position.y, x1 = C.contactX(o.gap ?? 0.15), wind = o.wind ?? 0.3; let on = true, f;
      C.cam(1.7, 1.2); C.fl.charge(() => C.center(mon, 1.1).add(new V(-0.3, 0, 0.8)), col, 16, wind + 0.25, 2.4);
      if (o.fol) f = sp(C, o.fol, C.center(mon, 1), 0.4, wind + 0.75, (k, m) => { m.position.set(mon.position.x - (o.lead ?? 0), 1 + mon.position.y, 0.5); m.scale.setScalar(on ? Math.min(o.fs || 2.8, 0.4 + k * 7) : 0.01); m.material.rotation = o.lead ? Math.PI : -k * 20; });
      await tween(wind, k => { mon.position.x = x0 + 0.55 * k; b.scale.y = 1 - 0.16 * k; if (o.spin) b.rotation.y = k * k * 12; else if (o.rear) b.rotation.z = -0.22 * k; }); b.scale.y = 1; b.rotation.z = 0;
      if (o.punch) { C.sfx('揮劍', 1, 0.7); await C.hopX(mon, x1, 0.42, 2, 0.35); const d = C.monClip('attack') || 0.7; await wait(Math.min(560, d * 400)); }
      else {
        C.cam(2.3, -0.8); C.sfx('揮劍', 1, 0.8); const X = mon.position.x;
        await tween(o.t || 0.22, k => { mon.position.x = X + (x1 - X) * (o.spin ? k * k : k); mon.position.y = y0 * (1 - 0.6 * k) + Math.sin(k * Math.PI) * (o.hop ?? 0.7); if (o.spin) b.rotation.y = 12 + k * 12; });
        if (o.spin) b.rotation.y = 0; C.dashFX(mon, 1);
      }
      on = false; const n = o.n || 1, p = chest(C);
      for (let i = 0; i < n; i++) {
        const last = i === n - 1;
        if (o.img) { const r = o.rots ? o.rots[i % o.rots.length] : i * 1.5, s = (o.s || 2.9) * (last ? 1.15 : 0.95); sp(C, o.img, p, s, 0.36, (k, m) => { m.material.rotation = r; m.scale.setScalar(s * (0.75 + 0.35 * Math.min(1, k * 4))); m.material.opacity = fade(k, 0.35); }); if (o.blade !== 0) C.fl.slash(p, 0.4 + i * 1.9, col, 1.7 + 0.2 * i); }
        if (!last) { C.sfx('揮劍', 1, 1.1 + i * 0.1); small(C, p, col); await wait(150); }
        else { C.sfx(o.heavy ? '命中' : '揮劍', 1.1, 0.8); if (o.end) bu(C, o.end, p, o.es || 3.6, 0.5); strike(C, o.pw || 1.5, o.sh || 0.9, col, o.rocks ?? 5); }
      }
      await wait(240); C.cam(0); mon.position.y = 0; await C.hopX(mon, home, 0.45, 2, 0.4); await f;
    },
    // 飛撲壓頂：壓扁 → 高跳 → 壓到勇者身上。mark＝勇者腳下的預告圖、ground＝落地攤開的圖
    async leap(C, o, col) {
      const { mon, tween, wait, HX, V } = C, b = mon.userData.body || mon, home = mon.userData.home ?? 3.1, x0 = mon.position.x, y0 = mon.position.y, x1 = HX + (o.gap ?? 0.9);
      C.cam(1.6, 1.2); C.fl.charge(() => C.center(mon, 0.9).add(new V(0, 0, 0.8)), col, 16, 0.35, 2.4);
      await tween(0.3, k => b.scale.set(1 + 0.22 * k, 1 - 0.28 * k, 1 + 0.22 * k)); if (o.clip) C.monClip('attack'); C.sfx('揮劍', 0.9, 0.6); C.cam(-1.2, -0.4);
      if (o.mark) gr(C, o.mark, HX, 0.5, 0.75, (k, m) => { m.scale.setScalar(0.6 + 3 * Math.min(1, k * 2)); m.rotation.z = k * 4; m.material.opacity = 0.75 * fade(k); });
      await tween(0.46, k => { const e = k * k * (3 - 2 * k), q = Math.sin(k * Math.PI); mon.position.x = x0 + (x1 - x0) * e; mon.position.y = y0 * (1 - k) + q * (o.hgt || 3); if (o.flip) b.rotation.z = Math.PI * 2 * e; b.scale.set(1 - 0.1 * q, 1 + 0.18 * q, 1 - 0.1 * q); });
      b.rotation.z = 0; mon.position.y = 0; b.scale.set(1.3, 0.66, 1.3);
      if (o.ground) gr(C, o.ground, HX + 0.3, 1, 0.6, (k, m) => { m.scale.setScalar(1 + 4.4 * (1 - (1 - k) ** 2)); m.material.opacity = fade(k, 0.4); });
      if (o.end) bu(C, o.end, chest(C, 1), o.es || 3.8, 0.5); C.sfx('命中', 1.1, 0.8); strike(C, o.pw || 1.6, o.sh || 1, col, o.rocks ?? 6);
      await tween(0.18, k => b.scale.set(1.3 - 0.3 * k, 0.66 + 0.34 * k, 1.3 - 0.3 * k)); await wait(120); C.cam(0); await C.hopX(mon, home, 0.55, 2, 0.5);
    },
    // 震地：抬起前腳／躍起 → 踩下 → 地面的圖一路推到勇者腳下（trail＝沿路冒出來的圖、up＝最後從勇者腳下冒出來的圖）
    async quake(C, o, col) {
      const { mon, tween, wait, HX, V } = C, b = mon.userData.body || mon, x0 = mon.position.x, y0 = mon.position.y, H = o.hgt ?? 0.5, R = o.tilt ?? 0.28;
      C.cam(1.7, 1.3); C.fl.charge(() => C.center(mon, 1).add(new V(-0.3, 0, 0.9)), col, 18, 0.5, 2.6); if (o.clip) C.monClip('attack');
      await tween(0.36, k => { const q = Math.sin(k * Math.PI / 2); b.rotation.z = -R * q; mon.position.y = y0 + H * q; }); await tween(0.1, k => { b.rotation.z = -R * (1 - k); mon.position.y = y0 + H * (1 - k); }); b.rotation.z = 0; mon.position.y = y0;
      C.cam(-1.5, -0.3); C.shake(0.8); C.sfx('命中', 1.2, 0.6); if (o.rocks !== 0) C.fl.rocks(new V(x0 - 0.6, 0.2, 0.5), 9, 5);
      { const T0 = performance.now(); C.fl.flash(() => new V(x0 + (HX - x0) * Math.min(1, (performance.now() - T0) / 420), 0.5, 0.4), col, 28, 0.7, 3.2); }
      gr(C, o.img, x0, 1.4, 0.7, (k, m) => { const q = Math.min(1, k / 0.6); m.position.x = x0 + (HX - x0) * q; m.scale.setScalar((o.s || 1) * (1.6 + 3 * q)); m.rotation.z = k * 2.2; m.material.opacity = fade(k, 0.65); });
      for (let i = 1; i < 4; i++) { await wait(100); if (!o.trail) continue; const h = 1.2 + i * 0.45; sp(C, o.trail, new V(x0 + (HX + 0.4 - x0) * i / 4, 0, 0.3), 1, 0.4, (k, m) => { const g = Math.min(1, k * 5); m.scale.set(h, h * g, 1); m.position.y = h * 0.45 * g; m.material.opacity = fade(k); }); C.shake(0.3); }
      await wait(100); if (o.up) sp(C, o.up, new V(HX + 0.1, 0.5, 0.65), 1, 0.6, (k, m) => { const g = Math.min(1, k * 6), s = o.us || 3.2; m.scale.set(s, s * g, 1); m.position.y = s * 0.45 * g; m.material.opacity = fade(k, 0.5); });
      C.spark(C.center(C.hero, 0.4), col, 12, 6); strike(C, o.pw || 1.5, o.sh || 1, col, o.rocks ?? 8); await wait(320);
    },
    // 飛彈：聚氣（chg）→ 飛過去（arc＝拋物線、n＝連發、rs＝自轉）→ 爆開（end）
    async orb(C, o, col) {
      const { V, tween, mon } = C, b = mon.userData.body || mon, from = mouth(C, o), n = o.n || 1, s = o.s || 2, at = from.clone(), dir = RIGHT.has(o.img.split('#')[0]), wind = 0.42, life = o.t || 0.44; if (o.clip) C.monClip('attack');
      C.cam(1.7, 1.3); C.fl.charge(at, col, 20, wind, 2.6); tween(wind, k => { b.rotation.z = -0.12 * Math.sin(k * Math.PI); if (o.twirl) b.rotation.y = Math.PI * 2 * k; });
      await sp(C, o.chg || o.img, from, 0.2, wind, (k, m) => { m.scale.setScalar(0.2 + s * 0.8 * k); m.material.rotation = dir && !o.chg ? Math.PI : k * 6; }); b.rotation.y = 0; C.cam(0.8, -0.4); let done;
      for (let i = 0; i < n; i++) {
        const last = i === n - 1, to = chest(C, 1.25 + (last ? 0 : [0.35, -0.4, 0.1][i % 3])), q = s * (last && n > 1 ? 1.3 : 1); C.sfx(o.snd || '魔法', 0.8, 0.8 + i * 0.12); if (last) C.fl.charge(at, col, 24, life, 3);
        const f = sp(C, o.img, from, q, life, (k, m) => { m.position.lerpVectors(from, to, o.arc ? k : k ** 1.4); m.position.y += Math.sin(k * Math.PI) * (o.arc ?? 0.3); if (last) at.copy(m.position); m.material.rotation = dir ? Math.PI : 6 + k * (o.rs ?? 10); })
          .then(() => { if (!last) return small(C, to, col); bu(C, o.end || o.img, to, o.es || 3.8, 0.5); C.spark(to, col, 14, 7, 0.5, 0.5); strike(C, o.pw || 1.4, o.sh || 0.85, col, o.rocks ?? 4); });
        if (last) done = f; else await C.wait(o.gap || 150);
      }
      await done; await C.wait(260);
    },
    // 光柱：勇者腳下先亮起預告圖（mark）→ 光柱沖天；march＝先從魔物那邊一根一根打過來
    async pillar(C, o, col) {
      const { V, HX, wait, mon, tween } = C, x0 = mon.position.x, b = mon.userData.body || mon, w = o.w || 2.6, h = o.h || 4.6; C.cam(1.2, -0.6); C.sfx('魔法', 0.8, 0.6); if (o.clip) C.monClip('attack');
      C.fl.charge(new V(HX + 0.2, 0.7, 0.8), col, 18, 0.5, 2.4); tween(0.4, k => { const q = Math.sin(k * Math.PI); mon.position.y = C.y0 + q * 0.45; b.rotation.z = -0.1 * q; });
      const one = (x, W, H, life) => sp(C, o.img, new V(x, 1, 0.6), 1, life, (k, m) => { const g = 0.4 + H * Math.min(1, k * 6); m.scale.set(W * (1 + 0.05 * Math.sin(k * 40)), g, 1); m.position.y = g * (o.cy ?? 0.46); m.material.opacity = fade(k, 0.55); });
      if (o.mark) gr(C, o.mark, HX, 0.6, o.march ? 1.25 : 1.05, (k, m) => { m.scale.setScalar(0.6 + (o.ms || 3.4) * Math.min(1, k * 2.4)); m.rotation.z = k * 4; m.material.opacity = 0.8 * fade(k, 0.75); }); await wait(420); C.cam(-1.7);
      for (let i = 0; i < (o.march || 0); i++) { one(x0 - 1.4 - i * (x0 - 1.4 - HX - 1.1) / o.march, w * 0.62, h * 0.6, 0.42); C.sfx('魔法', 0.7, 0.9 + i * 0.12); C.shake(0.35); await wait(130); }
      const up = one(HX + 0.1, w, h, 0.7); C.sfx('魔法', 1, 1.1); await wait(100); if (o.end) bu(C, o.end, chest(C, 1), o.es || 3.6, 0.5); C.spark(C.center(C.hero, 0.5), col, 14, 7, 0.55, 0.5); strike(C, o.pw || 1.5, o.sh || 1, col, o.rocks ?? 6); await up;
    },
    // 從天而降：天上張開 sky 圖 → n 顆落下，最後一顆最大
    async rain(C, o, col) {
      const { mon, wait, tween, HX, V } = C, sky = new V(HX + 1.6, 4.4, 0.4), n = o.n || 3, S = o.ss || 3.2; C.cam(-1.2); C.sfx('魔法', 0.9, 0.8); if (o.clip) C.monClip('attack'); C.fl.charge(sky, col, 22, 0.9, 3.6); let r;
      if (o.sky) r = sp(C, o.sky, sky, 0.5, 0.75 + n * 0.2, (k, m) => { const g = S * Math.min(1, k * 4); m.scale.set(g, g * (o.sq || 0.7), 1); m.material.rotation = o.sq === 1 ? k * 4 : 0; m.material.opacity = fade(k, 0.8); });
      await tween(0.42, k => { mon.position.y = C.y0 + Math.sin(k * Math.PI) * 0.6; });
      for (let i = 0; i < n; i++) {
        const last = i === n - 1, to = new V(HX + (last ? 0.1 : [-0.8, 0.8, -0.3, 0.5][i % 4]), last ? 1 : 0.7, 0.6), fr = o.slant ? to.clone().add(new V(o.slant, 7, 0)) : sky.clone().add(new V(last ? 0 : [-0.7, 0.7, 0.2, -0.3][i % 4], 0, 0)), s = (o.s || 1.7) * (last ? 1.6 : 1);
        const f = sp(C, o.img, fr, s, last ? 0.38 : 0.32, (k, m) => { m.position.lerpVectors(fr, to, k * k); m.material.rotation = k * (o.rs || 0) + (o.rs ? i : 0); })
          .then(() => { if (!last) return small(C, to, col); C.sfx('命中', 1, 0.8); bu(C, o.end || o.img, to, o.es || 4, 0.5); C.spark(to, col, 16, 7, 0.5, 0.5); strike(C, o.pw || 1.6, o.sh || 1, col, o.rocks ?? 6); });
        if (last) await f; else await wait(170);
      }
      await r; await wait(150);
    },
    // 音波／浪：n 圈越來越大的圖推過去
    async wave(C, o, col) {
      const { mon, tween } = C, b = mon.userData.body || mon, from = mouth(C, o), n = o.n || 3, s = o.s || 2.4, at = from.clone(); if (o.clip) C.monClip('attack'); C.cam(1.7, 1.2); C.sfx('魔法', 0.9, 0.7); C.fl.charge(from, col, 22, 0.4, 2.6);
      await tween(0.4, k => { const q = Math.sin(k * Math.PI); b.scale.setScalar(1 + 0.08 * q); b.rotation.z = -0.15 * q; }); C.cam(-0.6, -0.3); let done;
      for (let i = 0; i < n; i++) {
        const last = i === n - 1, to = chest(C), q = s * (last ? 1.35 : 1); if (last) C.fl.charge(at, col, 24, 0.5, 3.4); C.sfx('魔法', 0.7, 1 + i * 0.15);
        const f = sp(C, o.img, from, 0.5, 0.5, (k, m) => { m.position.lerpVectors(from, to, k); if (last) at.copy(m.position); m.scale.set((0.5 + q * k) * (o.thin || 0.75), 0.5 + q * k, 1); m.material.rotation = k * (o.rs || 0); m.material.opacity = 0.55 + 0.45 * k; })
          .then(() => { if (!last) return small(C, to, col); bu(C, o.end || o.img, to, o.es || 3.8, 0.45); strike(C, o.pw || 1.4, o.sh || 0.85, col, o.rocks ?? 4); });
        if (last) done = f; else await C.wait(150);
      }
      await done; await C.wait(260);
    },
    // 旋風：立著的圖一路捲過去（in＝風裡面轉的圖）
    async twist(C, o, col) {
      const { mon, tween, HX, V } = C, b = mon.userData.body || mon, x0 = mon.position.x - 1, y0 = mon.position.y, at = new V(x0, 1, 0.8), H = o.h || 3.6; C.cam(1.6, 1.3); C.fl.charge(at, col, 14, 0.4, 2.2);
      await tween(0.4, k => { b.rotation.y = Math.PI * 2 * k * k * (3 - 2 * k); mon.position.y = y0 + Math.sin(k * Math.PI) * 0.3; }); b.rotation.y = 0; C.sfx('揮劍', 1, 0.6); C.cam(-1.6); C.fl.charge(at, col, 24, 0.63, 3.4);
      const go = sp(C, o.img, new V(x0, 1.4, 0.5), 1, 1.05, (k, m) => { const q = Math.min(1, k / 0.6), h = 1.6 + (H - 1.6) * q; m.position.set(x0 + (HX + 0.1 - x0) * q + Math.sin(k * 26) * 0.12, h * 0.47, 0.5); at.x = m.position.x; m.scale.set(h * 0.9 * (1 + 0.1 * Math.sin(k * 60)), h, 1); m.material.opacity = fade(k, 0.72); });
      if (o.in) sp(C, o.in, new V(x0, 1.2, 0.7), 1, 0.65, (k, m) => { m.position.set(x0 + (HX + 0.1 - x0) * k, 1.3, 0.7); m.scale.setScalar(1.2 + k); m.material.rotation = -k * 14; });
      await C.wait(640); if (o.end) bu(C, o.end, chest(C), o.es || 3.6, 0.5); C.spark(C.center(C.hero, 1), col, 14, 6, 0.5, 0.5); strike(C, o.pw || 1.5, o.sh || 0.9, col, o.rocks ?? 6); await go;
    },
    // 影子突襲：原地化成漩渦消失 → 從勇者面前的漩渦衝出來
    async blink(C, o, col) {
      const { mon, tween, wait, V } = C, b = mon.userData.body || mon, home = mon.userData.home ?? 3.1, x1 = C.contactX(0.2), v = x => sp(C, o.img, new V(x, 1.2, 0.5), 0.4, 0.42, (k, m) => { m.scale.setScalar(3 * Math.sin(Math.min(1, k * 1.3) * Math.PI / 2)); m.material.rotation = k * 9; m.material.opacity = fade(k); });
      const bs = b.scale.x; C.cam(1.8, 1.2); C.sfx('魔法', 0.8, 0.5); C.fl.charge(() => C.center(mon, 1).add(new V(0, 0, 0.8)), col, 18, 0.35, 2.6); v(mon.position.x); await tween(0.22, k => b.scale.setScalar(bs * Math.max(0.02, 1 - k)));
      mon.position.x = x1; C.cam(2.3, -0.9); v(x1 + 0.2); await tween(0.2, k => b.scale.setScalar(bs * Math.max(0.02, k))); b.scale.setScalar(bs);
      const p = chest(C); bu(C, o.end, p, o.es || 3.6, 0.42); C.fl.slash(p, 0.5, col, 2); C.sfx('揮劍', 1.1, 0.8); strike(C, o.pw || 1.5, 0.9, col, 4); await wait(260); C.cam(0); await C.hopX(mon, home, 0.45, 2, 0.4);
    },
  };
  const mv = (name, p, o) => ({ name, imgs: [o.img, o.end, o.fol, o.mark, o.ground, o.trail, o.up, o.chg, o.sky, o.in, o.aura].filter(Boolean).map(key), async run(C) { await aura(C, o, o.c); await P[p](C, o, o.c); } });

  return {
    // ════ 晨星草原 ════
    草露史萊姆: [mv('露珠壓頂', 'leap', { c: 0x2ee6a8, ground: '地爆#2ee6a8', end: '水花#2ee6a8' }), mv('露水彈', 'orb', { c: 0x2ee6a8, img: '泡泡#2ee6a8', end: '水花#2ee6a8', arc: 1.8, s: 1.7, rs: 3 })],
    星粉蛾: [mv('星粉風暴', 'twist', { c: 0xffb8e8, img: '砂旋#ff8ad4', in: '蒲公英#ff8ad4', end: '蒲公英#ff8ad4' }), mv('幻粉花陣', 'pillar', { c: 0xffb8e8, mark: '蒲公英#ff8ad4', img: '天光#ff90d8', end: '蒲公英#ff8ad4', w: 2.4 })],
    湖光泡泡魚: [mv('泡泡三連彈', 'orb', { c: 0x8af0ff, img: '泡泡', end: '水花', n: 3, s: 1.3, arc: 0.9, rs: 2 }), mv('湖水噴泉', 'pillar', { c: 0x6ae0ff, mark: '渦#5ac8ff', img: '火柱#8ae8ff', end: '水花', march: 2 })],
    麥田影貓: [mv('麥影連爪', 'dash', { c: 0xffc84a, img: '三爪#ffc84a', n: 2, hop: 1 }), mv('金麥旋身', 'dash', { c: 0xffd060, fol: '落葉環#ffd060', spin: true, wind: 0.42, end: '星爆#ffd870', hop: 0.3 })],
    風鈴雀: [mv('風鈴音波', 'wave', { c: 0x9ad8ff, img: '音波#8ad0ff' }), mv('羽刃迴旋', 'orb', { c: 0xbfe8ff, img: '羽環', s: 2, rs: 26, arc: 1, twirl: true })],
    符紋石偶: [mv('符紋重拳', 'dash', { c: 0x5affd8, punch: true, end: '拳爆#5affd8', rocks: 11, pw: 1.7, gap: 0.3, heavy: true }), mv('符紋地陣', 'quake', { c: 0x5affd8, img: '震波#5affd8', up: '光柱#5affd8', hgt: 1.8, tilt: 0.05 })],
    蒲公英綿羊: [mv('絨毛衝撞', 'dash', { c: 0xfff2b0, spin: true, wind: 0.45, fol: '旋環#fff2b0', end: '蒲公英', es: 4 }), mv('蒲公英飄雨', 'rain', { c: 0xfff2c8, sky: '渦#fff0b8', img: '蒲公英', n: 4, s: 1.2, rs: 5, rocks: 0 })],
    跳跳蘿蔔: [mv('蘿蔔飛踢', 'leap', { c: 0xff8ab8, clip: true, flip: true, mark: '法陣#ff8ab8', end: '星爆#ff9ac4', ground: '地爆#ffb0d0' }), mv('破土蘿蔔陣', 'quake', { c: 0xff9a5a, img: '地爆#e8b080', trail: '岩刺#ff9a4a', up: '岩刺#ff8a3a', hgt: 0.9, tilt: 0.1 })],
    蜜糖蜂: [mv('蜂蜜炸彈', 'orb', { c: 0xffb830, img: '蜂蜜', arc: 2.1, s: 1.6, rs: 4, es: 4 }), mv('蜂針突刺', 'dash', { c: 0xffd84a, fol: '針#ffd84a', lead: 0.9, fs: 2.6, wind: 0.36, end: '光爆#ffd84a', hop: 0, t: 0.16 })],
    晨曦小馬: [mv('彩虹奔馳', 'dash', { c: 0xffb0d8, aura: '彩虹', still: true, fol: '光雨#ffc0e8', fs: 3, wind: 0.4, end: '彩虹', es: 4.8, hop: 1.1, pw: 1.7, t: 0.28 }), mv('晨曦天光', 'pillar', { c: 0xffd8a0, aura: '星盤#ffd0a0', mark: '法陣#ffd890', img: '天光#ffe0b0', end: '光雨#ffd890', w: 3.4, h: 5.6, pw: 1.7 })],
    // ════ 迷霧森林 ════
    裂影狼: [mv('裂影三連爪', 'dash', { c: 0xb07cff, img: '三爪#b07cff', n: 3, hop: 0.6 }), mv('暗影突襲', 'blink', { c: 0xb07cff, img: '影輪', end: '三爪#c89aff' })],
    岩甲龜: [mv('岩甲震地', 'quake', { c: 0xffb45a, img: '地爆#ffb45a', trail: '岩刺', up: '岩刺' }), mv('滾石衝撞', 'dash', { c: 0xffa04a, spin: true, wind: 0.5, fol: '旋環#ffb45a', end: '陶爆', rocks: 12, pw: 1.6, hop: 0.2, heavy: true })],
    疾風翼獸: [mv('三連風刃', 'orb', { c: 0x7ce8ff, img: '新月#8aecff', n: 3, s: 1.5, rs: 22, gap: 130 }), mv('疾風龍捲', 'twist', { c: 0x7ce8ff, img: '砂旋#9af0ff', end: '羽環' })],
    裂晶算獸: [mv('晶刺連射', 'orb', { c: 0xc08cff, img: '箭#c08cff', chg: '法陣#c08cff', n: 4, s: 2, gap: 110, my: 0.95, end: '星爆#c89aff' }), mv('晶簇爆發', 'quake', { c: 0xc08cff, img: '震波#b07cff', trail: '岩刺#c08cff', up: '岩刺#d0a0ff', hgt: 0.8 })],
    墨焰詩魄: [mv('墨焰彈', 'orb', { c: 0xff7a3a, img: '火彈#ff7a3a', end: '墨花#ff5a3a', arc: 1.8, s: 2 }), mv('詩火燎原', 'pillar', { c: 0xff7a3a, mark: '火環', img: '火劍', march: 3, w: 3, h: 4.4 })],
    幻音翼龍: [mv('幻音波', 'wave', { c: 0xff8ad8, img: '音波' }), mv('迴音漩渦', 'pillar', { c: 0xff8ad8, mark: '渦#ff8ad8', ms: 4.6, img: '天光#ff9ae0', end: '音波', w: 2.6 })],
    菇菇武士: [mv('菇菇重拳', 'dash', { c: 0xff6a50, punch: true, end: '孢子', es: 4, rocks: 6, gap: 0.3, heavy: true }), mv('孢子爆彈', 'orb', { c: 0xff7a5a, clip: true, img: '孢子', arc: 2.2, s: 1.5, rs: 5, es: 4.6 })],
    苔背野豬: [mv('苔原衝撞', 'dash', { c: 0x9ad860, rear: true, wind: 0.42, fol: '衝盾#9ad860', lead: 0.8, fs: 3, end: '落葉環', rocks: 9, heavy: true, hop: 0.2, pw: 1.6 }), mv('翻土獠牙', 'quake', { c: 0xb8d060, img: '地爆#a8c060', trail: '岩刺#a8b060', up: '岩刺' })],
    霧燈貓頭鷹: [mv('霧燈光束', 'pillar', { c: 0xffd86a, mark: '星盤', img: '天光#ffd86a', w: 2.8, h: 5 }), mv('夜霧迴旋', 'wave', { c: 0xffe0a0, img: '風環#ffe0a0', n: 2, s: 3, rs: 5, end: '光爆#ffd86a' })],
    // ── 黑夜森林（v419）：第一招在 黑夜招式.js，這裡是第二招 ──
    夜影狼: [mv('暗影突襲', 'blink', { c: 0xb890ff, img: '影輪#b890ff', end: '三爪#c8a8ff' })],
    夜光菇武士: [mv('夜光重拳', 'dash', { c: 0x4affd0, punch: true, end: '孢子#5affd8', es: 4, rocks: 6, gap: 0.3, heavy: true })],
    星夜算獸: [mv('星晶連射', 'orb', { c: 0x7cb8ff, img: '箭#8cc4ff', chg: '法陣#7cb8ff', n: 4, s: 2, gap: 110, my: 0.95, end: '星爆#8cc8ff' })],
    月燈貓頭鷹: [mv('月羽迴旋', 'wave', { c: 0xdce8ff, img: '風環#dce8ff', n: 2, s: 3, rs: 5, end: '羽環#e8f0ff' })],
    曇花精靈: [mv('花瓣輕舞', 'twist', { c: 0xf0e0ff, img: '羽環#e8d8ff', in: '蒲公英#ffe8b0', end: '月環#f0e0ff' })],
    月影豹: [mv('月牙連斬', 'dash', { c: 0xb8a0ff, aura: '月環', still: true, img: '新月#b8a0ff', n: 3, rots: [0.4, 2.2, -0.6], s: 3.2, end: '月環', es: 4.6, pw: 1.7 }), mv('月蝕領域', 'rain', { c: 0xa890ff, aura: '月蝕#b8a0ff', sky: '月蝕', sq: 1, ss: 3.4, img: '月環', n: 4, s: 1.4, end: '影輪', es: 4.8, pw: 1.7 })],
    // ════ 風鳴山谷 ════
    風鈴蛾: [mv('鈴粉飄舞', 'twist', { c: 0xbfe8ff, img: '砂旋#9ad8ff', in: '蒲公英#8ad0ff', end: '蒲公英#8ad0ff' }), mv('銀鈴音環', 'wave', { c: 0xd8f0ff, img: '音波#c0e4ff', n: 2, s: 2.8 })],
    峭壁山羊: [mv('崖角衝撞', 'dash', { c: 0xffe0a0, rear: true, wind: 0.4, fol: '衝盾#ffe0a0', lead: 0.8, fs: 2.8, end: '拳爆#ffe0a0', heavy: true, hop: 0.9, rocks: 9 }), mv('落石蹄擊', 'rain', { c: 0xffb060, img: '陶爆', n: 3, s: 1.3, rs: 7, slant: 1.5, rocks: 12, end: '岩刺' })],
    旋風蝠: [mv('旋風俯衝', 'dash', { c: 0x8ad0ff, spin: true, wind: 0.4, fol: '風環#8ad0ff', fs: 3.2, end: '星爆#9ad8ff', hop: 1 }), mv('超音波', 'wave', { c: 0x8ab8ff, img: '風環#a0c8ff', n: 3, thin: 0.45, end: '光爆#a0c8ff' })],
    嵐石獸: [mv('嵐石重踏', 'quake', { c: 0x7ab8ff, img: '震波#7ab8ff', trail: '岩刺#9ac0f0', up: '岩刺#8ab8ff', hgt: 0.9, pw: 1.7, rocks: 12 }), mv('碎岩拋擲', 'orb', { c: 0xb0c8e8, img: '陶爆#a8c4e8', arc: 2.6, s: 1.8, rs: 7, snd: '揮劍', rocks: 12, t: 0.52, pw: 1.6 })],
    石斑山貓: [mv('斑影雙爪', 'dash', { c: 0xffb870, img: '三爪#ffb870', n: 2, hop: 1.2, s: 3.2 }), mv('岩隙突襲', 'blink', { c: 0xe8b070, img: '旋環#e8b070', end: '岩刺' })],
    風車猴: [mv('風車飛輪', 'orb', { c: 0x7cc8ff, clip: true, img: '月輪#7cc8ff', rs: 30, s: 2.1, arc: 0.8, snd: '揮劍', end: '星爆#8ad0ff' }), mv('猴拳旋風', 'dash', { c: 0x9ae0ff, punch: true, end: '風環#9ae0ff', es: 4.4, gap: 0.3, heavy: true })],
    風箏魟: [mv('彩帶風刃', 'orb', { c: 0x5ae0c8, img: '新月#5ae0c8', n: 2, s: 2, rs: 18, end: '新月#8af0e0' }), mv('乘風俯衝', 'dash', { c: 0x5ae0c8, fol: '鳳#5ae0c8', lead: 0.5, fs: 3.4, wind: 0.4, end: '羽環#7af0d8', hop: 1.5, t: 0.26 })],
    嵐雲麒麟: [mv('祥雲踏浪', 'quake', { c: 0xa8f0e0, aura: '月環#a8f0e0', still: true, img: '渦#a8f0e0', s: 1.2, trail: '光柱#a8f0e0', up: '光柱#c8fff0', us: 4.6, hgt: 1.6, tilt: 0.15, pw: 1.7 }), mv('嵐雲天降', 'rain', { c: 0xc8fff0, aura: '渦#a8f0e0', sky: '渦#c8f4f0', ss: 4.6, sq: 0.5, img: '羽環#b8fff0', n: 4, s: 1.4, rs: 14, end: '落雷#a8f0e0', es: 5, pw: 1.8 })],
    // ════ 雷光高原 ════
    雷絨鼠: [mv('靜電撲擊', 'leap', { c: 0xc8a8ff, mark: '法陣#c8a8ff', end: '雷球#d0b0ff', ground: '地爆#c8a8ff' }), mv('絨毛電球', 'orb', { c: 0xd8b8ff, img: '雷球#c8a8ff', arc: 1.6, s: 1.7, rs: 12 })],
    磁石刺蝟: [mv('磁針連射', 'orb', { c: 0xff8a7a, img: '針#ff8a7a', chg: '法陣#ff8a7a', n: 4, s: 2.2, gap: 110, end: '光爆#ff9a8a' }), mv('磁力漩渦', 'pillar', { c: 0x9ab0ff, mark: '渦#ff8a7a', ms: 4.4, img: '落雷#9ab0ff', h: 3.8, w: 3.4 })],
    雷角犀: [mv('雷角衝鋒', 'dash', { c: 0xffd84a, rear: true, wind: 0.46, fol: '衝盾', lead: 1.1, fs: 3.6, end: '落雷', es: 4.6, heavy: true, hop: 0.2, pw: 1.7, rocks: 10 }), mv('雷霆踐踏', 'quake', { c: 0xffd84a, img: '震波#ffd84a', trail: '落雷', up: '落雷', us: 3.8, rocks: 10 })],
    避雷偶: [mv('引雷術', 'pillar', { c: 0xffc060, clip: true, mark: '法陣#ffc060', img: '落雷', w: 4, h: 5, march: 2, cy: 0.42 }), mv('避雷重拳', 'dash', { c: 0xffb060, punch: true, end: '雷球', es: 4.2, gap: 0.3, heavy: true, rocks: 8 })],
    雲絮水母: [mv('電絲雨', 'rain', { c: 0xd8c8ff, sky: '渦#d8c8ff', ss: 3.8, sq: 0.45, img: '雷球#d8c8ff', n: 4, s: 1.2, rs: 6, rocks: 0 }), mv('雲團泡泡', 'orb', { c: 0xe0d8ff, img: '泡泡#d8c8ff', n: 2, arc: 1.4, s: 1.7, rs: 2, end: '雷球#d8c8ff' })],
    雷鼓熊: [mv('雷鼓音波', 'wave', { c: 0xffc060, clip: true, img: '音波#ffc060', s: 3, end: '落雷' }), mv('雷掌', 'dash', { c: 0xffd070, punch: true, end: '雷球', es: 4.6, gap: 0.4, heavy: true, pw: 1.7, rocks: 9 })],
    電光鰻: [mv('電光彈', 'orb', { c: 0xd8ff5a, img: '雷球#d8ff5a', n: 2, s: 1.8, rs: 14 }), mv('高壓電柱', 'pillar', { c: 0xd8ff5a, mark: '旋環#d8ff5a', img: '落雷#d8ff5a', march: 3, w: 3.4, h: 4.4, cy: 0.42 })],
    紫電白虎: [mv('紫電裂爪', 'dash', { c: 0xb08aff, aura: '雷球#b08aff', img: '三爪#c8a8ff', n: 3, s: 3.4, end: '雷球#b08aff', es: 5, pw: 1.8, hop: 0.9 }), mv('萬雷虎嘯', 'pillar', { c: 0xc8a0ff, aura: '星河', mark: '震波#b08aff', ms: 5, img: '落雷#c0a0ff', march: 3, w: 4.4, h: 5.4, cy: 0.42, end: '星爆#d0b0ff', es: 4.6, pw: 1.8 })],
    // ════ 星砂海岸 ════
    寄居星蟹: [mv('星鉗夾擊', 'dash', { c: 0xffb060, img: '三爪#ffb060', n: 2, hop: 0.4, end: '珠貝' }), mv('貝殼飛旋', 'dash', { c: 0xffc880, spin: true, wind: 0.46, fol: '旋環#ffc880', end: '星爆#ffd090', hop: 0.2, rocks: 7 })],
    泡泡海馬: [mv('泡泡連彈', 'orb', { c: 0x7ce8e0, img: '泡泡#7ce8e0', n: 3, s: 1.3, arc: 0.8, rs: 2, end: '水花#7ce8e0' }), mv('海流漩渦', 'twist', { c: 0x5ad8e8, img: '砂旋#6ae0f0', end: '水花', rocks: 0 })],
    椰殼猴: [mv('椰子炸彈', 'orb', { c: 0xffb060, clip: true, img: '陶爆#d89a50', arc: 2.6, s: 1.4, rs: 9, snd: '揮劍', rocks: 9, end: '陶爆' }), mv('搖樹落椰', 'rain', { c: 0xffc070, clip: true, sky: '落葉環', ss: 3.6, sq: 0.5, img: '陶爆#d89a50', n: 4, s: 1.1, rs: 6, rocks: 10 })],
    鼓氣河豚: [mv('鼓氣壓頂', 'leap', { c: 0xffe27a, mark: '渦#ffe27a', ground: '地爆#ffe27a', end: '水花', hgt: 3.4 }), mv('尖刺四射', 'orb', { c: 0xffe27a, img: '針#ffe27a', chg: '光爆#ffe27a', n: 4, s: 2, gap: 90, end: '光爆#ffe27a' })],
    旋星海星: [mv('海星飛輪', 'orb', { c: 0xff7a6a, clip: true, img: '月輪#ff8a7a', s: 2, rs: 30, arc: 1.1, snd: '揮劍', end: '星爆#ff9a8a' }), mv('五芒星陣', 'pillar', { c: 0xff9a7a, clip: true, mark: '法陣#ff8a7a', ms: 4.4, img: '天光#ffb09a', end: '光雨#ff9a7a' })],
    企鵝船長: [mv('船長劍舞', 'dash', { c: 0x9ad8ff, punch: true, img: '新月#9ad8ff', n: 3, rots: [0.3, 1.9, -0.8], gap: 0.3, end: '水花' }), mv('冰海浪斬', 'quake', { c: 0x7cc8ff, clip: true, img: '渦#7cc8ff', trail: '水花', up: '水花', us: 4, tilt: 0.05, rocks: 0 })],
    章魚墨客: [mv('墨汁炸彈', 'orb', { c: 0xb08aff, img: '墨花#a070ff', arc: 2, s: 1.7, rs: 6, es: 4.6 }), mv('八爪墨浪', 'quake', { c: 0xb08aff, img: '渦#9a70f0', trail: '墨花#a070ff', up: '墨花#b088ff', us: 4, rocks: 0 })],
    珍珠蝦騎士: [mv('珍珠長槍', 'dash', { c: 0xffe8f4, aura: '法陣#ffd8f0', punch: true, img: '針#ffe0f0', n: 2, rots: [3.14, 2.8], s: 4, blade: 0, gap: 0.6, end: '珠貝', es: 4.8, pw: 1.8, heavy: true }), mv('珍珠星雨', 'rain', { c: 0xffe8c8, aura: '珠貝', still: true, clip: true, sky: '星盤#ffe0f0', ss: 4, img: '珠貝', n: 5, s: 1.2, es: 5, pw: 1.8 })],
  };
}
