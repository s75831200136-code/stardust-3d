// ════════ 🐎 騎寵物（v458，12/30 yi 要求）：寵物長到「閃亮夥伴」就能騎，地圖上跑得更快 ════════
// 由 寵物跟隨.js 開一份；九張地圖的 index.html 只有四個小接點，都走 window.__RIDE：
//   pre() 動作更新前把腿還原 → k 速度倍數 → seat(hero) 勇者位置算好之後呼叫：寵物移到腳下、勇者抬到背上、腿擺成騎姿
// 騎姿直接轉腿的骨頭（六位勇者骨架同名），不用另外的動作檔
import * as THREE from 'three';
import { state, petOf, stageOf, STAGES } from './寵物.js';
export const SPEED = 1.45;   // 騎著跑多快（走路跑步都乘）
// 坐的位置（寵物正規化成 1 高的座標）：[前後 z、背的高度 y、騎的時候再放大幾倍、左右 x]；沒列的＝太小或形狀不適合騎
export const SEAT = {
  草露史萊姆: [0, 0.84, 1.19], 壁畫狐: [-0.05, 0.42, 1.81], 蒲公英綿羊: [0, 0.95, 1.19], 蜜糖蜂: [0.05, 0.66, 1.38], 石斑山貓: [0, 0.53, 1.75], 星盤蝸牛: [0.12, 0.6, 1.5], 寄居星蟹: [-0.1, 0.78, 1.25],
  晨曦小馬: [-0.03, 0.55, 1.69], 月影豹: [0, 0.51, 1.75], 嵐雲麒麟: [-0.1, 0.49, 1.75], 星角鹿: [-0.03, 0.46, 1.88], 紫電白虎: [0, 0.53, 1.75],
  裂影狼: [-0.02, 0.43, 1.81], 岩甲龜: [0, 0.76, 1.38], 裂晶算獸: [0, 0.53, 1.69], 苔背野豬: [0, 0.71, 1.38], 麥田影貓: [0, 0.57, 1.69], 湖光泡泡魚: [-0.02, 0.7, 1.38],
  峭壁山羊: [-0.05, 0.7, 1.38], 嵐石獸: [-0.1, 0.8, 1.31], 石紋甲蟲: [0, 0.84, 1.25], 星砂蜥蜴: [0, 0.4, 2.0], 雷角犀: [-0.05, 0.73, 1.38],
  古樹守衛: [0, 0.82, 1.8, 0.2], 星焰獅王: [-0.08, 0.61, 1.75], 嵐羽鷹王: [-0.05, 0.58, 2.12], 星核巨像: [0, 0.8, 1.8, 0.26], 雷霆龍王: [-0.02, 0.42, 1.88], 星潮鯨皇: [-0.05, 0.58, 1.69], 月蝕獅王: [-0.08, 0.61, 1.75] };
export const canRide = (n, x) => !!SEAT[n] && stageOf(x | 0) === STAGES.length - 1;
const KEEP = 'sd3d-ride', V = (x, y, z) => new THREE.Vector3(x, y, z), ease = k => k * k * (3 - 2 * k);
const a = V(), b = V(), c = V(), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion(), I = new THREE.Quaternion();
// 把一根骨頭轉到指定方向（世界座標），k＝轉多少（上馬途中慢慢轉）
function aim(bone, child, dir, k) { bone.getWorldPosition(a); child.getWorldPosition(b); c.copy(b).sub(a).normalize(); q.setFromUnitVectors(c, dir); q3.copy(I).slerp(q, k); bone.parent.getWorldQuaternion(q2); bone.quaternion.premultiply(q2.clone().invert().multiply(q3).multiply(q2)); bone.updateMatrixWorld(true); }

