// ════════ 👻 首領變身的 3D 演出（v452）：勇者換上首領的顏色，背後站著首領的靈魂，腳下轉魔法陣 ════════
// 六張野外地圖的 戰鬥舞台3D.js 各接一份：create(SP)。全部用現有的圖和模型
// 換色：勇者的材質先複製一份再換，結束就換回原本的；七種型態共用同一個著色程式，只改顏色
import * as THREE from 'three';
const M3 = '../模型/魔物技能/', F3 = '../模型/形態技能/', V = (x, y, z) => new THREE.Vector3(x, y, z), out = k => 1 - (1 - k) ** 3;
// dark mid light：衣服暗部、中間、亮部；rim：邊緣光；ring：腳下的魔法陣；fx：出手時在首領身上炸開的圖；sp：靈魂大小
const LOOK = {
  古樹守衛: { dark: 0x0d2a10, mid: 0x3f8a2c, light: 0xd8f59a, rim: 0x8cff6a, ring: F3 + 'transform_t3_circle_archer', fx: M3 + '共用_落葉環', el: 'wind' },
  星焰獅王: { dark: 0x3a0a04, mid: 0xd0481a, light: 0xffe07a, rim: 0xff8a2a, ring: F3 + 'transform_t3_circle_berserker', fx: M3 + '共用_獅吼', el: 'fire' },
  嵐羽鷹王: { dark: 0x12304a, mid: 0x5aa8cc, light: 0xf4fdff, rim: 0xa8ecff, ring: F3 + 'transform_t3_circle_mage', fx: M3 + '共用_羽環', el: 'wind' },
  星核巨像: { dark: 0x16262a, mid: 0x5a7a78, light: 0xd8f4e8, rim: 0x4affe0, ring: M3 + '古像守衛_星紋震波', fx: M3 + '古像守衛_石拳爆', el: 'earth' },
  雷霆龍王: { dark: 0x0c1030, mid: 0x3a48a8, light: 0xffe88a, rim: 0xffe24a, ring: F3 + 'transform_t4_circle', fx: M3 + '共用_雷球', el: 'bolt' },
  星潮鯨皇: { dark: 0x061a44, mid: 0x2272c8, light: 0xc8f0ff, rim: 0x6ad0ff, ring: F3 + 'transform_t3_circle_knight', fx: M3 + '共用_水花', el: 'ice' },
  月蝕獅王: { dark: 0x070a24, mid: 0x384c9c, light: 0xeef4ff, rim: 0xb0ccff, ring: M3 + '月蝕獅王_月蝕光環', fx: M3 + '月蝕獅王_銀月牙', el: 'star' },
};
export function create(C) {
  const TL = new THREE.TextureLoader(), tex = {}, U = { uSA: { value: 0 }, uSD: { value: new THREE.Color() }, uSM: { value: new THREE.Color() }, uSL: { value: new THREE.Color() }, uSR: { value: new THREE.Color() } };
  let cur = null, sw = [], ring = null, ghost = null, t = 0, amt = 0, aim = 0, h0 = null;
  const load = u => tex[u] ||= new Promise(r => TL.load(u.split('/').map((s, i) => i < 2 ? s : encodeURIComponent(s)).join('/') + '.webp', x => { x.colorSpace = THREE.SRGBColorSpace; r(x); }, undefined, () => { delete tex[u]; r(null); }));
  const sprite = (map, add, col = 0xffffff) => new THREE.Sprite(new THREE.SpriteMaterial({ map, color: col, transparent: true, depthWrite: false, ...(add ? { blending: THREE.AdditiveBlending } : {}) }));
  function dye(m) {   // 複製一份會換色的材質；uSA＝0 時跟原本一模一樣
    const c = m.clone(), p = m.onBeforeCompile, k = m.customProgramCacheKey.bind(m);
    c.onBeforeCompile = (sh, r) => { p?.call(m, sh, r); Object.assign(sh.uniforms, U);
      sh.fragmentShader = 'uniform float uSA; uniform vec3 uSD, uSM, uSL, uSR;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
  { float sl = sqrt(dot(diffuseColor.rgb, vec3(0.3, 0.56, 0.14)));
    float skn = smoothstep(0.30, 0.42, diffuseColor.r) * smoothstep(0.03, 0.10, diffuseColor.r - diffuseColor.g) * smoothstep(0.01, 0.06, diffuseColor.g - diffuseColor.b) * smoothstep(0.62, 0.42, diffuseColor.r - diffuseColor.b);
    vec3 sc = sl < 0.45 ? mix(uSD, uSM, smoothstep(0.05, 0.45, sl)) : mix(uSM, uSL, smoothstep(0.45, 0.95, sl));
    diffuseColor.rgb = mix(diffuseColor.rgb, sc, uSA * mix(0.86, 0.15, skn)); }`)
        .replace('#include <opaque_fragment>', `{ float sf = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 2.2); outgoingLight += uSA * (uSR * sf * 0.95 + diffuseColor.rgb * 0.18); }
#include <opaque_fragment>`); };
    c.customProgramCacheKey = () => k() + '|soul'; return c;
  }
  function wear() { const h = C.hero(); if (!h || sw.length) return; h0 = h; h.traverse(o => { if (!o.isMesh || !o.material || o.name === '特效') return; const a = [].concat(o.material); if (!a.every(m => m.isMeshStandardMaterial && m.blending !== THREE.AdditiveBlending)) return; const b = a.map(dye); sw.push([o, o.material]); o.material = Array.isArray(o.material) ? b : b[0]; }); }
  function strip() { for (const [o, m] of sw) { [].concat(o.material).forEach(x => x.dispose()); o.material = m; } sw = []; h0 = null; }
  const drop = o => { o?.removeFromParent(); o?.material.dispose(); };
  const boom = (map, p, s0, s1, life, o = {}) => { if (!map) return; const m = sprite(map, true, o.col); m.position.copy(p); C.scene.add(m); C.FX.push({ o: m, life, max: life, upd: k => { m.scale.setScalar(s0 + (s1 - s0) * out(k)); m.material.rotation = (o.rot || 0) + (o.spin || 0) * k; m.material.opacity = k < 0.5 ? 1 : (1 - k) / 0.5; if (k >= 1) m.material.dispose(); } }); };
  const api = {
    // 選好的那一刻：載圖、先把材質換好（顏色還沒變），新材質的準備時間藏在橫幅後面
    async load(s) { const L = LOOK[s.n]; cur = L; U.uSA.value = amt = aim = 0; U.uSD.value.set(L.dark); U.uSM.value.set(L.mid); U.uSL.value.set(L.light); U.uSR.value.set(L.rim); wear();
      await Promise.race([Promise.all([L.ring, L.fx, '../模型/圖鑑/' + s.n].map(load)).then(a => { L.t = a; }), C.wait(3000)]); },
    async start(s) {
      const L = cur, h = C.hero(); if (!L || !h) return; const T = L.t || [], ry = h.rotation.y; h.userData.busy = true; const dim = C.dim(); C.sfx('魔法', 1, 0.6); C.cam(-0.8, 1.1);
      // ① 首領的靈魂從天上飛下來
      if (T[2]) { drop(ghost); ghost = sprite(T[2], false); const im = T[2].image, ar = im.width / im.height; ghost.userData.ar = ar; ghost.renderOrder = -1; C.scene.add(ghost); }
      C.fx?.gather(C.center(h, 1.4), L.rim, 0.7, { el: L.el, size: 1.7 }); const a = V(C.HX - 3, 7.2, -2.4), b = V(C.HX - 0.2, 2.5, -1.1); let n = 0;
      await C.tween(0.62, k => { const e = k * k * (3 - 2 * k); if (ghost) { ghost.position.lerpVectors(a, b, e); const z = 6.4 - 1.6 * e; ghost.scale.set(z * ghost.userData.ar, z, 1); ghost.material.opacity = Math.min(1, k * 3); } h.position.y = 0.5 * out(k); if (++n % 3 === 0) C.spark(ghost?.position || a, L.rim, 3, 3, 0.6, 0.5); });
      // ② 靈魂衝進勇者身體：全身換色
      C.flash('rgba(255,255,255,.85)', 380); C.shake(0.9); C.sfx('命中', 1, 0.7); C.ult(); aim = 1; if (T[0]) { drop(ring); ring = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: T[0], color: L.rim, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); ring.geometry.userData.own = 1; ring.rotation.x = -Math.PI / 2; ring.position.set(C.HX, 0.09, 0); ring.scale.setScalar(0.1); C.scene.add(ring); }
      const c = C.center(h, 1.4); boom(T[1], c.clone().add(V(0, 0.2, 0.7)), 1.5, 6.5, 0.8, { col: L.rim, spin: 0.8 }); C.fx?.pillar?.(C.HX, 0, L.rim, 1.8, 7, 1.3, 0.6); C.fx?.wave(V(C.HX, 0.1, 0), L.rim, 4.5, { el: L.el }); C.ring(V(C.HX, 0.1, 0), L.rim, 5); C.spark(c, L.rim, 34, 9, 0.8); C.fx?.aura(h, L.rim, 1.8, { el: L.el, size: 1.3 });
      await C.tween(0.55, k => { h.position.y = 0.5 + Math.sin(k * Math.PI) * 0.7 - 0.5 * k; h.rotation.y = ry + Math.PI * 2 * out(k); }); h.position.y = 0; h.rotation.y = ry; C.shake(0.6); C.ring(V(C.HX, 0.1, 0), L.rim, 3); C.spark(V(C.HX, 0.2, 0), L.rim, 14, 5, 0.6);
      h.userData.busy = false; dim.close(); C.cam(0, 0); await C.wait(260);
    },
    // 變身中每次答對：首領的力量在敵人身上炸開
    async hit() { const L = cur, m = C.mon(); if (!L || !m) return; const c = C.center(m); boom(L.t?.[1], V(c.x, c.y, 1), 2, 7, 0.65, { rot: Math.random() - 0.5, spin: 0.6, col: 0xffffff }); C.fx?.wave(c, L.rim, 3.2, { el: L.el }); C.spark(c, L.rim, 20, 9, 0.6); C.flash('rgba(255,255,255,.28)', 160); C.shake(0.5); C.sfx('命中', 0.8, 0.9); await C.wait(260); },
    async end() { const L = cur; if (!L || !sw.length) return; aim = 0; const h = C.hero(); C.sfx('魔法', 0.5, 1.4); if (h) C.spark(C.center(h, 1.4), L.rim, 16, 4, 0.7); const g = ghost, r = ring; ghost = ring = null; const y = g?.position.y;
      await C.tween(0.5, k => { if (g) { g.position.y = y + 3 * k * k; g.material.opacity = 0.62 * (1 - k); } if (r) r.material.opacity = 1 - k; }); drop(g); r?.geometry.dispose(); drop(r); amt = U.uSA.value = 0; strip(); cur = null; },
    free() { drop(ghost); ring?.geometry.dispose(); drop(ring); ghost = ring = null; strip(); amt = aim = U.uSA.value = 0; cur = null; },
    tick(dt) { if (!cur) return; if (h0 && C.hero() !== h0) return api.free(); t += dt; amt += (aim - amt) * Math.min(1, dt * 7); U.uSA.value = amt; const h = C.hero(); if (!h) return;
      if (ring) { const s = ring.scale.x + (4.6 - ring.scale.x) * Math.min(1, dt * 6); ring.scale.setScalar(s); ring.rotation.z += dt * 0.7; ring.position.x = h.position.x; ring.position.z = h.position.z; ring.material.opacity = 0.75 + Math.sin(t * 3) * 0.15; }
      if (ghost && aim) { const z = 4.8, px = h.position.x - 0.75, py = 2.75 + Math.sin(t * 1.8) * 0.14; ghost.position.x += (px - ghost.position.x) * Math.min(1, dt * 5); ghost.position.y += (py - ghost.position.y) * Math.min(1, dt * 5); ghost.position.z = -1.5; ghost.scale.set(z * ghost.userData.ar, z, 1); ghost.material.opacity += (0.62 - ghost.material.opacity) * Math.min(1, dt * 4); } },
    get on() { return !!cur && aim === 1; },
  };
  return api;
}
