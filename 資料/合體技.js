// ════════ 🤝 合體技（v426）：兩位勇者一起放的大招。六張野外地圖的首領戰和月蝕獅王（v448）用；鏡之湖是和自己對決，不用════════
// 學會：兩位都 15 級 → 默契試煉 10 題，第一次就答對 8 題（沒過可以馬上再試）
// 使用：能量集滿 → 「✨ 必殺技」選招畫面多一張合體技，一場和必殺技二選一、只能用一次
//   第 1 題答對：照常攻擊，夥伴進場；第 2 題答對：放出合體技；任一題答錯：取消、能量歸零、照一般答錯受傷
// 傷害固定＝普通攻擊 × 6：不附加狀態，連擊、弱點、挑戰題、月蝕獅王的滿月也不再加成。放在「首領 1/3 血先變身」的規則裡面算
import { lookOf, HERO_LIST } from './首領挑戰.js';

export const DUOS = [
  { id: 'galaxy', who: ['sword', 'mage'], name: '雙星・銀河破曉斬', sub: '法師鋪開整片星空，勇者踩著星星衝上去，一劍劈開銀河', col: 0xb48cff, vid: '合體_銀河破曉斬', mult: 6, hits: 3, n: 1, bg: '#1c3f9c,#5a2aa8 60%,#a0701a' },
  { id: 'lava', who: ['knight', 'berserker'], name: '熔岩・鐵壁炎隕', sub: '騎士用盾牌把鬥士彈上天空，鬥士帶著火流星砸下來', col: 0xff8a3a, vid: '合體_鐵壁炎隕', mult: 6, hits: 3, n: 2, bg: '#1f4a8a,#a02a1a 55%,#d07a10', vc: '#ff5a1a' },
  { id: 'moon', who: ['assassin', 'archer'], name: '月風・千影穿月箭', sub: '刺客化成影子躲進箭裡，弓手一箭射穿月光', col: 0xa8f0d8, vid: '合體_千影穿月箭', mult: 6, hits: 3, n: 3, bg: '#3a2a86,#2a6a8a 50%,#1f8a5a', vc: '#5ad8c0' }];
const KEY = 'stardust3d-combo-v1', HK = 'stardust3d-heroes-v1', NEED_LV = 15, QN = 10, PASS = 8;   // v437（12/28 yi：提高門檻）10 級→15 級、5 題對 4→10 題對 8；學會的不收回
const rd = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } }, put = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
const PIC = { sword: '晨', mage: '法師', knight: '騎士', assassin: '刺客', archer: '弓手', berserker: '鬥士' };
const fullName = id => HERO_LIST.find(h => h[0] === id)[1], short = id => fullName(id).split('・')[0];
const cur = S => HERO_LIST.some(h => h[0] === S.cur) ? S.cur : 'sword';
export const lvOf = (id, S = rd(HK)) => Math.max(1, S.lv?.[id]?.lv | 0, id === cur(S) ? window.__HERO?.lv | 0 : 0);
export const duoOf = id => DUOS.find(d => d.who.includes(id)) || null;
export const mateOf = (d, id) => d.who.find(x => x !== id);
export const learned = d => !!rd(KEY).got?.[d.id];
export const ready = (d, S = rd(HK)) => d.who.every(id => lvOf(id, S) >= NEED_LV);   // 兩位都到 NEED_LV 級
export const img = (id, S = rd(HK)) => new URL(`../模型/角色/立像/${encodeURIComponent(PIC[id] + (lookOf(id, S).i + 1))}.webp`, import.meta.url).href;

