// 2026-12-24 v289：野外魔物／首領的 Tripo 骨架動作（三張野外地圖共用）
// - 有骨架版的魔物：模型檔改讀「名字_動作.glb」（模型/怪物3D/），沒有的照舊讀原本的模型
// - 四足魔物：Tripo 只有「走路」這一個動作 → 走路時播、停下來就停在第一格，待機呼吸照舊用程式
// - 兩足魔物（符紋石偶、古樹守衛）：待機、走路、攻擊、受擊、倒下 五個動作
// - 嵐石獸沒有換：Tripo 綁骨架時把背上的雲團和尾巴拉成長條（重做也一樣），維持程式動畫
// - 省 iPad 效能：只有 30 公尺內、看得到的魔物才更新動作，遠的停在原地不算
import * as THREE from '../模型/three/build/three.module.js';

export const ANIM = new Set(['裂影狼', '岩甲龜', '峭壁山羊', '裂晶算獸', '麥田影貓', '符紋石偶', '古樹守衛', '星砂蜥蜴', '古像守衛', '壁畫狐', '陶罐精', '星角鹿', '避雷偶', '雷鼓熊', '紫電白虎', '雷霆龍王', '椰殼猴', '旋星海星', '企鵝船長', '珍珠蝦騎士', '石斑山貓', '風車猴', '嵐雲麒麟', '菇菇武士', '苔背野豬', '月影豹', '曇花精靈', '蒲公英綿羊', '跳跳蘿蔔', '晨曦小馬']);   /* v299 星落遺跡 */
export const file = t => ANIM.has(t) ? t + '_動作' : t;

// 動作名稱（Tripo 預設動作名）→ 遊戲裡用的五種
const KIND = [['idle', /idle/], ['walk', /walk|march/], ['attack', /box|slash|punch|attack|cast/], ['hit', /hit|hurt/], ['die', /fall|defeat|die/]];
export function kinds(clips) {
  const out = {}; for (const c of clips || []) for (const [k, re] of KIND) if (!out[k] && re.test(c.name)) { out[k] = c; break; } return out;
}

// 同一種魔物很多隻：有骨架的要重新綁骨架複製（一般 clone 會讓大家共用同一副骨架）
// （跟 three 的 SkeletonUtils.clone 同樣做法；專案裡沒放那個檔，這裡自己寫）
function skClone(src) {
  const out = src.clone(), map = new Map(), walk = (a, b) => { map.set(a, b); for (let i = 0; i < a.children.length; i++) walk(a.children[i], b.children[i]); };
  walk(src, out);
  for (const [a, b] of map) if (a.isSkinnedMesh) {
    b.skeleton = a.skeleton.clone(); b.bindMatrix.copy(a.bindMatrix);
    b.skeleton.bones = a.skeleton.bones.map(bn => map.get(bn) || bn); b.bind(b.skeleton, b.bindMatrix);
  }
  return out;
}
export function cloneBody(proto) {
  let skinned = false; proto.traverse(o => { if (o.isSkinnedMesh) skinned = true; });
  return skinned ? skClone(proto) : proto.clone();
}

export function rig(root, clips) {
  const K = kinds(clips); if (!K.walk && !K.idle) return null;
  const mixer = new THREE.AnimationMixer(root), act = {};
  for (const [k, c] of Object.entries(K)) act[k] = mixer.clipAction(c);
  for (const k of ['attack', 'hit', 'die']) if (act[k]) { act[k].setLoop(THREE.LoopOnce); act[k].clampWhenFinished = true; }
  const A = { mixer, act, cur: null, once: false, quad: !act.idle };
  if (A.quad) { act.walk.play(); act.walk.timeScale = 0; A.cur = 'walk'; }   // 四足：停下來就停在走路第一格
  else play(A, 'idle', 0);
  mixer.addEventListener('finished', e => { if (A.once && e.action === act[A.cur] && A.cur !== 'die') { A.once = false; play(A, A.quad ? 'walk' : 'idle', 0.25); } });
  return A;
}

export function play(A, k, fade = 0.2) {
  if (!A || !A.act[k] || (A.cur === k && !['attack', 'hit'].includes(k))) return false;
  const a = A.act[k].reset(); a.timeScale = 1; a.fadeIn(fade).play();
  if (A.cur && A.cur !== k && A.act[A.cur]) A.act[A.cur].fadeOut(fade);
  A.cur = k; A.once = ['attack', 'hit'].includes(k); return true;
}

// 每一幀：sp＝現在移動速度、base＝這種魔物的基本速度；near＝30 公尺內又看得到
// body：程式動畫的身體（走路上下晃、呼吸）——有骨架走路時把上下晃關掉，免得跟腳步打架
export function tick(A, body, sp, base, dt, near) {
  if (!A || !near) return;
  if (!A.once) {
    if (A.quad) { const w = A.act.walk, ts = sp > 0 ? Math.min(2.2, 0.6 + sp / Math.max(1, base) * 1.2) : 0; w.timeScale += (ts - w.timeScale) * Math.min(1, dt * 8); }
    else if (sp > 0) { if (A.cur !== 'walk') play(A, 'walk', 0.2); A.act.walk.timeScale = Math.min(1.8, 0.7 + sp / Math.max(1, base) * 0.8); }
    else if (A.cur !== 'idle') play(A, 'idle', 0.3);
  }
  if (body && sp > 0) body.position.y = 0;
  A.mixer.update(dt);
}
