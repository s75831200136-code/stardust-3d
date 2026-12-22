// ════════ 片頭動畫：每次打開遊戲播一次（約 4 秒；點一下快轉，再點一下開始） ════════
// 星空躍遷 → 流星墜落閃光 → 金色「星塵勇者」逐字落下＋光芒掃過 → 符文光環 → 「點一下開始冒險」
// 純 Canvas＋CSS，不用外部素材。點擊同時解鎖手機的聲音（開始時播一段星光和弦）。
const css = document.createElement('style');
css.textContent = `
#opening{position:fixed;inset:0;z-index:700;background:#02030c;overflow:hidden;cursor:pointer;font-family:'Microsoft JhengHei','PingFang TC',sans-serif;user-select:none;-webkit-user-select:none;transition:opacity .7s}
#opening.out{opacity:0;pointer-events:none}
#opening canvas{position:absolute;inset:0;width:100%;height:100%}
#opening .flash{position:absolute;inset:0;background:radial-gradient(circle at 50% 46%,#fff 0%,#fff6c8 25%,#ffd45a00 70%);opacity:0;pointer-events:none}
#opening.f .flash{animation:opFlash 1.1s ease-out forwards}
@keyframes opFlash{0%{opacity:0}12%{opacity:1}100%{opacity:0}}
#opening .ring{position:absolute;left:calc(50% - min(37vmin,280px));top:calc(44% - min(37vmin,280px));width:min(74vmin,560px);aspect-ratio:1;transform:scale(.2);opacity:0;border-radius:50%;
  background:repeating-conic-gradient(from 0deg,#ffd45a55 0 2deg,#0000 2deg 15deg);-webkit-mask:radial-gradient(circle,#0000 58%,#000 59%,#000 63%,#0000 64%,#0000 70%,#000 71%,#000 72%,#0000 73%);mask:radial-gradient(circle,#0000 58%,#000 59%,#000 63%,#0000 64%,#0000 70%,#000 71%,#000 72%,#0000 73%)}
#opening.t .ring{animation:opRing 1.2s cubic-bezier(.2,1.3,.4,1) forwards,opSpin 24s linear infinite}
@keyframes opRing{to{transform:scale(1);opacity:1}}
@keyframes opSpin{from{rotate:0deg}to{rotate:360deg}}
#opening .ttl{position:absolute;left:0;right:0;top:44%;transform:translateY(-58%);text-align:center;pointer-events:none}
#opening .ttl b{display:inline-block;font-size:min(17vmin,132px);font-weight:900;letter-spacing:.06em;line-height:1.1;opacity:0;
  background:linear-gradient(180deg,#fffbe8 0%,#ffe27a 38%,#e0a320 60%,#fff2b0 78%,#c98a10 100%);-webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 0 2px #fff8) drop-shadow(0 4px 0 #6a4100) drop-shadow(0 0 22px #ffb43a99)}
#opening.t .ttl b{animation:opDrop .7s cubic-bezier(.2,1.6,.4,1) forwards}
#opening.t .ttl b:nth-child(2){animation-delay:.12s}#opening.t .ttl b:nth-child(3){animation-delay:.24s}#opening.t .ttl b:nth-child(4){animation-delay:.36s}
@keyframes opDrop{0%{opacity:0;transform:translateY(-60px) scale(2.2);filter:blur(10px)}100%{opacity:1;transform:none}}
#opening .ttl .shine{position:absolute;inset:-10% 0;background:linear-gradient(105deg,#0000 40%,#fffc 50%,#0000 60%);mix-blend-mode:overlay;transform:translateX(-120%);opacity:0}
#opening.t .ttl .shine{animation:opShine 1.3s ease-in-out 1.15s forwards}
@keyframes opShine{0%{transform:translateX(-120%);opacity:1}90%{opacity:1}100%{transform:translateX(120%);opacity:0}}
#opening .sub{margin-top:6px;font-size:min(4.4vmin,26px);letter-spacing:.6em;color:#cfe0ff;opacity:0;text-shadow:0 0 12px #7cb8ff}
#opening.t .sub{animation:opFade .8s ease-out 1s forwards}
#opening .go{position:absolute;left:0;right:0;bottom:12%;text-align:center;font-size:min(5vmin,26px);font-weight:bold;color:#fff;opacity:0;letter-spacing:.2em;text-shadow:0 0 14px #ffd45a}
#opening.r .go{animation:opFade .6s forwards,opPulse 1.6s ease-in-out .6s infinite}
@keyframes opFade{to{opacity:1}}
@keyframes opPulse{50%{opacity:.45;transform:scale(.96)}}
#opening .skip{position:absolute;right:16px;top:14px;font-size:14px;color:#fff9;border:1px solid #fff5;border-radius:16px;padding:4px 12px;background:#0006}
`;
document.head.appendChild(css);

function chime() {   // 點開始時的星光和弦（Web Audio 合成）
  try {
    const A = new (window.AudioContext || window.webkitAudioContext)(), t = A.currentTime;
    [523.3, 659.3, 784, 1046.5, 1318.5].forEach((f, i) => {
      const o = A.createOscillator(), g = A.createGain(); o.type = i % 2 ? 'triangle' : 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t + i * 0.07); g.gain.linearRampToValueAtTime(0.12, t + i * 0.07 + 0.02); g.gain.exponentialRampToValueAtTime(0.0008, t + i * 0.07 + 1.6);
      o.connect(g).connect(A.destination); o.start(t + i * 0.07); o.stop(t + i * 0.07 + 1.7);
    });
    setTimeout(() => A.close(), 2500);
  } catch (e) { }
}

