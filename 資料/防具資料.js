// ════════ 防具共用資料：星落鎮防具鋪（防具.js）、晨星草原戰鬥（戰鬥.js）、草原勇者外觀都讀這份 ════════
// tier＝星焰劍士的外觀階級（FORMS.sword 第幾套）；def＝防禦 %（受到的傷害 ÷ (1 + def/100)）
export const ARMORS = [
  { id: '霧嶺皮甲', tier: 1, price: 150, def: 10, rank: '稀有', stars: 3, img: '勇者_霧嶺皮甲_預覽.png', f: '勇者_霧嶺皮甲_動作',
    lore: '霧嶺獵人代代相傳的皮甲，輕得讓你忘了自己穿著它。', desc: '防禦 +10%。輕巧好活動，冒險者的第一件護甲。' },
  { id: '晨星騎士鎧', tier: 2, price: 400, def: 25, rank: '史詩', stars: 4, img: '勇者_晨星騎士鎧_預覽.png', f: '勇者_晨星騎士鎧_動作',
    lore: '胸口那顆星，會在黎明前最黑暗的時刻發光。', desc: '防禦 +25%。星落鎮騎士團的正式鎧甲。' },
  { id: '星君星冠鎧', tier: 3, price: 900, def: 45, rank: '傳說', stars: 5, img: '勇者_星君星冠鎧_預覽.png', f: '勇者_星君星冠鎧_動作',
    lore: '遺跡星君留下的冠冕之力，只認可真正不放棄的人。', desc: '防禦 +45%。肩上的星晶會跟著心跳閃爍。' },
  { id: '天璇星神鎧', tier: 4, price: 1800, def: 70, rank: '星神', stars: 6, img: '勇者_天璇星神鎧_預覽.png', f: '勇者_天璇星神鎧_動作',
    lore: '天璇星的光織成的神鎧。穿上它的那一刻，夜空會為你點亮。', desc: '防禦 +70%。頭頂浮現星環，傳說中的最終之鎧。' }
];
export const ARMOR_KEY = 'stardust3d-armor-v1';
// 目前勇者穿著的防具（沒穿＝null）；只讀存檔，任何頁面都能用
export function wornArmor() {
  try {
    const A = JSON.parse(localStorage.getItem(ARMOR_KEY)) || {}, S = JSON.parse(localStorage.getItem('stardust3d-heroes-v1')) || {};
    return ARMORS.find(a => a.id === (A.worn || {})[S.cur || 'sword']) || null;
  } catch { return null; }
}
export const curHeroId = () => { try { return (JSON.parse(localStorage.getItem('stardust3d-heroes-v1')) || {}).cur || 'sword'; } catch { return 'sword'; } };
