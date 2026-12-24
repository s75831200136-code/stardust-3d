// ════════ 南門：冒險地圖（選要去哪裡，順便看各地的進度） ════════
const G = window.__G;
const { toast } = G;
const read = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };

const css = document.createElement('style');
css.textContent = `
#wmap{position:fixed;inset:0;z-index:210;display:none;align-items:center;justify-content:center;background:#0008;font-family:'Microsoft JhengHei','PingFang TC',sans-serif}
#wmap .box{width:min(640px,94vw);max-height:88vh;overflow:auto;background:linear-gradient(#1a3a5c,#102438);border:3px solid #c9a227;border-radius:20px;padding:18px 20px;color:#fff;box-shadow:0 10px 40px #000b}
#wmap h2{margin:0 0 4px;color:#ffe27a;font-size:24px}
#wmap .sub{color:#cfe0ff;font-size:15px;margin-bottom:12px}
#wmap .pl{display:flex;gap:12px;align-items:center;background:#ffffff12;border:1px solid #ffffff2a;border-radius:14px;padding:12px 14px;margin-top:10px}
#wmap .pl .ic{font-size:36px}
#wmap .pl .t{flex:1}#wmap .pl b{font-size:19px}
#wmap .pl .d{font-size:14.5px;color:#d8e6ff;margin-top:3px;line-height:1.5}
#wmap .pl.lock{opacity:.55}
#wmap .go{padding:10px 16px;border:none;border-radius:16px;font-weight:900;font-size:16px;font-family:inherit;cursor:pointer;background:linear-gradient(#ffe27a,#f0a020);color:#4a2a00;white-space:nowrap}
#wmap .go:disabled{background:#556;color:#aab;cursor:default}
#wmap .stars{margin-top:12px;text-align:center;font-size:15px;color:#ffe27a}
#wmap .x{display:block;margin:14px auto 0;padding:9px 22px;border-radius:16px;border:2px solid #c9a227;background:transparent;color:#ffe27a;font-weight:bold;font-size:16px;font-family:inherit;cursor:pointer}
@media (max-height:520px){
#wmap .box{width:min(900px,96vw);max-height:94vh;padding:10px 14px;display:grid;grid-template-columns:1fr 1fr;column-gap:10px;align-content:start}
#wmap .box>:not(.pl){grid-column:1/-1}
#wmap h2{font-size:20px}#wmap .sub{margin-bottom:2px;font-size:14px}
#wmap .pl{margin-top:6px;padding:8px 10px;gap:8px}#wmap .pl .ic{font-size:26px}#wmap .pl b{font-size:16.5px}#wmap .pl .d{font-size:13px}
#wmap .go{padding:8px 10px;font-size:14.5px}
#wmap .stars{margin-top:6px;font-size:13.5px}
#wmap .x{position:sticky;bottom:0;margin:6px auto 0;padding:6px 22px;background:#102438f0}
}
`;
document.head.appendChild(css);
const el = document.createElement('div'); el.id = 'wmap'; document.body.appendChild(el);

