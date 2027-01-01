// ════════ ⏳ 精神時光屋（v449，12/29 yi）：專門刷考題的房間 ════════
// 先選考試範圍，再選對手：六張地圖的首領（用該地圖原本的戰鬥程式，不另外做一份），或「靜心刷題」（考前刷題.js）
// - 題目只出 yi 拍的考卷（考前刷題.js 的 pool／pickQ，分類輪流、錯過的先出）。做法：打首領時把出題引擎的 battle／more 換成考卷題，打完換回來
// - 首領強度跟著勇者等級（普通難度），所以哪一隻都能挑；月蝕獅王要先在黑夜森林打贏過
// - 進來補滿血，離開時還原外面的血量。不算進地圖的「打贏首領」、不掉材料
// - 一頁只載入一張地圖的戰鬥程式；換別張地圖的首領會重開這一頁（記憶體也會清乾淨）
import QE from '../資料/出題引擎.js';
import { pool, pickQ, SCOPE, cram } from '../資料/考前刷題.js';
import { open, shut, good } from '../資料/任務面板.js';
import { go, arrive } from '../資料/過場.js';
import { HERO_LIST, lookOf, switchHero, expMul, xpTag, isNemesis } from '../資料/首領挑戰.js';
import { hpFrac, setHpFrac, getGold, setGold } from '../資料/背包.js';
import * as EM from '../資料/月蝕獅王.js';
import { make as makeRush } from './首領連戰.js';

const KEY = 'stardust3d-chamber-v1', HK = 'stardust3d-heroes-v1', PLAN = 'stardust3d-chamber-go', BACK = 'stardust3d-chamber-back';
const rd = (k, s = localStorage) => { try { return JSON.parse(s.getItem(k)) || {}; } catch { return {}; } };
const S = rd(KEY); S.win ||= {};   // { n 修煉幾年, win:{首領:打贏幾次}, scope, foe }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const WIN = { e: 50, g: 60 }, TRY = { e: 2, g: 1 };   // 打贏固定；沒打贏：每答對一題
const FOES = [['古樹守衛', '晨星草原'], ['星焰獅王', '迷霧森林'], ['嵐羽鷹王', '風鳴山谷'], ['星核巨像', '星落遺跡'], ['雷霆龍王', '雷光高原'], ['星潮鯨皇', '星砂海岸'], [EM.NAME, '迷霧森林']];
const LOAD = { 晨星草原: () => import('../晨星草原/戰鬥.js'), 迷霧森林: () => import('../迷霧森林/戰鬥.js'), 風鳴山谷: () => import('../風鳴山谷/戰鬥.js'), 星落遺跡: () => import('../星落遺跡/戰鬥.js'), 雷光高原: () => import('../雷光高原/戰鬥.js'), 星砂海岸: () => import('../星砂海岸/戰鬥.js') };
const night = /[?&]night/.test(location.search), locked = n => n === EM.NAME && !EM.winN();

// ── 勇者：等級、經驗、金幣跟其他地圖同一份存檔 ──
const HERO = window.__HERO = { lv: 1, exp: 0, gold: getGold(), hp: null }, need = lv => 12 + lv * 8, cur = () => rd(HK).cur || 'sword';
const readHero = () => { const p = rd(HK).lv?.[cur()]; HERO.lv = Math.max(1, p?.lv | 0); HERO.exp = Math.max(0, p?.exp | 0); }; readHero();
function pay(e, g) {   // 回傳升了幾級
  const lv0 = HERO.lv; HERO.exp += e; while (HERO.exp >= need(HERO.lv)) { HERO.exp -= need(HERO.lv); HERO.lv++; }
  const h = rd(HK); h.lv ||= {}; h.lv[h.cur || 'sword'] = { lv: HERO.lv, exp: HERO.exp }; try { localStorage.setItem(HK, JSON.stringify(h)); } catch {}
  HERO.gold = Math.max(0, HERO.gold + g); setGold(HERO.gold); return HERO.lv - lv0;
}
// 外面的血量：進來時記下，離開時還原（戰鬥程式每秒會把血量寫回存檔）
let outside = hpFrac(); const full = () => { HERO.hp = null; setHpFrac(1); };
addEventListener('pagehide', () => setHpFrac(outside)); addEventListener('pageshow', e => { if (e.persisted) { outside = hpFrac(); full(); } }); full();

