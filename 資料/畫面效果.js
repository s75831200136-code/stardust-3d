// 2026-12-25 v366：全部場景共用的畫面效果（光影、地面、水面、遠近層次、氣氛、調色）
// - 每個場景只填自己的設定（資料/畫面設定.js）；太亮、太卡都改這裡，九個場景一起生效
// - 只有 iPad 高畫質和電腦會開；家長設定「標準」、手機、?lite 全部不開 → 畫面和 v364 一樣
// - 大部分效果是改寫原本的著色，不會多畫；會多畫的只有 近處草叢、微粒、遠山、陽光光暈（各 1 次）
// - 每秒畫面掉到 50 以下持續 4 秒：從最吃力的開始關，一次一個；穩定 25 秒才開回一個；開回去又掉就等更久，不會來回跳
// - 網址加 ?fx 強制開（測試）、?fx=keep 開而且不自動調整（拍照用）、?fx=off 強制關；window.__FX 可以看狀態
import * as THREE from '../模型/three/build/three.module.js';
import { PRESET, BASE } from './畫面設定.js';
import { playClock } from './學習紀錄.js';
playClock();   /* 遊玩時間：每張地圖都會載入這個檔 */

const Q = location.search, TOUCH = navigator.maxTouchPoints > 1 || matchMedia('(pointer: coarse)').matches;
const LITE = /[?&]lite/.test(Q) || (!/[?&]hq/.test(Q) && TOUCH);
const STD = localStorage.getItem('stardust3d-gfx') === 'std', PHONE = TOUCH && Math.min(screen.width, screen.height) < 600;
export const FX_ON = /[?&]fx=off/.test(Q) ? false : /[?&]fx/.test(Q) || (!LITE || (!/[?&]lite/.test(Q) && !STD && !PHONE));

// 給所有材質共用的數值（用一般物件，所有材質讀的是同一份，改一次全部生效）
const v4 = (x = 0, y = 0, z = 0, w = 0) => ({ x, y, z, w }), G = { uFxA: { value: v4() }, uFxS: { value: v4() }, uFxC: { value: v4() }, uFxR: { value: v4() } };
const set4 = (o, a) => { [o.x, o.y, o.z, o.w] = a; };

// 雜訊貼圖（可以無縫重複）：R 大塊、G 細碎、BA 水波的斜率
let NZ = null;
export function noiseTex() { if (NZ) return NZ; const N = 256, h = (x, y, s) => { const v = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return v - Math.floor(v); };
  const layer = (f, s) => { const g = new Float32Array(f * f); for (let j = 0; j < f; j++) for (let i = 0; i < f; i++) g[j * f + i] = h(i, j, s); return (x, y) => { const u = x / N * f, v = y / N * f, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, sa = a * a * (3 - 2 * a), sb = b * b * (3 - 2 * b), q = (p, r) => g[((r % f + f) % f) * f + (p % f + f) % f];
    return (q(i, j) * (1 - sa) + q(i + 1, j) * sa) * (1 - sb) + (q(i, j + 1) * (1 - sa) + q(i + 1, j + 1) * sa) * sb; }; };
  const fbm = (L) => (x, y) => { let v = 0, w = 0; L.forEach(([f, a]) => { v += f(x, y) * a; w += a; }); return v / w; };
  const A = fbm([[layer(4, 1), 1], [layer(8, 2), .6], [layer(16, 3), .35], [layer(32, 4), .2]]), B = fbm([[layer(24, 5), 1], [layer(48, 6), .6], [layer(96, 7), .35]]), C = fbm([[layer(8, 8), 1], [layer(16, 9), .7], [layer(32, 10), .45], [layer(64, 11), .2]]);
  const d = new Uint8Array(N * N * 4), cl = v => Math.max(0, Math.min(255, v * 255 | 0)), st = v => Math.max(0, Math.min(1, (v - .5) * 1.7 + .5));
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = (y * N + x) * 4; d[k] = cl(st(A(x, y))); d[k + 1] = cl(st(B(x, y))); d[k + 2] = cl(.5 + (C(x + 1, y) - C(x - 1, y)) * 3); d[k + 3] = cl(.5 + (C(x, y + 1) - C(x, y - 1)) * 3); }
  NZ = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); NZ.wrapS = NZ.wrapT = THREE.RepeatWrapping; NZ.magFilter = THREE.LinearFilter; NZ.minFilter = THREE.LinearMipmapLinearFilter; NZ.generateMipmaps = true; NZ.needsUpdate = true; return NZ; }

const f = n => Number(n).toFixed(4), v3 = a => `vec3(${a.map(f).join(',')})`, hex = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };   // hex → 線性顏色

