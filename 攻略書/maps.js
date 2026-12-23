// ════════ 攻略書地圖：用 SVG 畫三張地圖（座標取自各地圖 index.html；上＝北＝-Z）════════
(function () {
  const F = 'font-family="Microsoft JhengHei,PingFang TC,sans-serif" font-weight="bold"';
  const txt = (x, z, s, size = 4.2, col = '#2a1d0c', anchor = 'middle', extra = '') =>
    `<text x="${x}" y="${z}" font-size="${size}" fill="${col}" text-anchor="${anchor}" ${F} paint-order="stroke" stroke="#fff" stroke-width="${size * 0.28}" stroke-linejoin="round" ${extra}>${s}</text>`;
  const gate = (x, z, s, size = 3.6) => `<text x="${x}" y="${z}" font-size="${size}" fill="#fff" text-anchor="middle" ${F}>${s}</text>`;
  const emo = (x, z, e, size = 6) => `<text x="${x}" y="${z + size * 0.35}" font-size="${size}" text-anchor="middle">${e}</text>`;
  const chest = (x, z, hidden) => `<g><rect x="${x - 2.6}" y="${z - 2.2}" width="5.2" height="4.4" rx="0.8" fill="#e0a020" stroke="${hidden ? '#7a2ad8' : '#6a3a00'}" stroke-width="${hidden ? 1 : 0.6}" ${hidden ? 'stroke-dasharray="1.2 0.8"' : ''}/><rect x="${x - 2.6}" y="${z - 0.6}" width="5.2" height="0.9" fill="#6a3a00"/></g>`;
  const star = (x, z, col = '#ffd34a', r = 4.2) => { let p = ''; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.45 : r; p += `${x + Math.cos(a) * rr},${z + Math.sin(a) * rr} `; }
    return `<polygon points="${p}" fill="${col}" stroke="#a86a00" stroke-width="0.6"><animate attributeName="opacity" values="1;.5;1" dur="1.6s" repeatCount="indefinite"/></polygon>`; };
  const mon = (x, z, lv, col) => `<g><circle cx="${x}" cy="${z}" r="2.6" fill="${col}" stroke="#fff" stroke-width="0.7"/><text x="${x}" y="${z + 1.2}" font-size="3.2" fill="#fff" text-anchor="middle" ${F}>${lv}</text></g>`;
  const npc = (x, z, n, dx = 0, dz = -4) => `<circle cx="${x}" cy="${z}" r="1.8" fill="#ffd34a" stroke="#6a4a00" stroke-width="0.5"/>${txt(x + dx, z + dz, n, 3.3, '#5a3a00')}`;
  const route = (pts, col = '#d4a017') => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="1.6" stroke-dasharray="3 2" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="stroke-dashoffset" from="10" to="0" dur="1s" repeatCount="indefinite"/></polyline>`;
  const north = (x, z) => `<g transform="translate(${x},${z})"><circle r="6" fill="#fff" stroke="#1a3a5c" stroke-width="0.8"/><polygon points="0,-4.5 2.2,1.5 0,0.3 -2.2,1.5" fill="#c53030"/>${txt(0, 4.6, '北', 2.8, '#1a3a5c')}</g>`;
  const MC = { 蛾: '#c89ad8', 魚: '#3ab0d0', 貓: '#6a4a2a', 雀: '#4a8ae8', 偶: '#5a8a7a', 史: '#2eb88a', 狼: '#8a5ad8', 龜: '#c88a3a', 翼: '#2aa8d8', 算: '#2a9a9a', 詩: '#d85a2a', 龍: '#c84aa8' };
  const svg = (vb, body, minW = 560) => `<svg viewBox="${vb}" style="min-width:${minW}px" role="img">${body}</svg>`;
  const wrap = (id, html, note) => { const el = document.getElementById(id); el.style.overflowX = 'auto'; el.innerHTML = html + (note ? `<div class="legend2">${note}</div>` : ''); };
  const legendMon = Object.entries({ 史: '草露史萊姆', 狼: '裂影狼', 龜: '岩甲龜', 翼: '疾風翼獸', 算: '裂晶算獸', 詩: '墨焰詩魄', 龍: '幻音翼龍' })
    .map(([k, n]) => `<span><b style="color:${MC[k]}">●</b> ${n}</span>`).join('');
  const legendMeadow = Object.entries({ 史: '草露史萊姆', 蛾: '星粉蛾', 魚: '湖光泡泡魚', 貓: '麥田影貓', 雀: '風鈴雀', 偶: '符紋石偶' })   // 2026-12-23 草原換成草原專屬魔物
    .map(([k, n]) => `<span><b style="color:${MC[k]}">●</b> ${n}</span>`).join('');

  // ── 星落鎮（±70）──
  {
    let b = `<defs><pattern id="tg" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#cfe8b0"/><circle cx="2" cy="3" r=".5" fill="#b8d898"/></pattern></defs>`;
    b += `<rect x="-76" y="-76" width="152" height="152" fill="#8a7a5a" rx="4"/><rect x="-70" y="-70" width="140" height="140" fill="url(#tg)"/>`;
    b += `<rect x="-68" y="-68" width="40" height="42" fill="#e8d8b0" stroke="#b89a60" stroke-width=".6" rx="2"/>${txt(-40, -62, '住宅高台', 3.6, '#7a5a20')}`;
    b += `<rect x="-24" y="-68" width="48" height="36" fill="#dcd0f0" stroke="#9a80c8" stroke-width=".6" rx="2"/>${txt(0, -60, '🔭 星辰觀測塔', 4)}${txt(0, -41, '✦ 星門', 3.6, '#6a3aa8')}`;
    b += `<rect x="34" y="-70" width="6" height="140" fill="#7cc4f0"/><rect x="31" y="-3.5" width="12" height="7" fill="#c8b89a" stroke="#8a7a5a" stroke-width=".5"/>${txt(37, -8, '小溪', 3.2, '#1a5a8a')}`;
    b += `<path d="M0 68 V-32 M-68 0 H68" stroke="#e8d0a0" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    b += `<circle cx="0" cy="0" r="22" fill="#f6e8c8" stroke="#c9a227" stroke-width="1"/><circle cx="0" cy="0" r="6" fill="#8ad0ff" stroke="#fff" stroke-width="1"/>${txt(0, -14, '星落廣場', 4.2)}${txt(0, -7.6, '勇者之泉', 3.4, '#1a5a8a')}`;
    [['⚒️', -54, -12, '鍛造坊・岩爺'], ['🗡️', -46, 50, '武器店・鐵叔'], ['🛏️', 56, 56, '星眠旅店'], ['⛺', 61, 0, '稀有商人・夜鴉'], ['🧪', 57, -52, '藥水店・薄荷'], ['📚', -40, -40, '秘笈書庫・墨老'], ['🎯', 10, 28, '練習靶'], ['📋', 14, 0, ''], ['💥', -25, -32, '星砲台']]
      .forEach(([e, x, z, n]) => { b += emo(x, z, e, 7); if (n) b += txt(x, z + 7.5, n, 3.4); });
    b += txt(19, 1.2, '每日委託', 3, '#5a3a00', 'start');
    [[-65, -65], [-64, -14], [43.5, -60], [66, 66]].forEach(([x, z]) => b += chest(x, z));
    [[35, -5], [-59.6, -59.8], [0, 11], [-18, -46], [-66.2, -67], [62.5, -63.5], [52.6, 1.8]].forEach(([x, z], i) => { b += emo(x, z, '🔥', 5.2); b += txt(x + 3.4, z - 2.4, i + 1, 3.2, '#c53030', 'start'); });
    b += npc(-7, 12.5, '鎮長・星語婆婆', 0, 5.5) + npc(5, 12, '小麥', 3, 5);
    b += `<g>${gate(0, 74.6, '▼ 南門：冒險地圖（傳送）', 3.6)}${gate(0, -71.6, '▲ 北門：往晨星草原', 3.6)}</g>`;
    b += `<text x="-73" y="1.2" font-size="3.6" fill="#fff" text-anchor="middle" ${F} transform="rotate(-90 -73 0)">◀ 西門：往迷霧森林</text>`;
    b += north(55, -28);
    wrap('mapTown', svg('-78 -78 156 156', b, 520), '<span>📦 寶箱 ×4</span><span>🔥① ～ ⑦ 星燈火種</span><span><b style="color:#ffd34a">●</b> 村民</span>');
  }

  // ── 晨星草原（±112）──
  {
    let b = `<defs><pattern id="mg" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#bfe39a"/><circle cx="3" cy="4" r=".6" fill="#a8d488"/><circle cx="8" cy="8" r=".5" fill="#fff6"/></pattern></defs>`;
    b += `<rect x="-118" y="-118" width="236" height="236" fill="#9a8a6a" rx="6"/><rect x="-112" y="-112" width="224" height="224" fill="url(#mg)"/>`;
    b += `<rect x="-112" y="-112" width="224" height="38" fill="#e6d7a8" stroke="#a88a4a" stroke-width="1"/>${txt(-60, -104, '星辰高原（高 12 公尺的懸崖上）', 4, '#7a5a20')}`;
    b += `<path d="M-100 -48 L-86 -48 L-86 -76 L-100 -76 Z" fill="#c8a870" stroke="#8a6a30" stroke-width=".8"/>`;
    for (let z = -50; z > -76; z -= 4) b += `<line x1="-100" y1="${z}" x2="-86" y2="${z}" stroke="#8a6a30" stroke-width=".4"/>`;
    b += txt(-80, -60, '⛰ 風之坡道', 4, '#7a3a00', 'start') + txt(-80, -55, '唯一上高原的路！', 3.2, '#c53030', 'start');
    b += `<path d="M0 104 V2 M0 2 H-60 M0 2 H18 M0 2 L-15 -34 M-15 -42 L-74 -46 L-93 -48 M-93 -78 L-30 -90 L0 -90" stroke="#ecd6a8" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    b += `<ellipse cx="42" cy="8" rx="26" ry="19" fill="#7cc4f0" stroke="#4a9ad0" stroke-width="1"/><circle cx="47" cy="10" r="5" fill="#bfe39a" stroke="#6aa84a" stroke-width=".6"/>${txt(42, -6, '晨星湖', 4.4, '#1a5a8a')}`;
    for (let i = 0; i < 6; i++) b += `<circle cx="${19.5 + i * 4.1}" cy="8" r="1.1" fill="#d8d0c0" stroke="#8a8070" stroke-width=".3"/>`;
    b += `<circle cx="-34" cy="40" r="20" fill="#ffc8e0" opacity=".75"/>${txt(-34, 60, '🌸 晨光花海', 4)}`;
    b += `<circle cx="-68" cy="-12" r="20" fill="#9ac878" stroke="#6a9a4a" stroke-width=".8"/>${txt(-68, -34.5, '🌳 古樹之丘', 4)}`;
    b += `<rect x="46" y="50" width="42" height="30" fill="#f4dc80" stroke="#c8a830" stroke-width=".8" rx="2"/>${txt(67, 86, '🌾 風車麥田', 4)}${emo(90, 44, '🌬️', 7)}`;
    [[40, 40], [32, 46], [44, 50]].forEach(([x, z]) => b += emo(x, z, '🍎', 5));
    b += `<circle cx="-15" cy="-42" r="9" fill="#e0e8f0" stroke="#8a9ab0" stroke-width=".8"/><circle cx="-15" cy="-42" r="4" fill="none" stroke="#7ce8ff" stroke-width="1"/>${txt(-15, -29.5, '古代石環', 4)}`;
    b += `<rect x="25" y="-74" width="10" height="9" fill="#9ae0ff"/><ellipse cx="30" cy="-63" rx="9" ry="4" fill="#7cc4f0"/>${txt(44, -66, '💧 晨曦瀑布', 4, '#1a5a8a', 'start')}`;
    b += `<rect x="-7" y="-95" width="14" height="10" fill="#f0c890" stroke="#c87a30" stroke-width=".8" rx="2"/>${emo(0, -90, '🌳', 8)}${txt(0, -80.5, '晨星祭壇・古樹守衛 Lv14', 3.8, '#c53030')}`;
    b += txt(0, -103, '往風語森境（之後開放）', 3.4, '#6a5a3a');
    b += route([[0, 96], [0, 2], [-15, -34], [-74, -46], [-93, -52], [-93, -78], [-30, -90], [-7, -90]]);
    [[8, 80], [-18, 26], [10, 28], [-62, -16], [41, -65]].forEach(([x, z]) => b += chest(x, z));
    [[47, 10], [97, 40], [94, -92], [-12, -39], [-72, -7], [-44, 28]].forEach(([x, z]) => b += chest(x, z, true));
    [[22, -54], [-90, -38], [-46, 52]].forEach(([x, z]) => b += emo(x, z, '🪨', 4.4));   // 考古學家的 3 塊符文石
    b += star(30, -77) + txt(36, -79, '碎片（瀑布後面）', 3.4, '#a86a00', 'start');
    b += [['史', [[-14, 80, 1], [16, 86, 1], [-20, 66, 2], [18, 58, 2], [8, 48, 3]]], ['蛾', [[-42, 32, 3], [-28, 46, 3], [-48, 50, 4]]], ['魚', [[12, 32, 4], [26, -14, 4], [68, 26, 5]]],
      ['雀', [[-50, 10, 6], [-82, -28, 7], [-44, -24, 6], [12, -62, 9]]], ['貓', [[58, 86, 5], [78, 90, 5], [40, 78, 6]]], ['偶', [[-6, -54, 8], [-28, -32, 7], [46, -60, 9]]]]
      .map(([k, L]) => L.map(([x, z, lv]) => mon(x, z, lv, MC[k])).join('')).join('');
    b += npc(8, 10, '石伯', 5, 1) + npc(60, 46, '農夫阿穗', 0, -3.5) + npc(14, 16, '漁夫湖伯', 0, 5) + npc(-26, 52, '小葵', 6, 1) + npc(-2, -35, '考古學家', 6, 1) + npc(-60, -4, '護林人', 6, 1) + npc(79, 39, '磨坊主', 0, -3.5);
    b += gate(0, 116.4, '▼ 回星落鎮（北門）', 4) + north(100, 100);
    wrap('mapMeadow', svg('-118 -118 236 236', b), legendMeadow + '<span>🪨 符文石</span>' + '<span>📦 虛線框＝隱藏寶箱</span>');
  }

  // ── 迷霧森林（±112）──
  {
    let b = `<defs><pattern id="fg" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#9cc890"/><circle cx="3" cy="4" r="1" fill="#88b87a"/></pattern>
      <radialGradient id="fog"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`;
    b += `<rect x="-118" y="-118" width="236" height="236" fill="#5a6a4a" rx="6"/><rect x="-112" y="-112" width="224" height="224" fill="url(#fg)"/>`;
    b += `<path d="M-112 22 H8 V112 H-112 Z" fill="#c8b890" stroke="#7a6a40" stroke-width="1"/>${txt(-90, 108, '迷霧深處・懸崖高台（高 9 公尺）', 3.8, '#5a4a20', 'start')}`;
    b += `<path d="M-63 4 H-49 V23 H-63 Z" fill="#b89a60" stroke="#7a5a20" stroke-width=".8"/>${txt(-44, 10, '⛰ 西坡道', 3.6, '#7a3a00', 'start')}`;
    b += `<path d="M7 43 H28 V57 H7 Z" fill="#b89a60" stroke="#7a5a20" stroke-width=".8"/>${txt(30, 62, '⛰ 東坡道', 3.6, '#7a3a00', 'start')}`;
    b += `<path d="M102 -60 H74 L60 -55 L30 -40 L4 -15 L-30 -24 L-48 -30 M4 -15 L30 6 L46 24 M60 -55 L28 -66 M-56 4 L-56 23 L-28 44 L-36 56 L-56 70 M28 50 L7 50 L-28 44" stroke="#ead6a8" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    b += `<ellipse cx="28" cy="-35" rx="40" ry="22" fill="url(#fog)"/>${txt(36, -50, '🌫️ 霧之林道', 4.4, '#4a5a6a')}`;
    b += `<circle cx="74" cy="-62" r="20" fill="#c8e8a8" opacity=".8"/>${txt(74, -86, '森林入口草地', 4)}${emo(90, -76, '🛖', 6)}`;
    b += `<circle cx="-48" cy="-30" r="19" fill="#d8c8f8" stroke="#8a6ad8" stroke-width=".8"/>${txt(-48, -52, '💎 裂晶石林（數學）', 4, '#5a2aa8')}`;
    b += `<circle cx="46" cy="24" r="18" fill="#e0d0c0" stroke="#8a5a3a" stroke-width=".8"/>${txt(46, 46, '🖋️ 墨色詩碑林（國語）', 4, '#6a2a0a')}`;
    b += emo(24, -66, '🌳', 8) + txt(24, -74, '空心老樹', 3.6);
    b += emo(4, -15, '🪧', 5);
    b += `<circle cx="-36" cy="60" r="5" fill="#7cc4f0" stroke="#fff" stroke-width=".8"/>${txt(-36, 69.5, '泉水＋存檔石（回滿血）', 3.4, '#1a5a8a')}`;
    b += `<circle cx="-62" cy="76" r="13" fill="#3a2a2a" stroke="#ff8a3a" stroke-width="1.2"/>${emo(-62, 76, '🦁', 9)}${txt(-62, 94, '獅王巢穴・Lv12', 4, '#c53030')}`;
    b += route([[94, -60], [60, -55], [30, -40], [4, -15], [-30, -24], [-48, -30], [-56, 4], [-56, 23], [-28, 44], [-36, 56], [-56, 70]]);
    b += route([[4, -15], [30, 6], [44, 24], [28, 50], [7, 50], [-28, 44]], '#e07a20');
    [[84, -72], [-8, -18], [-64, -30], [58, 14], [-46, 50]].forEach(([x, z]) => b += chest(x, z));
    [[38, -26], [-56, -46], [44, 19]].forEach(([x, z]) => b += chest(x, z, true));
    b += star(27.6, -66) + txt(27, -59, '碎片（樹洞）', 3.4, '#a86a00');
    [[2, -62, -20], [4, -30, -32], [6, -38, -40], [8, -42, -16], [10, -60, -38]].forEach(([n, x, z]) => b += `<g><polygon points="${x},${z - 2.6} ${x + 2},${z} ${x},${z + 2.6} ${x - 2},${z}" fill="#9ae8ff" stroke="#3a7ab0" stroke-width=".4"/>${txt(x, z - 3.2, n, 3, '#3a4aa8')}</g>`);
    b += [['史', [[80, -70, 1], [66, -50, 1], [62, -72, 2]]], ['龜', [[84, -82, 2], [56, -66, 3]]], ['狼', [[44, -46, 3], [22, -30, 4]]], ['翼', [[52, -60, 3], [10, -20, 4]]],
      ['算', [[-44, -36, 5], [-58, -24, 5], [-34, -42, 6]]], ['詩', [[50, 30, 5], [36, 24, 6], [56, 18, 6]]], ['龍', [[-14, 40, 8], [-30, 52, 9]]]]
      .map(([k, L]) => L.map(([x, z, lv]) => mon(x, z, lv, MC[k])).join('')).join('');
    b += npc(92, -56, '獵人阿杉', 0, 5) + npc(78, -50, '松鼠奶奶', 0, -3.5) + npc(-36, -20, '算爺', 0, -3.5) + npc(34, 12, '墨白', -4.5, 0) + npc(30, -34, '霧生', 0, -3.5) + npc(-26, 50, '小苔', 5, -2);
    b += `<text x="115" y="-60" font-size="4" fill="#fff" text-anchor="middle" ${F} transform="rotate(90 113 -60)">回星落鎮西門 ▶</text>` + north(-100, -100);
    wrap('mapForest', svg('-118 -118 236 236', b), legendMon + '<span><b style="color:#d4a017">┅</b> 西線（數學）</span><span><b style="color:#e07a20">┅</b> 東線（國語）</span><span>💎 數字水晶 2～10</span>');
  }
})();
