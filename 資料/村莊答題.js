// ════════ 村民考考你（v394）：在村莊閒晃太久，村民會跑來考勇者 ════════
// 三座城鎮共用（星落鎮、石語城、潮汐港）。只有「自由走動或站著沒事」才算時間；商店、合成、背包、對話、任務、小遊戲、設定、切到背景都暫停
// 滿 90 秒（家長可調 60／90／180／關閉）→ 二選一：📝 答 5 題（家長可調 3／5／10）、⚔️ 去野外冒險。不能直接關掉
// 答完：少量金幣＋5 分鐘自由時間再重新累計。去野外：累計答對滿題數才歸零，沒滿就回村接著算；換城鎮、關遊戲也接著算
import * as THREE from 'three';
import QE from './出題引擎.js';

const KEY = 'stardust3d-villquiz-v1', REST = 300, ID = 'village-quiz';   // 存檔 { t 已閒晃秒數, rest 剩下的自由時間, due 該考了, quiz 答到一半, w 野外答對幾題 }
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
const secs = () => { const v = QE.settings().idleSec ?? 90; return [0, 60, 90, 180].includes(v) ? v : 90; };
const count = () => { const v = QE.settings().idleN ?? 5; return [3, 5, 10].includes(v) ? v : 5; };

// 每日委託.js 呼叫：野外每答一題
export function onWild(ok) {
  if (!ok || !secs()) return; const s = load(); s.w = (s.w | 0) + 1;
  if (s.w >= count()) { s.w = 0; s.t = 0; s.due = 0; s.quiz = 0; try { const a = JSON.parse(localStorage.getItem('stardust3d-turnin-v1')) || {}; if (a[ID]) { delete a[ID]; localStorage.setItem('stardust3d-turnin-v1', JSON.stringify(a)); } } catch {} }
  save(s);
}

// 從野外來城裡辦事的熟面孔（用現成的 Tripo 模型，快要出現時才下載；載不到就用程式做的村民）
const WHO = { town: ['牧羊少女・小雲', '村民_牧羊小雲', 1.95], shiyu: ['發明家・阿電', '村民_發明家阿電', 2.2], harbor: ['考古學家・岩紋', '村民_考古岩紋', 2.4] };
const PANELS = ['talk', 'dlg', 'qPan', 'armory', 'craftPick', 'demoCap'];   // 不一定蓋住畫面中央的視窗
const seen = el => { if (!el) return false; const c = getComputedStyle(el); return c.display !== 'none' && c.visibility !== 'hidden' && +c.opacity > 0.05 && el.offsetWidth > 0; };
// 畫面中間是不是被視窗蓋住（各城鎮的商店、小遊戲、手冊都是蓋住中間的）
function covered() {
  for (const [a, b] of [[0.5, 0.45], [0.5, 0.7]]) { let e = document.elementFromPoint(innerWidth * a, innerHeight * b); if (!e || e.tagName === 'CANVAS') continue;
    while (e.parentElement && e.parentElement !== document.body) e = e.parentElement; const r = e.getBoundingClientRect(); if (e.id !== 'joy' && r.width * r.height > innerWidth * innerHeight * 0.12) return true; }
  return false;
}

