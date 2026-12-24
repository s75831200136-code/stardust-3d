// ════════ 3D 戰鬥舞台：側面鏡頭、3D 勇者衝刺揮劍、技能真的飛過去打中魔物 ════════
// 魔物目前用舊版待機動畫圖（立體看板），星焰獅王用 3D 模型；之後有 Tripo 魔物模型就換掉
import * as THREE from 'three';
import { applyLook } from '../資料/形態換色.js';
import { loadSpecials, playSpecial, attackName } from '../資料/勇者必殺.js';
import { formTier } from '../資料/勇者能力.js';   // 目前穿第幾階形態（形態專屬招式用）   // 其他勇者第 2、4 階換色外觀（2026-12-23）
import { GLTFLoader } from '../模型/three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../模型/three/examples/jsm/libs/meshopt_decoder.module.js';

const FL = -Math.PI / 2 + 0.45, FR = Math.PI / 2 + 0.45, TX = -Math.PI + 0.45;   // 原圖頭朝左＝FL、朝右＝FR（轉成面向勇者、略朝鏡頭）
const MON = {   // h＝高度、col＝招式顏色、melee＝近身撲擊（否則放飛彈）、fly＝離地高度、glb＝3D 模型
  草露史萊姆: { h: 1.9, col: 0x2ee6a8, melee: true, glb: '../怪物3D/草露史萊姆', rot: FL },
  裂影狼: { h: 2.3, col: 0xb07cff, melee: true, glb: '../怪物3D/裂影狼_動作', rot: FL },
  岩甲龜: { h: 1.9, col: 0xffb45a, melee: true, glb: '../怪物3D/岩甲龜_動作', rot: FL },
  疾風翼獸: { h: 2.4, col: 0x7ce8ff, fly: 1.0, glb: '../怪物3D/疾風翼獸', rot: FR },
  裂晶算獸: { h: 2.3, col: 0xc08cff, glb: '../怪物3D/裂晶算獸_動作', rot: FL },
  墨焰詩魄: { h: 2.4, col: 0xff7a3a, fly: 0.6, glb: '../怪物3D/墨焰詩魄', rot: FL },
  幻音翼龍: { h: 2.6, col: 0xff8ad8, fly: 1.1, glb: '../怪物3D/幻音翼龍', rot: -Math.PI + 0.45, cutX: 0.29 },   // cutX：原圖音波圈被做成實心圓盤（模型 +X 側的薄板），載入時把那些三角形刪掉
  星焰獅王: { h: 3.0, col: 0xffa030, melee: true, glb: '星焰獅王_動作', rot: -Math.PI / 2 },
  // 2026-12-23 晨星草原自己的魔物（rot 依 Tripo 模型實測）
  星粉蛾: { h: 2.0, col: 0xffd0f0, fly: 0.8, glb: '../怪物3D/星粉蛾', rot: FR },
  麥田影貓: { h: 1.9, col: 0xe8b040, melee: true, glb: '../怪物3D/麥田影貓_動作', rot: FR },
  湖光泡泡魚: { h: 2.0, col: 0x8af0ff, fly: 0.7, glb: '../怪物3D/湖光泡泡魚', rot: FR },
  符紋石偶: { h: 2.6, col: 0x5affd8, melee: true, glb: '../怪物3D/符紋石偶_動作', rot: FL },
  風鈴雀: { h: 2.1, col: 0x9ad8ff, fly: 1.0, glb: '../怪物3D/風鈴雀', rot: FL },
  古樹守衛: { h: 3.8, col: 0x8aff6a, melee: true, glb: '../怪物3D/古樹守衛_動作', rot: FL },   // 晨星草原首領（2026-12-23）
  // 2026-12-24 風鳴山谷的魔物（Kling 原圖都是頭朝左 → FL）
  風鈴蛾: { h: 2.1, col: 0xbfe8ff, fly: 0.8, glb: '../怪物3D/風鈴蛾', rot: FL },
  峭壁山羊: { h: 2.4, col: 0xe8d8b0, melee: true, glb: '../怪物3D/峭壁山羊_動作', rot: FL },
  旋風蝠: { h: 2.1, col: 0x8ad0ff, fly: 1.1, glb: '../怪物3D/旋風蝠', rot: FL },
  嵐石獸: { h: 2.9, col: 0x7ab8ff, melee: true, glb: '../怪物3D/嵐石獸', rot: FL },
  石斑山貓: { h: 2.2, col: 0xe8b070, melee: true, glb: '../怪物3D/石斑山貓_動作', rot: FR },   // v308
  風車猴: { h: 2.3, col: 0x7cc8ff, melee: true, glb: '../怪物3D/風車猴_動作', rot: -Math.PI + 0.45 },
  風箏魟: { h: 2.2, col: 0x5ae0c8, fly: 1.1, glb: '../怪物3D/風箏魟', rot: -Math.PI + 0.45 },
  嵐雲麒麟: { h: 3.1, col: 0xa8f0e0, melee: true, glb: '../怪物3D/嵐雲麒麟_動作', rot: FR },
  // v317 星砂海岸（Kling 原圖 → Tripo 3D；正面朝 +X；泡泡海馬正面朝 +Z；沒有手腳的用靜態版＋程式動畫）
  寄居星蟹: { h: 2.0, col: 0xffb060, melee: true, glb: '../怪物3D/寄居星蟹', rot: TX },
  泡泡海馬: { h: 2.5, col: 0x7ce8e0, fly: 0.7, glb: '../怪物3D/泡泡海馬', rot: FL },
  椰殼猴: { h: 2.5, col: 0xd89a50, glb: '../怪物3D/椰殼猴_動作', rot: TX },
  鼓氣河豚: { h: 2.2, col: 0xffe27a, melee: true, fly: 0.4, glb: '../怪物3D/鼓氣河豚', rot: TX },
  旋星海星: { h: 2.4, col: 0xff7a6a, glb: '../怪物3D/旋星海星_動作', rot: TX },
  企鵝船長: { h: 2.7, col: 0x7cc8ff, melee: true, glb: '../怪物3D/企鵝船長_動作', rot: TX },
  章魚墨客: { h: 2.7, col: 0xb08aff, glb: '../怪物3D/章魚墨客', rot: TX },
  珍珠蝦騎士: { h: 2.9, col: 0xffe8f4, melee: true, glb: '../怪物3D/珍珠蝦騎士_動作', rot: TX },
  星潮鯨皇: { h: 4.0, col: 0x7ce8ff, fly: 0.9, glb: '../怪物3D/星潮鯨皇', rot: TX }   // 首領
};
const ATK_STYLE = { 寄居星蟹: 'claw', 泡泡海馬: 'lob', 椰殼猴: 'lob', 鼓氣河豚: 'bounce', 旋星海星: 'gust', 企鵝船長: 'claw', 章魚墨客: 'sonic', 珍珠蝦騎士: 'quake', 草露史萊姆: 'bounce', 裂影狼: 'claw', 岩甲龜: 'quake', 疾風翼獸: 'gust', 裂晶算獸: 'shard', 墨焰詩魄: 'lob', 幻音翼龍: 'sonic', 星粉蛾: 'gust', 麥田影貓: 'claw', 湖光泡泡魚: 'lob', 符紋石偶: 'quake', 風鈴雀: 'sonic', 風鈴蛾: 'sonic', 峭壁山羊: 'claw', 旋風蝠: 'gust', 嵐石獸: 'quake', 石斑山貓: 'claw', 風車猴: 'gust', 風箏魟: 'gust', 嵐雲麒麟: 'quake' };   // 各魔物招式
const HX = -3.1, MX = 3.1;

// ════════ 形態專屬招式（2026-12-23 yi 問卷：每個形態用自己的普攻、必殺技和特效）════════
// 素材在 模型/形態技能/（模型房間交件，紀錄見 形態系統企劃案.md 第十節）：動作檔只有骨架＋一個動作；特效圖黑底，用加法混合
// t0＝從動作第幾秒開始播、peak＝出招瞬間（交件紀錄的「最激烈」）、ts＝播放速度；kind＝打法
// 傷害規則不變（問卷：只換外觀）：普攻連擊 tier 下就扣 tier 次血、必殺技 hits 下就扣 hits 次
const FORM_SKILL = {
  mage: {
    2: { skill: { glb: 'mage_t2_霧星三連彈', fx: 'mage_t2_effect_霧星彈', t0: 0.9, peak: 1.4, ts: 1.2, kind: 'bolt3' },
         ult: { glb: 'mage_t2_ult_霧嶺星霧陣', fx: 'mage_t2_ult_effect_霧嶺星霧陣', t0: 0.9, peak: 1.7, ts: 1.1, kind: 'mist', name: '迷霧結界' } },
    3: { skill: { glb: 'mage_t3_晨星法陣', fx: 'mage_t3_effect_晨星法陣', t0: 0, peak: 0.2, ts: 1.0, kind: 'circle' },
         ult: { glb: 'mage_t3_ult_晨星審判光', fx: 'mage_t3_ult_effect_晨星審判光', t0: 0.5, peak: 1.7, ts: 1.1, kind: 'beam', name: '聖光審判' } },
    4: { skill: { glb: 'mage_t4_星冠流星雨', fx: 'mage_t4_effect_金色流星', t0: 1.5, peak: 2.7, ts: 1.4, kind: 'meteor' },
         ult: { glb: 'mage_t4_ult_星冠隕星墜', fx: 'mage_t4_ult_effect_星冠隕星墜', t0: 0.3, peak: 0.8, ts: 0.9, kind: 'bigmeteor', name: '隕石墜落' } },
    5: { skill: { glb: 'mage_t5_天璇星辰彈', fx: 'mage_t5_effect_天璇星辰彈', t0: 0.5, peak: 1.0, ts: 1.0, kind: 'star' },
         ult: { glb: 'mage_t5_ult_天璇星河爆', fx: 'mage_t5_ult_effect_星河爆', t0: 0.4, peak: 2.8, ts: 1.6, kind: 'galaxy', name: '銀河爆裂' } },
  },
  // 鋼盾騎士／月影刺客／疾風弓手／狂焰鬥士（2026-12-23 模型房間交件 32 招）
  knight: {
    2: { skill: { glb: 'knight_t2_霧嶺震地錘', fx: 'knight_t2_effect_霧嶺震地錘', t0: 0.1, hits: [0.4], rots: [1.4], ts: 1.1, kind: 'slash', col: 0xbcd6f0, ground: true },
         ult: { glb: 'knight_t2_ult_霧嶺鐵壁衝', fx: 'knight_t2_ult_effect_霧嶺鐵壁衝', name: '重裝衝撞', t0: 0.1, peak: 0.5, ts: 0.8, kind: 'impact', dash: true, col: 0xbcd6f0 } },
    3: { skill: { glb: 'knight_t3_晨星盾擊', fx: 'knight_t3_effect_晨星盾擊', t0: 0.4, hits: [0.9], rots: [0], ts: 1.2, kind: 'slash', col: 0xbcd6f0 },
         ult: { glb: 'knight_t3_ult_晨星聖錘裁', fx: 'knight_t3_ult_effect_晨星聖錘裁', name: '聖錘天降', t0: 0.1, peak: 0.5, ts: 0.8, kind: 'impact', dash: true, col: 0xbcd6f0 } },
    4: { skill: { glb: 'knight_t4_星冠聖盾衝鋒', fx: 'knight_t4_effect_星冠聖盾衝鋒', t0: 0.3, hits: [0.9, 1.3], rots: [0, -0.4], ts: 1.25, kind: 'slash', col: 0xffd040 },
         ult: { glb: 'knight_t4_ult_星冠雷霆錘', fx: 'knight_t4_ult_effect_星冠雷霆錘', name: '雷神之錘', t0: 1, peak: 1.9, ts: 1.2, kind: 'impact', dash: true, col: 0xffd040, spin: true } },
    5: { skill: { glb: 'knight_t5_天璇神盾裁決', fx: 'knight_t5_effect_天璇神盾裁決', t0: 0.3, hits: [0.7, 1.1], rots: [0, 1.4], ts: 1.15, kind: 'slash', col: 0xbcd6f0 },
         ult: { glb: 'knight_t5_ult_天璇天罰聖錘', fx: 'knight_t5_ult_effect_天璇天罰聖錘', name: '天罰聖光', t0: 0.2, peak: 0.8, ts: 0.75, kind: 'heaven', sq: true } },
  },
  assassin: {
    2: { skill: { glb: 'assassin_t2_霧影連斬', fx: 'assassin_t2_effect_霧影連斬', t0: 0.5, hits: [0.8, 1, 1.2, 1.4], rots: [0.7, -0.7, 0.5, -0.5], ts: 1.3, kind: 'slash', col: 0xc08aff },
         ult: { glb: 'assassin_t2_ult_霧隱迴刃', fx: 'assassin_t2_ult_effect_霧隱迴刃', name: '迴旋暗刃', t0: 0.2, peak: 0.8, ts: 0.9, kind: 'spin', dash: true } },
    3: { skill: { glb: 'assassin_t3_晨星瞬步刺', fx: 'assassin_t3_effect_晨星瞬步刺', t0: 0, hits: [0.15], rots: [0], ts: 1, kind: 'slash', col: 0xc08aff },
         ult: { glb: 'assassin_t3_ult_晨星影襲', fx: 'assassin_t3_ult_effect_晨星影襲', name: '影襲', t0: 0, peak: 0.6, ts: 0.9, kind: 'impact', dash: true, col: 0xc08aff, spin: true } },
    4: { skill: { glb: 'assassin_t4_星冠月輪斬', fx: 'assassin_t4_effect_星冠月輪斬', t0: 0.1, hits: [0.3, 0.8, 1.3], rots: [0.2, 1.2, -0.4], ts: 1.3, kind: 'slash', col: 0xffd040 },
         ult: { glb: 'assassin_t4_ult_星冠新月舞', fx: 'assassin_t4_ult_effect_星冠新月舞', name: '新月之舞', t0: 0.3, peak: 0.5, ts: 0.85, kind: 'multi', dash: true } },
    5: { skill: { glb: 'assassin_t5_天璇千影殺', fx: 'assassin_t5_effect_天璇千影殺', t0: 0, hits: [0.3, 0.9, 1.5], rots: [0, 0.25, -0.25], ts: 1.3, kind: 'slash', col: 0xc08aff },
         ult: { glb: 'assassin_t5_ult_天璇月影滅', fx: 'assassin_t5_ult_effect_天璇月影滅', name: '月蝕', t0: 0, peak: 0.6, ts: 0.9, kind: 'thrust' } },
  },
  archer: {
    2: { skill: { glb: 'archer_t2_霧嶺三連箭', fx: 'archer_t2_effect_霧嶺三連箭', t0: 0.3, hits: [0.8, 1.2, 1.6], ts: 1.3, kind: 'shot', col: 0x8af5a0, size: 1.8 },
         ult: { glb: 'archer_t2_ult_霧嶺穿雲箭', fx: 'archer_t2_ult_effect_霧嶺穿雲箭', name: '穿雲箭', t0: 0.5, peak: 1.3, ts: 1, kind: 'rain', col: 0x8af5a0 } },
    3: { skill: { glb: 'archer_t3_晨星貫穿箭', fx: 'archer_t3_effect_晨星貫穿箭', t0: 0, hits: [0.4], ts: 1, kind: 'shot', col: 0x8af5a0, size: 2.6, pierce: true },
         ult: { glb: 'archer_t3_ult_晨星光羽陣', fx: 'archer_t3_ult_effect_晨星光羽陣', name: '光羽陣', t0: 0.1, peak: 0.6, ts: 0.9, kind: 'volley', col: 0x8af5a0 } },
    4: { skill: { glb: 'archer_t4_星冠箭雨', fx: 'archer_t4_effect_星冠箭雨', t0: 0.1, peak: 0.5, ts: 1, kind: 'meteor' },
         ult: { glb: 'archer_t4_ult_星冠鳳凰箭', fx: 'archer_t4_ult_effect_星冠鳳凰箭', name: '鳳凰展翼', t0: 0.3, peak: 0.9, ts: 0.9, kind: 'thrust' } },
    5: { skill: { glb: 'archer_t5_天璇流星神箭', fx: 'archer_t5_effect_天璇流星神箭', t0: 0.4, hits: [1.2], ts: 1.1, kind: 'shot', col: 0xc8e0ff, size: 3, pierce: true },
         ult: { glb: 'archer_t5_ult_天璇星河萬箭', fx: 'archer_t5_ult_effect_天璇星河萬箭', name: '萬箭齊發', t0: 0.1, peak: 0.7, ts: 0.8, kind: 'rain', col: 0xc8e0ff, big: true } },
  },
  berserker: {
    2: { skill: { glb: 'berserker_t2_霧嶺迴旋斧', fx: 'berserker_t2_effect_霧嶺迴旋斧', t0: 0, hits: [0.35, 0.9], rots: [0.1, -0.1], ts: 1.2, kind: 'slash', col: 0xff7a3a },
         ult: { glb: 'berserker_t2_ult_霧嶺狂風斧', fx: 'berserker_t2_ult_effect_霧嶺狂風斧', name: '狂風斧', t0: 0, peak: 0.4, ts: 0.9, kind: 'spin', dash: true } },
    3: { skill: { glb: 'berserker_t3_晨星爆炎劈', fx: 'berserker_t3_effect_晨星爆炎劈', t0: 0.2, hits: [0.6], rots: [1.4], ts: 1.1, kind: 'slash', col: 0xff7a3a, ground: true },
         ult: { glb: 'berserker_t3_ult_晨星烈焰旋', fx: 'berserker_t3_ult_effect_晨星烈焰旋', name: '烈焰旋風', t0: 0.8, peak: 1.4, ts: 1, kind: 'impact', dash: true, col: 0xff7a3a, ground: true } },
    4: { skill: { glb: 'berserker_t4_星冠熔岩震', fx: 'berserker_t4_effect_星冠熔岩震', t0: 0.4, hits: [0.8, 1.4], rots: [1.4, 0], ts: 1.25, kind: 'slash', col: 0xffd040, ground: true },
         ult: { glb: 'berserker_t4_ult_星冠火山崩', fx: 'berserker_t4_ult_effect_星冠火山崩', name: '火山爆發', t0: 0.4, peak: 1, ts: 0.9, kind: 'impact', dash: true, col: 0xffd040, ground: true } },
    5: { skill: { glb: 'berserker_t5_天璇焚天斬', fx: 'berserker_t5_effect_天璇焚天斬', t0: 0.1, hits: [0.4, 0.8], rots: [0.8, -0.8], ts: 1.15, kind: 'slash', col: 0xff7a3a },
         ult: { glb: 'berserker_t5_ult_天璇滅世炎斬', fx: 'berserker_t5_ult_effect_天璇滅世炎斬', name: '滅世烈焰', t0: 0.4, peak: 0.7, ts: 0.8, kind: 'impact', dash: true, col: 0xffa040, big: true, ground: true } },
  },
  // 星落勇者・晨（近戰）：hits＝動作裡每一刀命中的秒數、rots＝每一刀劍光在畫面上的角度；jump＝要跳躍撲過去
  sword: {
    2: { skill: { glb: 'sword_t2_霧刃斬', fx: 'sword_t2_effect_霧刃斬', t0: 0.4, hits: [0.9], rots: [0.15], ts: 1.2, kind: 'slash' },
         ult: { glb: 'sword_t2_ult_霧嶺旋風斬', fx: 'sword_t2_ult_effect_霧嶺旋風斬', t0: 0.5, peak: 1.3, ts: 0.9, kind: 'spin', dash: true, name: '旋風劍舞' } },
    3: { skill: { glb: 'sword_t3_晨星十字斬', fx: 'sword_t3_effect_晨星十字斬', t0: 0.6, hits: [1.0, 1.5], rots: [1.45, 0.1], ts: 1.25, kind: 'slash' },
         ult: { glb: 'sword_t3_ult_晨星破空突', fx: 'sword_t3_ult_effect_晨星破空突', t0: 0, peak: 0.2, ts: 0.28, kind: 'thrust', name: '穿雲突刺' } },
    4: { skill: { glb: 'sword_t4_星冠流星斬', fx: 'sword_t4_effect_星冠流星斬', t0: 0.3, hits: [1.2, 2.0], rots: [1.25, -0.8], ts: 1.3, kind: 'slash', jump: true },
         ult: { glb: 'sword_t4_ult_星冠千星連斬', fx: 'sword_t4_ult_effect_星冠千星連斬', t0: 0.1, peak: 0.6, ts: 0.8, kind: 'multi', dash: true, name: '千光亂舞' } },
    5: { skill: { glb: 'sword_t5_天璇星落斬', fx: 'sword_t5_effect_天璇星落斬', t0: 0.4, hits: [1.15], rots: [1.3], ts: 1.15, kind: 'slash', jump: true },
         ult: { glb: 'sword_t5_ult_天璇天劍裁決', fx: 'sword_t5_ult_effect_天璇天劍裁決', t0: 0, peak: 0.8, ts: 0.75, kind: 'heaven', name: '黎明審判' } },
  },
};
let FS = null;   // 這一場勇者形態的專屬招式 { skill, ult }（makeHero 時決定）
function formSkill() { const id = LOOK.id || 'sword'; return FORM_SKILL[id]?.[formTier(id) + 1] || null; }
// 動作檔掛到角色上：軌道對得上的節點才留（動作檔另有「星杖」顯示軌，不是骨頭）；九成以上對得上才算這副骨架的動作
function attachClip(ex, root, mixer) {
  const names = new Set(); root.traverse(o => names.add(o.name)); const c = ex.animations[0]; if (!c) return null;
  const ok = c.tracks.filter(t => names.has(t.name.split('.')[0])); if (ok.length < c.tracks.length * 0.9) return null;
  const clip = ok.length === c.tracks.length ? c : new THREE.AnimationClip(c.name, c.duration, ok);
  const a = mixer.clipAction(clip); a.setLoop(THREE.LoopOnce); a.clampWhenFinished = true; return a;
}
const fxTex = {};
function fxMat(name, col = 0xffffff, Mat = THREE.SpriteMaterial) {
  const map = fxTex[name] ||= (() => { const t = texL.load(`../模型/形態技能/${encodeURIComponent(name)}.webp`); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  return new Mat({ map, color: col, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, ...(Mat === THREE.SpriteMaterial ? {} : { side: THREE.DoubleSide, depthTest: false }) });
}
const fxSprite = (name, s, col) => { const sp = new THREE.Sprite(fxMat(name, col)); sp.scale.setScalar(s); return sp; };
const fxPlane = (name, col) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), fxMat(name, col, THREE.MeshBasicMaterial)); m.rotation.x = -Math.PI / 2; m.renderOrder = 5; return m; };
function playForm(key, S) {   // 播形態動作（act.form／act.formUlt），回傳離出招還有幾毫秒
  const A = heroAnim, a = A?.act[key]; if (!a || !S) return 0;
  a.reset(); a.time = S.t0 || 0; a.timeScale = S.ts || 1; a.fadeIn(0.08).play(); if (A.cur && A.cur !== key) A.act[A.cur]?.fadeOut(0.08); A.cur = key;
  return Math.max(0, (S.peak - (S.t0 || 0)) / (S.ts || 1) * 1000);
}
function screenFlash(col = '#fff', ms = 380) { const d = document.createElement('div'), r = cv.getBoundingClientRect();
  d.style.cssText = `position:fixed;pointer-events:none;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;background:${col};opacity:.85;transition:opacity ${ms}ms ease-out;z-index:5`;
  cv.after(d); requestAnimationFrame(() => requestAnimationFrame(() => d.style.opacity = '0')); setTimeout(() => d.remove(), ms + 60); }