const CSS = `
.bt-duo{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;box-sizing:border-box;margin-top:10px;padding:8px 14px;border-radius:16px;border:3px solid #ffe27a;background:linear-gradient(90deg,var(--dg));color:#fff;font:bold 19px "Microsoft JhengHei","PingFang TC",sans-serif;cursor:pointer;box-shadow:0 0 18px #b48cff99;text-align:left;touch-action:manipulation}
#battle .bt-duo{margin:12px 0 0}.bt-duo img{height:74px;width:56px;object-fit:contain;flex:none}.bt-duo small{display:block;font-size:16px;font-weight:normal;color:#e6dcff;line-height:1.4}.bt-duo em{font-style:normal;color:#ffe27a}
.bt-duono{margin-top:8px;padding:7px 14px;border-radius:12px;border:1px dashed #8a93b8;color:#cfe0ff;font-size:16px;text-align:center;line-height:1.45}
.bt-ultnote.duo{border-color:#ffe27a;background:linear-gradient(90deg,#1c3f9ccc,#5a2aa8cc)}
@media (max-height:520px),(max-width:600px){.bt-duo{font-size:15px;padding:4px 8px}#battle .bt-duo{margin:6px 0 0}.bt-duo img{height:44px;width:34px}.bt-duo small,.bt-duono{font-size:13px}.bt-duono{padding:4px 8px;margin-top:5px}}
#duoVid{position:fixed;inset:0;z-index:210;background:#000;display:none;cursor:pointer}#duoVid video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
@media (max-aspect-ratio:1/1){#duoVid.on video{animation:duoPan 2.6s ease-in-out both}}@keyframes duoPan{0%,22%{object-position:20% 50%}50%,72%{object-position:82% 50%}100%{object-position:50% 50%}}
#duoVid b{position:absolute;left:0;right:0;bottom:9%;text-align:center;color:#ffe27a;font:italic 900 clamp(28px,5vw,52px) "Microsoft JhengHei","PingFang TC",sans-serif;letter-spacing:4px;text-shadow:0 0 18px var(--dv,#6a4aff),0 3px 10px #000}#duoVid small{position:absolute;left:0;right:0;bottom:4%;text-align:center;color:#fffc;font:14px "Microsoft JhengHei",sans-serif;text-shadow:0 2px 6px #000}
#duoTip{position:fixed;left:50%;top:14%;transform:translateX(-50%);z-index:60;width:min(620px,92vw);box-sizing:border-box;padding:14px 20px;border-radius:20px;border:3px solid #ffe27a;background:linear-gradient(#26356e,#1a1240);color:#fff;font:bold 20px/1.5 "Microsoft JhengHei","PingFang TC",sans-serif;text-align:center;box-shadow:0 8px 30px #000a}
#duoTip b{color:#ffe27a;font-size:24px}#duoTip img{height:104px;margin:2px 8px}#duoTip button{min-height:50px;margin:8px 6px 0;padding:8px 26px;border-radius:25px;border:none;background:linear-gradient(#ffe27a,#f0a020);color:#4a2a00;font:bold 20px "Microsoft JhengHei",sans-serif;touch-action:manipulation}#duoTip button.b{background:#ffffff22;color:#ffe27a;border:2px solid #c9a227}
#qPan .duoP{display:flex;justify-content:center;align-items:flex-end;gap:14px}#qPan .duoP img{height:min(190px,26vh)}#qPan .duoP i{font-style:normal;font-size:40px;align-self:center}
#book .duoB img{height:92px}#book .duoB{display:flex;gap:4px;flex:none}`;
export const css = () => { if (document.getElementById('duoCss')) return; const s = document.createElement('style'); s.id = 'duoCss'; s.textContent = CSS; document.head.appendChild(s); };

