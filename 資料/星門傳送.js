// ════════ 🌀 星門傳送（2026-12-24 v283，yi 同意）：星落鎮與每張地圖隨時一鍵傳送 ════════
// 用法：各地圖最後掛一行  import('../資料/星門傳送.js').then(m => m.mount('meadow'));
//   place：town／meadow／forest／valley（跟 過場.js 的 PLACES 一樣）
// - 按鈕放在小地圖正下方（跟著小地圖的大小、位置走，不擋搖桿、動作鈕、冒險手冊）
// - 戰鬥、對話、過場、手冊、商店、試煉塔……任何全螢幕畫面打開時，按鈕自動藏起來
// - v300 yi：地圖不設進入限制，開新存檔就全部能傳（首領、碎片、任務照舊）；之後的新地圖、城鎮也一樣 ok: () => true
// - 傳送前先觸發各地圖原本的存檔（pagehide 存檔＋定時存檔），再走 過場.go 黑幕＋地名
import { go } from './過場.js';
import { wildOf, setWild, wildRow, opened } from './三段難度.js';
const WILD_BOSS = { meadow: '古樹守衛', forest: '星焰獅王', valley: '嵐羽鷹王', ruins: '星核巨像', thunder: '雷霆龍王', shore: '星潮鯨皇' };   // v415 野外難度

const read = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
// 回星落鎮站在哪個城門內側：草原走北門、森林和山谷走西門（跟各地圖「🏰 回星落鎮」一樣）
const TOWN_FROM = { meadow: '?from=north', forest: '?from=west', valley: '?from=west', ruins: '?from=west', shiyu: '?from=west', thunder: '?from=west', shore: '?from=west', harbor: '?from=west', night: '?from=west', town: '' };
const DEST = [
  { id: 'town', icon: '🏰', name: '星落鎮', dir: '星落鎮格局', sub: '勇者們的家', ok: () => true },
  { id: 'meadow', icon: '🌾', name: '晨星草原', dir: '晨星草原', sub: '北門外', ok: () => true },
  { id: 'forest', icon: '🌲', name: '迷霧森林', dir: '迷霧森林', sub: '西門外', ok: () => true },
  { id: 'valley', icon: '⛰️', name: '風鳴山谷', dir: '風鳴山谷', sub: '森林深處的拱門外', ok: () => true },
  { id: 'ruins', icon: '🏛️', name: '星落遺跡', dir: '星落遺跡', sub: '古城廢墟・山谷北邊', ok: () => true },   // v300
  { id: 'shiyu', icon: '📚', name: '石語城', dir: '石語城', sub: '學者之城・遺跡西邊', ok: () => true },   // v309 王國城鎮
  { id: 'thunder', icon: '⚡', name: '雷光高原', dir: '雷光高原', sub: '打雷的高山・石語城北邊', ok: () => true },   // v312
  { id: 'shore', icon: '🏖️', name: '星砂海岸', dir: '星砂海岸', sub: '藍藍的大海・雷光高原東邊', ok: () => true },   // v316
  { id: 'harbor', icon: '⚓', name: '潮汐港', dir: '潮汐港', sub: '大船和燈塔的城鎮・星砂海岸東邊', ok: () => true },   // v320
];
// 這些畫面打開時不能傳送（戰鬥、對話、過場、手冊、冒險地圖、商店、合成、試煉塔、進化、殿堂、片頭……）
const BUSY = ['battle', 'dlg', 'book', 'wmap', 'craft', 'craftFx', 'shop', 'sdIns', 'opening', 'fadeK', 'tw', 'evoT', 'evoFx', 'evoCine', 'intro', 'hall', 'scopeOv', 'outfitFlash', 'sgPanel', 'syShop', 'syGame', 'hbSail', 'stBox', 'bagPanel'];
const shown = el => { if (!el) return false; const s = getComputedStyle(el); return s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0.05 && el.offsetWidth > 0; };
export const busy = () => BUSY.some(id => shown(document.getElementById(id))) || !!document.querySelector('#fade.on');

