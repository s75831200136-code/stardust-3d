// 勇者精緻版（2026-12-25 起）：檔案對照＋動作控制，所有場景共用這一份。
// 存檔和裝備仍記舊檔名（例：勇者_動作），載入時才換成精緻版；沒有精緻版的勇者照原本的方式播放。
// 動作控制：依實際移動速度選走路／小跑／衝刺並調整播放速度（腳步對得上地面）、起步停步銜接、轉彎傾斜、跳躍、站久了的小動作
import * as THREE from 'three';
import { dressGear, gearSword } from './裝備外觀.js';
export { freeHero } from './裝備外觀.js';
// 舊檔名｜換色 → 精緻版檔名（模型/角色/精緻/）；每位的腳步速度、出手時間寫在 HERO
const SET = { '勇者_動作|': '晨1', '勇者_霧嶺皮甲_動作|': '晨2', '勇者_晨星騎士鎧_動作|': '晨3', '勇者_星君星冠鎧_動作|': '晨4', '勇者_天璇星神鎧_動作|': '晨5',
  '星辰法師_動作|': '法師1', '星辰法師_動作|leather': '法師2', '星辰法師_進階_動作|': '法師3', '星辰法師_進階_動作|gold': '法師4', '勇者_星辰法師_天璇星神鎧_動作|': '法師5',
  '鋼盾騎士_動作|': '騎士1', '鋼盾騎士_動作|leather': '騎士2', '鋼盾騎士_進階_動作|': '騎士3', '鋼盾騎士_進階_動作|gold': '騎士4', '勇者_鋼盾騎士_天璇星神鎧_動作|': '騎士5',
  '月影刺客_動作|': '刺客1', '月影刺客_動作|leather': '刺客2', '月影刺客_進階_動作|': '刺客3', '月影刺客_進階_動作|gold': '刺客4', '勇者_月影刺客_天璇星神鎧_動作|': '刺客5',
  '疾風弓手_動作|': '弓手1', '疾風弓手_動作|leather': '弓手2', '疾風弓手_進階_動作|': '弓手3', '疾風弓手_進階_動作|gold': '弓手4', '勇者_疾風弓手_天璇星神鎧_動作|': '弓手5',
  '狂焰鬥士_動作|': '鬥士1', '狂焰鬥士_動作|leather': '鬥士2', '狂焰鬥士_進階_動作|': '鬥士3', '狂焰鬥士_進階_動作|gold': '鬥士4', '勇者_狂焰鬥士_天璇星神鎧_動作|': '鬥士5' };
// feet：各動作在 2.6 高的模型上、播放速度 1 倍時的腳步速度（單位／秒）；peak：攻擊動作真正打到的那一刻；busy：揮完多久可以再動（毫秒）
const HERO = { 晨: { feet: { walk: 1.68, jog: 6.5, run: 8.1 }, peak: 0.6, atk: ['slash', 'slash2'], busy: [1000, 1300], sword: 3 },
  法師: { feet: { walk: 2.2, jog: 6.5, run: 8.1 }, peak: 0.9, atk: ['cast_a_spell', 'cast2'], busy: [950, 1050], sword: 0 },
  騎士: { feet: { walk: 1.7, jog: 6.5, run: 8.1 }, peak: 0.9, atk: ['chop', 'chop2'], busy: [1000, 1000], sword: 0 },
  刺客: { feet: { walk: 1.12, jog: 6.5, run: 8.1 }, peak: 0.4, atk: ['box_02', 'box2'], busy: [1530, 1530], sword: 0 },
  弓手: { feet: { walk: 2.08, jog: 6.5, run: 8.1 }, peak: 0.72, atk: ['shoot', 'shoot2'], busy: [980, 980], sword: 0 },
  鬥士: { feet: { walk: 2.76, jog: 6.5, run: 8.1 }, peak: 1.05, atk: ['chop', 'chop2'], busy: [930, 930], sword: 0 } };   // sword：第幾階以前要另外掛劍（4、5 階的劍做在模型裡）
