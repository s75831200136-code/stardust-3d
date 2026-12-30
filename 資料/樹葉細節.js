// ════════ 🍃 樹葉細節（v462）：近處的大樹多一層小葉片紋路，不再糊成一片 ════════
// 只加在離鏡頭 44 公尺內、偏綠色的地方（樹幹不變）；一張 256 的灰階小圖，全部的樹共用，不增加面數
// 要接在頁面的 nearFade 後面用（借它的 vFP＝世界座標、vCamD＝離鏡頭多遠）
import * as THREE from '../模型/three/build/three.module.js';
let T = null; const tex = () => { if (T) return T; const N = 256, v = document.createElement('canvas'); v.width = v.height = N; const g = v.getContext('2d'); g.fillStyle = '#5c5c5c'; g.fillRect(0, 0, N, N); let h = 7; const r = () => (h = (h * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 520; i++) { const x = r() * N, y = r() * N, a = r() * 6.28, l = 11 + r() * 9, w = l * 0.42, c = Math.round(70 + (i / 520) * 95 + r() * 50);
    for (const dx of [-N, 0, N]) for (const dy of [-N, 0, N]) { if (x + dx < -24 || x + dx > N + 24 || y + dy < -24 || y + dy > N + 24) continue; g.save(); g.translate(x + dx, y + dy); g.rotate(a);
      g.fillStyle = '#0005'; g.beginPath(); g.ellipse(1.5, 2.5, l, w, 0, 0, 6.3); g.fill(); g.fillStyle = `rgb(${c},${c},${c})`; g.beginPath(); g.moveTo(-l, 0); g.quadraticCurveTo(0, -w * 1.7, l, 0); g.quadraticCurveTo(0, w * 1.7, -l, 0); g.fill(); g.strokeStyle = '#0003'; g.lineWidth = 1; g.beginPath(); g.moveTo(-l, 0); g.lineTo(l, 0); g.stroke(); g.restore(); } }
  T = new THREE.CanvasTexture(v); T.wrapS = T.wrapT = THREE.RepeatWrapping; T.anisotropy = 2; return T; };
export function leaf(m) { if (true || !m || m.userData.leaf || !m.userData.nearFade) return; m.userData.leaf = 1; const prev = m.onBeforeCompile, key = m.customProgramCacheKey;
  m.onBeforeCompile = (sh, r) => { prev?.call(m, sh, r); sh.uniforms.uLeaf = { value: tex() }; sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uLeaf;').replace('#include <map_fragment>', `#include <map_fragment>
  vec3 lfn = abs(normalize(cross(dFdx(vFP), dFdy(vFP)))); lfn = pow(lfn, vec3(3.0)); lfn /= lfn.x + lfn.y + lfn.z;
  float lfk = (1.0 - smoothstep(24.0, 44.0, vCamD)) * smoothstep(1.0, 1.35, diffuseColor.g / max(max(diffuseColor.r, diffuseColor.b), 0.004));
  if (lfk > 0.01) { vec3 lq = vFP * 0.3; float ld = texture2D(uLeaf, lq.zy).r * lfn.x + texture2D(uLeaf, lq.xz).r * lfn.y + texture2D(uLeaf, lq.xy).r * lfn.z; diffuseColor.rgb *= mix(1.0, max(0.22, ld * 3.2 - 0.56), lfk); }`); };
  m.customProgramCacheKey = () => (key ? key.call(m) : '') + '|leaf1'; m.needsUpdate = true; }
