// 首領最終形態（v332 起，2026-12-24）：血量剩 1/3 時進化成新造型，換 3D 模型、換 3 招、播變身影片
// - 規則（遊戲機制.md 第 16 節）：血量不回滿、清掉首領身上的狀態、送勇者一次守護
// - 還沒列在 FINAL 裡的首領，照舊用原本的最終階段
// - vid 沒填的招式＝只有 3D 演出、沒有全畫面影片
import { kit } from './首領招式表.js';
const FL = -Math.PI / 2 + 0.45, TX = -Math.PI + 0.45;   // 和各地圖 戰鬥舞台3D.js 一樣：FL＝原圖頭朝左、TX＝原圖正面朝前

export const FINAL = {
  星核巨像: { name: '星墜古神', sub: '石殼剝落，千年前的星光甦醒了', glb: '../怪物3D/星墜古神_動作', h: 4.7, col: 0x7ce8ff, melee: true, rot: TX + 0.2, evo: '星墜古神_全畫面_變身', kinds: {
    disc: { n: '🌀 星盤逆轉！', t: '🌀 星盤逆轉（轉到眼睛花花的）', ail: ['fog', 2], vid: '星墜古神_全畫面_星盤逆轉' },
    chain: { n: '☄️ 隕星連墜！', t: '☄️ 隕星連墜（會被星火灼傷）', ail: ['burn', 2], vid: '星墜古神_全畫面_隕星連墜' },
    fall: { n: '🌟 古神星墜滅！', t: '🌟 古神星墜滅（蓄力重擊，傷害很高）', ail: ['para', 2], vid: '星墜古神_全畫面_古神星墜滅' } } },
  雷霆龍王: { name: '萬雷龍皇', sub: '雲海裡的雷，全部聽牠的號令', glb: '../怪物3D/萬雷龍皇_動作', h: 4.9, col: 0xffe27a, melee: true, rot: -3.2, evo: '萬雷龍皇_全畫面_變身', kinds: {
    breath: { n: '🐲 龍皇雷息！', t: '🐲 龍皇雷息（會麻麻的）', ail: ['para', 2], vid: '萬雷龍皇_全畫面_龍皇雷息' },
    spin: { n: '🌀 雷翼迴旋！', t: '🌀 雷翼迴旋（打中會破防）', ail: ['brk', 2], vid: '萬雷龍皇_全畫面_雷翼迴旋' },
    swarm: { n: '⚡ 萬龍天降！', t: '⚡ 萬龍天降（蓄力重擊，傷害很高）', ail: ['para', 2], vid: '萬雷龍皇_全畫面_萬龍天降' } } },
  星潮鯨皇: { name: '萬潮神鯨', sub: '月亮升起，整片海都站了起來', glb: '../怪物3D/萬潮神鯨', h: 4.6, col: 0x7ce8ff, fly: 0.6, rot: TX + 0.9, evo: '萬潮神鯨_全畫面_變身', kinds: {
    vortex: { n: '🌪️ 星渦龍捲！', t: '🌪️ 星渦龍捲（水花會讓你看不清選項）', ail: ['fog', 2], vid: '萬潮神鯨_全畫面_星渦龍捲' },
    moonfin: { n: '🌙 月弧尾刃！', t: '🌙 月弧尾刃（打中會破防）', ail: ['brk', 2], vid: '萬潮神鯨_全畫面_月弧尾刃' },
    galaxy: { n: '🌌 銀河滅潮！', t: '🌌 銀河滅潮（蓄力重擊，傷害很高）', ail: ['weak', 2], vid: '萬潮神鯨_全畫面_銀河滅潮' } } },
  嵐羽鷹王: { name: '天穹嵐皇', sub: '金冠展翅，風和雲都讓開了路', glb: '../怪物3D/天穹嵐皇', h: 4.9, col: 0x9ae8ff, fly: 0.4, rot: TX, evo: '天穹嵐皇_全畫面_變身', kinds: {
    cyclone: { n: '🌪️ 天穹颶風！', t: '🌪️ 天穹颶風（風會讓你看不清選項）', ail: ['fog', 2], vid: '天穹嵐皇_全畫面_天穹颶風' },
    feathers: { n: '🪶 千羽連斬！', t: '🪶 千羽連斬（打中會破防）', ail: ['brk', 2], vid: '天穹嵐皇_全畫面_千羽連斬' },
    rend: { n: '🦅 蒼穹裂天擊！', t: '🦅 蒼穹裂天擊（蓄力重擊，傷害很高）', ail: ['para', 2], vid: '天穹嵐皇_全畫面_蒼穹裂天擊' } } },
  古樹守衛: { name: '千年樹王', sub: '樹冠開滿星花，樹心醒了過來', glb: '../怪物3D/千年樹王_動作', h: 4.7, col: 0x8aff6a, melee: true, rot: TX + 0.2, evo: '千年樹王_全畫面_變身', kinds: {
    pollen: { n: '🌼 星花孢雨！', t: '🌼 星花孢雨（可能會中毒）', ail: ['poison', 3], vid: '千年樹王_全畫面_星花孢雨' },
    cage: { n: '🌿 萬根囚籠！', t: '🌿 萬根囚籠（打中會吸回生命）', ail: ['weak', 2], vid: '千年樹王_全畫面_萬根囚籠' },
    skyfall: { n: '🌳 森羅天墜！', t: '🌳 森羅天墜（蓄力重擊，傷害很高）', ail: ['brk', 2], vid: '千年樹王_全畫面_森羅天墜' } } },
  星焰獅王: { name: '星焰獅皇', sub: '火焰長成翅膀，黑夜亮成了白天', glb: '../怪物3D/星焰獅皇_動作', h: 4.3, col: 0xffa030, melee: true, rot: FL, mx: 3.5, evo: '星焰獅皇_全畫面_變身', kinds: {
    flameroar: { n: '🦁 帝焰獅吼！', t: '🦁 帝焰獅吼（會被火焰灼傷）', ail: ['burn', 2], vid: '星焰獅皇_全畫面_帝焰獅吼' },
    wingcut: { n: '🔥 天焰翼斬！', t: '🔥 天焰翼斬（打中會破防）', ail: ['brk', 2], vid: '星焰獅皇_全畫面_天焰翼斬' },
    sunfall: { n: '☀️ 皇焰滅世！', t: '☀️ 皇焰滅世（蓄力重擊，傷害很高）', ail: ['burn', 2], vid: '星焰獅皇_全畫面_皇焰滅世' } } },
  月蝕獅王: { name: '月蝕獅皇', sub: '翅膀張開，月光都在牠的羽毛上', glb: '../怪物3D/星焰獅皇_動作', skin: '月蝕獅皇', h: 4.3, col: 0xa8d0ff, melee: true, rot: FL, mx: 3.5, evo: '月蝕獅王_全畫面_變身', order: ['eroar', 'erain'], kinds: {   // v422；order＝變身後輪流用的招；月全蝕只在月亮全黑時放
    eclaw: { n: '🌙 銀月三裂爪！', t: '🌙 銀月三裂爪', ail: ['brk', 2], vid: '月蝕獅王_全畫面_銀月三裂爪' },
    eroar: { n: '🌊 月光潮吼！', t: '🌊 月光潮吼', ail: ['weak', 2], vid: '月蝕獅王_全畫面_月光潮吼' },
    erain: { n: '☄️ 墜月星雨！', t: '☄️ 墜月星雨', ail: ['burn', 2], vid: '月蝕獅王_全畫面_墜月星雨' },
    etotal: { n: '🌑 月全蝕！', t: '🌑 月全蝕', ail: ['brk', 2] } } },
};
// 戰鬥.js 開檔時呼叫：把最終形態的招式名稱、預告、狀態、影片接到那張地圖原本的表
export function install(boss, { TXT, VID, NAME, AIL }) {
  const F = FINAL[boss]; if (!F) return null; F.order ||= Object.keys(F.kinds);
  for (const [k, m] of Object.entries(F.kinds)) { TXT[k] = m.t; AIL[k] = m.ail; if (NAME) NAME[k] = m.n; if (m.vid) VID[k] = [m.vid, m.n]; }
  return F;
}

