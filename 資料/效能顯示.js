// ════════ 📊 效能顯示（2026-12-24 v287，yi：iPad 跑得順第一）════════
// 網址加 ?fps=1 才出現（預設不顯示）：左下角顯示 每秒畫面數、繪製次數、三角面數、解析度倍率
// v297：也可以在「星門傳送」面板最下面打開「顯示效能數字」（存在這台 iPad，四個場景都生效；從主畫面 App 打開也能用）
//       第一行加判斷：每秒畫面 ≥50 綠「順暢」、30～49 黃「還可以」、<30 紅「偏卡」
// 讓兒子在 iPad 上拍照回報。由 星門傳送.js 的 mount() 順便載入，四張地圖都有。
// 繪製次數直接數 WebGL 的 draw 呼叫，所以不需要各地圖把 renderer 交出來。
const KEY = 'stardust_showFps';
export const isOn = () => /[?&]fps=1/.test(location.search) || localStorage.getItem(KEY) === '1';
export function setOn(v) {
  try { v ? localStorage.setItem(KEY, '1') : localStorage.removeItem(KEY); } catch (e) { }
  const el = document.getElementById('fpsMeter');
  if (isOn()) { if (el) el.style.display = ''; else start(); } else if (el) el.style.display = 'none';
}
export function start() {
  if (!isOn() || document.getElementById('fpsMeter')) return;
  const el = document.createElement('div'); el.id = 'fpsMeter';
  el.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:9999;padding:6px 10px;border-radius:10px;background:#000b;color:#7cff9a;font:bold 14px/1.35 Menlo,Consolas,monospace;pointer-events:none;white-space:pre-wrap;max-width:270px';
  document.body.appendChild(el);
  let calls = 0, tris = 0, hooked = false;
  const hook = () => {
    const cv = [...document.querySelectorAll('canvas')].sort((a, b) => b.width * b.height - a.width * a.height)[0];
    const gl = cv && (cv.getContext('webgl2') || cv.getContext('webgl')); if (!gl) return;
    const wrap = (name, ci, ii) => { const f = gl[name]; if (!f) return; gl[name] = function (...a) { calls++; const n = ii == null ? 1 : (a[ii] || 1); if (a[0] === gl.TRIANGLES) tris += a[ci] / 3 * n; return f.apply(this, a); }; };
    wrap('drawElements', 1); wrap('drawArrays', 2); wrap('drawElementsInstanced', 1, 4); wrap('drawArraysInstanced', 2, 3);
    hooked = true;
  };
  let frames = 0, sumC = 0, sumT = 0, t0 = performance.now();
  const tick = () => {
    if (!hooked) hook();
    frames++; sumC += calls; sumT += tris; calls = 0; tris = 0;
    const now = performance.now();
    if (el.style.display === 'none') { frames = 0; sumC = 0; sumT = 0; t0 = now; }   // 關掉時不算
    else if (now - t0 >= 1000) {
      const fps = frames * 1000 / (now - t0), pr = window.__R ? window.__R.getPixelRatio() : devicePixelRatio;
      el.style.color = fps >= 50 ? '#7cff9a' : fps >= 30 ? '#ffe27a' : '#ff7a7a';
      el.textContent = `${fps >= 50 ? '🟢 順暢' : fps >= 30 ? '🟡 還可以' : '🔴 偏卡'}\n每秒畫面 ${fps.toFixed(0)}\n繪製次數 ${Math.round(sumC / frames)}\n三角面 ${(sumT / frames / 1000).toFixed(0)}k\n解析度 ×${pr.toFixed(2)}${window.__FX ? `\n畫面效果 ${window.__FX.names()}` : ''}`;
      frames = 0; sumC = 0; sumT = 0; t0 = now;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