function open() {
  const f = read('stardust3d-forest-v1'), town = read('stardust3d-progress-v1');
  const v = read('stardust3d-valley');   // 風鳴山谷（2026-12-24）
  const r = read('stardust3d-ruins');   // 星落遺跡（v300）
  const th = read('stardust3d-thunder');   // 雷光高原（v312）
  const sh = read('stardust3d-shore');   // 星砂海岸（v316）
  const shards = (f.frag ? 1 : 0) + (read('stardust3d-meadow').frag ? 1 : 0) + (v.frag ? 1 : 0) + (r.frag ? 1 : 0) + (th.frag ? 1 : 0) + (sh.frag ? 1 : 0);
  const ruinsTxt = `📦 寶箱 ${(r.chests || []).length}/11・⚔ 擊敗 ${r.beaten | 0}・🗿 星核巨像 ${r.boss ? '✔ 已打倒' : '還沒打倒'}・✨ 碎片 ${r.frag ? '1/1' : '0/1'}`;
  const valleyTxt = `📦 寶箱 ${(v.chests || []).length}/11・⚔ 擊敗 ${v.beaten | 0}・🦅 嵐羽鷹王 ${v.boss ? '✔ 已打倒' : '還沒打倒'}・✨ 碎片 ${v.frag ? '1/1' : '0/1'}`;
  const forestTxt = `📦 寶箱 ${(f.chests || []).length}/8・⚔ 擊敗 ${f.beaten | 0}・🦁 星焰獅王 ${f.boss ? '✔ 已打倒' : '還沒打倒'}・✨ 碎片 ${f.frag ? '1/1' : '0/1'}`;
  el.innerHTML = `<div class="box"><h2>🗺️ 冒險地圖</h2><div class="sub">從星落鎮出發，把 7 片星紋碎片找回來吧！</div>
    <div class="pl"><div class="ic">🌾</div><div class="t"><b>晨星草原</b>（北門）<div class="d">風車、湖泊、花海。魔物比較溫和，適合剛開始冒險。</div></div><button class="go" data-go="../晨星草原/">出發 ▶</button></div>
    <div class="pl"><div class="ic">🌲</div><div class="t"><b>迷霧森林</b>（西門）<div class="d">霧裡藏著星焰獅王和一片星紋碎片。<br>${forestTxt}</div></div><button class="go" data-go="../迷霧森林/">出發 ▶</button></div>
    ${true ? `<div class="pl"><div class="ic">⛰️</div><div class="t"><b>風鳴山谷</b>（迷霧森林深處的拱門外）<div class="d">峽谷、吊橋、風車梯田。魔物比草原和森林更強，首領嵐羽鷹王守著第三片星紋碎片。<br>${valleyTxt}</div></div><button class="go" data-go="../風鳴山谷/">出發 ▶</button></div>
    <div class="pl"><div class="ic">🏛️</div><div class="t"><b>星落遺跡</b>（風鳴山谷北邊）<div class="d">古城廢墟、星隕湖、四層的星核神殿。落下的星石還在發光，首領星核巨像坐在神殿頂端，第四片星紋碎片藏在古城的某個角落。<br>${ruinsTxt}</div></div><button class="go" data-go="../星落遺跡/">出發 ▶</button></div>
    <div class="pl"><div class="ic">📚</div><div class="t"><b>石語城</b>（星落遺跡西邊）<div class="d">學者們住的城鎮，沒有魔物。有大圖書館、石語神殿、圖鑑研究所，還有會說話的石頭。</div></div><button class="go" data-go="../石語城/">出發 ▶</button></div>
    <div class="pl"><div class="ic">⚡</div><div class="t"><b>雷光高原</b>（石語城北邊）<div class="d">六角形的岩柱、會存電的水晶、專門接閃電的高塔。繞著最高的天雷柱走上去，看得到整個高原。首領雷霆龍王睡在雷王座上，第五片星紋碎片藏在高高的地方。<br>📦 寶箱 ${(th.chests || []).length}/11・⚔ 擊敗 ${th.beaten | 0}・🐉 雷霆龍王 ${th.boss ? '✔ 已打倒' : '還沒打倒'}・✨ 碎片 ${th.frag ? '1/1' : '0/1'}</div></div><button class="go" data-go="../雷光高原/">出發 ▶</button></div>
    <div class="pl"><div class="ic">🏖️</div><div class="t"><b>星砂海岸</b>（雷光高原東邊）<div class="d">會發光的沙灘、藍潟湖、海盜沉船，還有一座記得潮汐的大鐘。首領星潮鯨皇睡在海皇礁，第六片星紋碎片藏在海的中間。<br>📦 寶箱 ${(sh.chests || []).length}/11・⚔ 擊敗 ${sh.beaten | 0}・🐋 星潮鯨皇 ${sh.boss ? '✔ 已打倒' : '還沒打倒'}・✨ 碎片 ${sh.frag ? '1/1' : '0/1'}</div></div><button class="go" data-go="../星砂海岸/">出發 ▶</button></div>
    <div class="pl"><div class="ic">⚓</div><div class="t"><b>潮汐港</b>（星砂海岸東邊）<div class="d">全世界的船都會來的大港口，沒有魔物。有三座碼頭、航海公會、港口市集，還有一座會轉光的燈塔。</div></div><button class="go" data-go="../潮汐港/">出發 ▶</button></div>`
      : `<div class="pl lock"><div class="ic">⛰️</div><div class="t"><b>風鳴山谷</b><div class="d">三年級・打倒迷霧森林的星焰獅王之後才會出現。</div></div><button class="go" disabled>🔒</button></div>`}
    <div class="stars">✨ 已找回的星紋碎片：${shards} / 7　　📦 星落鎮寶箱：${(town.chests || []).length} / 4　　🔥 星燈火種：${(() => { try { return JSON.parse(localStorage.getItem('stardust3d-shards-v1') || '[]').length; } catch { return 0; } })()} / 7</div>
    <button class="x">留在星落鎮（Esc）</button></div>`;
  el.style.display = 'flex';
}
function close() { el.style.display = 'none'; }
el.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) { if (e.target === el) close(); return; }
  if (b.classList.contains('x')) return close();
  if (b.dataset.go) { const pl = /森林/.test(b.dataset.go) ? 'forest' : /草原/.test(b.dataset.go) ? 'meadow' : /山谷/.test(b.dataset.go) ? 'valley' : /潮汐/.test(b.dataset.go) ? 'harbor' : /星砂/.test(b.dataset.go) ? 'shore' : /雷光/.test(b.dataset.go) ? 'thunder' : /石語/.test(b.dataset.go) ? 'shiyu' : /遺跡/.test(b.dataset.go) ? 'ruins' : 'town'; window.__GO ? window.__GO(b.dataset.go, pl) : (location.href = b.dataset.go); }
});
addEventListener('keydown', e => { if (el.style.display === 'flex' && e.code === 'Escape') { close(); e.stopImmediatePropagation(); } }, true);
window.__WORLDMAP = open;