// ── 音樂：房間一首、戰鬥一首、勝利一段（iPad 要在手指點的那一下才能開始播）──
const MU = 'starfall3d-muted', bt = document.getElementById('bgmBtn'), au = {}, SRC = { room: ['星落鎮_歸鄉', 0.35, true], fight: ['戰鬥_Heavenly Strike', 0.5, true], win: ['戰鬥_勝利', 0.6, false] };
let track = 'room', touched = false; const muted = () => localStorage.getItem(MU) === '1';
const mk = k => au[k] ||= Object.assign(new Audio(`../音樂/${encodeURIComponent(SRC[k][0])}.mp3`), { volume: SRC[k][1], loop: SRC[k][2] });
const want = () => { for (const k in au) if (k !== track) au[k].pause(); if (!touched) return; const a = mk(track); if (muted() || document.hidden) return a.pause(); if (a.paused && !(track === 'win' && a.ended)) a.play().catch(() => {}); };
const play = k => { if (track !== k) { track = k; mk(k).currentTime = 0; } want(); };
window.__BGM_WIN = () => play('win'); const sync = () => { bt.textContent = muted() ? '🔇' : '🔊'; }; sync();
bt.onclick = () => { localStorage.setItem(MU, muted() ? '0' : '1'); sync(); want(); };
for (const t of ['pointerdown', 'touchend', 'click']) addEventListener(t, () => { touched = true; want(); }, true); document.addEventListener('visibilitychange', want);

