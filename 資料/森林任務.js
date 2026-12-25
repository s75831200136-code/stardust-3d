// ════════ 迷霧森林 3 個任務改造（2026-12-25 v344）：觀察、推理、動手 ════════
// ① 小松鼠：看腳印、松果殼判斷岔路  ② 獵人三課：偷偷靠近先攻／連續答對 3 題／用一次必殺技  ③ 點亮霧燈：紅黃藍顏料調色
// 存檔：都在 FQ（跟著 stardust3d-forest-v1 的 fq 存）：sq.st＝每隻松鼠走到第幾步、hunt.n＝上完幾課、hunt.k＝連對幾題、lamp.col＝每盞燈要的顏色、rp＝再玩一次的獎勵日期
import { open, shut, ask, tone, good, oops, pip, ri, mix, replayGold } from './任務面板.js';

// ── 顏料調色：r 紅、y 黃、b 藍 各幾匙 → [名字, 色碼] ──
export function paint(r, y, b) {
  if (r && y && b) return ['咖啡色', 0x7a5236];
  if (!r && !y && !b) return ['', 0xe8e4da];
  if (!y && !b) return ['紅色', 0xe0302a]; if (!r && !b) return ['黃色', 0xffd21f]; if (!r && !y) return ['藍色', 0x2a5fd8];
  if (!b) return r === y ? ['橙色', 0xff8a1e] : r > y ? ['橘紅色', 0xf2552a] : ['橘黃色', 0xffae1e];
  if (!r) return y === b ? ['綠色', 0x3fae49] : y > b ? ['黃綠色', 0xa4cf35] : ['藍綠色', 0x1f9a9a];
  return r === b ? ['紫色', 0x8a3fc0] : r > b ? ['紅紫色', 0xb8358a] : ['藍紫色', 0x5a45c8];
}
const EASY = [[0, 1, 1], [1, 1, 0], [1, 0, 1]], HARD = [[2, 1, 0], [1, 2, 0], [0, 2, 1], [0, 1, 2], [2, 0, 1], [1, 0, 2]], INK = [['紅', '#e0302a'], ['黃', '#ffd21f'], ['藍', '#2a5fd8']];
const css = n => '#' + n.toString(16).padStart(6, '0');

// ── 線索圖：每張是一條小路，往上＝往前走 ──
const toe = (x, y, r = 3) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
const PRINT = {
  // 松鼠跳著走：長長的後腳（5 趾）落在小小的前腳（4 趾）前面
  松鼠: [-17, 17].map(x => `<ellipse cx="${x}" cy="-8" rx="6.5" ry="13"/>${[-8, -4, 0, 4, 8].map(d => toe(x + d * 1.1, -26 + Math.abs(d) * 0.5, 2.6)).join('')}`).join('') + [-7, 7].map(x => `<circle cx="${x}" cy="20" r="5"/>${[-6, -2, 2, 6].map(d => toe(x + d * 0.8, 11 + Math.abs(d) * 0.3, 1.9)).join('')}`).join(''),
  鹿: [[-10, 12], [10, -14]].map(([x, y]) => `<path d="M${x - 1} ${y + 13} Q${x - 13} ${y + 6} ${x - 2} ${y - 15}Z M${x + 1} ${y + 13} Q${x + 13} ${y + 6} ${x + 2} ${y - 15}Z"/>`).join(''),
  小鳥: [[-11, 14], [11, -12]].map(([x, y]) => `<path d="M${x} ${y + 14} V${y - 14} M${x} ${y} L${x - 11} ${y - 11} M${x} ${y} L${x + 11} ${y - 11}" fill="none" stroke="#3a2412" stroke-width="4" stroke-linecap="round"/>`).join(''),
  山貓: [[-10, 13], [10, -13]].map(([x, y]) => `<ellipse cx="${x}" cy="${y + 4}" rx="9" ry="7"/>${[[-9, -5], [-3.5, -10], [3.5, -10], [9, -5]].map(([a, c]) => toe(x + a, y + c, 3.8)).join('')}`).join(''),
  山豬: [[-10, 13], [10, -13]].map(([x, y]) => `<ellipse cx="${x - 4.5}" cy="${y}" rx="4.6" ry="11"/><ellipse cx="${x + 4.5}" cy="${y}" rx="4.6" ry="11"/>${toe(x - 9, y + 14, 2.8)}${toe(x + 9, y + 14, 2.8)}`).join('') };
