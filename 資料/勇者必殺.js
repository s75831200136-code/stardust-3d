// ════════ 6 位勇者 × 3 招專屬必殺技（2026-12-24 yi：「勇者的技能名稱要不一樣，也需要 Tripo 協助」）════════
// 6 張地圖的 戰鬥.js（名稱、數值）和 戰鬥舞台3D.js（動作、演出）都讀這一份
// 數值三招固定，6 位勇者都一樣，不影響平衡：一擊 3.8＋凍僵／五連擊 3.1＋破甲／2.6＋燃燒；只有名稱、說明、演出不同
// 素材都在 模型/形態技能/：special_{勇者}_{1~3}_{骨架}.glb（Tripo 動作，只有骨架）、prop_*.glb（Tripo 3D 道具）、特效圖重用形態技能的
import * as THREE from 'three';

const BASE = [
  { tag: '💥 一擊最痛・❄️ 凍僵', mult: 3.8 },
  { tag: '⚔ 五連擊・💔 破甲', mult: 3.1, hits: 5 },
  { tag: '🔥 之後再燒 2 回合', mult: 2.6, burn: 0.55 },
];
// name／sub＝選招畫面；atk＝第 1 階一般攻擊的名稱（第 2～5 階用形態技能自己的名稱）
// el＝衝擊波和殘留的屬性（外圈、內圈；火 ice 冰 bolt 雷 holy 聖光 shadow 暗影 wind 風 star 星紋 earth 地裂），18 招的組合和顏色都不一樣
// t0＝動作從第幾秒開始、peak＝出招瞬間、ts＝播放速度、dash＝衝到魔物面前才出手、jump＝出手前跳多高、fx／prop＝要先載好的特效圖和 3D 道具
export const HERO_SKILL = {
  sword: { atk: '流光斬', list: [
    { name: '星痕・裂天斬', el: ['holy', 'star'], sub: '一道劍光，劈開夜空', col: 0xffe27a, t0: 0.3, peak: 1.15, ts: 1, jump: 1.5, fx: ['sword_t2_effect_霧刃斬', 'sword_t4_effect_星冠流星斬'] },
    { name: '曜夜・千刃嵐', el: ['wind', 'star'], sub: '千把光刃，如暴雨落下', col: 0xb0d8ff, t0: 0.3, peak: 0.7, ts: 0.6, fx: ['sword_t3_ult_effect_晨星破空突'] },
    { name: '蒼焰・龍息破', el: ['fire', 'wind'], sub: '蒼藍火焰，化作龍形', col: 0x4aa8ff, t0: 0.1, peak: 0.95, ts: 1, prop: ['dragon'], fx: ['berserker_t5_ult_effect_天璇滅世炎斬'] }] },
  mage: { atk: '星光彈', list: [
    { name: '極寒・霜星隕落', el: ['ice', 'ice'], sub: '巨大冰晶從天而降，瞬間結成冰山', col: 0x9ae8ff, t0: 0.15, peak: 0.9, ts: 0.9, jump: 1.1, prop: ['ice'], fx: ['mage_t2_ult_effect_霧嶺星霧陣'] },
    { name: '銀河・萬星齊射', el: ['star', 'shadow'], sub: '法陣全開，星星一顆接一顆射出去', col: 0xb48cff, t0: 0.1, peak: 0.5, ts: 1.1, fx: ['mage_t5_effect_天璇星辰彈', 'mage_t3_effect_晨星法陣'] },
    { name: '焚天・炎星咒環', el: ['fire', 'star'], sub: '三道火環越縮越小，引爆火柱', col: 0xff8a3a, t0: 0.95, peak: 1.7, ts: 0.9, fx: ['berserker_t3_ult_effect_晨星烈焰旋', 'berserker_t3_effect_晨星爆炎劈'] }] },
  knight: { atk: '鐵錘重擊', list: [
    { name: '寒鐵・冰山盾擊', el: ['earth', 'ice'], sub: '用盾牌推著整座冰山撞過去', col: 0x9ad8ff, t0: 0.4, peak: 0.95, ts: 0.8, prop: ['ice'], fx: ['knight_t3_effect_晨星盾擊'] },
    { name: '震地・連環重錘', el: ['earth', 'bolt'], sub: '巨錘左右開弓，連砸五下', col: 0xffe0a0, t0: 1.05, peak: 1.5, ts: 0.65, prop: ['hammer'], fx: ['knight_t2_effect_霧嶺震地錘'] },
    { name: '聖光・烈日聖盾', el: ['fire', 'holy'], sub: '舉盾向天，召來一顆太陽', col: 0xffb040, t0: 0.05, peak: 0.95, ts: 1, prop: ['sunshield'], fx: ['knight_t4_effect_星冠聖盾衝鋒', 'berserker_t3_effect_晨星爆炎劈'] }] },
  assassin: { atk: '影刃斬', list: [
    { name: '月影・寒月一閃', el: ['shadow', 'ice'], sub: '月亮升起的瞬間，刀光已經穿過', col: 0xc8d8ff, t0: 0.7, peak: 1.3, ts: 0.9, jump: 1.1, fx: ['assassin_t5_ult_effect_天璇月影滅', 'assassin_t3_effect_晨星瞬步刺'] },
    { name: '幻夜・千影亂舞', el: ['shadow', 'shadow'], sub: '到處都是影子，看不出哪個是真的', col: 0xc08aff, t0: 0.5, peak: 0.85, ts: 1.05, dash: 1, fx: ['assassin_t2_effect_霧影連斬', 'assassin_t5_effect_天璇千影殺'] },
    { name: '冥火・紫焰迴刃', el: ['fire', 'shadow'], sub: '丟出彎月飛刃，繞一圈再飛回手上', col: 0xa04aff, t0: 0.8, peak: 1.4, ts: 0.9, prop: ['moonblade'], fx: ['assassin_t3_ult_effect_晨星影襲'] }] },
  archer: { atk: '疾風箭', list: [
    { name: '凜冬・冰羽狙擊', el: ['wind', 'ice'], sub: '單膝瞄準，一箭冰封', col: 0xa8dcff, t0: 0.05, peak: 0.5, ts: 0.7, prop: ['ice'], fx: ['archer_t5_effect_天璇流星神箭', 'archer_t2_ult_effect_霧嶺穿雲箭'] },
    { name: '追風・五星連珠', el: ['wind', 'wind'], sub: '五支風箭連成一條線', col: 0x7af08a, t0: 0.1, peak: 0.45, ts: 1.2, fx: ['archer_t3_effect_晨星貫穿箭', 'archer_t3_ult_effect_晨星光羽陣'] },
    { name: '燎原・赤羽火箭', el: ['wind', 'fire'], sub: '火鳥衝上天空，再俯衝下來', col: 0xff8a3a, t0: 0.45, peak: 1.05, ts: 0.9, jump: 0.8, fx: ['archer_t4_ult_effect_星冠鳳凰箭', 'berserker_t3_effect_晨星爆炎劈'] }] },
  berserker: { atk: '烈火雙斧', list: [
    { name: '極凍・冰河劈山', el: ['bolt', 'ice'], sub: '跳上天空劈下來，冰柱一路刺出去', col: 0x9ae0ff, t0: 0.55, peak: 1.6, ts: 1.1, jump: 1.8, prop: ['ice'], fx: ['berserker_t5_ult_effect_天璇滅世炎斬'] },
    { name: '狂戰・狂斧五連', el: ['bolt', 'fire'], sub: '左右左右再一起，五斧停不下來', col: 0xff5a3a, t0: 0.5, peak: 0.9, ts: 1.3, dash: 1, fx: ['berserker_t2_effect_霧嶺迴旋斧', 'berserker_t2_ult_effect_霧嶺狂風斧'] },
    { name: '火山・熔岩怒吼', el: ['earth', 'fire'], sub: '大吼一聲，地面噴出岩漿', col: 0xffa030, t0: 0.85, peak: 1.5, ts: 0.9, fx: ['berserker_t4_effect_星冠熔岩震', 'berserker_t4_ult_effect_星冠火山崩'] }] },
};
const heroOf = id => HERO_SKILL[id] || HERO_SKILL.sword;
export const skillsOf = id => heroOf(id).list.map((s, i) => ({ ...BASE[i], name: s.name, sub: s.sub }));
export const attackName = (id, formGlb) => (formGlb && /_t\d_(.+)$/.exec(formGlb)?.[1]) || heroOf(id).atk;   // 檔名 mage_t3_晨星法陣 → 晨星法陣

