// ════════ 順暢紀錄＋打不開自救（v471，2026-12-31）════════
// 一般 <script>（不是模組），放在每張地圖最前面：就算遊戲程式沒載到，這裡還是會動
// ① 打不開自救：25 秒還沒看到勇者（或 6 秒後已經知道有檔案沒載到）→ 出現「重新載入」按鈕；地圖開好就自動收起來
// ② 順暢紀錄：每張地圖 剛進場／走路／戰鬥 各跑幾格、卡幾次、最久卡多久。只存在這台裝置，會跟著「匯出備份」一起出去，不會自動傳送
//    出錯只記「種類＋檔名＋行號」，不記訊息內容和網址
(function () {
  var KEY = 'stardust3d-perf-v1', LIVE = 'sd3d_alive', TRY = 'sd3d_try', now = function () { return performance.now(); };
  var map = decodeURIComponent(location.pathname).replace(/index\.html$/, '').split('/').filter(Boolean).pop() || '?';
  if (/[?&]night=1/.test(location.search)) map = '黑夜森林';
  var town = map === '星落鎮格局', D = fresh(), ready = 0, seen = 0, last = 0, bad = 0, box = null, lost = false, lastVis = now(), PH = '進';
  function fresh() { return { 進: z(), 走: z(), 戰: z(), 開: 0, 秒: 0, 久: 0, 沒開: 0, 重載: 0, 閃退: 0, 黑: 0, 錯: [], big: [] }; }
  function z() { return [0, 0, 0, 0, 0, 0]; }   // 格數、總毫秒、>50、>100、>300、最久
  function day() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch (e) { } return null; }
  function flush() {
    try {
      var o = {}; try { o = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { } o.v = 1; o.d = o.d || {};
      var t = day(), T = o.d[t] = o.d[t] || {}, m = T[map] = T[map] || {};
      ['進', '走', '戰'].forEach(function (k) { if (!D[k][0]) return; var a = m[k] = m[k] || z(); for (var i = 0; i < 5; i++) a[i] = Math.round(a[i] + D[k][i]); a[5] = Math.max(a[5], Math.round(D[k][5])); });
      ['開', '秒', '沒開', '重載', '閃退', '黑'].forEach(function (k) { if (D[k]) m[k] = +((m[k] || 0) + D[k]).toFixed(1); }); if (D.久) m.久 = Math.max(m.久 || 0, D.久);
      if (D.錯.length) m.錯 = (m.錯 || []).concat(D.錯).slice(-5); if (D.big.length) m.卡 = (m.卡 || []).concat(D.big).sort(function (a, b) { return b[0] - a[0]; }).slice(0, 6);
      Object.keys(o.d).sort().slice(0, -7).forEach(function (k) { delete o.d[k]; });   // 只留 7 天
      o.dev = { 寬: innerWidth, 高: innerHeight, 倍: devicePixelRatio, 觸控: navigator.maxTouchPoints | 0, 解析: window.__R && window.__R.getPixelRatio ? +window.__R.getPixelRatio().toFixed(2) : 0, 畫質: localStorage.getItem('stardust3d-gfx') || 'hq' };
      localStorage.setItem(KEY, JSON.stringify(o)); D = fresh();
    } catch (e) { }
  }
  function alive(on) { try { on ? localStorage.setItem(LIVE, map) : localStorage.removeItem(LIVE); } catch (e) { } }
  // 上一頁還亮著就突然不見（沒有正常離開）＝閃退，記在那張地圖
  try { var was = localStorage.getItem(LIVE); if (was) { var me = map; map = was; D.閃退 = 1; flush(); map = me; } } catch (e) { }
  alive(!document.hidden);
  function err(kind, file, line) { if (ready) return; if (D.錯.length < 3) D.錯.push(kind + (file ? ' ' + file : '') + (line ? ':' + line : '')); }
  function base(u) { try { return decodeURIComponent(String(u).split(/[?#]/)[0].split('/').pop()).slice(0, 40); } catch (e) { return ''; } }
  addEventListener('error', function (e) {
    var t = e.target; if (t && t !== window) { if (t.tagName === 'SCRIPT') { err('沒載到', base(t.src)); bad = bad || now(); } return; }
    err((e.error && e.error.name) || '錯誤', base(e.filename), e.lineno); if (e.error instanceof SyntaxError || e.error instanceof TypeError || e.error instanceof ReferenceError) bad = bad || now();
  }, true);
  addEventListener('unhandledrejection', function (e) { var r = e.reason; err('未處理 ' + ((r && r.name) || ''), ''); });
  addEventListener('webglcontextlost', function (e) { if (!window.__R || e.target !== window.__R.domElement) return; lost = true; D.黑++; flush(); show('畫面突然休息了', '按一下重新載入，等級和金幣都還在。'); }, true);
  function reload(url) { D.重載++; ss(TRY, String((ss(TRY) | 0) + 1)); flush(); alive(false); if (url) location.href = url; else location.reload(); }
  function show(t, s) {
    if (box || !document.body) return; if (!lost && document.getElementById('errBox')) return;
    box = document.createElement('div'); box.id = 'slowBox';
    box.style.cssText = 'position:fixed;left:50%;bottom:9%;transform:translateX(-50%);z-index:9500;box-sizing:border-box;width:min(560px,92vw);padding:18px 22px;border-radius:20px;border:3px solid #ffd75a;background:#13224af2;color:#fff;text-align:center;font:18px/1.5 "Microsoft JhengHei","PingFang TC",sans-serif;box-shadow:0 8px 30px #000a';
    var b = 'touch-action:manipulation;margin:12px 6px 0;padding:13px 26px;min-height:52px;border-radius:16px;font:bold 20px Microsoft JhengHei,PingFang TC,sans-serif;';
    box.innerHTML = '<b style="font-size:23px;color:#ffe27a">' + t + '</b><div>' + s + '</div><button data-r style="' + b + 'border:3px solid #fff;background:linear-gradient(#fff6c8,#ffd75a);color:#1a2a4a">🔄 重新載入</button>' + (!town && (ss(TRY) | 0) > 0 ? '<button data-h style="' + b + 'border:2px solid #fff8;background:#ffffff22;color:#fff">🏰 先回星落鎮</button>' : '');
    document.body.appendChild(box); box.querySelector('[data-r]').onclick = function () { reload(); }; var h = box.querySelector('[data-h]'); if (h) h.onclick = function () { reload('../星落鎮格局/'); };
  }
  function hide() { if (box && !lost) { box.remove(); box = null; } }
  function opened() { return window.__CH || (window.__P && window.__R && window.__HAF && window.__HAF()); }
  var wait = 0, told = false, tm = setInterval(function () {   // wait＝看得到畫面時等了幾秒
    if (document.hidden) return; wait += 0.5;
    if (opened()) { clearInterval(tm); ready = now(); hide(); ss(TRY, null); D.開 = 1; D.秒 = wait; D.久 = wait; flush(); return; }
    if (!told && (wait >= 25 || (bad && wait >= 6 && now() - bad > 3000))) { told = true; D.沒開 = 1; flush(); show('這次開比較久', '網路慢的話可以再等一下。一直沒有動，就按「重新載入」。等級和金幣都還在。'); }
  }, 500);
  function curtain() { var f = document.getElementById('fade'); return f && f.classList.contains('on'); }
  function phase() { var b = document.getElementById('battle'), s = b && b.style.display; PH = s && s !== 'none' ? '戰' : now() - seen < 5000 ? '進' : '走'; }
  function tick(t) {
    requestAnimationFrame(tick); var ms = last ? t - last : 0; last = t;
    if (!ready || document.hidden || !ms || ms > 5000 || t - lastVis < 1500) return;
    if (!seen) { if (curtain()) return; seen = now(); phase(); return; }
    var a = D[PH]; a[0]++; a[1] += ms; if (ms > 50) { a[2]++; if (ms > 100) a[3]++; if (ms > 300) { a[4]++; if (D.big.length < 12) D.big.push([Math.round(ms), PH, Math.round((t - seen) / 1000)]); } } if (ms > a[5]) a[5] = ms;
  }
  requestAnimationFrame(tick);
  setInterval(function () { if (seen) phase(); }, 250); setInterval(function () { if (ready && !document.hidden) flush(); }, 20000);
  document.addEventListener('visibilitychange', function () { if (document.hidden) { alive(false); flush(); } else { alive(true); lastVis = now(); } });
  addEventListener('pagehide', function () { alive(false); flush(); });
  addEventListener('pageshow', function (e) { if (e.persisted) { alive(true); lastVis = now(); } });
})();