// pet：寵物跟隨.js 給的 { name(), root, body, model() }；P＝勇者位置
export function create({ pet, P, say, ring }) {
  let on = false, m = 0, B = null, hero = null, from = null, last = null, v = 0, saved = [], air = 0, roll = 0, rz = null;
  const want = () => { try { return sessionStorage.getItem(KEEP) === '1'; } catch { return false; } }, keep = v => { try { v ? sessionStorage.setItem(KEEP, '1') : sessionStorage.removeItem(KEEP); } catch {} };
  const ok = () => { const s = state(), n = pet.name(); return !!n && !!pet.model() && canRide(n, s.own[n]?.x); };
  function bones() { const R = window.__HAF?.()?.mixer.getRoot(); if (!R) return null; if (B?.R === R) return B; const g = {}; R.traverse(o => { if (o.isBone) g[o.name] ||= o; }); const leg = s => [g[s + '_Thigh'], g[s + '_Calf'], g[s + '_Foot']]; B = { R, hip: g.Hip, L: leg('L'), Rr: leg('R') }; if (!B.hip || [...B.L, ...B.Rr].some(x => !x)) B.bad = 1; return B; }
  const api = window.__RIDE = {
    k: 1, get on() { return on; }, get m() { return m; }, get v() { return v; }, get seatName() { return pet.name(); },
    size: () => (SEAT[pet.name()]?.[2] || 1) * m + (1 - m),   // 騎的時候寵物變大一點
    toggle(x = !on, quiet) { if (x === on) return on; if (x && !ok()) return false; on = x; keep(x); api.k = x ? SPEED : 1; from = { x: pet.root.position.x, y: pet.root.position.y, z: pet.root.position.z }; if (x) { say('💛', 1.5); if (!quiet) { ring?.(); } } draw(); return on; },
    pre() { if (rz) { rz[0].rotation.z = rz[1]; rz = null; } for (const [o, r] of saved) o.quaternion.copy(r); saved = []; },
    seat(H) { hero = H; if (!on && m <= 0) return; if (on && !ok()) api.toggle(false);
      const now = performance.now(), dt = Math.min(0.05, last ? (now - last.t) / 1000 : 0.016), T = SEAT[pet.name()] || [0, 0.6, 1]; m = Math.max(0, Math.min(1, m + (on ? dt : -dt) / 0.38)); const e = ease(m), w = pet.body.scale.x, sn = Math.sin(P.yaw), cs = Math.cos(P.yaw);
      if (last) { const s = Math.hypot(P.x - last.x, P.z - last.z) / Math.max(dt, 1e-3); v += (Math.min(s, 22) - v) * Math.min(1, dt * 10); } { const dy = last ? Math.atan2(Math.sin(P.yaw - last.yaw), Math.cos(P.yaw - last.yaw)) / Math.max(dt, 1e-3) : 0, r = on && v > 3 ? Math.max(-0.18, Math.min(0.18, -dy * 0.13 * Math.min(1, v / 12))) : 0; roll += (r - roll) * Math.min(1, dt * 6); }   // v470：轉彎時身體往彎的內側傾斜
      last = { x: P.x, z: P.z, t: now, yaw: P.yaw };
      // 寵物移到腳下（背對準勇者）
      let tx = P.x - sn * T[0] * w - cs * (T[3] || 0) * w, tz = P.z - cs * T[0] * w + sn * (T[3] || 0) * w; if (!on) { tx += (P.x - cs * 1.3 - tx) * (1 - e); tz += (P.z + sn * 1.3 - tz) * (1 - e); }   // 下來的時候寵物走到旁邊
      const f = on ? from : null; pet.root.position.set(f ? f.x + (tx - f.x) * e : tx, f ? f.y + (P.y - f.y) * e : P.y, f ? f.z + (tz - f.z) * e : tz); pet.body.rotation.y = P.yaw; pet.body.rotation.z = roll * e; { const d = -Math.sin(roll * e) * T[1] * w; pet.root.position.x -= d * cs; pet.root.position.z += d * sn; }   // 以背上的座位為準傾斜，勇者才不會被甩開
      const g = bones(), sy = pet.root.position.y + pet.body.position.y + T[1] * w * pet.sq(); if (!g) return;
      if (Math.abs(roll) > 1e-3 && g.hip) { H.updateMatrixWorld(true); g.hip.getWorldPosition(a); const hx = a.x, hz = a.z; rz = [H, H.rotation.z]; H.rotation.z += roll * e; H.updateMatrixWorld(true); g.hip.getWorldPosition(a); H.position.x += hx - a.x; H.position.z += hz - a.z; }
      H.updateMatrixWorld(true); if (!g.bad) { saved = [...g.L.slice(0, 2), ...g.Rr.slice(0, 2)].map(o => [o, o.quaternion.clone()]);
        for (const [L, s] of [[g.L, 1], [g.Rr, -1]]) { const side = s * (g.flip ??= (() => { g.L[0].getWorldPosition(a); g.Rr[0].getWorldPosition(b); return (a.x - b.x) * cs - (a.z - b.z) * sn > 0 ? 1 : -1; })()), D = (x, y, z) => V(x * side * cs + z * sn, y, -x * side * sn + z * cs).normalize();
          aim(L[0], L[1], D(0.62, -0.42, 0.72), e); aim(L[1], L[2], D(0.14, -1, -0.22), e); } }
      (g.hip || H).getWorldPosition(a); H.position.y += (sy + 0.1 - (g.hip ? a.y : H.position.y)) * e + Math.sin(m * Math.PI) * 0.55; if (m <= 0) { roll = 0; pet.body.rotation.z = 0; pet.free(); v = 0; last = null; } },
    // 每格檢查：勇者被帶到別的地方（坐船、盪鞦韆）就先下來
    check() { if (on && hero && last && performance.now() - last.t < 200 && Math.hypot(hero.position.x - P.x, hero.position.z - P.z) > 0.3) api.toggle(false); draw(); },
    auto() { if (want() && !on && ok()) api.toggle(true, 1); },   // 換地圖之後接著騎
  };
  // ── 按鈕：在「對話／互動」鈕上面，不會互相蓋住；鍵盤 R ──
  const bt = document.createElement('button'); bt.id = 'rideBtn'; bt.className = 'ui'; bt.style.cssText = 'bottom:184px;right:104px;pointer-events:auto;width:64px;height:64px;border-radius:50%;border:2px solid #ffe27a;background:#7a4a10d9;color:#fff;font:bold 14px/1.25 "Microsoft JhengHei","PingFang TC",sans-serif;padding:0;display:none;touch-action:manipulation'; document.body.appendChild(bt);
  let shown = ''; function draw() { const s = on ? 'off' : ok() ? 'on' : ''; if (s === shown) return; shown = s; bt.style.display = s ? 'block' : 'none'; bt.innerHTML = s === 'off' ? '下來' : '騎上<br>寵物'; bt.style.background = s === 'off' ? '#0007' : '#7a4a10d9'; }
  bt.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); api.toggle(); }); addEventListener('keydown', e => { if (e.code === 'KeyR' && !e.repeat && !e.ctrlKey && !e.metaKey && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName || '') && bt.offsetParent !== null && !document.querySelector('#news,#hatch') && document.getElementById('book')?.style.display !== 'flex' && document.getElementById('battle')?.style.display !== 'flex') api.toggle(); });
  return api;
}