const AIR = { from: 0.2, land: 0.93 };
// 低畫質（網址 ?lite，或 iPad 畫質設成「標準」）→ 小貼圖版
const LOW = (() => { try { return /[?&]lite/.test(location.search) || ((navigator.maxTouchPoints > 1 || matchMedia('(pointer: coarse)').matches) && localStorage.getItem('stardust3d-gfx') === 'std'); } catch { return false; } })();
export const fineName = (f, tint) => SET[`${f}|${tint || ''}`] || null;
// 換過模型的用新檔名（v423：法師第 2 階補脖子、五位第 5 階畫眼睛），動作檔還是用原本的名字
const REV = { 法師2: '_v423', 騎士5: '_v423', 法師5: '_v423', 刺客5: '_v423', 弓手5: '_v423', 鬥士5: '_v423' };
export const heroFile = (f, tint) => { const n = fineName(f, tint); return n ? `精緻/${n}${REV[n] || ''}${LOW ? '_小' : ''}` : f; };
export const heroURL = (f, tint) => heroFile(f, tint).split('/').map(encodeURIComponent).join('/');
const cfgOf = n => HERO[n.replace(/\d+$/, '')], tierOf = n => +n.match(/\d+$/)[0];
export const isFine = root => !!root?.userData?.fine;
// 站立小動作、勝利動作：背景載入，晚一點到也沒關係
export function loadExtra(loader, n, mixer, act) {
  return Promise.all(['idle2', 'victory'].map(c => new Promise(ok => loader.load(`../模型/角色/精緻/${encodeURIComponent(`${n}_${c}`)}.glb`, gl => { const a = act[c] = mixer.clipAction(gl.animations[0]); a.setLoop(THREE.LoopOnce); a.clampWhenFinished = true; ok(); }, undefined, ok)))); }
// 地圖用：wearHero 換好模型後呼叫一次；回傳 null＝沒有精緻版
globalThis.__GEARSWORD = gearSword; let ON = null; globalThis.addEventListener?.('gear-change', () => ON?.());   // 在背包、鍛造坊換裝備，身上馬上跟著換
export function setupMap(gl, f, tint, mixer, act, loader, hold = true) {
  const n = fineName(f, tint); if (!n || !act.jog) return null; const C = cfgOf(n), M = heroMotion(gl.scene, mixer, act, C); if (!M) return null;
  loadExtra(loader, n, mixer, act); M.bare = tierOf(n) <= C.sword; if (M.bare && hold) equipSword(loader, gl.scene);
  const root = gl.scene; ON = () => dressGear(loader, root, { bareSword: () => hold ? M.bare && equipSword(loader, root) : window.__HANDSWORD?.() }); ON(); return M; }   // bare：模型本身沒有武器，要另外掛
