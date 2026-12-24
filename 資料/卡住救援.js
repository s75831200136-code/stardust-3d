// ════════ 卡住救援（2026-12-25 總除錯）════════
// 有些岩壁和水邊的小凹地「走得下去、爬不上來」。發現勇者一直在小範圍裡繞、而且四周真的走不出去，
// 就在畫面上方出現一顆按鈕，按下去回到最近的路上。平常不出現；只有一直繞圈時才計算，不影響順暢度。
const STEP = 0.5, BIG = 420;   // 走得到的格子 ≥ 420（約 105 平方公尺）就算「沒有卡住」
export function mount({ P, blk, steep, ground, busy }) {
  const flood = (x0, z0, max = BIG) => {   // 從這裡能走到幾格（可以跳），數到 max 就停
    const sx = P.x, sz = P.z, seen = new Set(['0,0']), Q = [[0, 0]]; let n = 0;
    try { while (Q.length && n < max) { const [i, j] = Q.shift(); n++; const x = x0 + i * STEP, z = z0 + j * STEP; P.x = x; P.z = z; const fy = ground(x, z) + 0.6;
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = (i + a) + ',' + (j + b); if (seen.has(k)) continue; const u = x + a * STEP, v = z + b * STEP; if (blk(u, v, fy) || steep(u, v)) continue; seen.add(k); Q.push([i + a, j + b]); } }
    } finally { P.x = sx; P.z = sz; } return n; };
  const open = (x0, z0) => {   // 落腳的地方要夠寬：四周 1.2 公尺都站得住，而且來回都走得通
    const sx = P.x, sz = P.z, g0 = ground(x0, z0); try { if (blk(x0, z0, g0)) return false; for (let k = 0; k < 8; k++) for (const r of [0.6, 1.2]) { const a = k / 8 * Math.PI * 2, x = x0 + Math.sin(a) * r, z = z0 + Math.cos(a) * r; if (Math.abs(ground(x, z) - g0) > r * 0.8 || blk(x, z, g0 + 0.3)) return false; } return true; } finally { P.x = sx; P.z = sz; } };
  const btn = document.createElement('button'); btn.id = 'unstick'; btn.textContent = '🪽 卡住了嗎？按我回到路上';
  btn.style.cssText = 'position:fixed;left:50%;top:96px;transform:translateX(-50%);z-index:21;display:none;padding:12px 22px;font:bold 20px "Microsoft JhengHei",sans-serif;color:#1a2a4a;background:linear-gradient(#fff6c8,#ffd75a);border:3px solid #fff;border-radius:16px;box-shadow:0 4px 14px #0008;touch-action:manipulation';
  document.body.appendChild(btn);
  const hide = () => { btn.style.display = 'none'; L.length = 0; };
  btn.onclick = () => { for (let r = 1; r <= 24; r += 1) for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, x = P.x + Math.sin(a) * r, z = P.z + Math.cos(a) * r; if (!open(x, z) || flood(x, z) < BIG) continue; P.x = x; P.z = z; P.y = ground(x, z); P.vy = 0; P.onGround = true; hide(); return; } hide(); };
  const L = [];   // 最近 5 秒的位置
  setInterval(() => {
    if (document.hidden || busy()) return hide();
    L.push([P.x, P.z, P.y]); if (L.length > 10) L.shift(); if (L.length < 10) return;
    let path = 0; for (let i = 1; i < L.length; i++) path += Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1], L[i][2] - L[i - 1][2]);
    const xs = L.map(p => p[0]), zs = L.map(p => p[1]), ext = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs));
    if (btn.style.display !== 'none') { if (flood(P.x, P.z) >= BIG) hide(); return; }
    if (path < 0.6 || ext > 9) return;   // 站著不動、正常趕路 → 不用管
    if (flood(P.x, P.z) < BIG) btn.style.display = ''; else L.length = 0;
  }, 500);
}
