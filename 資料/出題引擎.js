// ════════ 星塵勇者 3D：出題引擎（錯題加權＋間隔複習＋作答大數據） ════════
// 原則（YI 2026-12-21）：每一次作答都記錄；答錯的題目之後更常出現，答對的越來越少出現。
// 存檔 key：stardust3d-learn-v1（絕不讀寫舊版 xiao-si-rpg-* 任何 key）
//
// 用法：
//   QE.battle({ n, theme, diff, boss, lv, gen }) → 戰鬥出題（六張地圖共用；照家長科目比例，0% 的科目不出）
//   QE.pick(候選題陣列, 題數, { now })   → 依權重抽題（不重複）；候選題要有 id、unit（知識點）、subj（科目）
//   QE.record(題, 是否答對, 作答毫秒, 來源)  → 記錄一次作答，更新熟練度
//   QE.report()                           → 家長頁用的統計
//   QE.weight(題)                          → 這題目前的出現權重（除錯用）

import LREC from './學習紀錄.js';
import { picOK, preload } from './題圖.js';
const KEY = 'stardust3d-learn-v1';
const SKEY = 'stardust3d-qsettings-v1';                // 家長／玩家的出題設定
const LOG_MAX = 5000;                                  // 作答明細最多留 5000 筆（約 1~2 個月的量）
const DAY = 864e5;
const grp = s => s === 'poetry' ? 'chinese' : s;   // 古詩併入國語計算科目比例
// ── 可調設定（家長設定頁改的就是這些） ──
const DEFAULTS = {
  wrongBoost: 5,        // 錯題加強：剛答錯的題比新題常出幾倍（1~10）
  masteredLow: 0.12,    // 精熟後剩多少出現率（0.05~1；1 = 答對也不降）
  newMin: 65,           // 每次出題至少幾 % 是沒做過的新題（60~90；2026-12-25 yi：重複太多，下限 60）
  reviewSpeed: 1,       // 複習間隔倍率：0.5 = 比較快再考、2 = 隔比較久
  subj: { english: 50, chinese: 25, math: 25 },   // 科目比例（沿用舊版 YI 裁決英 50／國 25／數 25；古詩算國語）；{} = 照題庫自然比例
  unitPri: {},          // 單元優先：{ 單元: 'focus' | 'off' }；focus ×2、off 不出
  grade: 2,             // 目前年級（題庫依年級載入）
  diffMode: 'auto',     // 題目難度（2026-12-23 yi：隨時要能改）：auto 跟著魔物目前等級／map 看魔物原本等級（草原易、森林難）／fixed 固定
  diffFix: 3,           // fixed 時的難度 1~5
  diffShift: 0,         // auto／map 時再加減幾級（-2~+2）
  mathCat: {},          // 數學範圍（2026-12-23 yi：數學再往下分加減乘除或其他範圍）：{ 範圍: 'focus' | 'off' }；focus ×3、off 不出
  zhCat: {},            // 國語範圍（2026-12-23 yi：國語也照範圍細分）：同 mathCat
  retryGap: -1,         // 錯題必回：-1 = 下一隻就考（2026-12-25 yi 新預設，每隻最多佔一半）；1~5 = 隔幾隻魔物再考 1 題；0 = 關閉
  nmUp: 1,              // 舊存檔的新題比例已經調高過（15→60、30→65、55→80，其他至少 60；只調一次）
  rgUp: 1,              // 舊存檔的預設 3 已經升級過（只升一次；之後家長自己選 3 就照 3）
  quizWait: 3,          // 交任務、村民考考你：題目出現幾秒後才能選（0 關／3／5）
  turnQ: 3,             // 村莊交任務要答幾題：0（關閉）／2／3／5
  wrongHurt: true,      // 同一題又答錯：第 2 次血量剩一半、第 3 次起剩三分之一
  idleSec: 90, idleN: 5,   // 村莊閒晃幾秒，村民跑來考考你（0＝關閉／60／90／180）；一次幾題（3／5／10）
  examOnly: true,       // 📄 只出考卷題（v455，12/29 yi：接下來幾天只練他給的教材，沒考過的先出，每題平均練到，不出自創題）。只管英文；國語、數學照科目比例
  bossN: 20,            // 首領每場題數（2026-12-25 yi：14 → 20）：14／20／26，血量跟著換算（資料/戰鬥平衡.js）
  monPow: 'std',        // 魔物攻擊力（2026-12-25 yi）：soft 溫和（舊的強度、藥水不限）／std 標準／hard 強
  // ⚡ 決勝（2026-12-23 yi：細節放進設定）：開關、要連對幾題才解鎖、每天幾次（0 = 不限）、答錯的後果（ko 倒下 / one 剩 1 滴血）
  decOn: true, decNeed: 5, decDay: 5, decLose: 'ko'
};
function loadS() {
  try {
    const o = JSON.parse(store.getItem(SKEY)); if (!o) return { ...DEFAULTS };
    if (!o.rgUp) { o.rgUp = 1; if ((o.retryGap ?? 3) === 3) o.retryGap = -1; store.setItem(SKEY, JSON.stringify(o)); }
    if (!o.nmUp) { o.nmUp = 1; const n = o.newMin ?? 30; o.newMin = { 15: 60, 30: 65, 55: 80 }[n] ?? Math.max(60, n); store.setItem(SKEY, JSON.stringify(o)); }
    return Object.assign({}, DEFAULTS, o);
  } catch (e) { return { ...DEFAULTS }; }
}
let S;
// 熟練盒（0 = 剛答錯 … 5 = 已精熟）：盒子越低越常出；兩端由設定決定，中間等比內插
let BOX_W, REVIEW;
function applyS() {
  const hi = S.wrongBoost, lo = S.masteredLow;
  BOX_W = [0, 1, 2, 3, 4, 5].map(i => hi * Math.pow(lo / hi, i / 5));
  // 答對後隔多久再複習：1、3、7、14、30 天（乘上複習速度）
  REVIEW = [0, 1, 3, 7, 14, 30].map(d => d * DAY * S.reviewSpeed);
}
// ── 數學範圍：依單元名稱＋題目算式自動分類 ──
const MATH_CATS = [['add', '加法'], ['sub', '減法'], ['mul', '乘法'], ['div', '除法'], ['mix', '四則混合'], ['place', '位值與數感'], ['frac', '分數'], ['dec', '小數'], ['pct', '比與百分率'], ['shape', '幾何圖形'], ['area', '周長面積體積'], ['unit', '單位換算'], ['time', '時間'], ['money', '錢幣'], ['logic', '規律與推理'], ['other', '其他']];
function mathCat(q) {
  if (!q || q.subj !== 'math') return null;
  if (q.cat) return q.cat;
  const u = q.unit || '', t = (q.q || '') + ' ' + (q.answer || '');
  if (/規律|推理/.test(u)) return 'logic';
  if (/百分|比與|比例|比值|比率/.test(u)) return 'pct';
  const t2 = q.q || '';
  if (/分數|小數/.test(u)) { const F = /分之|\d\s*\/\s*\d|[½⅓¼⅔¾]|分數/.test(t2 + (q.answer || '')), Dc = /\d\.\d|小數/.test(t2 + (q.answer || ''));
    if (/%|百分/.test(t2)) return 'pct'; if (/面積|體積|周長/.test(t2)) return 'area';
    if (/小數/.test(u) && !/分數/.test(u)) return 'dec'; if (/分數/.test(u) && !/小數/.test(u)) return 'frac'; return F ? 'frac' : Dc ? 'dec' : 'other'; }
  if (/周長|面積|體積/.test(u)) return 'area';
  if (/幾何|空間|圖形/.test(u)) return 'shape';
  if (/單位/.test(u)) return 'unit';
  if (/時間|錢/.test(u)) { const Mo = /元|錢|硬幣|找回|塊/.test(t2), Ti = /點|分鐘|時|秒|日|週|月/.test(t2); if (/錢/.test(u) && !/時間/.test(u)) return 'money'; return Mo && !Ti ? 'money' : 'time'; }
  if (/位值/.test(u)) return 'place';
  const A = /[＋+]/.test(t), S = /[－−]|\d\s*-\s*\d/.test(t), M = /[×＊*]/.test(t), D = /[÷]/.test(t);
  if ((A || S) && (M || D)) return 'mix';
  if (D) return 'div'; if (M) return 'mul'; if (S && !A) return 'sub'; if (A && !S) return 'add';
  if (/除/.test(u)) return 'div'; if (/乘/.test(u)) return 'mul'; if (/減/.test(u)) return 'sub'; if (/加/.test(u)) return 'add';
  if (A && S) return 'mix';
  return 'other';
}
const mathOK = cat => (S.mathCat || {})[cat] !== 'off';
// ── 國語範圍（含古詩）：明確單元直接對應；綜合單元（例：「三年級字詞句」）逐題看題目文字 ──
const ZH_CATS = [['sound', '字音（多音字）'], ['shape', '字形（形近字）'], ['word', '詞語（近義／反義）'], ['idiom', '成語'], ['punct', '標點符號'], ['conj', '關聯詞'], ['sick', '病句'], ['gram', '句型文法'], ['simile', '譬喻'], ['person', '擬人'], ['exag', '誇飾'], ['rhet', '其他修辭'], ['read', '閱讀理解'], ['poem', '古詩'], ['other', '其他']];
function zhCat(q) {
  if (!q || (q.subj !== 'chinese' && q.subj !== 'poetry')) return null;
  if (q.zc) return q.zc;
  const u = q.unit || '', t = q.q || '', a = String(q.answer || '');
  if (q.subj === 'poetry' || /詩/.test(u)) return 'poem';
  const M = { 多音字: 'sound', 形近字: 'shape', 近反義詞: 'word', 成語: 'idiom', 標點: 'punct', 關聯詞: 'conj', 病句: 'sick', 譬喻: 'simile', 擬人: 'person', 誇飾: 'exag', 人物心情: 'read', 主旨: 'read', 段落關係: 'read', 圖表判讀: 'read' };
  if (M[u]) return M[u];
  if (/修辭|比作|比喻成/.test(t)) return /譬喻|比喻/.test(a) || /比作/.test(t) ? 'simile' : /擬人/.test(a) ? 'person' : /誇飾|誇張/.test(a) ? 'exag' : 'rhet';
  if (/語病|病句/.test(t)) return 'sick';
  if (/標點/.test(t)) return 'punct';
  if (/讀音|注音|破音|多音/.test(t)) return 'sound';
  if (/錯字|錯別字|部首|字形/.test(t)) return 'shape';
  if (/「[\u4e00-\u9fff]{4}」/.test(t) && !/[，。！？]/.test((t.match(/「([^」]*)」/) || [])[1] || '')) return 'idiom';
  if (/關係|關聯/.test(t)) return 'conj';
  if (/雖然|因為|所以|不但|而且|與其|不如|不是.*而是|先.*再|如果|即使|只要|卻/.test(t) && !/表示|強調|重點|順序/.test(t)) return 'conj';
  if (/相反詞|反義|近義|意思最接近|換成|的意思是|意思|一詞/.test(t)) return 'word';
  if (/形容詞|名詞|動詞|主語|反問句|句型|疑問句/.test(t)) return 'gram';
  if (/主旨|段落|文章|心情|圖表|表示|強調|重點|順序|首尾呼應/.test(t)) return 'read';
  return 'other';
}
const zhOK = cat => (S.zhCat || {})[cat] !== 'off';
const DUE_BOOST = 2.5;                                 // 到了複習時間 → 權重 ×2.5
const UNDUE_W = 0.15;                                  // 答對過、還沒到複習日：一定比新題（最低 0.72）少
const NEW_FLOOR = 60;                                  // 還有新題時，新題最少 60%
const COOLDOWN = 90e3;                                 // 剛出過的題 90 秒內幾乎不再出（避免同一場重複）
const NEW_W = 1.2;                                     // 沒做過的題
const UNIT_WINDOW = 20;                                // 知識點正確率看最近 20 次