const spreadHits = (n, hits) => { const s = new Set(); for (let k = 0; k < hits; k++) s.add(Math.min(n - 1, Math.floor((k + 1) * n / hits) - 1)); return s; };   // n 下視覺裡挑 hits 下真的扣血
// ── 形態普攻 ──
async function formAttack(onHit, tier) {
  const S = FS?.skill, h = hero, K = S?.kind, V = THREE.Vector3; if (!K || !mon) return false;
  const fsK = fsKey('atk'), fsOnce = /^(assassin_t2|archer_t2|archer_t4)_/.test(fsK || ''); let fsN = 0;   // 這三招的音效本身就是多段，只在第一下播
  h.userData.busy = true; const wt = playForm('form', S), hit = (big) => { if (!(fsOnce && fsN++)) fsPlay(fsK, 0.75); hurt(mon, 1, big ? 1.6 : 1); onHit?.(); if (big) knock(1.1); shake = big ? 0.9 : 0.5; hitStop(big ? 160 : 90); };
  if (K === 'slash') {   // 近戰：衝／跳到魔物面前 → 照動作的節奏一刀刀命中（劍光用特效圖）→ 後空翻回原位
    const toX = monFront() - 1.5, x0 = h.position.x, hitsT = S.hits, t0 = S.t0 || 0, ts = S.ts || 1;
    const n = Math.max(hitsT.length, tier), hs = spreadHits(n, tier), times = [...Array(n).keys()].map(i => i < hitsT.length ? hitsT[i] : hitsT[hitsT.length - 1] + (i - hitsT.length + 1) * 0.12);
    const T0 = performance.now(), at = t => T0 + Math.max(0, (t - t0) / ts * 1000);
    sfx('拔劍'); camAim = 0.9; camPush = 1.5; let acc = 0;
    const dur = Math.min(0.42, Math.max(0.2, (hitsT[0] - t0) / ts * 0.8)), hgt = S.jump ? 1.7 : 0.5;
    await tween(dur, k => { const e = 1 - (1 - k) ** 2; h.position.x = x0 + (toX - x0) * e; h.position.y = Math.sin(k * Math.PI) * hgt; if (++acc % 2 === 0) dashFX(h, 1); });
    h.position.set(toX, 0, 0); spark(new V(toX, 0.15, 0), 0xd9c9a0, 14, 4, 0.5, 0.4);
    for (let i = 0; i < n; i++) { const left = at(times[i]) - performance.now(); if (left > 0) await wait(left);
      const big = i === n - 1 && tier > 1, c = center(mon), rot = S.rots[Math.min(i, S.rots.length - 1)] + (i >= hitsT.length ? (i % 2 ? 0.6 : -0.6) : 0);
      const fx = fxSprite(S.fx, 3.2, big ? 0xfff0b0 : 0xffffff); fx.material.rotation = rot; fx.position.copy(c); scene.add(fx);
      FX.push({ o: fx, life: 0.34, max: 0.34, upd: k => { fx.scale.setScalar(2.4 + k * 2.2); fx.material.opacity = 1 - k * k; } });
      sfx('揮劍', 1, 1 + i * 0.08); spark(c, big ? 0xffd040 : (S.col ?? 0xffe9a8), big ? 34 : 20, big ? 12 : 9, 0.4); flashRing(c, big ? 0xffd040 : (S.col ?? 0xfff2b0), big ? 3.6 : 2.2); if (S.ground) flashRing(new V(c.x, 0.1, 0), S.col ?? 0xffe9a8, big ? 4.2 : 2.8);
      if (hs.has(i)) hit(big); else shake = Math.max(shake, 0.35); }
    await wait(320); play('idle', 0.1); camAim = 0;
    const bx = h.position.x; await tween(0.36, k => { const e = 1 - (1 - k) ** 2; h.position.x = bx + (HX - bx) * e; h.position.y = Math.sin(k * Math.PI) * 1.1; h.rotation.z = Math.sin(k * Math.PI) * 0.25; });
    h.position.set(HX, 0, 0); h.rotation.z = 0; h.userData.busy = false; return true;
  } else if (K === 'bolt3' || K === 'star') {   // 霧星三連彈：連發三顆霧星彈／天璇星辰彈：帶雷光的星彈，最後一顆最大
    const n = Math.max(K === 'bolt3' ? 3 : 2, tier), hs = spreadHits(n, tier), col = K === 'star' ? 0x8ad8ff : 0xbff5ea; sfx('魔法', 0.8, 0.9); camAim = 0.3;
    await tween(Math.max(0.25, wt / 1000), () => {});
    for (let i = 0; i < n; i++) { const last = i === n - 1, to = center(mon).add(new V(0, (Math.random() - 0.5) * 0.8, 0)), m = fxSprite(S.fx, (K === 'star' ? 2.2 : 1.6) * (last ? 1.5 : 1));
      if (K === 'star') m.material.rotation = 0.35;
      const p = fly(m, center(h, 1.5), to, K === 'star' ? 0.24 : 0.3, () => { spark(to, col, last ? 40 : 20, last ? 11 : 7, 0.45); flashRing(to, col, last ? 3.2 : 1.8); sfx('魔法', 0.6, 1.4 + i * 0.1); if (hs.has(i)) hit(last && tier > 1); else shake = Math.max(shake, 0.3); });
      if (last) await p; else await wait(K === 'star' ? 120 : 170); }
  } else if (K === 'circle') {   // 晨星法陣：魔物腳下展開星陣，光柱一道道沖天
    const col = 0x9af6ff, p = fxPlane(S.fx, 0xffffff), mx = mon.position.x; p.position.set(mx, 0.08, 0); p.scale.setScalar(0.1); scene.add(p);
    sfx('魔法', 0.9, 0.8); camAim = 0.7;
    await tween(Math.max(0.45, wt / 1000), k => { const e = 1 - (1 - k) ** 3; p.scale.setScalar(0.1 + 4.4 * e); p.rotation.z = k * 1.6; });
    for (let i = 0; i < tier; i++) { const big = i === tier - 1 && tier > 1, c = center(mon);
      const pl = fxSprite(S.fx, 1.2, big ? 0xffe8a0 : 0xffffff); pl.position.copy(c); scene.add(pl);
      FX.push({ o: pl, life: 0.45, max: 0.45, upd: k => { pl.scale.set(1.2 + k * 2.5, 1.2 + k * 6, 1); pl.material.opacity = 1 - k; } });
      spark(c, big ? 0xffe27a : col, big ? 44 : 30, big ? 11 : 9, 0.5); flashRing(c, big ? 0xffe27a : col, big ? 3.6 : 2.4); sfx('魔法', 0.8, 1.3 + i * 0.15); hit(big);
      if (i < tier - 1) await wait(230); }
    FX.push({ o: p, life: 0.5, max: 0.5, upd: k => { p.material.opacity = 1 - k; p.rotation.z += 0.04; } });
  } else if (K === 'shot') {   // 遠程：照動作時間射出（特效圖當箭）；pierce＝穿過魔物繼續飛
    const tt = S.hits, n = Math.max(tt.length, tier), hs = spreadHits(n, tier), col = S.col ?? 0xbff5c0, t0 = S.t0 || 0, ts = S.ts || 1, T0 = performance.now(), ps = [];
    camAim = 0.3;
    for (let i = 0; i < n; i++) { const tm = i < tt.length ? tt[i] : tt[tt.length - 1] + (i - tt.length + 1) * 0.15, left = T0 + Math.max(0, (tm - t0) / ts * 1000) - performance.now(); if (left > 0) await wait(left);
      const big = i === n - 1 && tier > 1, to = center(mon).add(new V(0, (Math.random() - 0.5) * 0.5, 0)), m = fxSprite(S.fx, (S.size || 2) * (big ? 1.4 : 1));
      sfx('揮劍', 0.7, 1.5 + i * 0.05);
      ps.push(fly(m, center(h, 1.4), to, 0.24, () => { spark(to, big ? 0xffffff : col, big ? 40 : 20, big ? 11 : 8, 0.45); flashRing(to, col, big ? 3.2 : 2); sfx('魔法', 0.5, 1.6);
        if (S.pierce) { const m2 = fxSprite(S.fx, (S.size || 2) * (big ? 1.4 : 1)); fly(m2, to, to.clone().add(new V(6, 0, 0)), 0.16, () => m2.removeFromParent?.()); }
        if (hs.has(i)) hit(big); else shake = Math.max(shake, 0.3); })); }
    await Promise.all(ps);
  } else if (K === 'meteor') {   // 星冠流星雨：天上落下一串金色流星，最後再追擊一顆大流星（問卷：第 4 階多一段）
    sfx('魔法', 0.8, 0.7); camAim = 0.5;
    await tween(Math.max(0.3, wt / 1000), k => { h.position.y = 0.3 * Math.sin(k * Math.PI); });
    h.position.y = 0;
    const n = 4 + tier * 2, hitIdx = new Set(); for (let k = 0; k < tier - 1; k++) hitIdx.add(Math.floor((k + 1) * n / tier) - 1);
    const ps = [];
    for (let i = 0; i < n; i++) { const c = center(mon), to = c.clone().add(new V((Math.random() - 0.5) * 1.6, (Math.random() - 0.3) * 1.2, (Math.random() - 0.5) * 1.2)),
        from = to.clone().add(new V(3 + Math.random() * 1.5, 6 + Math.random() * 1.5, (Math.random() - 0.5) * 2)), m = fxSprite(S.fx, 2 + Math.random() * 0.6);
      ps.push(fly(m, from, to, 0.34, () => { spark(to, 0xffd040, 14, 6, 0.4); flashRing(to, 0xffe27a, 1.4); sfx('魔法', 0.5, 1.5 + Math.random() * 0.3); if (hitIdx.has(i)) hit(false); else shake = Math.max(shake, 0.25); }));
      await wait(95); }
    await Promise.all(ps); await wait(160);
    { const to = center(mon), m = fxSprite(S.fx, 5.2, 0xfff0b0); camPush = 1.6;
      await fly(m, to.clone().add(new V(4.5, 9, 0)), to, 0.42, () => { screenFlash('rgba(255,220,120,.9)', 320); spark(to, 0xffd040, 64, 13, 0.7); flashRing(to, 0xffffff, 5); sfx('必殺', 0.9); hit(true); }); }
  }
  await wait(380); play('idle', 0.2); camAim = 0; h.userData.busy = false; return true;
}
// ── 形態必殺技（每階全新的招；效果照玩家選的那一招：凍僵／破甲／灼燒）──
async function formUlt(i, onHit, hits) {
  const S = FS?.ult, h = hero, K = S?.kind, V = THREE.Vector3; if (!K || !mon) return false;
  if (S.dash) { const toX = monFront() - 1.6, x0 = h.position.x; h.userData.busy = true; sfx('拔劍'); let acc = 0;   // 近戰必殺：先衝到魔物面前
    await tween(0.3, k => { h.position.x = x0 + (toX - x0) * (1 - (1 - k) ** 2); h.position.y = Math.sin(k * Math.PI) * 0.6; if (++acc % 2 === 0) dashFX(h, 1); }); h.position.set(toX, 0, 0); }
  const dim = document.createElement('div'), r = cv.getBoundingClientRect();
  dim.style.cssText = `position:fixed;pointer-events:none;opacity:0;transition:opacity .3s;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;background:radial-gradient(ellipse at 30% 55%,transparent 25%,rgba(4,6,24,.72) 75%)`;
  cv.after(dim); requestAnimationFrame(() => dim.style.opacity = '1');
  const wt = Math.max(700, playForm('formUlt', S)); let done = 0; const fsU = fsBuf[fsKey('ult')] ? fsKey('ult') : null;
  if (fsU) setTimeout(() => fsPlay(fsU, 0.85), Math.max(0, wt - 450));   // 專屬必殺音效：最響的爆點（約 0.45 秒處）對準放招那一刻
  const hit = (big) => { if (done >= hits) return; done++; hurt(mon, 1, big ? 1.6 : 1); onHit?.(done - 1); shake = big ? 1 : 0.6; hitStop(big ? 180 : 100); if (big) knock(1.5, 0.35); };
  const close = K === 'galaxy' ? 3.2 : 2.2; sfx('魔法', 0.9, 0.55); let n = 0;
  await tween(wt / 1000, k => { camAim = -1.3; camPush = close * Math.min(1, k * 3);   // 鏡頭特寫勇者聚氣（問卷）
    if (++n % 3 === 0 && k < 0.85) { const a = Math.random() * Math.PI * 2, rr = 2 + Math.random(); fly(glowBall(0xd8ccff, 0.3 + Math.random() * 0.3), center(h, 1.4).add(new V(Math.cos(a) * rr, (Math.random() - 0.3) * 2, Math.sin(a) * rr)), center(h, 1.4), 0.3); } });
  dim.style.opacity = '0'; setTimeout(() => dim.remove(), 400); camAim = 1.2; camPush = 1.8; if (!fsU) sfx('必殺');
  const c = center(mon);
  if (K === 'mist') {   // 霧嶺星霧陣：魔物腳下捲起星霧漩渦，一圈圈收緊
    screenFlash('rgba(220,235,255,.8)', 360); const p = fxPlane(S.fx), sp = fxSprite(S.fx, 1); p.position.set(mon.position.x, 0.1, 0); sp.position.copy(c); scene.add(p, sp);
    FX.push({ o: p, life: 1.4, max: 1.4, upd: k => { p.scale.setScalar(1 + 7 * (1 - (1 - k) ** 3)); p.rotation.z = k * 5; p.material.opacity = k < 0.7 ? 1 : (1 - k) / 0.3; } });
    FX.push({ o: sp, life: 1.4, max: 1.4, upd: k => { sp.scale.setScalar(5 - 3 * k); sp.material.rotation = -k * 7; sp.material.opacity = 0.9 * (1 - k); } });
    for (let k = 0; k < hits; k++) { spark(c, 0xdfe8ff, 26, 8, 0.5); flashRing(c, 0xcfe0ff, 2.6); hit(k === hits - 1); await wait(hits > 1 ? 180 : 0); }
  } else if (K === 'beam') {   // 晨星審判光：天降一道星光柱直劈魔物
    const b = fxSprite(S.fx, 1); b.center.set(0.5, 0.08); b.position.set(c.x, 0, 0); scene.add(b); screenFlash('rgba(230,215,255,.9)', 420);
    FX.push({ o: b, life: 1.1, max: 1.1, upd: k => { const w = k < 0.15 ? k / 0.15 : 1; b.scale.set(3.4 * w * (1 + 0.1 * Math.sin(k * 60)), 11, 1); b.material.opacity = k < 0.7 ? 1 : (1 - k) / 0.3; } });
    for (let k = 0; k < hits; k++) { spark(c, 0xd8c8ff, 36, 10, 0.55); flashRing(c, 0xffffff, 3.4); flashRing(new V(c.x, 0.1, 0), 0xb8a0ff, 3); hit(k === hits - 1); await wait(hits > 1 ? 150 : 0); }
  } else if (K === 'bigmeteor') {   // 星冠隕星墜：一顆巨大的星冠隕石從天而降
    const m = fxSprite(S.fx, 7);
    await fly(m, c.clone().add(new V(-6, 10, 0)), c, 0.5, () => { screenFlash('rgba(255,210,110,.95)', 450); spark(c, 0xffc040, 90, 15, 0.8); flashRing(c, 0xffffff, 6); flashRing(new V(c.x, 0.1, 0), 0xffb030, 5); });
    for (let k = 0; k < hits; k++) { if (k) { spark(c, 0xffd060, 24, 8, 0.5); flashRing(c, 0xffe080, 2.2); } hit(k === hits - 1); if (k < hits - 1) await wait(140); }
  } else if (K === 'spin') {   // 霧嶺旋風斬：原地迴旋，霧刃旋風把魔物捲進去
    const sp = fxSprite(S.fx, 1); sp.position.copy(c); scene.add(sp); screenFlash('rgba(220,235,255,.75)', 320);
    FX.push({ o: sp, life: 1.2, max: 1.2, upd: k => { sp.scale.setScalar(2 + 4.5 * Math.min(1, k * 2.5)); sp.material.rotation = -k * 14; sp.material.opacity = k < 0.7 ? 1 : (1 - k) / 0.3; } });
    for (let k = 0; k < hits; k++) { spark(c, 0xe8f2ff, 24, 9, 0.45); flashRing(c, 0xd8e8ff, 2.4); sfx('揮劍', 0.9, 1 + k * 0.06); hit(k === hits - 1); if (k < hits - 1) await wait(130); }
  } else if (K === 'thrust') {   // 晨星破空突：一記突刺，藍色劍氣直線貫穿魔物
    const a = center(h, 1.3), b = center(mon).add(new V(4, 0, 0)), m = fxSprite(S.fx, 4.2); screenFlash('rgba(150,190,255,.7)', 260);
    let first = true; await fly(m, a, b, 0.32, null); spark(c, 0x8ab8ff, 40, 12, 0.55); flashRing(c, 0xffffff, 3.6);
    for (let k = 0; k < hits; k++) { if (!first) { spark(c, 0x8ab8ff, 16, 7, 0.4); flashRing(c, 0xa8c8ff, 2); } first = false; hit(k === hits - 1); if (k < hits - 1) await wait(110); }
  } else if (K === 'multi') {   // 星冠千星連斬：斜向連斬五下，最後金色星爆
    const cuts = [0.7, -0.7, 0.3, -0.3, 0], hs = spreadHits(5, hits);
    for (let k = 0; k < 5; k++) { const g = new THREE.Group(); g.position.copy(c); g.rotation.z = cuts[k]; const cr = crescent(0xffd860, 1.7); cr.rotation.y = Math.PI / 2; g.add(cr); scene.add(g);
      FX.push({ o: g, life: 0.25, max: 0.25, upd: q => { cr.scale.setScalar(0.6 + q * 1.3); cr.children[0].material.opacity = 1 - q; } });
      sfx('揮劍', 1, 1 + k * 0.07); spark(c, 0xffd860, 16, 8, 0.4); if (hs.has(k)) hit(k === 4 && hits === 1); else shake = Math.max(shake, 0.4); await wait(120); }
    const st = fxSprite(S.fx, 1); st.position.copy(c); scene.add(st); screenFlash('rgba(255,220,120,.85)', 360); sfx('必殺');
    FX.push({ o: st, life: 0.8, max: 0.8, upd: q => { st.scale.setScalar(1 + 7 * (1 - (1 - q) ** 3)); st.material.rotation = q * 1.5; st.material.opacity = 1 - q; } });
    spark(c, 0xffd040, 60, 13, 0.6); flashRing(c, 0xffffff, 5); knock(1.5, 0.35);
  } else if (K === 'heaven') {   // 天璇天劍裁決：天上降下一把星河巨劍，直插魔物
    const sw = fxSprite(S.fx, 1); sw.center.set(0.5, 0.04); if (S.sq) sw.scale.set(7.5, 7.5, 1); else sw.scale.set(5, 9, 1); scene.add(sw);
    await new Promise(res => { const y0 = 14, y1 = c.y - 1.6; FX.push({ o: null, life: 0.32, max: 0.32, upd: q => { sw.position.set(c.x, y0 + (y1 - y0) * q * q, 0); }, end: res }); });
    screenFlash('rgba(200,210,255,.95)', 480); spark(c, 0xc8d8ff, 80, 15, 0.7); flashRing(c, 0xffffff, 6); flashRing(new V(c.x, 0.1, 0), 0x9ab8ff, 5);
    FX.push({ o: sw, life: 0.9, max: 0.9, upd: q => { sw.material.opacity = q < 0.5 ? 1 : (1 - q) / 0.5; } });
    for (let k = 0; k < hits; k++) { if (k) { spark(c, 0xb8c8ff, 20, 8, 0.45); flashRing(c, 0xc8d8ff, 2.2); } hit(k === hits - 1); if (k < hits - 1) await wait(140); }
  } else if (K === 'impact') {   // 近戰重擊：特效圖在魔物身上炸開（spin＝邊轉邊炸、ground＝地面衝擊波、big＝全畫面）
    const col = S.col ?? 0xffe27a, sp = fxSprite(S.fx, 1); sp.position.copy(c); scene.add(sp); screenFlash(S.big ? 'rgba(255,236,200,.95)' : 'rgba(255,255,255,.6)', S.big ? 480 : 300);
    FX.push({ o: sp, life: 1.0, max: 1.0, upd: k => { sp.scale.setScalar(1.6 + (S.big ? 9 : 5) * (1 - (1 - k) ** 3)); if (S.spin) sp.material.rotation = -k * 9; sp.material.opacity = k < 0.6 ? 1 : (1 - k) / 0.4; } });
    if (S.ground || S.big) { flashRing(new V(c.x, 0.1, 0), col, S.big ? 7 : 4.5); flashRing(new V(c.x, 0.1, 0), 0xffffff, S.big ? 4 : 2.5); }
    for (let k = 0; k < hits; k++) { const big = k === hits - 1; spark(c, big ? 0xffffff : col, big ? (S.big ? 80 : 50) : 24, big ? 13 : 8, 0.55); flashRing(c, col, big ? 4 : 2.4); sfx('揮劍', 1, 0.8 + k * 0.08); hit(big); if (!big) await wait(130); }
  } else if (K === 'rain') {   // 箭雨：天上落下一整片箭（特效圖），最後一支大的；big＝全畫面
    const col = S.col ?? 0xbff5c0, n = S.big ? 22 : 12, hs = spreadHits(n, hits), ps = []; if (S.big) screenFlash('rgba(220,235,255,.85)', 420);
    for (let k = 0; k < n; k++) { const to = c.clone().add(new V((Math.random() - 0.5) * (S.big ? 4 : 2.2), (Math.random() - 0.4) * 1.2, (Math.random() - 0.5) * 1.6)), m = fxSprite(S.fx, 1.6 + Math.random() * 0.6);
      m.material.rotation = -0.5; ps.push(fly(m, to.clone().add(new V(2.5, 8, 0)), to, 0.3, () => { spark(to, col, 10, 6, 0.35); flashRing(to, col, 1.2); if (hs.has(k)) hit(k === n - 1); else shake = Math.max(shake, 0.25); })); await wait(S.big ? 45 : 70); }
    await Promise.all(ps); const m = fxSprite(S.fx, S.big ? 6 : 4.2, 0xffffff); camPush = 1.6;
    await fly(m, c.clone().add(new V(3, 10, 0)), c, 0.36, () => { screenFlash('rgba(255,255,255,.8)', 300); spark(c, 0xffffff, 60, 13, 0.6); flashRing(c, col, 5); flashRing(new V(c.x, 0.1, 0), col, 5); knock(1.5, 0.35); });
  } else if (K === 'volley') {   // 光羽陣：三支光箭從左、中、右繞弧線同時射中
    const col = S.col ?? 0xbff5c0, ps = [];
    for (let k = 0; k < 3; k++) { const m = fxSprite(S.fx, 2.6); ps.push(fly(m, center(h, 1.4), c, 0.42, () => { spark(c, col, 26, 9, 0.45); flashRing(c, col, 2.6); }, [-3, 0, 3][k] * 0.6)); await wait(60); }
    await Promise.all(ps); screenFlash('rgba(220,255,230,.7)', 300); const st = fxSprite(S.fx, 1); st.position.copy(c); scene.add(st);
    FX.push({ o: st, life: 0.7, max: 0.7, upd: q => { st.scale.setScalar(1 + 6 * (1 - (1 - q) ** 3)); st.material.opacity = 1 - q; } });
    for (let k = 0; k < hits; k++) { spark(c, col, 20, 8, 0.4); hit(k === hits - 1); if (k < hits - 1) await wait(120); }
  } else if (K === 'galaxy') {   // 天璇星河爆：全畫面閃光，魔物身上炸開一整片星河
    screenFlash('rgba(210,190,255,.95)', 420); const gx = fxSprite(S.fx, 1); gx.position.copy(c); scene.add(gx);
    FX.push({ o: gx, life: 1.2, max: 1.2, upd: k => { gx.scale.setScalar(1 + 10 * (1 - (1 - k) ** 3)); gx.material.rotation = -k * 2.4; gx.material.opacity = k < 0.6 ? 1 : (1 - k) / 0.4; } });
    for (let k = 0; k < hits; k++) { const big = k === hits - 1; spark(c, big ? 0xffffff : 0xb48cff, big ? 70 : 34, big ? 14 : 9, 0.6); flashRing(c, big ? 0xffffff : 0x9a7cff, big ? 5.5 : 3); hit(big); if (!big) await wait(170); }
  }
  while (done < hits) hit(done === hits - 1);   // 保險：一定扣滿 hits 次
  if (i === 2) STAGE.burn();
  await wait(450); play('idle', 0.2); camAim = 0;
  if (S.dash || Math.abs(h.position.x - HX) > 0.05) { const bx = h.position.x; await tween(0.36, k => { const e = 1 - (1 - k) ** 2; h.position.x = bx + (HX - bx) * e; h.position.y = Math.sin(k * Math.PI) * 1.1; h.rotation.z = Math.sin(k * Math.PI) * 0.25; }); h.position.set(HX, 0, 0); h.rotation.z = 0; }
  h.userData.busy = false; return true;
}
// 魔物待機個性（2026-12-22）：跟招式一致——史萊姆彈彈跳跳、狼壓低身體左右踱步、龜慢慢呼吸、翼獸快速振翅浮動、算獸偶爾抖晶刺、詩魄像火苗搖曳、翼龍大幅度盤旋
function idleMove(m, t) {
  const b = m.userData.body, T = m.userData.T, s = m.userData.sty ??= ATK_STYLE[Object.keys(MON).find(k => MON[k] === T)] || '', f = T.fly || 0, S = Math.sin;
  b.rotation.set(0, 0, 0); b.scale.set(1, 1, 1); b.position.set(0, f, 0);
  if (s === 'bounce') { const p = Math.abs(S(t * 3.2)); b.position.y = p * 0.35; const q = p < 0.15 ? 1 - (0.15 - p) * 1.6 : 1 + p * 0.05; b.scale.set(2 - q, q, 2 - q); }   // 落地壓扁、彈起拉長
  else if (s === 'claw') { b.rotation.z = -0.05 + S(t * 1.7) * 0.03; b.position.x = S(t * 0.9) * 0.18; b.scale.y = 1 + S(t * 3.4) * 0.02; }   // 壓低前身、左右踱步
  else if (s === 'quake') { b.scale.y = 1 + S(t * 1.3) * 0.022; b.scale.x = b.scale.z = 1 - S(t * 1.3) * 0.008; }   // 又慢又重的呼吸
  else if (s === 'gust') { b.position.y = f + S(t * 4.2) * 0.22; b.rotation.z = S(t * 2.1) * 0.06; b.scale.x = 1 + S(t * 16) * 0.015; }   // 快速振翅浮動
  else if (s === 'shard') { b.scale.y = 1 + S(t * 2.6) * 0.02; const k = t % 3.2; if (k < 0.35) { b.position.x = S(k * 90) * 0.05 * (1 - k / 0.35); b.rotation.z = S(k * 70) * 0.025; } }   // 偶爾抖一下晶刺
  else if (s === 'lob') { b.position.y = f + S(t * 2) * 0.18 + S(t * 7.3) * 0.03; b.rotation.y = S(t * 0.9) * 0.18; b.scale.y = 1 + S(t * 5.1) * 0.03; }   // 像火苗一樣搖曳
  else if (s === 'sonic') { b.position.y = f + S(t * 1.6) * 0.3; b.rotation.z = S(t * 0.8) * 0.08; b.rotation.x = S(t * 1.6 + 1) * 0.04; }   // 大幅度慢慢盤旋
  else { b.scale.y = 1 + S(t * 3) * 0.025; if (f) b.position.y = f + S(t * 2.4) * 0.2; }
}
   // 勇者／魔物站位

