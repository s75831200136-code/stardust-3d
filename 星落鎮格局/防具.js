// ════════ 防具：鍛造坊・岩爺的防具鋪 ＝ 買防具、穿上就自動換勇者外觀 ════════
// 星焰劍士有 5 套外觀（布衣＋4 件防具），穿哪一件就換成那一套；其他勇者先只加防禦（專屬外觀之後再做）
// 存檔：stardust3d-armor-v1（自己的 key）；穿著的階級同步寫進選角存檔的 S.armor，讓形態系統認得
// 依賴：window.__G（NPCS、P、getGold、addGold、toast、TICKS）、window.__HEROSEL（S、FORMS、apply、HEROES）
const G = window.__G, H = window.__HEROSEL;
const { NPCS, P, toast, TICKS } = G;

import { ARMORS, ARMOR_KEY } from '../資料/防具資料.js';
const RANK_COLOR = { '稀有': '#5ad0ff', '史詩': '#c07cff', '傳說': '#ffb020', '星神': '#7cf0ff' };
const byId = id => ARMORS.find(a => a.id === id);

// ── 存檔 ──
const KEY = ARMOR_KEY;
let A; try { A = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { A = {}; }
A.owned ||= []; A.worn ||= {};   // worn：{ 勇者id: 防具id }
const saveA = () => { try { localStorage.setItem(KEY, JSON.stringify(A)); } catch {} };
const saveHeroes = () => { try { localStorage.setItem('stardust3d-heroes-v1', JSON.stringify(H.S)); } catch {} };

// 讓形態系統知道「穿上第 i 階防具＝解鎖第 i 套外觀」
H.FORMS.sword.forEach((fm, i) => { if (i > 0) fm.armor = i; });

const cur = () => H.S.cur;
const worn = () => byId(A.worn[cur()]);
const hasLook = () => cur() === 'sword';

// 穿上／脫下：寫入兩邊存檔 → 重新套用勇者（形態系統會換上對應外觀）
function wear(id, quiet) {
  const a = byId(id), h = cur();
  if (a) A.worn[h] = id; else delete A.worn[h];
  H.S.armor[h] = a ? a.tier : 0;
  if (hasLook()) H.S.form[h] = a ? a.tier : 0;
  saveA(); saveHeroes(); H.apply(h);
  if (quiet) return;
  if (!a) toast('🧥 脫下防具，換回旅行布衣');
  else toast(hasLook() ? `🛡 換上「${a.id}」！防禦 +${a.def}%` : `🛡 穿上「${a.id}」，防禦 +${a.def}%（這位勇者的專屬外觀製作中）`);
  renderChip();
}

// ── 介面 ──
const css = document.createElement('style');
css.textContent = `
#armory{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:#0008;z-index:200;font-family:'Microsoft JhengHei','PingFang TC',sans-serif}
#armory .box{width:min(740px,94vw);max-height:88vh;overflow:auto;background:linear-gradient(#3a2a22,#1e1a2a);border:3px solid #c9a227;border-radius:18px;box-shadow:0 10px 40px #000a;color:#fff;padding:18px 20px}
#armory h2{margin:0 0 4px;color:#ffe27a;font-size:24px;letter-spacing:2px}
#armory .say{color:#ffe6c8;font-size:15px;margin-bottom:10px;line-height:1.6}
#armory .gold{float:right;color:#ffe27a;font-weight:bold;font-size:18px}
#armory .row{position:relative;display:flex;align-items:center;gap:12px;background:#ffffff10;border:1px solid var(--rc);border-radius:12px;padding:10px 12px;margin:8px 0;box-shadow:0 0 14px -4px var(--rc),inset 0 0 18px -10px var(--rc)}
#armory .row.worn{background:#ffe27a1c}
#armory .row img{width:84px;height:96px;object-fit:cover;object-position:50% 30%;background:radial-gradient(#ffffff,#d8e4f2);border-radius:12px;flex:none;box-shadow:0 0 12px var(--rc)}
#armory .t{flex:1}
#armory .t b{font-size:20px;letter-spacing:1px;color:#fff6c8}
#armory .rank{display:inline-block;margin-left:8px;padding:1px 8px;border-radius:10px;font-size:12px;font-weight:bold;color:#1a1a2a;background:var(--rc);vertical-align:3px}
#armory .stars{color:var(--rc);font-size:13px;letter-spacing:1px;margin-left:4px;vertical-align:2px}
#armory .lore{font-style:italic;color:#ffeab0;font-size:14.5px;margin-top:4px}
#armory .desc{color:#e6dccf;font-size:13.5px;margin-top:2px}
#armory .row button{flex:none;min-width:110px;padding:10px 14px;border:none;border-radius:24px;font-size:16px;font-weight:bold;cursor:pointer}
#armory .buy{background:linear-gradient(#ffe27a,#f0a020);color:#4a2a00;box-shadow:0 3px 0 #a86a00}
#armory .buy:disabled{background:#556;color:#99a;box-shadow:none;cursor:default}
#armory .eq{background:#2a8ae0;color:#fff;box-shadow:0 3px 0 #155a9a}
#armory .on{background:#3aa05a;color:#fff}
#armory .note{font-size:13px;color:#cfc2b0;text-align:center;margin-top:6px}
#armory .close{display:block;margin:12px auto 0;padding:10px 40px;border:2px solid #c9a227;border-radius:24px;background:transparent;color:#ffe27a;font-size:17px;cursor:pointer}
#armorChip{position:fixed;left:14px;top:182px;z-index:50;padding:5px 12px;border:2px solid #c9a22799;border-radius:16px;background:#16204ad0;color:#fff;font:bold 13.5px 'Microsoft JhengHei',sans-serif;cursor:pointer}
#armorChip b{color:#ffe27a}
`;
document.head.appendChild(css);
const box = document.createElement('div'); box.id = 'armory'; document.body.appendChild(box);
const chipEl = document.createElement('div'); chipEl.id = 'armorChip'; document.body.appendChild(chipEl);
function renderChip() { const a = worn(); chipEl.innerHTML = `🛡 防具：<b>${a ? a.id : (hasLook() ? '旅行布衣' : '未穿戴')}</b>${a ? `　防禦 +${a.def}%` : ''}`; }
chipEl.onclick = () => { const a = worn(); if (!a && !A.owned.length) toast('去鍛造坊找岩爺買防具吧！'); else cycle(); };

let yan = null, isOpen = false;
const LINES = ['鎧甲不是用來好看的……好吧，也是用來好看的。', '每一片甲，我都在星火裡淬了三天三夜！', '穿上去，你就會變成另一個人——更強的那一個。', '金幣不夠就多去練習場跑跑，哈哈哈！'];
function render(msg) {
  const g = G.getGold(), w = A.worn[cur()];
  const who = H.HEROES.find(h => h.id === cur());
  box.innerHTML = `<div class="box"><span class="gold">💰 ${g}</span><h2>🔨 岩爺的防具鋪</h2>
    <div class="say">岩爺：「${msg || LINES[Math.floor(Math.random() * LINES.length)]}」${!msg && yan?.line ? `<br><span style="font-size:13.5px;color:#cfc2b0">${yan.line.replace(/^[^<]*<br>?/, '')}</span>` : ''}</div>
    ${ARMORS.map(a => {
      const has = A.owned.includes(a.id), on = w === a.id;
      const btn = !has ? `<button class="buy" data-buy="${a.id}" ${g < a.price ? 'disabled' : ''}>💰 ${a.price}</button>`
        : `<button class="${on ? 'on' : 'eq'}" data-eq="${a.id}">${on ? '✔ 穿著中' : '穿上'}</button>`;
      return `<div class="row${on ? ' worn' : ''}" style="--rc:${RANK_COLOR[a.rank]}"><img src="../模型/角色/${encodeURIComponent(a.img)}" alt=""><div class="t"><b>🛡 ${a.id}</b><span class="rank">${a.rank}</span><span class="stars">${'★'.repeat(a.stars)}</span><div class="lore">「${a.lore}」</div><div class="desc">${a.desc}</div></div>${btn}</div>`;
    }).join('')}
    <div class="note">${who.icon} 目前勇者：${who.name}${hasLook() ? '　穿上防具，外觀會跟著改變' : '　（這位勇者穿防具只加防禦，專屬外觀製作中）'}　・點「穿著中」可以脫下</div>
    <button class="close">離開（Esc）</button></div>`;
}
box.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) { if (e.target === box) close(); return; }
  if (b.classList.contains('close')) return close();
  if (b.dataset.buy) {
    const a = byId(b.dataset.buy); if (G.getGold() < a.price || A.owned.includes(a.id)) return;
    G.addGold(-a.price); A.owned.push(a.id); saveA(); wear(a.id);
    render(`${a.id}……好！它跟你很配。已經幫你穿上了！`);
  }
  if (b.dataset.eq) { wear(A.worn[cur()] === b.dataset.eq ? null : b.dataset.eq); render(); }
});
function open() { isOpen = true; render(); box.style.display = 'flex'; }
function close() { isOpen = false; box.style.display = 'none'; }
addEventListener('keydown', e => { if (isOpen && e.code === 'Escape') { close(); e.stopImmediatePropagation(); } }, true);
TICKS.push(() => { if (isOpen && yan && Math.hypot(yan.x - P.x, yan.z - P.z) > 6) close(); });

