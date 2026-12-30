// ════════ 🐾 寵物上場的 3D 演出（v456）：跳進戰場、放招、回去 ════════
// 六張野外地圖的 戰鬥舞台3D.js 各接一份：create(SP, { loader, R, cam, day })
// 模型在這一場第一次答對後才在背景載，戰鬥結束就整個釋放。招式的圖和魔物招式共用同一批，不另外生成
import * as THREE from 'three';
import { ANIM, file, rig, tick, play } from './魔物動作.js';
import { petOf, STAGES } from './寵物.js';
import { typeOf } from './寵物技能.js';
import { freshTex, solid } from './魔物招式.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), out = k => 1 - (1 - k) ** 3;
export function create(C, K) {
  let M = null, job = 0, tmp = [];   // M＝{ n, g 位置, b 會跳的身體, A 動作, h 身高, fly, tex }
  const day = () => typeof K.day === 'function' ? K.day() : !!K.day;
  const skin = m => { if (day()) { m.blending = THREE.CustomBlending; m.blendSrc = THREE.OneFactor; m.blendDst = THREE.OneMinusSrcAlphaFactor; m.onBeforeCompile = solid; } else m.blending = THREE.AdditiveBlending; return m; };
  const pic = (img, p, s) => { const o = new THREE.Sprite(skin(new THREE.SpriteMaterial({ map: M.tex[img], transparent: true, depthWrite: false }))); o.position.copy(p); o.scale.setScalar(s); o.renderOrder = 8; C.scene.add(o); tmp.push(o); return o; };
  const gone = o => { if (!o) return; o.removeFromParent(); o.material.dispose(); tmp = tmp.filter(x => x !== o); };
  const boom = (img, p, s0, s1, life, o = {}) => { const m = pic(img, p, s0); m.material.rotation = o.rot || 0; C.FX.push({ o: m, life, max: life, upd: k => { m.scale.setScalar(s0 + (s1 - s0) * out(k)); m.material.rotation = (o.rot || 0) + (o.spin || 0) * k; m.material.opacity = k < 0.5 ? 1 : (1 - k) / 0.5; }, end: () => gone(m) }); return m; };
  function dispose(m) { m.g.removeFromParent(); m.A?.mixer.stopAllAction(); m.root.traverse(o => { if (!o.isMesh) return; o.geometry.dispose(); o.skeleton?.dispose(); for (const t of [].concat(o.material)) { for (const k in t) if (t[k]?.isTexture) t[k].dispose(); t.dispose(); } }); for (const k in m.tex) { m.tex[k].userData.dead = 1; m.tex[k].dispose(); } }
  const home = () => V(C.HX + 0.9, 0, 1.55);   // 勇者前面靠鏡頭這邊，不擋住勇者和魔物
  const api = {
    get ready() { return !!M; }, get on() { return !!M?.in; }, get m() { return M; },
    async load(n, st, skills) {
      if (M?.n === n) return true; const id = ++job, p = petOf(n), src = p.src || '怪物3D/' + file(n);
      const g = await K.loader.loadAsync('../模型/' + src.split('/').map(encodeURIComponent).join('/') + '.glb'), root = g.scene; if (p.skin) try { (await import('./黑夜森林.js')).skinAll(root, n); } catch {}
      root.rotation.y = p.face; const w = new THREE.Group(); w.add(root); w.updateMatrixWorld(true); root.traverse(o => { if (o.isSkinnedMesh) { o.skeleton.update(); o.computeBoundingBox(); } if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
      const b = new THREE.Box3().setFromObject(w), z = b.getSize(V(0, 0, 0)), c = b.getCenter(V(0, 0, 0)), k = 1 / Math.max(z.y, 0.75 * Math.max(z.x, z.z)), h = 0.85 + STAGES[st].h * 0.62; w.scale.setScalar(k * h); w.position.set(-c.x * k * h, -b.min.y * k * h, -c.z * k * h);
      const G = new THREE.Group(), B = new THREE.Group(); B.add(w); G.add(B); G.rotation.y = Math.PI / 2; const m = { n, root, g: G, b: B, A: ANIM.has(n) || p.src ? rig(root, g.animations) : null, h, top: z.y * k * h, fly: (p.fly || 0) * 0.8, tex: {}, st, in: 0, sp: 0 };
      if (id !== job) { dispose(m); return false; } for (const s of skills) m.tex[s.img] ||= freshTex(THREE, s.img); M = m;
      try { G.position.copy(home()); await K.R()?.compileAsync?.(G, K.cam(), C.scene); } catch {}   // 先把材質準備好，跳出來那一格才不會頓
      // 模型和招式的圖一格一張先送進顯示卡，出場時才不會頓一下
      const L = [...Object.values(m.tex)]; root.traverse(o => { if (o.isMesh) for (const q of [].concat(o.material)) for (const k in q) if (q[k]?.isTexture) L.push(q[k]); });
      for (const x of new Set(L)) { for (let i = 0; i < 60 && M === m && !x.image?.width; i++) await C.wait(50); if (M !== m) return false; if (x.image?.width) K.R()?.initTexture(x); await C.wait(30); }
      return true;
    },
    // 跳進戰場 → 放招 → 回去。回傳 false＝模型還沒載到（傷害和效果照算）
    async show(s, hit) {
      for (let i = 0; i < 25 && !M; i++) await C.wait(100); const m = M, foe = C.mon(), hero = C.hero(); if (!m || !foe || !hero) return false;
      const Y = typeOf(m.n), col = parseInt(Y.c.slice(1), 16), el = Y.el, p0 = home(), fx = C.fx, img = s.img, ground = m.fly + 0; let n = 0; m.in = 1; tmp = [];
      const at = () => V(m.g.position.x, m.g.position.y + m.b.position.y + m.h * 0.55, m.g.position.z), foeC = () => { const c = C.center(foe); return V(c.x, c.y, 1); };
      try {
        // ① 從後面高高跳進來，落地一圈光
        m.b.scale.setScalar(1); m.b.rotation.set(0, 0, 0); m.b.position.y = ground; m.g.position.set(p0.x - 4, 3, p0.z); C.scene.add(m.g); C.sfx('魔法', 0.7, 1.5); C.cam(-0.7, 1);
        await C.tween(0.42, k => { m.g.position.set(p0.x - 4 * (1 - k), 3 * (1 - k) + Math.sin(k * Math.PI) * 1.5, p0.z); m.b.rotation.z = -Math.PI * 2 * out(k) * (m.fly ? 0 : 1); if (++n % 3 === 0) C.spark(at(), col, 2, 2, 0.5, 0.4); });
        m.g.position.copy(p0); m.b.rotation.z = 0; C.ring(V(p0.x, 0.15, p0.z), col, 1.8); C.spark(V(p0.x, 0.2, p0.z), col, 12, 5, 0.6, 0.45); C.sfx('命中', 0.5, 1.6);
        await C.tween(0.2, k => { const q = Math.sin(k * Math.PI); m.b.scale.set(1 + 0.16 * q, 1 - 0.2 * q, 1 + 0.16 * q); }); m.b.scale.setScalar(1);
        if (s.lv === 1) {   // ② 幫勇者：轉一圈撒光，光飛到勇者身上
          fx?.gather(at(), col, 0.5, { el, size: 1 }); C.sfx('魔法', 1, 1.2); await C.tween(0.5, k => { m.b.rotation.y = Math.PI * 4 * k; m.b.position.y = ground + Math.sin(k * Math.PI) * 0.9; if (++n % 3 === 0) C.spark(at(), col, 3, 4, 0.7, 0.45); }); m.b.rotation.y = 0;
          const c = C.center(hero, 1.35), a = at(), B = [0, 1, 2].map(i => { const o = C.glow(col, 0.55); C.scene.add(o); tmp.push(o); return o; });
          await C.tween(0.38, k => B.forEach((o, i) => { o.position.lerpVectors(a, c, k); o.position.y += Math.sin(k * Math.PI) * (0.7 + i * 0.6); o.position.z += (i - 1) * 0.5 * Math.sin(k * Math.PI); })); B.forEach(o => { o.removeFromParent(); tmp = tmp.filter(x => x !== o); });
          C.flash('rgba(255,255,255,.22)', 200); boom(img, V(c.x, c.y + 0.1, 0.9), 0.8, 3.6, 0.9, { spin: 0.8 }); fx?.aura(hero, col, 1.5, { el, size: 1.15 }); fx?.pillar?.(C.HX, 0, col, 1.6, 6, 1.2, 0.6); fx?.wave(V(C.HX, 0.1, 0), col, 3, { el }); C.spark(c, col, 26, 5, 0.9, 0.5); hit(); await C.wait(620);
        } else if (s.lv === 0) {   // ③ 第一招：衝過去撞一下
          const x1 = C.monFront() - m.h * 0.35, z1 = 0.9; fx?.gather(at(), col, 0.35, { el }); await C.tween(0.3, k => { m.g.position.x = p0.x - 0.45 * out(k); m.b.scale.set(1 + 0.1 * k, 1 - 0.14 * k, 1 + 0.1 * k); }); m.b.scale.setScalar(1); play(m.A, 'attack', 0.08); m.sp = 7; C.cam(0.9, 1); C.sfx('揮劍', 0.9, 1.3);
          await C.tween(0.26, k => { m.g.position.x = p0.x - 0.45 + (x1 - p0.x + 0.45) * k * k; m.g.position.z = p0.z + (z1 - p0.z) * k; m.b.position.y = ground + Math.sin(k * Math.PI) * 0.9; m.b.rotation.z = -0.35 * Math.sin(k * Math.PI); if (++n % 3 === 0) C.spark(at(), col, 2, 2, 0.4, 0.4); }); m.sp = 0;
          const c = foeC(); boom(img, c, 1.3, 4.6, 0.6, { rot: Math.random() - 0.5, spin: 0.7 }); fx?.wave(c, col, 2.3, { el }); C.spark(c, col, 18, 8, 0.6, 0.45); C.shake(0.5); C.stop(60); C.sfx('命中', 1, 1.1); C.hurt(0.8); hit(); await C.wait(260);
        } else if (s.lv === 2) {   // ④ 第三招：聚氣，大光球帶著圖飛過去炸開
          const a = V(p0.x + 0.9, m.h * 0.75 + ground + 0.5, 1.4), g = pic(img, a, 0.2), b = C.glow(col, 1.3); b.position.copy(a); C.scene.add(b); tmp.push(b); fx?.gather(a, col, 0.6, { el, size: 1.5 }); C.sfx('魔法', 1, 0.8); fx?.wave(V(p0.x, 0.1, p0.z), col, 2, { el });
          await C.tween(0.6, k => { const e = out(k); g.scale.setScalar(0.2 + 2.2 * e); g.material.rotation = k * 4; b.scale.setScalar(0.3 + 1.1 * e); m.b.position.y = ground + 0.5 * e; m.b.position.x = Math.sin(k * 60) * 0.03; if (++n % 4 === 0) C.spark(a, col, 2, 4, 0.5, 0.4); }); m.b.position.x = 0; play(m.A, 'attack', 0.08); C.cam(1, 1.2); C.sfx('揮劍', 1, 0.8);
          const c = foeC(); await C.tween(0.34, k => { g.position.lerpVectors(a, c, k * k); g.position.y += Math.sin(k * Math.PI) * 0.8; b.position.copy(g.position); g.material.rotation = 4 + k * 9; m.b.position.y = ground + 0.5 * (1 - k); }); gone(g); b.removeFromParent(); tmp = tmp.filter(x => x !== b);
          C.flash('rgba(255,255,255,.35)', 220); boom(img, c, 2.2, 6.6, 0.85, { spin: 0.9 }); boom(img, V(c.x, c.y, 0.5), 1, 4, 0.6, { rot: 1.2, spin: -1.2 }); fx?.wave(c, col, 3.6, { el }); fx?.wave(V(c.x, 0.1, 0), col, 3, { el }); fx?.pillar?.(c.x, 0, col, 1.6, 6, 0.9, 0.55); C.spark(c, col, 28, 10, 0.7); C.shake(0.8); C.stop(90); C.sfx('命中', 1, 0.8); C.hurt(1.2); hit(); await C.wait(480);
        } else {   // ⑤ 絕招：變大飛上天 → 天上開出大光環 → 連續落下三發，最後一發大爆發
          const dim = C.dim(), c = foeC(), sky = V(c.x - 2.4, 4.4, -0.6); C.ult(); C.cam(-0.4, 0.4); fx?.aura(m.g, col, 1.6, { el, size: 1.3, h: m.h * 1.3 }); fx?.gather(at(), col, 0.7, { el, size: 1.7 }); fx?.wave(V(p0.x, 0.1, p0.z), col, 3.6, { el });
          const halo = pic(img, V(p0.x, m.h * 0.6, 0.2), 0.2); await C.tween(0.6, k => { const e = out(k); m.b.scale.setScalar(1 + 0.55 * e); m.b.position.y = ground + 1.15 * e; m.b.rotation.y = Math.PI * 2 * e; halo.position.y = m.h * 0.7 + 1.2 * e; halo.scale.setScalar(0.2 + 5.4 * e); halo.material.rotation = k * 2; if (++n % 3 === 0) C.spark(at(), col, 3, 6, 0.8, 0.5); }); m.b.rotation.y = 0;
          C.flash('rgba(255,255,255,.5)', 260); C.shake(0.6); C.sfx('魔法', 1, 0.55); const h0 = halo.position.clone(); await C.tween(0.32, k => { halo.position.lerpVectors(h0, sky, out(k)); halo.scale.setScalar(5.6 + 1.4 * k); halo.material.rotation = 2 + k * 2; }); play(m.A, 'attack', 0.08); dim.close(); C.cam(0.9, 1);
          for (let i = 0; i < 3; i++) { const L = i === 2, to = V(c.x + [-0.8, 0.7, 0][i], L ? c.y : c.y * [0.7, 1.2][i], 1.1), o = pic(img, sky, L ? 3 : 1.8), b = C.glow(col, L ? 1.8 : 1.1); C.scene.add(b); tmp.push(b); C.sfx('揮劍', 0.9, 0.9 + i * 0.15);
            await C.tween(L ? 0.34 : 0.22, k => { o.position.lerpVectors(sky, to, k * k); o.material.rotation = k * 7; b.position.copy(o.position); halo.material.rotation += 0.05; m.b.rotation.z = -0.25 * Math.sin(k * Math.PI); }); gone(o); b.removeFromParent(); tmp = tmp.filter(x => x !== b);
            boom(img, to, L ? 3 : 1.4, L ? 10.5 : 5, L ? 1.1 : 0.6, { rot: i * 1.3, spin: L ? 0.9 : 0.6 }); fx?.wave(to, col, L ? 5 : 2.4, { el }); C.spark(to, col, L ? 36 : 14, L ? 12 : 8, 0.8); C.shake(L ? 1.1 : 0.5); C.sfx('命中', 1, L ? 0.6 : 1); C.hurt(L ? 1.6 : 0.6);
            if (L) { C.flash('rgba(255,255,255,.85)', 420); C.stop(130); fx?.wave(V(c.x, 0.1, 0), col, 5, { el }); fx?.pillar?.(c.x, 0, col, 2.6, 8, 1.3, 0.7); fx?.residue?.(to, el, col, 5, 1.6); const s0 = halo.scale.x; C.FX.push({ o: halo, life: 0.5, max: 0.5, upd: k => { halo.scale.setScalar(s0 * (1 + 0.5 * k)); halo.material.opacity = 1 - k; }, end: () => gone(halo) }); C.knock(1.3); } hit(); }
          await C.tween(0.5, k => { m.b.scale.setScalar(1.55 - 0.55 * k); m.b.position.y = ground + 1.15 * (1 - k); }); await C.wait(300);
        }
        // ⑥ 開心跳一下，跳回畫面外
        C.cam(0, 0); const e0 = m.g.position.clone(); m.b.rotation.set(0, 0, 0); if (s.lv === 0) await C.tween(0.34, k => { m.g.position.lerpVectors(e0, p0, out(k)); m.b.position.y = ground + Math.sin(k * Math.PI) * 1.1; });
        await C.tween(0.3, k => { m.b.position.y = ground + Math.abs(Math.sin(k * Math.PI)) * 0.5; m.b.rotation.y = Math.PI * 2 * k; }); const q0 = m.g.position.clone(); m.g.rotation.y = -Math.PI / 2; m.sp = 6; C.sfx('魔法', 0.4, 1.8);
        await C.tween(0.36, k => { m.g.position.set(q0.x - 5 * k, Math.sin(k * Math.PI) * 1.4, q0.z); }); return true;
      } finally { C.cam(0, 0); m.in = 0; m.sp = 0; m.g.rotation.y = Math.PI / 2; m.g.removeFromParent(); m.b.scale.setScalar(1); m.b.rotation.set(0, 0, 0); m.b.position.set(0, ground, 0); }
    },
    free() { job++; tmp.forEach(o => { o.removeFromParent(); }); tmp = []; if (M) { dispose(M); M = null; } },
    tick(dt) { if (!M?.in) return; tick(M.A, null, M.sp, 3.5, dt, true); if (!M.A) { const t = performance.now() / 1000; M.b.children[0].rotation.z = Math.sin(t * 9) * 0.05; } },
  };
  if (typeof window !== 'undefined') window.__PET3 = api; return api;   // 測試用
}
