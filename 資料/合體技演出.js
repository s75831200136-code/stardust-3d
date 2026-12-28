// ════════ 🤝 合體技的 3D 演出（v426；v427 起三組共用）：夥伴進場、兩人一起出手、演完離場 ════════
// 六張野外地圖的 戰鬥舞台3D.js 各接一份：create(SP, { loader, fit, addRim, holdSword })
// 夥伴的模型只在選了合體技才載，演完或戰鬥結束就整個釋放（不進地圖共用的模型快取）
import * as THREE from 'three';
import { lookOf } from './首領挑戰.js';
import { mateOf } from './合體技.js';
import { fineName, heroFile } from './勇者動作.js';
import { applyLook } from './形態換色.js';
import { rig, prop, loadProp, burst, floor, flat, footLock, showName } from './勇者必殺.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), out = k => 1 - (1 - k) ** 3, _w = new THREE.Vector3();
// 每一組要用的特效圖（形態技能的圖重用，不另外生成）、3D 道具、進場的顏色
const SET = {
  galaxy: { prop: 'starblade', fx: ['mage_t3_effect_晨星法陣', 'mage_t5_effect_天璇星辰彈', 'transform_t5_circle', 'transform_t5_pillar', 'sword_t5_ult_effect_天璇天劍裁決', 'sword_t2_effect_霧刃斬', 'mage_t5_ult_effect_星河爆'], c1: 0xb48cff, c2: 0xffe27a, tint: 0xc8a8ff },
  lava: { prop: 'meteor', fx: ['transform_t3_circle_berserker', 'berserker_t3_effect_晨星爆炎劈', 'berserker_t4_ult_effect_星冠火山崩', 'berserker_t4_effect_星冠熔岩震', 'berserker_t3_ult_effect_晨星烈焰旋', 'knight_t4_effect_星冠聖盾衝鋒', 'knight_t2_effect_霧嶺震地錘'], c1: 0xff6a2a, c2: 0xffc24a, tint: 0xffffff },
  moon: { prop: 'moonarrow', own: { archer: 'shoot' }, fx: ['transform_t3_circle_assassin', 'archer_t3_effect_晨星貫穿箭', 'assassin_t3_effect_晨星瞬步刺', 'assassin_t5_ult_effect_天璇月影滅', 'assassin_t5_effect_天璇千影殺', 'archer_t3_ult_effect_晨星光羽陣', 'assassin_t2_effect_霧影連斬', 'assassin_t3_ult_effect_晨星影襲'], c1: 0xb89cff, c2: 0xc8ffe0, tint: 0xffffff },   // own＝不用另外的動作檔，直接用自己的動作（弓手拉弓）
};
const OWN = new WeakMap();   // 自己的動作另存一份（同一個動作只存一次）
const rd = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
const CLIP = { sword: { t0: 0.1, up: 0.75, hit: 1.25 }, mage: { t0: 0.1, up: 2, hit: 2.6 }, knight: { t0: 0.2, push: 0.5, kneel: 1.2, guard: 2.3 }, berserker: { t0: 0.5, up: 1, hit: 1.5 }, archer: { t0: 0.12, draw: 0.66, rel: 0.8 }, assassin: { t0: 0.3, cut: 0.72 } };   // 動作的秒數：起手、舉到最高、揮下…