const store = typeof localStorage !== 'undefined' ? localStorage : { _m: {}, getItem(k) { return this._m[k] ?? null; }, setItem(k, v) { this._m[k] = String(v); } };
function load() {
  try { const d = JSON.parse(store.getItem(KEY)); if (d && d.v === 1) return d; } catch (e) { }
  return { v: 1, q: {}, u: {}, log: [] };
}
let D = load();
// ── 今天答對過的題不再出（2026-12-25 yi：重複率太高）──
// 同一題＝題目文字、文章、答案都一樣（看圖題的文字相同，答案不同，不算同一題）
const tkey = q => [q.passage || '', String(q.q || q.text || '').replace(/\s+/g, ' ').trim(), String(q.answer ?? q.ans ?? '')].join('|');
const dayOf = t => { const d = new Date(t); return d.getFullYear() * 1e4 + (d.getMonth() + 1) * 100 + d.getDate(); };
const isGen = q => !!q.gen || String(q.id).startsWith('gen-');            // 程式出的心算：同一類共用 id，要看題目文字
let TW = {};                                                              // 題目 → 所有 id（不同編號的同一題合起來看）
const recOf = q => { if (isGen(q)) return null; let b = D.q[q.id] || null; for (const id of TW[tkey(q)] || []) { const s = D.q[id]; if (s && (!b || s.last > b.last)) b = s; } return b; };
const doneToday = (q, now = Date.now()) => { const d = dayOf(now); if (D.td?.d === d && D.td.ok[tkey(q)]) return true; const s = recOf(q); return !!s && s.box > 0 && (dayOf(s.last) === d || now - s.last < 6 * 36e5); };   // 6 小時：跨過半夜也不馬上重複
// ── 📄 只出考卷題（v455）── 考卷轉成的題：gp2／ph2／vc2 和特訓題裡 v434、v436 加的；特訓題最早的 100 題（v411）是自己寫的，不算
const OWN = /^tr-(p10[1-8]|p20\d|p21[0-2]|[cs](0\d|10)|[nyi]\d\d)$/;
const isExam = q => q.subj === 'english' && /^en-(gp2|ph|tr|voc-wonders2)/.test(q.unitId || '') && !OWN.test(String(q.id));
const examOn = () => S.examOnly !== false, askOK = q => subjOn(q.subj) && (q.subj !== 'english' || !examOn() || isExam(q));   // askOK：現在可以考這題嗎（科目有開、不是暫停的自創題）
const practiced = q => { const L = TW[tkey(q)] || [q.id]; let n = 0; for (const id of new Set([...L, q.id])) n += D.q[id]?.n | 0; return n; };   // 這題總共練過幾次
// ── 📅 錯過的題隔 1、3、7 天再考（v470，12/31 yi）── 只出考卷題時「練最少次的先出」會讓錯過的題很久才回來：到日子的留約 15% 的位置，其他照樣每題輪流
// 答錯 → 下一場馬上重考；答對後隔 1 天、再答對隔 3 天、再答對隔 7 天，三次都對就回到一般輪流。中間又答錯就從頭來。用日期算，不用滿 24 小時；固定 1／3／7，不乘家長的「複習間隔」
const GAPS = [1, 1, 3, 7], DUE_P = 0.15, dayNo = t => { const d = new Date(t); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); };
const overdue = (q, now = Date.now()) => { const s = isGen(q) ? null : recOf(q); return s && s.w > 0 && s.box < 4 ? dayNo(now) - dayNo(s.last) - GAPS[s.box] : -1; };   // 0 以上＝該考了
const isDue = q => overdue(q) >= 0;
const isNew = q => isGen(q) ? !doneToday(q) : !recOf(q);
// 現在不能出：今天答對過，或正在「錯題必回」名單裡等重考
const hold = (q, now = Date.now()) => doneToday(q, now) || (D.rq || []).some(e => tkey(e.q) === tkey(q));
const newRate = () => Math.max(NEW_FLOOR, S.newMin) / 100;
S = loadS(); applyS();
const save = () => { try { store.setItem(KEY, JSON.stringify(D)); } catch (e) { } };