const CSS = `
#sgBtn{position:fixed;z-index:60;right:12px;top:194px;width:170px;padding:8px 0;border-radius:14px;border:2px solid #c9a227;background:linear-gradient(#24407aee,#1a2a5aee);color:#ffe27a;font:bold 16px "Microsoft JhengHei","PingFang TC",sans-serif;letter-spacing:1px;cursor:pointer;box-shadow:0 0 12px #7cc8ff66;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
#sgBtn:active{transform:scale(.96)}
#sgBtn i{font-style:normal;display:inline-block;animation:sgSpin 3s linear infinite}
@keyframes sgSpin{to{transform:rotate(360deg)}}
#sgPanel{position:fixed;inset:0;z-index:95;display:none;align-items:center;justify-content:center;background:#0009;font-family:"Microsoft JhengHei","PingFang TC",sans-serif}
#sgPanel .box{width:min(460px,92vw);background:linear-gradient(#1a3a5c,#0e2240);border:3px solid #c9a227;border-radius:18px;padding:16px 16px 12px;color:#fff;box-shadow:0 10px 40px #000a;max-height:94vh;overflow:auto;box-sizing:border-box}
@media (min-width:760px){#sgPanel .box{width:min(760px,94vw);display:grid;grid-template-columns:1fr 1fr;gap:0 12px}#sgPanel .box>:not(.d){grid-column:1/-1}}
#sgPanel h3{margin:0 0 4px;text-align:center;color:#ffe27a;font-size:22px;letter-spacing:3px}
#sgPanel .tip{text-align:center;font-size:13.5px;color:#cfd8f0;margin-bottom:10px}
#sgPanel .d{display:flex;align-items:center;gap:12px;width:100%;margin:7px 0;padding:10px 14px;border-radius:14px;border:2px solid #ffffff33;background:#ffffff12;color:#fff;font:inherit;text-align:left;cursor:pointer}
#sgPanel .d:not([disabled]):hover,#sgPanel .d:not([disabled]):active{border-color:#ffe27a;background:#ffe27a22}
#sgPanel .d .ic{font-size:30px;width:38px;text-align:center}
#sgPanel .d b{display:block;font-size:18px}
#sgPanel .d small{display:block;font-size:13.5px;color:#cfd8f0;margin-top:2px}
#sgPanel .d .tg{margin-left:auto;font-size:13px;font-weight:bold;padding:4px 9px;border-radius:10px;background:#ffe27a;color:#4a2a00;white-space:nowrap}
#sgPanel .d.here{border-color:#7cff9a88}#sgPanel .d.here .tg{background:#7cff9a;color:#0a3a14}
#sgPanel .d.lock{opacity:.6;filter:grayscale(1)}#sgPanel .d.lock .tg{background:#666;color:#eee}
#sgPanel .d[disabled]{cursor:default}
#sgPanel .fp{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:10px 4px 0;padding:8px 10px;border-radius:12px;background:#ffffff0d;font-size:15px;cursor:pointer}
#sgPanel .fp input{width:22px;height:22px;accent-color:#c9a227}
#sgPanel .fp small{width:100%;font-size:12.5px;color:#cfd8f0;padding-left:30px}
#sgPanel .wd{margin:2px 0 8px;padding:10px 12px;border:2px solid #c9a22788;border-radius:14px;background:#0003}#sgPanel .wd>b{display:block;text-align:center;font-size:18px;color:#ffe9b0;margin-bottom:6px}
#sgPanel .wr{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#sgPanel .wr button{min-height:58px;padding:4px;border:3px solid #ffffff33;border-radius:14px;background:#ffffff14;color:#fff;font:bold 19px "Microsoft JhengHei","PingFang TC",sans-serif;line-height:1.3;cursor:pointer;touch-action:manipulation}
#sgPanel .wr button.on{border-color:#7cff9a;background:#2f9e5a55}#sgPanel .wr button:disabled{opacity:.55;cursor:default}#sgPanel .wr small{display:block;font-size:14px;font-weight:normal;color:#cfe4ff}#sgPanel .wd p{margin:6px 0 0;text-align:center;font-size:15px;line-height:1.45;color:#dfe8ff}#sgPanel .wd p b{color:#ffe27a}
#sgPanel .x{display:block;margin:10px auto 0;padding:8px 22px;border-radius:14px;border:2px solid #c9a227;background:transparent;color:#ffe27a;font:bold 16px inherit;cursor:pointer}
`;