// 招式名稱大字：big＝必殺技（畫面中上方，斜體大字）；否則＝一般攻擊（小一點，靠勇者這一側）
export function showName(text, col = 0xffe27a, big = false, ms = big ? 1500 : 900) {
  document.querySelectorAll('.sk-name').forEach(e => e.remove());
  const d = document.createElement('div'), c = '#' + col.toString(16).padStart(6, '0'); d.className = 'sk-name'; d.textContent = text;
  d.style.cssText = `position:fixed;z-index:36;pointer-events:none;white-space:nowrap;font-family:"Microsoft JhengHei","PingFang TC",sans-serif;font-weight:900;font-style:italic;letter-spacing:3px;color:#fff;text-shadow:0 0 12px ${c},0 0 26px ${c},0 3px 5px #000;`
    + (big ? 'left:50%;top:15%;font-size:clamp(28px,5vw,58px);transform:translateX(-50%)' : 'left:7%;top:19%;font-size:clamp(18px,2.5vw,30px)');
  document.body.append(d); const x = big ? 'translateX(-50%) ' : '';
  d.animate([{ transform: x + 'translateX(-90px) scale(1.3)', opacity: 0 }, { transform: x + 'scale(1)', opacity: 1, offset: 0.14 }, { transform: x + 'translateX(8px)', opacity: 1, offset: 0.8 }, { transform: x + 'translateX(60px)', opacity: 0 }], { duration: ms, easing: 'ease-out' });
  setTimeout(() => d.remove(), ms);
}