export function heroMotion(root, mixer, act, C) {
  if (!act.jog || !act.idle) return null; root.userData.fine = 1; const FEET = C.feet;
  for (const n of ['jump', ...C.atk]) if (act[n]) { act[n].setLoop(THREE.LoopOnce); act[n].clampWhenFinished = true; }
  for (const n of ['idle', 'walk', 'jog', 'run']) if (act[n]) { act[n].setLoop(THREE.LoopRepeat); act[n].clampWhenFinished = false; act[n].timeScale = 1; }
  let hip = null; root.traverse(o => { if (!hip && o.isBone && /^Hip$/i.test(o.name)) hip = o; });
  // 站姿的重心對齊角色中心：只做一次，之後不再每格把髖部釘在中央（重心移動時腳才不會滑）
  const v = new THREE.Vector3();
  { act.idle.reset().play(); act.idle.setEffectiveWeight(1); act.idle.time = 0; mixer.update(0); const par = root.parent; par.updateMatrixWorld(true); hip.getWorldPosition(v); par.worldToLocal(v); root.position.x -= v.x; root.position.z -= v.z; act.idle.stop(); }
  const M = { cur: null, lean: 0, pitch: 0, still: 0, next: 7, lastYaw: null, air: false, v: 0, k: 0 }, LOCO = new Set(['walk', 'jog', 'run']);
  M.play = (n, fade = 0.2, at = null) => { const a = act[n], b = act[M.cur]; if (!a || M.cur === n) return a; a.reset(); a.setEffectiveWeight(1);
    if (LOCO.has(n) && LOCO.has(M.cur)) a.time = b.time / b.getClip().duration * a.getClip().duration;   // 換步伐時左右腳對齊
    else if (at != null) a.time = at; a.fadeIn(fade).play(); b?.fadeOut(fade); M.cur = n; return a; };
  // 攻擊：出手那一刻剛好等於原本的傷害時間（delay 毫秒），數值和手感不變；兩種揮法輪流
  M.slash = (A, delay, hit) => { if (A.busy) return; const L = C.atk.filter(c => act[c]), i = M.k++ % L.length, c = L[i]; if (!c) return; A.busy = true; if (M.cur === c) M.cur = null;
    M.play(c, 0.1).timeScale = C.peak / (delay / 1000); setTimeout(hit, delay); setTimeout(() => A.busy = false, delay + C.busy[i] - 380); };
  // speed＝實際水平速度；busy＝正在攻擊等（不換動作）；air＝離地；airT＝這一跳的滯空秒數；yaw＝面向
  M.step = (dt, { speed = 0, yaw = 0, busy = false, air = false, airT = 0.68 } = {}) => {
    M.v += (speed - M.v) * Math.min(1, dt * 12); const s = M.v;
    if (!busy) {
      if (air) { if (!M.air && act.jump) { M.play('jump', 0.08, AIR.from).timeScale = (AIR.land - AIR.from) / Math.max(0.3, airT); } }
      else if (s > 0.5) { const n = M.cur === 'run' ? (s < 8.6 ? 'jog' : 'run') : s > 9.6 ? 'run' : s < (M.cur === 'walk' ? 3.4 : 2.8) ? 'walk' : 'jog';
        M.play(n, M.air ? 0.12 : 0.2); act[n].timeScale = Math.min(2, Math.max(0.6, s / FEET[n])); M.still = 0; M.next = 7; }
      else { M.still += dt; if (M.cur === 'idle2') { if (act.idle2.time >= act.idle2.getClip().duration - 0.35) { M.play('idle', 0.35); M.still = 0; M.next = 8 + Math.random() * 8; } }
        else if (act.idle2 && M.cur === 'idle' && M.still > M.next) M.play('idle2', 0.35); else M.play('idle', M.air ? 0.18 : 0.25); }
      M.air = air; } else M.still = 0;
    // 轉彎：身體往內側傾；起步前傾、停步微微後仰
    const r = M.lastYaw == null ? 0 : Math.atan2(Math.sin(yaw - M.lastYaw), Math.cos(yaw - M.lastYaw)) / Math.max(dt, 1e-3); M.lastYaw = yaw;
    const k = Math.min(1, s / 7), acc = speed - s; M.lean += (Math.max(-0.2, Math.min(0.2, -r * 0.05 * k)) - M.lean) * Math.min(1, dt * 7); M.pitch += (Math.max(-0.09, Math.min(0.12, acc * 0.02)) - M.pitch) * Math.min(1, dt * 8);
    root.parent.rotation.z = M.lean; root.parent.rotation.x = M.pitch; };
  M.play('idle', 0); return M; }
// 戰鬥舞台、殿堂：哪些動作要把身體釘在原地（跑步、舊的必殺動作自帶位移）；站立、揮劍、勝利不釘，腳才不會滑
const FREE = /^(idle|idle2|slash|slash2|cast_a_spell|cast2|chop|chop2|box_02|box2|shoot|shoot2|victory|jump)$/;
export const pin = (A, w, at) => { const goal = A.fine && FREE.test(A.cur) ? 0 : 1; A.pinK = A.pinK == null ? goal : A.pinK + (goal - A.pinK) * 0.18; w.x += (at.x - w.x) * A.pinK; w.z += (at.z - w.z) * A.pinK; return w; };
// 手上的劍（跟戰鬥舞台同一套掛法）：有裝備的劍就拿裝備的，沒有就拿星落之劍
export function equipSword(loader, root, ok = () => true) { if (gearSword()) return;
  let id = '星落之劍'; try { const eq = JSON.parse(localStorage.getItem('stardust3d-shop-v1') || '{}').equipped; if (eq && /劍/.test(eq)) id = eq; } catch {}
  loader.load(`../模型/武器/遊戲用/${encodeURIComponent(id)}.glb`, gl => ok() && !gearSword() && holdSword(root, gl.scene), undefined, () => {}); }
export function holdSword(root, src, len = 1.3) {
  let hand = null; root.traverse(o => { if (!hand && o.isBone && o.name === 'R_Hand') hand = o; }); if (!hand || !src) return null;
  const m = src.clone(true); m.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(m), sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3()), k = len / Math.max(sz.x, sz.y, sz.z);
  m.scale.setScalar(k); m.position.set(-c.x * k, -bb.min.y * k - len * 0.12, -c.z * k); m.traverse(o => { if (o.isMesh) o.castShadow = true; });
  const w = new THREE.Group(), ws = new THREE.Vector3(); w.name = '手上的劍'; w.add(m); hand.children.filter(o => o.name === w.name).forEach(o => hand.remove(o)); hand.updateMatrixWorld(true); hand.getWorldScale(ws); w.scale.set(1 / ws.x, 1 / ws.y, 1 / ws.z); hand.add(w); return w; }