export function playOpening(done) {
  const el = document.createElement('div'); el.id = 'opening';
  el.innerHTML = `<canvas></canvas><div class="ring"></div><div class="ttl"><div style="position:relative;display:inline-block;overflow:hidden;padding:0 .1em"><b>星</b><b>塵</b><b>勇</b><b>者</b><span class="shine"></span></div><div class="sub">找回星核的光</div></div><div class="flash"></div><div class="go">✦ 點一下開始冒險 ✦</div><div class="skip">跳過 ▶▶</div>`;
  document.body.appendChild(el);
  const cv = el.querySelector('canvas'), cx = cv.getContext('2d');
  let W, H, D = Math.min(2, devicePixelRatio || 1);
  const fit = () => { W = cv.width = innerWidth * D; H = cv.height = innerHeight * D; }; fit(); addEventListener('resize', fit);
  const stars = Array.from({ length: 420 }, () => ({ x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2, z: Math.random() }));
  const dust = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), v: 0.02 + Math.random() * 0.05, r: 0.6 + Math.random() * 1.8, p: Math.random() * 6 }));
  const T0 = performance.now(); let stage = 0, fin = false, raf = 0, last = T0;
  const toTitle = () => { if (stage >= 2) return; stage = 2; el.classList.add('f', 't'); setTimeout(() => { if (!fin) { stage = 3; el.classList.add('r'); } }, 1500); };
  const end = () => { if (fin) return; fin = true; chime(); el.classList.add('out'); document.getElementById('boot')?.remove();
    setTimeout(() => { cancelAnimationFrame(raf); removeEventListener('resize', fit); el.remove(); }, 750); done(); };
  function frame(now) {
    const t = (now - T0) / 1000, dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (stage === 0 && t > 1.7) stage = 1;
    if (stage === 1 && t > 2.45) toTitle();
    const ox = W / 2, oy = H * 0.44, warp = stage === 0 ? 0.15 + t * t * 0.55 : stage === 1 ? 1.8 : 0.06;
    cx.fillStyle = stage >= 2 ? '#02030c' : `rgba(2,3,12,${stage === 1 ? 0.35 : 0.55})`; cx.fillRect(0, 0, W, H);
    if (stage >= 2) {   // 標題背景：深藍星雲
      const g = cx.createRadialGradient(ox, oy, 0, ox, oy, Math.max(W, H) * 0.7);
      g.addColorStop(0, '#1d2a6a'); g.addColorStop(0.45, '#0b1030'); g.addColorStop(1, '#02030c'); cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    }
    for (const s of stars) {   // 星空躍遷：星星從中心往外飛、越來越快
      const pz = s.z; s.z -= dt * warp; if (s.z <= 0.02) { s.x = (Math.random() - 0.5) * 2; s.y = (Math.random() - 0.5) * 2; s.z = 1; continue; }
      const k = Math.min(W, H) * 0.5, x = ox + s.x / s.z * k, y = oy + s.y / s.z * k, px = ox + s.x / pz * k, py = oy + s.y / pz * k;
      const a = Math.min(1, (1 - s.z) * 1.6); cx.strokeStyle = `rgba(${200 + 55 * a | 0},${215 + 30 * a | 0},255,${a})`; cx.lineWidth = (1 - s.z) * 2.6 * D;
      cx.beginPath(); cx.moveTo(px, py); cx.lineTo(x, y); cx.stroke();
    }
    if (stage === 1) {   // 流星從右上墜向中心
      const k = Math.min(1, (t - 1.7) / 0.75), e = k * k, sx = W * 1.05 + (ox - W * 1.05) * e, sy = -H * 0.1 + (oy + H * 0.1) * e;
      const tail = cx.createLinearGradient(sx, sy, sx + W * 0.25, sy - H * 0.22); tail.addColorStop(0, '#fff'); tail.addColorStop(0.2, '#ffe27a'); tail.addColorStop(1, '#ffd45a00');
      cx.strokeStyle = tail; cx.lineWidth = 7 * D; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(sx, sy); cx.lineTo(sx + W * 0.25, sy - H * 0.22); cx.stroke();
      const gl = cx.createRadialGradient(sx, sy, 0, sx, sy, 60 * D); gl.addColorStop(0, '#fff'); gl.addColorStop(0.3, '#ffe27acc'); gl.addColorStop(1, '#ffd45a00');
      cx.fillStyle = gl; cx.beginPath(); cx.arc(sx, sy, 60 * D, 0, 7); cx.fill();
    }
    if (stage >= 2) {   // 星核光暈＋往上飄的星塵
      const pulse = 1 + Math.sin(t * 2) * 0.06, gl = cx.createRadialGradient(ox, oy, 0, ox, oy, Math.min(W, H) * 0.32 * pulse);
      gl.addColorStop(0, '#ffe27a55'); gl.addColorStop(1, '#ffd45a00'); cx.fillStyle = gl; cx.fillRect(0, 0, W, H);
      for (const p of dust) { p.y -= p.v * dt; if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
        cx.fillStyle = `rgba(255,226,122,${0.35 + 0.35 * Math.sin(t * 3 + p.p)})`; cx.beginPath(); cx.arc(p.x * W, p.y * H, p.r * D, 0, 7); cx.fill(); }
    }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  el.onclick = () => { if (stage < 2) toTitle(); else if (stage === 2) { stage = 3; el.classList.add('r'); } else end(); };
  el.querySelector('.skip').onclick = e => { e.stopPropagation(); end(); };
  addEventListener('keydown', function k(e) { if (fin) return removeEventListener('keydown', k, true); if (e.code === 'Enter' || e.code === 'Space' || e.code === 'Escape') { e.stopImmediatePropagation(); e.preventDefault(); e.code === 'Escape' ? end() : el.onclick(); } }, true);
  window.__OPENING = { end, el };   // 測試用
}
export default playOpening;
