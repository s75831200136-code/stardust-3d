// ════════ 🪞 鏡之湖：和自己對決＋錯題複習（2026-12-25，設計見 遊戲機制.md 第 10 節）════════
// 一般進鎮：勇者之泉邊多一位小朋友和「看看水面」；加 ?mirror 進來：整座小鎮是左右翻面的倒影（畫面怎麼翻寫在 星落鎮格局/index.html 的 MIR）
// 存檔 stardust3d-mirror-v1：{ found, cur:{ wk, list:[題目＋w＝真的錯過], done:[id] , boss }, hist:[每週紀錄], ... }，不動其他進度
import * as THREE from 'three';
import QE from './出題引擎.js'; import { bankTry } from './缺題提示.js';
import { picHTML, picWait, picOK } from './題圖.js';
import { workOut, WS_CSS } from './直式步驟.js'; import { expHTML } from './英文小祕訣.js';
import { open, shut, ask, isOpen, good, oops, pip, tone, mix, later } from './任務面板.js';
import { cloneBody, silverMat } from './鏡之獎勵.js';

const G = window.__G, MIR = window.__MIR, { P, ACTS, TICKS, MINIS, scene, camera, renderer, toast, ground, NPCS } = G;
export const KEY = 'stardust3d-mirror-v1', FOUNT = { x: 1.9, z: 7.9 };
export const load = () => { try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.v === 1) return o; } catch { /* 壞掉就重來 */ } return { v: 1, found: 0, cur: null, hist: [], win: 0 }; };
const S = load(), save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* 存不了也能玩 */ } };
const pause = v => { if (v) { window.__MIRP = 1; } else window.__MIRP = 0; };
const el = (tag, css, html = '') => { const e = document.createElement(tag); e.style.cssText = css; e.innerHTML = html; document.body.appendChild(e); return e; };
const lite = /[?&]lite/.test(location.search) ? 'lite&' : '';
const goMirror = () => (window.__GO || (u => { location.href = u; }))(`./?${lite}mirror&from=mirror`, 'mirror');
const goTown = () => (window.__GO || (u => { location.href = u; }))(`./?${lite}from=mirror`, 'town');
// 這一週的星期一（本地時間）：每週一換一批碎片
export const week = (d = new Date()) => { const x = new Date(d); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return x.toLocaleDateString('sv'); };

if (!MIR) town(); else mirror();