const box = document.getElementById('battle');
const cv = document.createElement('canvas'); cv.id = 'bt3d';
cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:0;display:block';
box.prepend(cv);
for (const id of ['bhero', 'bmon']) { const c = document.getElementById(id); if (c) c.style.visibility = 'hidden'; }

let R = null, scene, cam, clock = new THREE.Clock(), running = false;
const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const texL = new THREE.TextureLoader();
const FX = [];          // 特效粒子／飛行物 { o, v, life, max, upd }
let hero = null, heroAnim = null, mon = null, shake = 0, camPush = 0, camX = 0, camAim = 0, camHold = 0, camHoldT = 0;   // camHold：勝利特寫時鏡頭慢慢推近勇者

function glowTex(c1, c2) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, c1); r.addColorStop(0.4, c2); r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}
const GLOW = glowTex('rgba(255,255,255,1)', 'rgba(255,255,255,.35)');
function grassTex() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
  g.fillStyle = '#4f8a3a'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 9000; i++) { g.fillStyle = `hsl(${95 + Math.random() * 30},${40 + Math.random() * 25}%,${28 + Math.random() * 22}%)`;
    const x = Math.random() * 512, y = Math.random() * 512; g.fillRect(x, y, 1.5, 3 + Math.random() * 5); }
  for (let i = 0; i < 160; i++) { g.fillStyle = ['#ffe27a', '#ffffff', '#ff9ad0', '#a8d8ff'][i % 4]; g.beginPath(); g.arc(Math.random() * 512, Math.random() * 512, 2.2, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 5); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function seaBg() {   // 藍天、積雲、海面波光、遠方小島
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d'), w = 1024, h = 512, hz = h * 0.74, sky = g.createLinearGradient(0, 0, 0, hz);
  sky.addColorStop(0, '#2a8ad8'); sky.addColorStop(0.6, '#7cc8f0'); sky.addColorStop(1, '#e0f6fa'); g.fillStyle = sky; g.fillRect(0, 0, w, hz);
  for (let k = 0; k < 7; k++) { const cx = Math.random() * w, cy = h * (0.2 + Math.random() * 0.36), s = 0.6 + Math.random() * 0.9; for (let i = 0; i < 12; i++) { const x = cx + (Math.random() - 0.5) * 150 * s, y = cy - Math.random() * 30 * s, q = (18 + Math.random() * 26) * s, r = g.createRadialGradient(x, y, 0, x, y, q); r.addColorStop(0, 'rgba(255,255,255,.75)'); r.addColorStop(0.6, 'rgba(255,255,255,.4)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(x - q, y - q, q * 2, q * 2); } }
  g.fillStyle = '#6aa8b8'; for (const [x, b, a] of [[180, 120, 34], [240, 80, 22], [800, 150, 26]]) { g.beginPath(); g.moveTo(x - b, hz); g.quadraticCurveTo(x, hz - a * 2, x + b, hz); g.fill(); }
  const sea = g.createLinearGradient(0, hz, 0, h); sea.addColorStop(0, '#4ab0d8'); sea.addColorStop(0.5, '#2a90c4'); sea.addColorStop(1, '#5ad0d0'); g.fillStyle = sea; g.fillRect(0, hz, w, h - hz);
  for (let i = 0; i < 420; i++) { const k = Math.random(), y = hz + 2 + k * k * (h - hz); g.fillStyle = `rgba(255,255,255,${0.15 + Math.random() * 0.35})`; g.fillRect(Math.random() * w, y, 6 + k * 34, 1 + k * 1.6); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }

function init() {
  R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: false });
  R.setPixelRatio(Math.min(devicePixelRatio, window.__LITE ? 1.25 : 1.5)); R.shadowMap.enabled = true; R.shadowMap.type = window.__LITE ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap; R.outputColorSpace = THREE.SRGBColorSpace;
  scene = new THREE.Scene();
  const bg = seaBg(); scene.background = bgNormal = bg;   // 藍天大海（程式畫一次，不另外下載圖）
  scene.fog = new THREE.Fog(0x9ad4ea, 26, 90);
  cam = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
  scene.add(new THREE.HemisphereLight(0xe0f4ff, 0x9a8058, 1.7));
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.2); sun.position.set(-6, 12, 8); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10 }); scene.add(sun);
  const rim = new THREE.PointLight(0x9ad8ff, 30, 30); rim.position.set(0, 6, -6); scene.add(rim);
  // 圓形草地舞台＋外圈發光星石
  const ground = new THREE.Mesh(new THREE.CircleGeometry(16, 64), new THREE.MeshLambertMaterial({ map: grassTex() }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const ring = new THREE.Mesh(new THREE.RingGeometry(6.6, 6.85, 96), new THREE.MeshBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.02; scene.add(ring);
  const rockM = new THREE.MeshLambertMaterial({ color: 0x8a8fa8, flatShading: true }), crysM = new THREE.MeshBasicMaterial({ color: 0x9ae8ff });
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + 0.2, r = 9 + Math.random() * 4;
    if (Math.sin(a) > 0.55) continue;   // 鏡頭前方不擋
    const rk = new THREE.Mesh(new THREE.DodecahedronGeometry(0.5 + Math.random() * 0.9, 0), rockM); rk.position.set(Math.cos(a) * r, 0.3, Math.sin(a) * r - 1); rk.rotation.set(Math.random(), Math.random(), 0); rk.castShadow = true; scene.add(rk);
    if (i % 3 === 0) { const cr = new THREE.Mesh(new THREE.OctahedronGeometry(0.35, 0), crysM); cr.scale.y = 2.4; cr.position.set(rk.position.x + 0.5, 0.8, rk.position.z); scene.add(cr);
      const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color: 0x7ce8ff, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false })); gl.scale.setScalar(2.4); gl.position.copy(cr.position); scene.add(gl); } }
  // 草叢
  const tuftG = new THREE.ConeGeometry(0.05, 0.28, 3); tuftG.translate(0, 0.14, 0);
  const tufts = new THREE.InstancedMesh(tuftG, new THREE.MeshLambertMaterial({ color: 0x9ab84a }), 90), m4 = new THREE.Matrix4();
  for (let i = 0; i < 700; i++) { const a = Math.random() * 6.28, r = 1 + Math.random() * 14; m4.makeScale(1, 0.6 + Math.random(), 1).setPosition(Math.cos(a) * r, 0, Math.sin(a) * r); tufts.setMatrixAt(i, m4); }
  scene.add(tufts);
  // 漂浮星塵
  const sp = new Float32Array(300 * 3); for (let i = 0; i < 300; i++) sp.set([(Math.random() - 0.5) * 30, Math.random() * 9, (Math.random() - 0.5) * 20 - 3], i * 3);
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const dust = new THREE.Points(sg, new THREE.PointsMaterial({ map: GLOW, color: 0xffe9a0, size: 0.18, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); dust.name = 'dust'; scene.add(dust);
  import('../資料/戰鬥場景.js').then(T => T.normal({ map: '海岸', scene, ground, NORMAL: null })).catch(e => console.warn('戰鬥場景', e));   /* v295：圓台周圍換 Tripo 物件 */
  addEventListener('resize', size);
}
// ════════ 首領戰場地：風鳴山谷・鷹王之巔（雲海、雪山、被強風吹過的嵐羽）════════
let NORMALS = null, BOSSSET = null, bgNormal = null, isBoss = false, camOv = null, bossAura = null, phaseN = 1, introSkip = null;
function canvasTex(w, h, draw, rep = 1) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (rep !== 1) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); } return t; }
// 水柱：一根會往上流的圓筒（貼圖往上捲），底下一圈水花
let WTEX = null; const waterTex = () => WTEX ||= canvasTex(128, 256, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < 90; i++) { const x = Math.random() * w, y = Math.random() * h, l = 30 + Math.random() * 80; g.strokeStyle = `rgba(${Math.random() < 0.5 ? '255,255,255' : '150,225,255'},${0.25 + Math.random() * 0.5})`; g.lineWidth = 2 + Math.random() * 6; for (const o of [0, -h]) { g.beginPath(); g.moveTo(x, y + o); g.lineTo(x, y + l + o); g.stroke(); } } }, 1);
function geyser(x, col = 0x9ae8ff, r = 0.8, hgt = 5.5, life = 0.8, z = 0) {
  const tx = waterTex().clone(); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.needsUpdate = true; const m = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.75, r, 1, 18, 1, true), new THREE.MeshBasicMaterial({ map: tx, color: col, transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide, fog: false })); m.position.set(x, 0, z); m.scale.y = 0.01; scene.add(m);
  FX.push({ o: m, life, max: life, upd: k => { const u = Math.min(1, k * 5) * (k > 0.7 ? 1 - (k - 0.7) / 0.3 : 1); m.scale.set(1 + k * 0.25, Math.max(0.01, hgt * u), 1 + k * 0.25); m.position.y = hgt * u / 2; tx.offset.y = -k * 2.4; m.material.opacity = 0.95 * (1 - k * k * 0.7); }, end: () => { m.geometry.dispose(); m.material.dispose(); tx.dispose(); } });
  spark(new THREE.Vector3(x, 0.3, z), 0xe0f8ff, 18, 6, 0.55, 0.55); flashRing(new THREE.Vector3(x, 0.12, z), col, 1.5); }