// 知識點弱度倍率：正確率越低倍率越高（0.6 ~ 2.2）
function unitMult(unit) {
  const u = D.u[unit]; if (!u || !u.r.length) return 1;
  const ok = u.r.reduce((a, b) => a + b, 0), acc = (ok + 1) / (u.r.length + 2);
  return 0.6 + 1.6 * (1 - acc);
}
function weight(q, now = Date.now()) {
  const s = recOf(q), undue = s && s.box >= 1 && now - s.last < REVIEW[s.box];
  let w = s ? BOX_W[s.box] : NEW_W;
  if (s) {
    if (s.box >= 1 && !undue) w *= DUE_BOOST;                          // 該複習了
    if (now - s.last < COOLDOWN) w *= 0.05;                            // 剛出過
  }
  const pri = S.unitPri[q.unit];
  if (pri === 'off') return 0;
  const mc = mathCat(q), mp = mc && (S.mathCat || {})[mc];
  if (mp === 'off') return 0;
  if (mp === 'focus') w *= 3;
  const zc = zhCat(q), zp = zc && (S.zhCat || {})[zc];
  if (zp === 'off') return 0;
  if (zp === 'focus') w *= 3;
  if (pri === 'focus') w *= 2;
  w *= unitMult(q.unit); return undue ? Math.min(w, UNDUE_W) : w;
}
// 依權重抽 n 題、不重複（Efraimidis–Spirakis 加權抽樣）
// 科目比例：家長有設定時，先照比例決定每一題是哪一科，再在該科裡依錯題權重挑題（比例精準照設定）
// 保底：候選裡有新題時，至少 newMin% 是新題（不會整場都在複習，保持新鮮感）
const DFIT = [1, 0.7, 0.35, 0.15, 0.1];   // 難度偏好：和目標難度差幾級 → 權重倍率（戰鬥依魔物等級給目標難度）
function wpick(list, now, diff) {
  const keyed = list.map(q => { const w = weight(q, now) * (diff ? DFIT[Math.min(4, Math.abs((q.diff ?? 3) - diff))] : 1); return { q, k: w > 0 ? Math.pow(Math.random(), 1 / w) : -1 }; });
  let best = null; for (const x of keyed) if (x.k >= 0 && (!best || x.k > best.k)) best = x;
  return best && best.q;
}
// 練最少次的先出（沒考過＝0 次最先），一樣多就隨機 → 每一題平均都會練到
function fair(L) { let b = null, m = 1e9; for (const q of L) { const k = practiced(q) + Math.random() * 0.9; if (k < m) { m = k; b = q; } } return b; }
// ── 📖 單字、閱讀多出一點（v477，2027-01-01 yi）── 這兩類答對率最低、題數又少：考卷題裡單字約佔 1/3、閱讀寫作約 1/6，其他一半；今天答對過的不重複出，出完就把位子還給其他類
const BOOST = { voc: 1 / 3, read: 1 / 6 };
const part = q => /^en-tr-(story|write|berry)$/.test(q.unitId || '') ? 'read' : /單字/.test(q.unit || '') && !/^en-ph/.test(q.unitId || '') ? 'voc' : 'rest';
function share(L) { const r = Math.random(), k = r < BOOST.voc ? 'voc' : r < BOOST.voc + BOOST.read ? 'read' : 'rest', a = L.filter(q => part(q) === k); return a.length ? a : L; }
// 到日子的錯題：過最久的先
function dueOne(L, now) { let b = null, m = -1; for (const q of L) { const o = overdue(q, now); if (o >= 0 && o + Math.random() * 0.9 > m) { m = o; b = q; } } return b; }
function pick(pool, n = 1, opt = {}) {
  const now = opt.now ?? Date.now(), newMin = opt.newMin ?? newRate(), seen = new Set(), held = new Map(), H = q => { let h = held.get(q); if (h == null) held.set(q, h = hold(q, now)); return h; };
  const left = pool.filter(q => weight(q, now) > 0 && picOK(q) && (opt.any || opt.subj || subjOn(q.subj)) && !seen.has(tkey(q)) && seen.add(tkey(q))), out = [];   // 0% 的科目不出（指定科目的除外）；同一題只留一個
  const set = S.subj, subs = Object.keys(set).filter(k => set[k] > 0);
  // 先決定哪幾題要新題（不足 1 題的部分用機率，例如一次只抽 1 題時 65% 機會是新題）
  const need = Math.floor(n * newMin + Math.random()), fr = [...Array(n).keys()].sort(() => Math.random() - 0.5).map(k => k < need);
  for (let i = 0; i < n && left.length; i++) {
    let cand = left;
    const have = subs.filter(k => left.some(q => grp(q.subj) === k));
    if (have.length) {
      let r = Math.random() * have.reduce((a, k) => a + set[k], 0), sub = have[0];
      for (const k of have) { r -= set[k]; if (r <= 0) { sub = k; break; } }
      cand = left.filter(q => grp(q.subj) === sub);
    }
    const free = cand.filter(q => !H(q)), nw = fr[i] ? free.filter(isNew) : [];
    if (!free.length && opt.strict) break;   // 這科能出的都出完了：交給呼叫的人換別的難度或年級
    // 今天答對過的、等重考的，只有這科沒有別題時才出（隔最久的先出）
    const q = free.length && examOn() && cand[0].subj === 'english' ? (Math.random() < DUE_P && dueOne(free, now)) || fair(share(free)) : free.length ? wpick(nw.length ? nw : free, now, opt.diff) : cand.reduce((a, b) => (recOf(b)?.last || 0) < (recOf(a)?.last || 0) ? b : a); if (!q) break;
    out.push(q); left.splice(left.indexOf(q), 1);
  }
  return out;
}
// 記錄一次作答
// ok：是否答對；ms：作答時間；src：來源（石碑、戰鬥、鏡之湖…）
// pick：孩子選的答案；n：這一題第幾次作答（1＝第一次）。題目、選的答案、正確答案另外存在 學習紀錄.js
// 鴉羽提示（v409）：戰鬥用了就先記住那題的答案，作答時一起寫進紀錄
let HINT = null; const hint = a => { HINT = a == null ? null : String(a); }, tookHint = q => { const h = HINT != null && HINT === String(q.answer ?? q.ans) ? 1 : 0; HINT = null; return h; };
const detail = (q, ok, ms, src, pick, n = 1, h = tookHint(q)) => LREC({ src, s: q.subj, u: q.unit, q: q.q || q.text, a: q.answer ?? q.ans, p: pick, ok, ms, n, qid: q.id, h });
// waited（v447）：作答前先強制看過題目，時間不含讀題 → 平常速度另外記在 mw，不和要邊讀邊答的 ms（戰鬥等）混在一起；3 秒內答對一律不算想很久
function record(q, ok, ms = 0, src = '', pick = null, n = 1, waited = false) {
  const h = tookHint(q); detail(q, ok, ms, src, pick, n, h);
  const now = Date.now();
  const mk = waited ? 'mw' : 'ms', miss = missed(q);                                                // 這次作答之前，已經連續答錯幾次
  const s = D.q[q.id] ||= { n: 0, c: 0, w: 0, box: 0, last: 0, unit: q.unit, subj: q.subj, text: q.text || '' }; if (q.dl) s.dl = q.dl; else delete s.dl;
  s.n++; s.last = now;
  if (ok) {
    s.c++;
    const u = D.u[q.unit], slow = u && u[mk] && ms > Math.max(u[mk] * 3, waited ? 3000 : 0);          // 答對但想很久（超過平常 3 倍）→ 不升盒，再練一次
    if (!slow) s.box = Math.min(5, s.box + 1);
  } else { s.w++; s.box = 0; }
  { const d = dayOf(now); if (D.td?.d !== d) D.td = { d, ok: {} }; if (ok) D.td.ok[tkey(q)] = 1; else delete D.td.ok[tkey(q)]; }   // 今天答對過的題
  setMiss(q, ok ? 0 : miss + 1);
  retryMark(q, ok);
  const u = D.u[q.unit] ||= { subj: q.subj, n: 0, c: 0, r: [], ms: 0 };
  u.n++; if (ok) u.c++;
  u.r.push(ok ? 1 : 0); if (u.r.length > UNIT_WINDOW) u.r.shift();
  if (ok && ms > 0) u[mk] = u[mk] ? u[mk] * 0.8 + ms * 0.2 : ms;            // 平常答對速度（移動平均）
  D.log.push([now, q.id, q.unit, q.subj, ok ? 1 : 0, Math.round(ms), src, h]);   // 最後一格：1＝用了鴉羽、0＝沒用、沒有這格＝v409 以前，不知道
  if (D.log.length > LOG_MAX) D.log.splice(0, D.log.length - LOG_MAX);
  save();
  import('./每日委託.js').then(m => m.onAnswer(q, ok, src)).catch(() => {});   // 每日委託：答題進度
  import('./寵物.js').then(m => m.onAnswer(ok)).catch(() => {});   // 🐾 寵物：答對一題一顆星星果（v450）
}
// ── 同一題連續答錯幾次（中間答對一次就歸零）──
// D.ws = { 題目: 次數 }。心算題同一類共用一個 id，所以要連題目文字一起認
const qkey = q => q.gen || String(q.id).startsWith('gen-') ? q.id + '|' + (q.q || '') : String(q.id);
function missed(q) {
  const k = qkey(q), w = D.ws?.[k]; if (w != null) return w;
  if ((D.rq || []).some(e => qkey(e.q) === k)) return 1;                  // 舊存檔看不出次數 → 當作錯過 1 次
  const s = k === String(q.id) ? D.q[q.id] : null; return s && s.box === 0 && s.w > 0 ? 1 : 0;
}
function setMiss(q, n) { D.ws ||= {}; const k = qkey(q); if (n || D.q[q.id]?.box === 0) D.ws[k] = n; else delete D.ws[k]; }
// ── 錯題必回：答錯就排隊；再考答對才移出名單，又錯就重新排到最後面 ──
// D.bn = 第幾場戰鬥；D.rq = [{ q: 題目, due: 第幾場要考 }]（存整題，連程式產生的數學題也能重考）
const RQ_MAX = 200;
const playable = q => !!q && !!q.q && (Array.isArray(q.words) || (Array.isArray(q.options) && q.options.includes(q.answer)));   // 戰鬥畫面考得出來的題
function retryMark(q, ok) {
  D.rq ||= []; const k = qkey(q), i = D.rq.findIndex(e => qkey(e.q) === k);
  if (i >= 0) D.rq.splice(i, 1);
  const g = S.retryGap | 0;
  if (!ok && g !== 0) {
    const { challenge, retry, ch, ans, t0, ...qq } = q;
    if (!qq.options && ch) { qq.options = ch.map(String); qq.answer = String(ans); }   // 古代石碑的題目換成戰鬥用的格式
    if (!playable(qq)) return;
    D.rq.push({ q: qq, due: (D.bn || 0) + Math.max(0, g) + (retry ? 2 : 1) });   // 重考又答錯：隔一場再考，不連續兩場都出
    if (D.rq.length > RQ_MAX) D.rq.shift();
  }
}
// 答對了但不算「學會」時用（鏡之湖 12 小時內重做）：只把連錯次數和排隊清掉
function retryClear(q) { setMiss(q, 0); retryMark(q, true); save(); }
// 每場戰鬥開始呼叫一次：場次 +1，回傳這場要考的錯題（陣列，先錯的先考）。這場沒考到的留在名單裡，下一隻再考
// dl：這場的難度。英雄、傳說答錯的題只在同樣或更高的難度再考，不會跑到普通、野外、村莊
function retryTake(n = 8, dl = 1) {
  D.bn = (D.bn || 0) + 1; D.rq = (D.rq || []).filter(e => playable(e.q)); const g = S.retryGap | 0; let L = [];
  const on = D.rq.filter(e => askOK(e.q) && picOK(e.q) && weight(e.q) > 0 && (PASS_OK || !e.q.passage) && (e.q.dl || 1) <= dl);   // 0% 科目的錯題先留在名單裡，比例調回來再考
  if (g < 0) L = on.filter(e => e.due <= D.bn).slice(0, Math.max(1, Math.floor(n * (examOn() && subjOn('english') ? 0.2 : Math.min(0.5, 1 - newRate())))));   // v455：只出考卷題時，重考最多佔兩成，讓每題都輪得到   // 下一隻就考：新題的份量先留好（專攻錯題最多 40%）
  else if (g > 0) { L = on.filter(e => e.due <= D.bn).slice(0, 1); for (const e of L) e.due = D.bn + 1; }   // 隔幾隻：每場 1 題
  save(); return L.map(e => ({ ...e.q, retry: true }));
}
// 把錯題穿插進這場的題目（第 2、4、6…題），題數不變；挑戰題盡量留著
function retryWeave(qs, L = null) {
  const n = qs.length; L ||= n ? retryTake(n) : [];
  L.forEach((r, j) => {
    const p = Math.min(2 * j + 1, n - 1), i = qs.findIndex(x => qkey(x) === qkey(r)), old = qs[p];
    if (i >= 0) qs[i] = old; else if (old.challenge) { const k = qs.findIndex((x, m) => m >= 2 && m % 2 === 0 && !x.challenge); if (k >= 0) qs[k] = old; }
    qs[p] = r;
  });
  return qs;
}
// 家長頁統計
function report(now = Date.now()) {
  const wk = (from, to) => D.log.filter(e => e[0] >= now - from && e[0] < now - to);
  const acc = a => a.length ? Math.round(a.filter(e => e[4]).length / a.length * 100) : null;
  const units = Object.entries(D.u).map(([id, u]) => {
    const thisW = wk(7 * DAY, 0).filter(e => e[2] === id), lastW = wk(14 * DAY, 7 * DAY).filter(e => e[2] === id);
    return { unit: id, subj: u.subj, total: u.n, acc: Math.round(u.c / u.n * 100), recentAcc: Math.round((u.r.reduce((a, b) => a + b, 0) / u.r.length) * 100),
      thisWeek: acc(thisW), lastWeek: acc(lastW), weak: +(unitMult(id)).toFixed(2) };
  }).sort((a, b) => b.weak - a.weak);
  // 正確率分「全部」和「確定沒用提示」；v409 以前的紀錄不知道有沒有用，只算在全部
  const rate = L => { const cl = L.filter(e => e[7] === 0); return { n: L.length, all: acc(L), cleanN: cl.length, clean: acc(cl), hint: L.filter(e => e[7] === 1).length, old: L.filter(e => e[7] == null).length }; };
  for (const u of units) u.clean = acc(D.log.filter(e => e[2] === u.unit && e[7] === 0).slice(-UNIT_WINDOW));
  const qs = Object.entries(D.q);
  return {
    rate: { week: rate(wk(7 * DAY, 0)), total: rate(D.log) },
    answered: Math.max(D.log.length, qs.reduce((a, [, s]) => a + (s.n | 0), 0)),   // v441：明細只留 5000 筆，總數另外加
   
    mastered: qs.filter(([, s]) => s.box >= 4).length,
    toReview: qs.filter(([, s]) => s.box === 0 || (s.box >= 1 && now - s.last >= REVIEW[s.box])).length,
    hardBook: (D.rq || []).filter(e => e.q.dl).map(e => ({ id: e.q.id, text: e.q.q, answer: e.q.answer, unit: e.q.unit, dl: e.q.dl })),   // 英雄、傳說答錯、還沒補回來的題（只給家長看）
    wrongBook: qs.filter(([, s]) => s.box <= 1 && s.w > 0 && !s.dl).map(([id, s]) => ({ id, text: s.text, unit: s.unit, wrong: s.w, box: s.box })).sort((a, b) => b.wrong - a.wrong),
    units
  };
}
// ── 題庫：一個年級一個檔（資料\題庫\小二.js…），依設定年級載入 ──
const GRADE_FILE = ['', '小一', '小二', '小三', '小四', '小五', '小六', '國一', '國二', '國三', '高一', '高二', '高三'];
const BANKS = {};
const BASE = typeof import.meta !== 'undefined' && import.meta.url ? new URL('./題庫/', import.meta.url).href : './題庫/';
// v431：讀檔失敗時，瀏覽器會記住「失敗」，同一個網址不會再下載 → 重試要換網址（?r=次數）。剛失敗的 8 秒內不重抓；按「再試一次」（QE.again）馬上重抓。太久沒回應也當作沒讀到
const HAVE = [2, 3, 4, 5, 6], TRY = {}, BADT = {};             // HAVE：真的有題庫檔的年級，沒有檔的不重抓
function getFile(f) {
  if (BADT[f] && Date.now() - BADT[f] < 8000) return Promise.reject(new Error('剛剛沒讀到：' + f));
  const get = import(BASE + encodeURIComponent(f) + '.js' + (TRY[f] ? '?r=' + TRY[f] : '')).catch(e => { TRY[f] = (TRY[f] | 0) + 1; throw e; });
  let t; return Promise.race([get, new Promise((_, no) => { t = setTimeout(() => no(new Error('下載太久：' + f)), 15000); })]).then(m => { delete BADT[f]; return m; }, e => { BADT[f] = Date.now(); throw e; }).finally(() => clearTimeout(t));
}
const again = () => { for (const f in BADT) delete BADT[f]; EN_POOL = null; };
const SUBN = { english: '英文', chinese: '國語', math: '數學' };
// 沒有可用的題目：丟出這個錯誤，畫面用 資料/缺題提示.js 的 bankTry 接
function noBank(subs) { const L = [...new Set([].concat(subs || Object.keys(SUBN).filter(k => S.subj?.[k] > 0)))].map(k => SUBN[grp(k)]).filter(Boolean), e = new Error(`${L.join('、')}題庫尚未下載，請連網後再試`); e.nobank = L; return e; }
// v445：題庫有讀到，但家長開的範圍裡沒有題目（或不夠）：也走同一個提示，只是說法不同
function noFit(sub) { const n = SUBN[grp(sub)], e = new Error(`家長開放的${n}範圍，現在找不到足夠的題目。請爸爸媽媽到出題設定多開幾個範圍`); e.nobank = [n]; return e; }
// v439：閱讀題的文章和題庫一起讀；文章沒讀到，那些閱讀題先不出（下次再試）
let PASS = null, PASS_OK = false;
const passages = () => PASS ||= getFile('閱讀文章').then(m => { PASS_OK = true; return m.default; }).catch(e => { PASS = null; throw e; });
function rawBank(grade) {
  const f = GRADE_FILE[grade]; if (!f) return Promise.resolve([]);
  if (!BANKS[grade]) BANKS[grade] = Promise.all([getFile(f), passages().catch(() => null)]).then(([m, ps]) => { const L = m.default.filter(q => q.active !== false && (ps || !q.passage)); if (!ps && L.length < m.default.length) setTimeout(() => { BANKS[grade] = null; EN_POOL = null; }, 8000); for (const q of L) { const a = TW[tkey(q)] ||= []; if (!a.includes(q.id)) a.push(q.id); } preload(L); return L; }).catch(() => { if (HAVE.includes(grade)) { BANKS[grade] = null; EN_POOL = null; } return []; });   // 沒讀到：下次再試，不要一直空著
  return BANKS[grade];
}
// 英文不分年級（2026-12-23 yi：「國語跟數學可以分年級，英文直接就是英文，不用分國小幾年級」）
// → 國語、古詩、數學照設定年級；英文一律用國小一～六年級所有英文題（難度仍照「題目難度」設定挑）
const EN_GRADES = [2, 3, 4, 5, 6];   // 2026-12-24：還沒有 小一.js（每次載入都 404）；之後有了再把 1 加回來
let EN_POOL = null;
// 弱點特訓的新題（v411）也算一般英文題
const trainBank = () => getFile('特訓題').then(m => { for (const q of m.default) { const a = TW[tkey(q)] ||= []; if (!a.includes(q.id)) a.push(q.id); } preload(m.default); return m.default; }).catch(() => { EN_POOL = null; return []; });
const enPool = async () => { const L = await enAll(); return examOn() ? L.filter(isExam) : L; };
const enAll = () => EN_POOL ||= Promise.all([...EN_GRADES.map(rawBank), trainBank()]).then(a => { const seen = new Set(); return a.flat().filter(q => q.subj === 'english' && !seen.has(q.id) && seen.add(q.id)); });
async function loadBank(grade = S.grade) {
  const [own, en] = await Promise.all([rawBank(grade), grade >= 1 && grade <= 6 ? enPool() : Promise.resolve(null)]);
  return en ? own.filter(q => q.subj !== 'english').concat(en) : own;
}
// 戰鬥等場景用：從目前年級題庫依錯題權重抽 n 題（opt.subj 限定科目、opt.units 限定單元）
async function draw(n = 1, opt = {}) {
  let pool = await loadBank(opt.grade ?? S.grade);
  if (opt.subj) pool = pool.filter(q => [].concat(opt.subj).includes(q.subj));
  if (opt.units) pool = pool.filter(q => opt.units.includes(q.unit));
  if (opt.ok) pool = pool.filter(opt.ok);
  // 這個年級沒有比例內的題目 → 找最近的年級，不拿 0% 的科目頂替
  if (!opt.subj && !opt.units) { const fit = q => subjOn(q.subj) && weight(q) > 0 && (!opt.ok || opt.ok(q)); for (const g of nearGrades()) { if (pool.some(fit)) break; pool = (await loadBank(g)).filter(fit); } }
  return pick(pool, n, opt);
}
// ════════ 科目比例（2026-12-25 yi：英文設 100% 就只能出英文）════════
// 比例 0% 的科目，一般出題一律不出；全部沒設＝照題庫自然比例。v432 起進化試煉、石碑也照比例
const subjOn = s => { const t = S.subj || {}; return !Object.values(t).some(v => v > 0) || t[grp(s)] > 0; };
const nearGrades = () => [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(g => g !== S.grade).sort((a, b) => Math.abs(a - S.grade) - Math.abs(b - S.grade) || a - b);
const ofSub = async (sub, g) => { const L = (await loadBank(g)).filter(q => grp(q.subj) === sub && playable(q)); return L.length || sub !== 'english' ? L : (await enPool()).filter(playable); };
// 這科的題目：本年級沒有就找最近的年級
const anyOf = async k => { let L = await ofSub(k, S.grade); if (k !== 'english') for (const g of nearGrades()) { if (L.length) break; L = await ofSub(k, g); } return L; };
// 這場要出哪些科目：回傳一個「照比例抽一科」的函式。整科都被家長關掉的，換其他有開的科目
async function subjPicker(gen) {
  const bank = await loadBank(), set = S.subj || {}, auto = !Object.values(set).some(v => v > 0), W = {};
  for (const q of bank) if (subjOn(q.subj)) { const k = grp(q.subj); W[k] ||= 0; if (weight(q) > 0) W[k]++; }
  if (!auto) for (const k in set) if (set[k] > 0) W[k] ||= 0;
  const has = k => W[k] > 0 || (k === 'math' && gen && MATH_CATS.some(c => mathOK(c[0]))) || (k === 'english' && !W[k]);
  let L = Object.keys(W).filter(has); if (!L.length) L = Object.keys(W); if (!L.length) L = auto ? ['math'] : Object.keys(set).filter(k => set[k] > 0);
  // v431：題庫檔沒讀到的科目先拿掉，由其他「有開的」科目補；全部都沒有 → 停下來提示，絕不改出 0% 的科目
  const ok = []; for (const k of L) if ((k === 'math' && gen) || (await anyOf(k)).length) ok.push(k); if (!ok.length) throw noBank(auto ? L : null); L = ok;
  const v = k => auto ? Math.max(1, W[k]) : set[k], sum = L.reduce((a, k) => a + v(k), 0);
  const f = () => { let r = Math.random() * sum; for (const k of L) if ((r -= v(k)) <= 0) return k; return L[0]; };
  f.has = k => L.includes(k); return f;
}
// 從一科抽 k 題（fresh＝其中幾題一定要新題）：本年級（難度盡量接近）→ 數學用產生器 → 別的年級 → 今天出過的。不會拿別科頂替
async function takeSub(sub, k, { diff = 3, seen, gen, min = 0, nw = false, fresh = 0 }) {
  const out = [], ok = q => (!nw || !q.words) && !seen.has(tkey(q)), put = (L, m = k) => { for (const q of L) if (out.length < m && !seen.has(tkey(q))) { out.push(q); seen.add(tkey(q)); } }, O = { diff, any: true, newMin: 0, strict: true };
  const own = await ofSub(sub, S.grade);
  if (sub === 'english' && examOn()) { put(pick(own.filter(ok), k, O)); if (out.length >= k) return out; }   // 不管難度，練最少次的先出
  if (fresh > 0) for (let m = min; m >= 0 && out.length < fresh; m--) put(pick(own.filter(q => ok(q) && isNew(q) && (q.diff ?? 3) >= m), fresh - out.length, O), fresh);
  for (let m = min; m >= 0 && out.length < k; m--) put(pick(own.filter(q => ok(q) && (q.diff ?? 3) >= m), k - out.length, O));
  if (sub === 'math' && gen) for (let i = 0; i < 40 && out.length < k; i++) { const q = gen.make(diff); if (ok(q) && !hold(q)) put([q]); }
  if (sub !== 'english') for (const g of nearGrades()) { if (out.length >= k) break; put(pick((await ofSub(sub, g)).filter(ok), k - out.length, O)); }
  if (out.length < k) put(pick(own.filter(ok), k - out.length, { ...O, strict: false }));   // 這科今天真的都出過了
  const all = out.length < k ? await anyOf(sub) : own; for (let i = 0; i < 40 && out.length < k; i++) { const L = all.filter(q => !nw || !q.words), q = pick(L, 1, { ...O, strict: false })[0] || L[Math.floor(Math.random() * L.length)]; if (!q) break; out.push(q); }
  if (sub === 'math' && gen) while (out.length < k) out.push(gen.make(diff));   // 自動出題只會出數學：只有這一題本來就是數學才能用（v431）
  if (out.length < k) throw noBank(sub);
  return out;
}
// 六張地圖的戰鬥都呼叫這一個：主題科目佔一半（那科是 0% 就全部照比例）＋挑戰題也照比例選科目＋錯題必回
// dl（v413）：首領難度 2 英雄、3 傳說。英雄＝一半多步驟題；傳說＝一半小三、小四題＋四分之一多步驟題；其他照原本的題庫。科目比例不變
let HARD = null;
async function hardSub(sub, m, dl, seen) {
  if (sub === 'english' && examOn()) return [];   // 英雄、傳說的英文推理題是自創的：先暫停
  try { HARD ||= await import('./挑戰題型.js'); } catch (e) { HARD = null; return []; }   // 讀不到就全部用原本的題庫
  let HP = []; try { HP = await HARD.hardPool(sub, dl, QE); } catch (e) { console.warn('挑戰題', e); return []; }   // v441：挑戰題檔讀不到，也改用原本的題庫
  const L = HP.filter(q => playable(q) && !seen.has(tkey(q)) && !hold(q)), kinds = new Set(), out = [];
  for (const q of pick(L.filter(q => !q.gen), Math.ceil(m * (L.some(q => q.gen) && L.some(q => !q.gen) ? 0.4 : 1)), { any: true, newMin: 1, strict: true })) out.push(q);
  for (const q of L) if (q.gen && out.length < m && weight({ ...q, id: 'gen-x' }) > 0 && (!kinds.has(q.id) || kinds.size >= 9)) { kinds.add(q.id); out.push(q); }
  out.length = Math.min(out.length, m); for (const q of out) seen.add(tkey(q)); return out;
}
async function battle({ n = 8, theme, diff = 3, boss = false, lv = 1, gen, dl = 1 }) {
  if (gen?.can && !gen.can()) gen = null;   // v441：開著的數學範圍自動出題做不出來 → 只用題庫
  const sub = await subjPicker(gen), R = retryTake(n, dl), seen = new Set(R.map(tkey)), cnt = {}, fr = {}, th = theme && grp(theme[0]), ks = []; let qs = [];
  for (let i = 0; i < n; i++) { const k = th && i < Math.ceil(n / 2) && subjOn(th) && sub.has(th) ? th : sub(); cnt[k] = (cnt[k] || 0) + 1; ks.push(k); }
  // 重考的錯題最後會換掉 R.length 題，所以舊題的名額要先扣掉，新題才夠
  const old = Math.max(0, n - Math.ceil(n * newRate()) - R.length); ks.sort(() => Math.random() - 0.5).forEach((k, i) => { if (i >= old) fr[k] = (fr[k] || 0) + 1; });
  if (dl > 1) for (const k in cnt) {
    const h = Math.round(cnt[k] / 2 + (Math.random() - 0.5) * (cnt[k] % 2)), a = dl > 2 ? await hardSub(k, h, 3, seen) : [], b = await hardSub(k, dl > 2 ? Math.round((cnt[k] - a.length) / 2) : h, 2, seen), m = a.length + b.length;
    qs.push(...a, ...b); cnt[k] -= m; fr[k] = Math.max(0, (fr[k] || 0) - m);
  }
  for (const k in cnt) if (cnt[k] > 0) qs.push(...await takeSub(k, cnt[k], { diff, seen, gen, fresh: fr[k] || 0 }));
  for (let i = qs.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [qs[i], qs[j]] = [qs[j], qs[i]]; }
  const nc = boss ? (n >= 20 ? 4 : 3) : lv >= 4 ? 2 : 1, cd = Math.min(5, diff + 1), slots = [...Array(n).keys()].slice(2).filter(i => !qs[i].dl).sort(() => Math.random() - 0.5).slice(0, nc);   // 前兩題不放挑戰題
  for (const i of slots) { const k = sub(), q = k === 'math' && gen && Math.random() < 0.6 ? gen.make(cd) : (await takeSub(k, 1, { diff: 5, min: cd, nw: true, seen, gen, fresh: isNew(qs[i]) ? 1 : 0 }))[0]; if (q) qs[i] = { ...q, challenge: true }; }
  // 錯題優先換掉舊題的位置，保住新題
  const P = R.map((_, j) => Math.min(2 * j + 1, n - 1)); for (const p of P) if (isNew(qs[p]) || isDue(qs[p])) { const i = qs.findIndex((x, m) => !P.includes(m) && !isNew(x) && !isDue(x) && !x.challenge); if (i >= 0) [qs[p], qs[i]] = [qs[i], qs[p]]; }
  return retryWeave(qs, R);
}
// 首領變身後題目用完：再補 k 題（照比例、不重複）
async function more(k, { diff = 3, used = [], gen }) {
  if (gen?.can && !gen.can()) gen = null;
  const sub = await subjPicker(gen), seen = new Set(used.map(tkey)), out = []; for (let i = 0; i < k; i++) out.push(...await takeSub(sub(), 1, { diff, seen, gen, fresh: Math.random() < newRate() ? 1 : 0 })); return out;
}
// 戰鬥用：依家長設定算出這場的目標難度（lv 魔物目前等級、lv0 魔物原本等級）
function diffFor(lv = 1, lv0 = lv, boss = false) {
  if (S.diffMode === 'fixed') return Math.max(1, Math.min(5, S.diffFix | 0 || 3));
  const base = boss ? 4 : Math.min(5, 1 + Math.ceil((S.diffMode === 'map' ? lv0 : lv) / 2));
  return Math.max(1, Math.min(5, base + (S.diffShift | 0)));
}
function settings() { return JSON.parse(JSON.stringify(S)); }
function setSettings(patch) { S = Object.assign({}, S, patch); applyS(); try { store.setItem(SKEY, JSON.stringify(S)); } catch (e) { } }
function resetSettings() { S = { ...DEFAULTS }; applyS(); try { store.setItem(SKEY, JSON.stringify(S)); } catch (e) { } }
const bossN = () => [14, 20, 26].includes(+S.bossN) ? +S.bossN : 20;
const QE = { BOOST, part, overdue, isDue, examOn, isExam, askOK, practiced, passages, again, noBank, noFit, hint, pick, draw, doneToday, isNew, bossN, battle, more, subjOn, diffFor, retryTake, retryWeave, retryClear, missed, mathCat, mathOK, MATH_CATS, zhCat, zhOK, ZH_CATS, retryList: () => (D.rq || []).filter(e => !e.q.dl), battleNo: () => D.bn || 0, loadBank, GRADE_FILE, record, detail, report, weight, unitMult, settings, setSettings, resetSettings, DEFAULTS, KEY, SKEY, data: () => D, reset: () => { D = { v: 1, q: {}, u: {}, log: [] }; save(); }, reload: () => { D = load(); S = loadS(); applyS(); } };
if (typeof window !== 'undefined') window.QE = QE;
export default QE;