// ════════ 星落鎮這一側：線索＋入口 ════════
function town() {
  // 沒發現過：水面上有一顆會眨的星光
  let sp = null;
  if (!S.found) { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.translate(32, 32); g.fillStyle = '#e8fbff'; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 6 : 30; g.lineTo(Math.sin(a) * r, Math.cos(a) * r); } g.fill();
    sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sp.position.set(1.6, 1.75, 5.4); scene.add(sp);
    TICKS.push(t => { if (!sp) return; const k = Math.max(0, Math.sin(t * 2.4)) ** 3; sp.scale.setScalar(0.3 + k * 1.1); sp.material.opacity = 0.35 + k * 0.65; }); }
  ACTS.push({ x: FOUNT.x, z: FOUNT.z, r: 2.3, get btn() { return S.found ? '🪞 進入鏡之湖' : '💧 看看水面'; }, act: () => S.found ? askGo() : (window.__NIGHT?.target || 0) > 0.5 ? toast('🌙 天黑了，水面黑黑的，看不清楚。去星眠旅店睡一覺再來吧！') : discover() });
  const askGo = () => ask('🪞 鏡之湖', '要走進水裡的倒影嗎？<br><span style="font-size:19px;color:#cfe9ff">那裡有錯題變成的鏡子碎片，等你把它們變回星光。</span>', [['走進去', goMirror], ['先不要', null]], pause);
  // 第一次：水裡的自己慢半拍，還會眨眼睛
  function discover() {
    const pic = snap(), b = open('💧 勇者之泉', { pause, leave: '離開' });
    b.innerHTML = `<style>.mrW{position:relative;width:min(340px,46vh);aspect-ratio:1;margin:6px auto;border-radius:50%;overflow:hidden;background:#0b2a4a;box-shadow:0 0 40px #7ce8ff66,inset 0 0 40px #0b2a4a}.mrW canvas{width:100%;height:100%;display:block;transform:scale(-1.08,1.08);animation:mrB 3.2s ease-in-out infinite}.mrW.blue canvas{filter:saturate(.35) hue-rotate(20deg) brightness(1.1)}
      .mrW i{position:absolute;left:50%;top:50%;width:30%;aspect-ratio:1;border:2px solid #dffaffaa;border-radius:50%;transform:translate(-50%,-50%) scale(.3);opacity:0;animation:mrR 3.6s linear infinite}.mrW i+i{animation-delay:1.8s}.mrW em{position:absolute;left:44%;top:30%;font-size:44px;font-style:normal;opacity:0}.mrW em.on{animation:mrS 1.1s ease-out}
      @keyframes mrB{50%{transform:scale(-1.12,1.05) translateY(1.5%)}}@keyframes mrR{10%{opacity:.8}100%{transform:translate(-50%,-50%) scale(3.4);opacity:0}}@keyframes mrS{25%{opacity:1;transform:scale(1.3)}100%{opacity:0;transform:scale(.6) rotate(40deg)}}</style>
      <div class="mrW"><i></i><i></i><em>✨</em></div><div class="q"></div><div class="ft"><button class="go">繼續</button></div>`;
    b.querySelector('.mrW').prepend(pic); const W = b.querySelector('.mrW'), q = b.querySelector('.q'), bt = b.querySelector('.go');
    const L = [['黃昏的水面，像一面亮亮的鏡子。<br>你看見了自己。', () => {}], ['你揮揮手，水裡的你也揮揮手……<br>咦？他<b>慢了半拍</b>。', () => tone(520, 480, 0.5, 'sine', 0.04)],
      ['水裡的你，對你<b>眨了一下眼睛</b>！', () => { W.classList.add('blue'); W.querySelector('em').classList.add('on'); tone(1200, 1900, 0.4, 'sine', 0.05); }]]; let i = -1;
    const next = () => { if (++i < L.length) { q.innerHTML = L[i][0]; L[i][1](); return; } S.found = 1; save(); if (sp) { scene.remove(sp); sp = null; } good();
      q.innerHTML = '水面晃開了，裡面有<b>另一座星落鎮</b>！<br>要伸手碰碰看嗎？'; b.querySelector('.ft').innerHTML = '<button class="go">碰碰水面</button><button class="go b">等一下再來</button>'; const [a, c] = b.querySelectorAll('.go'); a.onclick = () => { shut(); goMirror(); }; c.onclick = shut; };
    bt.onclick = next; next();
  }
  // 從勇者正前方拍一張臉（借主畫面畫一格，再抄到小畫布）
  function snap() {
    const c = document.createElement('canvas'); c.width = c.height = 420; const cam = new THREE.PerspectiveCamera(34, innerWidth / innerHeight, 0.1, 300), h = G.hero, v = h.position, a = h.rotation.y;
    cam.position.set(v.x + Math.sin(a) * 4.4, v.y + 2.1, v.z + Math.cos(a) * 4.4); cam.lookAt(v.x, v.y + 1.75, v.z); cam.updateMatrixWorld();
    try { renderer.render(scene, cam); const w = renderer.domElement.width, H = renderer.domElement.height, s = Math.min(w, H); c.getContext('2d').drawImage(renderer.domElement, (w - s) / 2, (H - s) / 2, s, s, 0, 0, 420, 420); } catch { /* 拍不到就只有水面 */ } return c;
  }
}

