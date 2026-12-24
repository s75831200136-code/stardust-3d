// 戰鬥光影（v304，2026-12-24）：招式打光、光暈、火花、碎石、刀光。星落遺跡先試做，yi 滿意才接到其他地圖
// iPad 優先，所以：
// - 不新增燈：借用戰場原本的背光（rim），出招時移到招式旁邊、變色變亮，用完還回去（燈的數量不變，畫面不會因為重編著色器頓一下）
// - 所有火花、招式光暈、水晶光暈共用一個批次＝1 次繪製（舊版每顆火花 1 次）；碎石 1 次；刀光每道 1 次
// - 不用全畫面後製光暈
export function create({ THREE: T, scene, rim, glow, lite, crystals = [] }) {
  const N = lite ? 96 : 160, NR = lite ? 16 : 28, HALO = crystals.length, FREE = HALO + 1;   // 批次裡的位置：水晶光暈、招式光暈、其餘給火花
  const Z = new T.Vector3(0, 0, 1), m4 = new T.Matrix4(), q = new T.Quaternion(), qz = new T.Quaternion(), s3 = new T.Vector3(), c1 = new T.Color(), ZERO = new T.Matrix4().makeScale(0, 0, 0);
  const G = new T.InstancedMesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: glow, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false }), N);
  const K = new T.InstancedMesh(new T.DodecahedronGeometry(0.13), new T.MeshLambertMaterial({ color: 0xcdb892, flatShading: true }), NR);
  for (const [M, n] of [[G, N], [K, NR]]) { M.frustumCulled = false; M.instanceMatrix.setUsage(T.DynamicDrawUsage); for (let i = 0; i < n; i++) M.setMatrixAt(i, ZERO); M.name = '光影'; scene.add(M); }   // 名字用來跟場景物件分開：首領戰藏一般場景時不能連火花一起藏
  for (let i = 0; i < N; i++) G.setColorAt(i, c1.set(0));
  G.renderOrder = 6; K.visible = false;
  // 刀光：一道彎月，亮度從刀尖往後淡掉
  const ringG = new T.RingGeometry(0.8, 1, 32, 1, 0, Math.PI * 0.8), vc = [], P0 = ringG.attributes.position;
  for (let i = 0; i < P0.count; i++) { const a = Math.atan2(P0.getY(i), P0.getX(i)) / (Math.PI * 0.8), v = Math.max(0, Math.min(1, a)) ** 2.4 * (i < P0.count / 2 ? 0 : 1); vc.push(v, v, v); }
  for (let i = 0; i < P0.count / 2; i++) { const a = Math.atan2(P0.getY(i), P0.getX(i)) / (Math.PI * 0.8), r = 0.99 - 0.26 * Math.sin(Math.PI * Math.min(1, Math.max(0, a) ** 1.5)), z = Math.hypot(P0.getX(i), P0.getY(i)); P0.setXY(i, P0.getX(i) / z * r, P0.getY(i) / z * r); }   // 兩頭尖、中間寬的彎月
  ringG.setAttribute('color', new T.Float32BufferAttribute(vc, 3));
  const blades = [0, 1].map(() => { const m = new T.Mesh(ringG, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false })); m.visible = false; m.renderOrder = 7; m.name = '光影'; scene.add(m); return m; });
  const ps = Array.from({ length: N }, () => ({ life: 0, p: new T.Vector3(), v: new T.Vector3(), c: new T.Color() })), rs = Array.from({ length: NR }, () => ({ life: 0, p: new T.Vector3(), v: new T.Vector3() }));
  const R0 = { p: rim.position.clone(), c: rim.color.clone(), i: rim.intensity };
  let next = FREE, nr = 0, nb = 0, L = null, back = 1, t = 0, showCry = true;
  const put = (i, p, w, h, ang, cam) => { q.copy(cam.quaternion).multiply(qz.setFromAxisAngle(Z, ang)); G.setMatrixAt(i, m4.compose(p, q, s3.set(w, h, 1))); };
  const api = {
    spark(pos, col, n = 18, spd = 6, sz = 0.5, life = 0.6) {   // 和舊的 spark 同樣用法
      n = lite && n > 3 ? Math.ceil(n * 0.75) : n; c1.set(col);
      for (let k = 0; k < n; k++) { const o = ps[next]; next = next + 1 >= N ? FREE : next + 1;
        o.p.set(pos.x + (Math.random() - 0.5) * 0.5, pos.y + (Math.random() - 0.5) * 0.5, pos.z + (Math.random() - 0.5) * 0.3);
        o.v.set(Math.random() - 0.5, Math.random() - 0.2, Math.random() - 0.5).normalize().multiplyScalar(spd * (0.4 + Math.random()));
        o.c.copy(c1); o.s = sz * (0.45 + Math.random() * 0.8); o.life = o.max = life; } },
    rocks(pos, n = 10, spd = 5) { if (lite) n = Math.ceil(n * 0.7);   // 碎石：噴起來、落地彈一下、縮小消失
      for (let k = 0; k < n; k++) { const o = rs[nr]; nr = (nr + 1) % NR; o.p.set(pos.x + (Math.random() - 0.5), Math.max(0.15, pos.y), pos.z + (Math.random() - 0.5) * 0.6);
        o.v.set((Math.random() - 0.5) * spd, spd * (0.5 + Math.random() * 0.6), (Math.random() - 0.3) * spd * 0.6); o.s = 0.6 + Math.random() * 1.1; o.r = Math.random() * 6; o.life = o.max = 0.8 + Math.random() * 0.3; } K.visible = true; },
    slash(pos, rot, col, size = 1.8, life = 0.24) { const m = blades[nb]; nb = 1 - nb; m.position.copy(pos); m.material.color.set(col); m.userData = { rot, size, life, max: life }; m.visible = true; },
    // 招式的光：at＝位置或函式（跟著飛行物走）；charge＝慢慢變亮、flash＝瞬間亮再暗掉
    charge(at, col, pw = 14, dur = 0.5, size = 2.4) { L = { at, col: new T.Color(col), pw, size, t: 0, dur, up: true }; },
    flash(at, col, pw = 24, dur = 0.4, size = 4) { L = { at, col: new T.Color(col), pw, size, t: 0, dur, up: false }; },
    reset(boss) { showCry = !boss; L = null; back = 1; rim.position.copy(R0.p); rim.color.copy(R0.c); rim.intensity = R0.i; ps.forEach(o => { o.life = 0; }); rs.forEach(o => { o.life = 0; }); blades.forEach(b => { b.visible = false; }); K.visible = false; for (let i = 0; i < N; i++) G.setMatrixAt(i, ZERO); for (let i = 0; i < NR; i++) K.setMatrixAt(i, ZERO); G.instanceMatrix.needsUpdate = K.instanceMatrix.needsUpdate = true; },
    tick(dt, cam) { t += dt;
      crystals.forEach((c, i) => { if (!showCry) return G.setMatrixAt(i, ZERO); const b = 0.5 + 0.14 * Math.sin(t * 1.7 + i * 2); put(i, c.p, c.s, c.s, 0, cam); G.setColorAt(i, c1.set(c.c).multiplyScalar(b)); });
      let e = 0; if (L) { L.t += dt; const k = Math.min(1, L.t / L.dur); e = L.up ? 0.15 + 0.85 * k * k : (1 - k) ** 1.6; const p = typeof L.at === 'function' ? L.at() : L.at;
        rim.position.set(p.x, Math.max(0.7, p.y), p.z + 1.3); rim.color.copy(L.col); rim.intensity = L.pw * e;
        put(HALO, p, L.size * (0.7 + 0.3 * e), L.size * (0.7 + 0.3 * e), 0, cam); G.setColorAt(HALO, c1.copy(L.col).multiplyScalar((L.up ? 0.45 : 0.28) * e));
        if (k >= 1) { L = null; back = 0; } }
      else { G.setMatrixAt(HALO, ZERO); if (back < 1) { back = Math.min(1, back + dt * 3); rim.position.copy(R0.p); rim.color.copy(R0.c); rim.intensity = R0.i * back; } }
      for (let i = FREE; i < N; i++) { const o = ps[i]; if (o.life <= 0) continue; o.life -= dt; if (o.life <= 0) { G.setMatrixAt(i, ZERO); continue; }
        o.p.addScaledVector(o.v, dt); o.v.y -= 6 * dt; const v = Math.hypot(o.v.x, o.v.y), st = Math.min(2.4, 1 + v * 0.16);   // 飛得越快拉得越長
        put(i, o.p, o.s * st, o.s / Math.sqrt(st), Math.atan2(o.v.y, o.v.x), cam); G.setColorAt(i, c1.copy(o.c).multiplyScalar(o.life / o.max)); }
      G.instanceMatrix.needsUpdate = G.instanceColor.needsUpdate = true;
      if (K.visible) { let any = false; for (let i = 0; i < NR; i++) { const o = rs[i]; if (o.life <= 0) continue; o.life -= dt; if (o.life <= 0) { K.setMatrixAt(i, ZERO); continue; } any = true;
          o.p.addScaledVector(o.v, dt); o.v.y -= 15 * dt; if (o.p.y < 0.1 && o.v.y < 0) { o.p.y = 0.1; o.v.y *= -0.35; o.v.x *= 0.6; o.v.z *= 0.6; } o.r += dt * 8;
          K.setMatrixAt(i, m4.compose(o.p, q.setFromAxisAngle(Z, o.r), s3.setScalar(o.s * Math.min(1, o.life / 0.3)))); }
        K.instanceMatrix.needsUpdate = true; K.visible = any; }
      for (const m of blades) { if (!m.visible) continue; const U = m.userData; U.life -= dt; const k = 1 - Math.max(0, U.life) / U.max; m.quaternion.copy(cam.quaternion).multiply(qz.setFromAxisAngle(Z, U.rot + (1 - (1 - k) ** 2) * 0.9)); { const z = U.size * (0.85 + 0.35 * k); m.scale.set(z, z * 0.5, 1); } m.material.opacity = k < 0.35 ? 1 : (1 - k) / 0.65; if (U.life <= 0) m.visible = false; }
    },
  };
  return api;
}
