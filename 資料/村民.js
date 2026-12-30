// 村民造型（三張地圖共用）：取代原本「膠囊身體＋球頭」的 NPC
// villager({ color, name, hat }) → THREE.Group（腳底在 y=0、正面朝 +Z，高約 2.7）
// 依名字自動判斷：老爺爺／婆婆／老○ → 白髮（爺爺有白鬍子、婆婆有髮髻）；小孩 → 縮小、雙馬尾
// villagerTick(t)：每幀呼叫，呼吸起伏＋頭輕輕晃（各自錯開節奏）
import * as THREE from 'three';

const ALL = [];
export const VILLAGERS = ALL;
const matCache = {};
const mat = (c, rough = 0.85) => (matCache[c + ':' + rough] ||= new THREE.MeshStandardMaterial({ color: c, roughness: rough }));
const shade = (c, k) => { const o = new THREE.Color(c); o.multiplyScalar(k); return o.getHex(); };
const mix = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), k).getHex();
const SKIN = 0xffd8b4, EYE = 0x2a2030;

function part(geo, m, x, y, z, parent) { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; parent.add(o); return o; }

export function villager({ color = 0x8a6a4a, name = '', hat = null } = {}) {
  const elder = /老爺爺|爺|伯|婆婆|老(?!闆)/.test(name), granny = /婆婆|奶奶/.test(name), child = /小孩|小葵|小朋友/.test(name);
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const cloth = mat(color), dark = mat(shade(color, 0.55)), trim = mat(mix(color, 0xffffff, 0.45)), leather = mat(0x5a3a22), skin = mat(SKIN, 0.7);
  const hairCol = elder ? 0xa9a7ad : child ? 0x6a3a1a : [0x3a2618, 0x5a3a20, 0x2a2a30, 0x8a5a2a][Math.abs(hashStr(name)) % 4];
  const hair = mat(hairCol, 0.9);

  // 腳＋鞋
  for (const s of [-1, 1]) { part(new THREE.CapsuleGeometry(0.15, 0.42, 4, 8), dark, s * 0.2, 0.36, 0, body); const f = part(new THREE.BoxGeometry(0.24, 0.14, 0.38), leather, s * 0.2, 0.07, 0.06, body); f.receiveShadow = true; }
  // 長袍（上窄下寬）＋衣擺滾邊＋腰帶
  part(new THREE.CylinderGeometry(0.44, 0.64, 1.05, 16), cloth, 0, 1.1, 0, body);
  part(new THREE.TorusGeometry(0.62, 0.05, 6, 20), trim, 0, 0.6, 0, body).rotation.x = Math.PI / 2;
  part(new THREE.CylinderGeometry(0.5, 0.5, 0.12, 16), leather, 0, 1.12, 0, body);
  part(new THREE.BoxGeometry(0.16, 0.14, 0.06), mat(0xd8b048, 0.4), 0, 1.12, 0.5, body);   // 皮帶扣
  // 肩膀＋領口
  part(new THREE.SphereGeometry(0.46, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), cloth, 0, 1.6, 0, body).scale.y = 0.55;
  part(new THREE.CylinderGeometry(0.2, 0.24, 0.16, 12), trim, 0, 1.78, 0, body);
  // 手臂（微微張開）＋手
  const arms = [];
  for (const s of [-1, 1]) { const a = new THREE.Group(); a.position.set(s * 0.5, 1.68, 0); a.rotation.z = s * 0.22; body.add(a);
    part(new THREE.CapsuleGeometry(0.13, 0.5, 4, 8), cloth, 0, -0.32, 0, a); part(new THREE.CylinderGeometry(0.15, 0.15, 0.1, 10), trim, 0, -0.6, 0, a);
    part(new THREE.SphereGeometry(0.12, 10, 8), skin, 0, -0.72, 0, a); arms.push(a); }
  // 頭
  const head = new THREE.Group(); head.position.y = 2.28; body.add(head);
  part(new THREE.SphereGeometry(0.46, 18, 14), skin, 0, 0, 0, head);
  for (const s of [-1, 1]) {
    part(new THREE.SphereGeometry(0.075, 10, 8), mat(EYE, 0.3), s * 0.16, 0.02, 0.4, head).scale.set(1, 1.25, 0.6);   // 眼睛
    part(new THREE.SphereGeometry(0.025, 6, 6), mat(0xffffff, 0.2), s * 0.16 + 0.025, 0.06, 0.44, head);              // 眼睛反光
    const bl = part(new THREE.CircleGeometry(0.07, 12), new THREE.MeshBasicMaterial({ color: 0xff9a9a, transparent: true, opacity: 0.45, depthWrite: false }), s * 0.27, -0.1, 0.395, head); bl.rotation.y = s * 0.55; bl.castShadow = false;   // 腮紅
    part(new THREE.SphereGeometry(0.08, 8, 6), skin, s * 0.46, 0, 0, head).scale.set(0.5, 1, 0.8);                    // 耳朵
  }
  part(new THREE.SphereGeometry(0.05, 8, 6), mat(shade(SKIN, 0.9), 0.7), 0, -0.06, 0.45, head);                        // 鼻子
  part(new THREE.TorusGeometry(0.07, 0.015, 4, 10, Math.PI), mat(0x8a3a3a, 0.6), 0, -0.17, 0.42, head).rotation.z = Math.PI;   // 微笑
  // 頭髮：後腦勺半球＋瀏海
  const cap = part(new THREE.SphereGeometry(0.5, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), hair, 0, 0.02, -0.03, head); cap.rotation.x = -0.35;
  part(new THREE.SphereGeometry(0.47, 14, 10, Math.PI * 0.15, Math.PI * 0.7, 0, Math.PI * 0.32), hair, 0, 0.05, 0.03, head).rotation.y = Math.PI;   // 瀏海（前額）
  if (granny) part(new THREE.SphereGeometry(0.2, 12, 10), hair, 0, 0.42, -0.25, head);                                 // 髮髻
  else if (elder) { part(new THREE.SphereGeometry(0.27, 14, 10), hair, 0, -0.3, 0.27, head).scale.set(1, 1.15, 0.55);   // 白鬍子（圓圓一團）
    for (const s of [-1, 1]) part(new THREE.BoxGeometry(0.16, 0.05, 0.05), hair, s * 0.16, 0.16, 0.42, head).rotation.z = s * -0.2; }   // 白眉毛
  if (child) for (const s of [-1, 1]) part(new THREE.SphereGeometry(0.15, 10, 8), hair, s * 0.44, 0.05, -0.12, head).scale.set(0.8, 1.4, 0.8);   // 雙馬尾
  // 帽子
  if (hat != null) { const hm = mat(hat); part(new THREE.CylinderGeometry(0.62, 0.62, 0.06, 20), hm, 0, 0.32, 0, head); part(new THREE.CylinderGeometry(0.3, 0.38, 0.32, 16), hm, 0, 0.48, 0, head);
    part(new THREE.CylinderGeometry(0.385, 0.385, 0.07, 16), mat(shade(hat, 0.6)), 0, 0.37, 0, head); }

  if (child) g.scale.setScalar(0.78);
  else if (elder) body.rotation.x = 0.06;   // 老人家微微駝背
  g.userData.vil = { body, head, arms, ph: Math.random() * 6.28, base: body.rotation.x };
  ALL.push(g);
  return g;
}