// ════════ 倒影那一側 ════════
async function mirror() {
  if (!S.found) { S.found = 1; save(); }
  document.body.classList.add('mir'); document.querySelector('#title b').textContent = '鏡之湖'; if (window.__NIGHT) window.__NIGHT.target = window.__NIGHT.v = 0;
  el('style', '', `${WS_CSS}
    body.mir #sgBtn,body.mir #talkBtn,body.mir #outfit,body.mir #gold,body.mir #slash,body.mir #heroChip,body.mir #armorChip,body.mir #shardHud,body.mir #gearBtn,body.mir #qTrack{display:none!important}
    #mrHud{position:fixed;right:12px;top:190px;z-index:6;width:170px;box-sizing:border-box;padding:8px 10px;border-radius:12px;border:2px solid #9ad8ffaa;background:#0d2348d9;color:#e6f6ff;font:bold 15px "Microsoft JhengHei",sans-serif;text-align:center;pointer-events:none}
    #mrHud .b{height:10px;border-radius:5px;background:#ffffff26;overflow:hidden;margin-top:6px}#mrHud .b i{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,#8fd8ff,#ffe27a);transition:width .8s}
    #mrOut{position:fixed;right:12px;top:254px;z-index:60;width:170px;min-height:44px;border-radius:12px;border:2px solid #c9a227;background:#16204aE6;color:#ffe27a;font:bold 16px "Microsoft JhengHei",sans-serif;cursor:pointer;touch-action:manipulation}
    @media (max-width:600px),(max-height:520px){#mrHud{top:132px;width:118px;font-size:12px;right:8px}#mrOut{top:182px;width:118px;font-size:13px;right:8px}}
    #qPan .mrT{display:inline-block;margin:0 6px 8px;padding:3px 12px;border-radius:12px;background:#ffffff1f;font-size:16px;color:#cfe9ff}#qPan .mrT.w{background:#ffd84a33;color:#ffe27a}
    #qPan .ops.mr button{font-size:21px;padding:8px 10px;line-height:1.35}#qPan .mrP{max-height:30vh;overflow:auto;text-align:left;background:#0003;border-radius:12px;padding:8px 14px;margin-bottom:8px;font-size:18px;line-height:1.6;white-space:pre-wrap}#qPan .mrW2{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}#qPan .mrW2 button{min-height:52px;padding:6px 16px;border:2px solid #ffffff55;border-radius:12px;background:#ffffff1c;color:#fff;font-size:21px}#qPan .mrW2 button:disabled{opacity:.25}#qPan .mrA{min-height:44px;border-bottom:2px dashed #9ad8ff88;font-size:22px;text-align:center;padding:4px}
    #qPan .mrE{background:#0004;border-radius:12px;padding:10px 16px;margin-top:10px;font-size:20px;line-height:1.55}
    @media (max-width:600px),(max-height:520px){#qPan .ops.mr button{font-size:16px}#qPan .mrE{font-size:16px}}`);
  const hud = el('div', '', ''); hud.id = 'mrHud'; const out = el('button', '', '🌀 回到星落鎮'); out.id = 'mrOut'; out.onclick = goTown;
  let gateCd = 0; window.__MIRGATE = () => { if (isOpen() || performance.now() < gateCd) return; gateCd = performance.now() + 4000; ask('🌀 倒影的邊邊', '城門外面只有亮亮的水光。<br>要回到真正的星落鎮嗎？', [['回星落鎮', goTown], ['繼續逛', null]], pause); };

  // ── 地上的星星倒影＋腳邊的漣漪（各 1 次繪製，跟著勇者走）──
  const uT = { value: 0 }, uP = { value: new THREE.Vector3() }, uM = { value: 0 }, uK = { value: 0 };
  { const n = 170, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = Math.random() * 56; pos[i * 3 + 1] = Math.random(); pos[i * 3 + 2] = Math.random() * 56; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT, uP, uK, uS: { value: renderer.getPixelRatio() } },
      vertexShader: 'uniform float uT,uS;uniform vec3 uP;varying float vA;void main(){vec3 p=position;p.xz=mod(p.xz-uP.xz,56.)-28.+uP.xz;p.y=uP.y+.09;vA=(.25+.75*pow(max(0.,sin(uT*1.6+position.y*40.)),3.))*smoothstep(28.,16.,distance(p.xz,uP.xz));vec4 v=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(150.+position.y*130.)/-v.z;gl_Position=projectionMatrix*v;}',
      fragmentShader: 'uniform float uK;varying float vA;void main(){vec2 c=abs(gl_PointCoord-.5)*2.;float s=max(0.,1.-c.x*8.*(c.y+.12))*(1.-c.y)+max(0.,1.-c.y*8.*(c.x+.12))*(1.-c.x);gl_FragColor=vec4(vec3(.75,.9,1.)*s*vA*(1.-uK*.45),1.);}' }));
    m.frustumCulled = false; scene.add(m);
    const rp = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.4).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT, uM },
      vertexShader: 'varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'uniform float uT,uM;varying vec2 vU;void main(){float d=length(vU),a=0.;for(int i=0;i<2;i++){float k=fract(uT*.7+float(i)*.5);a+=smoothstep(.07,0.,abs(d-k))*(1.-k);}gl_FragColor=vec4(vec3(.6,.88,1.)*a*uM,1.);}' }));
    rp.renderOrder = 2; scene.add(rp); let lx = P.x, lz = P.z;
    TICKS.push((t, dt) => { uT.value = t; uP.value.set(P.x, P.y, P.z); rp.position.set(P.x, P.y + 0.08, P.z); const mv = Math.hypot(P.x - lx, P.z - lz) > 0.01 ? 0.75 : 0.22; uM.value += (mv - uM.value) * Math.min(1, dt * 4); lx = P.x; lz = P.z; }); }

  // ── 倒影裡的鎮民：說話倒過來（再按一次會告訴你原來的話）──
  const REV = s => [...s].reverse().join(''), LINES = {
    '武器商・鐵叔': ['歡迎光臨', '好劍配好勇者'], '鍛造師傅・岩爺': ['慢慢來，不要急'], '市集・小麥': ['餅乾剛出爐'], '藥水店・薄荷': ['記得多喝水'], '稀有商人・夜鴉': ['上海自來水來自海上'],
    '旅店老闆・星眠': ['晚安，做個好夢'], '秘笈書庫・墨老': ['答錯不可怕，再想一次就好'], '鎮長・星語婆婆': ['你比昨天更厲害了'], '守衛隊長・葛隆': ['加油，小勇者'], '西門衛兵・阿松': ['小心走，別迷路'], '小朋友・小星': ['我是水裡的小星，你好'] };
  for (const n of NPCS) { const L = LINES[n.name]; if (!L) continue; let k = 0;
    ACTS.push({ mir: 1, x: n.x, z: n.z, r: 3, btn: '💬 對話', act: () => { const d = document.getElementById('dlg'), s = L[(k >> 1) % L.length], r = REV(s), pal = s === r;
      d.innerHTML = `<span class="x">（再按一次關閉）</span><b>${REV(n.name)}</b><br>${k % 2 ? (pal ? `「${s}」<br>咦？倒過來念還是一樣！這種句子叫做<b style="font-size:inherit">回文</b>。` : `原來是在說：「${s}」！`) : `「${r}」<br><small style="color:#9ae8ff">倒過來念念看，猜猜他在說什麼？（再跟他說一次話看答案）</small>`}`; d.style.display = 'block'; k++; } }); }

  // ── 這一週的碎片 ──
  if (!await bankTry(async () => { await ready(); return true; }, { leave: '回星落鎮' })) return goTown();
  const C = S.cur, N = C.list.length, need = Math.ceil(N * 0.7), left = () => C.list.filter(q => !C.done.includes(q.id)).length;
  // 碎片位置：都在走得到的路邊（用 __blk 檢查過）；每週換起點，不會每次都在同一個地方
  const SPOT = [[7, 17], [-12, 3], [0, 26], [16, 2], [-4, -15], [-26, -2], [2, 44], [27, 1], [-20, 27], [10, -26], [-34, 8], [-12, 52]], off = [...C.wk].reduce((a, c) => a + c.charCodeAt(0), 0) % 4;
  const SH = C.list.map((q, i) => { const [x, z] = SPOT[(i + off) % SPOT.length]; return { q, x, z, y: ground(x, z) + 1.35, ph: i * 1.7, on: !C.done.includes(q.id) }; });
  const IM = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.42).scale(0.8, 1.35, 0.5), new THREE.MeshStandardMaterial({ color: 0xbfe6ff, emissive: 0x4aa8ff, emissiveIntensity: 0.7, metalness: 0.4, roughness: 0.15, toneMapped: false }), N); IM.frustumCulled = false; scene.add(IM);
  const glow = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(200,240,255,.95)'); r.addColorStop(0.3, 'rgba(120,200,255,.45)'); r.addColorStop(1, 'rgba(90,160,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const GP = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)), new THREE.PointsMaterial({ map: glow, size: 3.4, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); GP.frustumCulled = false; scene.add(GP);
  // 淨化時：一把星光往上飛
  const BN = 40, bu = { t: 9 }, BP = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(BN * 3), 3)), new THREE.PointsMaterial({ map: glow, color: 0xffe9a0, size: 0.8, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); BP.frustumCulled = false; BP.visible = false; scene.add(BP);
  const M4 = new THREE.Matrix4(), QT = new THREE.Quaternion(), EU = new THREE.Euler(), V1 = new THREE.Vector3(), V2 = new THREE.Vector3(); let tone0 = 1 - left() / N, toneV = tone0;
  const setTone = k => { renderer.toneMappingExposure = k; if (window.__skyK) window.__skyK.value = k; uK.value = k; };
  const FOG = scene.fog.color.clone(), FOG0 = new THREE.Color(0.2, 0.32, 0.56); setTone(tone0); let qmT = 0;
  TICKS.push((t, dt) => {
    const a = GP.geometry.attributes.position;
    SH.forEach((s, i) => { const y = s.on ? s.y + Math.sin(t * 1.6 + s.ph) * 0.18 : -99; EU.set(0, t * 1.1 + s.ph, 0); M4.compose(V1.set(s.x, y, s.z), QT.setFromEuler(EU), V2.setScalar(s.on ? 1 : 0.001)); IM.setMatrixAt(i, M4); a.setXYZ(i, s.x, y, s.z); }); IM.instanceMatrix.needsUpdate = a.needsUpdate = true;
    scene.fog.color.copy(FOG0).lerp(FOG, toneV);   // 每幀設：日夜（碎片.js）也會改霧的顏色
    if ((qmT -= dt) < 0) { qmT = 1; for (const n of NPCS) if (n.__qm) n.__qm.visible = false; }   // 倒影裡不顯示小鎮任務的驚嘆號
    if (Math.abs(toneV - tone0) > 0.002) { toneV += (tone0 - toneV) * Math.min(1, dt * 1.6); setTone(toneV); }
    if (bu.t < 1.8) { bu.t += dt; const p = BP.geometry.attributes.position; for (let i = 0; i < BN; i++) { const an = i * 2.4, r = (0.3 + (i % 7) * 0.22) * Math.min(1, bu.t * 2); p.setXYZ(i, bu.x + Math.sin(an + bu.t * 2) * r, bu.y + bu.t * (1.4 + (i % 5) * 0.7), bu.z + Math.cos(an + bu.t * 2) * r); } p.needsUpdate = true; BP.material.opacity = Math.max(0, 1 - bu.t / 1.8); BP.visible = bu.t < 1.8; } });
  const hudUp = () => { const d = N - left(); hud.innerHTML = `🪞 鏡面淨化 ${d}/${N}<div class="b"><i style="width:${d / N * 100}%"></i></div>`; };
  hudUp(); MINIS.push((g, T) => { for (const s of SH) if (s.on) { g.save(); g.translate(T(s.x), T(s.z)); g.rotate(Math.PI / 4); g.fillStyle = '#bff0ff'; g.strokeStyle = '#1a4a8a'; g.lineWidth = 1.5; g.fillRect(-4, -4, 8, 8); g.strokeRect(-4, -4, 8, 8); g.restore(); } });
  SH.forEach(s => ACTS.push({ mir: 1, x: s.x, z: s.z, r: 2.8, get off() { return !s.on; }, btn: '🔮 碰碰鏡子碎片', act: () => shard(s) }));

  // ── 一片碎片＝一題 ──
  const SUBJ = { chinese: '國語', math: '數學', english: '英文', poetry: '古詩' }, saw = {};   // saw：這次進來已經看過答案的題
  const rec = (q, ok, ms, p) => { if (saw[q.id]) return QE.detail(q, ok, ms, '鏡之湖', p, ++saw[q.id]); const { w, ...qq } = q; if (!ok) saw[q.id] = 1; QE.record(qq, ok, ms, '鏡之湖', p); };   // 只記第一次作答：看過答案再答對，不算會了
  async function shard(s) {
    const q = s.q, b = open('🔮 鏡子碎片', { pause, page: SUBJ[q.subj] || '', leave: '離開' }), esc = x => String(x).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
    if (!await picWait(q)) { b.innerHTML = '<div class="q">🖼 這一題的圖片還沒下載好。<br>先去淨化別的碎片，等一下再回來！</div>'; return; }   // v470：缺圖不記對錯
    let pass = ''; if (q.passage) try { pass = (await QE.passages())[q.passage] || ''; } catch { /* 沒文章照樣出題 */ }
    const draw = () => { const t0 = performance.now();
      b.innerHTML = `<div style="text-align:center"><span class="mrT ${q.w ? 'w' : ''}">${q.w ? '⭐ 以前答錯過，現在再挑戰一次' : '🌟 加強練習'}</span></div>${pass ? `<div class="mrP">${esc(pass)}</div>` : ''}<div class="q">${esc(q.q)}${picHTML(q)}</div><div class="in"></div>`; const I = b.querySelector('.in');
      const end = (ok, p) => { rec(q, ok, performance.now() - t0, p); if (ok) return clear(); oops();
        I.insertAdjacentHTML('beforeend', `<div class="mrE">沒關係，看看怎麼想：<br><b style="color:#ffe27a">正確答案：${esc(q.answer)}</b><br>${expHTML(q, p)}${workOut(q.q)}</div><div class="ft"><button class="go">我懂了，再試一次</button></div>`); const g = I.querySelector('.go'); g.onclick = draw; g.scrollIntoView({ block: 'nearest' }); };
      if (q.words) { const pk = []; const dr = () => { I.innerHTML = `<div class="mrA">${pk.map(i => esc(q.words[i])).join(' ') || '　'}</div><div class="mrW2">${q.words.map((w, i) => `<button data-i="${i}" ${pk.includes(i) ? 'disabled' : ''}>${esc(w)}</button>`).join('')}</div><div class="ft"><button class="go" ${pk.length === q.words.length ? '' : 'disabled'}>確定</button><button class="go b">重排</button></div>`;
          I.querySelectorAll('[data-i]').forEach(e => e.onclick = () => { pip(); pk.push(+e.dataset.i); dr(); }); const [go, cl] = I.querySelectorAll('.go'); cl.onclick = () => { pk.length = 0; dr(); };
          go.onclick = () => { const f = x => String(x).replace(/\s+/g, ' ').trim(); I.querySelectorAll('button').forEach(e => { e.disabled = true; }); const w = f(pk.map(i => q.words[i]).join(' ')); end(w === f(q.answer), w); }; }; dr(); return; }
      const ops = mix(q.options); I.innerHTML = `<div class="ops mr">${ops.map((o, i) => `<button data-o="${i}">${esc(o)}</button>`).join('')}</div>`; const B = [...I.querySelectorAll('[data-o]')];
      B.forEach((e, i) => e.onclick = () => { B.forEach((x, j) => { x.disabled = true; if (ops[j] === q.answer) x.classList.add('ok'); else x.classList.add('no'); }); end(ops[i] === q.answer, ops[i]); }); };
    const clear = () => { good(); s.on = false; if (!C.done.includes(q.id)) C.done.push(q.id); log(); save(); hudUp(); tone0 = 1 - left() / N; const l = left(); changed();   /* v439：馬上算進度，答對後立刻按離開也不會漏 */
      later(() => { shut(); Object.assign(bu, { t: 0, x: s.x, y: s.y, z: s.z }); toast(l ? `✨ 鏡子碎片變回星光了！小鎮的顏色回來一點了（${N - l}/${N}）` : '🌈 全部淨化！倒影裡的小鎮，跟真的一樣漂亮！'); }, 900); };
    draw();
  }
  // 每週紀錄（家長頁「鏡之紀錄」用）
  function log() { let h = S.hist.find(x => x.wk === C.wk); if (!h) { h = { wk: C.wk }; S.hist.push(h); if (S.hist.length > 26) S.hist.shift(); } h.n = C.list.filter(q => q.w).length; h.total = N; h.done = C.done.length; h.subj = {}; C.list.forEach(q => { if (q.w) h.subj[q.subj] = (h.subj[q.subj] || 0) + 1; }); h.boss = C.boss | 0; }
  log(); save();
  const changed = () => window.dispatchEvent(new CustomEvent('mirror-change', { detail: { done: N - left(), need, all: !left() } }));
  if (!C.hi) { C.hi = 1; save(); setTimeout(() => ask('🪞 鏡之湖', `這裡是星落鎮的倒影，左右都相反，顏色也不見了。<br>找到 <b>${N}</b> 片鏡子碎片，答對題目，就能把顏色找回來！`, [['開始找', null]], pause), 1800); }
  const boss = await duel({ S, C, N, need, left, save, log, hudUp, hud }).catch(e => { console.warn('鏡像勇者', e); return null; });
  window.__MIRQ = { S, C, SH, N, need, left, hudUp, shard, setTone, goTown, changed, boss };
}

