// ════════ 星塵勇者 3D：出題引擎（錯題加權＋間隔複習＋作答大數據） ════════
// 原則（YI 2026-12-21）：每一次作答都記錄；答錯的題目之後更常出現，答對的越來越少出現。
// 存檔 key：stardust3d-learn-v1（絕不讀寫舊版 xiao-si-rpg-* 任何 key）
//
// 用法：
//   QE.pick(候選題陣列, 題數, { now })   → 依權重抽題（不重複）；候選題要有 id、unit（知識點）、subj（科目）
//   QE.record(題, 是否答對, 作答毫秒, 來源)  → 記錄一次作答，更新熟練度
//   QE.report()                           → 家長頁用的統計
//   QE.weight(題)                          → 這題目前的出現權重（除錯用）

import LREC from './學習紀錄.js';
const KEY = 'stardust3d-learn-v1';
const SKEY = 'stardust3d-qsettings-v1';                // 家長／玩家的出題設定
const LOG_MAX = 5000;                                  // 作答明細最多留 5000 筆（約 1~2 個月的量）
const DAY = 864e5;
const grp = s => s === 'poetry' ? 'chinese' : s;   // 古詩併入國語計算科目比例
// ── 可調設定（家長設定頁改的就是這些） ──
const DEFAULTS = {
  wrongBoost: 5,        // 錯題加強：剛答錯的題比新題常出幾倍（1~10）
  masteredLow: 0.12,    // 精熟後剩多少出現率（0.05~1；1 = 答對也不降）
  newMin: 30,           // 每次出題至少幾 % 是沒做過的新題（0~80）
  reviewSpeed: 1,       // 複習間隔倍率：0.5 = 比較快再考、2 = 隔比較久
  subj: { english: 50, chinese: 25, math: 25 },   // 科目比例（沿用舊版 YI 裁決英 50／國 25／數 25；古詩算國語）；{} = 照題庫自然比例
  unitPri: {},          // 單元優先：{ 單元: 'focus' | 'off' }；focus ×2、off 不出
  grade: 2,             // 目前年級（題庫依年級載入）
  diffMode: 'auto',     // 題目難度（2026-12-23 yi：隨時要能改）：auto 跟著魔物目前等級／map 看魔物原本等級（草原易、森林難）／fixed 固定
  diffFix: 3,           // fixed 時的難度 1~5
  diffShift: 0,         // auto／map 時再加減幾級（-2~+2）
  mathCat: {},          // 數學範圍（2026-12-23 yi：數學再往下分加減乘除或其他範圍）：{ 範圍: 'focus' | 'off' }；focus ×3、off 不出
  zhCat: {},            // 國語範圍（2026-12-23 yi：國語也照範圍細分）：同 mathCat
  retryGap: 3,          // 錯題必回（2026-12-23 yi）：答錯的題隔幾隻魔物一定再考一次（0 = 關閉）
  // ⚡ 決勝（2026-12-23 yi：細節放進設定）：開關、要連對幾題才解鎖、每天幾次（0 = 不限）、答錯的後果（ko 倒下 / one 剩 1 滴血）
  decOn: true, decNeed: 5, decDay: 5, decLose: 'ko'
};
function loadS() { try { return Object.assign({}, DEFAULTS, JSON.parse(store.getItem(SKEY)) || {}); } catch (e) { return { ...DEFAULTS }; } }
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
const COOLDOWN = 90e3;                                 // 剛出過的題 90 秒內幾乎不再出（避免同一場重複）
const NEW_W = 1.2;                                     // 沒做過的題
const UNIT_WINDOW = 20;                                // 知識點正確率看最近 20 次

const store = typeof localStorage !== 'undefined' ? localStorage : { _m: {}, getItem(k) { return this._m[k] ?? null; }, setItem(k, v) { this._m[k] = String(v); } };
function load() {
  try { const d = JSON.parse(store.getItem(KEY)); if (d && d.v === 1) return d; } catch (e) { }
  return { v: 1, q: {}, u: {}, log: [] };
}
let D = load();
S = loadS(); applyS();
const save = () => { try { store.setItem(KEY, JSON.stringify(D)); } catch (e) { } };