// ── 改寫共用著色片段（在第一次畫之前做一次）：大氣感、邊緣光、陰影邊緣淡出、調色 ──
function patchChunks(S, mirror) { const C = THREE.ShaderChunk, orig = C.fog_fragment, L = THREE.ShaderLib;
  L.sprite.fragmentShader = L.sprite.fragmentShader.replace('#include <fog_fragment>', orig).replace('#include <tonemapping_fragment>', '');   // 名牌、提示不受影響，字才清楚
  C.fog_pars_vertex = C.fog_pars_vertex.replace('varying float vFogDepth;', 'varying float vFogDepth;\n\tvarying vec3 vFxW;');
  C.fog_vertex = C.fog_vertex.replace('vFogDepth = - mvPosition.z;', 'vFogDepth = - mvPosition.z;\n\tvFxW = mvPosition.xyz * mat3( viewMatrix );');
  C.fog_pars_fragment = 'uniform vec4 uFxA, uFxS, uFxC, uFxR;\n' + C.fog_pars_fragment.replace('varying float vFogDepth;', 'varying float vFogDepth;\n\tvarying vec3 vFxW;');
  C.fog_fragment = orig.replace('gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );', `
	vec3 fxC = fogColor;
	if ( uFxA.x > 0.0 ) { float fxD = length( vFxW );
		float fxE = uFxA.x * ( 1.0 - exp( - max( fxD - uFxA.y, 0.0 ) / uFxA.z ) ) * mix( 1.0, exp( - max( vFxW.y + cameraPosition.y, 0.0 ) * 0.035 ), uFxA.w );
		fogFactor = max( fogFactor, fxE ); fxC = mix( fxC, uFxC.xyz, pow( max( dot( vFxW / max( fxD, 0.001 ), uFxS.xyz ), 0.0 ), 3.0 ) * uFxS.w ); }
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fxC, fogFactor );`);
  C.opaque_fragment = C.opaque_fragment.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );', `#if defined( LAMBERT ) || defined( STANDARD ) || defined( PHONG )
	if ( uFxR.w > 0.0 ) { vec3 fxN = inverseTransformDirection( normal, viewMatrix ); float fxF = 1.0 - max( dot( normal, normalize( vViewPosition ) ), 0.0 );
		outgoingLight += ( diffuseColor.rgb * 0.8 + 0.06 ) * uFxR.xyz * ( fxF * fxF * fxF * uFxR.w * ( 1.0 - smoothstep( 0.55, 0.92, fxN.y ) ) * ( 0.55 + 0.45 * fxN.y ) ); }
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`);
  C.shadowmap_pars_fragment = C.shadowmap_pars_fragment.replace(/return mix\( 1\.0, shadow, shadowIntensity \);/, 'vec2 fxE = abs( shadowCoord.xy - 0.5 ) * 2.0; return mix( 1.0, shadow, shadowIntensity * ( 1.0 - smoothstep( 0.72, 0.98, max( fxE.x, fxE.y ) ) ) );');
  if (!mirror) { const g = S.grade; C.tonemapping_pars_fragment = C.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', `vec3 CustomToneMapping( vec3 color ) { vec3 c = max( color, 0.0 ) * ${f(g.exp)};
	float l = dot( c, vec3( 0.3, 0.56, 0.14 ) ); c = mix( vec3( l ), c, ${f(g.sat)} );
	c *= mix( ${v3(g.shadow)}, ${v3(g.light)}, smoothstep( 0.02, 0.55, l ) );
	c = pow( max( c, 0.0 ) / 0.18, vec3( ${f(g.con)} ) ) * 0.18; c = mix( c, 1.0 - exp( - c * 1.25 ), smoothstep( 0.35, 1.0, max( c.r, max( c.g, c.b ) ) ) );
	return mix( color, c, toneMappingExposure ); }`); }
  for (const k of ['lambert', 'phong', 'standard', 'physical', 'basic', 'points', 'toon', 'dashed']) if (L[k]) Object.assign(L[k].uniforms, G); }

// ── 地面：草地冷暖色塊、路緣打散、腳下陰影、雲影（包在每個場景原本的地面著色外面）──
function patchGround(mat, S, W, U) { const prev = mat.onBeforeCompile, g = S.ground; if (!mat || !g) return;
  mat.onBeforeCompile = (sh, r) => { prev.call(mat, sh, r); Object.assign(sh.uniforms, U); let s = sh.fragmentShader; const ok = s.includes('texture2D(uMask,') && s.includes('diffuseColor *= c;'); if (!ok) { console.warn('地面效果沒有套用'); return; }
    s = s.replace(/#include <common>/, '#include <common>\nuniform sampler2D uNz, uAO; uniform float uT;')
      .replace('vec4 m = texture2D(uMask, (w + ', `vec4 fz = texture2D(uNz, w / 5.3), fy = texture2D(uNz, w / 19.0 + 0.31); vec4 m = texture2D(uMask, (w + (vec2(fz.g, fz.r) - 0.5) * ${f(g.jit ?? 1.7)} + (vec2(fy.r, fy.g) - 0.5) * ${f((g.jit ?? 1.7) * .8)} + `)
      .replace('diffuseColor *= c;', `vec4 fx = texture2D(uNz, w / 67.0 + 0.13); float gk = smoothstep(0.0, 0.06, c.g - max(c.r, c.b)) * ${f(g.tint ?? 1)}, fv = fx.r * 0.62 + fy.r * 0.38;
      c.rgb *= mix(vec3(1.0), mix(${v3(g.cool)}, ${v3(g.dry)}, smoothstep(0.3, 0.7, fv)), gk);
      c.rgb *= mix(1.0, 0.72 + 0.56 * fz.g, ${f(g.grain ?? .5)});
      float fe = smoothstep(0.05, 0.3, m.r) * (1.0 - smoothstep(0.32, 0.72, m.r)); c.rgb *= mix(vec3(1.0), ${v3(g.edge)}, fe * (0.35 + 0.65 * fz.r));
      c.rgb *= 1.0 - texture2D(uAO, (w + ${f(W)}) / ${f(2 * W)}).r * ${f(g.ao ?? .5)};
      c.rgb *= mix(${f(1 - (g.cloud ?? .2))}, 1.0, smoothstep(0.38, 0.62, texture2D(uNz, w / 230.0 + vec2(uT * 0.0045, uT * 0.0022)).r));
      diffuseColor *= c;`); sh.fragmentShader = s; };
  const k0 = mat.customProgramCacheKey?.bind(mat); mat.customProgramCacheKey = () => 'fxGround' + (k0 ? k0() : ''); mat.needsUpdate = true; }

// 落星鎮的地面是好幾塊拼起來的：每塊都疊上冷暖色塊、顆粒、腳下陰影（grass：只有草地要換色）
function patchWorld(mat, S, W, U, grass) { const prev = mat.onBeforeCompile, k0 = mat.customProgramCacheKey?.bind(mat), g = S.ground; if (mat.userData.fx) return; mat.userData.fx = 1;
  mat.onBeforeCompile = (sh, r) => { prev.call(mat, sh, r); Object.assign(sh.uniforms, U); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uNz, uAO;')
    .replace('diffuseColor.rgb *= cloudSh(vWP.xz);', `diffuseColor.rgb *= cloudSh(vWP.xz); { vec2 w = vWP.xz; vec4 fz = texture2D(uNz, w / 5.3), fy = texture2D(uNz, w / 19.0 + 0.31), fx = texture2D(uNz, w / 67.0 + 0.13); float up = step(0.7, vWN.y);
      ${grass ? `diffuseColor.rgb *= mix(vec3(1.0), mix(${v3(g.cool)}, ${v3(g.dry)}, smoothstep(0.3, 0.7, fx.r * 0.62 + fy.r * 0.38)), up);` : `diffuseColor.rgb *= mix(1.0, 0.86 + 0.28 * fy.r, up);`}
      diffuseColor.rgb *= mix(1.0, 0.72 + 0.56 * fz.g, up * ${f(grass ? g.grain : g.grain * .5)}); diffuseColor.rgb *= 1.0 - up * texture2D(uAO, (w + ${f(W)}) / ${f(2 * W)}).r * ${f(g.ao)}; }`); };
  mat.customProgramCacheKey = () => 'fxWorld' + (grass ? 'g' : '') + (k0 ? k0() : ''); mat.needsUpdate = true; }

// 腳下的接觸陰影：把有碰撞的東西（樹幹、石頭、房子）畫成柔邊的深色圓，烤成一張圖
function bakeAO(ctx, W, tex) { const n = 1024, c = tex.image, g = c.getContext('2d'), k = n / (2 * W); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, n, n); g.globalCompositeOperation = 'lighten';
  const blob = (x, z, r) => { const X = (x + W) * k, Y = (z + W) * k, R = Math.max(3, r * k); if (X < -R || Y < -R || X > n + R || Y > n + R) return; const q = g.createRadialGradient(X, Y, R * .25, X, Y, R); q.addColorStop(0, 'rgba(255,0,0,1)'); q.addColorStop(.45, 'rgba(255,0,0,.62)'); q.addColorStop(1, 'rgba(255,0,0,0)'); g.fillStyle = q; g.fillRect(X - R, Y - R, R * 2, R * 2); };
  (ctx.CIRCS || []).forEach(o => { if (o.r < 9) blob(o.x, o.z, o.r * 1.9 + .7); }); (ctx.TRUNKS || []).forEach(o => blob(o.x, o.z, (o.r || .8) * 1.6 + 2.4)); (ctx.AO || []).forEach(o => blob(...o));
  (ctx.BOXES || []).forEach(b => { const w = b.x1 - b.x0, d = b.z1 - b.z0; if (w > 30 || d > 30 || w < .3 || d < .3) return; g.save(); g.shadowColor = 'rgba(255,0,0,1)'; g.shadowBlur = 1.6 * k; g.fillStyle = 'rgba(255,0,0,.85)'; g.fillRect((b.x0 + W) * k, (b.z0 + W) * k, w * k, d * k); g.restore(); });
  tex.needsUpdate = true; }

// ── 水面：依水深變色、波紋、天空反光、岸邊泡沫（不用即時反射）。depth：R＝水深 0～3 公尺 ──
export function waterMat(S, W, level, H, U, o = {}) { const n = 256, d = new Uint8Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) d[j * n + i] = Math.max(0, Math.min(255, (level - H((i + .5) / n * 2 * W - W, (j + .5) / n * 2 * W - W) + .6) / 3.6 * 255));
  const t = new THREE.DataTexture(d, n, n, THREE.RedFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; const w = { ...S.water, ...o };
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...G, ...U, uD: { value: t }, uFl: w.flash || { value: 0 } },
    vertexShader: '#include <common>\n#include <fog_pars_vertex>\nvarying vec3 vW;\nvoid main(){ vec4 p = modelMatrix * vec4(position, 1.0); vW = p.xyz; vec4 mvPosition = viewMatrix * p; gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}',
    fragmentShader: `#include <common>\n#include <fog_pars_fragment>\nvarying vec3 vW; uniform sampler2D uNz, uD; uniform float uT, uFl, uDay;
void main(){ vec2 w = vW.xz - vec2(${f(w.cx || 0)}, ${f(w.cz || 0)}); vec3 V = normalize(cameraPosition - vW); float dist = length(cameraPosition - vW);
  vec2 n1 = texture2D(uNz, w / 9.0 + vec2(uT * 0.021, uT * 0.013)).ba - 0.5, n2 = texture2D(uNz, w / 4.1 + vec2(-uT * 0.032, uT * 0.019)).ba - 0.5; vec2 nn = (n1 * 1.3 + n2) * ${f(w.wave)} * mix(1.0, 0.35, smoothstep(20.0, 110.0, dist));
  nn *= 0.45; vec3 N = normalize(vec3(nn.x, 1.0, nn.y));
  float dep = max(texture2D(uD, clamp((w + nn * 1.4 + ${f(W)}) / ${f(2 * W)}, 0.0, 1.0)).r * 3.6 - 0.6, 0.0), k = 1.0 - exp(-dep * ${f(w.dens)});
  vec3 col = mix(${v3(hex(w.shallow))}, ${v3(hex(w.deep))}, k); col *= 0.86 + 0.28 * texture2D(uNz, w / 21.0 + uT * 0.006).r;
  float fr = 0.03 + 0.62 * pow(1.0 - max(dot(N, V), 0.0), 5.0); vec3 R = reflect(-V, N); vec3 sky = mix(${v3(hex(w.skyLow))}, ${v3(hex(w.skyHigh))}, smoothstep(0.0, 0.3, R.y)); col = mix(col, sky, clamp(fr * ${f(w.refl)}, 0.0, 0.85));
  float sp = pow(max(dot(R, uFxS.xyz), 0.0), 140.0); col += uFxC.xyz * min(sp, 1.0) * ${f(w.glint)}; col += vec3(0.42, 0.42, 0.62) * uFl * (0.35 + fr);
  float fo = texture2D(uNz, w / 3.3 + vec2(uT * 0.03, -uT * 0.02)).g, band = sin(dep * 9.0 - uT * 1.1 + fo * 5.0) * 0.5 + 0.5, foam = (1.0 - smoothstep(0.02, 0.2, dep + (fo - 0.5) * 0.22)) * 0.85 + (1.0 - smoothstep(0.1, 0.75, dep)) * smoothstep(0.72, 0.95, band) * smoothstep(0.45, 0.65, fo) * 0.55;
  col = mix(col, ${v3(w.foam || [0.93, 0.97, 1])}, clamp(foam, 0.0, 1.0) * ${f(w.foamAmt ?? .9)});
  float a = clamp(mix(${f(w.a0 ?? .55)}, ${f(w.a1 ?? .94)}, k) + foam * 0.4 + fr * 0.3, 0.0, 1.0) * smoothstep(0.0, 0.05, dep + fo * 0.03);
  col *= mix(0.32, 1.0, uDay); gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}` }); }

// ── 瀑布：一縷一縷往下掉的水、邊緣不規則、底部水霧變白 ──
export function fallsMat(U, tint = 0x8fd0f0) { return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...U }, vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `varying vec2 vU; uniform sampler2D uNz; uniform float uT; void main(){ float y = vU.y; float ac = (1.0 - y) * (1.0 - y);
    float a1 = texture2D(uNz, vec2(vU.x * 0.9, y * 0.16 + uT * 0.20 - ac * 0.05)).g, a2 = texture2D(uNz, vec2(vU.x * 2.1 + 0.4, y * 0.30 + uT * 0.34)).g, b = texture2D(uNz, vec2(vU.x * 0.45, y * 0.10 + uT * 0.11)).r;
    float s = smoothstep(0.34, 0.78, a1 * 0.6 + a2 * 0.55); vec3 c = mix(${v3(hex(tint))} * (0.55 + 0.35 * b), vec3(0.9, 0.96, 1.0), s * 0.85); c = mix(c, vec3(0.95, 0.98, 1.0), smoothstep(0.22, 0.0, y) * 0.75 + smoothstep(0.94, 1.0, y) * 0.35);
    float ed = (a1 - 0.5) * 0.12, al = smoothstep(0.0, 0.10, vU.x + ed) * smoothstep(1.0, 0.90, vU.x + ed); gl_FragColor = vec4(c, al * mix(0.72, 0.97, s));
    #include <colorspace_fragment>
  }` }); }

// ── 近處草叢：勇者四周一圈真的草葉（跟著走、自動換位置），一次畫完；不長在路上、水裡、陡坡 ──
function nearGrass(ctx, S, W, U) { const g = S.grass, N = g.n ?? 5200, R = 26, n = 256, h = new Float32Array(n * n * 4);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = (i + .5) / n * 2 * W - W, z = (j + .5) / n * 2 * W - W, y = ctx.H(x, z), sl = Math.hypot(ctx.H(x + .6, z) - ctx.H(x - .6, z), ctx.H(x, z + .6) - ctx.H(x, z - .6)) / 1.2, k = (j * n + i) * 4; h[k] = y; h[k + 1] = (ctx.grassOK ? ctx.grassOK(x, z, y) : y > (g.min ?? .1)) && sl < .6 && ctx.maskAt(x, z) < .1 ? 1 : 0; h[k + 2] = ctx.maskAt(x, z, 1); }
  for (const c of ctx.CIRCS || []) if (c.r < 9) for (let a = -c.r; a <= c.r; a += .8) for (let b = -c.r; b <= c.r; b += .8) if (a * a + b * b < c.r * c.r) { const i = (c.x + a + W) / (2 * W) * n | 0, j = (c.z + b + W) / (2 * W) * n | 0; if (i >= 0 && j >= 0 && i < n && j < n) h[(j * n + i) * 4 + 1] *= .3; }
  const half = new Uint16Array(h.length); for (let i = 0; i < h.length; i++) half[i] = THREE.DataUtils.toHalfFloat(h[i]); const ht = new THREE.DataTexture(half, n, n, THREE.RGBAFormat, THREE.HalfFloatType); ht.magFilter = ht.minFilter = THREE.LinearFilter; ht.needsUpdate = true;
  const pos = [], uv = [], idx = []; for (let b = 0; b < 5; b++) { const a = b * 2.4, r = .05 + (b % 3) * .1, x = Math.cos(a) * r, z = Math.sin(a) * r, w = .05, l = .75 + (b * 37 % 10) / 22, dx = Math.cos(a * 1.7), dz = Math.sin(a * 1.7), k = pos.length / 3, q = .1 + (b % 2) * .07;
    pos.push(x - dz * w, 0, z + dx * w, x + dz * w, 0, z - dx * w, x - dz * w * .7 + dx * q * .35, l * .55, z + dx * w * .7 + dz * q * .35, x + dz * w * .7 + dx * q * .35, l * .55, z - dx * w * .7 + dz * q * .35, x + dx * q, l, z + dz * q); uv.push(0, 0, 0, 0, 0, .55, 0, .55, 0, 1); idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2, k + 2, k + 3, k + 4); }
  const geo = new THREE.InstancedBufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); geo.setIndex(idx);
  const off = new Float32Array(N * 4); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < N; i++) { off[i * 4] = r() * 2 * R; off[i * 4 + 1] = r() * 2 * R; off[i * 4 + 2] = r() * 6.283; off[i * 4 + 3] = r(); } geo.setAttribute('aO', new THREE.InstancedBufferAttribute(off, 4)); geo.instanceCount = N;
  const uP = { value: new THREE.Vector2() }, mat = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }); mat.onBeforeCompile = sh => { Object.assign(sh.uniforms, U, { uP, uHt: { value: ht } });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aO; uniform vec2 uP; uniform sampler2D uHt, uNz; uniform float uT; varying vec3 vG;')
      .replace('#include <begin_vertex>', `vec2 gp = uP + mod(aO.xy - uP, ${f(2 * R)}) - ${f(R)}; vec4 gh = texture2D(uHt, (gp + ${f(W)}) / ${f(2 * W)}); float gd = length(gp - uP), pn = texture2D(uNz, gp / 23.0).r;
        float gs = step(0.85, gh.g) * (1.0 - smoothstep(${f(R * .6)}, ${f(R * .97)}, gd + aO.w * 4.0)) * step(aO.w * 0.75, pn + gh.b * 0.4) * (0.6 + 0.7 * aO.w) * (1.0 + gh.b * 0.5) * ${f(g.h ?? .42)}; float ca = cos(aO.z), sa = sin(aO.z);
        vec3 transformed = vec3(ca * position.x - sa * position.z, position.y, sa * position.x + ca * position.z) * vec3(1.25, 1.0, 1.25) * gs; float bw = uv.y * uv.y * gs; float gu = texture2D(uNz, gp / 40.0 + uT * 0.05).r;
        transformed.x += (sin(uT * 1.9 + gp.x * 0.5 + gp.y * 0.3) * 0.16 + gu * 0.5 - 0.2) * bw; transformed.z += sin(uT * 1.5 + gp.y * 0.6) * 0.12 * bw; vec2 aw = gp - uP; transformed.xz += normalize(aw + 0.001) * (1.0 - smoothstep(0.3, 1.1, gd)) * uv.y * gs * 0.8;
        transformed += vec3(gp.x, gh.r - 0.02, gp.y); float fv = texture2D(uNz, gp / 67.0 + 0.13).r * 0.62 + texture2D(uNz, gp / 19.0 + 0.31).r * 0.38; vG = mix(${v3(hex(g.root))}, mix(${v3(hex(g.tipCool))}, ${v3(hex(g.tipDry))}, smoothstep(0.3, 0.7, fv)), 0.15 + 0.85 * uv.y) * (0.85 + 0.3 * aO.w);`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vG;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = vG;').replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz );'); }; mat.customProgramCacheKey = () => 'fxGrass';
  const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; m.receiveShadow = true; m.name = '效果・近處草叢'; m.userData.keep = 1; m.userData.tick = P => uP.value.set(P.x, P.z); return m; }

// ── 飄浮微粒：光塵、落葉、螢火蟲、沙粒（在鏡頭四周循環，1 次畫完）──
function motes(S, U) { const p = S.motes, N = p.n ?? 90, a = new Float32Array(N * 3), b = new Float32Array(N); for (let i = 0; i < N; i++) { a[i * 3] = Math.random() * 40; a[i * 3 + 1] = Math.random() * 14; a[i * 3 + 2] = Math.random() * 40; b[i] = Math.random(); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(a, 3)); geo.setAttribute('aR', new THREE.BufferAttribute(b, 1)); const uP = { value: new THREE.Vector3() }, sz = { value: 1 };
  const m = new THREE.Points(geo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: p.solid ? THREE.NormalBlending : THREE.AdditiveBlending, uniforms: { ...U, uP, sz }, vertexShader: `attribute float aR; uniform vec3 uP; uniform float uT, sz; varying float vA; void main(){ vec3 q = position + vec3(uT * ${f(p.vx ?? .35)} + sin(uT * 0.7 + aR * 40.0) * 0.8, uT * ${f(p.vy ?? .12)} + sin(uT * 0.9 + aR * 60.0) * 0.3, cos(uT * 0.5 + aR * 30.0) * 0.8); vec3 c = uP; q = c + mod(q - c + vec3(20.0, 4.0, 20.0), vec3(40.0, 14.0, 40.0)) - vec3(20.0, 4.0, 20.0);
      vec4 mv = viewMatrix * vec4(q, 1.0); float d = -mv.z; vA = smoothstep(1.5, 4.0, d) * (1.0 - smoothstep(14.0, 20.0, d)) * (0.55 + 0.45 * sin(uT * ${f(p.blink ?? .8)} + aR * 90.0)); gl_PointSize = sz * ${f(p.size ?? .09)} * (0.6 + aR * 0.8) / max(d, 0.5); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying float vA; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; float a = ${p.solid ? 'smoothstep(1.0, 0.7, r)' : 'pow(max(1.0 - r, 0.0), 1.8)'}; gl_FragColor = vec4(${v3(hex(p.color))}, a * vA * ${f(p.a ?? .6)}); \n#include <colorspace_fragment>\n }` }));
  m.frustumCulled = false; m.renderOrder = 5; m.name = '效果・微粒'; m.userData.tick = (P, cam, R) => { uP.value.set(P.x, P.y + 2, P.z); sz.value = R.domElement.height / Math.tan(cam.fov * Math.PI / 360) / 2 * 2; }; return m; }

// ── 遠山：兩層剪影，顏色融進天邊（1 次畫完）──
function ridges(S) { const R = S.ridge, pos = [], col = [], idx = [], n = 160; const far = new THREE.Color(R.far), near = new THREE.Color(R.near), hz = new THREE.Color(R.haze); let s = R.seed || 3; const ph = [0, 1, 2, 3, 4, 5].map(() => (s = (s * 16807) % 2147483647) / 2147483647 * 6.28);
  [[R.r ?? 262, R.h ?? 40, far, 0], [(R.r ?? 262) - 22, (R.h ?? 40) * .62, near, 3]].forEach(([r, h, c, o]) => { const b = pos.length / 3; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, y = h * (.5 + .22 * Math.sin(a * 5 + ph[o]) + .16 * Math.sin(a * 11 + ph[o + 1]) + .1 * Math.sin(a * 23 + ph[o + 2]) + .05 * Math.abs(Math.sin(a * 47)));
      pos.push(Math.cos(a) * r, -14, Math.sin(a) * r, Math.cos(a) * r, y, Math.sin(a) * r); col.push(hz.r, hz.g, hz.b, c.r, c.g, c.b); if (i < n) idx.push(b + i * 2, b + i * 2 + 1, b + i * 2 + 2, b + i * 2 + 1, b + i * 2 + 3, b + i * 2 + 2); } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide, toneMapped: false })); m.name = '效果・遠山'; m.renderOrder = -1; m.frustumCulled = false; m.userData.keep = 1; m.userData.tick = P => m.position.set(P.x * .55, 0, P.z * .55); return m; }

