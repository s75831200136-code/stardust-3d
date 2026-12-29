// ════════ 🌘 月蝕獅王（v422）：黑夜森林首領的規則、強度、月亮圖、獎勵存檔 ════════
// 開啟：黑夜森林 6 個祕密裡，任選 NEED 個（v454，12/29 yi：孩子覺得找 6 個太麻煩，改成 2 個）。地點：獅王巢穴（只有夜裡）。玩法在 首領機制.js 的 moon()，招式在 月蝕招式.js，模型換色在 黑夜森林.js
export const NAME = '月蝕獅王', TITLE = '追月的勇者';

// ── 強度：只有一種，介於英雄和傳說之間 ──
// 用 工具/平衡模擬/月蝕.mjs 算過（v438 前：滿裝、答對 75%：剋星勇者約 65%、其他約 50% 打贏）；血量跟著家長設定的首領題數換
export const HP_N = { 14: 1.02, 20: 1.21, 26: 1.26 };   // v438（12/28 yi：提高門檻）血量約 +10%、攻擊 1.15→1.3；晨 Lv42 滿裝全英文 20 題：答對 90% 約 87% 打贏、85% 約 68%、75% 約 30%，全對一定贏
export const DF = { id: 2, name: '月蝕', icon: '🌘', color: '#bcd6ff', hp: 1.21, hit: 1.3, backCut: 0.22, backMin: 0.18, ail: 0.5 };
// 國語是牠的弱點（答對 ×1.4），沒有國語題就少了這份傷害 → 血量照家長設定的國語比例換：國語 0% ×0.9，三分之一以上 ×1，中間照比例。開戰時算一次，打到一半改比例不會變（工具/平衡模擬/月蝕科目.mjs）
export const NO_ZH = 0.9;
export const zhShare = (set = {}) => { const v = k => Math.max(0, +set[k] || 0), s = v('english') + v('chinese') + v('math'); return s ? v('chinese') / s : 1 / 3; };   // 全部沒設＝照題庫自然比例，當作混合
export const hpK = set => NO_ZH + (1 - NO_ZH) * Math.min(1, zhShare(set) * 3);
export const NEMESIS_ID = 'assassin', NEM_MUL = 1.1;
// 月亮：答對 +1、答錯 -2、每 4 題獅王吼一聲 -1；全亮時答對傷害 ×BRIGHT；全黑 → 月全蝕，之後回到 BACK 格
export const MOON = { FULL: 6, START: 4, BACK: 3, WRONG: 2, ROAR: 4, BRIGHT: 1.3, HIT: 0.9, CAP: 0.32 };   // HIT：月全蝕＝答錯一題傷害的幾成；CAP：最多扣最大血量的幾成（看穿再減半，至少留 1 滴血）