const gap = (id, S) => { const n = NEED_LV - lvOf(id, S); return n > 0 ? `${short(id)}再升 ${n} 級` : ''; };   // 還差幾級
// ── 選招畫面的那張卡（必殺技.js 的 pickUlt 用）；stage＝戰鬥舞台的 duo（首領戰才有）──
export function card(id) {
  css(); const d = duoOf(id), S = rd(HK);
  if (!d) return { html: `<div class="bt-duono">🤝 合體技：${short(id)}還沒有默契夥伴</div>` };
  if (learned(d)) return { d, html: `<button class="bt-duo" data-duo style="--dg:${d.bg}"><img alt="" src="${img(d.who[0], S)}"><span>🤝 合體技・<em>${d.name}</em><small>和${short(mateOf(d, id))}一起！連續答對 2 題就放出來，答錯會消失</small></span><img alt="" src="${img(d.who[1], S)}"></button>` };
  return { html: `<div class="bt-duono">🤝 合體技：${ready(d, S) ? `和${short(mateOf(d, id))}的默契試煉開放了！打開「冒險手冊 → 合體技」` : `${d.who.map(x => gap(x, S)).filter(Boolean).join('、')}，就能做默契試煉，學會「${d.name}」`}</div>` };
}
// 選了合體技：這時才開始載夥伴和影片
export function begin(d, id, stage) {
  const p = { name: d.name, sub: d.sub, mult: d.mult, hits: d.hits, duo: d, step: 1, stage, vid: null };
  fetch(vidURL(d)).then(r => r.ok ? r.blob() : null).then(b => { p.vid = b; }).catch(() => {});
  stage.load(d, id); return p;
}
export const note = p => p.step === 1 ? `🤝 <b>${p.name}</b>　連續答對 2 題！現在是<b>第 1 題</b>，答對夥伴就進場` : `🤝 夥伴到了！<b>再答對這一題</b>，就放出<b>${p.name}</b>`;
export async function enter(B) { const p = B.ulting; if (p?.duo && p.step === 2 && !p.in && B.hp > 0) { p.in = 1; try { await p.stage.enter(); } catch (e) { console.warn('夥伴進場', e); } } }
// 放出合體技：影片 → 3D 出手 → 扣血。夥伴或動作沒載到（斷線）就用勇者原本的 3D 必殺演出，傷害照算
export async function cast({ pick, PANEL, STAGE, dealer }) {
  const d = pick.duo; PANEL.innerHTML = `<div class="bt-q" style="text-align:center;color:#ffe27a">🤝 ${d.name}！<br><small style="font-size:16px;color:#dfe8ff">${d.sub}</small></div>`;
  if (!pick.vid) for (let i = 0; i < 20 && !pick.vid; i++) await new Promise(r => setTimeout(r, 100));   // 影片最多再等 2 秒
  if (pick.vid) await play(pick.vid, d.name); pick.vid = null;
  let n = 0; const hit = dealer(d.mult, d.hits, '#ffe27a'), on = () => { if (n < d.hits) { n++; hit(); } };
  const ok = await pick.stage.show(on, d).catch(e => { console.warn('合體技演出', e); return n > 0; });
  if (!ok) await STAGE.skill(0, on, 1).catch(e => console.warn('合體技備用演出', e));
  while (n < d.hits) on(); await new Promise(r => setTimeout(r, 200));
}

// ── 全畫面影片：播完／點一下／3 秒沒動靜／逾時都會繼續，絕不卡住 ──
const vidURL = d => new URL(`../模型/晨星草原/戰鬥/${encodeURIComponent(d.vid)}.mp4`, import.meta.url).href;
let vb = null;
export function play(blob, title) {
  css(); if (!vb) { vb = document.createElement('div'); vb.id = 'duoVid'; vb.innerHTML = '<video playsinline webkit-playsinline preload="auto"></video><b></b><small>點畫面可以跳過</small>'; document.body.appendChild(vb); }
  return new Promise(res => { const v = vb.querySelector('video'), u = URL.createObjectURL(blob); let done = false;
    const fin = () => { if (done) return; done = true; vb.style.display = 'none'; vb.classList.remove('on'); try { v.onended = v.onerror = null; v.pause(); v.removeAttribute('src'); v.load(); } catch {} URL.revokeObjectURL(u); res(); };
    vb.querySelector('b').textContent = title; vb.style.setProperty('--dv', DUOS.find(d => d.name === title)?.vc || '#6a4aff'); vb.style.display = 'block'; vb.onclick = fin; v.onended = v.onerror = fin; v.muted = localStorage.getItem('starfall3d-muted') === '1'; v.onplaying = () => vb.classList.add('on'); v.src = u;
    v.play().catch(() => { if (done) return; v.muted = true; v.play().catch(fin); });
    setTimeout(() => { if (!done && !(v.currentTime > 0)) fin(); }, 3000); setTimeout(fin, 8500); });
}

