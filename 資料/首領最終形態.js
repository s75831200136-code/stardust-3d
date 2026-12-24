// 首領最終形態（v332 起，2026-12-24）：血量剩 1/3 時進化成新造型，換 3D 模型、換 3 招、播變身影片
// - 規則（遊戲機制.md 第 16 節）：血量不回滿、清掉首領身上的狀態、送勇者一次守護
// - 還沒列在 FINAL 裡的首領，照舊用原本的最終階段
// - vid 沒填的招式＝只有 3D 演出、沒有全畫面影片
import { kit } from './首領招式表.js';
const FL = -Math.PI / 2 + 0.45, TX = -Math.PI + 0.45;   // 和各地圖 戰鬥舞台3D.js 一樣：FL＝原圖頭朝左、TX＝原圖正面朝前

export const FINAL = {
  星核巨像: { name: '星墜古神', sub: '石殼剝落，千年前的星光甦醒了', glb: '../怪物3D/星墜古神_動作', h: 4.7, col: 0x7ce8ff, melee: true, rot: TX, evo: '星墜古神_全畫面_變身', kinds: {
    disc: { n: '🌀 星盤逆轉！', t: '🌀 星盤逆轉（轉到眼睛花花的）', ail: ['fog', 2], vid: '星墜古神_全畫面_星盤逆轉' },
    chain: { n: '☄️ 隕星連墜！', t: '☄️ 隕星連墜（會被星火灼傷）', ail: ['burn', 2], vid: '星墜古神_全畫面_隕星連墜' },
    fall: { n: '🌟 古神星墜滅！', t: '🌟 古神星墜滅（蓄力重擊，傷害很高）', ail: ['para', 2], vid: '星墜古神_全畫面_古神星墜滅' } } },
};
// 戰鬥.js 開檔時呼叫：把最終形態的招式名稱、預告、狀態、影片接到那張地圖原本的表
export function install(boss, { TXT, VID, NAME, AIL }) {
  const F = FINAL[boss]; if (!F) return null; F.order = Object.keys(F.kinds);
  for (const [k, m] of Object.entries(F.kinds)) { TXT[k] = m.t; AIL[k] = m.ail; if (NAME) NAME[k] = m.n; if (m.vid) VID[k] = [m.vid, m.n]; }
  return F;
}

export function makeFinal(tools) {
  const { sp, gr, bu, I, body, power, roll, mark, rise, boom, claws, tornado, discs, fade, chest, small, strike } = kit(tools);
  // 從右上方落下的隕石群：每顆 { x, s }，最後一顆由呼叫的人收尾
  const meteors = async (C, img, col, xs, gap = 150) => { const { V, HX } = C; for (const [i, dx] of xs.entries()) { const to = new V(HX + dx, 0.7, 0.4), from = to.clone().add(new V(5, 7.5, 0)); sp(C, img, from, 2.3, 0.34, (k, m) => { m.position.lerpVectors(from, to, k * k); m.material.rotation = -Math.PI / 2; }).then(() => { small(C, to, col); C.sfx('命中', 0.8, 0.9 + i * 0.06); C.fl.rocks(to, 3, 5); }); await C.wait(gap); } };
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
  };
}
