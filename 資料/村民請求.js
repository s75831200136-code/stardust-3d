// ════════ 每天的村民請求（v386；存檔 stardust3d-request-v1；畫面放在「每日委託」告示板裡） ════════
// 一次 2 個請求：一個交材料、一個去野外。兩個都完成後，要在野外答對 10 題才會有新的 2 個；隔天直接換新
// 主線、其他任務不受這個限制；交請求也要答題（交任務答題.js），第一次全對獎勵加倍
import { addToBag, CRAFT_SAVE_KEY } from './材料掉落.js';
import { turnIn, needQuiz, quizN } from './交任務答題.js';

const KEY = 'stardust3d-request-v1';
export const NEED = 10;   // 完成 2 個以後，要在野外答對幾題
const M = (id, who, say, mat, n, gold) => ({ id, g: 0, who, say, mat, n, gold, text: `交給${who.split('・')[1]} ${mat} ×${n}` });
const A = (id, who, say, n, gold, text, o = {}) => ({ id, g: 1, who, say, n, gold, text, ...o });
export const POOL = [
  M('m1', '星落鎮・薄荷', '藥水快賣完了，可以幫我帶一些草藥嗎？', '草藥', 3, 45),
  M('m2', '星落鎮・小麥', '早上的晨露加進麵糰裡，餅乾會更香喔！', '晨露珠', 3, 45),
  M('m3', '星落鎮・星眠', '旅店的火爐要點火，松脂最好用了。', '松脂塊', 3, 45),
  M('m4', '星落鎮・鐵叔', '我想打一把新的小刀，還缺一點鐵砂。', '霧嶺鐵砂', 2, 55),
  M('m5', '石語城・書寧', '我想用羽毛做書籤，送給來看書的小朋友。', '風羽', 3, 50),
  M('m6', '石語城・磐叔', '石牆有一個地方裂了，要用強化石補起來。', '強化石', 2, 60),
  M('m7', '石語城・拓拓', '我在研究影子會動的魔物，想看看牠的鬍鬚！', '影貓鬍鬚', 1, 60),
  M('m8', '潮汐港・波波', '我要做一條貝殼項鍊，送給橘嬸！', '河光貝殼', 3, 50),
  M('m9', '潮汐港・阿光', '燈塔的鏡子霧霧的，用珍珠粉擦才會亮。', '霧海珍珠', 2, 60),
  M('m10', '潮汐港・海晴', '起重機的齒輪壞了一個，你找得到嗎？', '機關齒輪', 1, 60),
  A('a1', '星落鎮・墨老', '出去走走，把學過的東西用出來吧。', 6, 50, '在野外答對 6 題', { k: 'ans' }),
  A('a2', '石語城・石墨', '數字的力量很大，去野外試試看。', 4, 55, '在野外答對 4 題數學', { k: 'ans', subj: 'math' }),
  A('a3', '石語城・古文', '文字也是一種寶物，多認識幾個吧！', 4, 55, '在野外答對 4 題國語或古詩', { k: 'ans', subj: 'chinese' }),
  A('a4', '潮汐港・霜羽', '遠方來的客人都說英文，你也練習一下吧。', 4, 55, '在野外答對 4 題英文', { k: 'ans', subj: 'english' }),
  A('a5', '星落鎮・葛隆', '最近路上的魔物變多了，請你去巡邏。', 3, 50, '打倒 3 隻魔物', { k: 'kill' }),
  A('a6', '潮汐港・老鬍子', '好水手要很專心，連續答對給我看看！', 4, 60, '在野外連續答對 4 題', { k: 'streak' }),
];
const byId = id => POOL.find(p => p.id === id);
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
function fresh(old) {   // 換 2 個新的，不跟上一次重複
  const pick = g => { const L = POOL.filter(p => p.g === g && !old?.ids?.includes(p.id)); return L[Math.floor(Math.random() * L.length)].id; };
  return { d: today(), ids: [pick(0), pick(1)], p: {}, c: {}, w: 0, run: 0 };
}
export function load() {
  let s; try { s = JSON.parse(localStorage.getItem(KEY)); } catch {}
  if (!s || s.d !== today() || !Array.isArray(s.ids) || !s.ids.every(byId)) { s = fresh(s); save(s); }
  s.ids = s.ids.map(id => { const q = byId(id); if (!q.subj || s.c[id] || (s.p[id] | 0) >= q.n || globalThis.QE?.subjOn?.(q.subj) !== false) return id; s.p.a1 = s.p[id] | 0; return 'a1'; });   // 家長把那科調成 0%：換成「在野外答對 6 題」
  return s;
}
const bag = () => { try { return (JSON.parse(localStorage.getItem(CRAFT_SAVE_KEY)) || {}).bag || {}; } catch { return {}; } };
const got = (s, q) => Math.min(q.n, q.mat ? Math.max(0, bag()[q.mat] | 0) : s.p[q.id] | 0);
export const allDone = s => s.ids.every(id => s.c[id]);
export const list = () => { const s = load(); return s.ids.map(id => { const q = byId(id); return { ...q, got: s.c[id] ? q.n : got(s, q), done: !!s.c[id] }; }); };
export const ready = () => list().some(q => !q.done && q.got >= q.n);