const PROPS = {};   // 3D 道具只載一次
export const rig = (id, f = '') => id === 'sword' ? (/天璇/.test(f) ? 't5' : /星冠鎧/.test(f) ? 't4' : /騎士鎧/.test(f) ? 't3' : /皮甲/.test(f) ? 't2' : 't1') : /天璇/.test(f) ? 't5' : /進階/.test(f) ? 't3' : 't1';
// 進戰鬥時在背景載入「目前這位勇者」的 3 個動作、道具、特效圖；載完才能用，載不到就走原本的演出
export function loadSpecials(C, id, file, root, mixer, act) {
  const H = heroOf(id), k = rig(id, file); id = HERO_SKILL[id] ? id : 'sword';
  return Promise.all(H.list.map(async (S, i) => {
    try { const a = C.attachClip(await C.loadChar(`../形態技能/special_${id}_${i + 1}_${k}`), root, mixer);
      await Promise.all((S.prop || []).map(p => C.loadChar('../形態技能/prop_' + p).then(g => PROPS[p] = g.scene)));
      S.fx.forEach(n => C.fxSprite(n, 1)); C.fxSprite('transform_t3_circle_' + id, 1); if (a) act['sp' + i] = a;
    } catch (e) { console.warn('必殺動作沒載到', id, i + 1, e); }
  }));
}
// 拿一個 3D 道具：高（或最長邊）縮成 size、腳底貼地（mid＝中心對齊），自己會發一點光
export const loadProp = (C, p) => C.loadChar('../形態技能/prop_' + p).then(g => { PROPS[p] = g.scene; });   // 合體技的道具
export function prop(name, size, glow = 0.35, mid = false) {
  const g = new THREE.Group(), m = PROPS[name].clone(true); m.position.set(0, 0, 0); m.scale.setScalar(1); m.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(m), s = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3()), k = size / Math.max(s.x, s.y, s.z); m.scale.setScalar(k); m.position.set(-c.x * k, (mid ? -c.y : -b.min.y) * k, -c.z * k);
  m.traverse(o => { if (o.isMesh) { const mt = o.material; if (!mt.userData.sp) { mt.userData.sp = 1; mt.emissiveMap = mt.map; mt.emissive?.setScalar(glow); mt.metalness = Math.min(mt.metalness ?? 0, 0.2); mt.side = THREE.DoubleSide; mt.needsUpdate = true; } o.castShadow = o.receiveShadow = false; } });
  g.add(m); return g;
}

// ── 每一招的演出：C＝舞台工具、S＝招式設定、hit(big)＝扣一次血；fx 名稱照 S.fx 的順序 ──
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const out = k => 1 - (1 - k) ** 3;
export function burst(C, name, p, s0, s1, life, o = {}) {   // 特效圖在一個點炸開
  const m = C.fxSprite(name, s0, o.col); m.position.copy(p); m.material.rotation = o.rot || 0; if (o.foot) m.center.set(0.5, o.foot); C.scene.add(m);
  C.FX.push({ o: m, life, max: life, upd: k => { m.scale.setScalar(s0 + (s1 - s0) * out(k)); if (o.sx) m.scale.x *= o.sx; m.material.rotation = (o.rot || 0) + (o.spin || 0) * k; m.material.opacity = k < 0.55 ? 1 : (1 - k) / 0.45; } }); return m; }
const FLAT = new THREE.PlaneGeometry(1, 1);   // 地面特效共用一片，放再多次也不會多佔記憶體
export const flat = m => { m.geometry = FLAT; return m; };
export function floor(C, name, x, r0, r1, life, o = {}) {   // 特效圖平貼在地上
  const p = flat(C.fxPlane(name, o.col)); p.position.set(x, 0.1, 0); C.scene.add(p);
  C.FX.push({ o: p, life, max: life, upd: k => { p.scale.setScalar(r0 + (r1 - r0) * out(k)); p.rotation.z = (o.spin || 0) * k; p.material.opacity = k < 0.7 ? 1 : (1 - k) / 0.3; } }); return p; }
function rise(C, name, x, z, h, life, glow) {   // 3D 道具從地裡竄出來，最後縮回去
  const g = prop(name, h, glow); g.position.set(x, 0, z); g.rotation.y = Math.random() * 6; C.scene.add(g);
  C.FX.push({ o: g, life, max: life, upd: k => { const e = k < 0.12 ? out(k / 0.12) * 1.12 : k < 0.2 ? 1.12 - (k - 0.12) * 1.5 : k > 0.8 ? (1 - k) / 0.2 : 1; g.scale.set(Math.max(0.01, 0.6 + 0.4 * e) * Math.min(1, e * 2 + 0.01), Math.max(0.01, e), Math.max(0.01, 0.6 + 0.4 * e) * Math.min(1, e * 2 + 0.01)); } }); return g; }