// ════════ 挑出這一週的題目：先放還沒學會的錯題，不夠 8 題再用最弱的單元補 ════════
async function ready() {
  const wk = week();
  if (S.cur?.wk === wk && S.cur.list?.length) {   // 家長這週中途改了比例：還沒淨化的碎片，把 0% 科目換掉（原題還在錯題名單裡）
    const C = S.cur, bad = C.list.map((q, i) => i).filter(i => !QE.askOK(C.list[i]) && !C.done.includes(C.list[i].id)); if (!bad.length) return;
    const ids = new Set(C.list.map(q => q.id)), L = (await QE.draw(bad.length * 4, { ok: q => q.words?.length || (Array.isArray(q.options) && new Set(q.options).size === 6 && q.options.includes(q.answer)) })).filter(q => !ids.has(q.id));
    for (const i of bad) { const q = L.shift(); if (!q) break; C.list[i] = { ...q, w: 0 }; } save(); return;
  }
  const bank = await QE.loadBank(), by = new Map(bank.map(q => [q.id, q])), D = QE.data(), rep = QE.report(), out = [], has = new Set();
  const fit = q => q && QE.askOK(q) && q.q && q.answer != null && (q.words?.length || (Array.isArray(q.options) && new Set(q.options).size === 6 && q.options.includes(q.answer))) && !(QE.weight(q) <= 0);
  const add = (q, w) => { if (out.length >= 12 || !fit(q) || has.has(q.id) || has.has(q.q)) return; has.add(q.id); has.add(q.q); const { challenge, retry, ...x } = q; out.push({ ...x, w }); };
  for (const e of [...QE.retryList()].reverse()) add(e.q, 1);                     // 剛答錯、還沒補回來的
  for (const e of rep.wrongBook.sort((a, b) => a.box - b.box || b.wrong - a.wrong)) add(by.get(e.id), 1);
  if (out.length < 8) { const T = out.length ? 8 : 10;
    for (const u of rep.units.filter(u => u.weak > 1).slice(0, 4)) for (const q of QE.pick(bank.filter(q => q.unit === u.unit && fit(q)), 2, { newMin: 0 })) if (out.length < T) add(q, 0);
    for (let i = 0; i < 4 && out.length < T; i++) for (const q of await QE.draw(12)) if (out.length < T) add(q, 0); }
  if (!out.length) throw QE.noBank();   // v431：一題都沒有就不存，不然會變成「全部淨化」
  S.cur = { wk, list: mix(out), done: [], boss: 0 }; save();
}

