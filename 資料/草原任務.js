// ════════ 晨星草原 4 個任務改造（2026-12-25 v343）：觀察、推理、動手 ════════
// ① 走失的雞：看 3 個特徵找出阿穗的 3 隻  ② 餵大魚：看漣漪丟蘋果  ③ 星星髮夾：冷熱尋寶  ④ 古樹樹根：平均分光點
// 存檔：沿用 Q.hen/chick、fisher/apple、girl/pin、ranger/roots（完成的維持完成）；新欄位 henS（雞的題目）、feed（餵到幾次）、pinAt（髮夾在哪）、rp（再玩一次的獎勵日期）
// 「再玩一次」的進度只放記憶體（RP），不會動到完成的紀錄
import { open, shut, ask, tone, good, oops, pip, ri, mix, later, replayGold } from './任務面板.js';

// ── 雞的特徵 ──
const TAIL = { 黑: 0x22242c, 紅: 0xd83a2a, 藍: 0x2f7ad8 }, BODY = { 白: 0xfaf6ec, 咖啡: 0xb87a45 };
const FEAT = { tail: ['黑', '紅', '藍'], spot: [1, 0], comb: [1, 0], body: ['白', '咖啡'] };
const SAY = { tail: v => `尾巴是<b>${v}色</b>`, spot: v => v ? '身上<b>有斑點</b>' : '身上<b>沒有斑點</b>', comb: v => v ? '雞冠<b>大大的</b>' : '雞冠<b>小小的</b>', body: v => `羽毛是<b>${v}色</b>` };
// 出一題：6 隻雞，3 隻符合全部 3 個線索；另外 3 隻各有「剛好一個」線索不符合（所以三個都要看）
export function henPuzzle(got = 0) {
  const keys = mix(Object.keys(FEAT)), use = keys.slice(0, 3), want = {};
  for (const k of use) want[k] = FEAT[k][ri(0, FEAT[k].length - 1)];
  const make = bad => { const h = {}; for (const k of keys) h[k] = k in want ? want[k] : FEAT[k][ri(0, FEAT[k].length - 1)]; if (bad) h[bad] = mix(FEAT[bad].filter(v => v !== want[bad]))[0]; return h; };
  const list = mix([...[0, 1, 2].map(() => ({ h: make(), mine: true })), ...use.map(k => ({ h: make(k), mine: false }))]);
  let g = 0, left = got;
  list.forEach((o, i) => { if (o.mine && left > 0) { left--; g |= 1 << i; } });
  return { a: list.map(o => o.h), cl: use.map(k => [k, want[k]]), g };
}
const badClue = (S, i) => S.cl.find(([k, v]) => S.a[i][k] !== v);
export const clueText = S => S.cl.map(([k, v]) => SAY[k](v)).join('、');
const hex = n => '#' + n.toString(16).padStart(6, '0');
const henSvg = h => {
  const b = hex(BODY[h.body]), t = hex(TAIL[h.tail]), s = h.body === '白' ? '#4a3a34' : '#fff2d8';
  return `<svg viewBox="0 0 320 250" style="width:min(300px,42vw);max-height:34vh;background:#7ab858;border-radius:14px"><ellipse cx="160" cy="226" rx="92" ry="11" fill="#0003"/><path d="M138 196 V224 M136 224 L122 229 M138 224 L150 229 M178 196 V224 M176 224 L162 229 M178 224 L190 229" stroke="#e89a20" stroke-width="6" stroke-linecap="round"/>
  <g fill="${t}" stroke="#0004" stroke-width="2"><path d="M98 142 Q30 130 28 62 Q76 72 112 118Z"/><path d="M96 152 Q18 158 12 104 Q62 100 108 132Z"/><path d="M104 128 Q60 84 72 40 Q108 72 122 112Z"/></g>
  <ellipse cx="158" cy="150" rx="76" ry="56" fill="${b}" stroke="#0003" stroke-width="2"/><path d="M196 128 Q196 76 226 66 Q258 66 256 100 Q250 146 214 168Z" fill="${b}"/>
  <path d="M112 146 Q150 118 186 148 Q160 186 122 172Z" fill="#0002"/>${h.spot ? [[118, 128], [150, 112], [182, 122], [104, 156], [140, 146], [176, 158], [128, 180], [164, 184], [204, 146], [222, 116]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="6.5" fill="${s}"/>`).join('') : ''}
  <path d="${h.comb ? 'M206 72 Q198 34 216 46 Q218 14 236 38 Q252 18 254 46 Q268 46 256 76Z' : 'M220 68 Q218 56 228 60 Q232 50 240 59 Q248 56 248 69Z'}" fill="#e02a2a"/><path d="M256 88 L284 96 L256 106Z" fill="#f0a020"/><ellipse cx="252" cy="116" rx="7" ry="11" fill="#e02a2a"/><circle cx="238" cy="88" r="6" fill="#1a1a1a"/><circle cx="240" cy="86" r="2" fill="#fff"/></svg>`;
};
const dots = (n, c, w = 20) => `<i style="display:inline-block;width:${w}px;height:${w}px;margin:2px;border-radius:50%;background:radial-gradient(#fff,${c});box-shadow:0 0 6px ${c}"></i>`.repeat(n);

export function meadowQuests(C) {
  const { THREE, scene, loader, Q, P, H, EXTRA, FX2, toast, save, pause, pay, free, others, solid, addPot, addMat, raiseStones, PIN, HILL, LITE } = C;
  Q.rp ||= {};
  const RP = { hen: null, fish: false, girl: null, root: null };   // 再玩一次（只在記憶體）
  const spot = (x, z, pad = 1.5) => {
    const L = others();
    for (let r = 0; r <= 16; r++) for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2 + r, px = x + Math.sin(a) * r, pz = z + Math.cos(a) * r; if (free(px, pz, pad) && !L.some(o => Math.hypot(o.x - px, o.z - pz) < 4)) return [px, pz]; }
    return [x, z];
  };
  const reward = (k, name) => { const g = replayGold(Q.rp, k); if (g) pay(g); save(); toast(g ? `🎉 ${name}：再次完成！💰 金幣 +${g}` : `🎉 ${name}：再次完成！（今天的金幣拿過了）`); };
  const again = (name, go) => () => ask(`🔁 ${name}`, '要再玩一次嗎？每次的題目都不一樣喔！<br>（每天第一次可以拿 10 金幣）', [['再玩一次', go], ['下次再說']], pause);
  // 髮夾的 8 個藏身處先算好（要在加互動點之前算，不然會自己問自己）
  const PLACES = [[-12, 6], [-14, -8], [-4, -15], [10, -11], [15, 3], [7, 15], [-6, 16], [22, 12]].map(([x, z]) => spot(HILL.x + x, HILL.z + z, 1));

  // ════ ① 走失的雞 ════
  const COOP = { x: 0, z: 0 };
  [COOP.x, COOP.z] = spot(C.farmer.x - 5, C.farmer.z + 4, 2.4); solid(COOP.x, COOP.z, 1.9);
  loader.load('../模型/星落鎮/小物件/雞舍.glb', g => {
    const o = g.scene, b = new THREE.Box3().setFromObject(o), s = b.getSize(new THREE.Vector3()), k = 3 / s.y;
    o.scale.setScalar(k); o.position.set(COOP.x, H(COOP.x, COOP.z) - b.min.y * k, COOP.z); o.rotation.y = Math.atan2(C.farmer.x - COOP.x, C.farmer.z - COOP.z);
    o.traverse(m => { if (m.isMesh) { m.castShadow = !LITE; m.receiveShadow = true; } }); scene.add(o);
  }, undefined, () => {});
  const HOME = [[45, 30], [30, 38], [50, 66], [72, 64], [22, 52], [84, 30]], HENS = [], SEEN = new Set(), trail = [];
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
  // 一隻雞合成一個網格（一次繪製）：每個零件塗好顏色再併起來
  function henMesh(h) {
    const pos = [], nor = [], col = [], idx = [], c = new THREE.Color(), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    const add = (g, color, p, s = [1, 1, 1], r = [0, 0, 0]) => {
      g.applyMatrix4(m4.compose(new THREE.Vector3(...p), q.setFromEuler(e.set(...r)), new THREE.Vector3(...s)));
      const o = pos.length / 3; pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); c.set(color);
      for (let i = 0; i < g.attributes.position.count; i++) col.push(c.r, c.g, c.b);
      for (const i of g.index.array) idx.push(o + i); g.dispose();
    };
    const S = (r, a = 8, b = 6) => new THREE.SphereGeometry(r, a, b), b = BODY[h.body], t = TAIL[h.tail], sp = h.body === '白' ? 0x3a2a24 : 0xfff2d8;
    add(S(0.42, 12, 10), b, [0, 0.55, 0], [1, 0.9, 1.2]); add(S(0.25, 10, 8), b, [0, 0.98, 0.36], [1, 1.15, 1]);
    for (const s of [-1, 0, 1]) add(S(0.2), t, [s * 0.13, 0.9 + (s ? 0 : 0.1), -0.55], [0.5, 1.7, 0.8], [-0.7, 0, s * 0.35]);
    const k = h.comb ? 1.9 : 0.8;
    for (const z of [-0.1, 0, 0.1]) add(S(0.08, 6, 5), 0xe02a2a, [0, 1.22 + k * 0.045, 0.38 + z * k * 0.8], [0.6, k, 0.8 * Math.max(1, k * 0.7)]);
    add(new THREE.ConeGeometry(0.075, 0.2, 6), 0xf0a020, [0, 0.98, 0.66], [1, 1, 1], [Math.PI / 2, 0, 0]);
    for (const s of [-1, 1]) { add(S(0.035, 6, 5), 0x111111, [s * 0.17, 1.05, 0.52]); add(new THREE.CylinderGeometry(0.03, 0.03, 0.26, 5), 0xe89a20, [s * 0.15, 0.13, 0]); }
    if (h.spot) for (const [x, y, z] of [[1, 0.35, 0.3], [1, 0.05, -0.35], [0.95, -0.35, 0.2], [0.7, 0.8, -0.1], [0.8, 0.6, -0.65]]) for (const s of [-1, 1]) { const v = new THREE.Vector3(s * x, y, z).normalize(); add(S(0.075, 6, 5), sp, [v.x * 0.41, 0.55 + v.y * 0.37, v.z * 0.49]); }
    const g = new THREE.BufferGeometry();
    for (const [n, a] of [['position', pos], ['normal', nor], ['color', col]]) g.setAttribute(n, new THREE.Float32BufferAttribute(a, 3));
    g.setIndex(idx); return new THREE.Mesh(g, mat);
  }
  const henS = () => RP.hen || Q.henS, henOn = () => !!RP.hen || Q.hen === 'on', count = S => S.a.filter((_, i) => S.g & 1 << i && !badClue(S, i)).length;
  function clearHens() { HENS.forEach(o => { scene.remove(o.m); o.m.geometry.dispose(); }); HENS.length = 0; SEEN.clear(); }
  function putHens() {
    clearHens(); const S = henS(); if (!S) return; let k = 0;
    S.a.forEach((h, i) => {
      const got = !!(S.g & 1 << i), [x, z] = got ? [COOP.x + 2 + k++, COOP.z + 2.5] : spot(...HOME[i], 1.8), m = henMesh(h);
      m.position.set(x, H(x, z), z); scene.add(m); HENS.push({ i, m, x, z, tx: x, tz: z, t: Math.random() * 3, st: got ? 'home' : 'wild', n: 0 });
    });
  }
  function henPanel(o) {
    const S = henS(), h = S.a[o.i], bad = badClue(S, o.i), b = open('🐔 看看這隻雞', { pause, page: `找到 ${count(S)}/3` });
    b.innerHTML = `<div style="display:flex;gap:16px;align-items:center;justify-content:center">${henSvg(h)}<div class="q" style="text-align:left;flex:1;max-width:400px">阿穗的雞，3 個特徵都要符合：<br>${S.cl.map(([k, v]) => `・${SAY[k](v)}`).join('<br>')}</div></div><div class="msg">仔細看，是阿穗的雞嗎？</div><div class="ft"><button class="go">🐔 是！帶牠回家</button><button class="go b">不是牠</button></div>`;
    const [yes, no] = b.querySelectorAll('.go'), msg = b.querySelector('.msg'), has = k => SAY[k](h[k]);
    yes.onclick = () => { globalThis.LREC?.({ src: '晨星草原・找母雞', u: '觀察特徵', q: `阿穗的雞：${S.cl.map(([k, v]) => SAY[k](v)).join('；')}。這隻（${S.cl.map(([k]) => has(k)).join('；')}）是嗎？`, a: bad ? '不是牠' : '是', p: '是', ok: !bad });
      if (bad) { oops(); SEEN.add(o.i); yes.disabled = true; msg.innerHTML = `再看一次：阿穗的雞${SAY[bad[0]](bad[1])}，可是這隻的${has(bad[0])}。`; return; }
      S.g |= 1 << o.i; good(); o.n = HENS.filter(q => q.st === 'follow').length + 1; o.st = 'follow'; if (!RP.hen) Q.chick = count(S); save();
      const n = count(S); shut(); toast(n < 3 ? `🐔 找對了！牠跟著你走了（${n}/3）` : '🐔 3 隻都找到了！帶牠們回去找農夫阿穗！');
    };
    no.onclick = () => { globalThis.LREC?.({ src: '晨星草原・找母雞', u: '觀察特徵', q: `阿穗的雞：${S.cl.map(([k, v]) => SAY[k](v)).join('；')}。這隻（${S.cl.map(([k]) => has(k)).join('；')}）是嗎？`, a: bad ? '不是牠' : '是', p: '不是牠', ok: !!bad });
      if (!bad) { oops(); no.disabled = true; msg.innerHTML = '嗯……再把 3 個特徵一個一個對對看！'; return; }
      SEEN.add(o.i); pip(); shut(); toast(`👀 沒錯，不是牠！這隻的${has(bad[0]).replace(/<[^>]*>/g, '')}`);
    };
  }
  for (let i = 0; i < 6; i++) EXTRA.push({ get x() { return HENS[i]?.m.position.x ?? 999; }, get z() { return HENS[i]?.m.position.z ?? 999; }, r: 2.8, get txt() { return SEEN.has(i) ? '🐔 再看一次' : '🐔 看看這隻'; }, ok: () => henOn() && HENS[i]?.st === 'wild', act: () => henPanel(HENS[i]) });
  FX2.push((t, dt) => {
    if (!HENS.length) return;
    const L = trail[trail.length - 1]; if (!L || Math.hypot(P.x - L[0], P.z - L[1]) > 0.4) { trail.push([P.x, P.z]); if (trail.length > 40) trail.shift(); }
    for (const o of HENS) {
      if (o.st === 'gone') continue;
      const p = o.m.position, far = Math.hypot(P.x - p.x, P.z - p.z); o.m.visible = far < 70; if (!o.m.visible && o.st !== 'follow') continue;
      let sp = 2.2;
      if (o.st === 'follow') { const q = trail[Math.max(0, trail.length - 1 - o.n * 4)] || [P.x, P.z]; o.tx = q[0]; o.tz = q[1]; sp = Math.max(5, far * 2.2); if (far > 40) { p.x = o.tx; p.z = o.tz; } }
      else if ((o.t -= dt) <= 0) { o.t = 1.5 + Math.random() * 3; const a = Math.random() * 6.28, home = o.st === 'home', r = home ? 3.2 : 3; const nx = (home ? COOP.x : o.x) + Math.sin(a) * r, nz = (home ? COOP.z : o.z) + Math.cos(a) * r; if (home || free(nx, nz, 1.2)) { o.tx = nx; o.tz = nz; } }   // 只往走得到的地方晃
      const dx = o.tx - p.x, dz = o.tz - p.z, d = Math.hypot(dx, dz), go = d > (o.st === 'follow' ? 0.5 : 0.3);
      if (go) { const k = Math.min(1, sp * dt / d); p.x += dx * k; p.z += dz * k; o.m.rotation.y = Math.atan2(dx, dz); }
      p.y = H(p.x, p.z) + (go ? Math.abs(Math.sin(t * 12 + o.i)) * 0.1 : 0);
      o.m.rotation.x = !go && Math.sin(t * 1.3 + o.i * 2) > 0.5 ? 0.45 + Math.sin(t * 9) * 0.15 : 0;   // 停下來會低頭啄米
    }
  });
  const bringHome = () => { const S = henS(); for (const o of HENS) if (S && S.g & 1 << o.i) { o.st = 'home'; o.t = 0; } else { o.st = 'gone'; scene.remove(o.m); } };
  const henLines = S => ['我的 3 隻雞長得很像，這 3 個特徵都一樣：', `${clueText(S)}。`, '草原上還有別人家的雞混在一起，要<b>3 個特徵都對</b>才是我的喔！', '走到雞旁邊按「看看這隻」，找對了，牠就會排隊跟著你走。'];
  if (Q.hen === 'on') { if (!Q.henS) { Q.henS = henPuzzle(Math.min(3, Q.chick | 0)); save(); } putHens(); }   // 舊存檔做到一半：抓到的隻數照算
  if (Q.hen === 'done') { Q.henS ||= henPuzzle(3); putHens(); bringHome(); }   // 完成過：3 隻雞在雞舍旁散步
  const farmer = () => {
    if (RP.hen) {
      const S = RP.hen, n = count(S); if (n < 3) return [`再提醒一次：我的雞${clueText(S)}。還差 ${3 - n} 隻！`];
      bringHome(); RP.hen = null; good(); const L = ['哈哈，3 隻都找對了！你的眼睛真厲害！']; L.after = () => reward('hen', '走失的雞'); return L;
    }
    if (Q.hen === 'none') { Q.hen = 'on'; Q.chick = 0; Q.henS = henPuzzle(); putHens(); save(); return ['唉呀呀……早上開柵欄的時候，我的 3 隻雞跑出去了！', ...henLines(Q.henS), '（任務：找回 3 隻雞 0/3）']; }
    if (Q.hen === 'on' && Q.chick < 3) return [`還差 ${3 - Q.chick} 隻。我的雞${clueText(Q.henS)}。`, '3 個特徵要<b>全部符合</b>才對喔，拜託你了！'];
    if (Q.hen === 'on') {
      bringHome(); Q.hen = 'done'; Q.henV2 = true; addPot('small', 2); addMat([['蒼穹星砂', 1]]); save(); good();
      return ['哇！3 隻都回來了！謝謝你，小勇者！', '你看，牠們排隊走回雞舍了呢！', '這些給你，路上用得到。', '（獲得：星露小藥水 ×2、蒼穹星砂 ×1）', '對了，風車那邊的磨坊主麥叔好像在為數學煩惱，去看看他吧！'];
    }
    const L = ['雞都乖乖的在下蛋，多虧了你！', '聽說果樹上的蘋果，湖邊的漁夫很想要喔。'];
    L.after = again('走失的雞', () => { RP.hen = henPuzzle(); putHens(); C.say('農夫・阿穗', ['雞又跑出去啦！這次換 3 隻不一樣的。', ...henLines(RP.hen).slice(0, 3)]); }); return L;
  };

  // ════ ② 餵大魚 ════
  function fishGame() {
    const rp = RP.fish, W = 800, HH = 430; let n = rp ? 0 : Math.min(2, Q.feed | 0), miss = 0, raf = 0, last = 0, over = false;
    const win = () => {
      if (rp) { reward('fish', '餵大魚'); return; } if (Q.fisher === 'done') return;
      Q.fisher = 'done'; Q.feed = 3; Q.apple = Math.max(0, (Q.apple | 0) - 3); raiseStones(); save(); C.say('漁夫・湖伯', ['大魚吃飽了！看！踏腳石浮上來了！', '去小島看看吧，那裡好像藏著什麼閃閃發亮的東西。']);
    };
    const b = open('🍎 餵大魚', { pause, page: `吃到 ${n}/3`, shutCb: () => { over = true; cancelAnimationFrame(raf); RP.fish = false; if (n >= 3) win(); else if (!rp && n) toast('🍎 已經餵到的會記住，下次再繼續！'); } });
    b.innerHTML = `<div class="q">大魚躲在水裡，牠游過的地方會冒出一圈圈<b>漣漪</b>。<br>看看牠往哪裡游，點一下<b>牠前面的水面</b>，把蘋果丟過去！</div><canvas width="${W}" height="${HH}" style="display:block;width:100%;max-height:56vh;object-fit:contain;margin:8px auto 0;border-radius:14px;cursor:crosshair;touch-action:none"></canvas><div class="msg">最小、最亮的那一圈，就是大魚現在的位置。</div>`;
    const cv = b.querySelector('canvas'), g = cv.getContext('2d'), msg = b.querySelector('.msg'), pg = b.parentNode.querySelector('.pg');
    const F = { x: 180, y: 200, a: 0.2, v: 82, tx: 640, ty: 150, hap: 0 }, rings = []; let ap = null, rt = 0;
    fishGame.F = F;   // 測試用
    const pick = () => { let t = 0; do { F.tx = ri(90, W - 90); F.ty = ri(80, HH - 70); } while (Math.hypot(F.tx - F.x, F.ty - F.y) < 260 && ++t < 30); };
    const ring = (x, y, big) => rings.push({ x, y, r: big ? 10 : 4, a: big ? 0.9 : 0.75, v: big ? 60 : 17 });
    const xy = e => { const r = cv.getBoundingClientRect(), k = Math.min(r.width / W, r.height / HH); return [(e.clientX - r.left - (r.width - W * k) / 2) / k, (e.clientY - r.top - (r.height - HH * k) / 2) / k]; };
    cv.onpointerdown = e => {
      e.preventDefault(); if (ap || over || F.hap > 0 || n >= 3) return; const [x, y] = xy(e); if (x < 0 || y < 0 || x > W || y > HH) return;
      ap = { x0: W / 2, y0: HH + 10, x: Math.max(40, Math.min(W - 40, x)), y: Math.max(50, Math.min(HH - 40, y)), t: 0 }; tone(500, 900, 0.25, 'sine', 0.04);
    };
    const land = () => {
      const dx = ap.x - F.x, dy = ap.y - F.y, d = Math.hypot(dx, dy), front = dx * Math.cos(F.a) + dy * Math.sin(F.a); ring(ap.x, ap.y, true); tone(300, 120, 0.2, 'sine', 0.06); ap = null;
      if (d < 62) { n++; miss = 0; F.hap = 1.5; if (!rp) { Q.feed = n; save(); } good(); pg.textContent = `吃到 ${n}/3`; msg.innerHTML = n < 3 ? `😋 大魚一口吃掉了！（${n}/3）` : '🎉 大魚吃飽了！'; if (n >= 3) later(shut, 1700); return; }
      miss++; F.v = Math.max(48, F.v * 0.93);
      msg.innerHTML = d < 115 && front < 0 ? '差一點點！丟到大魚<b>後面</b>了，要丟在牠前面喔。' : d < 115 ? '差一點點！再靠近大魚一點。' : '蘋果漂回來了。先看漣漪往哪邊走，再丟到牠的前面！';
      if (miss === 2) msg.innerHTML += '<br>水變清了，看得到大魚的影子！';
    };
    const draw = now => {
      if (over) return; const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
      if (F.hap > 0) F.hap -= dt;
      else {
        if (Math.hypot(F.tx - F.x, F.ty - F.y) < 40) pick();
        let da = Math.atan2(F.ty - F.y, F.tx - F.x) - F.a; da = Math.atan2(Math.sin(da), Math.cos(da)); F.a += Math.max(-1.3 * dt, Math.min(1.3 * dt, da));
        F.x = Math.max(50, Math.min(W - 50, F.x + Math.cos(F.a) * F.v * dt)); F.y = Math.max(50, Math.min(HH - 45, F.y + Math.sin(F.a) * F.v * dt));
      }
      if ((rt -= dt) <= 0) { rt = 0.55; ring(F.x, F.y); }
      const bg = g.createLinearGradient(0, 0, 0, HH); bg.addColorStop(0, '#3f9fd0'); bg.addColorStop(1, '#1c5f92'); g.fillStyle = bg; g.fillRect(0, 0, W, HH);
      g.fillStyle = '#7ab858'; g.beginPath(); g.moveTo(0, 0); for (let x = 0; x <= W; x += 40) g.lineTo(x, 20 + Math.sin(x * 0.02) * 8); g.lineTo(W, 0); g.fill(); g.fillStyle = '#c8a870'; g.fillRect(W / 2 - 60, HH - 26, 120, 26);
      g.strokeStyle = '#ffffff22'; g.lineWidth = 3; for (let i = 0; i < 9; i++) { const x = (i * 137 + now * 0.012) % W, y = 60 + (i * 83) % 330; g.beginPath(); g.arc(x, y, 22, 3.5, 5.9); g.stroke(); }
      const al = F.hap > 0 ? 1 : miss >= 2 ? 0.38 : 0;
      if (al) {   // 大魚：吃到時跳出來；丟偏 2 次後看得到影子
        g.save(); g.globalAlpha = al; g.translate(F.x, F.y - (F.hap > 0 ? Math.abs(Math.sin(F.hap * 4)) * 26 : 0)); if (Math.cos(F.a) < 0) g.scale(-1, 1);
        g.fillStyle = F.hap > 0 ? '#ff9a4a' : '#0c3050'; g.beginPath(); g.ellipse(0, 0, 50, 24, 0, 0, 7); g.fill(); const w = Math.sin(now * 0.01) * 8; g.beginPath(); g.moveTo(-42, 0); g.lineTo(-76, -22 + w); g.lineTo(-68, w); g.lineTo(-76, 22 + w); g.fill();
        if (F.hap > 0) { g.fillStyle = '#fff'; g.beginPath(); g.arc(28, -6, 7, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(30, -6, 3.5, 0, 7); g.fill(); }
        g.restore();
      }
      for (let i = rings.length - 1; i >= 0; i--) { const r = rings[i]; r.r += r.v * dt; r.a -= dt * (r.v > 20 ? 0.8 : 0.3); if (r.a <= 0) { rings.splice(i, 1); continue; } g.strokeStyle = `rgba(255,255,255,${r.a})`; g.lineWidth = 3.5; g.beginPath(); g.ellipse(r.x, r.y, r.r * 1.35, r.r, 0, 0, 7); g.stroke(); }
      if (ap) {
        ap.t += dt / 0.9; const k = Math.min(1, ap.t), x = ap.x0 + (ap.x - ap.x0) * k, y = ap.y0 + (ap.y - ap.y0) * k - Math.sin(k * Math.PI) * 110;
        g.strokeStyle = '#ffe27a'; g.lineWidth = 3; g.setLineDash([7, 7]); g.beginPath(); g.ellipse(ap.x, ap.y, 34, 25, 0, 0, 7); g.stroke(); g.setLineDash([]);
        g.fillStyle = '#e0242a'; g.beginPath(); g.arc(x, y, 15, 0, 7); g.fill(); g.fillStyle = '#5cae42'; g.fillRect(x, y - 21, 9, 5); if (k >= 1) land();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
  }
  const fisher = () => {
    if (Q.fisher === 'none') { Q.fisher = 'on'; save(); if (Q.apple < 3) return ['湖中央那座小島，以前有一排踏腳石可以走過去。', '可是湖裡的大魚肚子餓，就把石頭頂到水底下了……', '先幫我準備 3 顆蘋果，我再教你怎麼餵牠！', '蘋果樹在風車農地附近，走到樹旁邊按「搖樹」試試看！', `（任務：準備 3 顆蘋果 ${Q.apple}/3）`]; }
    if (Q.fisher === 'on' && Q.apple < 3) return [`蘋果還差 ${3 - Q.apple} 顆。果樹在東南邊的農地旁邊喔。`];
    if (Q.fisher === 'on') { const L = [Q.feed ? `大魚已經吃了 ${Math.min(2, Q.feed)} 顆，再餵 ${Math.max(1, 3 - Q.feed)} 顆就飽了！` : '蘋果準備好了！大魚躲在水裡，要看<b>漣漪</b>才知道牠在哪。', '看清楚牠往哪邊游，把蘋果丟到牠的<b>前面</b>！']; L.after = fishGame; return L; }
    const L = ['湖裡的大魚吃飽了，心情很好。', '偶爾會看到魚跳出水面喔，仔細看！']; L.after = again('餵大魚', () => { RP.fish = true; fishGame(); }); return L;
  };

  // ════ ③ 星星髮夾：冷熱尋寶 ════
  const hud = document.createElement('div');
  hud.style.cssText = 'position:fixed;left:50%;top:14px;transform:translateX(-50%);display:none;z-index:30;text-align:center;pointer-events:none;font:bold 19px "Microsoft JhengHei",sans-serif;color:#fff;background:#12213acc;border:2px solid #c9a227;border-radius:16px;padding:4px 14px 6px;white-space:nowrap';
  hud.innerHTML = '<div style="font-size:34px;line-height:1.1;transition:transform .1s">⭐</div><span></span>'; document.body.appendChild(hud);
  const star = hud.firstChild, word = hud.lastChild; let bell = 0, wCd = 0;
  const pinIdx = () => RP.girl ? (RP.girl.found ? -1 : RP.girl.i) : (Q.girl === 'on' && !Q.pin ? Q.pinAt : -1);
  const hide = old => { let i; do i = ri(0, PLACES.length - 1); while (i === old); return i; };
  if (Q.girl === 'on' && !Q.pin && !PLACES[Q.pinAt]) { Q.pinAt = hide(-1); save(); }
  PIN.visible = false;
  EXTRA.push({ get x() { return PLACES[pinIdx()]?.[0] ?? 999; }, get z() { return PLACES[pinIdx()]?.[1] ?? 999; }, r: 3.2, txt: '✨ 找找草叢', ok: () => pinIdx() >= 0, act: () => {
    good(); tone(1320, 1760, 0.5, 'sine', 0.05, 0.3); if (RP.girl) RP.girl.found = true; else { Q.pin = true; save(); } toast('⭐ 找到了！星星髮夾藏在草叢裡！拿回花海給小葵吧！'); } });
  FX2.push((t, dt) => {
    const at = PLACES[pinIdx()]; if (!at) { if (hud.style.display !== 'none') hud.style.display = 'none'; return; }
    const d = Math.hypot(P.x - at[0], P.z - at[1]), on = d < 48; if ((hud.style.display === 'none') === on) hud.style.display = on ? 'block' : 'none'; if (!on) return;
    const k = Math.max(0, Math.min(1, 1 - (d - 2) / 44));
    if ((wCd -= dt) <= 0) { wCd = 0.2; const n = d < 3.2 ? '就在這裡！' : d < 8 ? '好燙好燙！' : d < 15 ? '好熱！' : d < 25 ? '暖暖的' : d < 36 ? '有一點點暖' : '冷冷的'; if (word.textContent !== n) word.textContent = n; star.style.filter = `grayscale(${(1 - k).toFixed(2)}) brightness(${(0.5 + k * 0.9).toFixed(2)})`; }
    if ((bell -= dt) <= 0) { bell = 0.22 + (1 - k) * 1.9; tone(700 + k * 900, 720 + k * 900, 0.18, 'sine', 0.012 + k * 0.035); star.style.transform = `scale(${1 + k * 0.35})`; setTimeout(() => { star.style.transform = ''; }, 110); }
  });
  const HOW = ['髮夾會跟你玩<b>冷熱遊戲</b>：到古樹之丘走走看，畫面上會出現一顆星星。', '越靠近，星星越<b>亮</b>、鈴聲越<b>急</b>；走遠了就會變暗、變慢。'];
  const girl = () => {
    if (RP.girl) { if (!RP.girl.found) return ['髮夾藏在古樹之丘。星星越亮、鈴聲越急，就越靠近喔！']; RP.girl = null; const L = ['哇，這次也找到了！你是尋寶高手！']; L.after = () => reward('girl', '星星髮夾'); return L; }
    if (Q.girl === 'none') { Q.girl = 'on'; if (!Q.pin) Q.pinAt = hide(-1); save(); return ['嗚嗚……我的星星髮夾不見了……', '我剛剛去西邊的<b>古樹之丘</b>看蝴蝶，一定是掉在那裡了……', ...HOW]; }
    if (Q.girl === 'on' && !Q.pin) return ['古樹之丘在西邊，拜託你了！', HOW[1]];
    if (Q.girl === 'on') { Q.girl = 'done'; save(); return ['是我的髮夾！謝謝你！', '跟你說一個秘密喔……', '晨曦瀑布的水聲後面，有一個發光的星星在唱歌。', '從瀑布旁邊沿著崖壁走，就能走到水的後面！', '（獲得提示：星紋碎片的位置）']; }
    const L = ['我現在要在花海裡數蝴蝶！一、二、三……'];
    L.after = again('星星髮夾', () => { RP.girl = { i: hide(Q.pinAt), found: false }; C.say('迷路的小孩・小葵', ['嘻嘻，我把髮夾藏在古樹之丘的另一個地方了！', HOW[1]]); }); return L;
  };

  // ════ ④ 樹根：平均分光點 ════
  const NM = ['左邊', '中間', '右邊'], sum = a => a.reduce((x, y) => x + y, 0);
  // r＝第幾堆：0 直接平分；1 有的樹根已經有光，要補到一樣多；2 先算出每條分到幾點
  function rootGame(r, done) {
    const b = open('🌱 把光平均分給樹根', { pause, page: `第 ${r + 1} 堆，共 3 堆` }), $ = s => b.querySelector(s);
    const end = () => { $('.ft').innerHTML = '<button class="go">✨ 樹根亮起來！</button>'; $('.ft .go').onclick = () => { shut(); done(); }; $('.ft').scrollIntoView({ block: 'nearest' }); };
    if (r === 2) {
      const k = ri(6, 9), N = 3 * k, set = new Set([k, N - 3, k + 3]); for (const d of mix([-1, 1, -2, 2, 4])) if (set.size < 6) set.add(k + d);
      const ops = [...set].sort((x, y) => x - y); rootGame.k = k;
      b.innerHTML = `<div class="q">最後一堆有 <b>${N}</b> 點光，好多！先算算看：<br>平均分給 3 條樹根，<b>每條會分到幾點</b>？</div><div class="pl" style="margin:10px auto;padding:8px;border-radius:14px;background:#0004;text-align:center">${dots(N, '#9aff6a')}</div><div class="ops">${ops.map(o => `<button>${o} 點</button>`).join('')}</div><div class="msg"></div><div class="ft"></div>`;
      const all = b.querySelectorAll('.ops button');
      all.forEach((e, i) => { e.onclick = () => { globalThis.LREC?.({ src: '晨星草原・樹根分光', s: 'math', u: '平均分', q: `${N} 點光平均分給 3 條樹根，每條幾點？`, a: k, p: ops[i], ok: ops[i] === k });
        if (ops[i] !== k) { e.classList.add('no'); e.disabled = true; oops(); $('.msg').innerHTML = ops[i] > k ? `每條 ${ops[i]} 點，3 條就要 ${ops[i] * 3} 點，光不夠分。再少一點！` : `每條 ${ops[i]} 點，3 條只用掉 ${ops[i] * 3} 點，還有剩。再多一點！`; return; }
        e.classList.add('ok'); good(); all.forEach(q => { q.disabled = true; }); $('.pl').innerHTML = `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${`<div style="background:#4a3018;border-radius:12px;padding:6px">${dots(k, '#9aff6a', 18)}</div>`.repeat(3)}</div>`;
        $('.msg').innerHTML = `⭕ ${k} ＋ ${k} ＋ ${k} ＝ ${N}，也就是 ${k} × 3 ＝ ${N}！`; end(); }; });
      return;
    }
    const k = r ? ri(5, 8) : ri(3, 5); let st = [0, 0, 0]; if (r) do st = [ri(0, k), ri(0, k), ri(0, k)]; while (new Set(st).size < 2 || 3 * k - sum(st) < 5 || 3 * k - sum(st) > 12);
    const pile0 = 3 * k - sum(st), v = [...st]; let pile = pile0; rootGame.k = k;
    b.innerHTML = `<div class="q">${r ? `樹根已經有一些光了。再放 <b>${pile0}</b> 點，讓 3 條樹根<b>一樣多</b>！` : `這裡有 <b>${pile0}</b> 點光。分給 3 條樹根，每條要<b>一樣多</b>！`}</div><div class="pl" style="min-height:64px;margin:10px auto;padding:8px;border-radius:14px;background:#0004;text-align:center"></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">${NM.map((n, i) => `<div class="rt" style="background:#4a3018;border:3px solid #8a6238;border-radius:16px;padding:8px;text-align:center"><div style="font-size:20px">${n}：<b class="ct" style="color:#c8ff9a;font-size:26px"></b> 點</div><div class="ds" style="min-height:62px;padding:4px"></div><button class="go" data-a="${i}" aria-label="${n}放一點" style="min-width:76px;padding:6px 14px;margin:3px;font-size:28px">＋</button><button class="go b" data-m="${i}" aria-label="${n}拿回一點" style="min-width:76px;padding:6px 14px;margin:3px;font-size:28px">－</button></div>`).join('')}</div><div class="msg">按 ＋ 放一點光進去，按 － 拿回來。</div><div class="ft"><button class="go ck">✨ 分好了！</button></div>`;
    const msg = $('.msg'), show = () => {
      $('.pl').innerHTML = `<div style="font-size:19px;color:#c8ff9a">還沒分的光：${pile} 點</div>` + dots(pile, '#9aff6a');
      b.querySelectorAll('.rt').forEach((e, i) => { e.querySelector('.ct').textContent = v[i]; e.querySelector('.ds').innerHTML = dots(st[i], '#ffe27a') + dots(v[i] - st[i], '#9aff6a'); e.querySelector('[data-a]').disabled = !pile; e.querySelector('[data-m]').disabled = v[i] <= st[i]; });
      $('.ck').disabled = pile > 0; }; show();
    b.querySelectorAll('[data-a]').forEach((e, i) => { e.onclick = () => { if (!pile) return; pile--; v[i]++; tone(500 + v[i] * 40, 700 + v[i] * 40, 0.12, 'sine', 0.05); show(); if (!pile) msg.innerHTML = '光都放完了！3 條一樣多嗎？'; }; });
    b.querySelectorAll('[data-m]').forEach((e, i) => { e.onclick = () => { if (v[i] <= st[i]) return; v[i]--; pile++; tone(500, 400, 0.12, 'sine', 0.04); show(); }; });
    $('.ck').onclick = () => { globalThis.LREC?.({ src: '晨星草原・樹根分光', s: 'math', u: '平均分', q: r ? `3 條樹根已經有 ${st.join('、')} 點光，再放 ${pile0} 點，讓每條一樣多` : `${pile0} 點光平均分給 3 條樹根`, a: [k, k, k].join('、'), p: v.join('、'), ok: v.every(x => x === k) });
      if (v.every(x => x === k)) { good(); msg.innerHTML = r ? `⭕ 每條都是 <b>${k}</b> 點，一樣多！` : `⭕ ${pile0} 點平均分成 3 份，每份 <b>${k}</b> 點！`; b.querySelectorAll('[data-a],[data-m]').forEach(e => { e.disabled = true; }); end(); return; }
      oops(); const mx = v.indexOf(Math.max(...v)), mn = v.indexOf(Math.min(...v)); msg.innerHTML = `還沒一樣多：${NM[mx]}有 ${v[mx]} 點，${NM[mn]}只有 ${v[mn]} 點。把光挪一挪，再試試看！`; };
  }
  const roots = {
    on: () => RP.root !== null, can: bit => !((RP.root !== null ? RP.root : Q.roots) & bit),
    play: (bit, lit) => { const rp = RP.root !== null, r = [1, 2, 4].filter(x => (rp ? RP.root : Q.roots) & x).length;
      rootGame(Math.min(2, r), () => { if (!rp) { lit(); return; } RP.root |= bit; toast(`🌱 樹根又喝飽了！（${r + 1}/3）`); if (RP.root === 7) { RP.root = null; setTimeout(() => reward('ranger', '古樹的樹根'), 1700); } }); },
    again: L => { if (RP.root === null) L.after = again('古樹的樹根', () => { RP.root = 0; C.say('護林人・松柏', ['古樹今天也想喝一點光呢！', '去大樹周圍摸摸那 3 條樹根，每條都有一堆新的光等你分。']); }); return L; } };
  return { farmer, fisher, girl, roots, RP, HENS, fishGame, rootGame, PLACES, COOP };
}
