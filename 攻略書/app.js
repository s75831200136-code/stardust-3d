// ════════ 攻略書互動：勇者卡、魔物圖鑑、加成計算機、題型挑戰、勾選清單 ════════
(function () {
  const G = window.GUIDE, $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // 封面：魔物頭像圈
  $('#ring').innerHTML = G.mons.map(m => `<img src="img/mon_${m.img}.webp" alt="${m.n}" title="${m.n}">`).join('');

  // 勇者卡
  $('#heroes').innerHTML = G.heroes.map(h => `<div class="hero" style="--hc:${h.c}">
    <img src="img/${h.img}.webp" alt="${h.n}" loading="lazy">
    <div><b class="n">${h.n}</b><span class="role">${h.role}</span>
      <div class="d">${h.play}</div>
      <div class="sbars">${h.s.map((v, i) => `<span>${G.stats[i][0]}</span><i title="${G.stats[i][1]} ${v}"><u style="width:${Math.min(100, v / 1.6)}%"></u></i>`).join('')}</div>
    </div></div>`).join('');

  // 戰鬥狀態
  $('#states').innerHTML = G.states.map(([i, n, bad, d, who]) => `<div class="card" style="border-color:${bad ? '#f0b0bc' : '#a8e0be'}">
    <div class="ic">${i}</div><b class="n">${n} <span class="chip ${bad ? 'bad' : 'good'}">${bad ? '壞狀態' : '好狀態'}</span></b>
    <div class="d">${d}<br><small class="mut">${bad ? '誰會讓你中：' : '怎麼得到：'}${who}</small></div></div>`).join('');

  // 戰鬥畫面註解點（位置＝截圖 1280×720 上的百分比）
  [[24, 21], [84, 21], [80, 24.5], [4.5, 69.5], [12, 69.5], [93, 69.5], [33, 80.5], [50, 95.5]].forEach(([x, y], i) => {
    const p = document.createElement('span'); p.className = 'pin'; p.textContent = i + 1; p.style.left = x + '%'; p.style.top = y + '%'; $('#anno').appendChild(p); });

  // 魔物圖鑑卡
  const SUBJ = G.subj;
  $('#mons').innerHTML = G.mons.map((m, k) => `<article class="mon" style="--mc:${m.c}">
    <div class="art"><span class="lv">No.${k + 1}</span><span class="danger" title="危險度">${'⭐'.repeat(m.danger)}</span>
      <img src="img/mon_${m.img}.webp" alt="${m.n}" loading="lazy"></div>
    <div class="bd"><h4>${m.n}</h4><p class="lore">${m.lore}</p>
      <div class="move"><b>⚔ 招式：${m.move}</b>
        <div class="steps">${m.steps.map((s, i) => `${i ? '<em>→</em>' : ''}<span>${s}</span>`).join('')}</div>
        <div style="font-size:15px;margin-top:6px">被打中有 45% 機率：<span class="chip bad">${m.ail[0]} ${m.ail[1]} ${m.ail[2]} 回合</span><small class="mut">${m.ail[3]}</small></div></div>
      <div class="row"><i>🎯 弱點</i><span><span class="chip ${m.weak}">${SUBJ[m.weak]}</span> 答對 ×1.4</span></div>
      ${m.theme ? `<div class="row"><i>📚 主題</i><span><span class="chip ${m.theme}">${m.theme === 'chinese' ? '國語＋古詩' : SUBJ[m.theme]}</span> 一場有一半題目</span></div>` : ''}
      <div class="row"><i>👀 認牠</i><span>${m.idle}</span></div>
      <div class="row"><i>📍 出沒</i><span>${m.where.map(w => `${w[0]}・${w[1]} <b>${w[2]}</b>`).join('<br>')}</span></div>
      <div class="row"><i>🎒 掉落</i><span>${m.drop.map(d => `${d[0]} <small class="mut">${d[1]}%</small>`).join('、')}</span></div>
      <div class="how">🗝️ ${m.how}</div>
    </div></article>`).join('') + `<article class="quick"><h4>🎯 弱點速查表</h4><p style="font-size:15px;margin:0 0 6px;color:#d8e2ff">遇到牠，就用這一科狠狠打！</p>
    <table>${G.mons.map(m => `<tr><td><b>${m.n}</b></td><td><span class="chip ${m.weak}">${SUBJ[m.weak]}</span></td><td>${m.ail[0]} ${m.ail[1]}</td></tr>`).join('')}
    <tr><td><b>👑 古樹守衛</b></td><td><span class="chip math">數學</span></td><td>⚡☁️💔</td></tr>
    <tr><td><b>👑 星焰獅王</b></td><td><span class="chip english">英文</span></td><td>💔🥀🔥</td></tr></table>
    <p style="font-size:14.5px;color:#d8e2ff;margin:10px 0 0">第三欄是牠會讓你中的壞狀態。</p></article>`;

  // 加成計算機
  const cr = $('#cr'), on = new Set();
  function calc() {
    const c = +cr.value; $('#cv').textContent = c;
    let m = 1 + Math.min(0.32, (c - 1) * 0.08); const why = c > 1 ? [`連擊 ×${m.toFixed(2)}`] : [];
    document.querySelectorAll('#ctg button').forEach(b => { if (on.has(b)) { m *= +b.dataset.m; why.push(`${b.dataset.n} ×${b.dataset.m}`); } });
    $('#cbig').textContent = '×' + m.toFixed(2);
    $('#cbar').style.width = Math.min(100, m / 12 * 100) + '%';
    $('#cwhy').textContent = why.length ? why.join(' × ') + ` ＝ 平常的 ${m.toFixed(2)} 倍` : '點上面的按鈕，把加成疊起來！（以連擊能力 100 計算）';
  }
  cr.oninput = calc;
  document.querySelectorAll('#ctg button').forEach(b => b.onclick = () => { on.has(b) ? on.delete(b) : on.add(b); b.classList.toggle('on'); calc(); });
  calc();

  // 題型挑戰區
  let right = 0, done = 0;
  const sc = () => $('#score').textContent = `🎯 答對 ${right} / ${done}　（共 ${G.qs.length} 題）`;
  const NUM = ['1', '2', '3', '4', '5'];
  $('#qs').innerHTML = G.qs.map((q, i) => `<div class="q" data-s="${q.s}" data-i="${i}">
    <div class="hd"><span class="chip ${q.s}">${SUBJ[q.s]}</span><span class="chip">${q.g}・${q.u}</span><span class="lvl" title="難度">${'★'.repeat(q.d)}</span></div>
    ${q.pass ? `<div class="pass">📖 ${esc(q.pass)}</div>` : ''}
    <div class="t">${esc(q.q)}</div>
    ${q.words ? `<div class="words">${q.words.map(w => `<span>${esc(w)}</span>`).join('')}</div><button class="reveal">想好了，看答案 ▶</button>`
      : `<div class="op">${q.o.map((o, k) => `<button data-n="${NUM[k]}" data-k="${k}">${esc(o)}</button>`).join('')}</div>`}
    <div class="res">${q.words ? `<div class="v">✅ 答案：${esc(q.ans)}</div>` : `<div class="v"></div>`}💡 ${esc(q.tip)}</div></div>`).join('');
  // 列印／PDF 用：題目卡不洩答案，答案集中在書末「解答頁」
  { const k = document.createElement('section'); k.className = 'chap printonly'; k.id = 'keys'; k.style.setProperty('--c', 'var(--c6)');
    k.innerHTML = `<div class="band"><div class="no">✔</div><div><h2>題型挑戰區・解答與絕招</h2><p>先自己做完第 6 章，再翻到這裡對答案</p></div></div><div class="inner"><ol class="keys">${G.qs.map(q => `<li><b>${q.words ? esc(q.ans) : `(${NUM[q.a]}) ${esc(q.o[q.a])}`}</b><br><span>💡 ${esc(q.tip)}</span></li>`).join('')}</ol></div>`;
    document.querySelector('footer').before(k); }
  const openAll = () => document.querySelectorAll('details').forEach(d => d.open = true);
  window.addEventListener('beforeprint', openAll); if (/print/.test(location.search)) openAll();
  $('#qs').addEventListener('click', e => {
    const card = e.target.closest('.q'); if (!card) return; const q = G.qs[+card.dataset.i];
    if (e.target.closest('.reveal')) { card.classList.add('show'); e.target.remove(); return; }
    const b = e.target.closest('.op button'); if (!b || b.disabled) return;
    const k = +b.dataset.k, ok = k === q.a; done++; if (ok) right++;
    card.querySelectorAll('.op button').forEach((x, j) => { x.disabled = true; if (j === q.a) x.classList.add('ok'); else if (j === k) x.classList.add('no'); });
    card.querySelector('.res .v').innerHTML = ok ? '⭕ 答對了！太強了！' : `❌ 正確答案是：${esc(q.o[q.a])}`;
    card.classList.add('show'); sc();
  });
  document.querySelectorAll('#qtabs button').forEach(b => b.onclick = () => {
    document.querySelectorAll('#qtabs button').forEach(x => x.classList.toggle('on', x === b));
    document.querySelectorAll('#qs .q').forEach(c => c.style.display = b.dataset.f === 'all' || c.dataset.s === b.dataset.f ? '' : 'none');
  });
  sc();

  // 勾選清單（存在這台裝置；攻略書自己的 key，不碰遊戲存檔）
  const KEY = 'stardust3d-guide-v1';
  const rd = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const st = rd();
  document.querySelectorAll('.check li').forEach(li => {
    if (!(li.childNodes.length === 1 && li.firstElementChild?.tagName === 'SPAN')) { const sp = document.createElement('span'); sp.append(...li.childNodes); li.appendChild(sp); }   // 勾選框旁的文字包成一塊，粗體才不會被拆開
    if (st[li.dataset.k]) li.classList.add('done');
    li.addEventListener('click', e => { if (e.target.closest('details')) return; li.classList.toggle('done');
      const s = rd(); s[li.dataset.k] = li.classList.contains('done') ? 1 : 0; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} });
  });

  // 進場動畫、目前章節、回到頂端
  { const o = new URLSearchParams(location.search).get('only'); if (o) document.querySelectorAll('header.cover,section.chap').forEach(s => { if (!o.split(',').includes(s.id)) s.style.display = 'none'; }); }   // 截圖檢查用：只看某幾章
  if (/noanim/.test(location.search)) document.documentElement.classList.add('noanim'), document.querySelectorAll('.rv').forEach(el => el.classList.add('in'));   // 截圖檢查用
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.04 });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));
  const chs = [...document.querySelectorAll('section.chap[id^=c]')], links = [...document.querySelectorAll('nav.top a.ch')];
  const tt = $('#totop'); tt.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
  addEventListener('scroll', () => {
    tt.classList.toggle('on', scrollY > 600);
    let cur = ''; for (const s of chs) if (s.getBoundingClientRect().top < 140) cur = s.id;
    links.forEach(a => { const o = a.getAttribute('href') === '#' + cur; if (o !== a.classList.contains('on')) { a.classList.toggle('on', o); if (o) a.scrollIntoView({ block: 'nearest', inline: 'center' }); } });
  }, { passive: true });
})();

// ── 在遊戲裡（冒險手冊的「📕 攻略書」）打開時：最後的按鈕改成「回到遊戲」，Esc 也能關 ──
if (window.parent !== window) {
  const back = () => window.parent.postMessage('closeGuide', '*');
  const go = document.querySelector('#c7 a.go'); if (go) { go.textContent = '⚔️ 回到遊戲，繼續冒險！'; go.addEventListener('click', e => { e.preventDefault(); back(); }); }
  addEventListener('keydown', e => { if (e.code === 'Escape') back(); });
}