// ── 默契試煉（冒險手冊 → 合體技；哪張地圖都能做，不用打怪、不會扣血）──
export const pauseFn = () => window.__TRAIN?.pause || window.__PAUSE || null;
let busy = false;
export async function trial(d = DUOS[0]) {
  const pause = pauseFn(); if (busy || !pause || !ready(d) || learned(d)) return; busy = true;
  try {
    css(); const [UI, TQ] = await Promise.all([import('./任務面板.js'), import('./交任務答題.js')]), S = rd(HK), pics = `<div class="duoP"><img alt="" src="${img(d.who[0], S)}"><i>🤝</i><img alt="" src="${img(d.who[1], S)}"></div>`, id = `duo-${d.id}`;
    const show = (title, html, btn, leave = '先離開') => new Promise(r => { let ok = false; const b = UI.open(title, { pause, leave, key: k => { if (k === 'Enter') b.querySelector('.go').click(); }, shutCb: () => r(ok) }); b.innerHTML = `${html}<div class="ft" style="margin-top:10px"><button class="go">${btn}</button></div>`; b.querySelector('.go').onclick = () => { ok = true; UI.shut(); }; });
    if (TQ.load()[id]?.qs?.length === 5) { const a = TQ.load(); delete a[id]; try { localStorage.setItem('stardust3d-turnin-v1', JSON.stringify(a)); } catch {} }   // v437 以前做到一半的 5 題試煉：照新規則重來
    const old = TQ.load()[id];
    if (!await show('🤝 默契試煉', `${pics}<div class="q"><b>${short(d.who[0])}</b>和<b>${short(d.who[1])}</b>要一起練合體技了！<br>一共 ${QN} 題，第一次就答對 <b>${PASS} 題</b>就學會「<b>${d.name}</b>」。<br>不會扣血，沒過也能馬上再試！</div>`, old?.i ? `接著答 ▶ 第 ${old.i + 1} 題` : '開始試煉 ▶')) return;
    for (;;) {
      const o = { n: QN, title: '🤝 默契試煉', name: '默契試煉', pause, src: '默契試煉', sub: `第一次就答對 ${PASS} 題，就能學會合體技`, done: '看結果 ▶' };
      let r = await TQ.quizRun(id, { ...o, six: true }); if (r.ok && !r.total) r = await TQ.quizRun(id, o);
      if (!r.ok) return;
      if (!r.total) { await show('🤝 默契試煉', '<div class="q">題庫還沒準備好，等一下再來試試看。</div>', '好！', '關閉'); return; }
      const need = Math.min(PASS, Math.ceil(r.total * PASS / QN));
      if (r.first >= need) { const s = rd(KEY); (s.got ||= {})[d.id] = Date.now(); put(s);
        const vid = await fetch(vidURL(d)).then(x => x.ok ? x.blob() : null).catch(() => null); if (vid) { pause(true); await play(vid, d.name); pause(false); }
        await show('🎉 學會合體技了！', `${pics}<div class="q">答對 <b>${r.first} / ${r.total}</b> 題，默契滿分！<br>學會了「<b>${d.name}</b>」<br><small style="font-size:18px">打首領時，能量集滿後按「✨ 必殺技」，就能選合體技。<br>一場只能選一種：必殺技，或是合體技。</small></div>`, '太棒了！', '關閉'); return; }
      if (!await show('🤝 差一點點！', `${pics}<div class="q">第一次答對 <b>${r.first} / ${r.total}</b> 題，要 ${need} 題才會有默契。<br>再試一次，題目會換新的！</div>`, '再試一次 ▶')) return;
    }
  } finally { busy = false; }
}

