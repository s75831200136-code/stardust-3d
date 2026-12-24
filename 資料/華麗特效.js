import { ghost } from './鏡之獎勵.js';
// 華麗特效（v329，2026-12-24 yi：「衝擊波很陽春」「不管是招式本身還是招式放出去的東西，都需要是華麗的」）
// 衝擊波、飛行光彈、劍氣、聚氣、身上的光、命中殘留全部走這裡；6 張地圖共用，呼叫方式和舊的 flashRing／glowBall／crescent 一樣
// iPad 優先，所以：
// - 全部合成一個批次＝1 次繪製；貼圖只有一張灰階圖集（模型/魔物技能/華麗特效圖.webp，用 工具/做華麗特效圖.py 產生），顏色由著色器上
// - 同時存在的數量有上限（衝擊波 lite 6、其他 9；總片數 lite 84、其他 130），滿了就丟最舊的或最小的
// - 顏色上到亮部才偏白、會蓋住一點背景，所以不會疊成整片白光
const EL = ['fire', 'ice', 'bolt', 'holy', 'shadow', 'wind', 'star', 'earth'];   // 火 冰 雷 聖光 暗影 風 星紋 地裂＝圖集上面 8 條
const C = { comet: 8, moon: 9, crack: 10, swirl: 11, flame: 12, ice: 13, bolt: 14, feather: 15, smoke: 16, star: 17, shard: 18 };
const RECT = [[0, 768, 256, 128], [0, 896, 256, 128], [256, 768, 256, 256], [512, 768, 128, 128], [640, 768, 128, 128], [768, 768, 128, 128], [896, 768, 128, 128], [512, 896, 128, 128], [640, 896, 128, 128], [768, 896, 128, 128], [896, 896, 128, 128]];
const BIT = { fire: 'flame', ice: 'ice', bolt: 'bolt', holy: 'feather', shadow: 'swirl', wind: 'feather', star: 'star', earth: 'shard' };   // 命中後停留的屬性殘留
const CHIP = { fire: 'flame', ice: 'shard', bolt: 'star', holy: 'star', shadow: 'shard', wind: 'feather', star: 'star', earth: 'shard' };   // 往外噴的碎片
BIT.water = 'star'; CHIP.water = 'shard'; const ix = e => e === 'water' ? 5 : Math.max(0, EL.indexOf(e));   // 水＝用風的羽浪紋理＋水滴
export const HERO_COL = { sword: 0xffd860, mage: 0xa88cff, knight: 0xffc060, assassin: 0xb47aff, archer: 0x6af08a, berserker: 0xff6a3a };
export const HERO_EL = { sword: 'holy', mage: 'star', knight: 'earth', assassin: 'shadow', archer: 'wind', berserker: 'fire' };
// 顏色 → 屬性（沒指定時用）
export function elOf(col, def = 'star') { const r = (col >> 16 & 255) / 255, g = (col >> 8 & 255) / 255, b = (col & 255) / 255, M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m; if (d < 0.2) return def;
  const h = M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return h < 0.55 || h > 5.6 ? 'fire' : h < 1.25 ? 'holy' : h < 2.75 ? 'wind' : h < 3.75 ? 'ice' : 'shadow'; }