// ── 各組的出手。X＝{ C, d, A: { 勇者id: { g, act, p0 } }, put, tmp（演完要拿掉的東西）, dim, api } ──
const SHOW = {
  // 法師展開星空 → 勇者踩星星衝上天 → 星河巨劍一劈
  async galaxy({ C, d, A, put, tmp, dim, api }, hit) {
    const [CIRCLE, STAR, SKY, BEAM, JUDGE, BLADE, NOVA] = SET.galaxy.fx, { mage, sword } = A, sp0 = sword.p0; let n = 0;
    // ① 法師舉杖：地上和天上各展開一面星空法陣，星光往上飄
    const c = C.center(C.mon()), mx = C.mon().position.x, sk = C.fxSprite(SKY, 0.1, 0xc8b0ff), ga = C.fxSprite(NOVA, 0.1, 0xb8a0ff); sk.position.set(0.6, 3.4, -3.4); ga.position.set(0.6, 3.4, -3.6); C.scene.add(sk, ga); tmp.push(sk, ga);
    showName(d.name, d.col, true, 2300); C.sfx('魔法', 1, 0.55); C.cam(-0.6, 0.6); put(mage, 'duo', CLIP.mage.t0, 1.9); put(sword, 'duo', CLIP.sword.t0, 0);
    floor(C, CIRCLE, 0, 1, 12, 3.6, { spin: 2.4, col: 0xc0a0ff }); C.fx?.gather(C.center(mage.g, 1.8), d.col, 0.8, { el: 'star', el2: 'holy', size: 1.6 });
    await C.tween(0.95, k => { const e = out(k); sk.scale.setScalar(10 * e + 0.1); sk.material.rotation = k * 1.1; ga.scale.setScalar(8 * e + 0.1); ga.material.opacity = 0.55 * e; if (++n % 5 === 0) C.spark(V((Math.random() - 0.5) * 9, 0.3, -1), 0xd8c8ff, 1, 3, 0.9, 0.5); });
    mage.act.duo.timeScale = 0; C.flash('rgba(180,150,255,.45)', 260);
    // ② 勇者踩著星星往上衝：每一步腳下亮一顆星
    const top = V(Math.min(mx - 2.4, C.monFront() - 1.3), 2.1, 0.8), S = [sp0.clone()]; for (let i = 1; i <= 5; i++) S.push(sp0.clone().lerp(top, i / 5).add(V(0, i < 5 ? 0.35 : 0, 0))); C.cam(0.3, 0.2); const run = sword.act.run || sword.act.walk; if (run) { put(sword, 'run' in sword.act ? 'run' : 'walk', 0, 2.2); }
    for (let i = 1; i <= 5; i++) { const a = S[i - 1], b = S[i]; C.sfx('魔法', 0.45, 1.3 + i * 0.12); await C.tween(0.15, k => { sword.g.position.lerpVectors(a, b, k); sword.g.position.y += Math.sin(k * Math.PI) * 0.35; });
      if (i < 5) { burst(C, STAR, b.clone().add(V(0, -0.1, 0.3)), 1, 2.4, 0.9, { col: 0xffe9a0, spin: 1 }); C.ring(b, 0xffe27a, 1.1); C.spark(b, 0xffe27a, 4, 3, 0.5, 0.35); } }
    // ③ 高舉：星河巨劍在頭頂成形
    put(sword, 'duo', CLIP.sword.up, 0); const gb = prop('starblade', 5, 0.9, true), pv = new THREE.Group(); gb.rotation.z = Math.PI; gb.position.y = 2; pv.add(gb); pv.position.set(top.x + 0.45, top.y + 1.7, 1.1); C.scene.add(pv); tmp.push(pv); api.pv = pv; C.sfx('拔劍', 1, 0.7);
    await C.tween(0.42, k => { const e = out(k); pv.scale.setScalar(0.05 + 0.95 * e); pv.rotation.z = 0.55 * e; pv.rotation.y = (1 - e) * 5; if (++n % 3 === 0) C.spark(pv.position.clone().add(V(-0.6, 1.5, 0)), 0xffe9a0, 3, 4, 0.6, 0.45); }); await C.wait(120);
    // ④ 一劍劈下：銀河裂開、金色破曉
    dim.close(); C.ult(); C.cam(0.9, 1.4); mage.act.duo.timeScale = 1.8; sword.act.duo.timeScale = 2.4; const y1 = pv.position.y;
    await C.tween(0.22, k => { const e = k * k; pv.rotation.z = 0.55 - 2.35 * e; pv.position.y = y1 - (top.y + 0.5) * e; sword.g.position.y = top.y * (1 - e); });
    C.flash('rgba(255,240,190,.92)', 420); C.shake(1); burst(C, BLADE, V(c.x, 3, 0.7), 7, 11, 0.75, { rot: Math.PI / 2, col: 0xffe9a0, sx: 1.3 }); C.spark(c, 0xffe27a, 34, 12, 0.7); hit(0);
    [sk, ga].forEach((o, i) => { const s = o.scale.x; C.FX.push({ o, life: 0.4, max: 0.4, upd: k => { o.scale.set(s * (1 + k * 1.6), s * (1 - k * 0.55), 1); o.material.opacity = (1 - k) * (i ? 0.55 : 1); } }); }); await C.wait(190);
    burst(C, JUDGE, V(c.x, 0, 0.3), 5, 10, 1.1, { foot: 0.08, col: 0xffe0a0 }); C.fx?.wave(c, 0xb48cff, 3, { el: 'star', el2: 'holy' }); hit(1); await C.wait(220);
    burst(C, BEAM, V(c.x, 0, -0.4), 4, 9, 1.2, { foot: 0.05, col: 0xffd890 }); C.ring(V(c.x, 0.1, 0), 0xffe27a, 6); C.fx?.wave(c, 0xffd35a, 5, { el: 'holy', el2: 'star' }); C.fx?.wave(V(c.x, 0.1, 0), 0xffd35a, 5, { el: 'holy', el2: 'star' }); C.stop(150); C.knock(1.6); hit(2);
    await C.tween(0.4, k => { pv.scale.setScalar(1 - 0.98 * k); }); pv.removeFromParent();
    // ⑤ 回原位；夥伴化成星光離開
    const b0 = sword.g.position.clone(); put(sword, 'idle', 0, 1); C.cam(0, 0); await C.tween(0.4, k => { sword.g.position.lerpVectors(b0, sp0, out(k)); sword.g.position.y = b0.y * (1 - k) + Math.sin(k * Math.PI) * 1.2; });
  },
  // 騎士舉盾當跳台 → 鬥士踩上盾牌被彈上天 → 騎著熔岩隕石砸下來
  async lava({ C, d, A, put, tmp, dim }, hit) {
    const [CIRCLE, BOOM, ERUPT, CRACK, VORT, SHOCK, DUST] = SET.lava.fx, { knight: K, berserker: B } = A, c = C.center(C.mon()), mx = C.mon().position.x, px = C.HX - 0.2; let n = 0;
    // ① 騎士往前一步蹲下，把盾牌架在頭頂；鬥士退後準備助跑，地上亮起火環
    showName(d.name, d.col, true, 2300); C.sfx('魔法', 0.9, 0.5); C.cam(-0.5, 0.7); put(K, 'duo', CLIP.knight.t0, 1.6); put(B, B.act.run ? 'run' : 'walk', 0, 1.6);
    const k0 = K.g.position.clone(), b0 = B.g.position.clone(), k1 = V(px, 0, 0), b1 = V(px - 2.5, 0, 0.3); floor(C, CIRCLE, px, 1, 7.5, 2.4, { spin: 2 });
    await C.tween(0.5, k => { const e = out(k); K.g.position.lerpVectors(k0, k1, e); B.g.position.lerpVectors(b0, b1, e); B.g.position.y = Math.sin(k * Math.PI) * 0.5; if (++n % 5 === 0) C.spark(V(px + (Math.random() - 0.5) * 5, 0.2, 0.6), 0xff8a3a, 1, 4, 0.8, 0.5); });
    K.act.duo.time = CLIP.knight.kneel; K.act.duo.timeScale = 0;
    // ② 助跑、跳上盾牌
    B.act.run && (B.act.run.timeScale = 2.6); await C.tween(0.2, k => { B.g.position.x = b1.x + 1.2 * k; });
    put(B, 'duo', CLIP.berserker.t0, 0); const j0 = B.g.position.clone(), top = V(px + 0.1, 2.15, 0.1); await C.tween(0.24, k => { B.g.position.lerpVectors(j0, top, k); B.g.position.y += Math.sin(k * Math.PI) * 0.9; });
    C.sfx('命中', 1, 1.5); C.shake(0.35); C.spark(top, 0xffe27a, 14, 6, 0.5, 0.45); C.ring(top, 0xffc24a, 1.8); await C.tween(0.14, k => { B.g.position.y = top.y - 0.35 * k; });
    // ③ 盾牌往上一頂：金色衝擊波，鬥士像火箭一樣衝上天
    put(K, 'duo', CLIP.knight.push, 0); put(B, 'duo', CLIP.berserker.up, 0); C.flash('rgba(255,200,90,.6)', 260); C.shake(0.7); C.sfx('命中', 1, 0.7); C.sfx('魔法', 1, 1.4); C.cam(0, 0);
    burst(C, SHOCK, V(px, 3.4, 0.3), 3, 7, 0.55, { rot: Math.PI / 2 }); burst(C, DUST, V(px, 0.3, 0.2), 2.5, 7, 0.7, { col: 0xffd8a0 });
    const u0 = B.g.position.y, jet = C.fxSprite(BOOM, 4.5); jet.center.set(0.5, 0.25); jet.material.rotation = Math.PI; C.scene.add(jet); tmp.push(jet); let ringN = 0;
    await C.tween(0.36, k => { const y = u0 + 9.5 * k * k; B.g.position.y = y; jet.position.set(px + 0.1, y + 0.2, 0); if (k > 0.3 * (ringN + 1) && ringN < 2) { ringN++; C.ring(V(px, y, 0), 0xff8a3a, 2.2); } }); jet.removeFromParent();
    // ④ 天空捲起火漩渦，隕石成形
    const sky = C.fxSprite(VORT, 0.1, 0xffa850), sx = mx - 3.2, a = V(mx - 3.8, 4.1, 0.7), rock = prop('meteor', 3.3, 0.9, true); rock.rotation.order = 'ZYX'; rock.rotation.y = -1.25; rock.position.copy(a); rock.scale.setScalar(0.01); C.scene.add(rock); tmp.push(rock); sky.position.set(sx, 5.6, -2.2); C.scene.add(sky); tmp.push(sky); C.cam(0.3, -0.4); C.sfx('必殺', 0.7, 0.6); B.act.duo.timeScale = 0;
    await C.tween(0.62, k => { const e = out(k); sky.scale.setScalar(11 * e + 0.1); sky.material.rotation = -k * 2; rock.scale.setScalar(0.01 + 0.99 * e); rock.rotation.z = 0.5 - 0.5 * k; B.g.position.set(a.x - 1.9, a.y - 1.1 + 4 * (1 - e), 0.9); C.shake(0.12 + 0.2 * k); if (++n % 4 === 0) C.spark(V(sx + (Math.random() - 0.5) * 6, 5 + Math.random(), -1), 0xffa040, 2, 5, 0.8, 0.5); });
    // ⑤ 鬥士騎著隕石砸下來，後面拖著火尾
    dim.close(); C.ult(); C.cam(0.9, 1); const b = V(c.x - 0.4, Math.max(1.3, c.y * 0.9), 0.9), ang = Math.atan2(b.y - a.y, b.x - a.x) + Math.PI / 2, tail = C.fxSprite(BOOM, 8.5); tail.center.set(0.5, 0.2); tail.material.rotation = ang;
    C.scene.add(tail); tmp.push(tail);
    await C.tween(0.46, k => { const e = k ** 1.7; rock.position.lerpVectors(a, b, e); rock.rotation.z = -0.9 * k; tail.position.copy(rock.position); tail.position.z -= 0.6; B.g.position.set(rock.position.x - 1.9, rock.position.y - 1.1 + 1.2 * e, 0.9); if (++n % 3 === 0) C.spark(rock.position, 0xffa040, 3, 5, 0.7, 0.45); });
    // ⑥ 砸中：地面炸開、岩漿噴發
    rock.removeFromParent(); tail.removeFromParent(); C.flash('rgba(255,190,90,.95)', 420); C.shake(1.1); C.stop(130); burst(C, BOOM, V(c.x, 0, 0.8), 6, 12, 0.9, { foot: 0.1 }); C.spark(c, 0xff8a3a, 34, 12, 0.8); hit(0);
    const s = sky.scale.x; C.FX.push({ o: sky, life: 0.5, max: 0.5, upd: k => { sky.scale.setScalar(s * (1 + k * 0.5)); sky.material.opacity = 1 - k; } });
    const land = V(Math.min(mx - 2.2, C.monFront() - 1.2), 0, 0.9), l0 = B.g.position.clone(); put(B, 'duo', CLIP.berserker.up + 0.15, 2); await C.tween(0.2, k => { B.g.position.lerpVectors(l0, land, k); });
    burst(C, CRACK, V(c.x - 0.3, 0, 1), 5, 9.5, 1, { foot: 0.25 }); C.fx?.wave(V(c.x, 0.1, 0), 0xff6a2a, 4, { el: 'fire', el2: 'earth' }); C.shake(0.8); C.sfx('命中', 1, 0.6); hit(1); await C.wait(240);
    burst(C, ERUPT, V(c.x, 0, -0.3), 6, 12, 1.2, { foot: 0.06 }); C.ring(V(c.x, 0.1, 0), 0xffc24a, 6); C.fx?.wave(c, 0xffa030, 5, { el: 'earth', el2: 'fire' }); C.knock(1.7); hit(2); put(K, 'duo', CLIP.knight.guard, 0.6); await C.wait(420);
    // ⑦ 回原位
    const e0 = B.g.position.clone(), g0 = K.g.position.clone(); put(B, 'idle', 0, 1); put(K, 'idle', 0, 1); C.cam(0, 0); await C.tween(0.4, k => { B.g.position.lerpVectors(e0, B.p0, out(k)); B.g.position.y = Math.sin(k * Math.PI) * 1.2; K.g.position.lerpVectors(g0, K.p0, out(k)); });
  },
  // 刺客化成影子融進箭裡 → 弓手一箭橫穿戰場 → 刺客從月光中現身，交叉連斬、最後一道月牙
  async moon({ C, d, A, put, tmp, dim }, hit) {
    const [CIRCLE, BEAM, STREAK, MOON, NOVA, FEATHER, CUT, WHIRL] = SET.moon.fx, { archer: R, assassin: S } = A, c = C.center(C.mon()), mx = C.mon().position.x, px = C.HX - 0.6, by = 1.72; let n = 0;
    // ① 月亮升起；弓手拉滿弓，刺客在前面交叉雙刃
    showName(d.name, d.col, true, 2300); C.sfx('魔法', 0.8, 1.5); C.cam(-0.5, 0.8); const moon = C.fxSprite(MOON, 0.1, 0xd4ecff); moon.position.set(0.3, 2.2, -3.2); C.scene.add(moon); tmp.push(moon);
    const r0 = R.g.position.clone(), s0 = S.g.position.clone(), r1 = V(px, 0, 0), s1 = V(px + 2, 0, 0.9); put(R, 'duo', CLIP.archer.t0, 0.8); put(S, 'duo', CLIP.assassin.t0, 0.5); floor(C, CIRCLE, px + 1, 1, 8, 2.2, { spin: -2 });
    await C.tween(0.6, k => { const e = out(k); R.g.position.lerpVectors(r0, r1, e); S.g.position.lerpVectors(s0, s1, e); S.g.position.y = Math.sin(k * Math.PI) * 0.7; moon.scale.setScalar(8 * e + 0.1); moon.position.y = 2.2 + 1.5 * e; if (R.act.duo.time > CLIP.archer.draw) R.act.duo.timeScale = 0; });
    // ② 月光箭在弓上成形，風一圈圈捲進來
    R.act.duo.time = CLIP.archer.draw; R.act.duo.timeScale = 0; const ar = prop('moonarrow', 5.4, 0.85, true), arrow = new THREE.Group(); ar.rotation.y = Math.PI / 2; arrow.add(ar); arrow.position.set(px + 1.5, by, 1.2); arrow.scale.setScalar(0.01); C.scene.add(arrow); tmp.push(arrow); C.sfx('拔劍', 0.9, 1.3);
    const ring = C.fxSprite(FEATHER, 0.1, 0x9adcb8); ring.position.set(px + 1.1, by, -1.2); C.scene.add(ring); tmp.push(ring);
    await C.tween(0.5, k => { if (++n % 3 === 0) C.spark(V(px + 1.5 + (Math.random() - 0.5) * 3, by, 1), 0xa8f5d0, 2, 3, 0.6, 0.4); const e = out(k); arrow.scale.setScalar(0.01 + 0.99 * e); ring.scale.setScalar(4.6 - 1.8 * k); ring.material.rotation = -k * 5; });
    // ③ 刺客化成紫色影子，飛進箭裡
    burst(C, WHIRL, C.center(S.g, 1.3), 1.2, 4, 0.55, { spin: -4 }); C.sfx('魔法', 0.9, 0.7); S.g.visible = false; const sh = [0, 1, 2].map(i => { const m = C.fxSprite(STREAK, 2.6); C.scene.add(m); tmp.push(m); return m; });
    await C.tween(0.3, k => { const e = k * k; sh.forEach((m, i) => { const w = 1.4 * (1 - e); m.position.set(s1.x + (px + 0.4 - s1.x) * e, 1.2 + (by - 1.2) * e + (i - 1) * w, 0.9 - 0.4 * e); m.material.rotation = Math.PI; }); }); C.flash('rgba(190,170,255,.45)', 220);
    // ④ 放箭：一箭橫穿戰場，影子跟著箭跑，後面留下一圈圈的風
    dim.close(); C.ult(); C.cam(1.1, 1.2); R.act.duo.time = CLIP.archer.rel; R.act.duo.timeScale = 1.2; ring.removeFromParent(); C.sfx('揮劍', 1, 1.5); const beam = C.fxSprite(BEAM, 6.5, 0x9adcb8); C.scene.add(beam); tmp.push(beam); const x0 = arrow.position.x, x1 = mx + 6; let hitN = 0, rg = 0;
    await C.tween(0.62, k => { const px2 = x0 + (x1 - x0) * k ** 1.35; arrow.position.set(px2, by, 1.3); ar.rotation.z = k * 9; beam.position.set(px2 - 4.4, by, 0.2); sh.forEach((m, i) => { m.scale.set(5, 2.6, 1); m.material.rotation = 0; m.position.set(px2 - 3.6 - i * 1.1, by + Math.sin(k * 9 + i * 2.1) * 0.9, 0.6); });
      if (k > (rg + 1) * 0.2 && rg < 3) { rg++; burst(C, FEATHER, V(px2 - 1.5, by, -0.8), 0.8, 3, 0.45, { col: rg % 2 ? 0x7ad8a8 : 0xa890ff, sx: 0.45 }); } if (!hitN && px2 > mx - 0.6) { hitN = 1; C.flash('rgba(190,255,225,.45)', 260); C.shake(0.7); C.stop(110); C.spark(c, 0xbff5d8, 26, 11, 0.7); burst(C, NOVA, V(c.x, c.y, 0.6), 2.5, 6.5, 0.6, { col: 0x5ae0a8 }); hit(0); } });
    [arrow, beam, ...sh].forEach(o => o.removeFromParent());
    // ⑤ 刺客從月光裡現身，往回穿過首領：紫色的交叉連斬
    const a = V(mx + 2.2, 0, 1.4), b = V(Math.min(mx - 2.2, C.monFront() - 1.1), 0, 1.4), ry = S.g.rotation.y; S.g.position.copy(a); S.g.rotation.y = ry + Math.PI; S.g.visible = true; put(S, 'duo', CLIP.assassin.cut, 1.6); let cut = 0; C.cam(1.1, 1.6);
    await C.tween(0.55, k => { S.g.position.lerpVectors(a, b, out(k)); S.g.position.y = Math.sin(k * Math.PI) * 0.9; while (cut < 5 && k > cut * 0.18) { burst(C, CUT, V(c.x + (cut % 2 ? 0.5 : -0.5), c.y + ((cut * 7) % 3 - 1) * 0.5, 1.8), 5, 8, 0.5, { rot: cut * 0.7, col: 0xb070ff }); burst(C, WHIRL, V(c.x, c.y, 1.7), 2, 4.5, 0.35, { rot: cut, col: 0xd0b0ff }); C.sfx('揮劍', 0.8, 1.2 + cut * 0.1); C.shake(0.3); if (++cut === 3) hit(1); } });
    S.g.rotation.y = ry + Math.PI; await C.wait(160);
    // ⑥ 收刀的一瞬間，巨大的月牙切開夜空，羽毛散落
    S.g.rotation.y = ry; C.flash('rgba(215,235,255,.55)', 380); C.shake(0.9); C.stop(130); burst(C, MOON, V(c.x, c.y + 0.3, 0.8), 4, 11.5, 1.3, { spin: 0.5, col: 0xbfe0ff }); burst(C, NOVA, V(c.x, c.y, 0.2), 3, 7, 0.6, { col: 0x8a5cff }); floor(C, FEATHER, c.x, 2, 9, 1.2, { spin: -3 });
    C.ring(V(c.x, 0.1, 0), 0x6adca8, 5); C.spark(c, 0xa8f5d0, 24, 9, 1); C.spark(c, 0xc0a0ff, 16, 7, 1.1); C.knock(1.6); hit(2);
    const m0 = moon.scale.x; C.FX.push({ o: moon, life: 0.6, max: 0.6, upd: k => { moon.scale.setScalar(m0 * (1 + k * 0.4)); moon.material.opacity = 1 - k; } }); await C.wait(620);
    // ⑦ 回原位
    const e0 = S.g.position.clone(), g0 = R.g.position.clone(); put(S, 'idle', 0, 1); put(R, 'idle', 0, 1); C.cam(0, 0); await C.tween(0.4, k => { S.g.position.lerpVectors(e0, S.p0, out(k)); S.g.position.y = Math.sin(k * Math.PI) * 1; R.g.position.lerpVectors(g0, R.p0, out(k)); });
  },
};