// ── 野外進度（每日委託.js 呼叫） ──
export function onWild(subj, ok, note) {
  const s = load();
  if (allDone(s)) { if (ok && ++s.w >= NEED) { save(fresh(s)); note?.('📮 村民有新的請求了！去告示板看看吧'); return; } save(s); return; }
  s.run = ok ? (s.run | 0) + 1 : 0;
  for (const id of s.ids) { const q = byId(id); if (s.c[id] || q.mat) continue; const b = s.p[id] | 0;
    if (q.k === 'ans' && ok && (!q.subj || q.subj === subj)) s.p[id] = Math.min(q.n, b + 1);
    if (q.k === 'streak') s.p[id] = b >= q.n ? b : Math.min(q.n, s.run);
    if (b < q.n && (s.p[id] | 0) >= q.n) note?.('📮 村民請求完成了！回告示板交給村民吧'); }
  save(s);
}
export function onKill(note) {
  const s = load(); for (const id of s.ids) { const q = byId(id); if (q.k !== 'kill' || s.c[id]) continue; const b = s.p[id] | 0; if (b < q.n) { s.p[id] = b + 1; if (b + 1 >= q.n) note?.('📮 村民請求完成了！回告示板交給村民吧'); } }
  save(s);
}
// ── 交請求：先答題，再收材料、給獎勵 ──
export async function give(id, addGold, pause) {
  const q = byId(id); let s = load(); if (!q || s.c[id] || !s.ids.includes(id) || got(s, q) < q.n) return null;
  const r = await turnIn('req-' + s.d + id, { name: q.who.split('・')[1], pause }); if (!r.ok) return null;
  s = load(); if (s.c[id] || !s.ids.includes(id) || got(s, q) < q.n) return { late: true };   // 答題時過了半夜 12 點，或材料用掉了
  if (q.mat) addToBag([[q.mat, -q.n]]);
  s.c[id] = 1; save(s); const g = q.gold * (r.perfect ? 2 : 1); addGold(g);
  const b = bag(), token = ['星落信物', '石語信物', '潮汐信物'].sort((x, y) => (b[x] | 0) - (b[y] | 0))[0]; addToBag([[token, 1]]);   /* v387：送最少的那一種信物，訂製裝備一定湊得齊 */
  return { gold: g, perfect: r.perfect, q, token };
}
// ── 告示板裡的那一段 ──
export function html() {
  const s = load(), L = list();
  if (allDone(s)) return `<h3 class="sec">📮 村民請求</h3><div class="t"><span class="ic">😊</span><div class="m"><b>村民都很開心，謝謝你！</b><div class="bar"><i style="width:${s.w / NEED * 100}%"></i></div><div class="g">在野外答對 ${s.w} / ${NEED} 題，就有新的請求（明天也會換新）</div></div></div>`;
  return `<h3 class="sec">📮 村民請求${needQuiz() ? `<small>交的時候要答 ${quizN()} 題，第一次全對金幣加倍；每完成一個送 1 個城鎮信物</small>` : ''}</h3>` + L.map(q => `<div class="t"><span class="ic">${q.mat ? '🎁' : q.k === 'kill' ? '⚔️' : '✏️'}</span><div class="m"><b>${q.text}</b><div class="say">${q.who}：「${q.say}」</div><div class="bar"><i style="width:${q.got / q.n * 100}%"></i></div><div class="g">${q.got} / ${q.n}　・　獎勵 💰 ${q.gold}</div></div>
    ${q.done ? '<button class="done">✔ 完成</button>' : q.got >= q.n ? `<button class="get" data-req="${q.id}">📮 交給村民</button>` : '<button class="wait">進行中</button>'}</div>`).join('');
}