// ── 陽光光暈：朝太陽看的時候，畫面柔柔地亮起來（取代整個畫面再處理一次的光暈，便宜很多）──
function sunGlow(S, dir) { const u = { uD: { value: new THREE.Vector3() }, uK: { value: 0 }, uAs: { value: 1 } }, m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: u, vertexShader: 'varying vec2 v; void main(){ v = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `varying vec2 v; uniform vec3 uD; uniform float uK, uAs; void main(){ vec2 d = (v - uD.xy) * vec2(uAs, 1.0); float r = length(d); float g = exp(-r * 1.5) * 0.34 + exp(-r * 5.0) * 0.22; gl_FragColor = vec4(${v3(hex(S.glow.color))} * g * uK, 1.0); }` })); m.frustumCulled = false; m.renderOrder = 6; m.name = '效果・陽光光暈'; m.userData.keep = 1; const p = new THREE.Vector3(), fwd = new THREE.Vector3();
  m.userData.tick = (P, cam) => { cam.getWorldDirection(fwd); const k = fwd.dot(dir); p.copy(cam.position).addScaledVector(dir, 200).project(cam); u.uD.value.set(Math.max(-1.6, Math.min(1.6, p.x)), Math.max(-1.4, Math.min(1.4, p.y)), 0); u.uAs.value = cam.aspect; u.uK.value = (m.userData.day?.value ?? 1) * Math.max(0, Math.min(1, (k - .15) / .6)) * (S.glow.k ?? .5); m.visible = m.userData.on !== false && u.uK.value > .01; }; return m; }