const LEAF = (x, y, a, c) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M-17 0 Q0 -14 17 0 Q0 14 -17 0Z M-17 0H17" fill="${c}" stroke="#0004" stroke-width="1.5"/>`;
const ITEM = {
  啃過的松果: `<g transform="translate(110 120) rotate(18)"><path d="M-6 52 Q-13 0 -7 -44 Q0 -56 7 -44 Q13 0 6 52Z" fill="#a8703c" stroke="#4a2c12" stroke-width="2"/>${[-34, -20, -6, 8, 22, 36].map(y => `<path d="M-10 ${y} L10 ${y + 5}" stroke="#4a2c12" stroke-width="2"/>`).join('')}<path d="M-10 -40 L-20 -56 L-4 -50Z M9 -42 L20 -54 L3 -52Z" fill="#7a4a22"/></g>${[[48, 80], [62, 176], [160, 178], [176, 96], [40, 140], [150, 58], [92, 208], [184, 146]].map(([x, y], i) => `<path transform="translate(${x} ${y}) rotate(${i * 47})" d="M-10 6 Q0 -14 10 6 Q0 10 -10 6Z" fill="#8a5628" stroke="#4a2c12" stroke-width="1.5"/>`).join('')}`,
  完整的松果: `<g transform="translate(110 125)"><ellipse rx="42" ry="58" fill="#7a4a22" stroke="#3a2412" stroke-width="2"/>${[-40, -24, -8, 8, 24, 40].map((y, r) => [-28, -9, 10, 29].map(x => { const w = Math.sqrt(1 - (y / 58) ** 2) * 42; return Math.abs(x + (r % 2) * 5) < w ? `<path transform="translate(${x + (r % 2) * 5 - 3} ${y})" d="M-10 -5 Q0 13 10 -5 Q0 -10 -10 -5Z" fill="#a8703c" stroke="#3a2412" stroke-width="1.5"/>` : ''; }).join('')).join('')}</g>`,
  有圓洞的堅果: [[80, 95, 0], [138, 135, 30], [84, 178, -25]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><ellipse rx="25" ry="29" fill="#b87a3c" stroke="#4a2c12" stroke-width="2"/><path d="M-24 -9 Q0 -34 24 -9 Q0 -17 -24 -9Z" fill="#7a4a22"/><circle cx="3" cy="7" r="9" fill="#2a1808"/></g>`).join(''),
  被咬一口的紅果子: [[82, 105], [142, 150], [84, 180]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="23" fill="#d8322a" stroke="#6a1410" stroke-width="2"/><path d="M${x + 4} ${y - 24} Q${x + 30} ${y - 16} ${x + 24} ${y + 8} Q${x + 6} ${y - 4} ${x + 4} ${y - 24}Z" fill="#ffe8b0"/>`).join('') };
function road({ who, back, old, item }) {
  const at = [[90, 208], [122, 128], [96, 48]];
  return `<svg viewBox="0 0 220 250" style="width:100%;max-height:36vh;display:block;border-radius:12px"><rect width="220" height="250" fill="#4f8a3a"/><path d="M30 250 Q14 130 42 0 H178 Q206 130 190 250Z" fill="#c89a62"/>${item ? ITEM[item] : at.map(([x, y]) => `<g transform="translate(${x} ${y}) rotate(${back ? 180 : 0}) scale(1.05)" fill="#3a2412" opacity="${old ? 0.38 : 1}">${PRINT[who]}</g>`).join('')}${old ? [[74, 200, 20, '#d8902a'], [118, 216, -40, '#b8582a'], [140, 120, 60, '#d8b02a'], [102, 138, -15, '#b8582a'], [80, 46, 35, '#d8902a'], [120, 60, -50, '#d8b02a'], [150, 180, 10, '#c86a2a']].map(l => LEAF(...l)).join('') : ''}</svg>`;
}
const OTHERS = ['鹿', '小鳥', '山貓', '山豬'];
// 一個岔路：3 條小路，w＝選錯時說的話；第一個是對的，再打散
function fork(kind) {
  const o = mix(OTHERS), wrongAnimal = a => ({ who: a, w: `這是<b>${a}</b>的腳印。松鼠的腳印是兩大兩小，再找找看！` });
  const L = kind === 'who' ? { q: '哪一條路上，是<b>小松鼠</b>的腳印？', h: '松鼠跳著走，腳印是<b>兩大兩小</b>：後腳長長的，前腳小小圓圓的。', r: [{ who: '松鼠' }, wrongAnimal(o[0]), wrongAnimal(o[1])] }
    : kind === 'way' ? { q: '小松鼠<b>往前走</b>的是哪一條路？', h: '松鼠跳的時候，長長的後腳會落在小小的前腳<b>前面</b>。後腳那一頭，就是牠要去的方向。', r: [{ who: '松鼠' }, { who: '松鼠', back: 1, w: '這是松鼠沒錯，可是後腳朝著我們，牠是<b>走回來</b>的。再看看！' }, wrongAnimal(o[0])] }
    : kind === 'new' ? { q: '小松鼠<b>剛剛</b>走過的是哪一條路？', h: '剛踩的腳印很清楚；舊的腳印會變淡，還會被落葉蓋住。', r: [{ who: '松鼠' }, { who: '松鼠', old: 1, w: '這是松鼠沒錯，可是腳印很淡，還蓋著落葉，是<b>以前</b>走的。' }, wrongAnimal(o[0])] }
    : { q: '小松鼠吃完東西，往哪一條路走了？', h: '松鼠會把松果的鱗片一片一片咬下來，最後只剩中間那一根。', r: [{ item: '啃過的松果' }, ...mix([{ item: '完整的松果', w: '這顆松果還好好的，沒有人吃過。' }, { item: '有圓洞的堅果', w: '堅果上有小圓洞，這是<b>森林老鼠</b>咬的。' }, { item: '被咬一口的紅果子', w: '松鼠最愛的是松果。紅果子是別的動物吃的。' }]).slice(0, 2)] };
  L.r[0].ok = 1; L.r = mix(L.r); return L;
}

