// ════════ 攻略書：依 全圖鑑.js（遊戲資料自動產生）畫出圖鑑、首領、新地圖、城鎮、生活小知識；這裡只寫「位置怎麼說」和謎題答案 ════════
(function () {
  const G = window.GUIDE, A = G.all, N = A.count, $ = s => document.querySelector(s), SUBJ = G.subj;
  const ICON = { 星落鎮: '🏘️', 晨星草原: '🌾', 迷霧森林: '🌲', 風鳴山谷: '⛰️', 星落遺跡: '🏛️', 石語城: '📚', 雷光高原: '⚡', 星砂海岸: '🏖️', 潮汐港: '⚓' };
  const COL = { 晨星草原: '#4a9a3a', 迷霧森林: '#2a7a6a', 風鳴山谷: '#3a8ac8', 星落遺跡: '#8a6ab8', 雷光高原: '#b8902a', 星砂海岸: '#2a9ab8', 石語城: '#5a6a9a', 潮汐港: '#2a6a9a' };
  document.querySelectorAll('[data-n]').forEach(e => { if (e.dataset.n in N) e.textContent = N[e.dataset.n].toLocaleString(); });
  document.querySelectorAll('[data-bank]').forEach(e => e.textContent = A.bank[e.dataset.bank].toLocaleString());
  // 24 題的選項跟著題庫（6 個）
  G.qs.forEach((q, i) => { if (A.qopt[i]) { q.o = A.qopt[i].o; q.a = A.qopt[i].a; } });

  // ── 魔物卡 ──
  const RUIN = n => G.mons.find(m => m.n === n), PIC = { 風鈴蛾: 1, 峭壁山羊: 1, 旋風蝠: 1, 嵐石獸: 1, 嵐羽鷹王: 1 };
  const img = n => RUIN(n) ? `img/mon_${RUIN(n).img}.webp` : n === '古樹守衛' ? 'img/mon_treant.webp' : n === '星焰獅王' ? 'img/mon_lion.webp' : PIC[n] ? `img/mon_${n}.webp` : `../模型/圖鑑/${n}.webp`;
  const chip = s => `<span class="chip ${s}">${SUBJ[s]}</span>`, lv = m => m.lv[0] === m.lv[1] ? `Lv${m.lv[0]}` : `Lv${m.lv[0]}～${m.lv[1]}`;
  const WH = { 晨星草原草露史萊姆: '南邊草地', 迷霧森林草露史萊姆: '森林入口草地' };
  const card = (m, map) => { const r = RUIN(m.n); return `<article class="mon${m.rare ? ' rare' : ''}" style="--mc:${r?.c || COL[map]}">
    <div class="art"><span class="lv">${lv(m)}</span>${m.rare ? '<span class="danger">✨ 稀有</span>' : ''}<img src="${img(m.n)}" alt="${m.n}" loading="lazy"></div>
    <div class="bd"><h4>${m.n}</h4><p class="lore">${m.lore}</p>
      <div class="move"><b>⚔ 招式：${m.moves.join('、')}</b>${r ? `<div class="steps">${r.steps.map((s, i) => `${i ? '<em>→</em>' : ''}<span>${s}</span>`).join('')}</div>` : ''}
        <div style="font-size:15px;margin-top:6px">被打中有 ${A.ailRate[0]}% 機率：<span class="chip bad">${m.ail[0]} ${m.ail[1]} ${m.ail[2]} 回合</span><small class="mut">${m.ail[3]}</small></div></div>
      <div class="row"><i>🎯 弱點</i><span>${chip(m.weak)} 答對 ×1.4</span></div>
      <div class="row"><i>🛡 強項</i><span>${chip(m.strong)} 答錯受傷 ×${A.strongMul}</span></div>
      <div class="row"><i>📚 題目</i><span>${m.subj}</span></div>
      <div class="row"><i>📍 出沒</i><span>${WH[map + m.n] || m.where}</span></div>
      <div class="row"><i>🎒 掉落</i><span>${m.drop.map(d => `${d[0]} <small class="mut">${d[1]}%</small>`).join('、')}</span></div>
      <div class="how">🗝️ ${m.tip}</div></div></article>`; };
  $('#mons').className = ''; $('#mons').innerHTML = A.wild.map((w, i) => { const L = A.maps[w].mons; return `<details class="dexmap" ${i ? '' : 'open'} style="--c:${COL[w]}"><summary>${ICON[w]} ${w}：${L.length} 種魔物（${lv({ lv: [Math.min(...L.map(m => m.lv[0])), Math.max(...L.map(m => m.lv[1]))] })}）</summary><div><div class="mons">${L.map(m => card(m, w)).join('')}</div></div></details>`; }).join('')
    + `<article class="quick"><h4>🎯 弱點速查表</h4><p style="font-size:15px;margin:0 0 6px;color:#d8e2ff">遇到牠，就用弱點科目狠狠打！最右邊是牠會讓你中的壞狀態。</p><div class="quickgrid">${A.wild.map(w => `<table><tr><td colspan="3"><b>${ICON[w]} ${w}</b></td></tr>${A.maps[w].mons.map(m => `<tr><td>${m.rare ? '✨ ' : ''}${m.n}</td><td>${chip(m.weak)}</td><td>${m.ail[0]} ${m.ail[1]}</td></tr>`).join('')}<tr><td><b>👑 ${A.boss[w].n}</b></td><td>${chip(A.boss[w].weak)}</td><td>${[...new Set([...A.boss[w].p1, ...A.boss[w].p2, ...A.boss[w].kinds].map(k => k.ail[0]))].join('')}</td></tr></table>`).join('')}</div></article>`;

  // ── 首領卡 ──
  const MORE = {
    晨星草原: { at: '晨星祭壇（高原上，從最西邊的風之坡道上去）', shot: [['shot_treant_intro', '古樹守衛登場']], sec: ['<b>根鬚纏繞</b>和<b>萬根囚籠</b>打中你的時候，它會<b>吸回 5% 生命</b>！看到預告是這兩招，那一題要特別認真。', '先去古樹之丘幫<b>護林人松柏</b>點亮樹根，他會偷偷告訴你弱點。'] },
    迷霧森林: { at: '獅王巢穴（西南最深處）', shot: [['shot_boss_intro', '星焰獅王登場'], ['shot_boss', '血條下面會預告「下一招」'], ['shot_boss_hit', '🦁 烈焰飛撲！']], sec: ['打獅王前，先到林間泉水<b>免費回滿血</b>。', '<b>獅王焰心</b>是隱藏配方「星君斷空劍」的材料！'] },
    風鳴山谷: { at: '鷹王之巔（過了鳴風吊橋，沿著北邊的山路往上走）', sec: ['旋風羽刃和天穹颶風會讓選項看不清楚。先不要急，等字清楚一點再選。'] },
    星落遺跡: { at: '星核神殿頂（走上神殿正面的大階梯）', sec: ['隕星連墜會<b>灼傷</b>：每回合扣血。血少的時候先喝藥水再答題。'] },
    雷光高原: { at: '雷王座（東北邊的高台，沿著長坡道走上去）', sec: ['龍皇的招式大多會<b>麻痺</b>：連續答對的次數不會增加，所以連擊加成要慢慢累積。'] },
    星砂海岸: { at: '海皇礁（沿著珊瑚堤道走到海上）', sec: ['月弧尾刃會<b>破甲</b>：下一題答錯會更痛，所以下一題要特別小心。'] },
  };
  const NEM = { 古樹守衛: '狂焰鬥士・焰牙', 星焰獅王: '月影刺客・夜', 嵐羽鷹王: '疾風弓手・颯', 星核巨像: '星辰法師・瑠星', 雷霆龍王: '鋼盾騎士・雷恩', 星潮鯨皇: '星落勇者・晨' };   // 跟 資料/首領挑戰.js 的 NEMESIS 一樣
  const mv = L => L.map(k => `${k.t} <small>${k.ail[0]}${k.ail[1]}</small>`).join('<br>');
  $('#bosses').innerHTML = A.wild.map(w => { const b = A.boss[w], x = MORE[w]; return `<h3>${ICON[w]} ${b.n} → ${b.fin}</h3><div class="boss">
    <div class="evo2"><figure><img src="${img(b.n)}" alt="${b.n}" loading="lazy"><figcaption>${b.n}</figcaption></figure><em>➜</em><figure class="fin"><img src="img/final_${b.fin}.webp" alt="${b.fin}" loading="lazy"><figcaption>👑 最終形態・${b.fin}</figcaption></figure></div>
    <div class="info"><p style="color:#ffe8c0;margin:2px 0 8px">${b.lore}<br>變身之後：「${b.sub}」</p>
      <p><span class="chip">👑 Lv${b.lv0} 起</span><span class="chip">📝 20 題</span><span class="chip">⚔ 剋星：${NEM[b.n]} ×1.25</span><span class="chip">📈 建議 Lv${b.lv0 - 2} 以上</span><span class="chip">🎯 弱點：${SUBJ[b.weak]}</span><span class="chip">🛡 強項：${SUBJ[b.strong]}</span></p>
      <p style="font-size:16px">📍 ${w}・${x.at}</p><p style="font-size:16px">🏆 第一次打贏：經驗 +${b.exp}、金幣 +${b.gold}、${b.drop.map(d => d[0] + ' ×' + d[1]).join('、')}<br>🔁 再戰：經驗 +${b.again[0]}、金幣 +${b.again[1]}</p><p style="font-size:16px">⚔️ 打贏<b>普通</b>開<b>英雄</b>，打贏英雄開 🌟<b>傳說</b>（都是最多 28 題）。英雄第一次打贏，一定拿到這張圖的<b>稀有核心</b>；傳說<b>不能用道具</b>，出發前先補滿血！</p>${{ 古樹守衛: '<p style="font-size:16px">🌳 英雄、傳說會出現<b>年輪連環題</b>：2～3 題連在一起，後面要用到前面的答案。全部答對，最後一下傷害 <b>×2</b>；有答錯，牠會回一點血。</p>', 星焰獅王: '<p style="font-size:16px">🔥 英雄有<b>三道火焰</b>、傳說有兩道，自己選一題：1 星傷害 ×1.2、2 星 ×1.5、3 星 <b>×2</b>。答錯會灼傷 2 回合，沒把握就先選 1 星。</p>', 嵐羽鷹王: '<p style="font-size:16px">🦅 英雄、傳說有<b>風捲線索</b>：先看問題，找出用不到的句子（英雄 1 句、傳說 2 句）再作答。都對傷害 <b>×2</b>，有錯會破甲 2 回合。</p>', 星核巨像: '<p style="font-size:16px">🗿 英雄、傳說有<b>符文密碼</b>：把線索合在一起想，猜出胸口的鎖。答對巨像<b>破甲 3 回合</b>，答錯接下來 4 題傷害減半。</p>', 雷霆龍王: '<p style="font-size:16px">🐉 英雄、傳說有<b>雷雲預告</b>：雷照規律打，先找出規律，在接下來 3 次裡的<b>兩次重擊</b>放避雷針，放對就完全擋下。傳說會有一格看不清，要自己補。</p>', 星潮鯨皇: '<p style="font-size:16px">🐋 英雄、傳說有<b>潮汐規律</b>：潮水照規律漲退（英雄 3 個一組、傳說 5 個一組）。<b>退潮攻擊</b>傷害 ×1.5，<b>漲潮守護</b>完全擋下一次攻擊；漲潮時攻擊傷害會減半。</p>' }[b.n] || ''}${['古樹守衛', '星焰獅王', '嵐羽鷹王', '星核巨像'].includes(b.n) ? '<p style="font-size:16px">👀 英雄、傳說變身時會放大招，先看提示再選：<b>滿天都是 → 🛡️ 防禦</b>、<b>看得出打在哪裡 → 💨 閃避</b>、<b>集氣很久 → ⚔️ 反擊</b>。選對傷害減半，每隻首領的招式都固定。</p>' : ''}</div>
    <div class="phases"><div class="ph"><b>第一階段</b><div class="hpbar"><i style="left:66%;right:0"></i></div>血量 100% → 66%<br>${mv(b.p1)}</div>
      <div class="ph"><b>${b.p2n}</b><div class="hpbar"><i style="left:33%;right:34%"></i></div>血量 66% → 33%，攻擊力 ×1.15<br>${mv(b.p2)}</div>
      <div class="ph"><b>最終形態・${b.fin}</b><div class="hpbar"><i style="left:0;right:67%"></i></div>血量剩 1/3 → <b style="display:inline">變身！</b>攻擊力 ×1.3<br>${mv(b.kinds)}</div></div>
    ${x.shot ? `<div class="shotgrid" style="padding:0 20px 20px">${x.shot.map(s => `<figure><img src="img/${s[0]}.webp" alt="${s[1]}" loading="lazy"><figcaption style="color:#ffd8a8">${s[1]}</figcaption></figure>`).join('')}</div>` : ''}</div>
    <div class="secret"><b class="t">打${b.n}的勇者祕技</b>① 弱點是<b>${SUBJ[b.weak]}</b>（答對 ×1.4），強項是<b>${SUBJ[b.strong]}</b>（答錯受傷 ×${A.strongMul}），遇到強項科目要多想一下。<br>${x.sec.map((s, i) => '②③④'[i] + ' ' + s).join('<br>')}</div>`; }).join('');

  // ── 新地圖和兩座城鎮：路線、寶箱位置（順序＝遊戲裡的寶箱順序）、碎片、謎題 ──
  const LAND = {
    風鳴山谷: { id: 'v', in: '從迷霧森林獅王巢穴後面的拱門走過來，或用星門傳送', bg: '#dcecc8', path: [[0, 96], [0, 40], [0, -22], [27, -56], [8, -80]],
      route: [['風口小徑', '打風鈴蛾暖身'], ['風鈴林', '往西，找鈴婆婆'], ['風車梯田', '往東，解風向謎題'], ['鳴風吊橋', '過橋到北岸'], ['鷹王之巔', '走山路上去挑戰']],
      gate: [[0, 101, '↓ 星落鎮'], [-16, -101, '↑ 星落遺跡']], land: [['🎐', -50, 46, '風鈴林'], ['🌾', 70, 50, '風車梯田'], ['🌉', 0, 8, '鳴風吊橋'], ['🔭', -34, -34, '雲端瞭望台'], ['🐑', 60, -40, '牧羊高地'], ['🪨', -62, -64, '嵐石原']], boss: [0, -86], frag: [-99, -60],
      chest: ['入口的小徑旁邊', '風鈴林的南邊', '風車梯田的東南邊', '峽谷河灘的最西邊', '吊橋北岸', '牧羊高地（先完成小雲的「羊毛捆算一算」）', '雲端瞭望台上面', '嵐石原的西北邊', '鈴婆婆旁邊（先完成「鈴婆婆的風鈴」）', '風車梯田的最高處（先解開「風向謎題」）', '瞭望台的山坡下（先完成「地圖繪師的石堆」）'],
      fragT: '西邊山壁的<b>旋風裂縫</b>，走到最裡面', puz: [['🌬️ 風向謎題', '梯田有三座風車，扇葉要朝哪一邊才轉得最快？每按一次轉 45 度。', '風從<b>西北方</b>吹來，所以三座都要轉到「<b>扇葉朝西北</b>」。寶箱裡有<b>嵐羽飾帶：爆擊率 +5%</b>。']] },
    星落遺跡: { id: 'r', in: '從風鳴山谷北邊走過來，或用星門傳送', bg: '#e8dcc4', path: [[0, 96], [0, 52], [30, 24], [30, -28], [0, -48], [0, -76]],
      route: [['斷柱大道', '從南邊的入口往北走'], ['古代市集', '往西，找石硯'], ['星隕湖', '走落星橋到湖中央的小島'], ['觀星台', '往東，找星瑤'], ['星核神殿', '走上大階梯挑戰']],
      gate: [[9, 103, '↓ 風鳴山谷'], [-100, 46, '石語城']], land: [['🏺', -60, 56, '古代市集'], ['💎', 60, 56, '星晶碎片坡'], ['💧', 0, -21, '星隕湖'], ['🔭', 72, -20, '觀星台'], ['🗿', 60, -60, '石像花園'], ['🌟', -60, -62, '星門殘柱']], boss: [0, -86], frag: [-99, -46],
      chest: ['入口的西邊', '古代市集的西北邊', '星晶碎片坡的東南邊', '星隕湖的西南邊', '石像花園的西邊', '湖中央的落星島上', '觀星台的東北邊', '古代市集（先完成石硯的「拼回石板」）', '觀星台的西邊（先完成星瑤的「觀星台算一算」）', '水道迴廊旁邊（先完成阿渠的「打開 3 個水閘」）', '星門殘柱的東邊（先解開「星門謎題」）'],
      fragT: '西邊坑壁的<b>地下書庫</b>：從星門殘柱再往西走，進到石門後面', puz: [['💧 三個水閘', '水從高的地方往低的地方流，要先開哪一個？', '從<b>最北邊（上游）</b>開始，往南一個一個開。順序錯了會全部關上，再試一次就好。'], ['🌟 星門謎題', '四根符文石柱，分別要轉成日、月、星、山的哪一個？', '北＝⭐ 星、東＝🌙 月、南＝⛰️ 山、西＝☀️ 日。寶箱裡有<b>星紋石環：必殺能量多累積 10%</b>。']] },
    雷光高原: { id: 't', in: '從石語城的北門走過來，或用星門傳送', bg: '#ddd4ec', path: [[0, 96], [0, 22], [24, -36], [54, -60], [64, -70]],
      route: [['高原入口', '打雷絨鼠暖身'], ['雷光工坊', '往東，找阿電'], ['避雷塔', '中央廣場，解避雷針謎題'], ['雲海觀景台', '西北邊，學數雷聲'], ['雷王座', '沿著長坡道上去挑戰']],
      gate: [[0, 103, '↓ 石語城'], [100, 28, '星砂海岸']], land: [['💧', -56, 56, '鏡雷湖'], ['🗼', 0, 0, '避雷塔'], ['🏭', 56, 56, '雷光工坊'], ['💎', 78, -8, '雷晶礦坑'], ['🪨', -40, 8, '岩柱林'], ['☁️', -58, -74, '雲海觀景台'], ['🌾', 0, -64, '靜電草原'], ['🏛️', -70, -12, '天雷柱']], boss: [64, -70], frag: [-78, -20],
      chest: ['高原入口的西邊', '鏡雷湖的西南邊', '雷光工坊的東南邊', '岩柱林的北邊', '雷王座的西邊（高原最北邊）', '雷晶礦坑的東北邊', '觀景台後面，最西北的角落', '雷光工坊（先完成阿電的「讓燈泡亮起來」）', '雷晶礦坑（先完成老銅的「雷晶排排站」）', '雲海觀景台（先完成雲晴的「數雷聲」）', '避雷塔旁邊（先解開「避雷塔的祕密」）'],
      fragT: '西邊的<b>天雷柱</b>柱頂：繞著柱子一圈一圈往上走。打雷的時候，會看到它一閃一閃', puz: [['💡 讓燈泡亮起來', '6 樣東西裡，哪 3 樣是電走得過去的「導體」？', '<b>湯匙、銅線、鑰匙</b>，都是<b>金屬</b>做的。橡膠、木頭、塑膠會擋住電，叫做「絕緣體」。家裡的插座絕對不能拿東西去碰！'], ['⚡ 避雷塔的祕密', '轉動一根避雷針，它和<b>左右兩根</b>都會一起改變。要怎麼讓 5 根全部亮起來？', '一開始有兩根是亮的。把<b>亮著的那兩根</b>和<b>它們中間那一根</b>，各轉一次，5 根就全亮了！如果已經轉亂了，試久一點會有一根針閃給你看，那就是提示。寶箱裡有<b>雷光徽章：先攻機率 +10%</b>。']] },
    星砂海岸: { id: 'h', in: '從雷光高原的東邊走過來，或用星門傳送', bg: '#f4e6bc', sea: -44, path: [[0, 96], [0, 22], [20, -34], [42, -70], [42, -82]],
      route: [['椰林入口', '打椰殼猴暖身'], ['貝殼漁村', '往東，找阿海奶奶'], ['潮汐鐘', '中央廣場，撥對 3 個時刻'], ['星砂灘', '退潮後走到星光嶼'], ['海皇礁', '走珊瑚堤道去挑戰']],
      gate: [[0, 103, '↓ 雷光高原'], [100, 58, '潮汐港']], land: [['💧', -56, 52, '藍潟湖'], ['🕰️', 0, 2, '潮汐鐘'], ['🐚', 56, 50, '貝殼漁村'], ['⛵', 74, -22, '沉船灣'], ['🔭', -70, -14, '望海崖'], ['⭐', -14, -34, '星砂灘']], boss: [42, -84], frag: [-34, -86],
      chest: ['椰林入口的西邊', '藍潟湖的西南邊', '貝殼漁村的東南邊', '星砂灘的西北邊', '廣場往沉船灣的路上', '沉船灣的東南邊', '望海崖的西南邊', '貝殼漁村（先完成阿海奶奶的「剛剛好的貝殼」）', '藍潟湖的東邊（先完成小藍的「送小海龜回家」）', '沉船灣的海盜寶藏（先完成大船叔的「瓶中信」）', '潮汐鐘旁邊（先解開「潮汐鐘的祕密」）'],
      fragT: '海上的<b>星光嶼</b>：先解開潮汐鐘的祕密，海水退下去，才會出現星光小路', puz: [['🕰️ 潮汐鐘的祕密', '廣場上有三塊石碑，每一塊寫著一個時刻。把大鐘的長針和短針撥到對的地方，再敲鐘。', '第一個 <b>3 點 30 分</b>、第二個 <b>7 點 15 分</b>、第三個 <b>10 點 50 分</b>。寶箱裡有<b>潮汐懷錶：閃避率 +5%</b>。']] },
    石語城: { id: 's', town: 1, in: '在星落遺跡的西邊；從北門出去就是雷光高原', half: 72, bg: '#dfe2ea',
      gate: [[66, 0, '星落遺跡'], [46, -68, '雷光高原']], land: [['⛲', 0, 0, '廣場'], ['📚', 0, -50, '圖書館'], ['🏛️', -52, -8, '神殿'], ['🔬', 36, -42, '圖鑑研究所'], ['🗿', 0, 46, '解讀廣場'], ['💧', -38, -36, '墨池']],
      chest: ['圖鑑研究所的東南邊', '東南邊的房子旁邊', '墨池的西北邊', '圖書館後面的小花園', '神殿後面（先解開「貓頭鷹的密碼」）'],
      puz: [['🦉 貓頭鷹的密碼', '城裡有 4 隻貓頭鷹石像，每一隻說一個數字題。照順序排起來，就是密碼。', '3 個 3＝<b>9</b>、15－8＝<b>7</b>、10 分給 5 個人＝<b>2</b>、正方形有 <b>4</b> 個邊 → <b>9724</b>。寶箱裡有<b>賢者書籤</b>：多拿金幣的機率 +5%。']],
      shop: '⚒ 石匠磐叔：石紋護腕 400（答錯少扣 5%）、星文指環 500（爆擊率 +3%）、古語墜鍊 450（必殺能量 +8%）、遺跡星紋片 180（一天最多 3 片）　🍵 茶館茗姨：石語熱茶 18（HP 馬上回滿）' },
    潮汐港: { id: 'b', town: 1, in: '在星砂海岸的東邊', half: 72, bg: '#e6e0cc',
      gate: [[-64, 0, '星砂海岸']], land: [['⚓', 0, 0, '廣場'], ['🧭', 35, 1, '航海公會'], ['🚢', -50, -20, '造船塢'], ['🗼', 57, -51, '燈塔岬'], ['🛒', -20, 30, '交易所'], ['🛏️', 20, 30, '旅店'], ['🌍', 26, 11, '地球儀']],
      chest: ['西邊城門的南邊', '旅店的東邊', '港口的最南邊', '燈塔岬下面的海蝕洞', '老船鐘旁邊（先解開「老船鐘的祕密」）'],
      puz: [['🔔 老船鐘的祕密', '8 點半敲 1 下、9 點敲 2 下、9 點半敲 3 下……看時間，要敲幾下？', '<b>每過半小時，就多敲 1 下</b>。從 8 點半開始，一格一格往上數。寶箱裡有<b>航海羅盤：爆擊率 +4%</b>。']],
      shop: '🧭 航海公會：水手繩環 450（答錯少扣 5%）、船長望遠鏡 550（先攻機率 +5%）、藍海耳環 500（閃避率 +3%）　🍲 旅店橘嬸：海鮮濃湯 18（HP 馬上回滿）　🔁 交易商巴魯：用材料換材料，每天換法不一樣' },
  };
  const LIST = Object.keys(LAND), order = ['風鳴山谷', '星落遺跡', '石語城', '雷光高原', '星砂海岸', '潮汐港'];
  $('#lands').innerHTML = order.map(n => { const L = LAND[n], M = A.maps[n]; if (L.chest.length !== M.chests.length) console.error('攻略書：寶箱數不合', n);
    return `<h3>${ICON[n]} ${n}${L.town ? '（城鎮）' : ''}</h3><p>🚶 ${L.in}。${L.town ? '這裡<b>沒有魔物</b>，可以慢慢逛。' : `這裡有 ${M.mons.length} 種魔物，首領是<b>${M.boss}</b>。`}</p>
    <div class="mapwrap" id="map_${L.id}"></div>
    ${L.route ? `<div class="flow" style="--c:var(--c4)">${L.route.map((r, i) => `<div class="st"><span class="k">${i + 1}</span><b>${r[0]}</b><span>${r[1]}</span></div>`).join('')}</div>` : ''}
    <h4>📦 寶箱 ×${M.chests.length}${L.fragT ? '、✨ 碎片 ×1' : ''}</h4><ul class="check" data-g="${L.id}">${L.chest.map((c, i) => `<li data-k="${L.id}${i + 1}"><span>${M.chests[i].lock ? '🔒 ' : ''}${c}：<b>${M.chests[i].text.replace(/（放進[^）]*）/g, '')}</b></span></li>`).join('')}${L.fragT ? `<li data-k="${L.id}f"><span>✨ 星紋碎片：${L.fragT}</span></li>` : ''}</ul>
    <h4>🧩 謎題（先自己想，真的卡住再看答案）</h4><div class="grid" style="--w:280px">${L.puz.map(p => `<div class="card"><b class="n">${p[0]}</b><div class="d">${p[1]}<details style="--c:var(--c4)"><summary>看答案</summary><div>${p[2]}</div></details></div></div>`).join('')}</div>
    <div class="tw"><table><tr><th>任務</th><th>找誰／在哪裡</th><th>要做什麼</th></tr>${M.quests.map(q => `<tr><td>${q.n}</td><td>${q.who}</td><td>${q.what.replace(/（\d+\/\d+）$/, '')}</td></tr>`).join('')}</table></div>
    ${L.shop ? `<div class="tip"><b class="t">這裡的商店</b>${L.shop}</div>` : ''}<p class="mut">✨ 這裡還藏著 ${M.finds} 個小發現，冒險手冊的「小發現」有線索。</p>`; }).join('');

  // ── 地圖 SVG ──
  const F = 'font-family="Microsoft JhengHei,PingFang TC,sans-serif" font-weight="bold"';
  const T = (x, z, s, k = 4, c = '#2a1d0c') => `<text x="${x}" y="${z}" font-size="${k}" fill="${c}" text-anchor="middle" ${F} paint-order="stroke" stroke="#fff" stroke-width="${k * 0.28}" stroke-linejoin="round">${s}</text>`;
  for (const n of LIST) { const L = LAND[n], M = A.maps[n], H = L.half || 104, k = H / 104, mc = {}; const pal = ['#2eb88a', '#c84a6a', '#3a8ae8', '#c88a3a', '#8a5ad8', '#2a9a9a', '#d85a2a', '#e0b020']; M.mons.forEach((m, i) => mc[m.n] = pal[i % 8]);
    let b = `<rect x="${-H - 4}" y="${-H - 4}" width="${2 * H + 8}" height="${2 * H + 8}" rx="6" fill="#8a7a5a"/><rect x="${-H}" y="${-H}" width="${2 * H}" height="${2 * H}" rx="4" fill="${L.bg}"/>`;
    if (L.sea) b += `<rect x="${-H}" y="${-H}" width="${2 * H}" height="${H + L.sea}" rx="4" fill="#8ad0ea"/>`; if (n === '潮汐港') b += `<rect x="${-H}" y="${-H}" width="${2 * H}" height="26" rx="4" fill="#8ad0ea"/>`;
    if (n === '風鳴山谷') b += `<rect x="${-H}" y="-8" width="${2 * H}" height="14" fill="#8ad0ea"/><rect x="-3" y="-12" width="6" height="22" fill="#b0844a"/>`; if (n === '星落遺跡') b += `<circle cx="0" cy="-4" r="24" fill="#8ad0ea"/><circle cx="0" cy="-4" r="6.5" fill="${L.bg}"/>`;
    if (L.path) b += `<polyline points="${L.path.map(p => p.join(',')).join(' ')}" fill="none" stroke="#d4a017" stroke-width="1.8" stroke-dasharray="3 2" stroke-linecap="round" stroke-linejoin="round"/>`;
    for (const [e, x, z, s] of L.land) b += `<text x="${x}" y="${z + 2 * k}" font-size="${8 * k}" text-anchor="middle">${e}</text>${T(x, z + 7.5 * k, s, 4.4 * k)}`;
    for (const m of M.mons) for (const [x, z, l] of m.at) b += `<circle cx="${x}" cy="${z}" r="2.7" fill="${mc[m.n]}" stroke="${m.rare ? '#ffe27a' : '#fff'}" stroke-width="${m.rare ? 1.2 : 0.7}"/><text x="${x}" y="${z + 1.2}" font-size="3.2" fill="#fff" text-anchor="middle" ${F}>${l}</text>`;
    M.chests.forEach((c, i) => b += `<text x="${c.x}" y="${c.z + 2 * k}" font-size="${5.5 * k}" text-anchor="middle">📦</text>${T(c.x + 4.4 * k, c.z + 2.4 * k, i + 1, 3.6 * k, '#7a2ad8')}`);
    for (const [x, z, s] of M.npcs || []) b += `<circle cx="${x}" cy="${z}" r="${1.8 * k}" fill="#ffd34a" stroke="#6a4a00" stroke-width=".5"/>${T(x, z - 3 * k, s.split('・').pop(), 3.2 * k, '#5a3a00')}`;
    if (L.frag) b += `<text x="${L.frag[0]}" y="${L.frag[1] + 3}" font-size="8" text-anchor="middle">✨</text>`; if (L.boss) b += `<text x="${L.boss[0]}" y="${L.boss[1] + 3}" font-size="10" text-anchor="middle">👑</text>${T(L.boss[0], L.boss[1] - 7, M.boss, 4.6, '#a01818')}`;
    for (const [x, z, s] of L.gate) b += T(Math.max(-H + 17 * k, Math.min(H - 17 * k, x)), z, '🚪 ' + s, 4.4 * k, '#1a4a8a');
    const el = document.getElementById('map_' + L.id); el.style.overflowX = 'auto'; el.innerHTML = `<svg viewBox="${-H - 4} ${-H - 4} ${2 * H + 8} ${2 * H + 8}" style="min-width:560px;max-width:780px;margin:0 auto" role="img" aria-label="${n}地圖">${b}</svg>` + `<div class="legend2"><span>📦 寶箱（號碼＝下面的順序）</span>${M.mons.map(m => `<span><b style="color:${mc[m.n]}">●</b> ${m.n}</span>`).join('')}</div>`; }

  $('#maptbl').innerHTML = '<tr><th>地方</th><th>魔物</th><th>首領</th><th>寶箱</th><th>小發現</th></tr>' + ['星落鎮', '晨星草原', '迷霧森林', ...order].map(n => { const M = A.maps[n], b = A.boss[n]; return `<tr><td>${ICON[n]} <b>${n}</b></td><td>${M.mons.length ? M.mons.length + ' 種，' + lv({ lv: [Math.min(...M.mons.map(m => m.lv[0])), Math.max(...M.mons.map(m => m.lv[1]))] }) : '沒有魔物'}</td><td>${b ? `${b.n} Lv${b.lv0} 起` : '—'}</td><td>${M.chests.length}</td><td>${M.finds}</td></tr>`; }).join('');
  // ── 生活小知識 ──
  $('#lifetips').innerHTML = A.tips.map(t => `<div class="card"><div class="ic">${t.ic}</div><b class="n">${t.n}</b><div class="d">📍 ${ICON[t.place]} ${t.place}：${t.hint}<details style="--c:var(--c7)"><summary>怎麼算？</summary><div>${t.rule}<br><br><b>生活裡怎麼用：</b>${t.use}<br><br><b>要記得：</b>${t.care}</div></details></div></div>`).join('');
  // ── 材料表：每一種材料誰會掉 ──
  $('#mats').innerHTML = '<tr><th>材料</th><th>誰會掉（機率）</th></tr>' + Object.entries(A.mat).map(([k, L]) => [k, k === '蒼穹星砂' ? L.concat([['其他魔物', A.sand]]) : L]).map(([k, L]) => `<tr><td><b>${k}</b></td><td>${L.sort((a, b) => b[1] - a[1]).map(([n, p]) => `${n} ${p}%`).join('、')}</td></tr>`).join('')
    + A.wild.map(w => A.boss[w]).map(b => `<tr><td>👑 ${b.n}</td><td>第一次打贏一定掉：${b.drop.map(d => d[0] + ' ×' + d[1]).join('、')}</td></tr>`).join('');
})();