const run = (C, dur, upd) => C.tween(dur, upd);
const ACT = {
  sword: [
    async (C, S, hit) => { const c = C.center(C.mon()), m = C.fxSprite(S.fx[0], 5.2, 0xffe9a0); m.material.rotation = Math.PI / 2;   // 直立的巨大劍氣，貼著地劈過去
      C.sfx('揮劍', 1, 0.7); await C.fly(m, V(C.hero().position.x + 0.6, 2.2, 0), V(c.x, 2.2, 0), 0.2); C.flash('rgba(255,236,170,.85)', 320);
      burst(C, S.fx[1], V(c.x, 0, 0), 4, 8.5, 1, { foot: 0.1 }); C.spark(c, 0xffe27a, 26, 11, 0.6); hit(true); await C.wait(420); },
    async (C, S, hit) => { const c = C.center(C.mon()), ps = [];   // 光刃從勇者背後一把一把射出去
      for (let k = 0; k < 15; k++) { const a = V(C.hero().position.x - 1.2 + Math.random() * 1.6, 2 + (k % 5) * 0.75, (Math.random() - 0.5) * 2), b = c.clone().add(V(0, (Math.random() - 0.5) * 1.3, 0)), m = C.fxSprite(S.fx[0], 2.6);
        m.material.rotation = Math.atan2(b.y - a.y, b.x - a.x); ps.push(C.fly(m, a, b, 0.24, () => { C.spark(b, S.col, 4, 7, 0.4); if (k % 3 === 2) { C.sfx('揮劍', 0.9, 0.9 + k * 0.03); hit(k === 14); } })); await C.wait(75); }
      await Promise.all(ps); },
    async (C, S, hit) => { const h = C.hero(), c = C.center(C.mon()), d = prop('dragon', 5, 0.75, true), x0 = h.position.x + 0.4; d.rotation.order = 'YXZ'; C.scene.add(d); let n = 0;   // 蒼焰龍：從手中衝出去、繞著魔物盤一圈再衝天
      await run(C, 0.42, k => { d.scale.setScalar(0.25 + 0.75 * k); d.position.set(x0 + (c.x - 1 - x0) * k, 1.6 + Math.sin(k * 5) * 0.4, 0.4); d.rotation.set(Math.sin(k * 9) * 0.2, -Math.PI / 2, 0); if (++n % 3 === 0) C.spark(d.position, S.col, 3, 3, 0.7, 0.4); });
      C.flash('rgba(120,190,255,.8)', 320); hit(true); C.burn(); burst(C, S.fx[0], V(c.x, 0, 0), 3, 7.5, 1.1, { foot: 0.12 });
      await run(C, 0.75, k => { const a = -Math.PI / 2 + k * Math.PI * 2; d.position.set(c.x + Math.cos(a) * 1.7, 1.2 + k * 4.5, Math.sin(a) * 1.7 + 0.4); d.rotation.set(0.35, -Math.PI / 2 - k * Math.PI * 2, 0); d.scale.setScalar(k > 0.8 ? (1 - k) * 5 + 0.01 : 1); if (++n % 4 === 0) C.spark(d.position, S.col, 3, 3, 0.7, 0.4); }); d.removeFromParent(); }],
  mage: [
    async (C, S, hit) => { const c = C.center(C.mon()), g = prop('ice', 3.4, 0.55, true); g.rotation.z = Math.PI; C.scene.add(g); floor(C, S.fx[0], c.x, 1, 6, 1.6, { spin: 3, col: 0x9adfff }); let n = 0;   // 倒著的冰晶從天上砸下來
      await run(C, 0.45, k => { g.position.set(c.x - 3 * (1 - k), 11 - 9.4 * k * k, 0); g.rotation.y = k * 5; if (++n % 3 === 0) C.spark(g.position, 0xd8f6ff, 3, 2, 0.6, 0.5); }); g.removeFromParent();
      C.flash('rgba(205,242,255,.9)', 360); C.spark(c, 0xbff0ff, 28, 11, 0.6); C.ring(V(c.x, 0.1, 0), 0x9ae8ff, 4); rise(C, 'ice', c.x + 0.3, -0.9, 4, 1.5, 0.55); rise(C, 'ice', c.x - 1.3, 0.7, 1.7, 1.4, 0.55); hit(true); await C.wait(700); },
    async (C, S, hit) => { const h = C.hero(), c = C.center(C.mon()), ps = [], mc = C.fxSprite(S.fx[1], 0.1, 0xc8a8ff); mc.position.set(h.position.x - 0.5, 2.1, -0.8); C.scene.add(mc);   // 身後立起一面大法陣，星星從圈上射出去
      C.FX.push({ o: mc, life: 1.7, max: 1.7, upd: k => { mc.scale.setScalar(4.6 * Math.min(1, k * 5) * (k > 0.85 ? (1 - k) / 0.15 : 1) + 0.01); mc.material.rotation = k * 4; } }); await C.wait(180);
      for (let k = 0; k < 15; k++) { const a = k * 2.4, p = mc.position.clone().add(V(Math.cos(a) * 1.7, Math.sin(a) * 1.7, 0.6)), b = c.clone().add(V(0, (Math.random() - 0.5) * 1.2, 0)); if (k % 3 === 0) C.sfx('魔法', 0.6, 1.2 + k * 0.04);
        ps.push(C.fly(C.fxSprite(S.fx[0], 2.2), p, b, 0.34, () => { C.spark(b, S.col, 4, 7, 0.4); if (k % 3 === 2) { C.ring(b, S.col, 2); hit(k === 14); } }, 1.2 * Math.sin(a), 6)); await C.wait(80); }
      await Promise.all(ps); },
    async (C, S, hit) => { const x = C.mon().position.x, c = C.center(C.mon());   // 三道火環一道比一道小，最後引爆
      for (let k = 0; k < 3; k++) { const m = C.fxSprite(S.fx[0], 1, 0xffb070); m.position.set(x, 0.5 + k * 0.9, 0.3); C.scene.add(m); C.sfx('魔法', 0.7, 0.8 + k * 0.2); C.FX.push({ o: m, life: 0.95 - k * 0.2, max: 0.95 - k * 0.2, upd: q => { m.scale.set(8 - 5.6 * q, (8 - 5.6 * q) * 0.8, 1); m.material.rotation = (k % 2 ? 1 : -1) * q * 0.6; m.material.opacity = Math.min(1, q * 5); } }); await C.wait(170); }
      await C.wait(420); C.flash('rgba(255,170,90,.85)', 360); burst(C, S.fx[1], V(x, 0, 0), 4, 8.5, 1.1, { foot: 0.08 }); C.spark(c, 0xff9a4a, 26, 10, 0.6); C.ring(V(x, 0.1, 0), 0xff8a3a, 4.5); hit(true); C.burn(); await C.wait(420); }],
  knight: [
    async (C, S, hit) => { const h = C.hero(), x1 = C.monFront() - 1.9, x0 = h.position.x, g = prop('ice', 3.3, 0.5); C.scene.add(g); const sh = C.fxSprite(S.fx[0], 2.4); C.scene.add(sh); let n = 0; C.sfx('拔劍');   // 冰山擋在盾牌前面，一路推過去
      await run(C, 0.2, k => { g.position.set(x0 + 1.7, 0, 0); g.scale.setScalar(out(k) + 0.01); sh.position.set(x0 + 0.8, 1.4, 0.6); });
      await run(C, 0.4, k => { const e = k * k; h.position.x = x0 + (x1 - x0) * e; g.position.x = h.position.x + 1.7; sh.position.x = h.position.x + 0.8; if (++n % 2 === 0) { C.dash(1); C.spark(V(g.position.x, 0.2, 0.5), 0xd8f4ff, 2, 3, 0.5, 0.4); } });
      const c = C.center(C.mon()); g.removeFromParent(); sh.removeFromParent(); C.flash('rgba(205,238,255,.85)', 320); C.spark(c, 0xc8f0ff, 30, 11, 0.7); C.ring(c, 0xffffff, 4); burst(C, S.fx[0], c, 2, 6, 0.7); rise(C, 'ice', c.x + 0.5, -0.9, 3.4, 1.2, 0.5); hit(true); await C.wait(480); },
    async (C, S, hit) => { const c = C.center(C.mon()), g = prop('hammer', 3.4, 0.4), pv = new THREE.Group(); g.rotation.y = Math.PI / 2; pv.add(g); C.scene.add(pv);   // 巨錘左右輪流砸，最後一下放大、從左邊重重砸下
      for (let k = 0; k < 5; k++) { const last = k === 4, left = k % 2 === 0, d = left ? -1 : 1; pv.scale.setScalar(last ? 1.5 : 1.05); pv.position.set(c.x + d * (last ? 3.7 : 2.6), 0.4, 0.5);
        await run(C, last ? 0.24 : 0.15, q => { pv.rotation.z = -d * 0.7 + d * 2 * q * q; }); C.sfx('命中', 1, 0.7); floor(C, S.fx[0], c.x, 1, last ? 6.5 : 3.6, 0.6); C.spark(V(c.x, 0.4, 0.4), S.col, last ? 22 : 8, last ? 10 : 6, 0.5); if (last) C.flash('rgba(255,236,190,.75)', 280); hit(last); await C.wait(last ? 260 : 60); }
      pv.removeFromParent(); },
    async (C, S, hit) => { const h = C.hero(), c = C.center(C.mon()), g = prop('sunshield', 2.6, 0.7, true); g.children[0].rotation.y = -Math.PI / 2 + 0.25; g.position.set(h.position.x + 0.2, 3.6, 0.2); C.scene.add(g); C.sfx('魔法', 1, 0.7); let n = 0;   // 太陽盾升到頭頂轉動發光，射出一道道金光
      await run(C, 0.6, k => { g.scale.setScalar(0.1 + 0.9 * out(k)); g.rotation.z = k * 2; if (++n % 5 === 0) C.ring(g.position, 0xffc050, 1.3); });
      const ps = []; for (let k = 0; k < 3; k++) { const m = C.fxSprite(S.fx[0], 3.2); m.material.rotation = Math.atan2(c.y - 3.6, c.x - g.position.x); ps.push(C.fly(m, g.position.clone(), c, 0.24, () => { C.spark(c, 0xffc050, 8, 8, 0.5); C.ring(c, 0xffc050, 2.4); })); await C.wait(110); }
      await Promise.all(ps); C.flash('rgba(255,214,120,.9)', 380); burst(C, S.fx[1], V(c.x, 0, 0), 4, 8, 1, { foot: 0.08, col: 0xffe0a0 }); hit(true); C.burn();
      await run(C, 0.4, k => { g.rotation.z = 2 + k * 3; g.scale.setScalar(1 - 0.99 * k); }); g.removeFromParent(); }],
  assassin: [
    async (C, S, hit) => { const h = C.hero(), c = C.center(C.mon()), x0 = h.position.x, x1 = c.x + 2.3, mo = C.fxSprite(S.fx[0], 0.1); mo.position.set(0, 3.4, -2.5); C.scene.add(mo);   // 滿月升起 → 一瞬間穿到魔物背後 → 停一下 → 刀光才裂開
      C.FX.push({ o: mo, life: 1.5, max: 1.5, upd: k => { mo.scale.setScalar(7 * out(Math.min(1, k * 4)) + 0.01); mo.material.opacity = k < 0.7 ? 0.95 : (1 - k) / 0.3; } }); await C.wait(160);
      C.sfx('拔劍', 1, 1.3); let n = 0; await run(C, 0.13, k => { h.position.x = x0 + (x1 - x0) * k; if (++n % 2 === 0) C.dash(1); }); h.position.x = x1; await C.wait(260);
      const m = C.fxSprite(S.fx[1], 1, 0xffffff); m.position.set(c.x, c.y, 0.8); m.material.rotation = 0.22; C.scene.add(m); C.FX.push({ o: m, life: 0.6, max: 0.6, upd: k => { m.scale.set(11 * Math.min(1, k * 8), 7 * (1 - k * 0.7), 1); m.material.opacity = 1 - k; } });
      C.flash('rgba(214,226,255,.9)', 300); C.spark(c, 0xd8e4ff, 26, 11, 0.5); C.ring(c, 0xffffff, 4); hit(true); await C.wait(420); },
    async (C, S, hit) => { const h = C.hero(), c = C.center(C.mon()), xs = [c.x - 1.7, c.x + 1.8, c.x - 1.4, c.x + 1.5, c.x - 1.6];   // 一下在左、一下在右，留下一整圈影子刀光
      for (let k = 0; k < 5; k++) { C.spark(C.center(h, 1.2), S.col, 5, 4, 0.5, 0.35); h.position.x = xs[k]; h.rotation.y = xs[k] > c.x ? Math.PI : 0; C.sfx('揮劍', 1, 1.1 + k * 0.08);
        burst(C, S.fx[0], c.clone().add(V(0, (k % 3 - 1) * 0.35, 0.6)), 2.2, 4.4, 0.42, { col: 0xd8b0ff, rot: k * 0.7 }); C.spark(c, S.col, 6, 8, 0.45); hit(false, k === 4); await C.wait(165); }
      h.rotation.y = 0; C.flash('rgba(200,160,255,.75)', 280); burst(C, S.fx[1], c, 2, 7, 0.8, { col: 0xd8a8ff, spin: 1 }); await C.wait(260); },
    async (C, S, hit) => { const h = C.hero(), c = C.center(C.mon()), g = prop('moonblade', 1.9, 0.8, true); g.children[0].rotation.y = -Math.PI / 2; const a = C.center(h, 1.5), pt = V(0, 0, 0); C.scene.add(g); let n = 0; C.sfx('揮劍', 1, 0.8);   // 彎月飛刃轉著飛出去，在魔物身上轉三圈燒起紫焰，再飛回手上
      const go = (p, q, up) => k => { g.position.lerpVectors(p, q, k); g.position.y += Math.sin(k * Math.PI) * up; g.position.z = Math.sin(k * Math.PI) * 0.9; g.rotation.z -= 0.75; if (++n % 3 === 0) C.spark(g.position, S.col, 2, 2, 0.6, 0.4); };
      await run(C, 0.3, go(a, c, 0.5)); hit(true); C.burn(); C.flash('rgba(180,110,255,.7)', 260); burst(C, S.fx[0], c, 2, 6, 1, { spin: -9 });
      await run(C, 0.5, k => { pt.set(c.x + Math.cos(k * 19) * 0.7, c.y + Math.sin(k * 19) * 0.5, 0.7); g.position.copy(pt); g.rotation.z -= 0.9; if (++n % 4 === 0) C.spark(c, S.col, 4, 7, 0.5); });
      await run(C, 0.32, go(c, a, 1.6)); g.removeFromParent(); C.ring(a, S.col, 1.2); }],
  archer: [
    async (C, S, hit) => { const h = C.hero(), a = C.center(h, 1.15).add(V(0.5, 0, 0)), c = C.center(C.mon());   // 瞄準鏡鎖定 → 冰箭一直線
      burst(C, S.fx[1], a.clone().add(V(0.4, 0, 0)), 3, 0.6, 0.4, { spin: 4 }); C.ring(c, 0xa8dcff, 1.6); C.sfx('魔法', 0.7, 1.6); await C.wait(380);
      C.sfx('放箭', 1.2, 0.8); const m = C.fxSprite(S.fx[0], 5); m.material.rotation = -Math.PI / 4; await C.fly(m, a, c, 0.13); C.flash('rgba(200,236,255,.85)', 300);
      C.spark(c, 0xc8ecff, 26, 11, 0.6); C.ring(c, 0xffffff, 4); rise(C, 'ice', c.x + 0.6, -0.8, 3, 1.3, 0.55); hit(true); await C.wait(520); },
    async (C, S, hit) => { const h = C.hero(), c = C.center(C.mon()), ps = [], wh = C.fxSprite(S.fx[1], 0.1); wh.position.set(h.position.x + 1.1, 1.6, 0); C.scene.add(wh);   // 風輪在弓前面轉，五支箭穿過去
      C.FX.push({ o: wh, life: 1.5, max: 1.5, upd: k => { const s = 2.6 * Math.min(1, k * 6) * (k > 0.85 ? (1 - k) / 0.15 : 1) + 0.01; wh.scale.set(s * 0.45, s, 1); wh.material.rotation = 0; } });
      for (let k = 0; k < 5; k++) { const b = c.clone().add(V(0, 0.8 - k * 0.4, 0)); C.sfx('放箭', 1, 0.95 + k * 0.08); ps.push(C.fly(C.fxSprite(S.fx[0], 3.2), V(h.position.x + 0.8, 1.6, 0.3), b, 0.22, () => { C.spark(b, S.col, 8, 8, 0.45); C.ring(b, S.col, 2.2); hit(k === 4); })); await C.wait(210); }
      await Promise.all(ps); burst(C, S.fx[1], c, 1.5, 5.5, 0.7, { spin: 3 }); await C.wait(200); },
    async (C, S, hit) => { const h = C.hero(), a = C.center(h, 2.2), c = C.center(C.mon()), t = V(0.2, 6.2, 0), m = C.fxSprite(S.fx[0], 3); C.sfx('放箭', 1.1, 0.7);   // 火鳥先衝上天，再俯衝
      m.material.rotation = Math.atan2(t.y - a.y, t.x - a.x); await C.fly(m, a, t, 0.32); const f = C.fxSprite(S.fx[0], 5.4); f.material.rotation = Math.atan2(c.y - t.y, c.x - t.x); C.sfx('必殺', 0.8, 1.1); await C.fly(f, t, c, 0.26);
      C.flash('rgba(255,176,90,.85)', 340); burst(C, S.fx[1], V(c.x, 0, 0), 4, 8, 1.1, { foot: 0.08 }); C.spark(c, 0xffa04a, 26, 10, 0.6); C.ring(V(c.x, 0.1, 0), 0xff8a3a, 4); hit(true); C.burn(); await C.wait(480); }],
  berserker: [
    async (C, S, hit) => { const h = C.hero(), x0 = h.position.x, c = C.center(C.mon());   // 落地一劈，冰柱一根比一根高，一路刺到魔物腳下
      C.shake(0.6); C.sfx('命中', 1, 0.6); C.spark(V(x0 + 1, 0.2, 0), 0xc8f0ff, 12, 6, 0.6);
      for (let k = 0; k < 4; k++) { rise(C, 'ice', x0 + 1.3 + (c.x - 0.6 - x0 - 1.3) * k / 3, (k % 2 ? 0.35 : -0.35), 1.2 + k * 0.75, 1.5 - k * 0.1, 0.5); C.sfx('命中', 0.7, 0.8 + k * 0.1); C.shake(0.4); await C.wait(95); }
      C.flash('rgba(190,232,255,.85)', 320); burst(C, S.fx[0], V(c.x, 0, 0), 4, 8, 1, { foot: 0.1 }); C.spark(c, 0xc8f0ff, 24, 11, 0.6); hit(true); await C.wait(560); },
    async (C, S, hit) => { const c = C.center(C.mon()), rots = [0.7, -0.7, 0.35, -0.35, 1.57];   // 五道火紅斧痕，最後捲起火旋風
      for (let k = 0; k < 5; k++) { C.sfx('揮劍', 1, 0.75 + k * 0.05); burst(C, S.fx[0], c.clone().add(V(0, 0, 0.6)), 2.4, k === 4 ? 6.4 : 4.6, 0.4, { rot: rots[k], col: 0xffc0a0 }); C.spark(c, S.col, 7, 9, 0.5); hit(false, k === 4); await C.wait(k === 1 ? 260 : 190); }
      C.flash('rgba(255,140,90,.7)', 280); burst(C, S.fx[1], V(c.x, 0, 0), 3, 7, 0.9, { foot: 0.06, col: 0xffb090 }); await C.wait(300); },
    async (C, S, hit) => { const h = C.hero(), x0 = h.position.x, c = C.center(C.mon()); C.sfx('受擊', 1.2, 0.5);   // 怒吼聲波 → 岩漿一路噴過去 → 火山爆發
      for (let k = 0; k < 3; k++) { C.ring(C.center(h, 1.9), 0xffb060, 2.2 + k); C.shake(0.5); await C.wait(110); }
      for (let k = 0; k < 3; k++) { burst(C, S.fx[0], V(x0 + 1.8 + (c.x - x0 - 2.6) * k / 2, 0, 0.2), 1.6, 3.6 + k * 0.6, 0.7, { foot: 0.12 }); C.sfx('命中', 0.8, 0.6 + k * 0.08); C.shake(0.5); await C.wait(130); }
      C.flash('rgba(255,190,90,.9)', 380); burst(C, S.fx[1], V(c.x, 0, 0), 4, 9, 1.1, { foot: 0.08 }); C.spark(c, 0xffb040, 26, 11, 0.6); C.ring(V(c.x, 0.1, 0), 0xff9a30, 4.5); hit(true); C.burn(); await C.wait(460); }],
};