export function mount(here) {
  import('./效能顯示.js').then(m => m.start()).catch(() => {});   // v287：網址加 ?fps=1，或 v297 星門面板開關打開 → 顯示每秒畫面數與繪製次數
  import('./背包畫面.js').then(m => m.mount(here)).catch(e => console.warn('背包', e));   // v381：🎒 背包按鈕，每張地圖都有
  if (document.getElementById('sgBtn')) return;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const btn = document.createElement('button'); btn.id = 'sgBtn'; btn.innerHTML = '<i>🌀</i> 星門傳送'; btn.title = '星門傳送：一鍵回星落鎮或到別張地圖';
  const panel = document.createElement('div'); panel.id = 'sgPanel';
  document.body.append(btn, panel);

  const WB = WILD_BOSS[here], beaten = () => !!window.__WBOSS?.beaten;
  const label = () => { const w = WB && wildOf(WB); btn.innerHTML = `<i>🌀</i> 星門傳送${w && w.id > 1 ? ` ${w.icon}` : ''}`; }; label();
  const close = () => { panel.style.display = 'none'; };
  const open = () => {
    if (busy()) return;
    panel.innerHTML = `<div class="box"><h3>🌀 星門傳送</h3><div class="tip">星門會先幫你存好進度，再把你送到那裡的入口</div>${WB ? wildRow(WB, beaten()) : ''}${DEST.map(d => {
      const isHere = d.id === here, ok = d.ok();
      const cls = isHere ? 'here' : ok ? '' : 'lock', tag = isHere ? '📍 你在這裡' : ok ? '傳送 ▶' : '🔒 未解鎖';
      return `<button class="d ${cls}" data-id="${d.id}" ${isHere || !ok ? 'disabled' : ''}><span class="ic">${ok || isHere ? d.icon : '🔒'}</span><span><b>${d.name}</b><small>${!ok && !isHere ? d.need : d.sub}</small></span><span class="tg">${tag}</span></button>`; }).join('')}<label class="fp"><input type="checkbox" id="sgFps" ${localStorage.getItem('stardust_showFps') === '1' || /[?&]fps=1/.test(location.search) ? 'checked' : ''}> 📊 顯示效能數字<small>（左下角，看 iPad 順不順；每張地圖都會記得）</small></label><button class="x">取消（Esc）</button></div>`;
    panel.style.display = 'flex';
  };
  const jump = id => {
    const d = DEST.find(x => x.id === id); if (!d || id === here || !d.ok()) return;
    close(); btn.style.display = 'none';
    try { dispatchEvent(new Event('pagehide')); } catch {}   // 觸發各地圖原本的存檔（草原／森林／山谷都掛在 pagehide 上；星落鎮是有變動就存）
    const url = id === 'town' ? `../星落鎮格局/${TOWN_FROM[here] || ''}` : `../${d.dir}/`;
    go(url, id);
  };
  btn.addEventListener('click', e => { e.stopPropagation(); open(); });
  panel.addEventListener('change', e => { if (e.target.id === 'sgFps') import('./效能顯示.js').then(m => m.setOn(e.target.checked)).catch(() => {}); });   // v297：效能數字開關
  panel.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) { if (e.target === panel) close(); return; }
    if (b.classList.contains('x')) return close();
    if (b.dataset.wild) { const d = +b.dataset.wild; if (b.disabled || !opened(WB, beaten(), d)) return; setWild(WB, d); label(); const bx = panel.querySelector('.wd'), t = document.createElement('div'); t.innerHTML = wildRow(WB, beaten()); bx.replaceWith(t.firstChild); return; }
    if (b.dataset.id && !b.disabled) jump(b.dataset.id);
  });
  addEventListener('keydown', e => { if (panel.style.display === 'flex' && e.code === 'Escape') { close(); e.stopImmediatePropagation(); } }, true);
  // 按鈕跟著小地圖走；忙的時候藏起來
  const place = () => {
    const open_ = panel.style.display === 'flex';
    const hide = !open_ && busy();
    btn.style.display = hide ? 'none' : '';
    const m = document.getElementById('mini');
    if (m && shown(m)) { const r = m.getBoundingClientRect(); btn.style.top = `${Math.round(r.bottom + 10)}px`; btn.style.right = `${Math.round(innerWidth - r.right)}px`; btn.style.width = `${Math.max(118, Math.round(r.width))}px`; btn.style.fontSize = r.width < 140 ? '14px' : '16px'; }
  };
  place(); setInterval(place, 300); addEventListener('resize', place);
  window.__SG = { open, close, jump, busy };   // 除錯用
}