export function create(C, K) {
  // 地圖的模型快取會記住「載失敗」：斷過線再試時改用直接載入
  const get = f => C.loadChar(f).catch(() => K.loader.loadAsync(`../模型/角色/${f.split('/').map(encodeURIComponent).join('/')}.glb`));
  let M = null, job = 0, T = SET.galaxy;   // M＝夥伴 { id, g, root, mixer, act, hip }；T＝這一組的素材和顏色
  const home = () => V(C.HX - 1.75, 0, -1.5);
  const put = (A, k, t, ts) => { const a = A.act[k]; if (!a) return; for (const x of Object.values(A.act)) if (x !== a && x.isRunning()) x.fadeOut(0.15); a.reset(); a.time = t; a.timeScale = ts; a.fadeIn(0.12).play(); };
  function dispose(m) { restore(); bl?.removeFromParent(); b2?.removeFromParent(); m.g.removeFromParent(); m.mixer.stopAllAction(); m.mixer.uncacheRoot(m.root); const sw = []; m.root.traverse(o => { if (o.name === '手上的劍') sw.push(o); }); sw.forEach(o => o.removeFromParent());   // 劍是地圖共用的，不能釋放
    m.root.traverse(o => { if (!o.isMesh) return; o.geometry.dispose(); o.skeleton?.dispose(); for (const t of [].concat(o.material)) { for (const k in t) if (t[k]?.isTexture) { t[k].dispose(); t[k].source?.data?.close?.(); } t.dispose(); } }); }
  // 省繪製量：夥伴在場時，場景擺設先不投影、兩位勇者用一片柔柔的圓影子；出手時收起首領身邊的裝飾光點。離場全部還原
  let off = [], glow = [], bl = null, b2 = null;
  const blob = () => { if (bl) return bl; const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 4, 32, 32, 31); r.addColorStop(0, 'rgba(0,0,0,.6)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64);
    bl = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })); bl.rotation.x = -Math.PI / 2; bl.position.y = 0.04; return bl; };
  const lean = m => { const keep = new Set([C.mon(), m.g]), walk = o => { if (keep.has(o)) return; if (o.isMesh && o.castShadow) { o.castShadow = false; off.push(o); } o.children.forEach(walk); }; walk(C.scene);
    m.root.traverse(o => { if (o.isMesh) o.castShadow = false; }); m.g.add(blob()); b2 ||= bl.clone(); C.hero().add(b2); };
  const hideGlow = () => C.scene.traverse(o => { if (o.isSprite && o.visible) { o.visible = false; glow.push(o); } });
  const showGlow = () => { glow.forEach(o => { o.visible = true; }); glow = []; }, restore = () => { showGlow(); off.forEach(o => { o.castShadow = true; }); off = []; };
  const api = {
    // 選了合體技就開始載：夥伴（穿現在的造型）、兩個人的合體動作、3D 道具、特效圖
    async load(d, id) {
      const n = ++job, mate = mateOf(d, id); api.free(true); T = SET[d.id];
      const pre = Promise.all([loadProp({ loadChar: get }, T.prop), ...T.fx.map(f => { C.fxSprite(f, 1); })]).catch(e => console.warn('合體道具', e));
      try {
        const L = lookOf(mate, rd('stardust3d-heroes-v1')).look, fine = fineName(L.f, L.tint), h = C.hero(), A = C.anim();
        const url = f => `../模型/角色/${f.split('/').map(encodeURIComponent).join('/')}.glb`, clip = (who, f) => T.own?.[who] ? null : get(`../形態技能/duo${d.n}_${who}_${rig(who, f)}`), LK = rd('stardust3d-look'), mine = LK.id === id && LK.f ? LK : lookOf(id, rd('stardust3d-heroes-v1')).look;
        const [gl, c1, c2] = await Promise.all([K.loader.loadAsync(url(heroFile(L.f, L.tint))), clip(mate, L.f), clip(id, mine.f)]); await pre;
        const g = K.fit(gl, 2.6, /^(勇者_動作|狂焰鬥士_動作)$/.test(L.f) ? -Math.PI / 2 : 0), root = gl.scene; if (L.tint && !fine) applyLook(root, L.tint); K.addRim(root);
        if (mate === 'sword' && !/星君星冠鎧|天璇星神鎧/.test(L.f)) K.holdSword(root);
        const mixer = new THREE.AnimationMixer(root), act = {}; gl.animations.forEach(a => { act[a.name] = mixer.clipAction(a); }); const own = (who, a) => { const s = a[T.own?.[who]]?.getClip(); if (!s) return null; let c = OWN.get(s); if (!c) { c = s.clone(); c.name = 'duo'; OWN.set(s, c); } return { animations: [c] }; }; act.duo = C.attachClip(c1 || own(mate, act), root, mixer); if (act.duo) act.duo.clampWhenFinished = true;
        let hip = null; root.traverse(o => { if (!hip && o.isBone && /hip|pelvis/i.test(o.name)) hip = o; o.frustumCulled = false; });
        const m = { id: mate, g, root, mixer, act, hip };
        if (n !== job || C.hero() !== h || !act.duo) { dispose(m); return false; }   // 這段時間戰鬥結束或又重選：丟掉
        const a2 = C.attachClip(c2 || own(id, A.act), h.children[0], A.mixer); if (!a2) { dispose(m); return false; } A.act.duo = a2;
        act.idle?.play(); M = m; return true;
      } catch (e) { console.warn('夥伴沒載到', e); return false; }
    },
    get ready() { return !!M; }, get mate() { return M; },
    // 第 1 題答對：夥伴踩著星光從天而降
    async enter() {
      for (let i = 0; i < 25 && !M; i++) await C.wait(100); if (!M || M.in) return; const m = M, p = home(), x = p.x; m.in = 1; m.g.position.set(x - 2, 7, p.z); C.scene.add(m.g); lean(m); C.sfx('魔法', 0.8, 1.2);
      const f = flat(C.fxPlane(T.fx[0], T.tint)); f.position.set(x, 0.1, p.z); C.scene.add(f); C.FX.push({ o: f, life: 1.3, max: 1.3, upd: k => { f.scale.setScalar(3.4 * out(Math.min(1, k * 2.5)) + 0.01); f.rotation.z = k * 3; f.material.opacity = k < 0.6 ? 1 : (1 - k) / 0.4; } });
      let n = 0; await C.tween(0.5, k => { m.g.position.set(x - 2 * (1 - k), 7 * (1 - k * k), p.z); if (++n % 3 === 0) C.spark(m.g.position, T.c2, 2, 2, 0.6, 0.4); });
      m.g.position.copy(p); C.shake(0.35); C.spark(V(x, 0.2, p.z), T.c2, 16, 5, 0.6, 0.5); C.ring(V(x, 0.2, p.z), T.c1, 2.4); C.sfx('命中', 0.6, 1.2); await C.wait(350);
    },
    // 兩人出手（每組的演出在上面的 SHOW）。回傳 false＝沒載好，改用原本的必殺演出
    async show(hit, d) {
      if (!M || !C.mon()) return false; if (!M.in) await api.enter(); const m = M, h = C.hero(), A = C.anim(); if (!m || !A.act.duo) return false;
      const ry = h.rotation.y, who = { [mateOf(d, m.id)]: { g: h, act: A.act, p0: h.position.clone() }, [m.id]: { g: m.g, act: m.act, p0: m.g.position.clone() } };
      h.userData.busy = true; const dim = C.dim(), un = [footLock(C, h), footLock(C, m.g)], tmp = []; A.cur = 'duo'; hideGlow();
      try {
        await SHOW[d.id]({ C, d, A: who, put, tmp, dim, api }, hit);
      } catch (e) { console.warn('合體技演出', e); dim.close(); }
      showGlow(); un.forEach(f => f()); tmp.forEach(o => o.removeFromParent()); Object.values(who).forEach(o => { o.g.position.copy(o.p0); o.g.visible = true; }); h.position.set(C.HX, 0, 0); h.rotation.set(0, ry, 0); h.userData.busy = false; A.act.duo?.stop(); m.act.duo?.stop(); m.act.idle?.reset().play(); A.cur = null; C.play('idle', 0.2); C.cam(0, null);
      await api.leave(); return true;
    },
    // 夥伴離場（合體失敗、演完都走這裡），然後釋放
    async leave() { const m = M; job++; if (!m) return; if (m.in) { const x = m.g.position.x, z = m.g.position.z; C.sfx('魔法', 0.6, 1.4); C.spark(V(x, 1.4, z), T.c2, 14, 4, 0.7, 0.5); C.ring(V(x, 0.2, z), T.c1, 2); await C.tween(0.35, k => { m.g.position.y = 8 * k * k; m.g.position.x = x - 1.5 * k; }); } if (M === m) { dispose(m); M = null; } },
    free(keep) { if (!keep) job++; if (M) { dispose(M); M = null; } },
    tick(dt) { if (!M?.in) return; M.mixer.update(dt); const h = M.hip; if (h) { M.g.updateMatrixWorld(true); h.getWorldPosition(_w); _w.x = M.g.position.x; _w.z = M.g.position.z; h.position.copy(h.parent.worldToLocal(_w)); } },
  };
  if (typeof window !== 'undefined') window.__DUO3 = Object.assign(api, { C });   // 測試用
  return api;
}
