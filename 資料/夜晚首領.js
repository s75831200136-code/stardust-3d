// ════════ 🌙 夜晚首領（v475）：另外 5 張地圖的首領，也有晚上的樣子 ════════
// 在挑戰畫面選「🌙 夜晚」就會變成晚上（打贏英雄才開）。森林的晚上首領是月蝕獅王（黑夜森林）
// 規則用月蝕獅王的月亮（首領機制.js 的 moon）；模型換色在 黑夜森林.js 的 SKIN；全部用現有模型和影片，不多下載、不多開燈
// 強度用 工具/平衡模擬/夜晚首領.mjs 算（晨 Lv50、全英文、28 題）：全對一定贏、94% 約九成、90% 約八成、80% 約三成；血大多會掉到一半以下
import { MOON, moonURL, drawMoon } from './月蝕獅王.js';
export const NB = {
  古樹守衛: { n: '銀月古樹', sub: '晚上才會醒來，數星星的老樹', title: '數星星的人', hp: 1.5, sky: ['#02060c', '#0a2030', '#1c4a58', '#3a7a78'], c: 0x9affe0, end: '「今晚的星星，我數到你這一顆了。」銀月古樹輕輕搖著葉子' },
  嵐羽鷹王: { n: '夜嵐鷹王', sub: '在月亮前面飛來飛去的夜之翼', title: '夜空領航員', hp: 1.5, sky: ['#04020e', '#160c34', '#3a2470', '#7a58b0'], c: 0xc8a8ff, end: '「閉上眼睛，也聽得到風。」夜嵐鷹王飛向月亮，掉下一根紫色的羽毛' },
  星核巨像: { n: '暗星巨像', sub: '太陽下山後，身體裡裝滿星空', title: '星空守夜人', hp: 1.5, sky: ['#020208', '#0c0c26', '#24204e', '#5a3a70'], c: 0xffa0e0, end: '「天黑……不可怕……有星星。」暗星巨像打開手掌，裡面是一小片星空' },
  雷霆龍王: { n: '緋月龍王', sub: '月亮變紅的晚上，才會飛出來的龍', title: '紅月馴龍師', hp: 1.5, sky: ['#0a0206', '#2a0814', '#5c1628', '#a84a3a'], c: 0xff8a70, end: '「紅色的月亮，也很漂亮吧？」緋月龍王打了一個大呵欠，抱著月光睡著了' },
  星潮鯨皇: { n: '深月鯨皇', sub: '載著月亮游過夜海的大鯨魚', title: '月海船長', hp: 1.8, sky: ['#02030e', '#0c1238', '#2a3278', '#8a7ac0'], c: 0xfff0c0, end: '「抓好囉，我載你去看月亮。」深月鯨皇噴出銀色的水花，灑了滿天' } };
const KEY = 'stardust3d-nightboss-v1', rd = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const today = () => new Date().toLocaleDateString('sv');
export const nightN = b => rd().win?.[b] | 0;
export function nightWin(b) {   // 第一次：月露 6 個；之後每天每隻第一次打贏 1 個
  const S = rd(), first = !(S.win?.[b] | 0), dew = first ? 6 : S.day?.[b] === today() ? 0 : 1; (S.win ||= {})[b] = (S.win[b] | 0) + 1; (S.day ||= {})[b] = today(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} return { first, dew };
}
export const DF = b => ({ id: 2, night: 1, name: '夜晚', icon: '🌙', color: '#bcd6ff', hp: NB[b].hp, hit: 1.35, backCut: 0.05, backMin: 0.8, ail: 0.5, n: 28 });
export const nm = (df, b) => df?.night ? NB[b].n : b;

