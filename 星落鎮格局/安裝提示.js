// 安裝提示卡（2026-12-22）：朋友點連結進來就問「要不要裝到主畫面」，並依裝置一步一步帶著裝；已經裝過的就說已經裝了
// - 已經從主畫面 App 開啟 → 什麼都不顯示（順便記下「裝過了」）
// - Android／電腦 Chrome、Edge → 一鍵安裝（系統會再跳一次確認）
// - iPhone／iPad → 蘋果不給網站直接安裝，改成圖解步驟＋箭頭指著分享鈕
// - LINE／FB／IG 裡點開 → 先帶去外部瀏覽器（LINE 可以一鍵改用外部瀏覽器）
(() => {
  const K_DONE = 'sd3d_installed', K_SKIP = 'sd3d_install_skip';
  const standalone = matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches || navigator.standalone === true;
  const ls = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  if (standalone) { ls.set(K_DONE, '1'); return; }
  addEventListener('appinstalled', () => { ls.set(K_DONE, '1'); show('done'); });
  let bip = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); bip = e; if (state === 'wait') show('android'); });
  if (ls.get(K_SKIP) === '1' && ls.get(K_DONE) !== '1') return;   // 使用者選了「不要再問」

  const ua = navigator.userAgent, iOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const iPad = /iPad/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const inLine = /\bLine\//i.test(ua), inApp = inLine || /FBAN|FBAV|Instagram|Messenger|MicroMessenger/i.test(ua);
  const iosOther = iOS && /CriOS|FxiOS|EdgiOS/.test(ua);

  const css = document.createElement('style');
  css.textContent = `#sdIns{position:fixed;inset:0;z-index:99990;display:flex;align-items:center;justify-content:center;background:#050a1ccc;font-family:"Microsoft JhengHei","PingFang TC",sans-serif;padding:12px}
#sdIns .cd{position:relative;width:min(440px,94vw);max-height:92vh;overflow:auto;background:linear-gradient(180deg,#1d2c66,#121a42);border:2px solid #c9a227;border-radius:18px;padding:20px 20px 16px;color:#eef2ff;box-shadow:0 10px 40px #000a;text-align:center}
#sdIns img.ic{width:72px;height:72px;border-radius:16px;box-shadow:0 4px 14px #0008}
#sdIns h2{margin:10px 0 4px;font-size:22px;color:#ffe27a}#sdIns p{margin:6px 0;font-size:16px;line-height:1.55}
#sdIns ol{text-align:left;margin:10px 0 4px;padding-left:0;list-style:none;counter-reset:s}
#sdIns ol li{counter-increment:s;position:relative;padding:8px 8px 8px 40px;margin:6px 0;background:#ffffff12;border-radius:10px;font-size:16px;line-height:1.5}
#sdIns ol li::before{content:counter(s);position:absolute;left:9px;top:8px;width:23px;height:23px;border-radius:50%;background:#c9a227;color:#16204a;font-weight:bold;text-align:center;line-height:23px}
#sdIns .bt{display:block;width:100%;margin:10px 0 0;padding:13px;border:0;border-radius:12px;font:bold 18px inherit;font-family:inherit;cursor:pointer;background:linear-gradient(180deg,#ffe27a,#c9a227);color:#16204a;text-decoration:none;box-sizing:border-box}
#sdIns .bt.g{background:#ffffff1c;color:#dfe6ff;font-size:15px;padding:10px}
#sdIns .sm{font-size:13px;color:#aab4d8;margin-top:8px}
#sdIns .sh{display:inline-block;vertical-align:-5px;width:22px;height:22px}
#sdIns .ok{font-size:46px;line-height:1}
#sdArrow{position:fixed;z-index:99991;font-size:46px;color:#ffe27a;text-shadow:0 0 10px #000;animation:sdb 1s ease-in-out infinite;pointer-events:none}
@media (max-height:520px){#sdIns .cd{padding:12px 16px 10px;width:min(560px,94vw)}#sdIns img.ic{width:42px;height:42px;border-radius:10px;float:left;margin:0 10px 0 0}#sdIns h2{font-size:19px;margin:4px 0 2px;text-align:left}#sdIns .cd>p{font-size:14px;text-align:left}#sdIns .cd>p br{display:none}#sdIns ol{clear:both;margin-top:6px}#sdIns ol li{padding:5px 8px 5px 38px;margin:4px 0;font-size:14.5px}#sdIns ol li::before{top:5px}#sdIns .bt{padding:9px;font-size:16px;margin-top:7px}#sdIns .bt.g{padding:7px;font-size:14px}#sdIns .sm{margin-top:4px;font-size:12px}#sdIns .ok{font-size:34px}}
@keyframes sdb{50%{transform:translateY(var(--d,12px))}}`;
  document.head.appendChild(css);

  const SHARE = '<svg class="sh" viewBox="0 0 24 24" fill="none" stroke="#7cc4ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
  const ICON = '<img class="ic" src="icons/icon-192.png" alt="">';
  let card = null, state = '';
  const arrow = on => { document.getElementById('sdArrow')?.remove(); if (!on) return;
    const a = document.createElement('div'); a.id = 'sdArrow';
    if (iPad) { a.textContent = '⬆'; a.style.cssText = 'top:6px;right:96px;--d:-12px'; } else { a.textContent = '⬇'; a.style.cssText = 'bottom:6px;left:50%;margin-left:-18px'; }
    document.body.appendChild(a); };
  const close = () => { card?.remove(); card = null; arrow(false); };
  function show(kind) {
    state = kind; if (!card) { card = document.createElement('div'); card.id = 'sdIns'; document.body.appendChild(card); }
    let h = '';
    const later = `<button class="bt g" data-x>${kind === 'line' || kind === 'inapp' ? '先在這裡玩' : '先在瀏覽器裡玩'}</button>`;
    const have = '<button class="bt g" data-have>我已經安裝過了</button>';
    const never = '<div class="sm"><a href="#" data-never style="color:#aab4d8">不要再問我</a></div>';
    if (kind === 'done') h = `<div class="ok">✅</div><h2>已經安裝好了！</h2><p>手機主畫面上有<b>「星落鎮 3D」</b>的圖示，<br>下次直接點圖示就能全螢幕玩。</p><button class="bt" data-x>好，繼續玩</button>`;
    else if (kind === 'installed') h = `${ICON}<h2>你已經安裝過了 ✅</h2><p>這台裝置的主畫面已經有<b>「星落鎮 3D」</b>，<br>從主畫面點圖示打開，畫面更大、更順。</p><button class="bt" data-x>知道了，在這裡繼續玩</button>`;
    else if (kind === 'line') h = `${ICON}<h2>先換到瀏覽器打開</h2><p>LINE 裡面的瀏覽器不能安裝 App，<br>按下面的按鈕，改用手機的瀏覽器開啟。</p>
      <a class="bt" href="${location.href.split('#')[0] + (location.search ? '&' : '?')}openExternalBrowser=1">🌐 用瀏覽器開啟</a>
      <p class="sm">打開後會再問你要不要安裝</p>${later}`;
    else if (kind === 'inapp') h = `${ICON}<h2>先換到瀏覽器打開</h2><p>這個 App 裡的瀏覽器不能安裝遊戲。</p>
      <ol><li>點右上角的 <b>⋯</b>（或 <b>⋮</b>）</li><li>選<b>「在瀏覽器中開啟」</b>${iOS ? '（Safari）' : '（Chrome）'}</li></ol>${later}`;
    else if (kind === 'ios') h = `${ICON}<h2>把遊戲裝到主畫面？</h2><p>裝好以後點圖示就能全螢幕玩，<br>不用每次找連結。</p>
      <ol><li>點${iPad ? '右上角' : '畫面最下面'}的分享鈕 ${SHARE}</li><li>往下滑，點<b>「加入主畫面」</b></li><li>點右上角<b>「新增」</b>，完成！</li></ol>
      ${iosOther ? '<p class="sm">找不到分享鈕？在網址列右邊。還是找不到的話，請改用 Safari 打開這個連結。</p>' : ''}
      ${have}${later}${never}`;
    else if (kind === 'android') h = `${ICON}<h2>把遊戲裝到主畫面？</h2><p>裝好以後點圖示就能全螢幕玩，<br>不用每次找連結。</p>
      <button class="bt" data-ins>📲 安裝到主畫面</button><p class="sm">按下去後，系統會再問一次，按「安裝」就好</p>${later}${never}`;
    else if (kind === 'manual') h = `${ICON}<h2>把遊戲裝到主畫面？</h2>
      <ol><li>點瀏覽器右上角的 <b>⋮</b>（選單）</li><li>選<b>「安裝應用程式」</b>或<b>「加到主畫面」</b></li><li>按<b>「安裝」</b>，完成！</li></ol>
      <p class="sm">選單裡找不到的話，代表這台已經裝過了，或這個瀏覽器不支援，請改用 Chrome。</p>${have}${later}${never}`;
    card.innerHTML = `<div class="cd">${h}</div>`;
    arrow(kind === 'ios' && !iosOther);
    card.querySelectorAll('[data-x]').forEach(b => b.onclick = close);
    card.querySelector('[data-have]')?.addEventListener('click', () => { ls.set(K_DONE, '1'); show('installed'); });
    card.querySelector('[data-never]')?.addEventListener('click', e => { e.preventDefault(); ls.set(K_SKIP, '1'); close(); });
    card.querySelector('[data-ins]')?.addEventListener('click', async () => { if (!bip) return show('manual');
      bip.prompt(); const r = await bip.userChoice.catch(() => null); bip = null; if (r?.outcome === 'accepted') { ls.set(K_DONE, '1'); show('done'); } else close(); });
  }
  async function start() {
    if (inLine) return show('line');
    if (inApp) return show('inapp');
    let has = ls.get(K_DONE) === '1';
    try { if (!has && navigator.getInstalledRelatedApps) has = (await navigator.getInstalledRelatedApps()).length > 0; } catch {}
    if (has) return show('installed');
    if (iOS) return show('ios');
    if (bip) return show('android');
    state = 'wait'; card = null;
    setTimeout(() => { if (state === 'wait') { if (bip) show('android'); else show('manual'); } }, 2500);   // 等瀏覽器說「可以安裝」，等不到就教手動
  }
  window.__sdInstall = { show, start };   // 測試用
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start); else start();
})();
