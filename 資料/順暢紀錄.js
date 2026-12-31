// ════════ 順暢紀錄＋打不開自救（v471，2026-12-31）════════
// 一般 <script>（不是模組），放在每張地圖最前面：就算遊戲程式沒載到，這裡還是會動
// ① 打不開自救：25 秒還沒看到勇者（或 6 秒後已經知道有檔案沒載到）→ 出現「重新載入」按鈕；地圖開好就自動收起來
// ② 順暢紀錄：每張地圖 剛進場／走路／戰鬥 各跑幾格、卡幾次、最久卡多久。只存在這台裝置，不會自動傳送；要看就到 出題設定→家長→「開截圖畫面」拍一張
//    閃退（整頁突然不見）每個分頁各記各的；3D 畫面中斷（頁面還在、只有畫面沒了）另外算，兩個不會重複記（v473）
//    出錯只記「種類＋檔名＋行號」，不記訊息內容和網址
(function () {
  var KEY = 'stardust3d-perf-v1', LIVE = 'sd3d_live_', TRY = 'sd3d_try', now = function () { return performance.now(); };
  var map = decodeURIComponent(location.pathname).replace(/index\.html$/, '').split('/').filter(Boolean).pop() || '?';
  if (/[?&]night=1/.test(location.search)) map = '黑夜森林';
  var town = map === '星落鎮格局', D = fresh(), ready = 0, seen = 0, last = 0, bad = 0, box = null, lost = false, lastVis = now(), PH = '進';
  function fresh() { return { 進: z(), 走: z(), 戰: z(), 開: 0, 秒: 0, 久: 0, 沒開: 0, 重載: 0, 閃退: 0, 黑: 0, 錯: [], big: [] }; }
  function z() { return [0, 0, 0, 0, 0, 0]; }   // 格數、總毫秒、>50、>100、>300、最久
  function day(x) { var d = x ? new Date(x) : new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch (e) { } return null; }
  function flush(ON, WHEN) {   // ON、WHEN＝補記到別張地圖、那一天
    try {
      var o = {}; try { o = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { } o.d = o.d || {};
      if (o.v !== 2) { Object.keys(o.d).forEach(function (t) { Object.keys(o.d[t]).forEach(function (n) { delete o.d[t][n].閃退; }); }); o.v = 2; }   // v471 的閃退沒有分分頁，不準，清掉重算
      var t = WHEN || day(), M = ON || map, T = o.d[t] = o.d[t] || {}, m = T[M] = T[M] || {};
      ['進', '走', '戰'].forEach(function (k) { if (!D[k][0]) return; var a = m[k] = m[k] || z(); for (var i = 0; i < 5; i++) a[i] = Math.round(a[i] + D[k][i]); a[5] = Math.max(a[5], Math.round(D[k][5])); });
      ['開', '秒', '沒開', '重載', '閃退', '黑'].forEach(function (k) { if (D[k]) m[k] = +((m[k] || 0) + D[k]).toFixed(1); }); if (D.久) m.久 = Math.max(m.久 || 0, D.久);
      if (D.錯.length) m.錯 = (m.錯 || []).concat(D.錯).slice(-5); if (D.big.length) m.卡 = (m.卡 || []).concat(D.big).sort(function (a, b) { return b[0] - a[0]; }).slice(0, 6);
      Object.keys(o.d).sort().slice(0, -7).forEach(function (k) { delete o.d[k]; });   // 只留 7 天
      o.dev = { 寬: innerWidth, 高: innerHeight, 倍: devicePixelRatio, 觸控: navigator.maxTouchPoints | 0, 解析: window.__R && window.__R.getPixelRatio ? +window.__R.getPixelRatio().toFixed(2) : 0, 畫質: localStorage.getItem('stardust3d-gfx') || 'hq' };
      localStorage.setItem(KEY, JSON.stringify(o)); D = fresh();
    } catch (e) { }
  }
  // ── 閃退：每次開頁有自己的編號和「還活著」的鎖，頁面一消失瀏覽器就會放掉鎖
  //    紀錄還在、鎖卻沒人拿＝那個分頁沒有正常離開。別的分頁還開著（鎖還在）就不會算錯
  var ID = LIVE + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), LK = navigator.locks, on = false, drop = null;
  function beat() { if (on) try { localStorage.setItem(ID, JSON.stringify([map, Date.now()])); } catch (e) { } }
  function alive(v) {
    v = !!v && !lost; if (v === on) return; on = v;
    if (!v) { try { localStorage.removeItem(ID); } catch (e) { } if (drop) { drop(); drop = null; } return; }
    if (!LK) return beat();
    LK.request(ID, function () { if (!on || drop) return; beat(); return new Promise(function (r) { drop = r; }); }).catch(function () { });
  }
  function dead(cb) {   // 找出沒有正常離開的分頁；舊瀏覽器沒有鎖，就看是不是超過 60 秒沒有動靜
    var L = []; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf(LIVE) === 0 && k !== ID) L.push(k); } } catch (e) { }
    if (!L.length) return cb([]);
    if (!LK) return cb(L.filter(function (k) { try { return Date.now() - JSON.parse(localStorage.getItem(k))[1] > 60000; } catch (e) { return true; } }));
    LK.query().then(function (q) { var h = {}; q.held.forEach(function (l) { h[l.name] = 1; }); cb(L.filter(function (k) { return !h[k]; })); }).catch(function () { cb([]); });
  }
  function count(L) { L.forEach(function (k) { try { var r = JSON.parse(localStorage.getItem(k)); if (!r) return; localStorage.removeItem(k); var keep = D; D = fresh(); D.閃退 = 1; flush(r[0], day(r[1])); D = keep; } catch (e) { } }); }
  function scan() {   // 隔 1.5 秒看兩次都一樣才算，避免剛好在換地圖
    dead(function (A) { if (!A.length) return; setTimeout(function () {
      var go = function () { return new Promise(function (r) { dead(function (B) { count(B.filter(function (k) { return A.indexOf(k) >= 0; })); r(); }); }); };
      LK ? LK.request('sd3d_scan', go).catch(function () { }) : go();
    }, 1500); });
  }
  try { localStorage.removeItem('sd3d_alive'); } catch (e) { }
  // ③ 3D 畫面啟動失敗（v475）：iPad 記憶體滿的時候 3D 會開不起來 → 自己重開最多 2 次，還是不行才教怎麼做
  //    離開地圖時馬上把 3D 記憶體還回去（不然上一張地圖可能還佔著）；按「上一頁」回來就重新載入
  var GL = [], left = false, glBad = false, raw = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (k) { var g = raw.apply(this, arguments); if (/webgl/.test(k)) { if (g) { if (GL.indexOf(g) < 0) GL.push(g); } else glFail(); } return g; };
  function free() { left = true; GL.forEach(function (g) { try { var x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } catch (e) { } }); }
  function glFail() {
    if (glBad || ready || left) return; glBad = true; var n = ss('sd3d_gl') | 0; if (D.錯.length < 3) D.錯.push('3D 沒啟動');
    if (n < 2) { ss('sd3d_gl', String(n + 1)); return setTimeout(function () { if (left) return; free(); reload(); }, 1500 + n * 2000); }
    ss('sd3d_gl', null); told = true; D.沒開 = 1; flush();
    setTimeout(function () { var e = document.getElementById('errBox'); if (e) e.remove(); lost = true; show('3D 畫面開不起來', 'iPad 的記憶體可能滿了。請從螢幕下面往上滑、停一下，把<b>遊戲和 Safari 都往上滑掉</b>，再打開。還是不行，就把 iPad <b>關機再開</b>。<br>等級和金幣都還在。'); }, 800);
  }
  alive(!document.hidden); scan(); setTimeout(scan, 65000); setInterval(beat, 10000);
  function err(kind, file, line) { if (ready) return; if (D.錯.length < 3) D.錯.push(kind + (file ? ' ' + file : '') + (line ? ':' + line : '')); }
  function base(u) { try { return decodeURIComponent(String(u).split(/[?#]/)[0].split('/').pop()).slice(0, 40); } catch (e) { return ''; } }
  addEventListener('error', function (e) {
    var t = e.target; if (t && t !== window) { if (t.tagName === 'SCRIPT') { err('沒載到', base(t.src) || '遊戲主程式'); bad = bad || now(); } return; }
    if (/\bprecision\b|PrecisionFormat|creating WebGL context/i.test(e.message || '')) glFail();
    err((e.error && e.error.name) || '錯誤', base(e.filename), e.lineno); if (e.error instanceof SyntaxError || e.error instanceof TypeError || e.error instanceof ReferenceError) bad = bad || now();
  }, true);
  addEventListener('unhandledrejection', function (e) { var r = e.reason; err('未處理 ' + ((r && r.name) || ''), ''); });
  addEventListener('webglcontextlost', function (e) { if (left || !window.__R || e.target !== window.__R.domElement) return; lost = true; alive(false); D.黑++; flush(); show('畫面突然休息了', '按一下重新載入，等級和金幣都還在。'); }, true);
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
    if (opened()) { clearInterval(tm); ready = now(); hide(); ss(TRY, null); ss('sd3d_gl', null); D.開 = 1; D.秒 = wait; D.久 = wait; flush(); return; }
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
  document.addEventListener('visibilitychange', function () { if (document.hidden) { alive(false); flush(); } else if (left) location.reload(); else { alive(true); lastVis = now(); } });
  addEventListener('pagehide', function () { alive(false); flush(); free(); });
  addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); });
})();