// Q 鍵／🛡 鈕：在「布衣＋已買的防具」之間輪流穿（取代原本的形態切換）
function cycle() {
  const list = [null, ...ARMORS.filter(a => A.owned.includes(a.id)).map(a => a.id)];
  if (list.length < 2) { toast('還沒有防具，去鍛造坊找岩爺吧！'); return; }
  const i = list.indexOf(A.worn[cur()] || null); wear(list[(i + 1) % list.length]);
}
if (window.__FORM) window.__FORM.cycle = cycle;

// ── 接到岩爺身上 ──
(function hook(n = 0) {
  yan = NPCS.find(q => q.name === '鍛造師傅・岩爺');
  if (!yan) { if (n < 50) setTimeout(() => hook(n + 1), 200); return; }
  yan.btn = '🛡 防具'; yan.act = open;
})();

// 換勇者（殿堂進入世界）後，把那位勇者穿著的防具同步回去
const apply0 = H.apply;
H.apply = id => { const a = byId(A.worn[id]); H.S.armor[id] = a ? a.tier : 0; if (id === 'sword') H.S.form[id] = a ? a.tier : 0; apply0(id); renderChip(); };
renderChip();
window.__ARMOR = { ARMORS, A, wear, open, cycle, get worn() { return worn(); } };