// 知識點弱度倍率：正確率越低倍率越高（0.6 ~ 2.2）
function unitMult(unit) {
  const u = D.u[unit]; if (!u || !u.r.length) return 1;
  const ok = u.r.reduce((a, b) => a + b, 0), acc = (ok + 1) / (u.r.length + 2);
  return 0.6 + 1.6 * (1 - acc);
}
function weight(q, now = Date.now()) {
  const s = D.q[q.id];
  let w = s ? BOX_W[s.box] : NEW_W;
  if (s) {
    if (s.box >= 1 && now - s.last >= REVIEW[s.box]) w *= DUE_BOOST;   // 該複習了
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
  return w * unitMult(q.unit);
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
function pick(pool, n = 1, opt = {}) {
  const now = opt.now ?? Date.now(), newMin = opt.newMin ?? S.newMin / 100;
  const left = pool.filter(q => weight(q, now) > 0), out = [];
  const set = S.subj, subs = Object.keys(set).filter(k => set[k] > 0);
  for (let i = 0; i < n && left.length; i++) {
    let cand = left;
    const have = subs.filter(k => left.some(q => grp(q.subj) === k));
    if (have.length) {
      let r = Math.random() * have.reduce((a, k) => a + set[k], 0), sub = have[0];
      for (const k of have) { r -= set[k]; if (r <= 0) { sub = k; break; } }
      cand = left.filter(q => grp(q.subj) === sub);
    }
    const q = wpick(cand, now, opt.diff); if (!q) break;
    out.push(q); left.splice(left.indexOf(q), 1);
  }
  // 新題保底：用同科目的新題換掉已經比較熟的題
  const need = Math.ceil(out.length * newMin);
  let fresh = out.filter(q => !D.q[q.id]).length;
  for (let i = out.length - 1; i >= 0 && fresh < need; i--) {
    const s = D.q[out[i].id]; if (!s || s.box < 2) continue;
    const f = left.find(q => !D.q[q.id] && q.subj === out[i].subj); if (!f) continue;
    left.splice(left.indexOf(f), 1); out[i] = f; fresh++;
  }
  return out;
}
// 記錄一次作答
// ok：是否答對；ms：作答時間；src：來源（石碑、戰鬥、鏡之湖…）
// pick：孩子選的答案；n：這一題第幾次作答（1＝第一次）。題目、選的答案、正確答案另外存在 學習紀錄.js
const detail = (q, ok, ms, src, pick, n = 1) => LREC({ src, s: q.subj, u: q.unit, q: q.q || q.text, a: q.answer ?? q.ans, p: pick, ok, ms, n, qid: q.id });
function record(q, ok, ms = 0, src = '', pick = null, n = 1) {
  detail(q, ok, ms, src, pick, n);
  const now = Date.now();
  const s = D.q[q.id] ||= { n: 0, c: 0, w: 0, box: 0, last: 0, unit: q.unit, subj: q.subj, text: q.text || '' };
  s.n++; s.last = now;
  if (ok) {
    s.c++;
    const u = D.u[q.unit], slow = u && u.ms && ms > u.ms * 3;          // 答對但想很久（超過平常 3 倍）→ 不升盒，再練一次
    if (!slow) s.box = Math.min(5, s.box + 1);
  } else { s.w++; s.box = 0; }
  retryMark(q, ok);
  const u = D.u[q.unit] ||= { subj: q.subj, n: 0, c: 0, r: [], ms: 0 };
  u.n++; if (ok) u.c++;
  u.r.push(ok ? 1 : 0); if (u.r.length > UNIT_WINDOW) u.r.shift();
  if (ok && ms > 0) u.ms = u.ms ? u.ms * 0.8 + ms * 0.2 : ms;            // 平常答對速度（移動平均）
  D.log.push([now, q.id, q.unit, q.subj, ok ? 1 : 0, Math.round(ms), src]);
  if (D.log.length > LOG_MAX) D.log.splice(0, D.log.length - LOG_MAX);
  save();
  import('./每日委託.js').then(m => m.onAnswer(q, ok)).catch(() => {});   // 每日委託：答題進度
}
// ── 錯題必回：答錯 → 隔 retryGap 隻魔物一定再考；再考答對才移出名單，又錯就重新排隊 ──
// D.bn = 第幾場戰鬥；D.rq = [{ q: 題目, due: 第幾場要考 }]（存整題，連程式產生的數學題也能重考）
function retryMark(q, ok) {
  D.rq ||= []; const i = D.rq.findIndex(e => e.q.id === q.id);
  if (i >= 0) D.rq.splice(i, 1);
  if (!ok && (S.retryGap | 0) > 0) {
    const { challenge, retry, ...qq } = q;
    D.rq.push({ q: qq, due: (D.bn || 0) + (S.retryGap | 0) + 1 });
    if (D.rq.length > 30) D.rq.shift();
  }
}
// 每場戰鬥開始呼叫一次：場次 +1，回傳一題到期的錯題（沒有就 null）；每場最多 1 題
function retryTake(opt = {}) {
  D.bn = (D.bn || 0) + 1; D.rq ||= [];
  const e = D.rq.find(e => e.due <= D.bn && (!opt.subj || [].concat(opt.subj).includes(e.q.subj)));
  if (!e) { save(); return null; }
  e.due = D.bn + 1;   // 這場沒作答（逃跑）就下一場再出；有作答時 record 會重新排或移出
  save(); return { ...e.q, retry: true };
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
  const qs = Object.entries(D.q);
  return {
    answered: D.log.length,
    mastered: qs.filter(([, s]) => s.box >= 4).length,
    toReview: qs.filter(([, s]) => s.box === 0 || (s.box >= 1 && now - s.last >= REVIEW[s.box])).length,
    wrongBook: qs.filter(([, s]) => s.box <= 1 && s.w > 0).map(([id, s]) => ({ id, text: s.text, unit: s.unit, wrong: s.w, box: s.box })).sort((a, b) => b.wrong - a.wrong),
    units
  };
}
// ── 題庫：一個年級一個檔（資料\題庫\小二.js…），依設定年級載入 ──
const GRADE_FILE = ['', '小一', '小二', '小三', '小四', '小五', '小六', '國一', '國二', '國三', '高一', '高二', '高三'];
const BANKS = {};
const BASE = typeof import.meta !== 'undefined' && import.meta.url ? new URL('./題庫/', import.meta.url).href : './題庫/';
function rawBank(grade) {
  const f = GRADE_FILE[grade]; if (!f) return Promise.resolve([]);
  if (!BANKS[grade]) BANKS[grade] = import(BASE + encodeURIComponent(f) + '.js').then(m => m.default.filter(q => q.active !== false)).catch(() => []);
  return BANKS[grade];
}
// 英文不分年級（2026-12-23 yi：「國語跟數學可以分年級，英文直接就是英文，不用分國小幾年級」）
// → 國語、古詩、數學照設定年級；英文一律用國小一～六年級所有英文題（難度仍照「題目難度」設定挑）
const EN_GRADES = [2, 3, 4, 5, 6];   // 2026-12-24：還沒有 小一.js（每次載入都 404）；之後有了再把 1 加回來
let EN_POOL = null;
const enPool = () => EN_POOL ||= Promise.all(EN_GRADES.map(rawBank)).then(a => { const seen = new Set(); return a.flat().filter(q => q.subj === 'english' && !seen.has(q.id) && seen.add(q.id)); });
async function loadBank(grade = S.grade) {
  const [own, en] = await Promise.all([rawBank(grade), grade >= 1 && grade <= 6 ? enPool() : Promise.resolve(null)]);
  return en ? own.filter(q => q.subj !== 'english').concat(en) : own;
}
// 戰鬥等場景用：從目前年級題庫依錯題權重抽 n 題（opt.subj 限定科目、opt.units 限定單元）
async function draw(n = 1, opt = {}) {
  let pool = await loadBank(opt.grade ?? S.grade);
  if (opt.subj) pool = pool.filter(q => [].concat(opt.subj).includes(q.subj));
  if (opt.units) pool = pool.filter(q => opt.units.includes(q.unit));
  return pick(pool, n, opt);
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
const QE = { pick, draw, diffFor, retryTake, mathCat, mathOK, MATH_CATS, zhCat, zhOK, ZH_CATS, retryList: () => (D.rq || []).slice(), battleNo: () => D.bn || 0, loadBank, GRADE_FILE, record, detail, report, weight, unitMult, settings, setSettings, resetSettings, DEFAULTS, KEY, SKEY, data: () => D, reset: () => { D = { v: 1, q: {}, u: {}, log: [] }; save(); }, reload: () => { D = load(); } };
if (typeof window !== 'undefined') window.QE = QE;
export default QE;