export function create({ THREE: T, scene, lite }) {
  const N = lite ? 84 : 130, MAXW = lite ? 6 : 9, tex = new T.TextureLoader().load(new URL('../模型/魔物技能/華麗特效圖.webp', import.meta.url).href); tex.wrapS = T.RepeatWrapping; tex.generateMipmaps = false; tex.minFilter = T.LinearFilter; tex.flipY = false;
  const geo = new T.InstancedBufferGeometry(); { const p = new T.PlaneGeometry(1, 1); geo.index = p.index; geo.setAttribute('position', p.attributes.position); geo.setAttribute('uv', p.attributes.uv); }
  const at = (n, s) => { const a = new T.InstancedBufferAttribute(new Float32Array(N * s), s); a.setUsage(T.DynamicDrawUsage); geo.setAttribute(n, a); return a; };
  const X0 = at('aX', 4), X1 = at('aY', 4), X2 = at('aZ', 4), AC = at('aC', 4), AP = at('aP', 4), AR = at('aR', 4);   // 三列變換矩陣、顏色＋透明度、(種類,進度,隨機,蓋住背景的程度)、圖集位置
  const U = { map: { value: tex }, t: { value: 0 } };
  const mat = new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, side: T.DoubleSide, forceSinglePass: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor,
    vertexShader: `attribute vec4 aX,aY,aZ,aC,aP,aR; varying vec2 vU; varying vec4 vC,vP,vR;
      void main(){ vU=uv; vC=aC; vP=aP; vR=aR; vec4 p=vec4(position,1.); vec4 mv=viewMatrix*vec4(dot(aX,p),dot(aY,p),dot(aZ,p),1.); gl_Position=projectionMatrix*mv;
        vec4 q=projectionMatrix*vec4(mv.xyz*(1.-.9/max(1.,length(mv.xyz))),1.); if(vP.w<2.) gl_Position.z=q.z/q.w*gl_Position.w; }`,   // 深度往鏡頭移 0.9 公尺：不會被草和地板切掉；身上的光（w≥2）留在角色後面
    fragmentShader: `uniform sampler2D map; uniform float t; varying vec2 vU; varying vec4 vC,vP,vR;
      float tx(vec2 p){ return texture2D(map,p).r; }
      void main(){ float v, k=vP.y;
        if(vP.x<7.5){ vec2 p=vU*2.-1.; float r=length(p); float ri=mix(.22,.6,k); if(r>1.||r<ri*.42) discard; float a=atan(p.y,p.x)/6.2831853+vP.z, y0=vP.x*96./1024.;
          float w=(r-ri)/(1.-ri); w+=sin(a*50.+t*9.)*.012;
          float s=w>0.?tx(vec2(a+k*.06,y0+(3.+clamp(w,0.,1.)*90.)/1024.)):0.;                                   // 外圈：能量紋理
          float ry=vR.x*96./1024., w2=(r-ri*.45)/(ri*.8); float s2=(w2>0.&&w2<1.)?tx(vec2(-a*1.-k*.12,ry+(3.+w2*90.)/1024.)):0.;   // 內圈：第二種紋理反方向轉的餘光
          float d=max(0.,k-.4)*1.5; v=smoothstep(d,d+.45,s)*(.55+.6*s); v+=s2*.42*(1.-k)*(1.-k);
          v+=exp(-abs(r-ri-.05)*26.)*.55*(1.-k); v*=smoothstep(1.,.93,r)*mix(.45,1.,smoothstep(.1,.68,r));                                        // 亮邊；最外圈柔掉
        } else { vec2 q=vU; q.y=1.-q.y; if(vP.x<9.5) q.y+=sin(q.x*11.-t*26.+vP.z*9.)*.035*(1.-q.x)*step(vP.x,8.5); else if(vP.x>11.5&&vP.x<12.5) q.x+=sin(q.y*8.+t*13.+vP.z*20.)*.09*(1.-q.y);
          q=clamp(q,.015,.985); v=tx(vR.xy+q*vR.zw); if(vP.x>13.5&&vP.x<14.5) v*=.45+.55*step(.35,fract(t*11.+vP.z*7.)); float d=max(0.,k-.45)*1.1; v=smoothstep(d*.8,d*.8+.7,v)*min(1.,v*1.4); vec2 e=min(vU,1.-vU); v*=smoothstep(0.,.07,min(e.x,e.y)); }
        v=pow(clamp(v,0.,1.),1.6); vec3 c=vC.rgb*v*(.55+.5*v)+vec3(1.)*smoothstep(.8,1.,v)*.32; float A=vC.a;  
        gl_FragColor=vec4(c*A,min(1.,v*A*fract(vP.w)*1.02)); if(v*A<.012) discard;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
  const mesh = new T.Mesh(geo, mat); mesh.name = '光影'; mesh.frustumCulled = false; mesh.renderOrder = 6; mesh.visible = false; scene.add(mesh);
  const Z = new T.Vector3(0, 0, 1), q = new T.Quaternion(), q2 = new T.Quaternion(), flatQ = new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), -Math.PI / 2), e1 = new T.Vector3(), e2 = new T.Vector3(), v1 = new T.Vector3(), v2 = new T.Vector3(), c1 = new T.Color();
  let L = [], P = [], F = [], n = 0, t = 0, day = 0, ctx = null, cam = null;
  // 寫一片：kind、位置、寬高、角度、平貼地面、顏色、透明度、進度、隨機值、蓋住背景
  function put(kind, p, w, h, rot, flat, col, a, k, seed, back = false, el2 = 0) { if (n >= N || a <= 0.01) return; q2.setFromAxisAngle(Z, rot); q.copy(flat ? flatQ : cam.quaternion).multiply(q2); e1.set(w, 0, 0).applyQuaternion(q); e2.set(0, h, 0).applyQuaternion(q);
    X0.setXYZW(n, e1.x, e2.x, 0, p.x); X1.setXYZW(n, e1.y, e2.y, 0, p.y); X2.setXYZW(n, e1.z, e2.z, 0, p.z); AC.setXYZW(n, col.r, col.g, col.b, a); AP.setXYZW(n, kind, k, seed, back ? (day ? 2.6 : 2.22) : day ? 0.95 : 0.78);
    if (kind < 8) AR.setXYZW(n, el2, 0, 0, 0); else { const r = RECT[kind - 8]; AR.setXYZW(n, r[0] / 1024, r[1] / 1024, r[2] / 1024, r[3] / 1024); } n++; }
  const add = o => { o.t = -(o.delay || 0); o.seed = Math.random(); o.c = rich(new T.Color(o.col)); L.push(o); return o; };
  const out = k => 1 - (1 - k) ** 3, rnd = (a, b) => a + Math.random() * (b - a);
  const HS = { h: 0, s: 0, l: 0 }, rich = c => { c.getHSL(HS); if (HS.s > 0.12) c.setHSL(HS.h, Math.max(HS.s, 0.85), Math.min(HS.l, 0.6)); return c; };   // 淺色一律加深一點，疊起來才不會變白
  const tint = (col, base) => { c1.set(col); const m = Math.min(c1.r, c1.g, c1.b), M = Math.max(c1.r, c1.g, c1.b); return M - m < 0.2 && base != null ? base : col; };   // 白色的呼叫改用這一招自己的顏色，不要一堆白圈
  // 蓄力、消失中的半透明度
  const FADE = { wave: k => k < 0.5 ? 1 : 1 - ((k - 0.5) / 0.5) ** 2, bit: k => k < 0.12 ? k / 0.12 : k > 0.7 ? (1 - k) / 0.3 : 1, pop: k => 1 - k * k };
  // 殘留：冰晶、火苗、電弧、光羽…停一下才消失
  function residue(pos, el, col, m = 4, spread = 1.5) { const kind = C[BIT[el]]; if (lite) m = Math.ceil(m * 0.7);
    for (let i = 0; i < m; i++) { const x = pos.x + rnd(-1, 1) * spread, z = pos.z + rnd(0.1, 0.9), g = el === 'ice' || el === 'fire', s = el === 'star' ? rnd(0.5, 1) : rnd(0.8, 1.5);
      add({ kind, tier: 0, col, p: new T.Vector3(x, g ? s * 0.45 : rnd(0.4, 2.6), z), foot: g, w: s, h: g ? s * 1.25 : s, grow: g ? 0.25 : 0.9, rot: el === 'ice' ? rnd(-0.35, 0.35) : g ? 0 : rnd(0, 6), spin: el === 'holy' || el === 'wind' ? rnd(-1.5, 1.5) : el === 'shadow' ? 5 : 0,
        v: new T.Vector3(el === 'wind' ? rnd(-1, 1) : 0, el === 'fire' ? 0.5 : el === 'holy' || el === 'wind' ? -0.5 : el === 'shadow' ? 0.6 : 0, 0), life: rnd(0.7, 1.15), delay: rnd(0, 0.12), fade: 'bit', a: 0.85 }); } }
  const api = {
    get ctx() { return ctx; }, set ctx(v) { ctx = v; },   // 目前這一招的 { el, el2, col }：招式進行中的白圈、光彈都跟著它的屬性
    // 衝擊波：和舊的 flashRing(位置, 顏色, 大小) 一樣用；貼近地面自動用地面版
    wave(pos, col, r = 3, o = {}) { const res = ctx?.res && r >= 3; if (ctx?.cap) { r = Math.min(r, ctx.cap); col = ctx.col; } col = tint(col, ctx?.col); const el = o.el || ctx?.el || elOf(col), el2 = o.el2 || ctx?.el2 || el, flat = o.flat ?? pos.y < 0.4, big = r >= 3.3, R = 0.45 * (1 + 2.5 * r) * (flat ? 1.05 : 0.88);
      const old = L.find(w => w.wave && w.flat === flat && w.t < 0.09 && w.p.distanceToSquared(pos) < 2.2); if (old) { if (R * 2 > old.w) { old.w = R * 2; old.h = R * 2; old.life = Math.max(old.life, big ? 0.62 : 0.4); } if (big && !old.res && o.res !== false) { old.res = 1; residue(pos, el, col, 4, r * 0.35); } return; }   // 同一瞬間同一處重複呼叫：合成一個
      const W = L.filter(w => w.wave); if (W.length >= MAXW) L.splice(L.indexOf(W[0]), 1);
      const p = pos.clone(); if (flat) p.y = 0.09;
      const me = add({ wave: 1, kind: ix(el), el2: ix(el2), col, p, w: R * 2, h: R * 2, grow: big ? 0.16 : 0.24, flat, rot: 0, life: big ? 0.62 : r < 1.5 ? 0.3 : 0.4, fade: 'wave', a: big ? 1 : 0.9 });
      if (big) { if (!lite) add({ wave: 1, kind: ix(el2), el2: ix(el), col, p: p.clone(), w: R * 1.25, h: R * 1.25, grow: 0.1, flat, rot: 1, life: 0.5, delay: 0.1, fade: 'wave', a: 0.55 });   // 必殺級：再追一圈
        if (flat) add({ kind: C.crack, col, p: p.clone().setY(0.08), w: R * 1.1, h: R * 1.1, grow: 0.5, flat: true, rot: rnd(0, 6), life: lite ? 0.8 : 1.1, fade: 'bit', a: 0.95 });   // 地面裂紋
        else for (let i = 0; i < (lite ? 2 : 4); i++) add({ kind: C.smoke, col: 0x8a90a8, p: pos.clone().add(new T.Vector3(rnd(-1, 1), rnd(-0.8, 0.2), 0.2)), w: 1.8, h: 1.5, grow: 0.4, rot: rnd(0, 6), v: new T.Vector3(rnd(-2, 2), rnd(0.3, 1.2), 0), life: 0.75, fade: 'pop', a: 0.3 });
        if (o.res !== false) { me.res = 1; residue(pos, el, col, flat ? 3 : 5, r * 0.35); } }
      if (res && !big && !flat) residue(pos, el, col, 2, 1);   // 形態技能：最後一下留一點殘留（一般攻擊沒有、必殺最多）
      const m = (lite ? 0.7 : 1) * (big ? 9 : r < 1.5 ? 2 : 4), ch = C[CHIP[el]]; if (!flat || big) for (let i = 0; i < m; i++) { const a = i / m * 6.28 + rnd(0, 0.6), sp = rnd(0.5, 1) * (2.2 + r * 2.1), dy = flat ? Math.abs(Math.sin(a)) * 0.7 + 0.2 : Math.sin(a), s = rnd(0.3, 0.6) * (big ? 1.3 : 0.9);   // 碎光往外噴，長邊對著飛行方向
        add({ kind: ch, col, p: p.clone().add(new T.Vector3(0, 0, 0.15)), v: new T.Vector3(Math.cos(a) * sp, dy * sp, 0), drag: 3.2, w: s * (ch === C.star ? 1.4 : 0.8), h: s * 1.6, grow: 1, rot: Math.atan2(dy, Math.cos(a)) - Math.PI / 2, life: rnd(0.35, 0.6), fade: 'pop', a: 1 }); } },
    residue,
    // 聚氣：光環往身體縮＋光點旋進來；腳下的陣慢慢轉
    gather(pos, col, dur = 0.5, o = {}) { col = tint(col, ctx?.col); const el = o.el || ctx?.el || elOf(col), s = o.size || 1; for (let i = 0; i < (s > 1 ? (lite ? 2 : 3) : 1); i++) add({ kind: ix(el), el2: ix(o.el2 || ctx?.el2 || el), col, p: pos.clone(), w: 4 * Math.min(s, 1.15), h: 4 * Math.min(s, 1.15), inward: 1, rot: i * 2, life: dur * 0.55, delay: i * dur * 0.22, fade: 'bit', a: 0.42 });
      const m = Math.round((lite ? 5 : 8) * s); for (let i = 0; i < m; i++) add({ kind: C[CHIP[el]], col, p: pos.clone(), orbit: { c: pos.clone(), a: rnd(0, 6.28), r: rnd(1.5, 2.6) * Math.min(1.3, s) }, w: 0.34, h: 0.62, grow: 1, rot: 0, life: rnd(0.35, 0.5), delay: rnd(0, dur * 0.7), fade: 'bit', a: 1 }); },
    // 身上的光：兩層火焰狀光芒在角色背後竄動（不蓋住角色）＋腳下慢轉的屬性圈
    aura(obj, col, dur = 0.6, o = {}) { col = tint(col, ctx?.col); const el = o.el || ctx?.el || elOf(col), s = o.size || 1, p = new T.Vector3(), H = o.h || 2.3; L = L.filter(w => w.obj !== obj);
      for (let i = 0; i < (lite ? 2 : 3); i++) add({ kind: C.flame, col, obj, off: new T.Vector3([0, -0.55, 0.5][i] * s, H * [0.62, 0.42, 0.4][i] * s, -0.35), p, w: H * [1, 0.7, 0.7][i] * s, h: H * [1.55, 1.15, 1.1][i] * s * (H > 3 ? 0.72 : 1), back: 1, pulse: 1, rot: [0, 0.16, -0.16][i], life: dur, fade: 'bit', a: [0.55, 0.4, 0.4][i] * (o.a || 1) });
      add({ kind: ix(el), el2: ix(o.el2 || el), hold: 0.35, col, obj, off: new T.Vector3(0, 0.09, 0), p: p.clone(), w: 3 * s, h: 3 * s, flat: true, rot: 0, spin: 1.6, life: dur, fade: 'bit', a: 0.8 * (o.a || 1) }); },
    // 刀光：有紋理的彎月，沿著揮的方向掃過去
    slash(pos, rot, col, size = 1.8, life = 0.26) { col = tint(col, ctx?.col); for (let i = 0; i < 2; i++) add({ kind: C.moon, col, p: pos.clone(), w: size * 2.5 * (1 - i * 0.22), h: size * 1.5 * (1 - i * 0.22), grow: 0.7, rot: rot + 1.57 - i * 0.12, spin: 2.2, life, delay: i * 0.05, fade: 'pop', a: 1 - i * 0.35 }); },
    // 光柱：一道往上衝的光
    pillar(x, z, col, w = 1.6, h = 6, life = 1, a = 0.7) { add({ kind: C.comet, col, p: new T.Vector3(x, h * 0.46, z), w: h, h: w, grow: 0.8, rot: Math.PI / 2, life, fade: 'bit', a }); },
    // 速度線＋腳下揚塵（衝刺用，取代舊的白色細棍）
    dash(x, dir, col = 0xbfd8ff) { for (let i = 0; i < 2; i++) add({ kind: C.comet, col, p: new T.Vector3(x - dir * rnd(1, 2.2), rnd(0.4, 2.3), rnd(-0.6, 0.6)), w: rnd(1.8, 3), h: rnd(0.16, 0.3), grow: 0.9, rot: dir > 0 ? 0 : Math.PI, v: new T.Vector3(-dir * 7, 0, 0), life: 0.24, fade: 'pop', a: 0.75 });
      add({ kind: C.smoke, col: 0xb8a77e, p: new T.Vector3(x - dir * 0.3, 0.3, 0.2), w: 1, h: 0.8, grow: 0.5, rot: rnd(0, 6), v: new T.Vector3(-dir * rnd(1, 3), rnd(0.6, 1.2), 0), life: 0.45, fade: 'pop', a: 0.4 }); },
    // 一把碎片飛散（落葉、羽毛、星石）：併在同一個批次，60 片也不多花繪製次數
    burst(pos, cols, m = 20, sp = 6, kind = 'feather') { m = Math.round(m * (lite ? 0.35 : 0.6)); for (let i = 0; i < m; i++) { const a = rnd(0, 6.28), v = rnd(0.3, 1) * sp, w = rnd(0.4, 0.8); add({ kind: C[kind], col: cols[i % cols.length], p: pos.clone(), v: new T.Vector3(Math.cos(a) * v * 0.7, Math.sin(a) * v * 0.6 + 1, 0), drag: 1.6, w, h: w, grow: 0.6, rot: a, spin: rnd(-5, 5), life: rnd(0.8, 1.25), fade: 'bit', a: 0.95 }); } },
    flare(pos, col, s = 1.6, life = 0.24) { add({ kind: C.star, col, p: pos.clone(), w: s, h: s, grow: 0.3, rot: rnd(0, 1), spin: 2, life, fade: 'pop', a: 1 }); },
    // ── 飛出去的東西 ──：回傳可以當成模型用的物件（有 position／scale／material.opacity），畫面由批次畫：旋轉的核心、外焰、往後拖的尾巴
    ball(col, s = 1.2) { const o = new T.Object3D(); o.scale.setScalar(s); o.material = { opacity: 1, color: new T.Color(col), rotation: 0, dispose() {} }; o.userData.trail = col; o.userData.fx = { type: 'ball', el: ctx?.el || elOf(col), seed: Math.random(), age: 0, last: null, a: 0 }; P.push(o); return o; },
    moon(col, r = 1.6) { const g = new T.Group(), o = new T.Object3D(); o.material = { opacity: 1, color: new T.Color(col), rotation: 0, dispose() {} }; o.userData.fx = { type: 'moon', r, el: ctx?.el || elOf(col), seed: Math.random(), age: 0, last: null }; g.add(o); g.userData.trail = col; P.push(o); return g; },
    blade(col) { const g = new T.Group(), o = new T.Object3D(); o.material = { opacity: 1, color: new T.Color(col), rotation: 0, dispose() {} }; o.userData.fx = { type: 'blade', seed: Math.random(), age: 0, last: null, a: 0 }; g.add(o); g.userData.trail = col; P.push(o); return g; },
    // 一圈會跑的能量環（音波、預告圈、怒吼）：外半徑 r，位置／縮放／透明度照一般模型用；平放（rotation.x＝-90 度）就貼地
    hoop(col, r = 1, k = 0.42) { const o = new T.Object3D(); o.material = { opacity: 1, color: new T.Color(col), rotation: 0, dispose() {} }; o.geometry = { dispose() {} }; o.userData.fx = { type: 'hoop', r, k, el: ctx?.el || elOf(col), seed: Math.random(), age: 0, last: null }; P.push(o); return o; },
    // 讓任何飛行物（特效圖、3D 道具）後面拖一條光軌
    follow(o, col, w = 0.55) { if (!o.userData?.fx && !o.children?.some?.(c => c.userData.fx)) F.push({ o, c: new T.Color(tint(col, ctx?.col)), w, last: null, age: 0, seed: Math.random() }); },
    reset(isDay = false) { day = isDay ? 1 : 0; L = []; P = []; F = []; ctx = null; mesh.visible = false; },
    get count() { return { n, waves: L.filter(o => o.wave).length, list: L.length, fly: P.length }; },
    tick(dt, camera) { cam = camera; t += dt; U.t.value = t; n = 0;
      const live = []; for (const o of L) { o.t += dt; if (o.t >= o.life) continue; live.push(o); if (o.t < 0) continue; const k = o.t / o.life;
        if (o.v) { const d = o.drag ? Math.exp(-o.drag * o.t) : 1; o.p.addScaledVector(o.v, dt * d); }
        if (o.obj) { if (!o.obj.parent) { o.t = o.life; continue; } o.p.copy(o.obj.position).add(o.off); if (o.flat) o.p.y = 0.09; }
        let s = o.inward ? 1.05 - 0.85 * k * k : o.grow != null ? o.grow + (1 - o.grow) * out(k) : 1; if (o.pulse) s *= 1 + 0.07 * Math.sin(t * 17 + o.seed * 9); let rot = o.rot + (o.spin || 0) * k * (o.life > 0.8 ? o.life : 1);
        if (o.orbit) { const O = o.orbit, a = O.a + k * 3.2, r = O.r * (1 - k * k); o.p.set(O.c.x + Math.cos(a) * r, O.c.y + Math.sin(a) * r, O.c.z + 0.2); rot = a; }
        if (o.foot) { v1.copy(o.p); v1.y = o.h * s * 0.46; put(o.kind, v1, o.w * (0.6 + 0.4 * s), o.h * s, rot, false, o.c, FADE[o.fade](k) * o.a, 0, o.seed); continue; }
        put(o.kind, o.p, o.w * s, o.h * s, rot, o.flat, o.c, FADE[o.fade](k) * o.a, o.hold ?? (o.inward ? 0.3 : o.kind < 8 ? k : o.fade === 'pop' ? k * 0.8 : 0), o.seed, o.back, o.el2); }
      L = live;
      const many = P.length > (lite ? 7 : 12); P = P.filter(o => { const u = o.userData.fx; u.age += dt; let r = o; while (r.parent) r = r.parent; if (r !== scene) return u.seen ? false : u.age < 8; u.seen = 1; o.updateWorldMatrix(true, false); const M = o.matrixWorld; v1.setFromMatrixPosition(M); const s = v2.setFromMatrixColumn(M, 0).length(), al = o.material.opacity, c = o.material.color;
        if (u.last && dt > 0) { v2.copy(v1).sub(u.last); const d = v2.length(); if (d > 0.004) { v2.transformDirection(cam.matrixWorldInverse); u.a = Math.atan2(v2.y, v2.x); u.sp = Math.min(1, d / dt / 9); } else u.sp = 0; } u.last = (u.last || new T.Vector3()).copy(v1); const sp = u.sp || 0;
        if (u.type === 'hoop') { put(ix(u.el), v1, s * u.r * 2.3, s * u.r * 2.3, 0, Math.abs(o.rotation.x + Math.PI / 2) < 0.01, c, al, u.k, u.seed + t * 0.12, false, ix(u.el)); return true; }
        if (u.type === 'moon') { const e = v2.setFromMatrixColumn(M, 1).transformDirection(cam.matrixWorldInverse), a = Math.atan2(e.y, e.x), R = u.r * v2.setFromMatrixColumn(M, 1).length() || u.r; put(C.moon, v1, R * 2.9, R * 1.7, a, false, c, al, 0, u.seed); put(C.moon, v2.set(v1.x - 0.25 * R, v1.y, v1.z), R * 2.2, R * 1.5, a, false, c, al * 0.6, 0, u.seed + 0.3); put(C.star, v1, R * 1.1, R * 1.1, t * 2, false, c, al * 0.8, 0, 0); return true; }
        if (u.type === 'blade' && !sp) { v2.setFromMatrixColumn(M, 0).transformDirection(cam.matrixWorldInverse); u.a = Math.atan2(v2.y, v2.x); }
        const back = w => { v2.set(-Math.cos(u.a) * w, -Math.sin(u.a) * w, 0).applyQuaternion(cam.quaternion).add(v1); return v2; };
        if (u.type === 'blade') { put(C.comet, back(0.5), 3 * s, 0.75 * s, u.a, false, c, al, 0, u.seed); put(C.shard, v1, 0.42 * s, 1.5 * s, u.a - Math.PI / 2, false, c, al, 0, 0); return true; }
        if (s < 0.75) { if (sp > 0.05) put(C.comet, back(s * 0.8), s * (1.2 + 1.8 * sp), s * 0.75, u.a, false, c, al, 0, u.seed); put(C.star, v1, s * 1.5, s * 1.5, t * 4 + u.seed * 6, false, c, al, 0, 0); return true; }   // 小光點
        if (sp > 0.05) put(C.comet, back(s * (0.55 + 0.5 * sp)), s * (1.4 + 2 * sp), s * 1.25, u.a, false, c, al, 0, u.seed);   // 外焰拖尾
        put(C.swirl, v1, s * 1.15, s * 1.15, -t * 11 - u.seed * 6, false, c, al, 0, 0);   // 旋轉的核心
        if (!many) put(C.star, v1, s * 1.7, s * 1.7, t * 5 + u.seed * 6, false, c, al * 0.8, 0, 0); return true; });
      F = F.filter(f => { f.age += dt; if (!f.o.parent) return !f.seen && f.age < 1; f.seen = 1; v1.copy(f.o.position); if (!f.last) { f.last = v1.clone(); return true; } v2.copy(v1).sub(f.last); const d = v2.length(); if (dt > 0) f.last.copy(v1); if (d < 0.004) return true; v2.transformDirection(cam.matrixWorldInverse); const a = Math.atan2(v2.y, v2.x), len = Math.min(3.6, 1 + d / Math.max(dt, 0.008) * 0.1);
        v2.set(-Math.cos(a) * len * 0.42, -Math.sin(a) * len * 0.42, -0.1).applyQuaternion(cam.quaternion).add(v1); put(C.comet, v2, len, f.w, a, false, f.c, 0.6, 0, f.seed); return true; });
      mesh.visible = n > 0; geo.instanceCount = n; if (n) for (const a of [X0, X1, X2, AC, AP, AR]) { a.clearUpdateRanges(); a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true; } },
  };
  return api;
}

// 武器拖尾：抓勇者手骨的位置，揮得夠快才畫一條有紋理的光帶（1 次繪製，沒揮就不畫）
export function weaponTrail({ THREE: T, scene, lite }) {
  const M = lite ? 12 : 18, pos = new Float32Array(M * 6), uv = new Float32Array(M * 4), idx = []; for (let i = 0; i < M - 1; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setIndex(idx);
  const map = new T.TextureLoader().load(new URL('../模型/魔物技能/華麗特效圖.webp', import.meta.url).href); map.flipY = false; map.generateMipmaps = false; map.minFilter = T.LinearFilter;
  const U = { map: { value: map }, c: { value: new T.Color() }, a: { value: 0 }, row: { value: 0 }, t: { value: 0 } };
  const m = new T.Mesh(g, new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, side: T.DoubleSide, forceSinglePass: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor,
    vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform sampler2D map; uniform vec3 c; uniform float a,row,t; varying vec2 vU; void main(){ float s=texture2D(map,vec2(fract(vU.x*.22+t*.35),(row*96.+4.+(1.-vU.y)*80.)/1024.)).r, e=smoothstep(0.,.25,vU.y)*smoothstep(1.,.8,vU.y); float f=vU.x*vU.x, v=clamp((s*.8+exp(-abs(vU.y-.84)*16.)*.8)*f*e*1.3,0.,1.);
      v=pow(v,1.4); gl_FragColor=vec4((c*v*1.05+vec3(1.)*smoothstep(.8,1.,v)*.35)*a,v*a*.7);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` })); m.name = '光影'; m.frustumCulled = false; m.renderOrder = 7; m.visible = false; scene.add(m);
  const GH = ghost(T, scene);   // 鏡之倒影（鏡之湖獎勵）
  let H = null, S = [], on = 0, hero = null; const h = new T.Vector3(), e = new T.Vector3(), d = new T.Vector3(), last = new T.Vector3();
  return {
    bind(o) { GH.bind(o); hero = o; H = null; S = []; const L = []; o?.traverse(b => { if (b.isBone && /hand/i.test(b.name) && !/thumb|index|middle|ring|pinky|finger/i.test(b.name)) L.push(b); }); const R = L.filter(b => /^r[_.]|right|_r\b|\.r\b/i.test(b.name)); H = R[0] || L[0] || null; return H?.name; },
    start(col, el, len = 1.5) { U.c.value.set(col); U.row.value = ix(el); on = len; },
    stop() { on = 0; }, reset() { S = []; on = 0; m.visible = false; GH.reset(); },
    tick(dt) { if (dt <= 0) return; GH.tick(dt); U.t.value += dt; if (on && H && hero?.parent) { H.getWorldPosition(h); H.parent.getWorldPosition(e); d.copy(h).sub(e).normalize(); const v = h.distanceTo(last) / dt; if (h.distanceTo(last) > 0.9) S.length = 0; last.copy(h); S.unshift({ a: h.clone().addScaledVector(d, 0.15), b: h.clone().addScaledVector(d, on), v }); if (S.length > M) S.length = M; } else if (S.length) S.pop();
      const n = S.length; let sp = 0; for (const s of S) sp = Math.max(sp, s.v); const vis = n > 2 && sp > 5; if (!vis) { m.visible = false; return; } m.visible = true; U.a.value = Math.min(1, (sp - 5) / 7);
      for (let i = 0; i < M; i++) { const s = S[Math.min(i, n - 1)], u = 1 - Math.min(i, n - 1) / (n - 1); pos.set([s.a.x, s.a.y, s.a.z, s.b.x, s.b.y, s.b.z], i * 6); uv.set([u, 0, u, 1], i * 4); } g.attributes.position.needsUpdate = g.attributes.uv.needsUpdate = true; },
  };
}