// 腳貼地：動作是別的身高做的，套上去會浮空或陷進地板；演出時每格量腳的高度，把身體補回地面（跳躍高度另外加在 position.y）
export function footLock(C, h = C.hero()) {
  const body = h.children[0], y0 = body.position.y, bs = [], v = new THREE.Vector3(); h.traverse(o => { if (o.isBone) bs.push(o); });
  const f = bs.filter(b => /foot|toe|ankle|calf|leg|knee/i.test(b.name)), use = f.length > 1 ? f : bs;
  const low = () => { h.updateMatrixWorld(true); let m = 1e9; for (const b of use) m = Math.min(m, v.setFromMatrixPosition(b.matrixWorld).y); return m - h.position.y; }, rest = low(); let on = true;
  C.FX.push({ o: null, life: 12, max: 12, upd: () => { if (on) body.position.y += Math.max(-2, Math.min(2, rest - low())); } });
  return () => { on = false; body.position.y = y0; }; }
// 放第 i 招：回傳 true＝演完（血一定扣滿 hits 次）；動作還沒載好 → false，走原本的演出
export async function playSpecial(C, id, i, onHit, hits = 1, form = null) {
  id = HERO_SKILL[id] ? id : 'sword'; const S = HERO_SKILL[id].list[i], key = 'sp' + i, h = C.hero(), A = C.anim(); if (!h || !C.mon() || !A?.act[key]) return false;
  let done = 0; const hit = (big, heavy = big) => { if (done >= hits) return; done++; C.hurt(big ? 1.6 : 1); onHit?.(done - 1); C.shake(heavy ? 1 : 0.55); C.stop(heavy ? 150 : 70); if (heavy) C.knock(1.4);
    if (C.fx && C.mon()) { const c = C.center(C.mon()), end = done >= hits, o = { el: S.el[0], el2: S.el[1] }; C.fx.wave(c, S.col, end ? 4.6 : 2, o); if (end) { C.fx.wave(V(c.x, 0.1, 0), S.col, 5, o); C.fx.residue(c, S.el[1], S.col, 4, 2); C.cam(1.1, 2.6); } } };   // v329：最後一擊＝空中＋地面全尺寸衝擊波、地面裂紋、屬性殘留，鏡頭一推
  const HOME = C.HX, ry = h.rotation.y; h.userData.busy = true; let dim; const unlock = footLock(C);
  try {
    // ① 聚氣：擺好起手姿勢定格、腳下勇者自己的魔法陣、招式名稱大字、鏡頭特寫
    showName(S.name, S.col, true); dim = C.dim(); C.sfx('魔法', 0.9, 0.55); C.playForm(key, S); A.act[key].timeScale = 0;
    const mc = C.fxPlane('transform_t3_circle_' + id), y0 = C.center(h, 1.4); mc.position.set(h.position.x, 0.1, 0); C.scene.add(mc); let n = 0;
    C.fx?.gather(y0, S.col, 0.6, { el: S.el[0], el2: S.el[1], size: 1.5 }); C.fx?.aura(h, S.col, 1.7, { el: S.el[0], el2: S.el[1], size: 1.2 });
    await C.tween(0.6, k => { C.cam(-1.3, 2.3 * Math.min(1, k * 3)); mc.scale.setScalar(0.2 + 4.2 * out(k)); mc.rotation.z = k * 2.4;
      if (++n % 4 === 0 && k < 0.85) { const a = Math.random() * 6.28, r = 2 + Math.random(); C.fly(C.glow(S.col, 0.35 + Math.random() * 0.3), y0.clone().add(V(Math.cos(a) * r, (Math.random() - 0.3) * 2, Math.sin(a) * r)), y0, 0.28); } });
    // ② 出手：動作播到出招瞬間；近戰的趁這段時間衝過去
    A.act[key].timeScale = S.ts; const lead = (S.peak - S.t0) / S.ts; C.FX.push({ o: mc, life: lead + 0.5, max: lead + 0.5, upd: k => { mc.rotation.z = 2.4 + k * 2; mc.material.opacity = 1 - k; } });
    if (S.dash) { const x0 = h.position.x, x1 = C.monFront() - 1.6, d = Math.min(0.32, lead); await C.wait((lead - d) * 1000); C.sfx('拔劍'); let m = 0; C.cam(0.6, 1.8);
      await C.tween(d, k => { h.position.x = x0 + (x1 - x0) * out(k); h.position.y = Math.sin(k * Math.PI) * 0.7; if (++m % 2 === 0) C.dash(1); }); h.position.y = 0; }
    else if (S.jump) { await C.tween(lead, k => { h.position.y = Math.sin(Math.PI * k) * S.jump; }); h.position.y = 0; C.spark(V(h.position.x, 0.15, 0), 0xd9c9a0, 10, 4, 0.5, 0.4); }
    else await C.wait(Math.max(0, lead * 1000 - 60));
    dim.close(); dim = null; C.cam(1.1, 1.5); C.ult();
    await ACT[id][i](C, S, hit);
    while (done < hits) hit(done === hits - 1);   // 保險
    // ③ 形態加成：第 2～5 階最後再炸出這個形態自己的必殺特效（只有畫面，傷害不變）
    if (form?.fx && C.mon()) { const c = C.center(C.mon()); showName('形態加成・' + form.name, S.col, true, 1000); burst(C, form.fx, c, 1.5, 6.5, 0.85, { spin: 0.4 }); C.ring(c, 0xffffff, 3); C.shake(0.6); await C.wait(420); }
  } catch (e) { console.error('必殺演出', e); while (done < hits) hit(done === hits - 1); }
  dim?.close(); await C.wait(260); C.play('idle', 0.2); C.cam(0, null);
  if (Math.abs(h.position.x - HOME) > 0.05) { const bx = h.position.x; h.rotation.y = ry; await C.tween(0.36, k => { h.position.x = bx + (HOME - bx) * (1 - (1 - k) ** 2); h.position.y = Math.sin(k * Math.PI) * 1.1; h.rotation.z = Math.sin(k * Math.PI) * 0.25; }); }
  unlock(); h.position.set(HOME, 0, 0); h.rotation.set(0, ry, 0); h.userData.busy = false; return true;
}