// place：town／shiyu／harbor；pause(v)；free()：地圖自己知道的忙碌；gold(n)；scene、P、H(x,z)、blk(x,z,y)、camera、load(檔名)、busyHero()
export async function mount(m) {
  window.__TRAIN = { pause: m.pause, gold: m.gold };   // 冒險手冊的弱點特訓：在城鎮裡才能開始
  const [SG, TQ, UI, VL] = await Promise.all([import('./星門傳送.js'), import('./交任務答題.js'), import('./任務面板.js'), import('./村民.js')]);
  let hold = 0, calm = 0, on = false, man = null;
  const [who, file, tall] = WHO[m.place];
  const idle = () => !document.hidden && !on && m.free() && !SG.busy() && !PANELS.some(i => seen(document.getElementById(i))) && !covered();
  // 剛按過互動鈕（釣魚、敲鐘、撿東西……）：12 秒內算有事做
  const act = () => { hold = 12; calm = 0; };
  document.getElementById('act')?.addEventListener('click', act); addEventListener('keydown', e => { if ((e.code === 'KeyE' || e.code === 'Enter') && seen(document.getElementById('act'))) act(); });

  // 準備村民：骨架模型＋待機、打招呼動作；跑步是在待機上加手腳擺動
  let making = null;
  const ready = () => making ||= m.load(file).then(gl => {
    const o = gl.scene, g = new THREE.Group(), box = () => new THREE.Box3().setFromObject(o); o.rotation.y = -Math.PI / 2; o.updateMatrixWorld(true);
    o.scale.multiplyScalar(tall / box().getSize(new THREE.Vector3()).y); o.updateMatrixWorld(true); const b = box(), c = b.getCenter(new THREE.Vector3()); o.position.set(-c.x, -b.min.y, -c.z); g.add(o);
    const B = {}; o.traverse(q => { if (q.isMesh) { q.castShadow = true; q.frustumCulled = false; } if (q.isBone) B[q.name] = q; });
    const mx = new THREE.AnimationMixer(o), idleC = gl.animations.find(a => /idle/i.test(a.name)) || gl.animations[0], hiC = gl.animations.find(a => a !== idleC); mx.clipAction(idleC).play();
    return { g, mx, B, idle: mx.clipAction(idleC), hi: hiC && mx.clipAction(hiC) };
  }).catch(e => { console.warn('村莊答題：村民模型', e); making = null; const g = VL.villager({ color: 0x3f7fbf, name: who }), i = VL.VILLAGERS.indexOf(g); if (i >= 0) VL.VILLAGERS.splice(i, 1); return { g, B: {} }; });
  const Q = new THREE.Quaternion(), QP = new THREE.Quaternion(), AX = new THREE.Vector3();
  const swing = (b, a, yaw) => { if (!b) return; b.parent.getWorldQuaternion(QP); Q.setFromAxisAngle(AX.set(Math.cos(yaw), 0, -Math.sin(yaw)), a); b.quaternion.premultiply(QP.clone().invert().multiply(Q).multiply(QP)); b.updateWorldMatrix(false, true); };   // 繞著身體的左右軸前後擺
  // 村民從勇者前方的空地跑過來；中途勇者打開別的視窗就先回去
  async function run() {
    const M = await ready(); if (!man) { man = M.g; m.scene.add(man); } else if (man !== M.g) { m.scene.remove(man); man = M.g; m.scene.add(man); }
    return new Promise(res => {
      const { P } = m, c = m.camera.position, a0 = Math.atan2(P.x - c.x, P.z - c.z); let dir = null, far = 0;
      for (const d of [0.65, -0.65, 0.9, -0.9, 0.35, -0.35, 1.1, -1.1, 1.6, -1.6, 2.3, -2.3, 3.1]) { let r = 1.5, y = P.y; for (; r <= 11; r += 0.5) { const x = P.x + Math.sin(a0 + d) * r, z = P.z + Math.cos(a0 + d) * r, h = m.H(x, z); if (Math.abs(h - y) > 0.45 || m.blk(x, z, h + 0.3)) break; y = h; }
        if (r > far) { far = r; dir = a0 + d; } if (r > 10.5) break; }
      if (far < 3.5) { man.visible = false; return res(true); }   // 四周都擋住：直接說話
      man.visible = true; M.hi?.stop(); M.idle?.reset().play(); let r = far - 0.5, t0 = performance.now(), t = 0, stop = 0; const yaw = dir + Math.PI;
      const step = () => { const n = performance.now(), dt = Math.min(0.05, (n - t0) / 1000); t0 = n; t += dt;
        if (!m.free() || SG.busy() || covered() || document.hidden) { man.visible = false; return res(false); }
        r = Math.max(2.6, r - dt * 6.5); const run = r > 2.6, s = Math.sin(t * 12), x = P.x + Math.sin(dir) * r, z = P.z + Math.cos(dir) * r;
        man.position.set(x, m.H(x, z) + (run ? Math.abs(s) * 0.08 : 0), z); man.rotation.set(0, yaw, 0); M.mx?.update(dt);
        if (run) { man.updateMatrixWorld(true); const B = M.B; swing(B.L_Thigh, s * 0.7, yaw); swing(B.R_Thigh, -s * 0.7, yaw); swing(B.L_Calf, Math.max(0, s) * 0.9 + 0.15, yaw); swing(B.R_Calf, Math.max(0, -s) * 0.9 + 0.15, yaw); swing(B.L_Upperarm, -s * 0.6, yaw); swing(B.R_Upperarm, s * 0.6, yaw); }
        else { if (!stop && M.hi) { M.hi.reset().setLoop(THREE.LoopOnce, 1).play(); M.hi.clampWhenFinished = true; M.idle.crossFadeTo(M.hi, 0.25, false); } stop += dt; if (stop > 0.9) return res(true); }   // 站好、揮手，再開口
        requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }
  const bye = () => { on = false; calm = 0; if (man) man.visible = false; };
  function choose() {
    const n = count(), w = load().w | 0, b = UI.open(`🏃 ${who}`, { pause: m.pause, lock: true, low: true, key: k => { if (k === '1' || k === '2') b.querySelectorAll('.go')[+k - 1]?.click(); } });
    b.innerHTML = `<div class="q"><b>「勇者，考考你！」</b><br>回答 ${n} 個問題，就有 5 分鐘可以自由逛街。<br>想出去冒險也可以，在野外答對 ${n} 題就不用考了${w ? `（已經答對 ${w} 題）` : ''}。</div><div class="ft" style="margin-top:12px"><button class="go">📝 答 ${n} 題</button><button class="go b">⚔️ 去野外冒險</button></div>`;
    const [q, g] = b.querySelectorAll('.go'); q.onclick = () => { UI.shut(); quiz(); }; g.onclick = () => { UI.shut(); travel(); };
  }
  function travel() {   // 打開星門；沒選地方就關掉 → 回到二選一
    window.__SG.open(); let left = false; addEventListener('pagehide', () => { left = true; }, { once: true });   // 星門傳送前會先觸發 pagehide 存檔
    const id = setInterval(() => { if (left) return clearInterval(id); if (document.getElementById('sgPanel')?.style.display === 'flex') return; clearInterval(id); choose(); }, 150);
  }
  async function quiz() {
    const s = load(); s.quiz = 1; save(s);
    const r = await TQ.quizRun(ID, { n: count(), name: who, pause: m.pause, lock: true, src: '村莊・考考你', sub: '慢慢想，答錯看完解說再答一次', done: '完成 ▶', six: true });
    if (!r.ok) return bye();
    save({ t: 0, rest: REST, due: 0, quiz: 0, w: 0 });
    if (!r.total) return bye();   // 題庫讀不到：不要卡住
    const g = Math.max(1, r.first); m.gold(g);
    const b = UI.open(`🎉 ${who}`, { pause: m.pause, leave: '關閉', shutCb: bye }); b.innerHTML = `<div class="q">「真厲害！」<br>第一次就答對 <b>${r.first} / ${r.total}</b> 題，得到 <b>💰 ${g} 金幣</b>。<br>接下來 5 分鐘自由逛街吧！</div><div class="ft" style="margin-top:12px"><button class="go">好！</button></div>`; b.querySelector('.go').onclick = UI.shut;
  }
  async function come() { on = true; if (load().quiz) return quiz(); if (await run()) choose(); else bye(); }

  setInterval(() => {
    const N = secs(); if (!N || document.hidden || on || TQ.inGuide()) return;
    const s = load(); if (s.rest > 0) { s.rest--; return save(s); }
    const ok = idle(); if (hold > 0) { hold--; calm = 0; return; }
    if (!s.due) { if (!ok) return; s.t = (s.t | 0) + 1; if (s.t >= N - 8) ready(); if (s.t >= N) s.due = 1; return save(s); }
    calm = ok && !m.busyHero?.() ? calm + 1 : 0; if (calm >= 3) { calm = 0; come(); }   // 連續 3 秒沒有別的事才過來
  }, 1000);
  window.__VILLQ = { idle, load, save, covered, come };   // 測試用
}