// 效果名稱：從最吃力（先關）到最便宜（最後關）
const ORDER = ['陽光光暈', '近處草叢', '微粒', '精緻水面', '遠山'];
export function mountFX(map, ctx) { const S = merge(BASE, PRESET[map] || {}), { scene, renderer, camera, sun, P } = ctx, W = ctx.W, mir = !!ctx.mirror; if (!mir) import('./寵物跟隨.js').then(m => m.mount(ctx)).catch(e => console.warn('寵物', e)); if (!mir) import('./每日新驚喜_畫面.js').then(m => m.mount(ctx)).catch(e => console.warn('每日新驚喜', e)); if (!FX_ON) { window.__FX = { on: false, names: () => '標準（沒有開）' }; return null; }
  const t0 = performance.now(), U = { uNz: { value: noiseTex() }, uT: { value: 0 }, uAO: { value: null }, uDay: { value: 1 } }, dir = new THREE.Vector3(...S.sun.off).normalize(), parts = {}, set = (n, on, off) => { parts[n] = { on, off, v: true }; on(); };
  patchChunks(S, mir);
  // 光線：太陽為主、環境光退後，明暗才有層次
  if (sun) { sun.color.set(S.sun.color); sun.intensity = S.sun.k; ctx.SUN_OFF?.set(...S.sun.off); if (!ctx.SUN_OFF) sun.position.set(...S.sun.off); sun.shadow.radius = S.sun.soft ?? 1.6; sun.shadow.normalBias = 0.03; }
  scene.children.forEach(o => { if (o.isHemisphereLight) { o.color.set(S.hemi.sky); o.groundColor.set(S.hemi.ground); o.intensity = o.base = S.hemi.k; } else if (o.isDirectionalLight && o !== sun) { o.color.set(S.fill.color); o.intensity = S.fill.k; } }); scene.environmentIntensity = S.env;
  if (scene.fog && S.fog) { scene.fog.color.set(S.fog.color); if (S.fog.near) scene.fog.near = S.fog.near; if (S.fog.far) scene.fog.far = S.fog.far; }
  if (!mir) { renderer.toneMapping = THREE.CustomToneMapping; renderer.toneMappingExposure = 1; }
  const A = S.air, sc = hex(A.sun), rim = hex(S.rim.color), onV = () => { set4(G.uFxA.value, [A.k, A.start, A.len, A.low]); const day = sun ? Math.min(1, sun.intensity / S.sun.k) : 1; U.uDay.value = day; if (!mir) renderer.toneMappingExposure = 0.1 + 0.9 * day; set4(G.uFxS.value, [dir.x, dir.y, dir.z, mir ? 0 : A.scatter * day]); set4(G.uFxC.value, [...sc, 1]); set4(G.uFxR.value, [...rim, S.rim.k]); }, offV = () => { for (const k in G) if (k !== 'uFxS') set4(G[k].value, [0, 0, 0, 0]); };
  // 戰鬥畫面有自己的鏡頭和場景：只有畫這個場景時才開大氣感和邊緣光
  scene.onBeforeRender = onV; scene.onAfterRender = offV;
  if (ctx.terrMat || ctx.worlds) { const c = document.createElement('canvas'); c.width = c.height = 1024; const g0 = c.getContext('2d'); g0.fillStyle = '#000'; g0.fillRect(0, 0, 1024, 1024); U.uAO.value = new THREE.CanvasTexture(c); U.uAO.value.flipY = false; if (ctx.terrMat) patchGround(ctx.terrMat, S, W, U); (ctx.worlds || []).forEach(([m, g]) => patchWorld(m, S, W, U, g)); bakeAO(ctx, W, U.uAO.value); setTimeout(() => bakeAO(ctx, W, U.uAO.value), 9000); }
  // 原本的草叢：背對太陽那一面會變成死黑 → 一律當成朝上受光，和草地同一個亮度
  scene.traverse(o => { const m = o.isInstancedMesh && o.material; if (!m || !/GRASS_T/.test(String(m.onBeforeCompile))) return; const p0 = m.onBeforeCompile; m.onBeforeCompile = (sh, r) => { p0.call(m, sh, r); sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz );'); }; m.customProgramCacheKey = () => 'fxTuft'; if (S.tuft) m.color.setRGB(...S.tuft); m.needsUpdate = true; });
  const waters = (ctx.waters || []).map(w => ({ m: w.mesh, a: w.mesh.material, b: waterMat(S, w.W || W, w.level, w.H || ctx.H, U, { cx: w.cx, cz: w.cz, flash: w.flash, ...w.o }), r: w.mesh.renderOrder })), falls = (ctx.falls || []).map(m => ({ m, a: m.material, b: fallsMat(U, S.water?.fall) }));
  if (waters.length + falls.length) set('精緻水面', () => [...waters, ...falls].forEach(o => o.m.material = o.b), () => [...waters, ...falls].forEach(o => o.m.material = o.a));
  const objs = []; const add = (n, o) => { objs.push(o); scene.add(o); set(n, () => { o.userData.on = true; o.visible = true; }, () => { o.userData.on = false; o.visible = false; }); };
  if (S.ridge) add('遠山', ridges(S)); if (S.grass && ctx.H && ctx.maskAt) add('近處草叢', nearGrass(ctx, S, ctx.gW || W, U)); if (S.motes) add('微粒', motes(S, U)); if (S.glow && !mir) { const g = sunGlow(S, dir); g.userData.day = U.uDay; add('陽光光暈', g); }
  // ── 自動調整 ──
  const ST = { on: true, map, parts, S, U, dir, log: [], off: [], fps: 60, bad: 0, good: 0, need: 25, target: 50, drawn: false, manual: /fx=keep/.test(Q), ms: Math.round(performance.now() - t0) };
  const flip = (n, v) => { const p = parts[n]; if (!p || p.v === v) return; p.v = v; v ? p.on() : p.off(); }; ST.flip = flip;
  ST.names = () => { const L = ['光影', '地面', ...ORDER.filter(n => parts[n]?.v)]; return L.join('、') + (ST.off.length ? `\n已自動關：${ST.off.join('、')}` : ''); };
  ST.feed = fps => { ST.fps = fps; if (fps < ST.target) { ST.bad += 1; ST.good = 0; if (ST.bad >= 4) { ST.bad = 0; const n = ORDER.find(k => parts[k]?.v); if (n) { flip(n, false); ST.off.push(n); if (ST.tried === n) { ST.need = Math.min(600, ST.need * 3); } ST.tried = null; ST.log.push(`${n} 關（每秒 ${Math.round(fps)}）`); } } }
    else { ST.bad = 0; if (fps >= 56) { ST.good += 1; if (ST.tried && ST.good >= 12) ST.tried = null; if (ST.off.length && ST.good >= ST.need) { ST.good = 0; const n = ST.off.pop(); flip(n, true); ST.tried = n; ST.log.push(`${n} 開回來`); } } else ST.good = Math.max(0, ST.good - 1); } };   // 開回去又掉 → 下次等 3 倍久，不會來回跳
  let n = 0, a = performance.now(), last = a, held = 0; const loop = now => { const dt = now - last; last = now; U.uT.value = now / 1000 % 3600; if (P) for (const o of objs) o.userData.tick?.(P, camera, renderer);
    if (document.hidden || dt > 250 || !ST.drawn) { n = 0; a = now; } else if (++n && now - a >= 1000) { const v = n * 1000 / (now - a); n = 0; a = now; if (now - t0 > 12000 && !ST.manual) ST.feed(v); } ST.drawn = false; requestAnimationFrame(loop); }; const b0 = scene.onBeforeRender; scene.onBeforeRender = (...x) => { b0(...x); ST.drawn = true; }; requestAnimationFrame(loop);
  return window.__FX = ST; }
function merge(a, b) { const o = { ...a }; for (const k in b) o[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object' ? merge(a[k], b[k]) : b[k]; return o; }