// 海浪：把捲浪的側面拉長成一道牆，越高越白；鏡頭在 +Z 側，浪往 -X（勇者）打
function waveMesh(depth = 7) {
  const s = new THREE.Shape(); s.moveTo(3.4, 0); s.bezierCurveTo(2.2, 0.5, 1.4, 2.4, 0.2, 3.4); s.bezierCurveTo(-0.6, 4.0, -1.8, 3.9, -2.1, 2.9); s.bezierCurveTo(-1.6, 3.2, -1.0, 2.9, -0.8, 2.2); s.bezierCurveTo(-0.6, 1.3, -0.9, 0.5, -1.7, 0); s.lineTo(3.4, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth, steps: 1, bevelEnabled: false, curveSegments: 10 }); g.translate(0, 0, -depth / 2 - 0.6); const p = g.attributes.position, c = [], A = new THREE.Color(0x1a7ab8), B = new THREE.Color(0x4ac8e8), D = new THREE.Color(0xffffff), q = new THREE.Color();
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 3.9; q.copy(A).lerp(B, Math.min(1, y * 1.5)); if (y > 0.72) q.lerp(D, (y - 0.72) / 0.28); c.push(q.r, q.g, q.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  return new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x1a5a80, emissiveIntensity: 0.5, transparent: true, opacity: 0.92, side: THREE.DoubleSide, fog: false })); }
function aimRing(x, col, life, r = 1.5) {   // 地上的預告圈：越縮越小，縮到底水柱就噴出來
  const m = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 40), new THREE.MeshBasicMaterial({ color: col, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.09, 0); scene.add(m);
  FX.push({ o: m, life, max: life, upd: k => { m.scale.setScalar(r * (1.7 - k)); m.material.opacity = 0.4 + 0.6 * k; }, end: () => { m.geometry.dispose(); m.material.dispose(); } }); }