// ── 打首領：題目換成考卷題 ──
const strip = q => { const { dl, challenge, ...x } = q; return x; };
async function fight(foe, scope, R) {   // R＝首領連戰的這一關（首領連戰.js）：血量接著上一關、獎勵自己算；沒有就是一般修煉
  const [name, map] = FOES.find(f => f[0] === foe), L = await pool(), f = SCOPE.find(s => s[0] === scope)[3]; let A = L.filter(f); if (!A.length) { scope = 'exam'; A = L; }
  if (window.BATTLE && fight.map !== map || (name === EM.NAME) !== night) { sessionStorage.setItem(PLAN, JSON.stringify(R ? { rush: 1 } : { foe, scope })); full(); location.href = name === EM.NAME ? './?night=1' : './'; return new Promise(() => {}); }
  busy(true, `${name}正在趕來……`);
  for (let i = 0; !window.BATTLE; i++) try { await (i ? import(`../${map}/戰鬥.js?r=${i}`) : LOAD[map]()); if (!window.BATTLE) throw new Error('戰鬥程式沒有準備好'); } catch (e) { console.warn('時光屋：戰鬥程式', e); if (i >= 1) { busy(false); return note('📡 網路不穩', '首領的資料還沒下載好，沒有扣任何東西。<br>連上網路再試一次！'); } await new Promise(r => setTimeout(r, 900)); }
  fight.map = map; full(); if (R) setHpFrac(R.hp); HERO.gold = getGold();
  // 出題：範圍裡的先出，不夠的用其他考試題補；一場裡同一題不重複
  const used = new Set(R?.used), take = n => { const a = pickQ(A.filter(q => !used.has(q.id)), n, scope); a.forEach(q => used.add(q.id)); if (a.length < n) { const b = pickQ(L.filter(q => !used.has(q.id)), n - a.length, 'exam'); b.forEach(q => used.add(q.id)); a.push(...b); } if (a.length < n) { used.clear(); a.push(...pickQ(L, n - a.length, 'exam')); } return a.map(strip); };
  const old = { battle: QE.battle, more: QE.more, record: QE.record, settings: QE.settings, subjOn: QE.subjOn }, T = [], t0 = Date.now();
  QE.battle = async ({ n }) => take(n); QE.more = async n => take(n);
  QE.settings = () => ({ ...old.settings(), subj: { english: 100, chinese: 0, math: 0 } }); QE.subjOn = k => k === 'english';   // 這一場全部是英文 → 首領的強項弱點、血量照全英文算
  QE.record = (q, ok, ms, src, ...x) => { T.push([q, ok]); return old.record(q, ok, ms, R?.src || `時光屋・${name}`, ...x); };
  const k = expMul(), lv = Math.max(1, HERO.lv); let r = 'off', left = 1;
  try {
    document.getElementById('btitle').textContent = R?.title || `時光屋對決！Lv${lv} ${name}`; document.getElementById('bfirst').textContent = R?.sub || '考試範圍大挑戰'; document.body.classList.add('fight'); document.getElementById('battle').style.display = 'flex'; play('fight');
    r = await window.BATTLE.run({ type: name, lv, lv0: Math.min(12, lv), boss: true, first: false, why: '', reward: R?.reward || `⭐ EXP +${WIN.e * k}${xpTag()}　💰 +${WIN.g}　⏳ 時光屋再戰` }); left = hpFrac();
  } catch (e) { console.error('時光屋：戰鬥', e); r = 'off'; } finally { Object.assign(QE, old); document.getElementById('battle').style.display = 'none'; document.body.classList.remove('fight'); play('room'); busy(false); }
  if (R) { const luck = Math.max(0, (HERO.gold | 0) - getGold()); HERO.gold = getGold(); full(); return { r, T, hp: left, luck }; }
  const right = T.filter(x => x[1]).length; if (r === 'off' || !T.length) { full(); draw(); return note('先休息一下', '這次沒有打完，沒有扣任何東西。'); }
  const luck = Math.max(0, (HERO.gold | 0) - getGold()); HERO.gold = getGold();   // 幸運能力多撿到的
  const e = (r === 'win' ? WIN.e : right * TRY.e) * k, g = r === 'win' ? WIN.g : right * TRY.g, up = pay(e, g + luck);
  S.n = (S.n | 0) + 1; if (r === 'win') S.win[name] = (S.win[name] | 0) + 1; save(); full(); draw(); if (up) good();
  const bad = [...new Map(T.filter(x => !x[1]).map(([q]) => [q.id, q])).values()], min = Math.max(1, Math.round((Date.now() - t0) / 6e4));
  return new Promise(res => { let v = 0; const b = open(r === 'win' ? `🏆 打贏${name}了！` : '⏳ 又修煉了一年！', { page: `修煉第 ${S.n} 年`, leave: '回時光屋', key: x => { if (x === 'Enter') b.querySelector('.go').click(); }, shutCb: () => res(v) });
    b.innerHTML = `<div class="q">答對 <b>${right} / ${T.length}</b> 題<br>得到 <b>⭐ EXP +${e}</b>${k > 1 ? xpTag() : ''}　<b>💰 +${g + luck}</b>${up ? `<br>🎉 升到 <b>Lv${HERO.lv}</b>！` : ''}<br><small>屋子裡過了一年，外面只過了 ${min} 分鐘</small></div>
      ${bad.length ? `<div class="cr-w">再看一次，下次先考這幾題：${bad.map(q => `<div>・${/_{2,}/.test(q.q) ? esc(q.q).replace(/_{2,}/, `<b>${esc(q.answer)}</b>`) : `${esc(q.q)} → <b>${esc(q.answer)}</b>`}</div>`).join('')}</div>` : '<div class="msg">🎉 一題都沒有錯！</div>'}
      <div class="ft" style="margin-top:10px"><button class="go">再打一場 ▶</button></div>`; b.querySelector('.go').onclick = () => { v = 1; shut(); }; }).then(v => v && fight(foe, scope));
}