export function villagerTick(t, px, pz) {
  npcModelTick(t, px, pz);
  for (const g of ALL) { const v = g.userData.vil; if (!g.visible || !g.parent) continue;
    const s = Math.sin(t * 2 + v.ph);
    v.body.scale.y = 1 + s * 0.012; v.body.position.y = s * 0.008;                 // 呼吸
    v.head.rotation.y = Math.sin(t * 0.5 + v.ph) * 0.25; v.head.rotation.z = Math.sin(t * 0.8 + v.ph) * 0.04;   // 東張西望
    v.arms[0].rotation.x = s * 0.05; v.arms[1].rotation.x = -s * 0.05; }
}

function hashStr(s) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return h; }

// ════════ Tripo 村民模型（2026-12-22）════════
// 有名字的 NPC 換成 Tripo 3D 模型＋骨架動作（模型/角色/村民_*.glb，每檔含 idle＋招呼兩段動作）
// lazyNpcModel(n, 檔名, { h: 身高, rot: 模型轉向, load, fade })：勇者走近 R 公尺內才下載（手機省流量）
//   載入成功 → 藏起程式做的村民、換上模型；失敗 → 維持程式村民
// 動作：平常播待機；勇者走近時轉身看勇者並打招呼（揮手／鞠躬／點頭），走遠再慢慢轉回原本方向
const NPC3D = [], PEND = [];
export const NPC_MODELS = NPC3D;
const R_LOAD = 48;
export function lazyNpcModel(n, file, opt) { if (n) PEND.push({ n, file, opt }); }
function wear(n, gl, opt = {}) { const { h = 2.5, rot = -Math.PI / 2, fade } = opt;   // Tripo 匯出的模型正面朝 +X → 轉成朝 +Z
  const m = gl.scene; m.rotation.y = rot; m.updateMatrixWorld(true);
  let bb = new THREE.Box3().setFromObject(m); m.scale.multiplyScalar(h / bb.getSize(new THREE.Vector3()).y); m.updateMatrixWorld(true);
  bb = new THREE.Box3().setFromObject(m); const c = bb.getCenter(new THREE.Vector3()); m.position.set(-c.x, -bb.min.y, -c.z);
  m.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; if (fade) { if (o.material && !o.material.userData.nearFade) o.material.userData.soft = 1; fade(o.material); } } });   // v462：貼近鏡頭時柔和淡掉，沒有小點
  n.g.children.forEach(o => o.visible = false);
  n.g.add(m);
  const mixer = new THREE.AnimationMixer(m), cl = gl.animations;
  const idleC = cl.find(c => /idle/i.test(c.name)) || cl[0], greetC = cl.find(c => c !== idleC);
  const idle = idleC && mixer.clipAction(idleC), greet = greetC && mixer.clipAction(greetC);
  if (idle) { idle.play(); idle.time = Math.random() * idleC.duration; idle.timeScale = 0.9 + Math.random() * 0.2; }   // 每個人節奏錯開
  if (greet) { greet.setLoop(THREE.LoopOnce, 1); greet.clampWhenFinished = true; }
  mixer.addEventListener('finished', e => { if (e.action !== idle && idle) { idle.reset().play(); e.action.crossFadeTo(idle, 0.45, false); } });   /* 招呼或日常動作做完 → 回待機 */
  const M = { n, mixer, idle, greet, base: n.g.rotation.y, yaw: n.g.rotation.y, near: false, cd: 0, acts: [], next: 0, acc: 0 };
  NPC3D.push(M); n.model = M; attachDaily(M, m, opt.load); return M;
}
// v294：日常小動作（佇列 E）。27 位村民是同一套骨架，所以動作只做一份：模型/角色/村民_日常動作.glb（沒有網格，只有骨架＋10 段動作）
// 每位村民用名字當種子固定挑 2～3 段，待機中每 6～12 秒做一次；勇者靠近時照樣打招呼
// 只留轉動，不帶位移（每個人身高不同，帶位移會浮起來或陷下去）
const DAILY_FILE = '村民_日常動作', DAILY = { clips: null, p: null };
function dailyClips(load) {
  return DAILY.p ||= load(DAILY_FILE).then(gl => (DAILY.clips = gl.animations.map(c => { const k = c.clone(); k.tracks = k.tracks.filter(t => t.name.endsWith('.quaternion')); return k; })));
}
function seeded(str) { let h = 2166136261; for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; }
function attachDaily(M, root, load) {
  if (!load || !M.idle) return;
  dailyClips(load).then(clips => { if (!clips.length) return; const r = seeded(M.n.name || 'npc'), pool = clips.slice(), k = 2 + Math.floor(r() * 2);
    for (let i = 0; i < k && pool.length; i++) { const c = pool.splice(Math.floor(r() * pool.length), 1)[0], a = M.mixer.clipAction(c, root); a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; M.acts.push(a); }
    M.rnd = r; M.next = 3 + r() * 6; }).catch(e => console.warn('村民日常動作載入失敗（照樣待機）', e));
}
function dailyTick(M, dt, busy) {
  if (!M.acts.length) return; M.next -= dt; if (M.next > 0 || busy) return;
  const a = M.acts[Math.floor(M.rnd() * M.acts.length)]; M.next = 6 + M.rnd() * 6 + a.getClip().duration;
  if ((M.greet && M.greet.isRunning()) || M.acts.some(x => x.isRunning())) return;
  a.reset().setEffectiveWeight(1).play(); M.idle.crossFadeTo(a, 0.4, false);
}
function greetNow(M) {
  M.acts.forEach(a => { if (a.isRunning()) a.fadeOut(0.25); });
  if (!M.greet || !M.idle) return;
  M.greet.reset().setEffectiveWeight(1).play(); M.idle.crossFadeTo(M.greet, 0.3, false);
}
export function npcGreet(n) { if (n && n.model) greetNow(n.model); }
let lastT = 0;
function npcModelTick(t, px, pz) {
  const dt = lastT ? Math.min(0.05, t - lastT) : 0; lastT = t;
  if (px == null) return;
  for (let i = PEND.length - 1; i >= 0; i--) { const q = PEND[i];
    if (Math.hypot(q.n.x - px, q.n.z - pz) > R_LOAD) continue;
    PEND.splice(i, 1);
    q.opt.load(q.file).then(gl => wear(q.n, gl, q.opt)).catch(e => console.warn('村民模型載入失敗，維持程式造型', q.file, e)); }
  for (const M of NPC3D) {
    const dx = px - M.n.x, dz = pz - M.n.z, d = Math.hypot(dx, dz);
    if (d > 60) continue;   // 太遠：不算動作（省效能）
    M.acc += dt; if (d > 20 && M.acc < 0.12) continue;   /* v294：20 公尺外動作降到每秒約 8 格（iPad 省效能），20 公尺內每幀都算 */
    M.mixer.update(M.acc); M.acc = 0; M.cd -= dt; if (d < 20) dailyTick(M, dt, d < 7);
    const near = d < 5.5;
    if (near && !M.near && M.cd <= 0) { greetNow(M); M.cd = 10; }
    if (d > 7) M.near = false; else if (near) M.near = true;
    const want = d < 7 ? Math.atan2(dx, dz) : M.base;
    let da = want - M.yaw; da = Math.atan2(Math.sin(da), Math.cos(da));
    M.yaw += da * Math.min(1, dt * 4); M.n.g.rotation.y = M.yaw;
  }
}
