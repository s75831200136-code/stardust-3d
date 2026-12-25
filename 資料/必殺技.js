// ════════ 必殺技要答對才放得出來（2026-12-25 yi）：六張地圖＋鏡之湖共用 ════════
// 流程：按「✨ 必殺技」→ 選招（這時返回不扣能量）→ 蓄力 B.ulting → 回到同一題作答
// 答對：放出那一招，取代這題的普通攻擊；答錯：能量歸零、這場的機會用掉；逃跑或戰鬥結束：不扣
const CSS = `.bt-ultnote{margin:6px auto;padding:6px 14px;border-radius:14px;border:2px solid #7cc8ff;background:linear-gradient(90deg,#12305ccc,#3a1f6ccc);color:#fff;font-size:17px;font-weight:bold;text-align:center;box-shadow:0 0 16px #7cc8ff88}
.bt-ultnote b{color:#ffe27a}
.bt-ultwarn{margin:4px 0 8px;font-size:18px;font-weight:bold;color:#ffb0a0;text-align:center}
.bt-ultfail{position:fixed;left:50%;top:34%;transform:translate(-50%,-50%);z-index:60;padding:12px 28px;border-radius:18px;border:3px solid #8a93b8;background:#141a33ee;color:#dfe6ff;font:bold 26px "Microsoft JhengHei","PingFang TC",sans-serif;text-align:center;pointer-events:none;animation:ultfail 1.5s ease-out both}
.bt-ultfail small{display:block;font-size:17px;color:#ffb0a0}
@keyframes ultfail{0%{opacity:0;transform:translate(-50%,-50%) scale(1.5)}15%{opacity:1;transform:translate(-50%,-50%) scale(1)}75%{opacity:1}100%{opacity:0;transform:translate(-50%,-20%) scale(.8)}}`;
const css = () => { if (document.getElementById('btUltCss')) return; const s = document.createElement('style'); s.id = 'btUltCss'; s.textContent = CSS; document.head.appendChild(s); };

export async function pickUlt({ B, PANEL, SKILLS, form }) {   // 選招；選了就進入蓄力
  css(); const pick = await new Promise(res => {
    PANEL.innerHTML = `<div class="bt-q">✨ 選擇必殺技${form ? `<br><small style="font-size:16px;color:#ffe27a">形態加成：最後再補一記「${form}」</small>` : ''}</div><div class="bt-ultwarn">⚠ 答對才放得出來，答錯必殺技會消失！</div><div class="bt-skills">${SKILLS.map((s, i) => `<button data-s="${i}">${s.name}<small>${s.sub}</small><em class="bt-sk-tag">${s.tag}</em></button>`).join('')}</div>
        <div class="bt-row"><button class="bt-run" data-back>↩ 先不用，回去答題</button></div>`;
    PANEL.querySelectorAll('[data-s]').forEach(b => b.onclick = () => res(SKILLS[+b.dataset.s]));
    PANEL.querySelector('[data-back]').onclick = () => res(null);
  });
  if (pick) B.ulting = pick;
}
export const ultNote = B => B.ulting ? `<div class="bt-ultnote">✨ 蓄力中：<b>${B.ulting.name}</b>　答對就放出來，答錯會消失！</div>` : '';
export const ultReady = B => B.energy >= 100 && !B.ultUsed && !B.ulting;
export function ultSpend(B, ok) { const p = B.ulting; B.ulting = null; if (p) { B.energy = 0; B.ultUsed = true; if (ok) B.ultHit = true; } return p; }   // 作答後才扣
export async function ultFail(p, SFX) { css(); const d = document.createElement('div'); d.className = 'bt-ultfail'; d.innerHTML = `💨 必殺失敗<small>「${p.name}」沒有放出來</small>`; document.body.appendChild(d); await new Promise(r => setTimeout(r, 1300)); setTimeout(() => d.remove(), 250); }
