// ════════ 道具圖示：全部用程式畫（SVG），不花點數 ════════
// 用法：import { itemIcon } from '../資料/道具圖示.js'; el.innerHTML = itemIcon('草藥', 44);
// 同一類道具共用一種「造型」，靠顏色、花紋、發光做出差別（和 3D 模型「改材質做變化」同一個原則）
// 沒登記的名稱 → 依名稱裡的字猜一個造型（藥／劍／甲／徽…），再不行就畫一顆星星寶珠

let UID = 0;
const P = {   // 調色盤 [亮, 主, 暗]
  green: ['#c8ffb0', '#5fcf4a', '#1f6a22'], mint: ['#d8fff0', '#5ee0b0', '#127a5c'], aqua: ['#e0faff', '#56c8f0', '#14608e'],
  blue: ['#dbe8ff', '#4f86ff', '#1a2f8a'], sky: ['#f0f8ff', '#8fc4ff', '#2a5aa8'], violet: ['#f0dcff', '#a46bff', '#4a1d8c'],
  pink: ['#ffe2f4', '#ff7ac8', '#a3226e'], red: ['#ffd6c8', '#ff5a3a', '#8a1a0c'], orange: ['#ffe6c0', '#ff9a2e', '#9a4206'],
  amber: ['#fff0b8', '#f5b02a', '#8a5406'], gold: ['#fff7cc', '#ffd34a', '#a06a00'], brown: ['#f0d2a8', '#b07a42', '#5a3412'],
  grey: ['#f2f2f6', '#9aa3b4', '#3e4656'], steel: ['#f4f8ff', '#a9bdd6', '#3a4c66'], dark: ['#b8c0d8', '#4a4e6a', '#161828'],
  jade: ['#d8ffe8', '#2fa878', '#0c4a34'], ink: ['#c8d8d0', '#2e4a44', '#0a1614'], white: ['#ffffff', '#e8eef8', '#8a96aa'],
  cream: ['#fffaf0', '#f0dcb4', '#9a7a4a'], fire: ['#fff4b0', '#ff7a1a', '#a01e06'], ice: ['#ffffff', '#a8e8ff', '#3a84b8'],
  void: ['#e6d8ff', '#6a3ad0', '#14062e'], sun: ['#fffde0', '#ffe066', '#c07a00'], sea: ['#d8f4ff', '#2a9ad0', '#06345a'],
  rose: ['#fff0f4', '#ffb0c8', '#b04a6a'], leaf: ['#e8ffc8', '#8fd04a', '#3a6a12'],
};

// ── 小工具 ──
const lg = (id, c, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${c[0]}"/><stop offset=".45" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>`;
const rg = (id, c, cx = .35, cy = .3) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r=".75"><stop offset="0" stop-color="${c[0]}"/><stop offset=".5" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`;
const OUT = 'stroke="#1a1206" stroke-opacity=".55" stroke-width="1.6" stroke-linejoin="round"';
const star = (x, y, r, f = '#fff', o = 1) => `<path d="M${x} ${y - r}L${x + r * .28} ${y - r * .28}L${x + r} ${y}L${x + r * .28} ${y + r * .28}L${x} ${y + r}L${x - r * .28} ${y + r * .28}L${x - r} ${y}L${x - r * .28} ${y - r * .28}Z" fill="${f}" opacity="${o}"/>`;
const star5 = (x, y, r, f, extra = '') => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1); } return `<path d="${d}Z" fill="${f}" ${extra}/>`; };
const sparkles = (n = 3, seed = 1) => { let s = '', k = seed * 9301; for (let i = 0; i < n; i++) { k = (k * 9301 + 49297) % 233280; const x = 10 + (k / 233280) * 44; k = (k * 9301 + 49297) % 233280; const y = 8 + (k / 233280) * 40; s += star(x, y, 2.2 + (i % 2) * 1.4, '#fff', .9); } return s; };

// ── 內圈符號（核心、徽章用）──
const GLYPH = {
  star: () => star5(32, 32, 8, '#fff', 'opacity=".95"'),
  leaf: () => `<path d="M24 38C24 28 32 22 41 22C41 32 34 39 24 38Z" fill="#fff" opacity=".9"/><path d="M25 37L37 26" stroke="#2a6a2a" stroke-width="1.4"/>`,
  mist: () => `<path d="M21 29q5-4 10 0t10 0M22 35q5-4 10 0t10 0" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".95"/>`,
  wind: () => `<path d="M21 28h14a4 4 0 1 0-4-4M21 34h19a4 4 0 1 1-4 4M23 40h8" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  snow: () => `<g stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M32 22v20M23.3 27l17.4 10M23.3 37l17.4-10"/><path d="M29 24l3 3 3-3M29 40l3-3 3 3" fill="none"/></g>`,
  flame: () => `<path d="M32 21c5 6 8 9 8 13a8 8 0 0 1-16 0c0-3 2-5 3-7 1 3 2 4 4 4-1-4 0-7 1-10Z" fill="#fff6c0"/>`,
  rune: () => `<path d="M32 21v22M25 26l14 12M39 26L25 38" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="32" cy="32" r="3.2" fill="#fff"/>`,
  gear: () => gearPath(32, 32, 9, 6.5, 8, '#fff') + `<circle cx="32" cy="32" r="3" fill="#6a7a8a"/>`,
  moon: () => `<path d="M36 22a10 10 0 1 0 4 18 8 8 0 1 1-4-18Z" fill="#fff"/>`,
  wave: () => `<path d="M20 30q4-5 8 0t8 0 8 0M20 37q4-5 8 0t8 0 8 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  spiral: () => `<path d="M32 32a2 2 0 0 1 4 0 5 5 0 0 1-10 0 8 8 0 0 1 16 0 11 11 0 0 1-17 9" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
  sun: () => `<circle cx="32" cy="32" r="5.5" fill="#fff"/><g stroke="#fff" stroke-width="2" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = a * Math.PI / 180; return `<path d="M${(32 + Math.cos(r) * 8.5).toFixed(1)} ${(32 + Math.sin(r) * 8.5).toFixed(1)}L${(32 + Math.cos(r) * 11.5).toFixed(1)} ${(32 + Math.sin(r) * 11.5).toFixed(1)}"/>`; }).join('')}</g>`,
  tree: () => `<path d="M32 42v-9" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="28" r="7" fill="#fff"/><circle cx="26" cy="31" r="4.5" fill="#fff"/><circle cx="38" cy="31" r="4.5" fill="#fff"/>`,
  feather: () => `<path d="M38 21c-9 3-14 11-14 21 7-2 14-9 14-21Z" fill="#fff"/><path d="M24 43l12-19" stroke="#88a" stroke-width="1.2"/>`,
  ink: () => `<path d="M26 40c0-8 12-6 12-14 0-3-2-5-5-5M30 34c2 2 6 2 7 6" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="27" cy="25" r="2.4" fill="#fff"/>`,
  lotus: () => `<path d="M32 40c-4-3-5-9 0-15 5 6 4 12 0 15ZM32 40c-6 0-10-4-11-9 5 0 9 3 11 9ZM32 40c6 0 10-4 11-9-5 0-9 3-11 9Z" fill="#fff"/>`,
  key: () => `<circle cx="27" cy="28" r="5" fill="none" stroke="#fff" stroke-width="2.6"/><path d="M31 31l9 9M36 36l3-3M38 38l2-2" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`,
  eye: () => `<path d="M20 32q12-11 24 0-12 11-24 0Z" fill="#fff"/><circle cx="32" cy="32" r="4" fill="#3a2a6a"/>`,
  clover: () => `<g fill="#fff"><circle cx="28" cy="28" r="4.5"/><circle cx="36" cy="28" r="4.5"/><circle cx="28" cy="36" r="4.5"/><circle cx="36" cy="36" r="4.5"/></g><path d="M32 32l6 10" stroke="#fff" stroke-width="2"/>`,
};
function gearPath(cx, cy, R, r, n, fill, extra = '') {
  let d = ''; for (let i = 0; i < n * 2; i++) { const a0 = i * Math.PI / n, rr = i % 2 ? r : R; const a1 = a0 + Math.PI / n * .5; d += (i ? 'L' : 'M') + (cx + Math.cos(a0) * rr).toFixed(1) + ' ' + (cy + Math.sin(a0) * rr).toFixed(1) + 'L' + (cx + Math.cos(a1) * rr).toFixed(1) + ' ' + (cy + Math.sin(a1) * rr).toFixed(1); }
  return `<path d="${d}Z" fill="${fill}" ${extra}/>`;
}