export function forestQuests(C) {
  const { THREE, scene, Q, FQ, P, H, EXTRA, FX2, LAMPS, lampOn, toast, save, pause, pay, addPot, spot, label, granny, say, LITE } = C;
  FQ.rp ||= {}; FQ.sq ||= { st: [0, 0, 0] }; FQ.lamp.col ||= mix([0, 1, 2]);
  const RP = { sq: null, hunt: null, lamp: null };   // 再玩一次（只在記憶體）
  const reward = (k, name) => { const g = replayGold(FQ.rp, k); if (g) pay(g); save(); toast(g ? `🎉 ${name}：再次完成！💰 金幣 +${g}` : `🎉 ${name}：再次完成！（今天的金幣拿過了）`); };
  const again = (L, name, go) => { L.after = () => ask(`🔁 ${name}`, '要再玩一次嗎？每次都不太一樣喔！<br>（每天第一次可以拿 10 金幣）', [['再玩一次', go], ['下次再說']], pause); return L; };

  // ════ ① 小松鼠 ════
  // 每隻：岔路 1 → 岔路 2 → 躲起來的地方。st：0、1＝在第幾個岔路，2＝找得到松鼠了，3＝跟著勇者走
  const ROUTE = [[[70, -38], [58, -33], [46, -30]], [[66, -70], [55, -75], [44, -72]], [[56, -46], [44, -46], [33, -44]]].map(R => R.map(([x, z]) => spot(x, z)));
  const KIND2 = mix(['cone', 'way', 'new']), SQ = [], trail = [];
  const st = () => RP.sq || FQ.sq.st, on = () => !!RP.sq || Q.hen === 'on', got = () => st().filter(s => s >= 3).length;
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const GEO = (() => {   // 松鼠合成一個網格（三隻共用）
    const pos = [], nor = [], col = [], idx = [], c = new THREE.Color(), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    const add = (g, color, p, s = [1, 1, 1], r = [0, 0, 0]) => { g.applyMatrix4(m4.compose(new THREE.Vector3(...p), q.setFromEuler(e.set(...r)), new THREE.Vector3(...s))); const o = pos.length / 3; pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); c.set(color); for (let i = 0; i < g.attributes.position.count; i++) col.push(c.r, c.g, c.b); for (const i of g.index.array) idx.push(o + i); g.dispose(); };
    const S = (r, a = 9, b = 7) => new THREE.SphereGeometry(r, a, b), A = 0xb8652c, B = 0xfff0d8;
    add(S(0.36, 12, 9), A, [0, 0.42, 0], [0.9, 1.05, 1.1]); add(S(0.24), B, [0, 0.4, 0.2], [0.9, 1.1, 0.9]); add(S(0.27, 12, 9), A, [0, 0.9, 0.24]); add(S(0.13), B, [0, 0.83, 0.43], [1.1, 0.8, 0.8]);
    for (const s of [-1, 1]) { add(new THREE.ConeGeometry(0.08, 0.24, 6), 0x8a4418, [s * 0.15, 1.18, 0.2]); add(S(0.045, 6, 5), 0x111111, [s * 0.12, 0.96, 0.46]); add(S(0.09, 7, 5), A, [s * 0.18, 0.08, 0.24], [0.9, 0.7, 1.5]); add(S(0.07, 7, 5), A, [s * 0.14, 0.52, 0.36], [0.9, 0.9, 1.5]); }
    add(S(0.035, 6, 5), 0x3a1a10, [0, 0.87, 0.55]);
    add(S(0.25), 0xc87a3c, [0, 0.55, -0.5], [0.8, 1.5, 0.8], [-0.25, 0, 0]); add(S(0.26), 0xd89050, [0, 1.05, -0.6], [0.85, 1.2, 0.8], [0.35, 0, 0]);
    const g = new THREE.BufferGeometry(); for (const [n, a] of [['position', pos], ['normal', nor], ['color', col]]) g.setAttribute(n, new THREE.Float32BufferAttribute(a, 3)); g.setIndex(idx); return g; })();
  // 地上的腳印：一張小圖＋一次繪製
  const MAX = 90, tex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#fff'; const el = (x, y, a, b) => { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); }; for (const x of [17, 47]) { el(x, 24, 6, 13); for (const d of [-6, 0, 6]) el(x + d, 6 + Math.abs(d) * 0.4, 2.6, 2.6); } for (const x of [25, 39]) el(x, 52, 5, 6); const t = new THREE.CanvasTexture(c); return t; })();
  const PG = new THREE.PlaneGeometry(1.15, 1.15); PG.rotateX(-Math.PI / 2); PG.rotateY(Math.PI);
  const prints = new THREE.InstancedMesh(PG, new THREE.MeshBasicMaterial({ map: tex, color: 0xffedb0, transparent: true, opacity: 0.92, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), MAX); prints.frustumCulled = false; prints.count = 0; prints.visible = false; scene.add(prints);
  const MARK = ROUTE.map(R => { const l = label('🔍 線索', R[0][0], 0, R[0][1], '#ffe27a', 0.95); l.visible = false; return l; });
  function drawPrints() {
    let n = 0; const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
    const put = (x, z, a) => { if (n < MAX) prints.setMatrixAt(n++, m.compose(v.set(x, H(x, z) + 0.07, z), q.setFromAxisAngle(up, a), one)); };
    if (on()) st().forEach((s, i) => { const R = ROUTE[i]; if (s >= 3) return;
      for (let k = 0; k < s; k++) { const [x, z] = R[k], [X, Z] = R[k + 1], d = Math.hypot(X - x, Z - z), a = Math.atan2(X - x, Z - z); for (let t = 1.5; t < d - 0.8; t += 1.5) put(x + (X - x) * t / d, z + (Z - z) * t / d, a); }
      if (s < 2) { const [x, z] = R[s], a0 = Math.atan2(R[s + 1][0] - x, R[s + 1][1] - z); for (const o of [-0.9, 0, 0.9]) for (const t of [1.7, 3]) put(x + Math.sin(a0 + o) * t, z + Math.cos(a0 + o) * t, a0 + o); } });
    prints.count = n; prints.visible = n > 0; prints.instanceMatrix.needsUpdate = true;
    MARK.forEach((l, i) => { const s = st()[i]; l.visible = on() && s < 2; if (l.visible) { const [x, z] = ROUTE[i][s]; l.position.set(x, H(x, z) + 1.7, z); } });
  }
  function sync() {   // 依進度擺松鼠、腳印
    if (!RP.sq) Q.chick = Q.hen === 'done' ? 3 : got();
    const show = i => Q.hen === 'done' && !RP.sq ? 'home' : !on() ? '' : st()[i] >= 3 ? 'follow' : st()[i] === 2 ? 'hide' : '';
    for (let i = 0; i < 3; i++) { const s = show(i); let o = SQ[i]; if (!s) { if (o) { scene.remove(o.m); SQ[i] = null; } continue; }
      if (!o) { const [x, z] = s === 'hide' ? ROUTE[i][2] : s === 'home' ? [granny.x + 2, granny.z + 2] : [P.x, P.z]; o = SQ[i] = { m: new THREE.Mesh(GEO, mat), t: 0, tx: x, tz: z }; o.m.castShadow = !LITE; o.m.position.set(x, H(x, z), z); scene.add(o.m); }
      o.st = s; o.n = st().filter((v, j) => v >= 3 && j < i).length + 1; }
    drawPrints();
  }
  function forkPanel(i) {
    const s = st()[i], L = fork(s ? KIND2[i] : 'who'), b = open('🔍 小松鼠往哪邊走？', { pause, page: `岔路 ${s + 1}/2` });
    b.innerHTML = `<div class="q">${L.q}</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:10px 0 2px">${['左邊', '中間', '右邊'].map((n, k) => `<button data-k="${k}" style="padding:7px;border:3px solid #c9a227;border-radius:16px;background:#ffffff18;color:#ffe27a;font-size:21px">${road(L.r[k])}<div style="margin-top:6px">走${n}</div></button>`).join('')}</div><div class="msg">💡 ${L.h}</div>`;
    forkPanel.ok = L.r.findIndex(r => r.ok);
    b.querySelectorAll('[data-k]').forEach((e, k) => { e.onclick = () => { const r = L.r[k], nm = x => x.item || `${x.who}的腳印${x.back ? '（走回來的）' : x.old ? '（以前的）' : ''}`; globalThis.LREC?.({ src: '迷霧森林・找小松鼠', u: '觀察推理', q: L.q, a: nm(L.r.find(x => x.ok)), p: nm(r), ok: !!r.ok });
      if (!r.ok) { oops(); e.disabled = true; e.style.opacity = 0.4; b.querySelector('.msg').innerHTML = `${r.w}<br>💡 ${L.h}`; return; }
      st()[i] = s + 1; good(); save(); shut(); sync(); toast(s ? '🐾 判斷對了！跟著腳印走，小松鼠就躲在前面！' : '🐾 判斷對了！跟著腳印走到下一個岔路'); }; });
  }
  for (let i = 0; i < 3; i++) {
    EXTRA.push({ get x() { return ROUTE[i][Math.min(1, st()[i])][0]; }, get z() { return ROUTE[i][Math.min(1, st()[i])][1]; }, r: 3.2, txt: '🔍 看看線索', ok: () => on() && st()[i] < 2, act: () => forkPanel(i) });
    EXTRA.push({ x: ROUTE[i][2][0], z: ROUTE[i][2][1], r: 3.2, txt: '🐿️ 輕輕叫牠', ok: () => on() && st()[i] === 2, act: () => { st()[i] = 3; good(); sync(); save(); const n = got(); toast(n < 3 ? `🐿️ 小松鼠跟著你走了（${n}/3）` : '🐿️ 3 隻都找到了！帶牠們回去找松鼠奶奶！'); } });
  }
  let chirp = 0;
  FX2.push((t, dt) => {
    const T = trail[trail.length - 1]; if (on() && (!T || Math.hypot(P.x - T[0], P.z - T[1]) > 0.4)) { trail.push([P.x, P.z]); if (trail.length > 40) trail.shift(); }
    for (const o of SQ) { if (!o) continue; const p = o.m.position, far = Math.hypot(P.x - p.x, P.z - p.z); o.m.visible = far < 60; if (!o.m.visible && o.st !== 'follow') continue; let sp = 2.6;
      if (o.st === 'hide') { o.m.rotation.y = Math.atan2(P.x - p.x, P.z - p.z); p.y = H(p.x, p.z) + Math.max(0, Math.sin(t * 3)) * 0.12; if (far < 16 && (chirp -= dt) <= 0) { chirp = 1.6; tone(2100, 2700, 0.07, 'sine', 0.025); tone(2100, 2700, 0.07, 'sine', 0.025, 0.12); } continue; }
      if (o.st === 'follow') { const q = trail[Math.max(0, trail.length - 1 - o.n * 4)] || [P.x, P.z]; o.tx = q[0]; o.tz = q[1]; sp = Math.max(5, far * 2.2); if (far > 40) { p.x = o.tx; p.z = o.tz; } }
      else if ((o.t -= dt) <= 0) { o.t = 1.5 + Math.random() * 3; const a = Math.random() * 6.28; o.tx = granny.x + Math.sin(a) * 3.2; o.tz = granny.z + Math.cos(a) * 3.2; }
      const dx = o.tx - p.x, dz = o.tz - p.z, d = Math.hypot(dx, dz), go = d > 0.4; if (go) { const k = Math.min(1, sp * dt / d); p.x += dx * k; p.z += dz * k; o.m.rotation.y = Math.atan2(dx, dz); }
      p.y = H(p.x, p.z) + (go ? Math.abs(Math.sin(t * 11 + o.n)) * 0.22 : 0); }
  });
  const HOWS = ['小松鼠跳著走，腳印是<b>兩大兩小</b>：後腳長長的、前腳小小的。', '從我家旁邊的 <b>🔍 線索</b> 開始找，跟著<b>發亮的腳印</b>走，遇到岔路就停下來，看清楚線索再決定走哪邊！'];
  const grannyTalk = () => {
    if (RP.sq) { if (got() < 3) return [`還差 ${3 - got()} 隻。找到 <b>🔍 線索</b>，看清楚再選路吧！`]; RP.sq = null; sync(); const L = ['又全部找回來了！你真是小偵探！']; L.after = () => reward('sq', '小松鼠'); good(); return L; }
    if (Q.hen === 'none') { Q.hen = 'on'; FQ.sq.st = [0, 0, 0]; sync(); save(); return ['哎呀呀，我的 3 隻小松鼠跑進林道裡了……', '霧這麼濃，可是牠們會留下<b>腳印</b>，還有吃剩的<b>松果殼</b>。', ...HOWS, '（任務：找回小松鼠 0/3）']; }
    if (Q.hen === 'on' && got() < 3) return [`還差 ${3 - got()} 隻……找到 <b>🔍 線索</b>，看清楚再選路吧！`, HOWS[0]];
    if (Q.hen === 'on') { Q.hen = 'done'; pay(120); sync(); save(); good(); return ['3 隻都回來了！謝謝你！', '這是奶奶存的 120 金幣，拿去買裝備吧。', '對了，告訴你一個秘密——', '林道北邊有一棵空心的老樹，樹洞裡會發出星星一樣的光……', '（獲得 💰 120，以及星紋碎片的線索）']; }
    return again(['小松鼠們在吃松果，好乖好乖。'], '小松鼠', () => { RP.sq = [0, 0, 0]; KIND2.splice(0, 3, ...mix(['cone', 'way', 'new'])); SQ.forEach((o, i) => { if (o) { scene.remove(o.m); SQ[i] = null; } }); sync(); say('松鼠奶奶', ['牠們又溜出去玩了！', ...HOWS]); });
  };

  // ════ ② 獵人三課 ════
  const LESSON = [
    { t: '第 1 課：偷偷靠近', g: '從<b>背後</b>慢慢走近一隻<b>草露史萊姆</b>，碰到牠就能先攻，然後打贏牠。', tip: '用走的，不要跑！也不要揮劍。牠頭上沒有出現「！」就對了。' },
    { t: '第 2 課：看清楚再出手', g: '和魔物戰鬥，<b>連續答對 3 題</b>。', tip: '哪一種魔物都可以。這場不夠，下一場可以接著算。' },
    { t: '第 3 課：全力一擊', g: '在戰鬥裡放出一次<b>必殺技</b>。選好招以後，要<b>答對</b>才放得出來。', tip: '答對會累積能量，能量滿 100 就會出現「必殺技」按鈕，會存到下一場。' }];
  const hunt = () => RP.hunt || (FQ.hunt.s === 'on' ? FQ.hunt : null), lesson = n => [`${LESSON[n].t}<br>${LESSON[n].g}`, `小提示：${LESSON[n].tip}`];
  function battleEnd(b, res) {   // 每場戰鬥結束時由地圖呼叫
    const h = hunt(), B = window.__BT; if (!h || h.n >= 3 || !b || !B) return; const win = res === true || res === 'win', slime = b.m?.type === '草露史萊姆'; let ok = false, msg = '';
    if (h.n === 0) { ok = win && slime && b.first && !b.why; if (!ok && slime) msg = !win ? '' : b.first ? '🎯 揮劍也很厲害！不過這一課要<b>不揮劍</b>，從背後走過去碰牠' : '🎯 被牠發現了！從背後慢慢走，再試一次'; }
    else if (h.n === 1) { let k = h.k | 0; for (const r of B.hist || []) { k = r ? k + 1 : 0; if (k >= 3) { ok = true; break; } } h.k = ok ? 0 : k; if (!ok) msg = k ? `🎯 已經連續答對 ${k} 題，下一場接著算！` : '🎯 這次斷掉了，沒關係，再試一次！'; }
    else { ok = !!B.ultHit; if (!ok) msg = B.ultUsed ? '🎯 這次答錯，必殺技沒放出來。能量再集滿，答對就會成功！' : '🎯 能量會存到下一場，滿了就用必殺技！'; }
    if (ok) { h.n++; if (h.n >= 3 && !RP.hunt) h.s = 'ready'; save(); msg = h.n >= 3 ? '✔ 獵人三課都完成了！回去找小獵人阿竹吧' : `✔ 通過了！（${h.n}/3）接著是${LESSON[h.n].t.replace('：', '「')}」`; setTimeout(good, 2300); } else if (h === FQ.hunt) save();
    if (msg) setTimeout(() => toast(msg.replace(/<[^>]*>/g, '')), 2300);
  }
  const hunter = () => {
    const q = FQ.hunt;
    if (RP.hunt) { const h = RP.hunt; if (h.n < 3) return lesson(h.n); RP.hunt = null; const L = ['三課又全部通過！我也要更努力練習！']; L.after = () => reward('hunt', '獵人三課'); return L; }
    if (q.s === 'none') { q.s = 'on'; q.n = 0; save(); return ['你好！我是獵人阿杉的徒弟，阿竹。', '師父教我「<b>獵人三課</b>」，每一課都有一個小目標。', '沒有做到也沒關係，可以一直試，不會扣東西！', ...lesson(0), '（任務：獵人三課 0/3）']; }
    if (q.s === 'on') return [`獵人三課完成 ${q.n} / 3 課了！`, ...lesson(Math.min(2, q.n))];
    if (q.s === 'ready') { q.s = 'done'; pay(40); addPot('small', 2); save(); good(); return ['三課都通過了！你比我厲害多了……', '這是師父給我的 <b>🧪 星露小藥水 ×2</b>，還有 <b>💰 40</b>，送你！', '等我長大，也要跟你一起去打星焰獅王！']; }
    return again(['我每天都在練習。總有一天，我也要當上真正的獵人！'], '獵人三課', () => { RP.hunt = { n: 0, k: 0 }; say('小獵人・阿竹', ['好！我們從第 1 課重新開始！', ...lesson(0)]); });
  };

  // ════ ③ 點亮霧燈：調顏料 ════
  const want = i => RP.lamp ? HARD[RP.lamp.col[i]] : EASY[FQ.lamp.col[i]];
  const lightUp = L => { const c = paint(...want(L.i))[1]; L.mat.color.set(c); L.mat.emissive.set(c); L.lt.color.set(c); lampOn(L); }, dark = L => { L.mat.color.set(0xfff0c0); L.mat.emissive.set(0xffc860); L.mat.emissiveIntensity = 0.05; L.lt.intensity = 0; };
  const lit = () => RP.lamp ? RP.lamp.lit : FQ.lamp.lit;
  function lamps() { LAMPS.forEach(L => (lit().includes(L.i) ? lightUp : dark)(L)); }
  function lampPanel(L) {
    const w = want(L.i), [name, c] = paint(...w), v = [0, 0, 0], b = open('🏮 調出霧燈的顏色', { pause, page: `點亮 ${lit().length}/3` }); let seq = [];
    const drop = (h, z = 74) => `<svg viewBox="0 0 80 96" style="width:${z}px;height:${z * 1.2}px"><path d="M40 4 Q74 46 70 64 A30 30 0 0 1 10 64 Q6 46 40 4Z" fill="${h}" stroke="#fff" stroke-width="3"/><ellipse cx="28" cy="62" rx="6" ry="12" fill="#fff6"/></svg>`;
    b.innerHTML = `<div class="q">這盞燈要<b>${name}</b>。用紅、黃、藍 3 種<b>顏料</b>，把它調出來！${RP.lamp ? '<br>（有一種顏料要多放一點）' : ''}</div>
    <div style="display:flex;align-items:center;justify-content:space-evenly;margin:12px 0"><div style="text-align:center;font-size:20px">${drop(css(c), 84)}<br>要這個顏色</div><div style="text-align:center;font-size:20px"><svg class="bowl" viewBox="0 0 240 130" style="width:min(250px,36vw)"><path d="M12 34 Q20 122 120 124 Q220 122 228 34Z" fill="#8a9ab0" stroke="#fff" stroke-width="3"/><ellipse class="pt" cx="120" cy="38" rx="98" ry="25" stroke="#fff" stroke-width="3"/></svg><br><span class="nm"></span></div></div>
    <div class="ft">${INK.map(([n, h], k) => `<button data-c="${k}" style="min-width:128px;min-height:72px;margin:5px;border:3px solid #fff;border-radius:18px;background:${h};color:${k === 1 ? '#4a2a00' : '#fff'};font-size:23px">＋ ${n}色</button>`).join('')}</div><div class="msg">按顏料，放一匙到碗裡（最多 4 匙）。</div><div class="ft"><button class="go ck">✨ 塗上燈罩</button><button class="go b wash">洗掉重來</button></div>`;
    const $ = s => b.querySelector(s), show = () => { const [n, h] = paint(...v); $('.pt').setAttribute('fill', css(h)); $('.nm').innerHTML = seq.length ? `${seq.map(k => INK[k][0]).join('＋')} → <b>${n}</b>` : '碗是空的'; $('.ck').disabled = !seq.length; b.querySelectorAll('[data-c]').forEach(e => { e.disabled = seq.length >= 4; e.style.opacity = seq.length >= 4 ? 0.45 : 1; }); }; show();
    b.querySelectorAll('[data-c]').forEach((e, k) => { e.onclick = () => { if (seq.length >= 4) return; seq.push(k); v[k]++; tone(420 + k * 120, 300 + k * 90, 0.16, 'sine', 0.06); show(); }; });
    const wash = () => { seq = []; v.fill(0); show(); }; $('.wash').onclick = () => { wash(); pip(); $('.msg').innerHTML = '碗洗乾淨了，再調一次！'; };
    $('.ck').onclick = () => {
      const [n] = paint(...v); globalThis.LREC?.({ src: '迷霧森林・調燈的顏色', u: '顏色混合', q: `用紅、黃、藍顏料調出${name}`, a: INK.flatMap(([c], k) => Array(w[k]).fill(c)).join('＋') + `（變成${name}）`, p: `${seq.map(k => INK[k][0]).join('＋')}（變成${n}）`, ok: n === name });
      if (n !== name) { oops(); const need = INK.filter((_, k) => w[k]).map(x => x[0]), extra = INK.findIndex((_, k) => v[k] && !w[k]), lack = INK.findIndex((_, k) => !v[k] && w[k]);
        $('.msg').innerHTML = `你調出的是<b>${n}</b>，還不是${name}。` + (extra >= 0 ? `這盞燈不需要${INK[extra][0]}色喔，洗掉再試試！` : lack >= 0 ? '再加另一種顏料看看！' : `${need.join('和')}的份量不一樣，哪一種要多一點呢？`); return; }
      good(); lit().push(L.i); const n3 = lit().length, two = INK.filter((_, k) => w[k]).map(x => x[0]); if (!RP.lamp && n3 >= 3) FQ.lamp.s = 'ready'; save(); lightUp(L);
      b.innerHTML = `<div class="q">⭕ ${two[0]}色＋${two[1]}色顏料＝<b>${name}</b>！霧燈亮了！（${n3}/3）</div><div style="text-align:center;margin:10px">${drop(css(c), 110)}</div>${n3 >= 3 ? '<div class="msg">💡 小知識：這是<b>顏料</b>的調法。<b>光</b>的混色規則不一樣喔！<br>紅光和綠光照在一起，會變成<b>黃光</b>。</div>' : ''}<div class="ft"><button class="go">好！</button></div>`;
      b.querySelector('.go').onclick = () => { shut(); toast(n3 < 3 ? `🏮 霧燈亮了！（${n3} / 3）` : '✔ 3 盞霧燈都亮了！回去找旅人霧生吧'); }; };
  }
  const lampCan = i => (RP.lamp ? true : FQ.lamp.s === 'on') && !lit().includes(i);
  const LAMPTALK = ['林道上有 <b>3 盞霧燈</b>，每一盞都要塗上不同的顏色才會亮。', '我這裡只剩<b>紅、黃、藍</b> 3 種顏料。兩種顏料混在一起，就會變出新的顏色！'];
  const lampReplay = L => again(L, '點亮霧燈', () => { RP.lamp = { lit: [], col: mix([0, 1, 2, 3, 4, 5]).slice(0, 3) }; lamps(); say('迷路的旅人・霧生', ['霧把燈罩的顏色洗掉了！這次的顏色更特別喔。', '兩種顏料裡，有一種要<b>多放一點</b>，才調得出來。']); });
  const lampBack = () => { if (!RP.lamp) return null; if (lit().length < 3) return [`霧燈點亮 ${lit().length} / 3 盞了。兩種顏料，有一種要<b>多放一點</b>！`]; const L = ['好漂亮的燈光！你是調色大師！']; L.after = () => { RP.lamp = null; reward('lamp', '點亮霧燈'); }; return L; };
  sync();
  return { granny: grannyTalk, hunter, battleEnd, lamp: lampPanel, lampCan, lampReplay, lampBack, LAMPTALK, RP, ROUTE, SQ, forkPanel, prints, want, sync: () => { if (!Array.isArray(FQ.sq.st)) FQ.sq.st = [0, 0, 0]; lamps(); sync(); } };
}