// ── 冒險手冊的一頁 ──
export function page() {
  css(); const S = rd(HK), can = !!pauseFn();
  return `<div class="sum">🤝 合體技：兩位勇者一起放的大招，打首領時用，<b>月蝕獅王也可以</b>。連續答對 2 題就放出來！（鏡之湖是和自己對決，夥伴不能幫忙）</div>` + DUOS.map(d => { const got = learned(d), ok = ready(d, S);
    return `<div class="q"><div class="duoB">${d.who.map(id => `<img alt="" src="${img(id, S)}">`).join('')}</div><div class="n"><b>${d.name}</b><small>${d.sub}</small><small>${got ? '✔ 學會了！首領戰能量集滿，按「✨ 必殺技」就能選。一場和必殺技二選一' : `${d.who.map(id => `${short(id)} Lv${lvOf(id, S)}${lvOf(id, S) >= NEED_LV ? ' ✔' : `（再升 ${NEED_LV - lvOf(id, S)} 級）`}`).join('・')}${ok ? `・默契試煉：${QN} 題答對 ${PASS} 題` : `・兩位都到 ${NEED_LV} 級，就能做默契試煉`}`}</small>${ok && !got && !can ? '<small>這裡不能做試煉，回到城鎮或白天的地圖再打開這一頁</small>' : ''}</div>${got ? `<button class="tab on" style="flex:none;padding:11px 16px" data-dv="${d.id}">▶ 看影片</button>` : ok && can ? `<button class="tab on" style="flex:none;padding:11px 20px" data-dt="${d.id}">開始試煉 ▶</button>` : `<span class="tag t-none">${ok ? '可以試煉' : '還沒開放'}</span>`}</div>`; }).join('')
    + (HERO_LIST.every(h => duoOf(h[0])) ? '' : `<div class="q"><div class="n"><b>其他勇者</b><small>${HERO_LIST.filter(h => !duoOf(h[0])).map(h => short(h[0])).join('、')}還沒有默契夥伴</small></div></div>`);
}
export function wire(root, close) {
  root.querySelectorAll('[data-dt]').forEach(b => b.onclick = () => { close(); trial(DUOS.find(d => d.id === b.dataset.dt)); });
  root.querySelectorAll('[data-dv]').forEach(b => b.onclick = async () => { const d = DUOS.find(x => x.id === b.dataset.dv), v = await fetch(vidURL(d)).then(r => r.ok ? r.blob() : null).catch(() => null); if (v) play(v, d.name); else b.textContent = '連上網路才能看'; });
}
export const hasNew = () => { const s = rd(KEY); return DUOS.some(d => !s.got?.[d.id] && !((s.page?.[d.id] | 0) >= NEED_LV) && ready(d)); };   // 手冊上的紅點
export function known() { const s = rd(KEY); s.page ||= {}; DUOS.forEach(d => { if (ready(d)) s.page[d.id] = NEED_LV; }); put(s); }

// ── 條件到了：跳一張大提示（每對只跳一次；記的是當時的門檻等級，門檻提高後達標會再跳一次；舊存檔更新後第一次進地圖就會跳）──
export const clear = () => { const b = document.getElementById('battle'); if (document.hidden || (b && getComputedStyle(b).display !== 'none') || !pauseFn()) return false;
  for (const y of [0.3, 0.5, 0.7]) { const e = document.elementFromPoint(innerWidth / 2, innerHeight * y); if (e?.id !== 'c') return false; } return true; };
export function mount(openPage) {
  let ok = 0, later = 0;   // 按了「晚點再說」：這次開地圖先不再跳別組的，手冊的紅點還在
  const t = setInterval(() => { if (later) return; const s = rd(KEY), d = DUOS.find(x => !s.got?.[x.id] && !((s.told?.[x.id] | 0) >= NEED_LV) && ready(x)); if (!d) return; ok = clear() ? ok + 1 : 0; if (ok < 3 || document.getElementById('duoTip')) return;
    css(); const S = rd(HK), pause = pauseFn(), el = document.createElement('div'); el.id = 'duoTip'; pause(true);
    el.innerHTML = `<b>🤝 默契試煉開放了！</b><div><img alt="" src="${img(d.who[0], S)}"><img alt="" src="${img(d.who[1], S)}"></div>${short(d.who[0])}和${short(d.who[1])}都 ${NEED_LV} 級了！<br>答對 ${PASS} 題，就能學會合體技「${d.name}」<br><button data-go>現在去 ▶</button><button class="b" data-no>晚點再說</button><div style="font-size:16px;color:#cfe0ff;margin-top:6px">之後打開「📖 冒險手冊 → 🤝 合體技」也能做</div>`;
    const end = f => () => { const q = rd(KEY); (q.told ||= {})[d.id] = NEED_LV; put(q); el.remove(); pause(false); f?.(); };
    el.querySelector('[data-go]').onclick = end(() => trial(d)); el.querySelector('[data-no]').onclick = end(() => { later = 1; }); document.body.appendChild(el); }, 1000);
  return () => clearInterval(t);
}
if (typeof window !== 'undefined') window.__DUO = { DUOS, learned, ready, trial, page, card, play, vidURL };   // 測試用