export function makeFinal(tools) {
  const { sp, gr, bu, I, body, power, roll, mark, rise, boom, claws, tornado, discs, fade, chest, small, strike } = kit(tools);
  // 從右上方落下的隕石群：每顆 { x, s }，最後一顆由呼叫的人收尾
  const meteors = async (C, img, col, xs, gap = 150) => { const { V, HX } = C; for (const [i, dx] of xs.entries()) { const to = new V(HX + dx, 0.7, 0.4), from = to.clone().add(new V(5, 7.5, 0)); sp(C, img, from, 2.3, 0.34, (k, m) => { m.position.lerpVectors(from, to, k * k); m.material.rotation = -Math.PI / 2; }).then(() => { small(C, to, col); C.sfx('命中', 0.8, 0.9 + i * 0.06); C.fl.rocks(to, 3, 5); }); await C.wait(gap); } };
  // 一整排小東西連續射過去：ys＝每一發的高度；最後由呼叫的人收尾
  const volley = async (C, img, col, from, ys, s = 1.6, gap = 85, rot = 0) => { const X = C.HX + 0.1; for (const [i, y] of ys.entries()) { const a = from.clone().add(new C.V(0, (i % 3 - 1) * 0.8, 0)); sp(C, img, a, s, 0.36, (k, m) => { m.position.set(a.x + (X - a.x) * k, a.y + (y - a.y) * k + Math.sin(k * Math.PI) * 0.4, 0.6); m.material.rotation = rot || k * 14; m.scale.setScalar(s * (0.8 + 0.5 * k)); m.material.opacity = fade(k, 0.8); }).then(() => { if (i % 2) small(C, chest(C, y), col); }); C.sfx('揮劍', 0.5, 1.1 + i * 0.05); await C.wait(gap); } };
  // 飄起來、放下來（不管原本有沒有離地）
  const lift = async (C, y0, h, t = 0.55) => C.tween(t, k => { C.mon.position.y = y0 + h * Math.sin(k * Math.PI / 2); }), land = async (C, y0, h, t = 0.35) => { await C.tween(t, k => { C.mon.position.y = y0 + h * (1 - k * k); }); C.mon.position.y = y0; };
  // 蓄力時微微發抖
  const quake = async (C, x0, t = 0.45) => { await C.tween(t, k => { C.mon.position.x = x0 + Math.sin(k * 80) * 0.05; C.shake(0.2 + 0.4 * k); }); C.mon.position.x = x0; };
  return {
    星墜古神: [
      { key: 'disc', name: '星盤逆轉', imgs: I(['星盤#ffd880', '星盤#7ce8ff', '震波#7ce8ff']), async run(C) {   // 背後的星盤倒著轉 → 飛出去壓過勇者
        const { mon, tween, wait, V } = C, b = body(C); C.monClip('attack'); power(C, '星盤#ffd880', 0xffe08a, 750, 7.6, -9); await tween(0.7, k => { b.scale.setScalar(1 + 0.06 * Math.sin(k * Math.PI)); });
        const from = C.center(mon, 2.8).add(new V(-0.6, 0, 0.7)), to = chest(C, 1.5), at = from.clone(); C.cam(-1.7, -0.4); C.sfx('揮劍', 1.1, 0.45); C.fl.charge(at, 0x7ce8ff, 30, 0.6, 5); roll(C, '震波#7ce8ff', mon.position.x - 1, 6.5);
        await sp(C, '星盤#7ce8ff', from, 3, 0.6, (k, m) => { m.position.lerpVectors(from, to, k * k); m.position.y += Math.sin(k * Math.PI) * 0.8; at.copy(m.position); m.scale.setScalar(2.4 + 2.2 * k); m.material.rotation = k * 16; }); boom(C, '星盤#ffd880', 0xffe08a, 5.6, 1.6, 6); await wait(420);
      } },
      { key: 'chain', name: '隕星連墜', imgs: I(['星河#7ce0ff', '隕星#ffc870', '法陣#ffd870', '星爆#ffe0a0']), async run(C) {   // 胸口星核射上天 → 五顆隕星一路砸過來
        const { mon, tween, wait, HX, V } = C, c = C.center(mon, 2.6); C.monClip('attack'); power(C, '星河#7ce0ff', 0x7ce8ff, 600, 6.6, 4); mark(C, '法陣#ffd870', 1.7, 4); await wait(480); C.cam(-2, -0.4);
        await meteors(C, '隕星#ffc870', 0xffc870, [2.4, 1.3, -1.2, 0.7], 140); const to = new V(HX + 0.1, 1.2, 0.6), from = to.clone().add(new V(5, 7.5, 0));
        await sp(C, '隕星#ffc870', from, 4.6, 0.42, (k, m) => { m.position.lerpVectors(from, to, k * k); m.material.rotation = -Math.PI / 2; }); C.sfx('命中', 1.3, 0.5); boom(C, '星爆#ffe0a0', 0xffd080, 5.4, 1.8, 14); await wait(480);
      } },
      { key: 'fall', name: '古神星墜滅', imgs: I(['星盤#ffd880', '天光#bff4ff', '震波#ffe08a', '星河']), async run(C) {   // 飄起來 → 天上的星盤打開 → 星光柱落下 → 整片星河炸開
        const { mon, tween, wait, HX, V } = C, x0 = mon.position.x, y0 = mon.position.y; power(C, '星盤#ffd880', 0xffe08a, 1100, 8.4, -4); mark(C, '震波#ffe08a', 2, 5, -3); await tween(0.6, k => { mon.position.y = y0 + 0.9 * Math.sin(k * Math.PI / 2); }); C.monClip('attack');
        await tween(0.5, k => { mon.position.x = x0 + Math.sin(k * 80) * 0.05; C.shake(0.2 + 0.4 * k); }); mon.position.x = x0; await wait(120); C.cam(-2.1, -0.5); C.sfx('命中', 1.4, 0.4);
        rise(C, '天光#bff4ff', HX + 0.1, 6.4, 0.95); C.flashRing(chest(C), 0xffe08a, 3.6); await wait(150); boom(C, '星河', 0xbff4ff, 6.4, 2.1, 16); await wait(520); await tween(0.35, k => { mon.position.y = y0 + 0.9 * (1 - k * k); }); C.shake(0.6);
      } }],
    萬雷龍皇: [
      { key: 'breath', name: '龍皇雷息', imgs: I(['雷球', '渦#ffe27a', '落雷', '震波#c8a8ff']), async run(C) {   // 胸口聚雷 → 一整道螺旋雷息噴過去
        const { mon, tween, wait, V } = C, b = body(C); C.monClip('attack'); power(C, '雷球', 0xffe27a, 700, 7.2, 3); await tween(0.65, k => { b.scale.setScalar(1 + 0.08 * Math.sin(k * Math.PI)); b.rotation.z = -0.08 * k; }); b.scale.setScalar(1);
        const from = C.center(mon, 2.7).add(new V(-1.3, 0, 0.7)), to = chest(C, 1.4), at = from.clone(); C.cam(-1.7, -0.4); C.sfx('魔法', 1.2, 0.5); C.fl.charge(at, 0xffe27a, 34, 0.62, 5); roll(C, '震波#c8a8ff', mon.position.x - 1, 6.5);
        for (let i = 0; i < 3; i++) { sp(C, '渦#ffe27a', from, 1.4, 0.55, (k, m) => { m.position.lerpVectors(from, to, k); if (i === 2) at.copy(m.position); m.scale.setScalar(1.3 + (1.6 + i * 0.4) * k); m.material.rotation = -k * 18 - i * 2; m.material.opacity = fade(k, 0.8); }); await wait(110); }
        await wait(330); b.rotation.z = 0; rise(C, '落雷', C.HX + 0.1, 5); boom(C, '雷球', 0xffe27a, 5, 1.7, 9); await wait(440);
      } },
      { key: 'spin', name: '雷翼迴旋', imgs: I(['衝盾#ffe27a', '新月#ffe27a', '星爆#c8a8ff', '雷球#c8a8ff']), async run(C) {   // 飛起來 → 包著雷俯衝 → 轉圈用翅膀和尾巴掃過
        const { mon, tween, wait } = C, b = body(C), x0 = mon.position.x, y0 = mon.position.y, cx = C.contactX(0.9); let hit = false; C.monClip('attack'); power(C, '雷球#c8a8ff', 0xc8a8ff, 420, 6, 4); await tween(0.45, k => { mon.position.y = y0 + 2.4 * Math.sin(k * Math.PI / 2); mon.position.x = x0 + 0.7 * k; }); C.cam(1.2, -0.6); C.sfx('揮劍', 1.3, 0.45);
        sp(C, '衝盾#ffe27a', C.center(mon, 1.8), 4.4, 0.32, (k, m) => { m.position.set(mon.position.x - 1.1, mon.position.y + 1.8, 0.6); m.scale.setScalar(4.6); m.material.rotation = Math.PI + 0.4; m.material.opacity = 0.85 * fade(k); }); await tween(0.28, k => { mon.position.x = x0 + 0.7 + (cx - x0 - 0.7) * k; mon.position.y = y0 + 2.4 * (1 - k * k); }); C.dashFX(mon, 1);
        const p = chest(C); for (const s of [1, -1]) sp(C, '新月#ffe27a', p, 4, 0.6, (k, m) => { const q = Math.min(1, k * 2.2); m.scale.setScalar(3.4 + 2.8 * q); m.material.rotation = s * (2.4 - 4.6 * q); m.material.opacity = fade(k, 0.5); });
        await tween(0.5, k => { b.rotation.y = Math.PI * 4 * k; if (k > 0.45 && !hit) { hit = true; C.fl.slash(p, 0.4, 0xffe8a0, 3); boom(C, '星爆#c8a8ff', 0xffe27a, 5, 1.8, 11); } }); b.rotation.y = 0; if (!hit) strike(C, 1.8, 1.2, 0xffe27a); await wait(200); C.cam(0); await C.hopX(mon, x0, 0.5, 1, 1); mon.position.y = y0;
      } },
      { key: 'swarm', name: '萬龍天降', imgs: I(['渦#ffe27a', '鳳#ffe27a', '落雷#ffe8a0', '星河#ffd870']), async run(C) {   // 天上金色漩渦 → 光龍一條條飛下來 → 合成一道巨雷
        const { mon, wait, HX, V } = C, x0 = mon.position.x, y0 = mon.position.y; power(C, '星河#ffd870', 0xffe27a, 1100, 8.2, 4); sp(C, '渦#ffe27a', new V(HX + 1.6, 6, -1), 1, 2.5, (k, m) => { const g = Math.min(1, k * 4); m.scale.set(9 * g, 3.2 * g, 1); m.material.opacity = 0.8 * fade(k, 0.8); });
        await lift(C, y0, 1.2); C.monClip('attack'); await quake(C, x0); C.cam(-2.1, -0.5);
        for (let i = 0; i < 4; i++) { const to = new V(HX + [2.2, -1.1, 1.2, 0.1][i], 1, 0.4), a = new V(HX + 1.6 + (i % 2 ? 2 : -1), 6.4, 0); sp(C, '鳳#ffe27a', a, 2.6, 0.42, (k, m) => { m.position.lerpVectors(a, to, k * k); m.material.rotation = Math.PI + 0.9; m.scale.setScalar(2 + 1.2 * k); m.material.opacity = fade(k, 0.85); }).then(() => { small(C, to, 0xffe27a); C.sfx('命中', 0.8, 0.9 + i * 0.08); }); await wait(130); }
        await wait(300); C.ex.boltHit?.(HX, 0xffe27a, 0.8); rise(C, '落雷#ffe8a0', HX + 0.1, 6.4, 0.95); C.flashRing(chest(C), 0xffe8a0, 3.6); C.sfx('命中', 1.4, 0.4); boom(C, '星河#ffd870', 0xffe8a0, 6, 2.1, 16); await wait(480); await land(C, y0, 1.2); C.shake(0.5);
      } }],
    萬潮神鯨: [
      { key: 'vortex', name: '星渦龍捲', imgs: I(['渦#6ad0ff', '砂旋#8ae8ff', '泡泡', '水花']), async run(C) {   // 轉圈捲起水龍捲 → 三串泡泡跟著飛
        const { mon, tween, wait, HX } = C, b = body(C), x0 = mon.position.x; power(C, '渦#6ad0ff', 0x9ae8ff, 700, 7.2, 8); mark(C, '渦#6ad0ff', 1.8, 4, -8); await tween(0.65, k => { b.rotation.y = Math.PI * 2 * k * k * (3 - 2 * k); b.rotation.z = -0.2 * Math.sin(k * Math.PI); }); b.rotation.y = 0;
        C.sfx('魔法', 1.1, 0.5); C.cam(-1.7, -0.3); const tw = tornado(C, '砂旋#8ae8ff', 0x9ae8ff, x0 - 1.2); await discs(C, '泡泡', 0xb8f0ff, x0 - 1.2, [2.5, 1, 1.8]); await wait(430); C.ex.geyser?.(HX, 0x9ae8ff, 1, 5.4, 0.8); boom(C, '水花', 0xb8f0ff, 5.4, 1.6, 0, 1.2); await tw;
      } },
      { key: 'moonfin', name: '月弧尾刃', imgs: I(['月環#fff0b8', '新月#a8ecff', '水花', '震波#7ce0ff']), async run(C) {   // 跳到月亮前翻身 → 尾巴甩出巨大的水月牙
        const { mon, tween, wait, V } = C, b = body(C), x0 = mon.position.x, y0 = mon.position.y; power(C, '月環#fff0b8', 0xffeeb0, 700, 7, 0); await tween(0.55, k => { mon.position.y = y0 + 2 * Math.sin(k * Math.PI / 2); b.rotation.z = -0.35 * k; }); await wait(100); C.cam(-1.6, -0.4); C.sfx('揮劍', 1.3, 0.45);
        await tween(0.22, k => { b.rotation.z = -0.35 + 0.9 * k; mon.position.y = y0 + 2 - 1.4 * k; }); const from = C.center(mon, 1.6).add(new V(-1.2, 0, 0.7)), to = chest(C, 1.4), at = from.clone(); C.fl.charge(at, 0xa8ecff, 32, 0.46, 5); roll(C, '震波#7ce0ff', x0 - 1, 6.5);
        await sp(C, '新月#a8ecff', from, 3, 0.44, (k, m) => { m.position.lerpVectors(from, to, k * k); at.copy(m.position); m.scale.set(2.6 + 1.6 * k, 3.6 + 3 * k, 1); m.material.rotation = 1.3 + k * 0.8; }); C.fl.slash(to, 0.4, 0xd8f8ff, 2.8); boom(C, '水花', 0xd8f8ff, 5.2, 1.8, 3, 1.3);
        await tween(0.45, k => { b.rotation.z = 0.55 * (1 - k); mon.position.y = y0 + 0.6 * (1 - k); }); await wait(120);
      } },
      { key: 'galaxy', name: '銀河滅潮', imgs: I(['星河#7ce0ff', '渦#6ad0ff', '水花', '月環#fff0b8']), async run(C) {   // 對月亮唱歌 → 裝著銀河的大浪蓋過來 → 水柱和星光一起炸開
        const { mon, tween, HX, ex } = C, b = body(C), x0 = mon.position.x, y0 = mon.position.y; power(C, '月環#fff0b8', 0xffeeb0, 1100, 8.2, 0); mark(C, '渦#6ad0ff', 2.3, 6, -9); await tween(0.65, k => { mon.position.y = y0 + 1.7 * Math.sin(k * Math.PI / 2); b.rotation.z = -0.3 * k; }); C.cam(-2.1, -0.3); C.sfx('魔法', 1.3, 0.4);
        const wv = ex.waveMesh?.(9), put = f => { if (wv) f(wv); }; put(w => { w.position.set(x0 + 5, -4, -1.6); C.scene.add(w); }); await tween(0.55, k => { put(w => { w.position.y = -4 * (1 - k); w.position.x = x0 + 5 - 1.6 * k; }); C.shake(0.25); });
        const wx = x0 + 3.4; let hit = false; await tween(0.72, k => { const X = wx + (HX - 1.6 - wx) * k * k * (3 - 2 * k); put(w => { w.position.x = X; w.rotation.z = 0.08 * Math.sin(k * Math.PI); });
          if (!hit && X < HX + 1.6) { hit = true; sp(C, '星河#7ce0ff', chest(C, 1.8), 3, 0.95, (q, m) => { m.scale.setScalar(3.4 + 4.6 * Math.min(1, q * 3)); m.material.rotation = q * 3; m.material.opacity = fade(q, 0.4); }); ex.geyser?.(HX, 0xd8f8ff, 1.1, 6.6, 0.9); C.flashRing(chest(C), 0xbff4ff, 3.6); C.sfx('命中', 1.4, 0.4); boom(C, '水花', 0xffffff, 6.2, 2.1, 6, 1.4); } }); if (!hit) strike(C, 2.1, 1.5, 0x9ae8ff);
        await tween(0.45, k => put(w => { w.position.x = HX - 1.6 - 3.5 * k; w.position.y = -4 * k * k; w.material.opacity = 0.92 * (1 - k); })); put(w => { C.scene.remove(w); w.geometry.dispose(); w.material.dispose(); }); await tween(0.4, k => { mon.position.y = y0 + 1.7 * (1 - k * k); b.rotation.z = -0.3 * (1 - k); });
      } }],
    天穹嵐皇: [
      { key: 'cyclone', name: '天穹颶風', imgs: I(['風環#ffe8a0', '砂旋#b8ecff', '羽環', '渦#9ae0ff']), async run(C) {   // 用力振翅 → 兩道龍捲風一前一後 → 金色風環收尾
        const { mon, tween, wait } = C, b = body(C), x0 = mon.position.x; power(C, '渦#9ae0ff', 0x9ae8ff, 700, 7.4, 8); await tween(0.65, k => { b.rotation.z = 0.16 * Math.sin(k * Math.PI * 2); b.scale.setScalar(1 + 0.08 * Math.sin(k * Math.PI * 2)); }); b.scale.setScalar(1);
        C.sfx('揮劍', 1.2, 0.45); C.cam(-1.8, -0.3); tornado(C, '砂旋#b8ecff', 0x9ae8ff, x0 - 0.6); await wait(230); const tw = tornado(C, '砂旋#b8ecff', 0xffe8a0, x0 - 1.4); await discs(C, '羽環', 0x9ae8ff, x0 - 1, [2.5, 1, 1.8]); await wait(380); boom(C, '風環#ffe8a0', 0xffe8a0, 5.8, 1.6, 5); await tw;
      } },
      { key: 'feathers', name: '千羽連斬', imgs: I(['羽環', '箭#9ae8ff', '新月#ffe8a0', '星爆#9ae8ff']), async run(C) {   // 背後張開羽扇 → 八支羽箭連射 → 金色月牙一刀
        const { mon, tween, wait, V } = C, b = body(C), y0 = mon.position.y; power(C, '羽環', 0x9ae8ff, 650, 7.6, 5); await lift(C, y0, 1); C.cam(-1.6, -0.4); const from = C.center(mon, 2.2).add(new V(-0.8, 0, 0.6)); tween(0.7, k => { b.rotation.z = 0.12 * Math.sin(k * Math.PI * 4); });
        await volley(C, '箭#9ae8ff', 0x9ae8ff, from, [1.6, 0.8, 2, 1.2, 0.6, 1.8, 1, 1.5], 1.9, 75, Math.PI + 0.25); await wait(130); const to = chest(C, 1.4); C.sfx('揮劍', 1.3, 0.5);
        await sp(C, '新月#ffe8a0', from, 3, 0.3, (k, m) => { m.position.lerpVectors(from, to, k * k); m.scale.set(2.2 + 1.4 * k, 3.2 + 2.4 * k, 1); m.material.rotation = 1.3 + k * 0.8; }); C.fl.slash(to, 0.5, 0xffe8a0, 2.8); boom(C, '星爆#9ae8ff', 0xc8f4ff, 5, 1.8, 8); await wait(320); await land(C, y0, 1);
      } },
      { key: 'rend', name: '蒼穹裂天擊', imgs: I(['風環#ffe8a0', '鳳#ffe8a0', '天光#ffe8b0', '星河#9ae8ff']), async run(C) {   // 飛上天 → 天空打開金色圓洞 → 化成巨大光鷹俯衝
        const { mon, tween, wait, HX, V } = C, x0 = mon.position.x, y0 = mon.position.y; power(C, '星河#9ae8ff', 0x9ae8ff, 700, 8, 5); await tween(0.55, k => { mon.position.y = y0 + 6.5 * k * k; }); sp(C, '風環#ffe8a0', new V(HX + 3, 5.6, -1), 1, 1.3, (k, m) => { const g = Math.min(1, k * 4); m.scale.set(7 * g, 3 * g, 1); m.material.rotation = k * 0.4; m.material.opacity = 0.9 * fade(k, 0.75); });
        C.shake(0.4); await wait(420); C.cam(-2.2, -0.5); C.sfx('揮劍', 1.4, 0.4); const from = new V(HX + 4.6, 6.4, 0.5), to = chest(C, 1.3), at = from.clone(); C.fl.charge(at, 0xffe8a0, 34, 0.46, 5);
        await sp(C, '鳳#ffe8a0', from, 5, 0.44, (k, m) => { m.position.lerpVectors(from, to, k * k); at.copy(m.position); m.scale.setScalar(4.6 + 2 * k); m.material.rotation = Math.PI + 0.75; }); C.sfx('命中', 1.4, 0.4); rise(C, '天光#ffe8b0', HX + 0.1, 6.2, 0.9); C.flashRing(to, 0xffe8a0, 3.6); boom(C, '星河#9ae8ff', 0xffe8b0, 6, 2.1, 16); await wait(420);
        await tween(0.6, k => { mon.position.y = y0 + 6.5 * (1 - k) * (1 - k); }); mon.position.x = x0; mon.position.y = y0;
      } }],
    千年樹王: [
      { key: 'pollen', name: '星花孢雨', imgs: I(['孢子#c8ff8a', '落葉環#ffe890', '蒲公英#fff0a0', '星爆#9aff6a']), async run(C) {   // 樹冠開花 → 發光花粉飄過去下成雨
        const { mon, wait, HX, V } = C; C.monClip('attack'); power(C, '落葉環#ffe890', 0xffe890, 750, 7.4, 3); mark(C, '落葉環#ffe890', 1.9, 3.6, 3); await wait(520); C.cam(-1.7, -0.3); C.sfx('魔法', 1, 0.8);
        const c = C.center(mon, 3.6), top = new V(HX + 0.2, 4.4, 0.3); await sp(C, '孢子#c8ff8a', c, 2, 0.6, (k, m) => { m.position.lerpVectors(c, top, k); m.position.y += Math.sin(k * Math.PI) * 0.8; m.scale.setScalar(1.8 + 2.6 * k); m.material.rotation = k * 2; });
        for (let i = 0; i < 5; i++) { const x = HX + [-1.1, 0.9, -0.4, 1.4, 0.2][i]; sp(C, '蒲公英#fff0a0', new V(x, 4.2, 0.5), 1.4, 0.55, (k, m) => { m.position.set(x + Math.sin(k * 6 + i) * 0.25, 4.2 - 3.2 * k, 0.5); m.material.rotation = k * 5; m.material.opacity = fade(k, 0.75); }).then(() => { if (i < 4) small(C, new V(x, 1, 0.5), 0xd8ff9a); }); await wait(105); }
        await wait(430); boom(C, '星爆#9aff6a', 0xc8ff8a, 5.2, 1.5, 4); await wait(420);
      } },
      { key: 'cage', name: '萬根囚籠', imgs: I(['震波#7aff6a', '岩刺#a8e070', '法陣#8aff6a', '落葉環#7aff6a']), async run(C) {   // 雙手插地 → 樹根圍成籠子 → 力量吸回樹心
        const { mon, tween, wait, HX, V, ex } = C, b = body(C), x0 = mon.position.x; C.monClip('attack'); power(C, '法陣#8aff6a', 0x8aff6a, 650, 7, -4); await tween(0.5, k => { b.rotation.z = 0.12 * Math.sin(k * Math.PI); }); C.shake(0.9); C.sfx('命中', 1.2, 0.45); C.fl.rocks(new V(x0 - 1.3, 0.2, 0.4), 14, 6); C.cam(-1.5, -0.4); roll(C, '震波#7aff6a', x0 - 1, 6.5);
        for (let i = 0; i < 4; i++) { ex.rootSpike?.(new V(x0 - 1.4 - (x0 - 1.4 - HX) * (i + 1) / 5, 0, (i % 2 - 0.5) * 0.8), 1.2 + i * 0.25, 0x7a5a2a); C.shake(0.3); await wait(75); } C.cam(1.4, -0.8);
        for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28 + 0.4; ex.rootSpike?.(new V(HX + Math.cos(a) * 1.1, 0, Math.sin(a) * 0.8), 2.9, i % 2 ? 0x8a6a30 : 0x6a4a2a, true); await wait(35); } mark(C, '法陣#8aff6a', 1.2, 3.6, -5); rise(C, '岩刺#a8e070', HX + 0.1, 3.6, 0.7); await wait(150); boom(C, '落葉環#7aff6a', 0x9aff6a, 5, 1.6, 10); await wait(230);
        const c = C.center(mon, 2.7), f = chest(C), at = f.clone(); C.cam(0); C.fl.charge(at, 0x9aff6a, 26, 0.6, 3.4); await sp(C, '法陣#8aff6a', f, 1.8, 0.6, (k, m) => { m.position.lerpVectors(f, c, k * k); m.position.y += Math.sin(k * Math.PI) * 1.2; at.copy(m.position); m.material.rotation = k * 12; m.scale.setScalar(1.9 - 0.9 * k); }); C.flashRing(c, 0x9aff6a, 2.6); await wait(200);
      } },
      { key: 'skyfall', name: '森羅天墜', imgs: I(['天光#a8ff9a', '隕星#a8ff7a', '落葉環#7aff6a', '震波#ffe890']), async run(C) {   // 舉手撐天 → 天上落下一顆巨大的光種子
        const { mon, wait, HX, V } = C, x0 = mon.position.x; power(C, '落葉環#7aff6a', 0x8aff6a, 1100, 8.6, 2); sp(C, '落葉環#7aff6a', new V(HX + 1.4, 6, -1), 1, 2.2, (k, m) => { const g = Math.min(1, k * 4); m.scale.set(9 * g, 3.2 * g, 1); m.material.rotation = k * 0.5; m.material.opacity = 0.85 * fade(k, 0.8); }); mark(C, '震波#ffe890', 2, 5, -3); await wait(480); C.monClip('attack'); await quake(C, x0, 0.5); C.cam(-2.1, -0.5);
        const to = new V(HX + 0.1, 1.2, 0.6), from = to.clone().add(new V(3.2, 7, 0)), at = from.clone(); C.fl.charge(at, 0xa8ff7a, 34, 0.55, 5); await sp(C, '隕星#a8ff7a', from, 5, 0.52, (k, m) => { m.position.lerpVectors(from, to, k * k); at.copy(m.position); m.scale.setScalar(4.4 + 1.2 * k); m.material.rotation = -Math.PI / 2 - 0.2; });
        C.sfx('命中', 1.4, 0.4); rise(C, '天光#a8ff9a', HX + 0.1, 6.4, 0.95); C.flashRing(chest(C), 0xd8ffa0, 3.6); boom(C, '落葉環#7aff6a', 0xc8ff8a, 6.2, 2.1, 18); await wait(560);
      } }],
    星焰獅皇: [
      { key: 'flameroar', name: '帝焰獅吼', imgs: I(['獅吼#ffd060', '火環', '震波#ff9a40', '火柱#ffb040']), async run(C) {   // 深吸一口氣 → 兩圈火浪 → 金色獅頭衝過去
        const { mon, tween, wait, V } = C, b = body(C), x0 = mon.position.x; C.monClip('attack'); power(C, '火環', 0xff9a30, 700, 7.4, 4); await tween(0.6, k => { b.scale.setScalar(1 + 0.1 * Math.sin(k * Math.PI / 2)); b.rotation.z = -0.1 * k; }); b.scale.setScalar(1); b.rotation.z = 0; C.shake(1); C.sfx('命中', 1.3, 0.35); C.cam(-1.6, -0.4);
        roll(C, '震波#ff9a40', x0 - 1, 6.5); const from = C.center(mon, 2.4).add(new V(-1, 0, 0.7)), to = chest(C, 1.5), at = from.clone(); await wait(120); C.fl.charge(at, 0xffb030, 34, 0.62, 5); roll(C, '震波#ff9a40', x0 - 1, 7.5);
        await sp(C, '獅吼#ffd060', from, 1.6, 0.6, (k, m) => { m.position.lerpVectors(from, to, k * k); at.copy(m.position); m.scale.setScalar(2 + 3.4 * k); }); rise(C, '火柱#ffb040', C.HX + 0.1, 5); boom(C, '獅吼#ffd060', 0xffb040, 6.4, 1.7, 10, 1.6); await wait(440);
      } },
      { key: 'wingcut', name: '天焰翼斬', imgs: I(['鳳#ff9a40', '新月#ff9a40', '新月#ffd060', '熔岩']), async run(C) {   // 展翅飛起 → 兩道交叉的火焰月牙 → 腳下噴火
        const { mon, tween, wait, HX, V } = C, y0 = mon.position.y, b = body(C); C.monClip('attack'); power(C, '鳳#ff9a40', 0xff9a30, 700, 6.6, 0); await lift(C, y0, 1.6); C.cam(-1.5, -0.4); const from = C.center(mon, 1.8).add(new V(-1, 0, 0.7)), to = chest(C, 1.4);
        for (const [i, g] of ['新月#ff9a40', '新月#ffd060'].entries()) { C.sfx('揮劍', 1.2, 0.5 + i * 0.12); b.rotation.z = i ? -0.12 : 0.12; const at = from.clone(); C.fl.charge(at, 0xff9a30, 24, 0.4, 4); const f = sp(C, g, from, 3, 0.4, (k, m) => { m.position.lerpVectors(from, to, k * k); at.copy(m.position); m.scale.set(2.4 + 1.4 * k, 3.6 + 2.6 * k, 1); m.material.rotation = i ? 0.7 + k * 0.5 : 2 - k * 0.5; }); if (i) await f; else { f.then(() => { small(C, to, 0xffa040); C.fl.slash(to, 0.5, 0xffb050, 2.6); }); await wait(240); } }
        b.rotation.z = 0; C.fl.slash(to, 2.2, 0xffd060, 3); rise(C, '熔岩', HX + 0.1, 4.8, 0.8); boom(C, '新月#ffd060', 0xffb040, 5.2, 1.8, 13); await wait(340); await land(C, y0, 1.6); C.shake(0.5);
      } },
      { key: 'sunfall', name: '皇焰滅世', imgs: I(['火環', '光爆#ffb040', '火山', '法陣#ffb040']), async run(C) {   // 背後火環升上天變成小太陽 → 慢慢落下 → 火山爆發
        const { mon, tween, wait, HX, V } = C, x0 = mon.position.x, y0 = mon.position.y; power(C, '火環', 0xffb040, 900, 7.6, 3); mark(C, '法陣#ffb040', 2.4, 5, 3); await lift(C, y0, 0.9); C.monClip('attack'); await quake(C, x0, 0.4); C.cam(-2.1, -0.5); C.sfx('魔法', 1.3, 0.35);
        const a = new V(HX + 2.4, 5.8, 0.3), to = new V(HX + 0.1, 1.5, 0.6), at = a.clone(); C.fl.charge(at, 0xffc040, 36, 1.0, 5); sp(C, '光爆#ffb040', a, 1, 1.0, (k, m) => { const q = Math.max(0, (k - 0.4) / 0.6); m.position.lerpVectors(a, to, q * q); m.scale.setScalar(4.8 * Math.min(1, k * 3)); m.material.rotation = -k * 3; }); await sp(C, '火環', a, 1, 1.0, (k, m) => { const q = Math.max(0, (k - 0.4) / 0.6); m.position.lerpVectors(a, to, q * q); at.copy(m.position); m.scale.setScalar(5.8 * Math.min(1, k * 3)); m.material.rotation = k * 6; });
        C.sfx('命中', 1.4, 0.4); rise(C, '火山', HX + 0.1, 6, 0.95); C.flashRing(chest(C), 0xffd080, 3.6); boom(C, '光爆#ffb040', 0xffc060, 6.2, 2.1, 18); await wait(560); await land(C, y0, 0.9); C.shake(0.5);
      } }],
  };
}