// ── 造型：回傳 [defs, 圖形]；c＝調色盤、o＝額外選項、u＝唯一 id 前綴 ──
const SHAPES = {
  // 藥水：圓底燒瓶
  flask(c, o, u) { return [lg(u + 'l', c) + rg(u + 'g', ['#ffffff', '#ffffff55', '#ffffff00']) + `<clipPath id="${u}c"><circle cx="32" cy="40" r="16"/></clipPath>`,
    `<rect x="26" y="9" width="12" height="7" rx="2" fill="#b07a42" ${OUT}/><path d="M27.5 15h9v9.5a16.5 16.5 0 1 1-9 0Z" fill="#e8f6ff" fill-opacity=".35" ${OUT}/>
     <g clip-path="url(#${u}c)"><rect x="10" y="${o.lv || 34}" width="44" height="30" fill="url(#${u}l)"/><path d="M14 ${(o.lv || 34) + .5}q9 -3 18 0t18 0" stroke="${c[0]}" stroke-width="2" fill="none"/></g>
     <circle cx="27" cy="46" r="2.2" fill="#fff" opacity=".6"/><circle cx="35" cy="50" r="1.4" fill="#fff" opacity=".6"/><circle cx="37" cy="42" r="1.8" fill="#fff" opacity=".5"/>
     <ellipse cx="24.5" cy="34" rx="3" ry="6.5" fill="#fff" opacity=".55" transform="rotate(25 24.5 34)"/>${o.star ? star5(32, 44, 5.5, c[0], 'opacity=".9"') : ''}`]; },
  // 藥水：細長試管瓶
  vial(c, o, u) { return [lg(u + 'l', c, 1, 0) + `<clipPath id="${u}c"><rect x="23" y="17" width="18" height="38" rx="9"/></clipPath>`,
    `<rect x="24" y="8" width="16" height="7" rx="2" fill="#7a4a22" ${OUT}/><rect x="23" y="14" width="18" height="41" rx="9" fill="#e8f6ff" fill-opacity=".3" ${OUT}/>
     <g clip-path="url(#${u}c)"><rect x="20" y="${o.lv || 26}" width="24" height="34" fill="url(#${u}l)"/></g>
     <rect x="26" y="19" width="3" height="30" rx="1.5" fill="#fff" opacity=".55"/>${o.star ? star(33, 42, 5, '#fff', .95) : ''}<circle cx="35" cy="34" r="1.5" fill="#fff" opacity=".7"/>`]; },
  // 藥水：大方瓶（強效）
  jug(c, o, u) { return [lg(u + 'l', c) + `<clipPath id="${u}c"><path d="M17 26q15-6 30 0v22a7 7 0 0 1-7 7H24a7 7 0 0 1-7-7Z"/></clipPath>`,
    `<rect x="25" y="8" width="14" height="6" rx="2" fill="#c9a227" ${OUT}/><path d="M27 13h10v8l10 5v22a7 7 0 0 1-7 7H24a7 7 0 0 1-7-7V26l10-5Z" fill="#e8f6ff" fill-opacity=".3" ${OUT}/>
     <g clip-path="url(#${u}c)"><rect x="12" y="${o.lv || 31}" width="40" height="30" fill="url(#${u}l)"/></g>
     <path d="M26 33v15" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>${star5(36, 42, 6, '#fff', 'opacity=".85"')}${sparkles(2, o.seed || 3)}`]; },
  // 草藥
  herb(c, o, u) { return [lg(u + 'l', c),
    `<path d="M32 56C31 44 30 34 33 20" stroke="${c[2]}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
     <path d="M32 40C22 40 16 33 15 26c8 0 15 4 17 14Z" fill="url(#${u}l)" ${OUT}/><path d="M32 34c9 0 15-6 17-13-8 0-15 4-17 13Z" fill="url(#${u}l)" ${OUT}/>
     <path d="M33 22c-5-3-6-9-3-14 5 3 6 9 3 14Z" fill="url(#${u}l)" ${OUT}/><path d="M18 27l13 12M47 22L34 33" stroke="${c[0]}" stroke-width="1.2" opacity=".8"/>
     ${o.flower ? `<circle cx="33" cy="12" r="3.4" fill="${o.flower}"/>` : ''}`]; },
  // 木芯（楓火木芯）
  log(c, o, u) { return [lg(u + 'l', P.brown) + rg(u + 'g', c, .5, .5),
    `<path d="M12 28l30-12a8 9 0 0 1 8 16L20 44Z" fill="url(#${u}l)" ${OUT}/><ellipse cx="16" cy="36" rx="7" ry="8.5" fill="#e8c088" ${OUT}/>
     <ellipse cx="16" cy="36" rx="4.6" ry="5.6" fill="none" stroke="#b07a42" stroke-width="1.2"/><circle cx="16" cy="36" r="2.6" fill="url(#${u}g)"/>
     <path d="M26 30l12-5M28 37l14-6" stroke="#6a3e16" stroke-width="1.2" opacity=".6"/><path d="M44 18c4 3 3 8-1 10 1-3 0-6 1-10Z" fill="${c[1]}"/>${star(46, 14, 3, c[0])}`]; },
  // 樹脂、琥珀滴
  drop(c, o, u) { return [rg(u + 'g', c),
    `<path d="M32 9C40 22 48 30 48 40a16 16 0 0 1-32 0c0-10 8-18 16-31Z" fill="url(#${u}g)" ${OUT}/>
     <ellipse cx="26" cy="38" rx="3.5" ry="7" fill="#fff" opacity=".55" transform="rotate(20 26 38)"/>${o.inner ? `<path d="M30 44c3-2 6-1 8 2" stroke="${c[2]}" stroke-width="1.6" fill="none" opacity=".7"/><circle cx="35" cy="40" r="2" fill="${c[2]}" opacity=".6"/>` : ''}${o.spark ? star(38, 30, 4, '#fff') : ''}`]; },
  // 貝殼
  shell(c, o, u) { return [lg(u + 'l', c),
    `<path d="M32 50L12 30c4-12 14-18 20-18s16 6 20 18Z" fill="url(#${u}l)" ${OUT}/><path d="M26 52h12l-6-4Z" fill="${c[2]}"/>
     <g stroke="${c[2]}" stroke-width="1.3" opacity=".7" fill="none"><path d="M32 50V14M32 50L19 19M32 50L45 19M32 50L13 27M32 50l19-23"/></g>
     <path d="M18 24c4-6 9-9 14-9" stroke="#fff" stroke-width="2" opacity=".6" fill="none"/>${o.pearl ? `<circle cx="32" cy="40" r="5" fill="#fff"/>` : ''}`]; },
  // 珍珠
  pearl(c, o, u) { return [rg(u + 'g', c),
    `<ellipse cx="32" cy="52" rx="16" ry="4" fill="#000" opacity=".25"/><circle cx="32" cy="34" r="16" fill="url(#${u}g)" ${OUT}/>
     <ellipse cx="26" cy="27" rx="5" ry="3.5" fill="#fff" opacity=".85" transform="rotate(-30 26 27)"/><circle cx="38" cy="42" r="2" fill="#fff" opacity=".4"/>${o.spark ? sparkles(3, 7) : ''}`]; },
  // 砂粒堆
  sand(c, o, u) { let dots = ''; for (let i = 0; i < 14; i++) dots += `<circle cx="${16 + (i * 37) % 32}" cy="${34 + (i * 13) % 14}" r="${1 + (i % 3) * .5}" fill="${i % 2 ? c[0] : c[2]}" opacity=".85"/>`;
    return [lg(u + 'l', c), `<path d="M8 52q24-34 48 0Z" fill="url(#${u}l)" ${OUT}/>${dots}${o.spark ? star(32, 22, 5, '#fff') + star(18, 34, 3, '#fff', .9) + star(45, 36, 3.4, '#fff', .9) : ''}`]; },
  // 粉末小袋
  pouch(c, o, u) { return [lg(u + 'l', c),
    `<path d="M20 22c-6 8-8 18-4 26 3 6 9 8 16 8s13-2 16-8c4-8 2-18-4-26Z" fill="url(#${u}l)" ${OUT}/><path d="M18 20q14 6 28 0l-3-6q-11 4-22 0Z" fill="${c[2]}" ${OUT}/>
     <path d="M22 23q10 4 20 0" stroke="#ffd34a" stroke-width="2" fill="none"/>${star(32, 39, 6, '#fff')}${sparkles(3, o.seed || 5)}`]; },
  // 礦石（多邊形）
  rock(c, o, u) { return [lg(u + 'l', c, 1, 1),
    `<path d="M14 40l6-18 14-8 14 6 4 16-8 12H22Z" fill="url(#${u}l)" ${OUT}/><path d="M20 22l14 6 14-8M34 28l-2 26M34 28l18 8" stroke="${c[2]}" stroke-width="1.3" fill="none" opacity=".6"/>
     <path d="M22 24l10 4-4 10-10 0Z" fill="#fff" opacity=".22"/>${o.vein ? `<path d="M24 44l6-6 4 3 8-9" stroke="${o.vein}" stroke-width="2.4" fill="none" stroke-linecap="round"/>` : ''}${o.glyph ? `<g transform="translate(9 9) scale(.72)">${GLYPH[o.glyph]()}</g>` : ''}${o.spark ? sparkles(3, 11) : ''}`]; },
  // 齒輪
  gear(c, o, u) { return [lg(u + 'l', c, 1, 1),
    gearPath(32, 32, 22, 16, 10, `url(#${u}l)`, OUT) + `<circle cx="32" cy="32" r="8" fill="${c[2]}" ${OUT}/><circle cx="32" cy="32" r="4" fill="${c[0]}"/><path d="M18 22a17 17 0 0 1 10-6" stroke="#fff" stroke-width="2" opacity=".55" fill="none"/>`]; },
  // 晶石碎片
  gem(c, o, u) { return [lg(u + 'l', c, 1, 1),
    `<path d="M32 8l14 14-6 30-8 4-8-4-6-30Z" fill="url(#${u}l)" ${OUT}/><path d="M18 22h28M32 8l-6 14 6 34 6-34Z" stroke="${c[0]}" stroke-width="1.1" fill="none" opacity=".75"/>
     <path d="M26 22l6-14-8 10Z" fill="#fff" opacity=".6"/>${o.glyph ? `<g transform="translate(9.6 12) scale(.7)">${GLYPH[o.glyph]()}</g>` : ''}${o.spark !== false ? star(42, 14, 3.4, '#fff') : ''}`]; },
  // 石板碎片（遺跡星紋片）
  tablet(c, o, u) { return [lg(u + 'l', c, 1, 1),
    `<path d="M14 18l26-6 12 14-6 26-28 2-6-18Z" fill="url(#${u}l)" ${OUT}/><path d="M18 20l22-5" stroke="#fff" stroke-width="1.6" opacity=".4"/>
     <g transform="translate(1 2)">${star5(32, 33, 9, 'none', `stroke="${o.rune || '#7ef0ff'}" stroke-width="2.2"`)}<circle cx="32" cy="33" r="13" fill="none" stroke="${o.rune || '#7ef0ff'}" stroke-width="1.2" opacity=".7"/></g>`]; },
  // 羽毛
  feather(c, o, u) { return [lg(u + 'l', c, 1, 1),
    `<path d="M46 8C28 12 16 28 16 50c4 0 8-2 10-4l2 6c14-8 22-24 18-44Z" fill="url(#${u}l)" ${OUT}/><path d="M14 56L44 12" stroke="${c[2]}" stroke-width="1.8" stroke-linecap="round"/>
     <path d="M22 40l8 2M26 32l10 1M31 24l9 0" stroke="${c[2]}" stroke-width="1" opacity=".6"/>${o.star ? star(38, 22, 4.5, '#fff') + star(26, 42, 3, '#fff', .8) : ''}`]; },
  // 鱗片
  scale(c, o, u) { const tiles = [[24, 18], [40, 18], [16, 30], [32, 30], [48, 30], [24, 42], [40, 42]];
    return [lg(u + 'l', c), tiles.map(([x, y]) => `<path d="M${x - 9} ${y - 4}v4a9 9 0 0 0 18 0v-4Z" fill="url(#${u}l)" ${OUT}/><path d="M${x - 6} ${y + 2}a6 6 0 0 0 6 5" stroke="#fff" stroke-width="1.4" fill="none" opacity=".65"/>`).join('') + star(50, 12, 3.4, '#fff')]; },
  // 鬃毛（火焰毛束）
  mane(c, o, u) { return [lg(u + 'l', c),
    `<path d="M20 54c-6-10-4-22 4-30 0 6 2 9 5 10-1-8 3-16 10-22-1 8 2 13 6 16 1-4 3-6 5-7-1 8 4 14 2 22-2 7-8 11-16 11s-12-0-16 0Z" fill="url(#${u}l)" ${OUT}/>
     <path d="M26 50c-2-6 0-12 4-16M34 50c0-8 2-14 6-18" stroke="${c[0]}" stroke-width="2" fill="none" opacity=".8"/>${star(40, 20, 3.4, '#fff')}`]; },
  // 鬍鬚
  whisker(c, o, u) { return ['',
    `<g stroke="${c[1]}" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M10 26q22-2 44 6"/><path d="M8 34q24 0 48 2"/><path d="M10 44q22-6 44-6"/></g>
     <g stroke="#fff" stroke-width="1" fill="none" opacity=".7"><path d="M12 25q20-2 40 6"/></g>${star(48, 18, 4, c[0])}${star(14, 52, 3, c[0], .8)}`]; },
  // 獸牙
  fang(c, o, u) { return [lg(u + 'l', c, 1, 0),
    `<path d="M22 12c10 0 20 4 22 10-6 10-10 22-14 34-4-14-10-28-8-44Z" fill="url(#${u}l)" ${OUT}/><path d="M25 16c2 10 4 20 5 30" stroke="#fff" stroke-width="2" opacity=".6" fill="none"/>
     <path d="M20 12q12-4 24 8" stroke="#7a4a22" stroke-width="4" fill="none" stroke-linecap="round"/>`]; },
  // 地圖核心：發光寶珠＋軌道環
  core(c, o, u) { return [rg(u + 'g', c) + rg(u + 'h', [c[0], c[1] + '66', c[1] + '00'], .5, .5),
    `<circle cx="32" cy="32" r="28" fill="url(#${u}h)"/><circle cx="32" cy="32" r="17" fill="url(#${u}g)" ${OUT}/>
     <ellipse cx="32" cy="32" rx="26" ry="8" fill="none" stroke="${c[0]}" stroke-width="1.8" opacity=".85" transform="rotate(-24 32 32)"/>
     ${GLYPH[o.glyph || 'star']()}<ellipse cx="25" cy="24" rx="5" ry="3" fill="#fff" opacity=".5" transform="rotate(-35 25 24)"/>${star(55, 18, 3, '#fff')}`]; },
  // 首領之心
  heart(c, o, u) { return [rg(u + 'g', c),
    `<path d="M32 54C14 42 8 32 8 23a11 11 0 0 1 24-5 11 11 0 0 1 24 5c0 9-6 19-24 31Z" fill="url(#${u}g)" ${OUT}/>
     <g transform="translate(0 2)">${GLYPH[o.glyph || 'flame']()}</g><ellipse cx="18" cy="22" rx="4" ry="2.6" fill="#fff" opacity=".6" transform="rotate(-40 18 22)"/>`]; },
  // 劍
  sword(c, o, u) { return [lg(u + 'l', c, 1, 0) + lg(u + 'h', o.hilt || P.gold, 1, 0),
    `<path d="M44 8l6 6-24 24-6-6Z" fill="url(#${u}l)" ${OUT}/><path d="M45.5 9.5L23 32" stroke="#fff" stroke-width="1.4" opacity=".7"/>
     <path d="M14 34l16 16 4-4-16-16Z" fill="url(#${u}h)" ${OUT}/><path d="M22 42l-8 8" stroke="#6a3e16" stroke-width="5" stroke-linecap="round"/><circle cx="12" cy="52" r="3.6" fill="url(#${u}h)" ${OUT}/>
     ${o.gem ? `<circle cx="24" cy="40" r="2.8" fill="${o.gem}" stroke="#fff" stroke-width=".8"/>` : ''}${o.glow ? star(48, 10, 5, '#fff') : ''}`]; },
  // 胸甲
  armor(c, o, u) { return [lg(u + 'l', c),
    `<path d="M16 14l10-4q6 4 12 0l10 4 6 10-6 4v22q-10 6-22 0V28l-6-4Z" fill="url(#${u}l)" ${OUT}/><path d="M32 18v32" stroke="${c[2]}" stroke-width="1.4" opacity=".6"/>
     <path d="M22 26q10 5 20 0M22 36q10 5 20 0" stroke="${c[2]}" stroke-width="1.2" fill="none" opacity=".55"/><path d="M20 16l6-2" stroke="#fff" stroke-width="2" opacity=".6"/>
     <ellipse cx="15" cy="21" rx="7" ry="6" fill="url(#${u}l)" ${OUT}/><ellipse cx="49" cy="21" rx="7" ry="6" fill="url(#${u}l)" ${OUT}/><path d="M11 19a5 4 0 0 1 7-3M45 16a5 4 0 0 1 7 3" stroke="#fff" stroke-width="1.4" fill="none" opacity=".6"/>
     <rect x="21" y="42" width="22" height="4" rx="1.5" fill="${c[2]}" ${OUT}/><rect x="30" y="41.5" width="4" height="5" rx="1" fill="#ffd34a"/>
     ${o.emblem ? star5(32, 31, 6, o.emblem, OUT) : ''}${o.trim ? `<path d="M16 14l10-4q6 4 12 0l10 4" stroke="${o.trim}" stroke-width="2.4" fill="none"/>` : ''}`]; },
  // 長袍
  robe(c, o, u) { return [lg(u + 'l', c),
    `<path d="M24 10h16l6 8-4 4 6 32H16l6-32-4-4Z" fill="url(#${u}l)" ${OUT}/><path d="M32 12v42" stroke="${o.trim || '#ffd34a'}" stroke-width="2"/><path d="M18 52h28" stroke="${o.trim || '#ffd34a'}" stroke-width="2.4"/>
     ${star(26, 36, 3, '#fff', .8)}${star(38, 44, 2.6, '#fff', .8)}${o.glyph ? `<g transform="translate(13 2) scale(.6)">${GLYPH[o.glyph]()}</g>` : ''}`]; },
  // 墜子／項鍊
  pendant(c, o, u) { return [rg(u + 'g', c),
    `<path d="M14 8q18 22 36 0" stroke="#d8b04a" stroke-width="2" fill="none"/><path d="M32 22l3 4" stroke="#d8b04a" stroke-width="2"/>
     <path d="M32 24l13 13-13 19-13-19Z" fill="url(#${u}g)" ${OUT}/><path d="M32 24l-5 13 5 19" stroke="#fff" stroke-width="1.2" fill="none" opacity=".6"/>
     ${o.glyph ? `<g transform="translate(13 18) scale(.6)">${GLYPH[o.glyph]()}</g>` : star(32, 38, 4.5, '#fff')}`]; },
  // 徽章（獎章）
  badge(c, o, u) { return [lg(u + 'l', o.ribbon || P.red) + rg(u + 'g', c),
    `<path d="M22 8h8l4 16h-8ZM34 8h8l-4 16h-8Z" fill="url(#${u}l)" ${OUT}/><circle cx="32" cy="38" r="16" fill="url(#${u}g)" ${OUT}/><circle cx="32" cy="38" r="12" fill="none" stroke="${c[0]}" stroke-width="1.4" opacity=".8"/>
     <g transform="translate(0 6)">${GLYPH[o.glyph || 'star']()}</g>`]; },
  // 皇冠
  crown(c, o, u) { return [lg(u + 'l', c),
    `<path d="M10 46l-2-26 12 10 12-18 12 18 12-10-2 26Z" fill="url(#${u}l)" ${OUT}/><rect x="10" y="44" width="44" height="8" rx="2" fill="${c[2]}" ${OUT}/>
     <circle cx="32" cy="34" r="4.5" fill="${o.gem || '#7ef0ff'}" stroke="#fff" stroke-width="1"/><circle cx="18" cy="38" r="2.6" fill="${o.gem || '#7ef0ff'}"/><circle cx="46" cy="38" r="2.6" fill="${o.gem || '#7ef0ff'}"/>
     ${star(32, 9, 3.6, '#fff')}${star(8, 17, 2.6, '#fff')}${star(56, 17, 2.6, '#fff')}`]; },
  // 弓
  bow(c, o, u) { return [lg(u + 'l', c, 1, 1),
    `<path d="M18 8c22 4 34 18 38 40" stroke="url(#${u}l)" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M18 8c22 4 34 18 38 40" stroke="#fff" stroke-width="1.2" fill="none" opacity=".5"/>
     <path d="M18 8L56 48" stroke="#eee" stroke-width="1.2"/><path d="M12 54L44 22" stroke="#8a5a2a" stroke-width="2.4"/><path d="M44 22l-7 1 6 6Z" fill="#c9d4e0" ${OUT}/><path d="M12 54l2-7 5 5Z" fill="${o.fletch || '#7fd0ff'}"/>
     ${o.glyph ? `<g transform="translate(14 -2) scale(.6)">${GLYPH[o.glyph]()}</g>` : star(42, 16, 4, '#fff')}`]; },
  // 重錘
  hammer(c, o, u) { return [lg(u + 'l', c, 1, 1),
    `<path d="M26 52l14-24" stroke="#6a3e16" stroke-width="5" stroke-linecap="round"/><path d="M24 12l24 14-7 12-24-14Z" fill="url(#${u}l)" ${OUT}/>
     ${gearPath(36, 25, 6, 4.4, 6, '#ffd34a')}<path d="M26 14l18 10" stroke="#fff" stroke-width="1.6" opacity=".5"/>`]; },
  // 靴子
  boots(c, o, u) { return [lg(u + 'l', c),
    `<path d="M20 10h14v30l16 6v8H18Z" fill="url(#${u}l)" ${OUT}/><path d="M18 50h32" stroke="${c[2]}" stroke-width="3"/><path d="M20 18h14" stroke="#ffd34a" stroke-width="2.2"/>
     <path d="M34 12c8 2 10 8 8 14" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>${star(46, 20, 3.4, '#fff')}${star(12, 30, 2.6, '#fff', .8)}`]; },
  // 環（音波星神環）
  ring(c, o, u) { return [lg(u + 'l', c, 1, 1),
    `<circle cx="32" cy="36" r="17" fill="none" stroke="url(#${u}l)" stroke-width="7" ${''}/><circle cx="32" cy="36" r="17" fill="none" stroke="#fff" stroke-width="1" opacity=".5"/>
     <path d="M26 12l6 8 6-8-6-4Z" fill="${o.gem || '#7ef0ff'}" ${OUT}/>${o.wave ? `<path d="M8 22q4-4 0-8M56 22q-4-4 0-8M4 26q8-8 0-16M60 26q-8-8 0-16" stroke="${c[0]}" stroke-width="2" fill="none" stroke-linecap="round"/>` : ''}`]; },
  // 提燈
  lantern(c, o, u) { return [rg(u + 'g', ['#fffbe0', '#ffd34a', '#ff9a2e'], .5, .55),
    `<path d="M24 12a8 6 0 0 1 16 0" stroke="#8a6a3a" stroke-width="2.4" fill="none"/><rect x="22" y="14" width="20" height="5" rx="2" fill="#8a6a3a" ${OUT}/>
     <path d="M22 19h20l4 26H18Z" fill="url(#${u}g)" ${OUT}/><rect x="18" y="45" width="28" height="6" rx="2" fill="#8a6a3a" ${OUT}/>
     <path d="M32 19v26M24 19l-2 26M40 19l2 26" stroke="#8a6a3a" stroke-width="1.4" opacity=".7"/>${star(32, 32, 6, '#fff')}${sparkles(2, 13)}`]; },
  // 符紙（幸運符、線索符）
  charm(c, o, u) { return [lg(u + 'l', c),
    `<path d="M20 8h24v44l-12-6-12 6Z" fill="url(#${u}l)" ${OUT}/><path d="M24 12h16" stroke="${c[2]}" stroke-width="1.4"/><g transform="translate(0 0)">${GLYPH[o.glyph || 'clover']()}</g>
     <path d="M32 52v6" stroke="#c53030" stroke-width="2"/><circle cx="32" cy="59" r="2" fill="#c53030"/>`]; },
  // 書
  book(c, o, u) { return [lg(u + 'l', c, 1, 0),
    `<path d="M14 12h30a4 4 0 0 1 4 4v38H18a4 4 0 0 1-4-4Z" fill="url(#${u}l)" ${OUT}/><path d="M18 50h30v4H18a2 2 0 0 1 0-4Z" fill="#fff8e8" ${OUT}/>
     <path d="M20 12v38" stroke="${c[2]}" stroke-width="2"/><rect x="23" y="18" width="20" height="19" rx="2.5" fill="#00000033" stroke="#ffd34a" stroke-width="1.6"/>
     <g transform="translate(13.8 8.3) scale(.57)">${GLYPH[o.glyph || 'star']()}</g><path d="M17 14h3" stroke="#fff" stroke-width="2" opacity=".5"/>`]; },
  // 星星餅乾
  cookie(c, o, u) { return [rg(u + 'g', ['#ffe8b0', '#e0a050', '#8a5420']),
    star5(32, 34, 23, `url(#${u}g)`, OUT + ' stroke-linejoin="round"') + `<g fill="#6a3a12">${[[26, 30], [36, 28], [32, 40], [40, 38], [24, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8"/>`).join('')}</g>
     <path d="M22 26l6-12" stroke="#fff" stroke-width="2" opacity=".45" stroke-linecap="round"/><g fill="#fff" opacity=".9"><circle cx="30" cy="34" r="1"/><circle cx="38" cy="44" r="1"/></g>`]; },
  // 流星碎晶
  meteor(c, o, u) { return [lg(u + 'l', c, 1, 1) + `<linearGradient id="${u}t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[1]}" stop-opacity="0"/><stop offset=".6" stop-color="${c[1]}" stop-opacity=".7"/><stop offset="1" stop-color="#ffffff" stop-opacity="1"/></linearGradient>`,
    `<path d="M4 6L40 24 32 36Z" fill="url(#${u}t)"/><path d="M10 6l26 18M6 14l24 16" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".55"/>
     <path d="M36 22l14 4 6 14-8 14-16-2-6-14Z" fill="url(#${u}l)" ${OUT}/><path d="M36 22l4 14 16 4M40 36l-8 16" stroke="${c[0]}" stroke-width="1.2" fill="none" opacity=".7"/>${star(44, 34, 5, '#fff')}`]; },
  // 斗篷
  cloak(c, o, u) { return [lg(u + 'l', c),
    `<path d="M24 10h16l4 6c8 10 10 24 8 38q-20 6-40 0c-2-14 0-28 8-38Z" fill="url(#${u}l)" ${OUT}/><circle cx="32" cy="15" r="3.4" fill="#ffd34a" ${OUT}/>
     <path d="M24 22c-4 10-5 20-4 30M40 22c4 10 5 20 4 30" stroke="#fff" stroke-width="1.4" fill="none" opacity=".45"/>${o.mist ? `<path d="M10 44q6-4 12 0t12 0 12 0 12 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7" stroke-linecap="round"/>` : ''}`]; },
  // 光球（萬用）
  orb(c, o, u) { return SHAPES.core(c, { glyph: o.glyph || 'star' }, u); },
};

// ── 道具清單：名稱／id → [造型, 調色盤, 選項] ──
const T = (shape, pal, opt = {}) => [shape, pal, opt];
export const ICONS = {
  // 商店藥水（背包.js 的 id 和名稱都可以查）
  small: T('flask', 'aqua', { star: 1 }), 星露小藥水: T('flask', 'aqua', { star: 1 }),
  big: T('jug', 'violet'), 星辰大藥水: T('jug', 'violet'),
  cookie: T('cookie'), 星星餅乾: T('cookie'),
  hint: T('feather', 'dark', { star: 1 }), 鴉羽提示: T('feather', 'dark', { star: 1 }),
  ult: T('meteor', 'sun'), 流星碎晶: T('meteor', 'sun'),
  // 秘笈
  swift: T('book', 'sky', { glyph: 'wind' }), 疾風之書: T('book', 'sky', { glyph: 'wind' }),
  wise: T('book', 'jade', { glyph: 'star' }), 星智之書: T('book', 'jade', { glyph: 'star' }),
  luck: T('book', 'red', { glyph: 'clover' }), 幸運之書: T('book', 'red', { glyph: 'clover' }),
  // 野外寶物
  霧行斗篷: T('cloak', 'steel', { mist: 1 }), 裂晶護符: T('pendant', 'aqua', { glyph: 'rune' }), 星鐵劍刃: T('sword', 'steel', { glow: 1 }),
  風車倉庫鑰匙: T('badge', 'gold', { glyph: 'key', ribbon: P.brown }),
  // 材料：草藥類
  草藥: T('herb', 'green'), 楓火木芯: T('log', 'fire'), 松脂塊: T('drop', 'amber', { inner: 1 }),
  // 水露類
  晨露珠: T('drop', 'aqua', { spark: 1 }), 河光貝殼: T('shell', 'rose'), 霧海珍珠: T('pearl', 'white', { spark: 1 }),
  // 礦石類
  霧嶺鐵砂: T('sand', 'grey'), 強化石: T('rock', 'steel', { vein: '#7ef0ff' }), 機關齒輪: T('gear', 'brown'),
  // 晶石類
  琥珀碎片: T('gem', 'amber'), 嵐心晶片: T('gem', 'aqua', { glyph: 'wind' }), 詩劍墨玉: T('gem', 'jade', { glyph: 'ink', spark: false }), 遺跡星紋片: T('tablet', 'grey'),
  // 星砂類
  蒼穹星砂: T('sand', 'blue', { spark: 1 }), 星塵幻粉: T('pouch', 'pink', { seed: 4 }), 星塵原石: T('rock', 'violet', { spark: 1 }), 形態進化石: T('rock', 'gold', { glyph: 'spiral' }),
  // 獸羽類
  風羽: T('feather', 'mint'), 雲羽鱗片: T('scale', 'sky'), 星語羽: T('feather', 'violet', { star: 1 }), 星焰鬃毛: T('mane', 'fire'), 影貓鬍鬚: T('whisker', 'violet'), 狼牙: T('fang', 'cream'),
  // 地圖核心（同造型，顏色＋符號分地圖）
  星落星核: T('core', 'gold', { glyph: 'star' }), 迷霧森核: T('core', 'mint', { glyph: 'mist' }), 風鳴嵐核: T('core', 'sky', { glyph: 'wind' }),
  霜封冰核: T('core', 'ice', { glyph: 'snow' }), 熔火炎核: T('core', 'fire', { glyph: 'flame' }), 遺跡星核: T('core', 'amber', { glyph: 'rune' }),
  機械機核: T('core', 'steel', { glyph: 'gear' }), 夢境夢核: T('core', 'pink', { glyph: 'moon' }), 深海海核: T('core', 'sea', { glyph: 'wave' }),
  虛空空核: T('core', 'void', { glyph: 'spiral' }), 創世源核: T('core', 'sun', { glyph: 'sun' }), 古樹心核: T('core', 'leaf', { glyph: 'tree' }),
  // 首領之心
  傳說之印: T('core', 'gold', { glyph: 'rune' }),
  獅王焰心: T('heart', 'fire', { glyph: 'flame' }), 鷹王嵐羽心: T('heart', 'sky', { glyph: 'feather' }),
  // 合成出來的藥水
  小草藥水: T('flask', 'green'), 清泉藥水: T('vial', 'aqua'), 晨露混合藥: T('flask', 'mint', { lv: 30 }), 琥珀回復藥: T('vial', 'amber', { star: 1 }),
  楓火雙效藥: T('vial', 'orange', { lv: 22, star: 1 }), 蒼穹回復藥: T('flask', 'blue', { star: 1, lv: 28 }), 星焰蓄能藥: T('jug', 'fire', { seed: 6 }),
  星塵回復藥: T('flask', 'pink', { star: 1 }), 霧海魔力藥: T('vial', 'sea', { star: 1 }),
  // 鍊金
  星核回復藥: T('jug', 'gold', { seed: 8 }), 星核魔力藥: T('jug', 'blue', { seed: 9 }), 變身能量藥: T('jug', 'violet', { seed: 10 }), 掉落幸運符: T('charm', 'cream', { glyph: 'clover' }),
  // 裝備
  星砂鍛造劍: T('sword', 'sky', { gem: '#4f86ff' }), 霧嶺鍛造甲: T('armor', 'steel'), 琥珀鍛造墜: T('pendant', 'amber'), 蒼穹裂紋劍: T('sword', 'blue', { gem: '#ff7a1a', glow: 1 }),
  晨星徽章: T('badge', 'orange', { glyph: 'star', ribbon: P.blue }), 嵐心鍛造劍: T('sword', 'aqua', { gem: '#5ee0b0' }), 遺跡星紋甲: T('armor', 'amber', { emblem: '#7ef0ff' }),
  星君斷空劍: T('sword', 'gold', { hilt: P.red, gem: '#ff5a3a', glow: 1 }), 幻蛾星塵冠: T('crown', 'pink', { gem: '#a46bff' }),
  獅鷹星神劍: T('sword', 'white', { hilt: P.gold, gem: '#ff7a1a', glow: 1 }), 幻墨星神刃: T('sword', 'ink', { hilt: P.violet, gem: '#5ee0b0', glow: 1 }),
  古樹星神鎧: T('armor', 'leaf', { emblem: '#ffd34a', trim: '#ffd34a' }), 嵐羽星神甲: T('armor', 'sky', { emblem: '#fff', trim: '#ffd34a' }),
  星塵星神墜: T('pendant', 'pink', { glyph: 'star' }), 音波星神環: T('ring', 'violet', { wave: 1 }),
  星語長弓: T('bow', 'violet', { fletch: '#d0a8ff' }), 星語法袍: T('robe', 'violet', { glyph: 'star' }), 機關重錘: T('hammer', 'steel'), 機關鎧甲: T('armor', 'brown', { emblem: '#ffd34a' }),
  '詩劍・青蓮': T('sword', 'jade', { hilt: P.ink, gem: '#ffb0c8' }), 詩劍長衫: T('robe', 'jade', { glyph: 'lotus', trim: '#fff' }),
  月影星語弓: T('bow', 'void', { glyph: 'moon', fletch: '#a8e8ff' }), 齒輪機關鎧: T('armor', 'brown', { emblem: '#7ef0ff', trim: '#ffd34a' }),
  青蓮詩劍墜: T('pendant', 'jade', { glyph: 'lotus' }), 深海沉城冠: T('crown', 'sea', { gem: '#fff' }), 夢境迴廊靴: T('boots', 'pink'), 創世神殿劍: T('sword', 'sun', { hilt: P.white, gem: '#7ef0ff', glow: 1 }),
  // v387 村民訂製裝備、信物
  星燈頭帶: T('crown', 'amber', { gem: '#fff7cc' }), 麥香旅行靴: T('boots', 'brown'), 鎮民謝禮章: T('badge', 'gold', { glyph: 'star', ribbon: P.red }),
  石語者頭環: T('crown', 'steel', { gem: '#7ef0ff' }), 石紋踏靴: T('boots', 'grey'), 賢者懷錶: T('pendant', 'gold', { glyph: 'gear' }),
  小船長帽: T('crown', 'blue', { gem: '#ffd34a' }), 浪花靴: T('boots', 'sea'), 珍珠潮汐墜: T('pendant', 'sea', { glyph: 'wave' }),
  // v474 首領套裝
  古樹年輪劍: T('sword', 'leaf', { hilt: P.brown, gem: '#ffd34a', glow: 1 }), 古樹年輪鎧: T('armor', 'leaf', { emblem: '#c8ffb0', trim: '#b07a42' }), 古樹新芽冠: T('crown', 'leaf', { gem: '#ffd34a' }), 古樹之心墜: T('pendant', 'leaf', { glyph: 'tree' }),
  獅王烈焰劍: T('sword', 'fire', { hilt: P.gold, gem: '#ff5a3a', glow: 1 }), 獅王烈焰鎧: T('armor', 'fire', { emblem: '#ffd34a', trim: '#ffd34a' }), 獅王鬃毛冠: T('crown', 'fire', { gem: '#ffd34a' }), 獅王焰牙墜: T('pendant', 'fire', { glyph: 'flame' }),
  鷹王裂風劍: T('sword', 'mint', { hilt: P.white, gem: '#5ee0b0', glow: 1 }), 鷹王裂風甲: T('armor', 'mint', { emblem: '#fff', trim: '#fff' }), 鷹王羽冠: T('crown', 'mint', { gem: '#fff' }), 鷹王風眼墜: T('pendant', 'mint', { glyph: 'wind' }),
  巨像星核劍: T('sword', 'amber', { hilt: P.grey, gem: '#7ef0ff', glow: 1 }), 巨像星核鎧: T('armor', 'grey', { emblem: '#7ef0ff', trim: '#ffd34a' }), 巨像符文冠: T('crown', 'grey', { gem: '#7ef0ff' }), 巨像核心墜: T('pendant', 'amber', { glyph: 'rune' }),
  龍王雷霆劍: T('sword', 'violet', { hilt: P.gold, gem: '#ffe066', glow: 1 }), 龍王雷鱗鎧: T('armor', 'violet', { emblem: '#ffe066', trim: '#ffd34a' }), 龍王雷角冠: T('crown', 'violet', { gem: '#ffe066' }), 龍王雷珠墜: T('pendant', 'violet', { glyph: 'spiral' }),
  鯨皇怒潮劍: T('sword', 'sea', { hilt: P.white, gem: '#a8e8ff', glow: 1 }), 鯨皇怒潮鎧: T('armor', 'sea', { emblem: '#fff', trim: '#a8e8ff' }), 鯨皇珍珠冠: T('crown', 'aqua', { gem: '#fff' }), 鯨皇潮音墜: T('pendant', 'aqua', { glyph: 'wave' }),
  月蝕裂夜劍: T('sword', 'void', { hilt: P.steel, gem: '#a8e8ff', glow: 1 }), 月蝕銀夜鎧: T('armor', 'dark', { emblem: '#bcd6ff', trim: '#bcd6ff' }), 月蝕新月冠: T('crown', 'steel', { gem: '#a46bff' }), 月蝕月影墜: T('pendant', 'void', { glyph: 'moon' }),
  無限星穹劍: T('sword', 'aqua', { hilt: P.gold, gem: '#ff7ab8', glow: 1 }), 無限星穹鎧: T('armor', 'blue', { emblem: '#7ef0ff', trim: '#ffd34a' }), 無限星穹冠: T('crown', 'sun', { gem: '#7ef0ff' }), 無限星穹墜: T('pendant', 'aqua', { glyph: 'spiral' }),
  月露: T('drop', 'sky'),   // v420 黑夜森林
  星落信物: T('badge', 'amber', { glyph: 'star', ribbon: P.violet }), 石語信物: T('badge', 'grey', { glyph: 'rune', ribbon: P.jade }), 潮汐信物: T('badge', 'sea', { glyph: 'wave', ribbon: P.white }),
  // 材料合成
  // （星塵原石、形態進化石、強化石 已在上面）
  // 任務道具
  星落工坊徽章: T('badge', 'brown', { glyph: 'gear', ribbon: P.orange }), 星塵提燈: T('lantern'), 每日秘密線索符: T('charm', 'violet', { glyph: 'eye' }),
  星語試煉徽記: T('badge', 'violet', { glyph: 'feather', ribbon: P.violet }), 機關試煉徽記: T('badge', 'steel', { glyph: 'gear', ribbon: P.brown }),
  詩劍試煉徽記: T('badge', 'jade', { glyph: 'ink', ribbon: P.jade }), 星塵試煉徽記: T('badge', 'pink', { glyph: 'star', ribbon: P.pink }),
  星塵完全體核心: T('core', 'white', { glyph: 'sun' }), 星語套徽章: T('badge', 'violet', { glyph: 'star', ribbon: P.blue }),
  機關套徽章: T('badge', 'brown', { glyph: 'gear', ribbon: P.steel }), 詩劍套徽章: T('badge', 'jade', { glyph: 'lotus', ribbon: P.jade }),
};

// 沒登記的名稱：依名稱裡的字猜
function guess(n) {
  const has = s => n.includes(s);
  if (has('劍') || has('刃')) return T('sword', 'steel');
  if (has('甲') || has('鎧')) return T('armor', 'steel');
  if (has('藥')) return T('flask', 'aqua');
  if (has('徽')) return T('badge', 'gold');
  if (has('冠')) return T('crown', 'gold');
  if (has('弓')) return T('bow', 'brown');
  if (has('墜') || has('護符')) return T('pendant', 'aqua');
  if (has('核')) return T('core', 'gold');
  if (has('羽')) return T('feather', 'sky');
  if (has('書')) return T('book', 'blue');
  if (has('石') || has('砂')) return T('rock', 'grey');
  return T('orb', 'gold');
}

const cache = new Map();
// 回傳一段 <svg>；同名同尺寸會快取（gradient id 每次重編，避免同頁多個圖示互相干擾）
// 已經有 3D 模型的裝備：圖示直接用同一個模型拍的照片，跟身上穿的一樣
const SHOT = new Set(['星砂鍛造劍', '遺跡星紋甲', '星塵星神墜', '夜行提燈', '月光披風']);
export function itemIcon(name, size = 44, cls = 'item-ico') {
  if (SHOT.has(name)) return `<img class="${cls}" alt="" width="${size}" height="${size}" style="object-fit:contain" src="${new URL(`../模型/裝備/圖示/${encodeURIComponent(name)}_1.webp`, import.meta.url).href}">`;
  const key = name + '|' + size + '|' + cls;
  if (!cache.has(key)) {
    const [shape, pal, opt] = ICONS[name] || guess(String(name));
    const [defs, body] = (SHAPES[shape] || SHAPES.orb)(P[pal] || P.gold, opt || {}, '__UID__');
    cache.set(key, `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 64 64" role="img" aria-label="${name}"><title>${name}</title><defs>${defs}</defs><ellipse cx="32" cy="58" rx="18" ry="3.2" fill="#000" opacity=".22"/>${body}</svg>`);
  }
  return cache.get(key).replaceAll('__UID__', `ic${++UID}_`);
}
export const hasIcon = n => n in ICONS;