// ── 畫面 ──
const room = document.getElementById('room'), PIC = n => `../模型/圖鑑/${encodeURIComponent(n)}.webp`, HP = (id, s) => `../模型/角色/立像/${encodeURIComponent(HERO_LIST.find(h => h[0] === id)[2] + (lookOf(id, s).i + 1))}.webp`;
const CLOCK = `<svg class="clock" viewBox="0 0 400 400" aria-hidden="true"><g fill="none" stroke="#5f7ec4"><circle cx="200" cy="200" r="190" stroke-width="5"/><circle cx="200" cy="200" r="176" stroke-width="1.5"/><circle cx="200" cy="200" r="112" stroke-width="1.5" stroke-dasharray="3 7"/>${Array.from({ length: 60 }, (_, i) => `<path d="M200 ${i % 5 ? 28 : 26}V${i % 5 ? 35 : 48}" stroke-width="${i % 5 ? 1.5 : 5}" transform="rotate(${i * 6} 200 200)"/>`).join('')}</g><g stroke="#c9922a" stroke-linecap="round"><path class="h" d="M200 216V108" stroke-width="9"/><path class="m" d="M200 224V58" stroke-width="5"/></g><circle cx="200" cy="200" r="10" fill="#c9922a"/></svg>`;
let P = [], ready = false, lock = false, scope = S.scope || 'exam', foe = S.foe || '古樹守衛';
const busy = (on, t) => { lock = on; const b = room.querySelector('.go'); if (b) { b.disabled = on; if (t) b.textContent = t; } if (!on) draw(); };
const note = (t, h) => new Promise(r => { const b = open(t, { leave: '關閉', shutCb: r }); b.innerHTML = `<div class="q">${h}</div><div class="ft" style="margin-top:12px"><button class="go">好 ▶</button></div>`; b.querySelector('.go').onclick = shut; });
function draw() {
  const s = rd(HK), id = cur(), on = QE.subjOn('english'), kn = q => (QE.data().q[q.id]?.box | 0) > 0; if (locked(foe)) foe = '古樹守衛'; if (!SCOPE.some(x => x[0] === scope)) scope = 'exam';
  const G = SCOPE.map(([k, ic, n, f]) => { const a = P.filter(f); return { k, ic, n, a: a.length, l: a.filter(kn).length }; }); if (P.length && !G.find(x => x.k === scope).a) scope = 'exam';
  const tip = foe === 'calm' ? '不用戰鬥，安靜地一題一題練。答錯會看到規則，最後再考一次。每答對一題 ⭐ EXP +2，每天前 5 回合有金幣。' : `${isNemesis(foe, id) ? '🎯 你是牠的剋星，傷害更高！<br>' : ''}打贏 ⭐ EXP +${WIN.e * expMul()}、💰 +${WIN.g}。沒打贏，答對的題目也有經驗和金幣。`;
  room.innerHTML = `${CLOCK}<div class="hd"><h1>⏳ 精神時光屋</h1><div class="st">⭐ Lv${HERO.lv}　EXP ${HERO.exp}/${need(HERO.lv)}　💰 ${getGold()}</div>${ready && on && P.length ? `<button class="ru">👑 首領連戰${RU.going ? '<small>繼續打</small>' : ''}</button>` : ''}<button class="out">離開</button></div><div class="bd">
    <div class="me"><img class="big" alt="" src="${HP(id, s)}"><div class="yr">已經修煉 <b>${S.n | 0}</b> 年<br>考試題學會 <b>${P.filter(kn).length}</b>／${P.length}</div><div class="hs">${HERO_LIST.map(h => `<button data-h="${h[0]}" class="${h[0] === id ? 'on' : ''}" aria-label="${h[1]}"><img alt="" src="${HP(h[0], s)}"></button>`).join('')}</div></div>
    <div class="rt">${!ready ? '<div class="no">時間正在變慢……</div>' : !on ? '<div class="no">考試題都是英文，家長設定裡的英文是 0%。<br>請爸爸媽媽打開英文再來修煉。</div>' : !P.length ? '<div class="no">📡 英文題庫尚未下載，請連網後再試<br><button class="go" data-re>🔄 再試一次</button></div>' : `
      <h2>① 選考試範圍</h2><div class="g sc">${G.map(x => `<button data-s="${x.k}" class="${x.k === scope ? 'on' : ''}" ${x.a ? '' : 'disabled'}>${x.ic} ${x.n}<small>${x.k === 'miss' ? (x.a ? `${x.a} 題等你打敗` : '沒有錯題，好棒！') : `學會 ${x.l}／${x.a}`}</small>${x.k === 'miss' ? '' : `<span class="bar"><i style="width:${x.a ? Math.round(x.l / x.a * 100) : 0}%"></i></span>`}</button>`).join('')}</div>
      <h2>② 選對手</h2><div class="g bs">${FOES.map(([n]) => `<button data-f="${n}" class="${n === foe ? 'on' : ''}" ${locked(n) ? 'disabled' : ''}><span class="pi" style="background-image:url('${PIC(n)}')${locked(n) ? ';filter:brightness(0) opacity(.4)' : ''}"></span>${locked(n) ? '🔒 ' : ''}${n}<small>${locked(n) ? '先在黑夜森林打贏牠' : S.win[n] ? `🏆 打贏 ${S.win[n]} 次` : '來挑戰吧'}</small></button>`).join('')}<button data-f="calm" class="${foe === 'calm' ? 'on' : ''}"><span class="pi bk">📖</span>靜心刷題<small>不用戰鬥</small></button></div>
      <div class="ft"><div class="tip">${tip}</div><button class="go" data-go ${lock ? 'disabled' : ''}>開始修煉 ▶</button></div>`}</div></div>`;
  const $ = (q, f) => room.querySelectorAll(q).forEach(e => { e.onclick = () => { if (!lock) f(e); }; });
  $('.out', () => { const [u, p] = rd(BACK, sessionStorage).u || ['../星落鎮格局/?from=chamber', 'town']; go(u, p); });
  $('.ru', () => RU.menu()); $('[data-s]', e => { scope = S.scope = e.dataset.s; save(); draw(); }); $('[data-f]', e => { foe = S.foe = e.dataset.f; save(); draw(); }); $('[data-re]', () => { QE.again(); load(); });
  $('[data-h]', async e => { if (e.dataset.h === cur()) return; lock = true; try { await switchHero(e.dataset.h, HERO); } finally { lock = false; full(); draw(); } });
  $('[data-go]', () => foe === 'calm' ? calm() : start(foe, scope));
}
const start = (f, s) => fight(f, s).catch(e => { console.error('時光屋', e); busy(false); return note('先休息一下', '這次沒有打開，沒有扣任何東西。再試一次！'); });
async function calm() { lock = true; try { await cram({ scope, gold: n => pay(0, n), exp: ok => { S.n = (S.n | 0) + 1; save(); const e = ok * TRY.e * expMul(), up = pay(e, 0); return `⭐ EXP +${e}${up ? `，升到 Lv${HERO.lv}` : ''}`; } }); } finally { lock = false; draw(); } }
async function load() { try { P = await pool(); } catch (e) { console.warn('時光屋：題庫', e); P = []; } ready = true; draw(); }

const RU = makeRush({ pay, esc, note, pic: PIC, find: id => P.find(q => q.id === id), done: () => { full(); draw(); }, fight: (...a) => fight(...a).catch(e => { console.error('首領連戰', e); busy(false); return null; }) });
draw(); if (rd(PLAN, sessionStorage).rush && RU.ready) RU.cover(); else arrive('chamber'); await load();
const plan = rd(PLAN, sessionStorage); sessionStorage.removeItem(PLAN); if (plan.rush && P.length && QE.subjOn('english') && RU.ready) RU.stage(); else if (document.getElementById('ruCov')?.remove(), plan.foe && P.length && QE.subjOn('english') && !locked(plan.foe)) { foe = plan.foe; scope = plan.scope; draw(); start(foe, scope); }
// 戰鬥結算的按鈕寫的是「回到森林」之類的 → 改成時光屋
new MutationObserver(() => { const b = document.querySelector('#bt-result .bt-go'); if (b && /^回到/.test(b.textContent) && !/時光屋/.test(b.textContent)) b.textContent = '回到時光屋 ▶'; }).observe(document.body, { childList: true, subtree: true });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('../sw.js', { scope: '../' }).catch(() => {});
window.__CH = { S, HERO, fight, load, pay, RU };   // 測試用