// ── 月亮的樣子：亮 n 格（0～6），用「形狀」分，不靠顏色 ──
let disc = null;
function base(S) {   // 滿月（坑洞位置固定）
  const c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), R = S * 0.4, m = S / 2;
  const f = g.createRadialGradient(m - R * 0.3, m - R * 0.3, R * 0.1, m, m, R); f.addColorStop(0, '#ffffff'); f.addColorStop(0.7, '#dfe8fb'); f.addColorStop(1, '#a9bde6');
  g.beginPath(); g.arc(m, m, R, 0, 7); g.fillStyle = f; g.fill(); g.save(); g.clip();
  for (const [x, y, r] of [[-0.35, -0.3, 0.24], [0.2, -0.45, 0.13], [0.42, 0.05, 0.2], [-0.1, 0.18, 0.28], [-0.55, 0.25, 0.12], [0.2, 0.58, 0.18], [-0.3, 0.62, 0.11], [0.62, -0.32, 0.09]]) {
    g.beginPath(); g.arc(m + x * R, m + y * R, r * R, 0, 7); g.fillStyle = 'rgba(120,142,190,.42)'; g.fill();
    g.beginPath(); g.arc(m + x * R + r * R * 0.12, m + y * R + r * R * 0.12, r * R * 0.86, 0, 7); g.fillStyle = 'rgba(214,225,248,.35)'; g.fill(); }
  g.restore(); return c;
}
export function drawMoon(c, n, num = false) {
  const S = c.width, g = c.getContext('2d'), R = S * 0.4, m = S / 2, H = c.height; disc ||= base(384); g.clearRect(0, 0, S, H);
  if (n > 0) { const a = g.createRadialGradient(m, m, R * 0.9, m, m, S * 0.5); a.addColorStop(0, `rgba(190,215,255,${0.25 + n * 0.09})`); a.addColorStop(1, 'rgba(120,160,255,0)'); g.fillStyle = a; g.fillRect(0, 0, S, S); }
  g.drawImage(disc, 0, 0, S, S);
  if (n < 6) { g.save(); g.beginPath(); g.arc(m, m, R + 1, 0, 7); g.clip(); const d = n / 6 * R * 1.9;   // 黑影從左邊蓋過來：格數越少，剩下的月牙越細
    g.shadowColor = '#050814'; g.shadowBlur = S * 0.02; g.beginPath(); g.arc(m - d, m, R * 1.02, 0, 7); g.fillStyle = '#0a1024'; g.fill(); g.restore(); }
  g.beginPath(); g.arc(m, m, R, 0, 7); g.strokeStyle = n ? 'rgba(200,220,255,.75)' : '#f2f7ff'; g.lineWidth = Math.max(1.5, S * (n ? 0.008 : 0.022)); if (!n) { g.shadowColor = '#bcd6ff'; g.shadowBlur = S * 0.06; } g.stroke(); g.shadowBlur = 0;
  if (num) { g.font = `bold ${S * 0.17 | 0}px "Microsoft JhengHei","PingFang TC",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = S * 0.03; g.strokeStyle = '#0a1024'; g.strokeText(`${n}／6`, m, H - S * 0.1); g.fillStyle = '#ffffff'; g.fillText(`${n}／6`, m, H - S * 0.1); }
  return c;
}
const URLS = {};
export const moonURL = n => URLS[n] ||= (() => { const c = document.createElement('canvas'); c.width = c.height = 128; return drawMoon(c, n).toDataURL(); })();

// ── 開啟條件、獎勵 ──
const KEY = 'stardust3d-eclipse-v1', rd = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
export const SECRETS = ['n_cereus', 'n_owl', 'n_firefly', 'n_polaris', 'n_crystal', 'n_stele'];
export const found = () => { const f = rd('stardust3d-finds'); return SECRETS.filter(k => f[k]).length; };
export const NEED = 2, ready = () => found() >= NEED;
export const winN = () => rd(KEY).win | 0;
const today = () => new Date().toLocaleDateString('sv');
export const REWARD = { first: { e: 105, g: 260, dew: 6 }, again: { e: 50, g: 60, dew: 1 } };   // 再戰：每天第一次打贏才有月露
export const next = () => { const S = rd(KEY), first = !(S.win | 0); return { first, ...REWARD[first ? 'first' : 'again'], dew: first ? 6 : S.day === today() ? 0 : 1 }; };
export const rewardText = () => { const r = next(); return `⭐ EXP +${r.e}　💰 +${r.g}${r.dew ? `　🌙 月露 +${r.dew}` : ''}`; };
export function win() { const r = next(), S = rd(KEY); S.win = (S.win | 0) + 1; S.day = today(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} return r; }

// ── 影片：走進巢穴才開始存，一次一支；存過的跳過，沒網路就算了（沒有影片會直接放 3D 招式） ──
export const VIDS = ['進場', '銀月三裂爪', '墜月星雨', '變身', '月光潮吼', '月全蝕'].map(n => `月蝕獅王_全畫面_${n}`);
const url = f => new URL('../模型/晨星草原/戰鬥/' + encodeURIComponent(f) + '.mp4', import.meta.url).href;
let going = false;
export async function fetchVids() { if (going || !navigator.onLine) return; going = true;
  for (const f of VIDS) { try { if (await globalThis.caches?.match(url(f))) continue; const r = await fetch(url(f), { priority: 'low' }); if (r.ok) await r.blob(); } catch { going = false; return; } } }
// 存過的影片用本機的檔（斷線也能播）；沒存過就用網址
export async function vidSrc(f) { try { const r = await globalThis.caches?.match(url(f)); if (r) return URL.createObjectURL(await r.blob()); } catch {} return url(f); }
