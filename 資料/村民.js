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

export function villagerTick(t) {
  for (const g of ALL) { const v = g.userData.vil; if (!g.visible || !g.parent) continue;
    const s = Math.sin(t * 2 + v.ph);
    v.body.scale.y = 1 + s * 0.012; v.body.position.y = s * 0.008;                 // 呼吸
    v.head.rotation.y = Math.sin(t * 0.5 + v.ph) * 0.25; v.head.rotation.z = Math.sin(t * 0.8 + v.ph) * 0.04;   // 東張西望
    v.arms[0].rotation.x = s * 0.05; v.arms[1].rotation.x = -s * 0.05; }
}

function hashStr(s) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return h; }