function bossArena() {
  // v319 星砂海岸：海皇礁——海中央的圓形礁石台，四周都是海；海水會跟著階段漲上來，最後一階段天黑、滿月升起（Tripo 海皇座、珊瑚、海燈由 戰鬥場景.js 放）
  NORMALS = scene.children.filter(o => (o.isMesh || o.isInstancedMesh || o.isSprite) && o.name !== 'dust');
  const G = new THREE.Group(); G.visible = false; scene.add(G);
  G.userData.bg = canvasTex(1024, 512, (g, w, h) => {
    const hz = h * 0.74, sky = g.createLinearGradient(0, 0, 0, hz); sky.addColorStop(0, '#12315e'); sky.addColorStop(0.45, '#2a6a9a'); sky.addColorStop(0.8, '#6ab8c8'); sky.addColorStop(1, '#ffd8a0'); g.fillStyle = sky; g.fillRect(0, 0, w, hz);
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${0.3 + Math.random() * 0.6})`; const s = 1 + Math.random() * 1.8; g.fillRect(Math.random() * w, Math.random() * h * 0.42, s, s); }
    const mx = w * 0.3, my = h * 0.3, mg = g.createRadialGradient(mx, my, 20, mx, my, 120); mg.addColorStop(0, 'rgba(255,250,220,.7)'); mg.addColorStop(1, 'rgba(255,250,220,0)'); g.fillStyle = mg; g.fillRect(mx - 120, my - 120, 240, 240); g.fillStyle = '#fffbe4'; g.beginPath(); g.arc(mx, my, 34, 0, 7); g.fill(); g.fillStyle = 'rgba(220,215,190,.6)'; for (const [a, b, r] of [[-10, -8, 7], [12, 6, 9], [-4, 14, 5]]) { g.beginPath(); g.arc(mx + a, my + b, r, 0, 7); g.fill(); }
    for (let k = 0; k < 6; k++) { const cx = Math.random() * w, cy = hz - 20 - Math.random() * 60; for (let i = 0; i < 12; i++) { const x = cx + (Math.random() - 0.5) * 190, y = cy - Math.random() * 26, q = 18 + Math.random() * 28, r = g.createRadialGradient(x, y, 0, x, y, q); r.addColorStop(0, 'rgba(255,240,225,.5)'); r.addColorStop(1, 'rgba(255,240,225,0)'); g.fillStyle = r; g.fillRect(x - q, y - q, q * 2, q * 2); } }
    const sea = g.createLinearGradient(0, hz, 0, h); sea.addColorStop(0, '#2a88a8'); sea.addColorStop(1, '#155a84'); g.fillStyle = sea; g.fillRect(0, hz, w, h - hz);
    for (let i = 0; i < 300; i++) { const k = Math.random(), y = hz + 2 + k * k * (h - hz), near = Math.random() < 0.4; g.fillStyle = `rgba(255,245,210,${0.15 + Math.random() * 0.4})`; g.fillRect(near ? mx + (Math.random() - 0.5) * 120 : Math.random() * w, y, 6 + k * 30, 1 + k * 1.5); }
  });
  const groundT = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#8a7a70'; g.fillRect(0, 0, w, h);   // 礁石磚：一圈一圈的魚鱗紋（上下左右都接得起來）
    const s = 64; for (let r = 9; r >= -1; r--) for (let q = -1; q < 9; q++) { const x = (q + (r & 1) / 2) * s, y = r * s, l = 60 + ((q + 8) % 8 * 5 + (r + 8) % 8 * 3) % 11; const gr = g.createRadialGradient(x, y, 6, x, y, s * 0.72); gr.addColorStop(0, `hsl(${22 + (q + 8) % 8 * 2},24%,${l + 8}%)`); gr.addColorStop(1, `hsl(${18 + (q + 8) % 8 * 2},22%,${l - 12}%)`); g.fillStyle = gr; g.strokeStyle = 'rgba(70,50,60,.55)'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, s * 0.7, 0, Math.PI); g.fill(); g.stroke(); }
    for (let i = 0; i < 2400; i++) { g.fillStyle = `rgba(${Math.random() < 0.5 ? '60,40,50' : '255,245,230'},.14)`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } }, 4);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(15, 64), new THREE.MeshLambertMaterial({ map: groundT, emissive: 0x0a1820, emissiveMap: groundT })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; G.add(ground);
  const seaT = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#2a90b0'; g.fillRect(0, 0, w, h); g.lineWidth = 3; for (let i = 0; i < 70; i++) { const x = Math.random() * w, y = Math.random() * h, r = 14 + Math.random() * 34; g.strokeStyle = `rgba(200,245,255,${0.15 + Math.random() * 0.35})`; for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) { g.beginPath(); g.ellipse(x + ox, y + oy, r, r * 0.45, 0, 0.3, 2.9); g.stroke(); } } }, 9);
  const sea = new THREE.Mesh(new THREE.CircleGeometry(70, 48), new THREE.MeshLambertMaterial({ map: seaT, emissive: 0x0a3a50, transparent: true, opacity: 0.78, depthWrite: false })); sea.rotation.x = -Math.PI / 2; sea.position.y = -0.4; sea.renderOrder = 1; G.add(sea);
  const runeT = canvasTex(512, 512, (g, w) => { g.translate(w / 2, w / 2); g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineWidth = 5; g.shadowColor = '#fff'; g.shadowBlur = 12; for (const q of [240, 204, 90]) { g.beginPath(); g.arc(0, 0, q, 0, 7); g.stroke(); }
    for (let i = 0; i < 8; i++) { g.save(); g.rotate(i / 8 * Math.PI * 2); g.beginPath(); g.moveTo(-44, -120); g.bezierCurveTo(-30, -176, 26, -182, 34, -146); g.bezierCurveTo(38, -124, 8, -122, 10, -140); g.stroke(); g.beginPath(); g.arc(0, -222, 7, 0, 7); g.fill(); g.restore(); }
    g.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 26 : 62; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.stroke(); });
  const rune = new THREE.Mesh(new THREE.CircleGeometry(7.5, 64), new THREE.MeshBasicMaterial({ map: runeT, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false })); rune.rotation.x = -Math.PI / 2; rune.position.y = 0.05; rune.renderOrder = 2; G.add(rune);
  const light = new THREE.PointLight(0xa8f0ff, 40, 30); light.position.set(-4, 7, -5); G.add(light);
  const N = 150, ep = new Float32Array(N * 3); for (let i = 0; i < N; i++) ep.set([(Math.random() - 0.5) * 28, Math.random() * 9, (Math.random() - 0.5) * 16 - 3], i * 3);
  const eg = new THREE.BufferGeometry(); eg.setAttribute('position', new THREE.BufferAttribute(ep, 3)); const motes = new THREE.Points(eg, new THREE.PointsMaterial({ map: GLOW, color: 0xc8f6ff, size: 0.2, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); G.add(motes);
  Object.assign(G.userData, { motes, ground, rune, light, sea, seaT });
  import('../資料/戰鬥場景.js').then(T => T.boss({ map: '海岸', G })).catch(e => console.warn('首領戰場', e));
  return G;
}
function bossTick(dt, t) {
  if (!isBoss || !BOSSSET) return;
  const U = BOSSSET.userData, spd = 1 + (phaseN - 1) * 0.6;
  U.seaT.offset.set(t * 0.012 * spd, t * 0.02 * spd); U.sea.position.y += ([0, -0.4, -0.12, 0.07][phaseN] + Math.sin(t * 1.1) * 0.03 - U.sea.position.y) * Math.min(1, dt * 0.9);   // 海水跟著階段漲上來，最後淹到腳踝
  const p = U.motes.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) + dt * (0.3 + (i % 5) * 0.12) * spd; if (y > 9) y = 0; p.setY(i, y); } p.needsUpdate = true;
  U.rune.rotation.z = t * 0.1 * phaseN;
  // 場地跟著階段變：一階海水藍、二階漲潮的深藍紫、三階滿月的銀金光
  const PH = [null, { r: 0x7ce8ff, ro: 0.4, g: 0x0a1820, f: 0x3a7a98, e: 0xc8f6ff, l: 0xa8f0ff }, { r: 0x7a9aff, ro: 0.62, g: 0x0a1238, f: 0x2a4a86, e: 0xa8c8ff, l: 0x8ab0ff }, { r: 0xffeeb0, ro: 0.6, g: 0x2a2818, f: 0x3a5a80, e: 0xfff6d0, l: 0xfff0c0 }][phaseN];
  const L = Math.min(1, dt * 1.5), tc = new THREE.Color();
  U.rune.material.color.lerp(tc.set(PH.r), L); U.rune.material.opacity += (PH.ro + (phaseN > 1 ? Math.sin(t * 4) * 0.12 : 0) - U.rune.material.opacity) * L;
  U.ground.material.emissive.lerp(tc.set(PH.g), L); scene.fog.color.lerp(tc.set(PH.f), L); U.motes.material.color.lerp(tc.set(PH.e), L); U.light.color.lerp(tc.set(PH.l), L);
  U.light.intensity = 36 + Math.sin(t * 2) * 5 + (phaseN - 1) * 14;
  if (bossAura && mon) { bossAura.position.set(mon.position.x, 0, 0); bossAura.children.forEach((s, i) => { const a = t * 1.6 + i; s.position.set(Math.cos(a) * 2, 0.4 + ((t * 1.2 + i * 0.37) % 1) * 4.6, Math.sin(a) * 1.3); s.material.opacity = 0.75 * (1 - ((t * 1.2 + i * 0.37) % 1)); }); }
}
let lastPh = -1, lastTb = -1;
// 2026-12-23 yi：「戰鬥的時候，血條會擋到勇者的頭或身體」→ 把「上方血條底部 ～ 下方答題面板頂部」當成可用區，
// 畫面中心移到這一區的正中央，距離拉到勇者（含跳躍、出招，約 4.2 單位高）整個放得進這一區
function barsBottom() { const R0 = box.getBoundingClientRect(); let b = 0;
  box.querySelectorAll('.bt-bar, .bt-boss').forEach(e => { if (e.offsetParent === null) return; const r = e.getBoundingClientRect(); if (r.height) b = Math.max(b, r.bottom - R0.top); });
  return b ? b + 6 : 0; }
function size() { if (!R) return; const w = box.clientWidth, h = box.clientHeight, pn = box.querySelector('.panel'), P = Math.min(h * 0.6, pn ? pn.offsetHeight : 0); lastPh = pn ? pn.offsetHeight : 0;
  const tb = Math.min(h * 0.35, barsBottom()); lastTb = tb;
  const port = w / h < 1; cam.fov = port ? 56 : 42;   // 手機直拿畫面很窄 → 視角放寬
  const c = (tb + h - P) / 2;   // 可用區中心（離畫面頂端幾 px）
  let F, y; if (c < h / 2) { F = 2 * h - 2 * c; y = F - h; } else { F = 2 * c; y = 0; }
  R.setSize(w, h, false); cam.aspect = w / F; cam.setViewOffset(w, F, 0, y, w, h); cam.updateProjectionMatrix();
  const band = Math.max(80, h - P - tb), tn = Math.tan(cam.fov * Math.PI / 360), needV = 4.2 * F / (band * 2 * tn);
  const needH = port ? 5.2 / (tn * cam.aspect) : 0, near = h < 520 ? 13.5 : 12.4;
  cam.userData.base = new THREE.Vector3(0, 2.6, Math.min(30, Math.max(port ? 19.6 : near, needH, needV))); }

function fit(gl, height, rotY) {
  const m = gl.scene;
  // 模型每場戰鬥重複使用：先把骨架還原成第一次載入的姿勢、清掉蒙皮包圍盒，再量尺寸（上一場的逃跑／衝刺姿勢會讓整隻偏掉、身體被裁掉只剩劍）
  m.traverse(o => { if (o.isBone) { const r = o.userData.rest ||= { p: o.position.clone(), q: o.quaternion.clone(), s: o.scale.clone() }; o.position.copy(r.p); o.quaternion.copy(r.q); o.scale.copy(r.s); }
    if (o.isSkinnedMesh) { o.boundingBox = null; o.boundingSphere = null; } });
  m.removeFromParent();   // 還掛在上一場的群組上的話，量出來的包圍盒是世界座標，會整隻偏到上一場的位置
  m.scale.setScalar(1); m.position.set(0, 0, 0); m.rotation.set(0, rotY, 0); m.updateMatrixWorld(true);
  let bb = new THREE.Box3().setFromObject(m); m.scale.setScalar(height / bb.getSize(new THREE.Vector3()).y); m.updateMatrixWorld(true);
  bb = new THREE.Box3().setFromObject(m); const c = bb.getCenter(new THREE.Vector3()); m.position.set(-c.x, -bb.min.y, -c.z);
  m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  const g = new THREE.Group(); g.add(m); return g;
}
const charCache = {};
const loadChar = f => charCache[f] ||= new Promise((ok, no) => loader.load(`../模型/角色/${f.split('/').map(encodeURIComponent).join('/')}.glb`, ok, undefined, no));
// v289：魔物 Tripo 骨架動作（預設動作名 → 待機／走路／攻擊／受擊／倒下）；沒有的動作照舊用程式演
const CLIPK = [['idle', /idle/], ['walk', /walk|march/], ['attack', /box|slash|punch|attack/], ['hit', /hit|hurt/], ['die', /fall|defeat|die/]];
function monClips(cl) { const o = {}; for (const c of cl || []) for (const [k, re] of CLIPK) if (!o[k] && re.test(c.name)) { o[k] = c; break; } if (!o.walk && !o.idle && cl?.[0]) o.walk = cl[0]; return o; }
function monClip(k) { const U = mon?.userData, a = U?.acts?.[k]; if (!a || U.oneT > 1e8) return; a.reset(); a.setEffectiveWeight(1); a.fadeIn(0.08).play(); U.oneT = k === 'die' ? 1e9 : a.getClip().duration * 0.9; U.oneA = a; }
const clone = gl => gl;   // 同一時間只有一場戰鬥，直接重複使用同一份模型

// 6 位勇者各自的 3 招必殺（2026-12-24）：演出都在 資料/勇者必殺.js，這裡只把舞台的工具交過去
const SP = { attachClip, loadChar: f => loadChar(f), fxSprite, fxPlane, get scene() { return scene; }, get FX() { return FX; }, tween, wait: ms => wait(ms), fly, spark, ring: flashRing, flash: screenFlash, center: (o, u) => center(o, u), monFront, glow: glowBall, sfx, play, playForm,
  hero: () => hero, mon: () => mon, anim: () => heroAnim, get HX() { return HX; }, dash: d => dashFX(hero, d), hurt: p => hurt(mon, 1, p), stop: ms => hitStop(ms), knock: d => knock(d, 0.3), burn: () => STAGE.burn(), ult: () => sfx('必殺'),
  shake: v => { shake = Math.max(shake, v); }, cam: (aim, push) => { camAim = aim; if (push != null) camPush = push; },
  dim() { const d = document.createElement('div'), r = cv.getBoundingClientRect(); d.style.cssText = `position:fixed;pointer-events:none;opacity:0;transition:opacity .3s;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;background:radial-gradient(ellipse at 30% 55%,transparent 25%,rgba(4,6,24,.72) 75%)`;
    cv.after(d); requestAnimationFrame(() => d.style.opacity = '1'); return { close() { d.style.opacity = '0'; setTimeout(() => d.remove(), 400); } }; } };
async function makeHero() {
  heroAnim?.mixer.stopAllAction();   // 上一場的動作停掉（模型是同一份）
  const files = ['勇者_動作', '勇者_晨星騎士鎧_動作'];
  let L = {}; try { L = JSON.parse(localStorage.getItem('stardust3d-look')) || {}; } catch {}   // 星落鎮選的勇者
  const f = L.f || files[+(localStorage.getItem('stardust3d-outfit') || 0) % files.length]; LOOK = L;
  const gl = await clone(await loadChar(f).catch(() => loadChar('勇者_動作')));
  // 轉向 +X（面對魔物）：模型正面朝 -Z 的（晨、鬥士的初始外觀）轉 -90°，其他模型正面本來就是 +X
  const g = fit(gl, 2.6, /^(勇者_動作|狂焰鬥士_動作)$/.test(f) ? Math.PI / 2 - Math.PI : 0);
  if (L.tint && f === L.f) applyLook(gl.scene, L.tint);   // 霧嶺皮甲／星君星冠鎧的換色外觀
  addRim(gl.scene);   // 淡淡的輪廓光：暗場景也看得清楚勇者的身形
  const mixer = new THREE.AnimationMixer(gl.scene), act = {}; gl.animations.forEach(c => act[c.name] = mixer.clipAction(c));
  if (!act.slash) act.slash = act[LOOK.clip] || Object.values(act).find(a => !['idle', 'walk', 'run'].includes(a.getClip().name));
  if (act.slash) { act.slash.setLoop(THREE.LoopOnce); act.slash.clampWhenFinished = true; act.slash.timeScale = 1.7; }
  if (act.run) act.run.timeScale = 1.4;
  // 施法蓄力動作（2026-12-22 Tripo 替晨生成，骨架跟所有勇者對齊成同一套）：骨頭名稱全部對得上才掛上
  try { const ex = await loadChar('勇者_施法受擊'), bones = new Set(); gl.scene.traverse(o => o.isBone && bones.add(o.name));
    ex.animations.forEach(c => { if (!act[c.name] && c.tracks.every(t => bones.has(t.name.split('.')[0]))) act[c.name] = mixer.clipAction(c); }); } catch {}
  // 形態專屬招式動作（2026-12-23）：普攻 act.form、必殺 act.formUlt（第 1、2 階骨架＝基本模型，3、4 階＝進階模型，5 階＝天璇模型）
  FS = formSkill(); fsLoad(fsKey('atk')); fsLoad(fsKey('ult')); for (const [key, S] of [['form', FS?.skill], ['formUlt', FS?.ult]]) if (S?.glb) try { const a = attachClip(await loadChar('../形態技能/' + S.glb), gl.scene, mixer); if (a) act[key] = a; } catch {}
  loadSpecials(SP, LOOK.id || 'sword', f, gl.scene, mixer, act);   // 背景載入，不擋戰鬥開始
  window.__FSOK = { kind: FS?.skill?.kind, form: !!act.form, ult: !!act.formUlt };   // 測試用：形態動作有沒有套上
  let hip = null; gl.scene.traverse(o => { if (!hip && o.isBone && /hip|pelvis/i.test(o.name)) hip = o; });   // 動畫自帶根位移（Hip），每幀釘回原地
  const peak = act.slash ? attackPeak(gl.scene, act.slash) : null;
  heroAnim = { mixer, act, cur: null, hip, peak, raise: act.slash ? attackRaise(gl.scene, act.slash, peak) : null }; play('idle', 0);
  if ((!LOOK.id || LOOK.id === 'sword') && !/星君星冠鎧|天璇星神鎧/.test(LOOK.f || '')) holdSword(gl.scene);   // 只有星落勇者要另外掛劍（第 4、5 階鎧甲模型本身就有劍，不再多掛一把）
  return g;
}
// 勇者輪廓光（Fresnel）：越靠近邊緣越亮的淡青白光，只加在勇者和他的劍上；同一份材質只改一次
const RIM_C = new THREE.Color(0xbfe8ff);
function addRim(root) { root.traverse(o => { if (!o.isMesh) return; (Array.isArray(o.material) ? o.material : [o.material]).forEach(mt => {
  if (!mt || mt.userData.rim || !('emissive' in mt)) return; mt.userData.rim = 1;
  mt.onBeforeCompile = sh => { sh.uniforms.uRimC = { value: RIM_C }; sh.fragmentShader = 'uniform vec3 uRimC;\n' + sh.fragmentShader.replace('#include <opaque_fragment>',
    '{ float fr = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 3.0);\n'
    + ' outgoingLight += diffuseColor.rgb * 0.16;\n'   // 補光：臉和暗部不再灰灰的
    + ' float lu = dot(outgoingLight, vec3(0.299, 0.587, 0.114)); outgoingLight = max(mix(vec3(lu), outgoingLight, 1.2), 0.0);\n'   // 顏色更飽和（藍髮、藍圍巾更鮮明）
    + ' outgoingLight += mix(uRimC, diffuseColor.rgb * 2.0, 0.35) * 0.5 * fr; }\n#include <opaque_fragment>'); };
  mt.customProgramCacheKey = () => 'heroRim'; mt.needsUpdate = true; }); }); }
// 待機時抬頭挺胸：原本的待機動作頭太低、看不到臉 → 待機時頭往上抬一點（其他動作時慢慢放回）
let headUpK = 0; const _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _ax = new THREE.Vector3();
function heroHeadUp(dt) { const A = heroAnim; if (!A || !hero) return; if (A.head === undefined) { A.head = null; hero.traverse(o => { if (!A.head && o.isBone && o.name === 'Head') A.head = o; }); }
  const hd = A.head; if (!hd || !hd.parent || (LOOK.id && LOOK.id !== 'sword')) return;
  headUpK += ((A.cur === 'idle' ? 1 : 0) - headUpK) * Math.min(1, dt * 4); if (headUpK < 0.01) return;
  hero.updateMatrixWorld(true); _ax.set(0, 0, 1).applyQuaternion(hero.getWorldQuaternion(_q2)).normalize();
  hd.parent.getWorldQuaternion(_q2); _q1.setFromAxisAngle(_ax, 0.2 * headUpK); _q1.premultiply(_q2.clone().invert()).multiply(_q2); hd.quaternion.premultiply(_q1); }
// 勇者手上的劍：有裝備就拿裝備的劍，沒有就拿星落之劍（模型的劍已拿掉，不掛會變空手揮）
let swordSrc = null, LOOK = {};
function holdSword(root) {
  let hand = null; root.traverse(o => { if (!hand && o.isBone && /^(R_Hand|right.?hand|hand.?r)$/i.test(o.name)) hand = o; }); if (!hand) return;
  let id = '星落之劍'; try { const eq = JSON.parse(localStorage.getItem('stardust3d-shop-v1') || '{}').equipped; if (eq && /劍/.test(eq)) id = eq; } catch {}
  (swordSrc ||= {})[id] ||= new Promise(ok => loader.load(`../模型/武器/遊戲用/${encodeURIComponent(id)}.glb`, gl => ok(gl.scene), undefined, () => ok(null)));
  swordSrc[id].then(src => { if (!src) return;
    const m = src.clone(true); m.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(m), sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3()), k = 1.3 / Math.max(sz.x, sz.y, sz.z);
    m.scale.setScalar(k); m.position.set(-c.x * k, -bb.min.y * k - 1.3 * 0.12, -c.z * k); m.traverse(o => { if (o.isMesh) o.castShadow = true; });
    const wrap = new THREE.Group(); wrap.name = '手上的劍'; wrap.add(m); hand.children.filter(o => o.name === wrap.name).forEach(o => hand.remove(o)); hand.updateMatrixWorld(true); const ws = new THREE.Vector3(); hand.getWorldScale(ws); wrap.scale.set(1 / ws.x, 1 / ws.y, 1 / ws.z); addRim(m); hand.add(wrap); });
}
// 魔物跳躍移動（沒有走路骨架的魔物不再像在冰上滑行）：hops 下、每下有高度、身體前傾
function hopX(obj, to, dur, hops = 2, hgt = 0.45) { const from = obj.position.x, dir = Math.sign(to - from) || 1, b = obj.userData.body;
  return tween(dur, k => { const e = k < 1 ? k * k * (3 - 2 * k) : 1; obj.position.x = from + (to - from) * e; obj.position.y = Math.abs(Math.sin(k * Math.PI * hops)) * hgt;
    if (b) b.rotation.z = -dir * 0.12 * Math.sin(k * Math.PI); }).then(() => { obj.position.y = 0; if (b) b.rotation.z = 0; }); }
// 攻擊動作只播「舉起→出手→收招」那一段：從出手前 WIND 秒開始、加速播放，命中剛好落在出手最快的那一格
const WIND = 0.5, SWING_TS = 2.2, SWING_MS = Math.round(WIND / SWING_TS * 1000);
function attackPeak(root, action) {   // 找出攻擊動作裡右手移動最快的時間點＝出手瞬間（每位勇者的動作節奏不同，自動量）
  let hand = null; root.traverse(o => { if (!hand && o.isBone && /^R_?Hand$/i.test(o.name)) hand = o; });
  if (!hand) root.traverse(o => { if (!hand && o.isBone && /hand/i.test(o.name)) hand = o; });
  const clip = action.getClip(); if (!hand) return Math.min(WIND, clip.duration);
  const mixer = action.getMixer(), v = new THREE.Vector3(), pv = new THREE.Vector3(); let best = 0, bt = WIND;
  action.reset().play(); action.setEffectiveWeight(1);
  for (let t = 0; t <= clip.duration * 0.75; t += 1 / 30) { action.time = t; mixer.update(0); root.updateMatrixWorld(true); hand.getWorldPosition(v);
    if (t > 0) { const d = v.distanceTo(pv); if (d > best) { best = d; bt = t; } } pv.copy(v); }
  if (LOOK.ranged) {   // 遠程（射箭、施法）：出手＝拉弓／蓄勢的快動作結束、手停下來的那一刻（放箭）
    let prev = null; for (let t = bt; t <= clip.duration * 0.75; t += 1 / 30) { action.time = t; mixer.update(0); root.updateMatrixWorld(true); hand.getWorldPosition(v);
      if (prev && v.distanceTo(prev) < best * 0.3) { bt = t; break; } prev = (prev || new THREE.Vector3()).copy(v); } }
  action.stop(); return bt;
}
// 在動作之上把一隻手臂轉成朝天舉（世界座標對準，不管骨頭軸向）：0.3 秒舉起，換動作或下一場就失效
function raiseArm(root, side) {
  let up = null, fore = null, hand = null; root.traverse(o => { if (o.isBone && o.name === side + '_Upperarm') up = o; if (o.isBone && o.name === side + '_Forearm') fore = o; if (o.isBone && o.name === side + '_Hand') hand = o; });
  if (!up || !fore || !hand) return null; const A = heroAnim, a = new THREE.Vector3(), b = new THREE.Vector3(), q = new THREE.Quaternion(), wq = new THREE.Quaternion(), pq = new THREE.Quaternion(); let w = 0;
  const goal = new THREE.Vector3(side === 'L' ? 0.25 : -0.25, 1, 0.2).normalize();
  return dt => { if (A.cur !== 'slash' || heroAnim !== A) { A.post = null; return; } w = Math.min(1, w + dt / 0.3); const e = 1 - (1 - w) ** 3;
    for (const [bn, tip] of [[up, fore], [fore, hand]]) {   // 上臂對準、再把前臂打直
      root.updateMatrixWorld(true); bn.getWorldPosition(a); tip.getWorldPosition(b); const dir = b.sub(a).normalize();
      q.setFromUnitVectors(dir, goal); q.slerp(new THREE.Quaternion(), 1 - e); bn.getWorldQuaternion(wq); bn.parent.getWorldQuaternion(pq);
      bn.quaternion.copy(pq.invert().multiply(q.multiply(wq))); } };
}
function attackRaise(root, action, peak) {   // 出手前「武器舉最高」的那一格：勝利姿勢用（每位勇者自動量）
  let hand = null; root.traverse(o => { if (!hand && o.isBone && /^R_?Hand$/i.test(o.name)) hand = o; });
  if (!hand || peak == null) return peak; const mixer = action.getMixer(), v = new THREE.Vector3(); let best = -1e9, bt = peak;
  action.reset().play(); action.setEffectiveWeight(1);
  for (let t = 0; t <= peak; t += 1 / 30) { action.time = t; mixer.update(0); root.updateMatrixWorld(true); hand.getWorldPosition(v); if (v.y > best) { best = v.y; bt = t; } }
  action.stop(); return bt;
}
// lead：出手前要先播多久（秒）——跳躍斬用：起跳就開始舉劍，落地那一刻剛好砍下去
function play(n, fade = 0.15, lead = 0) { const A = heroAnim; if (!A || !A.act[n]) return; if (A.cur === n && n !== 'slash') return;
  const a = A.act[n].reset(); if (n === 'slash' && A.peak != null) { a.time = Math.max(0, A.peak - (lead ? lead * SWING_TS : WIND)); a.timeScale = SWING_TS; }
  a.fadeIn(fade).play(); if (A.cur && A.cur !== n && A.act[A.cur]) A.act[A.cur].fadeOut(fade); A.cur = n; }

async function makeMon(type) {
  const T = MON[type] || { h: 2.6, col: 0xffffff }, g = new THREE.Group(); g.userData.T = T;
  if (T.glb) {
    const gl = await clone(await loadChar(T.glb)); if (T.cutX != null && !gl.userData.cut) cutPlate(gl, T.cutX); const m = fit(gl, T.h, T.rot ?? 0); g.add(m); g.userData.body = m;
    const mx = new THREE.AnimationMixer(gl.scene), K = monClips(gl.animations); if (K.walk) { const a = mx.clipAction(K.walk); a.timeScale = 0; a.play(); g.userData.walk = a; } if (K.idle) { const a = mx.clipAction(K.idle); a.play(); g.userData.idle = a; } g.userData.mixer = mx;
    g.userData.acts = {}; g.userData.oneT = 0; for (const k of ['attack', 'hit', 'die']) if (K[k]) { const a = mx.clipAction(K[k]); a.setLoop(THREE.LoopOnce); a.clampWhenFinished = true; g.userData.acts[k] = a; }
    g.userData.mats = []; m.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); g.userData.mats.push(o.material); } });   // 每場重新 clone 材質沒關係（很少）
  } else {
    const tex = await new Promise(ok => texL.load(`../模型/晨星草原/怪物/${encodeURIComponent(type)}_待機.webp`, ok, undefined, () => ok(null)));
    if (tex) { tex.colorSpace = THREE.SRGBColorSpace; tex.repeat.set(1 / 6, 1 / 3); }
    const ar = tex ? (tex.image.width / 6) / (tex.image.height / 3) : 1;
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.08, side: THREE.DoubleSide, color: 0xffffff });
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(T.h * ar, T.h), mat); pl.position.y = T.h / 2 + (T.fly || 0);
    // 用剪影當影子投射（看板也有影子）
    pl.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.3 }); pl.castShadow = true;
    g.add(pl); g.userData.plane = pl; g.userData.tex = tex; g.userData.mats = [mat]; g.userData.f = 0;
  }
  const sh = new THREE.Mesh(new THREE.CircleGeometry(T.h * 0.32, 24), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2; sh.position.y = 0.03; sh.scale.x = 1.5; g.add(sh);
  return g;
}

// 刪掉模型 +X 側超過 cutX 的三角形（原始座標，fit 之前）
function cutPlate(gl, cutX) {
  gl.userData.cut = true; gl.scene.updateMatrixWorld(true); const v = new THREE.Vector3();
  gl.scene.traverse(o => { if (!o.isMesh) return;
    const g = o.geometry, p = g.attributes.position, idx = g.index ? g.index.array : [...Array(p.count).keys()], keep = [];
    const wx = i => v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).x;
    for (let i = 0; i < idx.length; i += 3) { const a = idx[i], b = idx[i + 1], c = idx[i + 2]; if ((wx(a) + wx(b) + wx(c)) / 3 <= cutX) keep.push(a, b, c); }
    g.setIndex(keep); });
}
// ── 特效 ──
function spark(pos, col, n = 18, spd = 6, sz = 0.5, life = 0.6) {
  for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color: col, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    s.position.copy(pos).add(new THREE.Vector3((Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.3)); s.scale.setScalar(sz * (0.45 + Math.random() * 0.8)); scene.add(s);   // 起點散開、顆粒小一點：火花，不是一團白光
    const v = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.2, Math.random() - 0.5).normalize().multiplyScalar(spd * (0.4 + Math.random()));
    FX.push({ o: s, v, life, max: life, g: -6 }); }
}
function flashRing(pos, col, r = 3) {
  const m = new THREE.Mesh(new THREE.RingGeometry(0.36, 0.45, 48), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));   // 細細一圈衝擊波，不再是一整團光球蓋住角色
  m.position.copy(pos); m.lookAt(cam.position); scene.add(m); FX.push({ o: m, life: 0.4, max: 0.4, upd: k => { m.scale.setScalar(1 + k * r * 3); m.material.opacity = 0.8 * (1 - k) ** 1.5; } });
}
// 從 a 飛到 b 的物體；到達時 onHit
function fly(obj, a, b, dur, onHit, arc = 0, spin = 0) {
  obj.position.copy(a); scene.add(obj);
  return new Promise(res => FX.push({ o: obj, life: dur, max: dur, path: { a: a.clone(), b: b.clone(), arc }, spin, trail: obj.userData.trail, end: () => { onHit?.(); res(); } }));
}
function glowBall(col, s = 1.2) { const s1 = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color: col, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); s1.scale.setScalar(s); s1.userData.trail = col; return s1; }
function crescent(col, r = 1.6) {   // 劍氣：新月形
  const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.16, 8, 40, Math.PI * 0.9), new THREE.MeshBasicMaterial({ color: col, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  m.rotation.z = -Math.PI * 0.45; const g = new THREE.Group(); g.add(m);
  const halo = glowBall(col, r * 2.2); halo.material.opacity = 0.45; g.add(halo); g.userData.trail = col; return g;
}
function blade(col) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 0.12), new THREE.MeshBasicMaterial({ color: col, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  const g = new THREE.Group(); g.add(m); const h = glowBall(col, 1.1); g.add(h); g.userData.trail = col; return g;
}

// 受擊：白閃＋後退
// ── 戰鬥音效（2026-12-22，ElevenLabs 生成）：跑步、拔劍、揮劍、命中、放箭、施法、受擊、必殺 ──
const SFX_DIR = '../音效/戰鬥/', SFX_VOL = { 跑步: 0.45, 拔劍: 0.5, 揮劍: 0.5, 命中: 0.55, 放箭: 0.5, 魔法: 0.5, 受擊: 0.6, 必殺: 0.6 };
let sfxAC = null; const sfxBuf = {}, sfxLast = {}, sfxOff = {};
function sfxInit() { if (sfxAC) return; try { sfxAC = new AudioContext(); } catch { return; }
  Object.keys(SFX_VOL).forEach(n => fetch(SFX_DIR + encodeURIComponent(n) + '.mp3').then(r => r.ok ? r.arrayBuffer() : null).then(b => b && sfxAC.decodeAudioData(b)).then(a => { if (!a) return; const c = a.getChannelData(0); let i = 0; while (i < c.length && Math.abs(c[i]) < 0.02) i++; sfxOff[n] = Math.max(0, i / a.sampleRate - 0.01); sfxBuf[n] = a; }).catch(() => {})); }   // 跳過開頭空白，聲音才會跟畫面同步
function sfx(n, vol = 1, rate = 1) {   // 沒載到就安靜略過；同一個音 60 毫秒內不重疊（千刃嵐、連發命中不會爆音）
  sfxInit(); if (!sfxAC || !sfxBuf[n] || localStorage.getItem('starfall3d-muted') === '1') return null;
  const now = performance.now(); if (now - (sfxLast[n] || 0) < 60) return null; sfxLast[n] = now;
  if (sfxAC.state === 'suspended') sfxAC.resume();
  const src = sfxAC.createBufferSource(), g = sfxAC.createGain(); src.buffer = sfxBuf[n]; src.playbackRate.value = rate * (0.95 + Math.random() * 0.1);
  g.gain.value = SFX_VOL[n] * vol; src.connect(g).connect(sfxAC.destination); src.start(0, sfxOff[n] || 0); return { src, g };
}
// 形態專屬音效（2026-12-23 ElevenLabs，模型房間）：音樂/音效/{id}_t{N}_atk／_ult.mp3；沒載到就照舊用共用音效
const fsBuf = {};
const fsKey = k => { const m = /^([a-z]+)_t(\d)/.exec(FS?.skill?.glb || FS?.ult?.glb || ''); return m ? `${m[1]}_t${m[2]}_${k}` : null; };
function fsLoad(n) { if (!n || n in fsBuf) return; fsBuf[n] = null; sfxInit(); if (!sfxAC) return;
  fetch('../音樂/音效/' + n + '.mp3').then(r => r.ok ? r.arrayBuffer() : null).then(b => b && sfxAC.decodeAudioData(b)).then(a => { if (a) fsBuf[n] = a; }).catch(() => {}); }
function fsPlay(n, vol = 0.75) { const b = n && fsBuf[n]; if (!b || !sfxAC || localStorage.getItem('starfall3d-muted') === '1') return false;
  if (sfxAC.state === 'suspended') sfxAC.resume(); const src = sfxAC.createBufferSource(), g = sfxAC.createGain(); src.buffer = b; src.playbackRate.value = 0.95 + Math.random() * 0.1;
  g.gain.value = vol; src.connect(g).connect(sfxAC.destination); src.start(); return true; }
sfxInit();   // 一載入就先把音效準備好，第一次衝刺就有聲音
function sfxStop(h, fade = 0.12) { if (!h) return; try { h.g.gain.setTargetAtTime(0, sfxAC.currentTime, fade / 3); h.src.stop(sfxAC.currentTime + fade); } catch {} }
function hurt(target, dir, power = 1) {   // power：1 一般、1.6 重擊（撲擊、飛撲）
  const mats = target === hero ? [] : target.userData.mats || [];
  if (target === hero) sfx('受擊', Math.min(1.3, power)); else sfx('命中', power);
  mats.forEach(m => m.color?.setRGB(4, 4, 4)); setTimeout(() => mats.forEach(m => m.color?.setRGB(1, 1, 1)), 110);
  if (target === hero) {
    // 真正的受擊動作（2026-12-22 Tripo hit_to_body_01，6 位勇者共用）：被打中縮身→回彈→站穩，播完回待機；施法、攻擊中不打斷
    { const A = heroAnim, ha = A?.act.hurt; if (ha && !hero.userData.busy && A.cur !== 'cast') {
      ha.reset(); ha.setLoop(THREE.LoopOnce); ha.clampWhenFinished = true; ha.time = 0.15; ha.timeScale = 1.25; ha.fadeIn(0.05).play();
      if (A.cur && A.cur !== 'hurt') A.act[A.cur]?.fadeOut(0.05); A.cur = 'hurt';
      clearTimeout(A.hurtT); A.hurtT = setTimeout(() => { if (A.cur === 'hurt') play('idle', 0.25); }, 900); } }
    // 受擊動作：瞬間被打得後仰、身體一縮，再搖晃著站穩
    const sy = hero.userData.sy ??= hero.scale.y, sx = hero.userData.sx ??= hero.scale.x, lean = 0.42 * power;
    if (!hero.userData.busy) FX.push({ o: null, life: 0.7, max: 0.7, upd: k => {
        const a = k < 0.12 ? k / 0.12 : Math.exp(-(k - 0.12) * 7) * Math.cos((k - 0.12) * 16);   // 快速後仰→回彈小晃
        hero.rotation.z = lean * a; const q = k < 0.12 ? k / 0.12 : Math.max(0, 1 - (k - 0.12) * 3.5);
        hero.scale.set(sx * (1 + 0.06 * q), sy * (1 - 0.1 * q), hero.scale.z); },
      end: () => { hero.rotation.z = 0; hero.scale.set(sx, sy, hero.scale.z); } });
    hero.traverse(o => { if (o.isMesh && o.material.emissive) { o.material.emissive.setRGB(0.55, 0.06, 0.06); setTimeout(() => o.material.emissive.setRGB(0, 0, 0), 120); } });
    // 命中點：白色衝擊星＋碎光
    const at = center(hero, 1.0).add(new THREE.Vector3(0.45, 0, 0.5));
    const st = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    st.position.copy(at); scene.add(st); FX.push({ o: st, life: 0.22, max: 0.22, upd: k => { st.scale.setScalar(0.35 + k * 1.5 * power); st.material.opacity = 0.8 * (1 - k); } });
    spark(at, 0xffffff, Math.round(10 * power), 6, 0.5, 0.35);
    hitStop(Math.round(55 * power));
  } else if (target === mon && !mon.userData.busy) { monClip('hit');   // 魔物受擊：被打得往後一退、身體一扁，再彈回原位
    const m = mon, hx = m.userData.home ?? m.position.x, kb = 0.38 * power;
    FX.push({ o: null, life: 0.42, max: 0.42, upd: k => { if (m.userData.busy || m.userData.knock) return; const a = k < 0.15 ? k / 0.15 : Math.exp(-(k - 0.15) * 6) * Math.cos((k - 0.15) * 12);
        m.position.x = hx + kb * a; const q = Math.max(0, a); m.scale.set(1 + 0.08 * q, 1 - 0.12 * q, 1 + 0.08 * q); },
      end: () => { if (!m.userData.busy) { if (!m.userData.knock) m.position.x = hx; m.scale.setScalar(1); } } });
  }
  target.userData.kb = 0.5 * dir * (target === hero ? power * 1.3 : 1); shake = Math.max(shake, 0.35 * power);
}
// 近身攻擊的落點：讓魔物身體最前端正好撞上勇者的身體（各隻體型不同，量實際模型）
function contactX(gap = 0) { if (!mon || !hero) return HX + 2; const sx = mon.scale.x; mon.scale.setScalar(1); mon.updateMatrixWorld(true);
  const bb = new THREE.Box3(), tb = new THREE.Box3();   // 只量身體，不算腳下那片扁扁的影子
  mon.traverse(o => { if ((o.isMesh || o.isSprite) && o.visible) { tb.setFromObject(o); if (tb.max.y - tb.min.y > 0.15) bb.union(tb); } });
  mon.scale.setScalar(sx); if (bb.isEmpty()) return HX + 2; const off = bb.min.x - mon.position.x;
  return Math.max(HX + 0.7, HX + 0.25 + gap - off); }
const wait = ms => new Promise(r => setTimeout(r, ms));
// 古樹守衛用：從地面竄出的樹根（尖錐，長出來再縮回）、葉子、葉子爆散
function rootSpike(pos, hgt, col, bend = false) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(0.22, hgt, 6), new THREE.MeshLambertMaterial({ color: col, flatShading: true, emissive: 0x0a2a06 }));
  m.geometry.translate(0, hgt / 2, 0); m.position.copy(pos); m.rotation.z = bend ? (pos.x > HX ? 0.5 : -0.5) : (Math.random() - 0.5) * 0.4; m.rotation.x = (Math.random() - 0.5) * 0.3; m.scale.y = 0.01; scene.add(m);
  spark(pos.clone().setY(0.1), 0x8a6a3a, 5, 2.5, 0.4, 0.4);
  FX.push({ o: m, life: 1.1, max: 1.1, upd: k => { m.scale.y = k < 0.2 ? k / 0.2 : k > 0.75 ? Math.max(0.01, (1 - k) / 0.25) : 1; } });
}
function leafMesh() { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.11), new THREE.MeshBasicMaterial({ color: [0xffffff, 0xd8f8ff, 0x8ae0ff, 0x5ab8f0][Math.random() * 4 | 0], side: THREE.DoubleSide, transparent: true })); return m; }   // 風鳴山谷：葉子換成嵐羽（白藍色羽毛）
function leafBurst(pos, n = 30, spd = 6) { for (let i = 0; i < n; i++) { const m = leafMesh(); m.position.copy(pos); scene.add(m);
  FX.push({ o: m, v: new THREE.Vector3((Math.random() - 0.5) * spd, Math.random() * spd * 0.6, (Math.random() - 0.5) * spd * 0.5), g: -3, life: 1.2, max: 1.2, upd: k => { m.rotation.x += 0.2; m.rotation.y += 0.15; } }); } }

let slow = 1; let freezeUntil = 0; const hitStop = ms => { freezeUntil = performance.now() + ms; };   // 命中瞬間停格，打擊感
// ── 第二階段速度感（2026-12-22）──
// 法師：化成光點瞬間移動（縮成一條光→出現在新位置）
async function blink(toX, col) { const h = hero, sy = h.userData.sy ??= h.scale.y, sx = h.userData.sx ??= h.scale.x;
  sfx('魔法', 0.45, 1.8); spark(center(h, 1.2), col, 18, 5, 0.4, 0.35); flashRing(new THREE.Vector3(h.position.x, 0.1, 0), col, 1.6);
  await tween(0.08, k => h.scale.set(sx * (1 - 0.9 * k), sy * (1 + 0.6 * k), sx * (1 - 0.9 * k)));
  const x0 = h.position.x; for (let i = 1; i <= 5; i++) spark(new THREE.Vector3(x0 + (toX - x0) * i / 5, 1.2, 0), col, 3, 1.5, 0.35, 0.3);   // 一路留下光點
  h.position.x = toX; spark(center(h, 1.2), col, 20, 5, 0.45, 0.4); flashRing(new THREE.Vector3(toX, 0.1, 0), col, 1.8);
  await tween(0.1, k => h.scale.set(sx * (0.1 + 0.9 * k), sy * (1.6 - 0.6 * k), sx * (0.1 + 0.9 * k))); h.scale.set(sx, sy, sx); }
// 弓手：後空翻似的一跳拉開距離（dir -1 往後、+1 回原位）
async function hop(toX, dur, hgt, dir) { const h = hero, x0 = h.position.x; let acc = 0;
  await tween(dur, k => { h.position.x = x0 + (toX - x0) * (1 - (1 - k) ** 2); h.position.y = Math.sin(k * Math.PI) * hgt; h.rotation.z = 0.3 * dir * Math.sin(k * Math.PI); if (++acc % 2 === 0) dashFX(h, dir); });
  h.position.y = 0; h.rotation.z = 0; spark(new THREE.Vector3(toX, 0.15, 0), 0xd9c9a0, 12, 3, 0.4, 0.35); }
// 重擊把魔物打退：往後滑、身體後仰，再走回站位
function knock(dist = 1, tilt = 0.25) { if (!mon || mon.userData.busy) return; const m = mon, hx = m.userData.home ?? MX; m.userData.knock = (m.userData.knock || 0) + 1;   // 擊退期間由這裡接手位置（一般受擊小退讓位）
  FX.push({ o: null, life: 0.75, max: 0.75, upd: k => { const a = k < 0.18 ? 1 - (1 - k / 0.18) ** 2 : 1 - ((k - 0.18) / 0.82) ** 2 * (3 - 2 * (k - 0.18) / 0.82);
      if (m.userData.busy) return; m.position.x = hx + dist * a; m.rotation.z = -tilt * a; spark && k < 0.18 && Math.random() < 0.6 && spark(new THREE.Vector3(m.position.x - 0.6, 0.12, (Math.random() - 0.5)), 0xd9c9a0, 2, 2, 0.35, 0.3); },
    end: () => { m.userData.knock--; m.rotation.z = 0; if (!m.userData.busy) m.position.x = hx; } }); }
function tween(dur, upd) { return new Promise(res => FX.push({ o: null, life: dur, max: dur, upd, end: res })); }
// 衝刺特效：身後速度線、腳下揚塵、身體殘影
function dashFX(o, dir = 1) {
  const x = o.position.x;
  for (let i = 0; i < 2; i++) { const L = 1.2 + Math.random() * 1.6;
    const ln = new THREE.Mesh(new THREE.BoxGeometry(L, 0.035, 0.035), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
    ln.position.set(x - dir * (0.6 + L / 2), 0.3 + Math.random() * 2.1, (Math.random() - 0.5) * 1.6); scene.add(ln);
    FX.push({ o: ln, v: new THREE.Vector3(-dir * 9, 0, 0), life: 0.22, max: 0.22 }); }
  const d = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color: 0xb8a77e, transparent: true, opacity: 0.55, depthWrite: false }));
  d.position.set(x - dir * 0.3, 0.25, (Math.random() - 0.5) * 0.6); d.scale.setScalar(0.7 + Math.random() * 0.5); scene.add(d);
  FX.push({ o: d, v: new THREE.Vector3(-dir * (1 + Math.random() * 2), 0.8 + Math.random(), (Math.random() - 0.5) * 1.5), life: 0.45, max: 0.45, grow: 0.25 });
  const gh = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color: 0x4a90c8, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false }));
  gh.position.set(x - dir * 1.1, 1.3, -0.3); gh.scale.set(1.6, 2.4, 1); scene.add(gh);
  FX.push({ o: gh, life: 0.18, max: 0.18, upd: k => { gh.material.opacity = 0.22 * (1 - k); gh.scale.x = 2.2 + k * 1.5; } });
}
function moveX(obj, to, dur) { const from = obj.position.x; return new Promise(res => FX.push({ o: null, life: dur, max: dur, upd: k => { obj.position.x = from + (to - from) * (1 - (1 - k) ** 2); }, end: res })); }
// 魔物身體最靠近勇者那一側的 X（各隻體型不同，量實際模型）
function monFront() { if (!mon) return MX - 2; const sx = mon.scale.x; mon.scale.setScalar(1); mon.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(mon); mon.scale.setScalar(sx); return Math.min(MX - 1.2, Math.max(HX + 2, bb.min.x + 0.35)); }
const center = (o, up = 1.3) => o.position.clone().add(new THREE.Vector3(0, up, 0));

const _hipV = new THREE.Vector3();
function loop() {
  if (!running) return; requestAnimationFrame(loop);
  const dt = performance.now() < freezeUntil ? (clock.getDelta(), 0) : Math.min(clock.getDelta(), 0.05) * slow, t = clock.elapsedTime;   // slow：擊破慢動作
  const pn = box.querySelector('.panel'); if ((pn && pn.offsetHeight !== lastPh) || ((t * 4 | 0) !== (t * 4 - dt * 4 | 0) && Math.abs(Math.min(box.clientHeight * 0.35, barsBottom()) - lastTb) > 4)) size();   // 面板或血條高度變了就重算（血條每 0.25 秒檢查一次）
  if (mon?.userData.walk) { const v = Math.abs(mon.position.x - (mon.userData.lx ?? mon.position.x)) / Math.max(dt, 1e-3); mon.userData.lx = mon.position.x;
    const w = mon.userData.walk; w.timeScale += (Math.min(2.2, v * 0.45) - w.timeScale) * Math.min(1, dt * 10); }
  if (mon?.userData.acts) { const U = mon.userData; if (U.oneT > 0 && U.oneT < 1e8) { U.oneT -= dt; if (U.oneT <= 0) U.oneA?.fadeOut(0.25); }   // v289：一次性動作播完再回待機／走路
    const one = U.oneT > 0 ? 1 : 0, ww = U.idle ? Math.min(1, U.walk?.timeScale || 0) : 1; U.walk?.setEffectiveWeight((1 - one) * ww); U.idle?.setEffectiveWeight((1 - one) * (1 - ww)); }   // 不動就不踏步（不再原地太空漫步）
  heroAnim?.mixer.update(dt); heroAnim?.post?.(dt); mon?.userData.mixer?.update(dt);
  heroHeadUp(dt);
  if (heroAnim?.hip && hero) { const h = heroAnim.hip; hero.updateMatrixWorld(true); const w = h.getWorldPosition(_hipV); w.x = hero.position.x; w.z = hero.position.z; h.position.copy(h.parent.worldToLocal(w)); }   // 身體不會自己衝到前面再彈回
  if (mon?.userData.tex) { mon.userData.f += dt * 12; const f = Math.floor(mon.userData.f) % 18; mon.userData.tex.offset.set((f % 6) / 6, 1 - (Math.floor(f / 6) + 1) / 3); }
  if (mon?.userData.body && (!mon.userData.mixer?._actions.length || (mon.userData.walk && !mon.userData.idle)) && !mon.userData.busy) idleMove(mon, t);   // 沒骨架的 3D 魔物：各自的待機個性
  if (mon?.userData.plane) { const T = mon.userData.T; mon.userData.plane.position.y = T.h / 2 + (T.fly || 0) + (T.fly ? Math.sin(t * 2.4) * 0.2 : 0); }
  for (const o of [hero, mon]) { if (!o) continue;
    if (o.userData.kb) { o.position.x += o.userData.kb * dt * 10; o.userData.kb *= Math.pow(0.8, dt * 60); if (Math.abs(o.userData.kb) < 0.01) o.userData.kb = 0; }
    else if (!o.userData.busy && o.userData.home != null) o.position.x += (o.userData.home - o.position.x) * Math.min(1, dt * 4); }   // 被打退後慢慢走回原位
  for (let i = FX.length - 1; i >= 0; i--) { const p = FX[i]; p.life -= dt; const k = 1 - Math.max(0, p.life) / p.max;
    if (p.path) { const { a, b, arc } = p.path; p.o.position.lerpVectors(a, b, k); p.o.position.y += Math.sin(k * Math.PI) * arc;
      if (p.spin) p.o.rotation.z += p.spin * dt;
      if (p.trail && Math.random() < 0.8) spark(p.o.position, p.trail, 1, 1, 0.5, 0.35); }
    else if (p.v) { p.o.position.addScaledVector(p.v, dt); p.v.y += (p.g || 0) * dt; p.o.material.opacity = (p.op ?? 1) * (1 - k); if (p.grow) { p.o.userData.s0 ??= p.o.scale.x; p.o.scale.setScalar(p.o.userData.s0 * (1 + k * p.grow * 4)); } }
    else if (p.grow) { p.o.scale.setScalar(1 + k * p.grow * 4); p.o.material.opacity = 1 - k; }
    p.upd?.(k);
    if (p.life <= 0) { if (p.o) { scene.remove(p.o); } FX.splice(i, 1); p.end?.(); } }
  scene.getObjectByName('dust').rotation.y = t * 0.02; bossTick(dt, t);
  // 鏡頭：側面、跟著戰況微推、受擊震動
  const base = cam.userData.base || new THREE.Vector3(0, 2.6, 13.5);
  camX += (camAim - camX) * Math.min(1, dt * 7); camHold += (camHoldT - camHold) * Math.min(1, dt * 2.2);
  cam.position.set(base.x + camX + Math.sin(t * 0.3) * 0.4 + (Math.random() - 0.5) * shake, base.y - camHold * 0.12 + (Math.random() - 0.5) * shake, base.z - camPush - camHold);
  cam.lookAt(camX * 0.8, 1.9 + camHold * 0.1, 0); { const f = dt * 60; shake *= Math.pow(0.86, f); camPush *= Math.pow(0.96, f); }   // 依時間衰減
  if (camOv) { camOv.k = Math.min(1, (camOv.k || 0) + dt * camOv.spd); const e = camOv.k * camOv.k * (3 - 2 * camOv.k);   // 首領對峙等特寫鏡頭
    cam.position.lerp(camOv.pos, e); cam.position.x += (Math.random() - 0.5) * shake; cam.position.y += (Math.random() - 0.5) * shake; cam.lookAt(camOv.look); }
  R.render(scene, cam);
}

// ── 對外 API ──
const STAGE = {
  async open(type, opt = {}) {
    if (!R) init(); R.setPixelRatio(Math.min(window.__AQ?.pr ?? 1.25, 1.25)); size(); FX.forEach(f => f.o?.parent?.remove(f.o)); FX.length = 0; camX = camAim = 0; camHold = camHoldT = 0;   // 跟草原的自動畫質同步
    isBoss = !!opt.boss; phaseN = 1; camOv = null; shake = 0;
    if (isBoss) BOSSSET ||= bossArena();
    NORMALS?.forEach(o => { o.visible = !isBoss; }); if (BOSSSET) BOSSSET.visible = isBoss;
    scene.background = isBoss ? BOSSSET.userData.bg : bgNormal; scene.fog.color.set(isBoss ? 0x3a7a98 : 0x9ad4ea);
    if (bossAura) { scene.remove(bossAura); bossAura = null; }
    if (hero) scene.remove(hero); if (mon) scene.remove(mon);
    const [h, m] = await Promise.all([makeHero().catch(e => { console.warn('3D 勇者載入失敗', e); return new THREE.Group(); }), makeMon(type).catch(() => new THREE.Group())]);
    hero = h; mon = m; hero.position.set(HX, 0, 0); mon.position.set(MX + 4, 0, 0); scene.add(hero, mon);
    hero.userData.home = HX; mon.userData.home = MX; mon.scale.setScalar(1); mon.userData.busy = false; hero.userData.busy = false;
    running = true; clock.getDelta(); loop();
    if (!isBoss) moveX(mon, MX, 0.6);   // 魔物登場（首領由 intro 演出登場）
    await wait(300);
  },
  // 開場鏡頭（遭遇轉場裂開時才呼叫）：先貼近魔物，再慢慢拉回看到雙方；魔物落地揚塵
  introCam() { if (!running || !mon) return; camX = camAim = 3.2; camPush = 3.2; tween(1.0, k => { camAim = 3.2 * (1 - k) * (1 - k); });
    spark(new THREE.Vector3(mon.position.x, 0.2, 0), 0xd9c9a0, 16, 4, 0.6, 0.5); shake = 0.3; },
  // 逃跑演出：勇者轉身、加速衝出畫面左邊（速度線＋揚塵），魔物得意地跳兩下
  async heroFlee() { if (!hero || !running) return; const h = hero, A = heroAnim?.act, r0 = h.rotation.y; h.userData.busy = true;
    await tween(0.18, k => { h.rotation.y = r0 + Math.PI * k; });
    play('run', 0.08); if (A?.run) A.run.timeScale = 2.0; const x0 = h.position.x; let n = 0;
    await tween(0.75, k => { h.position.x = x0 - 12 * k * k; h.position.y = Math.abs(Math.sin(k * Math.PI * 6)) * 0.12; h.rotation.z = 0.15 * Math.min(1, k * 3); if (++n % 2 === 0) dashFX(h, -1); });
    if (mon) { const m = mon; m.userData.busy = true; await tween(0.55, k => { m.position.y = Math.abs(Math.sin(k * Math.PI * 2)) * 0.45; }); m.position.y = 0; m.userData.busy = false; } },
  // 魔物逃走（題目用完）：轉身、蹦蹦跳跳跑出畫面右邊
  async monFlee() { if (!mon || !running) return; const m = mon, r0 = m.rotation.y; m.userData.busy = true;
    await tween(0.2, k => { m.rotation.y = r0 + Math.PI * k; }); const x0 = m.position.x; let n = 0;
    await tween(0.8, k => { m.position.x = x0 + 12 * k * k; m.position.y = Math.abs(Math.sin(k * Math.PI * 5)) * 0.35; if (++n % 2 === 0) dashFX(m, 1); }); },
  close() { running = false; FX.forEach(f => f.o?.parent?.remove(f.o)); FX.length = 0;   /* 戰鬥結束時還在飛的火花、爪痕要一起拿掉，不然會卡在下一場 */ slow = 1; },
  // 畫面座標（給傷害數字用）
  screen(who) { const o = who === 'hero' ? hero : mon; if (!o) return { x: innerWidth / 2, y: innerHeight / 2 };
    const p = center(o, (who === 'hero' ? 2.2 : (o.userData.T?.h || 2.6) * 0.8 + (o.userData.T?.fly || 0))).project(cam), r = cv.getBoundingClientRect();
    return { x: r.left + (p.x + 1) / 2 * r.width, y: r.top + (1 - p.y) / 2 * r.height }; },
  // 一般攻擊：衝過去揮劍
  async slash(onHit, tier = 1) {   // tier：連擊 5+ ＝十字雙斬、8+ ＝三連斬（最後一刀金色衝擊波）
    if (FS?.skill && await formAttack(onHit, tier)) return;   // 形態專屬普攻（法師第 3～5 階…）
    if (LOOK.ranged) {   // 法師、弓手：站在原地施法／射擊，光彈飛過去
      hero.userData.busy = true; const shot = () => sfx(LOOK.id === 'archer' ? '放箭' : '魔法');
      const col = LOOK.color || 0x9ae8ff, arch = LOOK.id === 'archer';
      if (arch) await hop(HX - 1.3, 0.3, 0.9, -1); else await blink(HX + 2.2, col);   // 弓手後跳拉開、法師瞬移逼近
      play('slash', 0.06); await wait(SWING_MS + 40);
      for (let i = 0; i < tier; i++) { const big = i === 2, cc = big ? 0xffd040 : col; if (i) { play('slash', 0.04); await wait(SWING_MS); }
        shot(); await fly(glowBall(cc, big ? 1.9 : 1.3), center(hero, 1.5), center(mon), 0.32, () => { spark(center(mon), cc, big ? 40 : 28, big ? 11 : 8); flashRing(center(mon), cc, big ? 3.4 : 2.2); hurt(mon, 1); onHit?.(); if (big) knock(0.8); shake = big ? 0.8 : 0.5; hitStop(big ? 140 : 80); }); }
      await wait(300); play('idle', 0.2); if (arch) await hop(HX, 0.32, 0.5, 1); else await blink(HX, col); hero.userData.busy = false; return;
    }
    const h = hero, A = heroAnim?.act, toX = monFront() - 1.5;   // 停在魔物身體最前緣前方一步，不穿進身體
    h.userData.busy = true;
    // ① 蓄力：壓低重心、拔劍（2026-12-22 yi：距離近，用跑的不適合 → 改成一躍跳到魔物面前）
    sfx('拔劍'); const sy = h.userData.sy ??= h.scale.y, sx = h.userData.sx ??= h.scale.x;
    await tween(0.14, k => { h.scale.set(sx * (1 + 0.1 * k), sy * (1 - 0.16 * k), sx * (1 + 0.1 * k)); h.position.x = HX - 0.25 * k; });
    // ② 躍起：一個弧線飛到魔物面前，空中就舉劍；殘影＋起跳揚塵，鏡頭跟過去
    camAim = 0.9; camPush = 1.6; spark(new THREE.Vector3(h.position.x, 0.2, 0), 0xd9c9a0, 16, 4, 0.6, 0.4); sfx('揮劍', 0.55, 0.7);
    const JUMP = 0.46, x0 = h.position.x; let acc = 0; play('slash', 0.05, JUMP); h.scale.set(sx, sy, sx);
    await tween(JUMP, k => { const e = 1 - (1 - k) ** 2; h.position.x = x0 + (toX - x0) * e; h.position.y = Math.sin(k * Math.PI) * 1.7;
      h.rotation.z = -0.35 * Math.sin(k * Math.PI); if (++acc % 2 === 0) dashFX(h, 1); if (k > 0.8 && !h.userData.sw) { h.userData.sw = 1; sfx('揮劍'); } });
    // ③ 落地斬：落地揚塵、一刀劈下、命中停格
    h.userData.sw = 0; h.rotation.z = -0.1; h.position.set(toX, 0, 0); spark(new THREE.Vector3(toX, 0.15, 0), 0xd9c9a0, 18, 4, 0.5, 0.45); shake = 0.35;
    const cuts = tier >= 3 ? [0.6, -0.6, 0] : tier === 2 ? [0.6, -0.6] : [0];   // 每一刀在畫面上的斜角
    for (let i = 0; i < cuts.length; i++) { const big = i === 2, col = big ? 0xffd040 : 0xfff2b0;
      if (i) { play('slash', 0.03); await wait(SWING_MS - 90); sfx('揮劍', 1, 1.1); await wait(90); }
      const g = new THREE.Group(); g.position.copy(center(mon)); g.rotation.z = cuts[i]; const c = crescent(col, big ? 2.1 : 1.5); c.rotation.y = Math.PI / 2; g.add(c); scene.add(g);
      FX.push({ o: g, life: big ? 0.4 : 0.28, max: big ? 0.4 : 0.28, upd: k => { c.scale.setScalar(0.6 + k * (big ? 1.6 : 1.2)); c.children[0].material.opacity = 1 - k; } });
      spark(center(mon), big ? 0xffd040 : 0xffe27a, big ? 34 : 20, big ? 12 : 9, 0.4); flashRing(center(mon), big ? 0xffd040 : 0xffe27a, big ? 3.6 : 2.2); hurt(mon, 1); onHit?.(); if (big) knock(0.8); shake = big ? 0.85 : 0.55; hitStop(big ? 150 : 90); }
    await wait(320);
    // ④ 後空翻跳回原位
    play('idle', 0.1); camAim = 0;
    const bx = h.position.x; await tween(0.36, k => { const e = 1 - (1 - k) ** 2; h.position.x = bx + (HX - bx) * e; h.position.y = Math.sin(k * Math.PI) * 1.1; h.rotation.z = Math.sin(k * Math.PI) * 0.25; });
    h.position.set(HX, 0, 0); h.rotation.z = 0; spark(new THREE.Vector3(HX, 0.15, 0), 0xd9c9a0, 8, 2.5, 0.5, 0.35); h.userData.busy = false;
  },
  // 必殺技：0＝裂天斬（巨大劍氣）、1＝千刃嵐（五把光刃連擊）、2＝龍息破（蒼焰洪流＋灼燒）
  formUltName() { return FS?.ult?.name || null; },   // 形態必殺技名稱（戰鬥.js 選招畫面顯示）
  attackName() { return attackName(LOOK.id, FS?.skill?.glb); },   // 一般攻擊的招式名稱
  async skill(i, onHit, hits = 1) {
    if (await playSpecial(SP, LOOK.id || 'sword', i, onHit, hits, FS?.ult)) return;   // 每位勇者自己的必殺（動作還沒載好才往下走舊演出）
    if (FS?.ult && await formUlt(i, onHit, hits)) return;   // 形態必殺技（法師第 2～5 階…）
    // ── 施法蓄力（2026-12-22 yi：「招式要有一段施法時間」）：約 1.3 秒 ──
    // 畫面變暗 → 腳下魔法陣展開旋轉 → 武器高舉、身體浮起 → 四周光點被吸進勇者 → 鏡頭慢慢推近 → 慢動作一閃 → 揮出爆發
    const col = [0xffe27a, 0xb0f0ff, 0x4aa8ff][i], h = hero, A = heroAnim, V = THREE.Vector3;
    const dim = document.createElement('div'); dim.style.cssText = 'position:fixed;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(ellipse at 30% 55%,transparent 25%,rgba(4,6,24,.72) 75%)';
    { const r = cv.getBoundingClientRect(); Object.assign(dim.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' }); }
    cv.after(dim); requestAnimationFrame(() => dim.style.opacity = '1');
    const ca = A?.act.cast;   // 有施法動作：播「起勢→聚氣」那一段（動作的 0.7～2.25 秒）然後停在聚氣姿勢；沒有就定格舉武器
    if (ca) { ca.reset(); ca.setLoop(THREE.LoopOnce); ca.clampWhenFinished = true; ca.time = 0.7; ca.timeScale = 1.45; ca.fadeIn(0.15).play(); if (A.cur && A.cur !== 'cast') A.act[A.cur]?.fadeOut(0.15); A.cur = 'cast'; }
    else if (A?.act.slash && A.raise != null) { const a = A.act.slash.reset(); a.time = A.raise; a.timeScale = 0; a.fadeIn(0.15).play(); if (A.cur && A.cur !== 'slash') A.act[A.cur]?.fadeOut(0.15); A.cur = 'slash'; }
    // 魔法陣：外圈、內圈、六芒星、12 顆符文點
    const mc = new THREE.Group(), mm = () => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, side: THREE.DoubleSide });   // depthTest 關掉：法陣才不會被草蓋住
    mc.add(new THREE.Mesh(new THREE.RingGeometry(1.95, 2.08, 64), mm()), new THREE.Mesh(new THREE.RingGeometry(1.32, 1.4, 64), mm()));
    for (const off of [0, Math.PI]) { const pts = [0, 1, 2, 3].map(k => new V(Math.cos(off + k * 2 * Math.PI / 3) * 1.36, Math.sin(off + k * 2 * Math.PI / 3) * 1.36, 0));
      mc.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: col, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false }))); }
    for (let k = 0; k < 12; k++) { const d = new THREE.Mesh(new THREE.CircleGeometry(0.07, 10), mm()), a = k / 12 * Math.PI * 2; d.position.set(Math.cos(a) * 1.68, Math.sin(a) * 1.68, 0); mc.add(d); }
    mc.rotation.x = -Math.PI / 2; mc.position.set(h.position.x, 0.1, 0); mc.scale.setScalar(0.01); mc.renderOrder = 5; mc.traverse(o => o.renderOrder = 5); scene.add(mc);
    const mcMats = []; mc.traverse(o => o.material && mcMats.push(o.material));
    const col2 = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 1.2, 5, 24, 1, true), mm()); col2.material.opacity = 0; col2.material.depthTest = true; col2.position.set(h.position.x, 2.5, 0); scene.add(col2);
    sfx('魔法', 0.9, 0.55); camAim = -0.5; let n = 0;
    await tween(1.1, k => {
      mc.scale.setScalar(0.95 * Math.min(1, k * 3.5) * (1 + 0.04 * Math.sin(k * 40))); mc.rotation.z = k * 4;
      mcMats.forEach(m => m.opacity = 0.55 + 0.4 * Math.sin(k * 30)); col2.material.opacity = 0.18 * Math.min(1, k * 2);
      if (ca && ca.time > 2.25) ca.timeScale = 0;
      h.position.y = 0.35 * Math.min(1, k * 2) + Math.sin(k * 60) * 0.015; camPush = 2.6 * k;
      if (++n % 2 === 0 && k < 0.85) { const a = Math.random() * Math.PI * 2, r = 2.6 + Math.random() * 1.4;
        fly(glowBall(col, 0.35 + Math.random() * 0.3), center(h, 1.4).add(new V(Math.cos(a) * r, (Math.random() - 0.3) * 2.2, Math.sin(a) * r)), center(h, 1.4), 0.32); }
      if (n === 30) sfx('魔法', 0.7, 0.8);
    });
    // 一閃：慢動作、白光、法陣炸開 → 揮出
    flashRing(center(h, 1.4), 0xffffff, 3.2); spark(center(h, 1.4), col, 40, 7, 0.6, 0.7); slow = 0.3; shake = 0.4; await wait(260); slow = 1;
    FX.push({ o: mc, life: 0.35, max: 0.35, upd: k => { mc.scale.setScalar(0.95 * (1 + k * 1.2)); mcMats.forEach(m => m.opacity = 0.9 * (1 - k)); } });
    FX.push({ o: col2, life: 0.35, max: 0.35, upd: k => { col2.material.opacity = 0.3 * (1 - k); col2.scale.set(1 + k * 2, 1, 1 + k * 2); } });
    dim.style.opacity = '0'; setTimeout(() => dim.remove(), 400);
    h.position.y = 0; camAim = 0.6; camPush = 1.8; play('slash', 0.05); await wait(SWING_MS); sfx('必殺');
    const from = center(hero, 1.5), to = center(mon);
    if (i === 0) {
      await fly(crescent(0xffe27a, 2.4), from, to, 0.45, () => { spark(to, 0xffe27a, 50, 10, 0.8); flashRing(to, 0xffffff, 5); hurt(mon, 1); onHit?.(0); knock(1.5, 0.35); shake = 0.7; });
    } else if (i === 1) {
      const ps = [];
      for (let k = 0; k < 5; k++) { const b = blade(0xb0f0ff), a = from.clone().add(new THREE.Vector3(-0.5 + Math.random(), 1.5 + k * 0.5, (Math.random() - 0.5) * 2));
        b.rotation.z = -0.3; ps.push(wait(k * 150).then(() => fly(b, a, to.clone().add(new THREE.Vector3(0, (Math.random() - 0.5), 0)), 0.3, () => { spark(to, 0xb0f0ff, 14, 6); hurt(mon, 1); onHit?.(k); if (k === 4) knock(1.1, 0.3); }))); }
      await Promise.all(ps);
    } else {
      const ps = [];
      for (let k = 0; k < 26; k++) ps.push(wait(k * 35).then(() => fly(glowBall(k % 3 ? 0x4aa8ff : 0xb0e8ff, 1.0 + Math.random()), from, to.clone().add(new THREE.Vector3(0, (Math.random() - 0.5) * 1.2, (Math.random() - 0.5))), 0.4, k === 12 ? () => { hurt(mon, 1); onHit?.(0); knock(1.6, 0.35); flashRing(to, 0x4aa8ff, 5); } : () => spark(to, 0x4aa8ff, 3, 4), 0.6)));
      await Promise.all(ps); STAGE.burn();
    }
    await wait(300); play('idle'); camAim = 0;
  },
  // ── 首領：嵐羽鷹王從天空盤旋俯衝下來（鏡頭特寫→落地衝擊→怒吼→標題）──
  skipIntro() { introSkip?.(); },
  async intro(name, sub) {
    let skipped = false; const skipP = new Promise(r => { introSkip = () => { skipped = true; r(); }; });
    const S = p => Promise.race([p, skipP]);   // 每一步都可以被「跳過」打斷
    const done = () => { if (skipped) { FX.forEach(f => f.o && f.o.parent?.remove(f.o)); FX.length = 0; }
      introSkip = null; camOv = null; mon.userData.busy = false; mon.scale.setScalar(1); mon.position.set(MX, 0, 0); document.querySelectorAll('.boss-card').forEach(c => c.remove()); };
    // v319 星潮鯨皇：礁石旁噴出三道水柱，鯨皇從海裡高高跳起來、翻一圈落下 → 仰頭長鳴 → 標題
    mon.userData.busy = true; mon.position.set(MX + 5, -8, -3); camOv = { pos: new THREE.Vector3(MX - 5, 2.1, 9.6), look: new THREE.Vector3(MX, 3, 0), spd: 0.9 };
    for (let i = 0; i < 3; i++) { await S(wait(230)); if (skipped) return done(); geyser(MX - 1.8 + i * 2, 0xa8f0ff, 0.6, 4 + i, 0.8, -2.4); shake = 0.3; }
    await S(tween(1.05, k => { mon.position.set(MX + 5 * (1 - k), -8 * (1 - k) + Math.sin(k * Math.PI) * 9.5, -3 * (1 - k)); mon.rotation.z = -1.1 * Math.cos(k * Math.PI); }));
    if (skipped) return done(); mon.position.set(MX, 0, 0); mon.rotation.z = 0;
    shake = 1.1; for (let i = 0; i < 3; i++) flashRing(new THREE.Vector3(MX, 0.12, 0), 0x9ae8ff, 2 + i * 1.5); for (const d of [-2.4, 2.4]) geyser(MX + d, 0xd0f6ff, 0.7, 3.2, 0.7, -0.6);
    spark(new THREE.Vector3(MX, 0.2, 0), 0xe0f8ff, 40, 7, 0.8, 0.7);
    const roar = tween(0.9, k => { const e = Math.sin(Math.min(1, k * 1.4) * Math.PI); mon.scale.setScalar(1 + e * 0.12); });
    for (let i = 0; i < 3; i++) setTimeout(() => { if (skipped) return; const r = new THREE.Mesh(new THREE.RingGeometry(0.6, 1.0, 64), new THREE.MeshBasicMaterial({ color: 0x4a90b0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      r.position.copy(center(mon, 3.0)); r.lookAt(cam.position); scene.add(r); FX.push({ o: r, life: 0.7, max: 0.7, grow: 2.6 }); shake = 0.8; }, i * 220);
    leafBurst(center(mon, 3), 40, 7);
    const card = document.createElement('div'); card.className = 'boss-card'; card.innerHTML = `<small>首領</small><b>${name}</b><span>${sub}</span>`; document.body.appendChild(card);
    await S(roar); if (skipped) return done(); await S(wait(1100)); if (skipped) return done(); card.classList.add('out'); setTimeout(() => card.remove(), 600);
    camOv.k = 0; camOv.pos = (cam.userData.base || new THREE.Vector3(0, 2.6, 13.5)).clone(); camOv.look = new THREE.Vector3(0, 1.9, 0); camOv.spd = 1.6;
    await S(wait(650)); done();
  },
  // ── 首領進入下一階段：身上冒出光芒氣場、樹心發亮 ──
  async phase(n) {
    phaseN = n; mon.userData.busy = true;
    camOv = { pos: new THREE.Vector3(MX - 3.6, 2.2, 7.8), look: new THREE.Vector3(MX, 2.6, 0), spd: 2.5 };
    (mon.userData.mats || []).forEach(m => { if (m.emissive) { m.emissive.set(n === 2 ? 0x0c1a40 : 0x2c2810); m.emissiveIntensity = 1; } });
    const col = n === 3 ? 0xffeeb0 : 0x7a9aff;
    if (!bossAura) { bossAura = new THREE.Group(); for (let i = 0; i < 14; i++) bossAura.add(new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color: col, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }))); scene.add(bossAura); }
    bossAura.children.forEach(s => { s.material.color.set(col); s.scale.setScalar(n === 3 ? 1.5 : 1.0); });
    await wait(450);
    for (let i = 0; i < 3; i++) setTimeout(() => { flashRing(center(mon, 2.6), col, 5); shake = 1.0; }, i * 200);
    leafBurst(center(mon, 3), 60, 9); spark(center(mon, 2.4), col, 50, 8, 0.9, 1.1);
    await tween(0.8, k => mon.scale.setScalar(1 + Math.sin(k * Math.PI) * 0.12));
    camOv.k = 0; camOv.pos = (cam.userData.base || new THREE.Vector3(0, 2.6, 13.5)).clone(); camOv.look = new THREE.Vector3(0, 1.9, 0); camOv.spd = 2.2;
    await wait(500); camOv = null; mon.userData.busy = false;
  },
  // ── 首領招式：root 根鬚纏繞（打中後吸回生命）／leaf 落葉迷蹤／smash 巨木重擊 ──
  async bossAttack(kind, onHit) { monClip('attack');
    // v319 星潮鯨皇：spout 噴泉水柱（地上先出現預告圈，三道水柱一道比一道近）／fluke 鯨尾拍浪（跳起來重重拍下，浪花衝過去）／tide 滔天星潮（整片大浪蓋過來）
    mon.userData.busy = true; const x0 = mon.position.x, y0 = mon.position.y;
    if (kind === 'spout') {
      const X = [HX + 3, HX + 1.5, HX]; X.forEach((x, i) => setTimeout(() => aimRing(x, 0x9ae8ff, 0.7, i === 2 ? 1.7 : 1.1), i * 200));
      geyser(x0, 0xd8f8ff, 0.35, 6.5, 0.8, -0.2); await tween(0.68, k => { mon.scale.set(1 + 0.05 * k, 1 - 0.08 * Math.sin(k * Math.PI), 1); mon.rotation.z = -0.16 * k; });
      for (let i = 0; i < 3; i++) { geyser(X[i], 0x9ae8ff, i === 2 ? 1 : 0.65, i === 2 ? 6 : 3.8, 0.75); if (i === 2) { spark(center(hero), 0xb8f0ff, 26, 7); hurt(hero, -1, 1.3); onHit?.(); shake = 0.9; hitStop(70); } else { shake = 0.35; await wait(200); } }
      await tween(0.3, k => { mon.rotation.z = -0.16 * (1 - k); mon.scale.setScalar(1); }); await wait(220);
    } else if (kind === 'fluke') {
      await tween(0.42, k => { mon.position.y = y0 + 2.6 * Math.sin(k * Math.PI / 2); mon.position.x = x0 - 0.8 * k; mon.rotation.z = -0.55 * k; });
      await tween(0.2, k => { mon.position.y = y0 + 2.6 * (1 - k * k); mon.rotation.z = -0.55 + 0.75 * k; });
      shake = 1; const sx = x0 - 1.4; spark(new THREE.Vector3(sx, 0.2, 0), 0xe0f8ff, 30, 7, 0.7, 0.6); flashRing(new THREE.Vector3(sx, 0.12, 0), 0x9ae8ff, 2.6); hitStop(50);
      const wv = waveMesh(3.4); wv.scale.setScalar(0.42); wv.position.set(sx - 0.8, 0, 0.4); scene.add(wv);
      await tween(0.42, k => { wv.position.x = sx - 0.8 + (HX + 0.7 - sx + 0.8) * k; const s = 0.42 + 0.14 * Math.sin(k * Math.PI); wv.scale.set(s, s, s); mon.rotation.z = 0.2 * (1 - k); });
      spark(center(hero, 0.8), 0xb8f0ff, 28, 8); flashRing(center(hero, 0.8), 0x9ae8ff, 2.2); hurt(hero, -1, 1.6); onHit?.(); shake = 0.9; hitStop(60);
      await tween(0.3, k => { wv.position.x = HX + 0.7 - 2.6 * k; wv.scale.y = 0.42 * (1 - k); wv.material.opacity = 0.92 * (1 - k); }); scene.remove(wv); wv.geometry.dispose(); wv.material.dispose();
      await tween(0.3, k => { mon.position.x = x0 - 0.8 * (1 - k); });
    } else {
      await tween(0.6, k => { mon.position.y = y0 + 1.5 * Math.sin(k * Math.PI / 2); mon.rotation.z = -0.22 * k; });
      for (let i = 0; i < 4; i++) setTimeout(() => { flashRing(center(mon, 3), i % 2 ? 0xffeeb0 : 0x9ae8ff, 1.4 + i * 0.6); spark(center(mon, 3), 0xfff6d0, 10, 3, 0.4, 0.5); }, i * 140);
      aimRing(HX, 0xffeeb0, 1.5, 2.2); const wv = waveMesh(9); wv.position.set(x0 + 5, -4, -1.6); scene.add(wv);
      await tween(0.7, k => { wv.position.y = -4 * (1 - k); wv.position.x = x0 + 5 - 1.6 * k; shake = 0.15; });
      const wx = wv.position.x; let hit = false; await tween(0.75, k => { const e = k * k * (3 - 2 * k); wv.position.x = wx + (HX - 1.6 - wx) * e; wv.rotation.z = 0.08 * Math.sin(k * Math.PI); if (Math.random() < 0.35) spark(new THREE.Vector3(wv.position.x - 1.4, 3, Math.random() * 2 - 1), 0xffffff, 4, 3, 0.4, 0.4);
        if (!hit && wv.position.x < HX + 1.6) { hit = true; spark(center(hero), 0xffffff, 34, 9); flashRing(center(hero), 0x9ae8ff, 3); hurt(hero, -1, 1.9); onHit?.(); shake = 1.3; } });
      if (!hit) { hurt(hero, -1, 1.9); onHit?.(); } hitStop(80);
      await tween(0.45, k => { wv.position.x = HX - 1.6 - 3.5 * k; wv.position.y = -4 * k * k; wv.material.opacity = 0.92 * (1 - k); }); scene.remove(wv); wv.geometry.dispose(); wv.material.dispose();
      await tween(0.4, k => { mon.position.y = y0 + 1.5 * (1 - k * k); mon.rotation.z = -0.22 * (1 - k); });
    }
    mon.position.set(x0, y0, 0); mon.rotation.z = 0; mon.scale.setScalar(1); mon.userData.busy = false;
  },
  aura(who, col) { const o = who === 'hero' ? hero : mon; if (!o) return; spark(center(o, 1.1), col, 16, 2.6, 0.45, 0.8); flashRing(center(o, 0.15), col, 0.7); },   // 戰鬥狀態：中招／生效時身上冒光
  burn() { if (!mon) return; const p = center(mon, 0.6); for (let k = 0; k < 4; k++) setTimeout(() => spark(p.clone().add(new THREE.Vector3((Math.random() - 0.5), 0, 0)), 0x4aa8ff, 8, 2.5, 0.6, 0.7), k * 120); },
  // 魔物攻擊：近身撲擊或放飛彈
  async monAttack(onHit) {
    const T = mon.userData.T || {}; monClip('attack');
    // ── 每種魔物自己的招式（2026-12-22）：史萊姆飛撲壓、狼爪連抓、龜震地波、翼獸風刃、算獸晶刺雨、詩魄火球、翼龍音波 ──
    const sty = ATK_STYLE[Object.keys(MON).find(k => MON[k] === T)], home = mon.userData.home ?? MX, b = mon.userData.body, col = T.col || 0xffffff;
    const hitNow = (pw = 1, s = 0.6) => { hurt(hero, -1, pw); onHit?.(); shake = s; };
    const fxMesh = (m, life, upd) => { scene.add(m); FX.push({ o: m, life, max: life, upd }); };
    if (sty === 'bounce') {   // 史萊姆：壓扁蓄力 → 高高跳起 → 壓到勇者身上
      mon.userData.busy = true; const sq = b || mon;
      await tween(0.3, k => { sq.scale.set(1 + 0.25 * k, 1 - 0.3 * k, 1 + 0.25 * k); });
      const x0 = mon.position.x, x1 = HX + 0.9;
      await tween(0.48, k => { const e = k * k * (3 - 2 * k); mon.position.x = x0 + (x1 - x0) * e; mon.position.y = Math.sin(k * Math.PI) * 3.2; sq.scale.set(1 - 0.12 * Math.sin(k * Math.PI), 1 + 0.2 * Math.sin(k * Math.PI), 1 - 0.12 * Math.sin(k * Math.PI)); });
      mon.position.y = 0; sq.scale.set(1.35, 0.62, 1.35); const feet = new THREE.Vector3(HX + 0.4, 0.2, 0);
      spark(feet, col, 34, 6, 0.55, 0.55); spark(feet, 0xffffff, 10, 4, 0.4, 0.35); flashRing(feet, col, 1.1); hitNow(1.6, 0.8);
      await tween(0.18, k => { sq.scale.set(1.35 - 0.35 * k, 0.62 + 0.38 * k, 1.35 - 0.35 * k); }); sq.scale.set(1, 1, 1);
      await hopX(mon, home, 0.55, 2, 0.5); mon.userData.busy = false; return;
    }
    if (sty === 'claw') {   // 狼：壓低 → 一瞬間衝到面前 → 三道爪痕連抓
      mon.userData.busy = true; const x0 = mon.position.x;
      await tween(0.22, k => { mon.position.x = x0 + 0.35 * k; if (b) b.rotation.z = 0.12 * k; }); if (b) b.rotation.z = 0;
      await tween(0.14, k => { mon.position.x = x0 + 0.35 + (contactX() - x0 - 0.35) * k; }); dashFX(mon, 1);
      const hc = center(hero, 1.25);
      for (let i = 0; i < 2; i++) { const g = new THREE.Group(); g.position.copy(hc); g.rotation.z = i ? 0.85 : -0.85; 
        for (let j = -1; j <= 1; j++) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.07, 0.07), new THREE.MeshBasicMaterial({ color: j ? col : 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); m.position.y = j * 0.26; g.add(m); }
        fxMesh(g, 0.32, k => { g.scale.set(Math.min(1, k * 5), 1, 1); g.children.forEach(m => m.material.opacity = k < 0.4 ? 1 : (1 - k) / 0.6); });
        spark(hc, col, 14, 5, 0.4, 0.35); if (i) hitNow(1.3); else { hurt(hero, -1, 0.6); shake = 0.3; } await wait(140); }
      await wait(150); await hopX(mon, home, 0.45, 2, 0.3); mon.userData.busy = false; return;
    }
    if (sty === 'quake') {   // 岩甲龜：前腳抬起 → 重重踩下 → 地面衝擊波一路推到勇者腳下
      mon.userData.busy = true; const tilt = b || mon;
      await tween(0.4, k => { tilt.rotation.z = 0.32 * Math.sin(k * Math.PI / 2); mon.position.y = 0.35 * k; });
      await tween(0.1, k => { tilt.rotation.z = 0.32 * (1 - k); mon.position.y = 0.35 * (1 - k); }); tilt.rotation.z = 0; mon.position.y = 0; shake = 0.5;
      const x0 = mon.position.x - 0.8, ring = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.85, 40), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.set(x0, 0.06, 0); spark(new THREE.Vector3(x0, 0.2, 0), 0xd9c9a0, 16, 4, 0.6, 0.5);
      let lastX = x0; fxMesh(ring, 0.42, k => { const x = x0 + (HX - x0) * k; ring.position.x = x; ring.scale.setScalar(1 + k * 1.6); ring.material.opacity = 0.9 * (1 - k * 0.5);
        if (lastX - x > 0.7) { lastX = x; spark(new THREE.Vector3(x, 0.15, 0), 0xb89a70, 5, 3.5, 0.45, 0.45); } });
      await wait(420); spark(center(hero, 0.4), col, 26, 6); flashRing(new THREE.Vector3(HX, 0.3, 0), col, 1); hitNow(1.5, 0.9);
      await wait(200); mon.userData.busy = false; return;
    }
    const from = center(mon, T.h * 0.55 + (T.fly || 0)), to = center(hero, 1.3);
    if (sty === 'gust') {   // 疾風翼獸：振翅 → 三道旋轉風刃，上下錯開飛來
      mon.userData.kb = 0.15; const y0 = mon.position.y; await tween(0.3, k => { mon.position.y = y0 + Math.sin(k * Math.PI * 3) * 0.25; }); mon.position.y = y0;
      const ps = []; for (let i = 0; i < 3; i++) ps.push(wait(i * 120).then(() => { const c = crescent(col, 0.62);
        return fly(c, from, to, 0.38, () => { spark(to, col, 12, 5, 0.4, 0.35); if (i === 2) hitNow(1.1); }, (i - 1) * 1.1, 14); }));
      await Promise.all(ps); return;
    }
    if (sty === 'shard') {   // 裂晶算獸：頭頂浮出 5 根晶刺 → 一根一根射過來
      mon.userData.kb = 0.15; const top = center(mon, T.h + 0.6), sh = [];
      for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.2), new THREE.MeshBasicMaterial({ color: i % 2 ? col : 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
        m.scale.set(1, 2.6, 1); m.userData.trail = col; m.position.set(top.x + (i - 2) * 0.45, top.y + Math.abs(i - 2) * -0.15, top.z); m.rotation.z = Math.PI / 2; scene.add(m); sh.push(m); }
      await tween(0.35, k => sh.forEach((m, i) => { m.position.y = top.y + Math.abs(i - 2) * -0.15 + Math.sin(k * Math.PI) * 0.15; m.rotation.x = k * 6; }));
      const ps = sh.map((m, i) => wait(i * 85).then(() => { const a = m.position.clone(); scene.remove(m); const tt = to.clone().add(new THREE.Vector3(0, (i - 2) * 0.18, 0));
        return fly(m, a, tt, 0.3, () => { spark(tt, col, 8, 4, 0.35, 0.3); if (i === 4) hitNow(1.2); }, 0.3, 0); }));
      await Promise.all(ps); return;
    }
    if (sty === 'lob') {   // 墨焰詩魄：聚出一顆大火球 → 高高拋過來 → 炸開
      mon.userData.kb = 0.15; const orb = glowBall(col, 0.3); orb.position.copy(from); scene.add(orb);
      await tween(0.45, k => { orb.scale.setScalar(0.3 + 2.4 * k); if ((k * 20 | 0) % 3 === 0) spark(from, 0xffd070, 1, -2, 0.3, 0.3); }); scene.remove(orb);
      { const fb = new THREE.Group(), core = glowBall(0xfff0c0, 1.3); fb.add(glowBall(col, 3.0), glowBall(col, 2.0), core); fb.userData.trail = col; await fly(fb, from, to, 0.55, null, 2.0, 0); }
      spark(to, col, 40, 8, 0.6, 0.6); spark(to, 0xffe0a0, 16, 4, 0.4, 0.5); flashRing(to, col, 1.3); hitNow(1.4, 0.8); return;
    }
    if (sty === 'sonic') {   // 幻音翼龍：張口 → 三圈越來越大的音波環推過來
      mon.userData.kb = 0.15; flashRing(from, col, 0.5); await wait(250);
      const ps = []; for (let i = 0; i < 3; i++) ps.push(wait(i * 150).then(() => new Promise(res => {
        const r = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.075, 8, 40), new THREE.MeshBasicMaterial({ color: i === 1 ? 0xffffff : col, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
        r.rotation.y = 0.85; r.position.copy(from);   // 斜一點對著鏡頭，看得出是一圈一圈的音波
        scene.add(r); FX.push({ o: r, life: 0.5, max: 0.5, upd: k => { r.position.lerpVectors(from, to, k); r.scale.setScalar(0.6 + k * 1.6); r.material.opacity = 0.4 + 0.6 * (1 - k); },
          end: () => { spark(to, col, 10, 5, 0.4, 0.35); if (i === 2) hitNow(1.2); res(); } }); })));
      await Promise.all(ps); return;
    }
    if (T.melee) {
      mon.userData.busy = true; const b = mon.userData.body, x0 = mon.position.x;
      await tween(0.28, k => { mon.position.x = x0 + 0.45 * Math.sin(k * Math.PI / 2); if (b) { b.scale.y = 1 - 0.12 * k; b.rotation.z = 0.1 * k; } });   // 蓄力：往後縮、壓低
      if (b) { b.scale.y = 1; b.rotation.z = 0; }
      await hopX(mon, contactX(), 0.3, 1, 1.0); spark(new THREE.Vector3(HX + 0.6, 0.2, 0), 0xd9c9a0, 14, 3, 0.5, 0.4); spark(center(hero), T.col, 24, 7); flashRing(center(hero), T.col, 0.8); hurt(hero, -1, 1.5); onHit?.(); shake = 0.6;
      await wait(220); await hopX(mon, MX, 0.55, 2, 0.35); mon.userData.busy = false;
    } else {
      mon.userData.kb = 0.15;
      const from = center(mon, T.h * 0.55 + (T.fly || 0)), to = center(hero, 1.3);
      // 蓄能：光球在魔物前方由小變大，周圍吸入光點（看得出「要發射了」）
      { const orb = glowBall(T.col, 0.3); orb.position.copy(from); scene.add(orb); spark(from, T.col, 10, -3, 0.35, 0.35);
        await tween(0.38, k => { orb.scale.setScalar(0.3 + 2.1 * k * k); orb.material.opacity = 0.5 + 0.5 * k; });
        scene.remove(orb); flashRing(from, T.col, 0.6); }
      const ps = []; for (let k = 0; k < 3; k++) ps.push(wait(k * 130).then(() => fly(glowBall(T.col, 1.4), from, to, 0.42, k === 2 ? () => { spark(to, T.col, 26, 7); flashRing(to, T.col, 0.8); hurt(hero, -1); onHit?.(); shake = 0.6; } : () => spark(to, T.col, 6, 4), 1.2)));
      await Promise.all(ps);
    }
  },
  // 勝利：魔物化成星光消失；勇者揮劍
  async defeat() {   // 擊破演出：慢動作＋震顫 → 爆成星屑 → 星屑飛進勇者身體 → 勝利揮劍
    monClip('die'); const p = center(mon), V = THREE.Vector3; mon.userData.busy = true;
    slow = 0.25; camAim = 0.9; camPush = 1.8; shake = 0.7; hitStop(140);
    flashRing(p, 0xffffff, 3.4); spark(p, 0xffffff, 36, 9, 0.6, 0.9);
    const hx = mon.userData.home; FX.push({ o: null, life: 0.25, max: 0.25, upd: k => { mon.position.x = hx + Math.sin(k * 60) * 0.12 * (1 - k); } });
    await wait(700); slow = 1; mon.position.x = hx;
    for (let k = 0; k < 4; k++) setTimeout(() => spark(p, [0xffe27a, 0xffffff, 0x9ae8ff][k % 3], 30, 6, 0.7, 1), k * 110);
    flashRing(p, 0xffe27a, 3.6); shake = 0.6;
    FX.push({ o: null, life: 0.55, max: 0.55, upd: k => { mon.scale.setScalar(Math.max(0.001, 1 - k)); mon.position.y = k * 1.2; } });
    for (let i = 0; i < 7; i++) setTimeout(() => { if (!running || !hero) return; const a = p.clone().add(new V((Math.random() - 0.5) * 1.6, Math.random() * 1.6, (Math.random() - 0.5) * 1.2));
      fly(glowBall(i % 2 ? 0xffe27a : 0x9ae8ff, 0.55), a, center(hero, 1.3), 0.42, () => spark(center(hero, 1.3), 0xffe27a, 6, 3, 0.3, 0.35), 0.8); }, 300 + i * 70);
    await wait(500); camAim = -0.6; camHoldT = 3.2; camPush = 0; window.__BGM_WIN?.();   // 勝利音樂（戰鬥音樂淡出）
    // 勝利動作（2026-12-22 重做）：原地躍起轉一圈 → 落地 → 高舉武器定格，腳下金色光環＋光柱
    const h = hero, A = heroAnim, ry = h.rotation.y, sy = h.userData.sy ??= h.scale.y, sx = h.userData.sx ??= h.scale.x;
    await tween(0.12, k => h.scale.set(sx * (1 + 0.08 * k), sy * (1 - 0.12 * k), sx * (1 + 0.08 * k))); h.scale.set(sx, sy, sx);
    await tween(0.6, k => { h.position.y = Math.sin(k * Math.PI) * 1.4; h.rotation.y = ry + Math.PI * 2 * (1 - (1 - k) ** 2); if (k > 0.3 && Math.random() < 0.5) spark(center(h, 1.2), 0xffe27a, 2, 2, 0.4, 0.3); });
    h.rotation.y = ry; h.position.y = 0;
    if (A?.act.slash && A.raise != null) { const a = A.act.slash.reset(); a.time = A.raise; a.timeScale = 0; a.fadeIn(0.12).play(); if (A.cur && A.cur !== 'slash') A.act[A.cur]?.fadeOut(0.12); A.cur = 'slash'; }
    if (LOOK.id === 'archer' && A) A.post = raiseArm(h, 'L');   // 弓手：射箭動作手舉不高，勝利時把持弓的手直直舉過頭
    const foot = new THREE.Vector3(h.position.x, 0.1, 0); flashRing(foot, 0xffe27a, 2.6); spark(center(h, 1.6), 0xffe27a, 26, 5, 0.6, 0.9); spark(foot, 0xd9c9a0, 12, 3, 0.4, 0.4); shake = 0.25;
    const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.55, 6, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    pil.position.set(h.position.x, 3, 0); scene.add(pil); FX.push({ o: pil, life: 1.6, max: 1.6, upd: k => { pil.material.opacity = 0.22 * Math.sin(k * Math.PI); pil.scale.set(1 + k * 0.4, 1, 1 + k * 0.4); } });
    for (let i = 0; i < 6; i++) setTimeout(() => running && hero && spark(center(hero, 2.2), i % 2 ? 0xffe27a : 0xffffff, 5, 2.5, 0.5, 0.6), 250 + i * 180);   // 勝利特寫：鏡頭推近勇者，勇者在畫面左三分之一（結算卡在中間）
  },
  async heroDown() { FX.push({ o: null, life: 0.6, max: 0.6, upd: k => { hero.rotation.z = -k * 0.4; } }); await wait(700); hero.rotation.z = 0; }
};
window.STAGE3D = STAGE;
export default STAGE;
window.__BT = { get R() { return R; }, get hero() { return hero; }, get mon() { return mon; }, get cam() { return cam; }, get anim() { return heroAnim; }, play };   // 除錯用