// ── 戰鬥畫面 ──
export function on(df) {   // 開打時：晚上的影片調暗、偏藍
  if (!document.getElementById('nbCss')) { const s = document.createElement('style'); s.id = 'nbCss'; s.textContent = `body.nboss #bt-video video{filter:brightness(.62) saturate(.75) hue-rotate(18deg)}.nb-moon{display:inline-flex;align-items:center;vertical-align:middle;gap:4px;margin-right:12px;padding:0 10px 0 2px;border-radius:20px;background:#050a1ecc;border:1.5px solid #bcd6ff}.nb-moon img{width:30px;height:30px}.nb-moon b{font-size:17px!important;color:#fff!important;white-space:nowrap}`; document.head.appendChild(s); }
  document.body.classList.toggle('nboss', !!df?.night);
}
export const chip = (bars, df, B) => { if (df?.night) bars.querySelector('.bt-boss .sub')?.insertAdjacentHTML('afterbegin', `<span class="nb-moon"><img alt="" src="${moonURL(B.moon ?? MOON.START)}"><b>${B.moon ?? MOON.START}／6</b></span>`); };
export const eclipseDmg = (BAL, B, H, max, ok) => { const { dmg } = BAL.hit({ counter: false, rage: 1, phase: [1, 1, 1.15, 1.3][B.phase], mult: B.st.h.brk ? 1.4 : 1 }); return Math.min(Math.ceil(H.hp) - 1, Math.max(1, Math.round(Math.min(dmg * MOON.HIT, max * MOON.CAP) * (ok ? 0.5 : 1)))); };

// ── 3D 場地：換夜空、大月亮、燈光變暗變藍（不加燈）；白天再打會換回來 ──
export function arena(set, b, { THREE, scene }) {
  const N = NB[b], U = set.userData;
  scene.traverse(o => { if (!o.isHemisphereLight && !o.isDirectionalLight) return; const s = o.userData.nb0 ||= { c: o.color.getHex(), i: o.intensity, g: o.groundColor?.getHex() };
    o.color.setHex(N ? o.isHemisphereLight ? 0x7a98e0 : 0xb8ccff : s.c); o.intensity = s.i * (N ? 0.62 : 1); if (o.groundColor) o.groundColor.setHex(N ? 0x1a2040 : s.g); });
  if (U.nbMoon) U.nbMoon.mo.visible = !!N; U.nbOn = !!N; if (!N) return U.bg;
  const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  U.nbBg ||= cv(1024, 512, g => { const r = g.createLinearGradient(0, 0, 0, 512); [0, 0.4, 0.72, 1].forEach((s, i) => r.addColorStop(s, N.sky[i])); g.fillStyle = r; g.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 260; i++) { const y = Math.random() ** 1.5 * 330, s = Math.random() < 0.08 ? 2.4 : 1.1; g.fillStyle = `rgba(235,242,255,${0.25 + Math.random() * 0.7})`; g.beginPath(); g.arc(Math.random() * 1024, y, s, 0, 7); g.fill(); } });
  if (!U.nbMoon) { const c = document.createElement('canvas'); c.width = 384; c.height = 460; const tx = new THREE.CanvasTexture(drawMoon(c, MOON.START, true)); tx.colorSpace = THREE.SRGBColorSpace;
    const mo = new THREE.Mesh(new THREE.PlaneGeometry(1, 460 / 384), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, depthTest: false, fog: false })); mo.position.set(-0.7, 5.1, -10.5); mo.scale.setScalar(4.9); mo.renderOrder = -1; set.add(mo); U.nbMoon = { c, tx, mo }; }
  const d = (h, k) => new THREE.Color(h).multiplyScalar(k).getHex(), P = (k, g) => ({ r: N.c, ro: k, g: d(N.c, g), f: new THREE.Color(N.sky[1]).getHex(), e: N.c, l: N.c });
  U.nbPH = [null, P(0.45, 0.05), P(0.7, 0.09), P(0.95, 0.14)]; return U.nbBg;
}
export const moonTo = (set, n) => { const M = set?.userData.nbMoon; if (!M) return; drawMoon(M.c, n, true); M.tx.needsUpdate = true; };
export const hideMoon = (set, v) => { const M = set?.userData.nbMoon; if (M) M.mo.visible = !v && !!set.userData.nbOn; };