// ════════ 鏡像勇者：淨化七成後出現在噴泉前，跟著你的動作慢半拍；戰鬥在 鏡之湖/戰鬥.js ════════
const BX = 0, BZ = 15.5;
async function duel({ S, C, N, need, left, save, log, hudUp, hud }) {
  const g = new THREE.Group(), by = ground(BX, BZ); g.position.set(BX, by, BZ); g.visible = false; scene.add(g); let pairs = [], buf = [], tm = 0, on = false;
  // 複製小鎮裡的勇者（同一份幾何，多 1～3 次繪製），骨頭每幀抄勇者 0.35 秒前的姿勢
  function build() { while (g.children.length) g.remove(g.children[0]); const B = cloneBody(THREE, G.hero, m => silverMat(m)); pairs = B.pairs; buf = []; g.add(...B.g.children); }
  const ready = () => N - left() >= need;
  TICKS.push((t, dt) => { if (!on) return; if ((tm += dt) > 1 / 30) { tm = 0; const f = new Float32Array(pairs.length * 4); pairs.forEach(([o], i) => o.quaternion.toArray(f, i * 4)); buf.push(f); if (buf.length > 11) buf.shift(); const b = buf[0]; pairs.forEach(([, c], i) => c.quaternion.fromArray(b, i * 4)); }
    g.position.y = by + Math.sin(t * 1.5) * 0.06; const w = Math.atan2(P.x - BX, P.z - BZ), d = Math.atan2(Math.sin(w - g.rotation.y), Math.cos(w - g.rotation.y)); if (Math.hypot(P.x - BX, P.z - BZ) < 14) g.rotation.y += d * Math.min(1, dt * 3); });
  const show = first => { if (on || !ready()) return; let bone = 0; G.hero.traverse(o => { if (o.isBone) bone++; }); if (!bone) return void setTimeout(() => show(first), 700);   /* 勇者模型還沒載好 */ try { build(); } catch (e) { console.warn('倒影造型', e); } on = true; g.visible = true; g.scale.x = -1; if (first) { tone(700, 1400, 0.8, 'sine', 0.05); setTimeout(() => toast('🪞 噴泉前面出現了另一個你！去找他吧'), 2600); } };
  ACTS.push({ mir: 1, x: BX, z: BZ, r: 3.2, get off() { return !on; }, btn: '⚔️ 和自己對決', act: () => talk() }); MINIS.push((c, T) => { if (!on) return; c.fillStyle = '#ffe27a'; c.strokeStyle = '#1a2a6a'; c.lineWidth = 2; c.beginPath(); c.arc(T(BX), T(BZ), 6, 0, 7); c.fill(); c.stroke(); });
  addEventListener('mirror-change', e => { show(1); if (!e.detail.all || C.clr) return; C.clr = 1; S.clear = (S.clear | 0) + 1; save();   // 🏆 成就：錯題清零（一週一次）
    setTimeout(() => { if (!isOpen() && window.__MIRP !== 2) { good(); ask('🏆 錯題清零', `這個星期的鏡子碎片<b>全部變回星光</b>了！<br>你把 ${N} 個不會，變成了 ${N} 個會。${S.clear > 1 ? `<br><br>這是第 <b>${S.clear}</b> 次清零，太厲害了！` : ''}${C.boss ? '' : '<br><br>噴泉前面，水裡的你在等你喔。'}`, [['太棒了！', null]], pause); } }, 2600); }); show(0); if (N && !left() && !C.clr) { C.clr = 1; S.clear = (S.clear | 0) + 1; save(); }   // v439：以前漏記的補上
  const talk = () => ask('🪞 水裡的自己', C.boss ? '「又來找我啦？我今天也變強了喔！」' : '「你好，我就是你！你會的招式，我全部都會。<br>想不想看看，今天的你能不能<b>超越昨天的自己</b>？」', [['來吧！', fight], ['等一下', null]], pause);
  // ── 戰鬥畫面：第一次才載入 ──
  let loaded = null; const load = () => loaded ||= (async () => { const st = document.createElement('style'); st.textContent = `#battle{position:fixed;inset:0;z-index:70;display:none;flex-direction:column;background:#0a1438}#battle .stage{flex:1;display:flex;align-items:flex-end;justify-content:space-between;padding:0 6vw 4vh}#battle canvas{width:34vw;height:52vh}#battle .top{text-align:center;color:#fff;padding-top:4vh;text-shadow:0 2px 8px #000}#btitle{font-size:32px;font-weight:bold;letter-spacing:3px}#bfirst{font-size:19px;margin-top:6px;font-weight:bold;color:#cfe9ff}
      #battle .panel{background:#1a3a5cee;border-top:3px solid #c9a227;padding:18px;text-align:center;color:#dfe8ff}#battle button{font:bold 20px "Microsoft JhengHei",sans-serif;padding:14px 30px;margin:0 10px;border-radius:30px;border:none;cursor:pointer}body.mirB>.ui,body.mirB>#mrHud,body.mirB>#mrOut,body.mirB>#bgmBtn,body.mirB>#fsBtn,body.mirB>button:not(.bt-go){display:none!important}body.mirB .bt-pop,body.mirB .bt-move,body.mirB .bt-hurt,body.mirB .bt-say,body.mirB .bt-ko,body.mirB #bt-video,body.mirB #bt-result,body.mirB .bt-enc{z-index:80!important}`; document.head.appendChild(st);
    const b = document.createElement('div'); b.id = 'battle'; b.innerHTML = '<div class="top"><div id="btitle"></div><div id="bfirst"></div></div><div class="stage"><canvas id="bhero"></canvas><canvas id="bmon"></canvas></div><div class="panel"></div>'; document.body.appendChild(b);
    const H = window.__HEROSEL, id = H?.S?.cur || 'sword', L = H?.S?.lv?.[id] || { lv: 1, exp: 0 }; window.__HERO = { lv: L.lv, exp: L.exp, hp: null, gold: 0 }; await import('../鏡之湖/戰鬥.js'); })().catch(e => { loaded = null; throw e; });
  const au = {}; const mute = () => localStorage.getItem('starfall3d-muted') === '1', bgm = (k, f, v, loop) => { const a = au[k] ||= Object.assign(new Audio('../音樂/' + encodeURIComponent(f)), { loop, volume: v }); if (!mute()) { a.currentTime = 0; a.play().catch(() => {}); } };
  window.__MIRLIST = () => C.list.filter(picOK); window.__BGM_WIN = () => { au.f?.pause(); bgm('w', '戰鬥_勝利.mp3', 0.6, false); };
  async function fight() {
    window.__MIRP = 2; window.__BGM?.pause(); bgm('f', '戰鬥_Heavenly Strike.mp3', 0.45, true); let r = 'run'; const B = () => document.getElementById('battle');
    try { await load(); document.body.classList.add('mirB'); document.getElementById('btitle').textContent = '和自己對決！'; document.getElementById('bfirst').textContent = '你會的招式，他全部都會'; B().style.display = 'flex';
      do { r = await window.BATTLE.run({ type: '鏡像勇者', lv: window.__HERO.lv, boss: false, first: false, reward: '' }); if (r === 'again') bgm('f', '戰鬥_Heavenly Strike.mp3', 0.45, true); } while (r === 'again'); if (r === 'off') toast('📡 先退開了，沒有扣任何東西。等一下再試試看！'); }
    catch (e) { console.warn('決戰沒載入好', e); toast('📡 網路不穩，等一下再試試看'); }
    au.f?.pause(); au.w?.pause(); if (B()) B().style.display = 'none'; document.body.classList.remove('mirB'); window.__MIRP = 0; if (r === 'win') won(); }
  function won() { const first = !S.win; S.win = (S.win | 0) + 1; C.boss = 1; if (first) S.shield = S.ghost = 1; log(); save(); hudUp(); good();
    const gone = left(); ask('🌟 戰勝自己的人', `水裡的你笑著碎成一片星光：<br><b>「你已經超越昨天的自己了！」</b>${first ? '<br><br>🏅 稱號「<b>戰勝自己的人</b>」<br>🛡️ <b>鏡面盾</b>：和首領戰鬥時，每場幫你反彈一次攻擊<br>👥 <b>鏡之倒影</b>：揮劍時，會有銀藍色的分身跟著你' : ''}${gone ? `<br><br>還有 ${gone} 片鏡子碎片，全部找到就是「錯題清零」喔！` : ''}`, [['太棒了！', null]], pause); }
  return { show, fight, won, g, build };
}
