// ════════ 冒險手冊：魔物圖鑑＋任務日誌（星落鎮、迷霧森林、晨星草原共用；按 B 或左上「📖 冒險手冊」打開） ════════
// 圖鑑存檔 stardust3d-dex-v1：{ seen:{魔物:1}, kill:{魔物:次數} }；戰鬥.js 開打時 seen、勝利時 kill
// 任務日誌讀 stardust3d-townquest-v1（星落鎮）、stardust3d-forest-v1（迷霧森林）
import { DROP_TABLE, BOSS_DROPS, TIER_RATE, RARE, STARSAND_RATE, REMATCH_CORE, VOID_CORE } from './材料掉落.js';
import { RECIPES, MATERIAL_FAMILIES } from './合成配方.js';
import * as LG from './三段難度.js';   // v412 傳說稱號、傳說之印
{ const L = LG.sealBack(); if (L.length) { const t = setInterval(() => { const o = document.getElementById('opening'); if (document.hidden || document.getElementById('battle')?.style.display === 'flex' || (o && getComputedStyle(o).display !== 'none' && +getComputedStyle(o).opacity > 0.05)) return; clearInterval(t); alertBack(L); }, 1500); } }
import { rows as villageRows, VQ as VQS, TOKEN as VTOKEN } from './村民任務.js';
import { getGold as bagGold } from './背包.js';
import { TIPS, tipDone } from './生活小知識資料.js';
import * as ST from './主線故事.js';

const DK = 'stardust3d-dex-v1';
const rd = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
export function dexSeen(type) { const d = rd(DK); d.seen = { ...(d.seen || {}), [type]: 1 }; localStorage.setItem(DK, JSON.stringify(d)); }
export function dexKill(type) { const d = rd(DK); d.seen = { ...(d.seen || {}), [type]: 1 }; d.kill = d.kill || {}; d.kill[type] = (d.kill[type] | 0) + 1; localStorage.setItem(DK, JSON.stringify(d)); }

const RUIN = new Set(['石紋甲蟲', '遺跡幽燈', '星砂蜥蜴', '古像守衛', '星核巨像', '星盤蝸牛', '壁畫狐', '陶罐精', '星角鹿', '雷絨鼠', '磁石刺蝟', '雷角犀', '避雷偶', '雲絮水母', '雷鼓熊', '電光鰻', '紫電白虎', '雷霆龍王', '寄居星蟹', '泡泡海馬', '椰殼猴', '鼓氣河豚', '旋星海星', '企鵝船長', '章魚墨客', '珍珠蝦騎士', '星潮鯨皇', '石斑山貓', '風車猴', '風箏魟', '嵐雲麒麟', '菇菇武士', '苔背野豬', '霧燈貓頭鷹', '月影豹', '蒲公英綿羊', '跳跳蘿蔔', '蜜糖蜂', '晨曦小馬']);   // 遺跡魔物只有 3D 模型：圖鑑用模型拍的照片（v303）
export const IMG = n => RUIN.has(n) ? `../模型/圖鑑/${encodeURIComponent(n)}.webp` : `../模型/晨星草原/怪物/${encodeURIComponent(n)}_待機.webp`;
export const DEX = [
  { n: '草露史萊姆', where: '晨星草原・迷霧森林入口', subj: '什麼題目都有', lore: '清晨的露水和草葉黏在一起變成的小傢伙。最喜歡在草地上曬太陽，偶爾會偷吃小麥的金麥穗。', tip: '動作慢，偷偷從背後靠近就能先攻！' },
  { n: '裂影狼', where: '迷霧森林・霧之林道', subj: '什麼題目都有', lore: '深淵惡魔醒來後，影子裂成一匹匹的狼。跑得很快，眼睛在霧裡會發出紫光。', tip: '看得很遠，要從側邊繞過去。' },
  { n: '岩甲龜', where: '迷霧森林・森林入口草地', subj: '什麼題目都有', lore: '背上的岩石殼會慢慢長出礦石，鐵叔最想要牠身上的強化石和霧嶺鐵砂。', tip: '打倒牠有機會掉強化石、霧嶺鐵砂。' },
  { n: '疾風翼獸', where: '迷霧森林・霧之林道', subj: '什麼題目都有', lore: '翅膀一拍就颳起一陣風。早上把小麥的金麥穗吹散的，好像就是牠。', tip: '會飛，答錯時要小心牠的俯衝。' },
  { n: '裂晶算獸', where: '迷霧森林・裂晶石林', subj: '數學題特別多', lore: '星核碎片掉進石林後長出的晶石怪。身上的數字一直在跳，最討厭算錯的人。', tip: '先練好加減乘除再來挑戰！' },
  { n: '墨焰詩魄', where: '迷霧森林・墨色詩碑林', subj: '國語、古詩題特別多', lore: '古代詩人留下的墨跡燃起了火。會一邊飄一邊唸詩，答對就能讓它安靜下來。', tip: '多背幾首古詩，打它就輕鬆了。' },
  { n: '幻音翼龍', where: '迷霧森林・迷霧深處懸崖', subj: '英文題特別多', lore: '在懸崖上空盤旋的翼龍，叫聲聽起來像在說英文單字。森林裡最強的魔物之一。', tip: '等級很高，先把勇者練強一點。' },
  { n: '菇菇武士', where: '迷霧森林・西邊和北邊的樹林', subj: '國語、古詩題特別多', lore: '下過雨的晚上，最大的那朵紅香菇站起來，說自己是森林的武士。沒有人請牠當，可是牠很認真。', tip: '踩地板會噴出孢子，被噴到會中毒。別看牠矮，力氣很大！' },
  { n: '苔背野豬', where: '迷霧森林・東邊的樹林', subj: '數學題特別多', lore: '在同一個地方睡了好幾年，背上長滿青苔和小花，還有一隻小鳥想在上面築巢。', tip: '會直直衝過來，撞到會破甲。' },
  { n: '霧燈貓頭鷹', where: '迷霧森林・迷霧深處', subj: '英文題特別多', lore: '眼睛亮得像兩盞燈。在霧裡迷路的人，跟著牠的眼睛走，就會走到……更深的地方。', tip: '叫聲會捲起濃霧，讓選項變模糊。' },
  { n: '月影豹', where: '迷霧森林・西北邊最深的角落', subj: '什麼題目都有', lore: '毛色和夜晚一模一樣，只有身上的月亮花紋會發光。聽說每過一個晚上，花紋就會變一點點。', tip: '✨ 稀有魔物！不是每次都遇得到。經驗和金幣加倍，也更容易掉稀有材料。' },
  { n: '星焰獅王', where: '迷霧森林・獅王巢穴', subj: '首領：各科都有', lore: '守護森林星紋碎片的首領。鬃毛燒著星焰，一聲咆哮就能讓整片森林安靜下來。', tip: '打倒 4 隻魔物後牠才會注意到你。', boss: true, icon: '🦁' },
  { n: '星粉蛾', where: '晨星草原・晨光花海', subj: '英文題特別多', lore: '花海的夜晚，星光落在花瓣上，被一隻蛾吃下去之後，翅膀就開始發光。拍一下翅膀，會灑下閃閃的星塵幻粉。', tip: '星粉會讓人麻麻的，答錯要小心被麻痺。' },
  { n: '麥田影貓', where: '晨星草原・風車農地', subj: '數學題特別多', lore: '躲在麥穗間的影子貓，尾巴長得像一串麥穗。最愛偷吃阿穗的麥子，還會跟風車的影子玩捉迷藏。', tip: '跑得超快！數學練熟一點再去追牠。' },
  { n: '湖光泡泡魚', where: '晨星草原・晨星湖畔', subj: '什麼題目都有', lore: '晨星湖裡的魚吃了湖底的霧海珍珠，就能吐著泡泡在空中游泳。額頭的珍珠會跟著心情變顏色。', tip: '泡泡會擋住視線，看清楚題目再作答。' },
  { n: '符紋石偶', where: '晨星草原・古代石環', subj: '國語、古詩題特別多', lore: '古代石環的石頭刻著看不懂的符文，月圓那天石頭醒過來，變成守護石環的石偶。', tip: '很硬但很慢，國語好的人打牠特別輕鬆。' },
  { n: '風鈴雀', where: '晨星草原・古樹之丘、風之坡道', subj: '什麼題目都有', lore: '尾巴掛著水晶風鈴的鳥。風一吹就叮叮噹噹，聽說聽懂風鈴聲的人，能聽見遠方的消息。', tip: '偶爾會掉稀有的嵐心晶片！' },
  { n: '蒲公英綿羊', where: '晨星草原・起點兩側的草地', subj: '什麼題目都有', lore: '身上的羊毛是一朵一朵蒲公英。風大的時候，羊毛會飛走一點點，隔天早上又長回來了。', tip: '看起來在睡覺，其實會突然跳起來撞人；羊毛飛起來會讓選項看不清楚。' },
  { n: '跳跳蘿蔔', where: '晨星草原・風車農地', subj: '數學題特別多', lore: '麥叔種的蘿蔔，有一顆不想被拔起來，就自己跳出泥土跑掉了。跑步的時候葉子會一甩一甩的。', tip: '動作很快，會跳過來連打兩下。數不清楚牠跳了幾下的時候，先看題目！' },
  { n: '蜜糖蜂', where: '晨星草原・晨光花海', subj: '英文題特別多', lore: '肚子圓滾滾的，裝滿了花海的蜜。飛太久會累，常常停在花上面打瞌睡。', tip: '會丟黏黏的蜜糖球，被黏到連對次數就不會增加。' },
  { n: '晨曦小馬', where: '晨星草原・星辰高原最西邊', subj: '國語、古詩題特別多', lore: '每天第一道陽光照到高原的時候，有人看過一匹粉紅色的小馬在雲邊練習飛。', tip: '✨ 稀有魔物！不是每次都遇得到。經驗和金幣加倍，也更容易掉稀有材料。' },
  { n: '古樹守衛', where: '晨星草原・古樹之丘', subj: '首領：各科都有', lore: '晨星草原最老的那棵古樹醒過來的樣子。胸口的翠綠樹心守著草原的星紋碎片，誰傷害草原，它就會站起來。', tip: '在草原打倒 4 隻魔物，它才會醒來。三個階段，第二階段起會出巨木重擊！', boss: true },
  // 2026-12-24 風鳴山谷
  { n: '風鈴蛾', where: '風鳴山谷・風口小徑、風鈴林', subj: '英文題特別多', lore: '翅膀像兩片薄薄的風鈴紙，飛起來會發出叮叮的聲音。聽說牠是被風鈴林的鈴聲叫醒的。', tip: '鈴聲會讓人麻麻的，答錯小心被麻痺；數學好的人打牠比較輕鬆。' },
  { n: '峭壁山羊', where: '風鳴山谷・風車梯田、牧羊高地', subj: '數學題特別多', lore: '在峭壁上跳來跳去也不會摔倒的山羊，角硬得像石頭。生氣的時候會用頭撞人。', tip: '衝撞很痛，會破防！國語好的人打牠比較輕鬆。' },
  { n: '旋風蝠', where: '風鳴山谷・峽谷河灘、吊橋北岸', subj: '什麼題目都有', lore: '住在峽谷岩壁裂縫裡的蝙蝠，翅膀一拍就捲起小旋風，把旅人的帽子吹走。', tip: '旋風會讓選項看不清楚；偶爾會掉稀有的嵐心晶片！' },
  { n: '嵐石獸', where: '風鳴山谷・嵐石原、鷹王之巔山路', subj: '國語、古詩題特別多', lore: '被大風吹了一千年的石頭，有一天突然站了起來。身上的藍色晶石，是風的力量凝結成的。', tip: '又硬又慢，會讓勇者變虛弱；英文好的人打牠比較輕鬆。偶爾掉風鳴嵐核！' },
  { n: '石斑山貓', where: '風鳴山谷・吊橋北岸、牧羊高地', subj: '數學題特別多', lore: '脖子上掛著一圈小石頭，是牠一顆一顆從河邊撿回來的。最喜歡趴在大石頭上假裝自己也是石頭。', tip: '會撲過來抓，被抓到會破甲。' },
  { n: '風車猴', where: '風鳴山谷・風車梯田', subj: '英文題特別多', lore: '背上插著一支玩具風車，誰跟牠要都不給。風停的時候牠會自己跑圈圈，讓風車繼續轉。', tip: '風車一轉就會颳起大風，選項會晃來晃去。' },
  { n: '風箏魟', where: '風鳴山谷・峽谷南岸的草地', subj: '國語、古詩題特別多', lore: '本來是海裡的魟魚，有一天被大風吹上天，發現飛比游泳還好玩，就不回去了。', tip: '會從空中捲起旋風，被捲到連對次數就不會增加。' },
  { n: '嵐雲麒麟', where: '風鳴山谷・東北邊最高的角落', subj: '什麼題目都有', lore: '踩過的地方會長出一朵小小的雲。山谷的老人說，看到麒麟的那一年，風都會特別溫柔。', tip: '✨ 稀有魔物！不是每次都遇得到。經驗和金幣加倍，也更容易掉稀有材料。' },
  { n: '嵐羽鷹王', where: '風鳴山谷・鷹王之巔', subj: '首領：各科都有', lore: '風鳴山谷的天空之王。每根羽毛都藏著一陣風，翅膀一張開，整座山谷的風車都會轉起來。', tip: '在山谷打倒 4 隻魔物，牠才會從天上飛下來。三個階段：旋風羽刃、俯衝雙爪、嵐羽裂空（蓄力重擊）。', boss: true },
  // 2026-12-24 星落遺跡
  { n: '石紋甲蟲', where: '星落遺跡・斷柱大道', subj: '數學題特別多', lore: '背殼長得像刻了花紋的石磚，躲在斷柱旁邊，誰都看不出來。聽說牠最喜歡吃古城牆上的青苔。', tip: '生氣會縮成一顆球衝撞過來，招式叫「旋甲衝撞」！' },
  { n: '遺跡幽燈', where: '星落遺跡・環湖石道', subj: '英文題特別多', lore: '觀星族留下來的提燈，主人不見了以後，燈火自己醒了過來，每天晚上繞著湖邊巡邏。', tip: '會丟「幽火彈」，也會從地上噴出「幽火柱」。' },
  { n: '星砂蜥蜴', where: '星落遺跡・星晶碎片坡', subj: '什麼題目都有', lore: '在會發光的沙子裡打滾的蜥蜴，鱗片沾滿星砂，跑過去會留下一條亮亮的線。', tip: '動作很快！小心「星砂爪」和「星砂旋風」。' },
  { n: '古像守衛', where: '星落遺跡・石像花園', subj: '國語、古詩題特別多', lore: '花園裡的石像，有一座會在沒人看的時候換姿勢。牠守護這裡一千年了，從來沒有睡過覺。', tip: '又硬又重，「星紋震波」和「巨石拳」都很痛，先補滿血再挑戰。' },
  { n: '雷絨鼠', where: '雷光高原・高原入口、靜電草原', subj: '英文題特別多', lore: '身上的毛會吸住靜電，所以永遠蓬蓬的。兩隻雷絨鼠碰鼻子的時候，會「啪」的一聲，然後一起笑出來。', tip: '會跳起來壓人，被電到會麻麻的，連對次數不會增加。' },
  { n: '磁石刺蝟', where: '雷光高原・雷光工坊旁、礦坑附近', subj: '數學題特別多', lore: '背上的刺會吸住鐵釘和鐵湯匙。老銅爺爺的工具不見了，十次有九次在牠背上找到。', tip: '會把背上的刺射過來，被射到會破甲。' },
  { n: '雷角犀', where: '雷光高原・靜電草原、往雷王座的路上', subj: '國語、古詩題特別多', lore: '牠的角是高原上最高的東西，所以打雷時常常被打中。久了以後，角裡就住了一點點閃電。', tip: '踩地板會震出一圈電光，小心破甲。' },
  { n: '避雷偶', where: '雷光高原・避雷塔外圍', subj: '數學題特別多', lore: '古代工匠做來保護大家的人偶。打雷的時候會跑到最高的地方，把閃電接下來，送進地底。', tip: '動作慢慢的，丟過來的電球卻很快！' },
  { n: '雲絮水母', where: '雷光高原・岩柱林、往觀景台的山坡', subj: '國語、古詩題特別多', lore: '一小朵雷雲睡著了，沒跟上大雲，就變成了牠。觸手是三條小閃電，很怕癢。', tip: '會颳風把選項吹得晃來晃去。' },
  { n: '雷鼓熊', where: '雷光高原・岩柱林、高原北邊', subj: '英文題特別多', lore: '肚子上的大鼓是牠最寶貝的東西。牠以為打雷是另一隻熊在敲鼓，所以每次都會敲回去。', tip: '鼓聲會讓人沒力氣，聽到「咚」就要小心。' },
  { n: '電光鰻', where: '雷光高原・鏡雷湖邊', subj: '什麼題目都有', lore: '本來住在湖底，有一天發現空氣裡也有電，就游到天上來了。發電的時候，身上的黃線會一節一節亮起來。', tip: '會丟電球，被打到會麻痺。' },
  { n: '紫電白虎', where: '雷光高原・觀景台後面最西北的角落', subj: '什麼題目都有', lore: '跑起來像一道紫色的閃電。有人看到光，過了三秒才聽到牠的腳步聲。', tip: '✨ 稀有魔物！不是每次都遇得到。經驗和金幣加倍，也更容易掉稀有材料。' },
  { n: '雷霆龍王', where: '雷光高原・雷王座', subj: '首領：各科都有', lore: '星星掉下來的那天，牠用翅膀擋住了整片天空的閃電，保護了高原。從那以後，牠就睡在雷王座上，打呼的聲音就是雷聲。', tip: '在高原打倒 4 隻魔物，牠才會醒過來。三個階段：天雷擊、雷尾橫掃、萬雷天降（蓄力重擊，看到地上的圈圈就要小心）。', boss: true },
  { n: '寄居星蟹', where: '星砂海岸・貝殼漁村外、廣場、星砂灘', subj: '數學題特別多', lore: '牠搬過七次家，每一次都要先量一量新貝殼有多大。現在的家頂上有一顆星星，牠說這次不搬了。', tip: '大螯夾到會破甲。躲進殼裡的時候，等牠探出頭再打！' },
  { n: '泡泡海馬', where: '星砂海岸・藍潟湖邊', subj: '英文題特別多', lore: '會把聽到的話吹進泡泡裡，泡泡破掉的時候，話就跑出來。小心，不要在牠旁邊說祕密。', tip: '泡泡會擋住視線，讓選項晃來晃去。' },
  { n: '椰殼猴', where: '星砂海岸・椰林入口', subj: '數學題特別多', lore: '戴著半顆椰子殼當帽子。牠每天數一次樹上的椰子，少一顆就會生氣一整天。', tip: '會丟椰子過來，被打到會頭昏，力氣變小。' },
  { n: '鼓氣河豚', where: '星砂海岸・往望海崖的路、星砂灘', subj: '國語、古詩題特別多', lore: '一緊張就會鼓成一顆球。其實牠很膽小，鼓起來是因為怕別人發現牠在害怕。', tip: '身上的刺有毒，被壓到會中毒，記得帶藥水。' },
  { n: '旋星海星', where: '星砂海岸・星砂灘', subj: '英文題特別多', lore: '晚上躺在沙灘上看星星，看久了就覺得自己也是一顆。會一邊轉一邊跑，轉完自己先頭暈。', tip: '轉圈圈的風會讓人麻麻的，連對次數不會增加。' },
  { n: '企鵝船長', where: '星砂海岸・沉船灣', subj: '國語、古詩題特別多', lore: '那艘擱淺的船就是牠的。牠說船沒有壞，只是「停得比較靠近陸地」。', tip: '木劍揮得很快，被打中會破甲；英文好的人打牠比較輕鬆。' },
  { n: '章魚墨客', where: '星砂海岸・望海崖', subj: '國語、古詩題特別多', lore: '八隻手可以同時寫八首詩，可是每一首都只寫了一半，因為牠老是忘記自己寫到哪裡。', tip: '唸詩的聲音會捲起墨霧，讓選項看不清楚。' },
  { n: '珍珠蝦騎士', where: '星砂海岸・貝殼漁村後面最東南的角落', subj: '什麼題目都有', lore: '守護一顆沒有人看過的大珍珠。牠走路的時候背挺得很直，因為有一次駝背，披風被自己踩到了。', tip: '✨ 稀有魔物！不是每次都遇得到。經驗和金幣加倍，也更容易掉稀有材料。' },
  { n: '星潮鯨皇', where: '星砂海岸・海皇礁', subj: '首領：各科都有', lore: '背上的星星，是牠從海底一顆一顆撿回來的。每次牠翻身，海水就漲起來；牠睡著了，海水就退下去。', tip: '在海岸打倒 4 隻魔物，牠才會浮上來。三個階段：噴泉水柱、鯨尾拍浪、滔天星潮（蓄力重擊）。數學好的人打牠比較輕鬆！', boss: true },
  { n: '星盤蝸牛', where: '星落遺跡・環湖石道、觀星台', subj: '數學題特別多', lore: '觀星族把舊星盤丟在湖邊，有一隻蝸牛覺得很漂亮，就搬進去住了。牠爬得很慢，可是每天都知道星星走到哪裡。', tip: '走得很慢，追不上你；「星盤光陣」會先在你腳下亮起來。' },
  { n: '壁畫狐', where: '星落遺跡・水道迴廊、神殿外圍', subj: '國語、古詩題特別多', lore: '牠本來是牆上的一幅畫。某個下雨的晚上，顏料流到地上，狐狸就抖一抖尾巴，走出來了。', tip: '尾巴像一枝大畫筆，「彩尾橫掃」會讓選項看不清楚。' },
  { n: '陶罐精', where: '星落遺跡・古代市集', subj: '數學題特別多', lore: '古代市集裡沒賣掉的陶罐，等客人等了一千年，乾脆自己長出手腳去找客人。', tip: '生氣會用頭撞人，還會丟出會爆開的小陶罐！' },
  { n: '星角鹿', where: '星落遺跡・星晶碎片坡最角落', subj: '英文題特別多', lore: '傳說牠的角會接住掉下來的星光。看過牠的人很少，因為牠只在心情好的時候出來散步。', tip: '✨ 稀有魔物！不是每次都遇得到。經驗和金幣加倍，也更容易掉稀有材料。' },
  { n: '星核巨像', where: '星落遺跡・星核神殿頂', subj: '首領：各科都有', lore: '觀星族用古城的石頭，把落下來的星星包在胸口做成的巨人。它一個人坐在神殿頂端，守著那顆星星一千年，等一個夠勇敢的人來。', tip: '在遺跡打倒 4 隻魔物，它才會站起來。三個階段：星石重拳、落星雨、星核爆發（蓄力重擊）。數學好的人打它比較輕鬆。', boss: true },
];

// ── 任務日誌 ──
const TOWN = [
  ['wheat', '🌾 金麥穗', '星落鎮・市集小麥', '撿回被風吹散的 3 束金麥穗'],
  ['herb', '🌿 月光草', '星落鎮・藥水店薄荷', '晚上去找 3 株會發藍光的月光草'],
  ['soup', '🍲 熱湯', '星落鎮・旅店星眠', '把熱湯送去北門給守衛隊長葛隆'],
  ['iron', '⭐ 星鐵', '星落鎮・武器商鐵叔', '找回掉在觀測塔附近的星鐵'],
  ['wheat2', '🌾 森林的金麥穗', '星落鎮・市集小麥', '到迷霧森林打草露史萊姆，搶回 3 束金麥穗', 'wheat'],
  ['iron2', '⚒️ 星鐵劍刃', '星落鎮・武器商鐵叔', '帶回強化石 ×2、霧嶺鐵砂 ×2', 'iron'],
];
function questRows() {
  const T = rd('stardust3d-townquest-v1'), F = rd('stardust3d-forest-v1'), fq = F.fq || {};
  const rows = TOWN.map(([id, name, who, what, after]) => ({ name, who, what, s: after && (T[after]?.s !== 'done') ? 'lock' : (T[id]?.s || 'none') }));
  const fs = (name, who, what, s) => rows.push({ name, who, what, s });
  // 晨星草原（v213 起草原會存任務進度）
  const M = rd('stardust3d-meadow'), mq = M.q || {};
  const ms = (st, ready) => st === 'done' ? 'done' : st === 'on' ? (ready ? 'ready' : 'on') : 'none';
  fs('🐔 走失的雞', '晨星草原・農夫阿穗', `草原上有 6 隻雞，看 3 個特徵找出阿穗的 3 隻${mq.hen === 'on' ? `（${mq.chick | 0}/3）` : ''}`, ms(mq.hen, (mq.chick | 0) >= 3));
  fs('🍎 餵大魚的蘋果', '晨星草原・漁夫湖伯', `準備 3 顆蘋果找湖伯，看漣漪把蘋果丟給大魚${mq.fisher === 'on' ? ((mq.apple | 0) < 3 ? `（蘋果 ${mq.apple | 0}/3）` : `（餵到 ${mq.feed | 0}/3）`) : ''}`, ms(mq.fisher, (mq.apple | 0) >= 3));
  fs('⭐ 小葵的星星髮夾', '晨星草原・迷路的小孩小葵', '到古樹之丘玩冷熱尋寶：星星越亮、鈴聲越急，就越靠近髮夾', ms(mq.girl, !!mq.pin));
  { const bits = n => [1, 2, 4].filter(b => (n | 0) & b).length;
    fs('🪨 石環的符文石', '晨星草原・考古學家岩紋', `找回 ☀ 太陽、☾ 月亮、✦ 星星 3 塊符文石${mq.arch === 'on' ? `（${bits(mq.runes)}/3）` : ''}`, ms(mq.arch, bits(mq.runes) >= 3));
    fs('🌾 麥袋算一算', '晨星草原・磨坊主麥叔', `幫磨坊主連算 3 題麥袋數學，拿到風車倉庫鑰匙${mq.mill === 'on' ? `（${Math.min(3, mq.millR | 0)}/3）` : ''}`, ms(mq.mill, (mq.millR | 0) >= 3));
    fs('🌱 千年古樹的樹根', '晨星草原・護林人松柏', `摸摸古樹周圍的 3 條大樹根，把光點平均分給它們${mq.ranger === 'on' ? `（${bits(mq.roots)}/3）` : ''}`, ms(mq.ranger, bits(mq.roots) >= 3)); }
  fs('🌳 晨星祭壇的守護者', '晨星草原・晨星祭壇', '打倒 4 隻魔物後，挑戰古樹守衛', M.boss ? 'done' : 'none');
  fs('🐿️ 松鼠奶奶的小松鼠', '迷霧森林・松鼠奶奶', '看腳印和松果殼，在岔路判斷方向，找回 3 隻小松鼠', F.hen || 'none');
  fs('💎 數字水晶', '迷霧森林・裂晶石林', '照 2→4→6→8→10 的順序敲亮數字水晶，打開上鎖的寶箱', F.crys ? 'done' : 'none');
  fs('🖋️ 墨字詩碑', '迷霧森林・墨色詩碑林', '撿回散落的發光墨字，補完大詩碑上的〈靜夜思〉', F.ink ? 'done' : 'none');
  fs('🎯 獵人三課', '迷霧森林・小獵人阿竹', '從背後偷偷靠近先攻、連續答對 3 題、放出一次必殺技（選好招要答對）', fq.hunt?.s || 'none');
  fs('🏮 點亮霧燈', '迷霧森林・旅人霧生', '用紅、黃、藍顏料調色，點亮林道上的 3 盞霧燈', fq.lamp?.s || 'none');
  fs('🎒 霧中小路', '迷霧森林・旅人霧生', '沿著發光石頭找到霧生的旅行背包', fq.lamp?.s !== 'done' ? 'lock' : (fq.path?.s || 'none'));
  fs('🍄 星光菇', '迷霧森林・採菇少女小苔', '只採「3 的倍數」的星光菇', fq.mush?.s || 'none');
  fs('🦁 打倒星焰獅王', '迷霧森林・獅王巢穴', '找回森林的星紋碎片', F.boss ? 'done' : 'none');
  // 風鳴山谷（2026-12-24）
  { const V = rd('stardust3d-valley'), vq = V.q || {}, bits = n => [1, 2, 4].filter(b => (n | 0) & b).length;
    fs('🎐 鈴婆婆的風鈴', '風鳴山谷・風鈴師鈴婆婆', `找回被大風吹走的 3 個風鈴（梯田、河灘、嵐石原）${vq.bell === 'on' ? `（${bits(vq.chimes)}/3）` : ''}`, ms(vq.bell, bits(vq.chimes) >= 3));
    fs('🐑 羊毛捆算一算', '風鳴山谷・牧羊少女小雲', `幫小雲連算 3 題數學，答案寫在羊毛捆上${vq.sheep === 'on' ? `（${Math.min(3, vq.sheepR | 0)}/3）` : ''}`, ms(vq.sheep, (vq.sheepR | 0) >= 3));
    fs('🗺️ 地圖繪師的石堆', '風鳴山谷・地圖繪師遠帆', `在旋風裂縫入口、吊橋北端、梯田東北角的石堆做記號${vq.map === 'on' ? `（${bits(vq.cairns)}/3）` : ''}`, ms(vq.map, bits(vq.cairns) >= 3));
    fs('🌬️ 風向謎題', '風鳴山谷・風車梯田', '讓三座風車的扇葉都迎著西北風，打開寶物「嵐羽飾帶」的寶箱', vq.wind ? 'done' : 'none');
    fs('🦅 打倒嵐羽鷹王', '風鳴山谷・鷹王之巔', '打倒 4 隻魔物後，挑戰嵐羽鷹王，找回山谷的星紋碎片', V.boss ? 'done' : 'none'); }
  // 星落遺跡（2026-12-24）
  { const U = rd('stardust3d-ruins'), uq = U.q || {}, bits = n => [1, 2, 4].filter(b => (n | 0) & b).length;
    fs('🪨 拼回石板', '星落遺跡・考古學者石硯', `找回 3 塊石板碎片（水道迴廊、石像花園、環湖石道）${uq.slab === 'on' ? `（${bits(uq.slabs)}/3）` : ''}`, ms(uq.slab, bits(uq.slabs) >= 3));
    fs('🔭 觀星台算一算', '星落遺跡・天文學者星瑤', `幫星瑤算 3 題，答案寫在星盤磚上${uq.obs === 'on' ? `（${Math.min(3, uq.obsR | 0)}/3）` : ''}`, ms(uq.obs, (uq.obsR | 0) >= 3));
    fs('💧 打開 3 個水閘', '星落遺跡・水道工匠阿渠', `從上游到下游，照順序打開水閘${uq.water === 'on' ? `（${uq.gates | 0}/3）` : ''}`, uq.water === 'ready' ? 'ready' : ms(uq.water, false));
    fs('🌟 星門謎題', '星落遺跡・星門殘柱', '照石板的提示轉動四根符文石柱，打開寶物「星紋石環」的寶箱', uq.gate ? 'done' : 'none');
    fs('🗿 打倒星核巨像', '星落遺跡・星核神殿頂', '打倒 4 隻魔物後，走上神殿大階梯，挑戰星核巨像', U.boss ? 'done' : 'none'); }
  // 石語城（2026-12-24）
  { const Y = rd('stardust3d-shiyu'), yq = Y.q || {}, cnt = (n, m) => [...Array(m)].filter((_, i) => (n | 0) & (1 << i)).length;
    fs('📜 讀懂石碑', '石語城・解讀師古文', `看完 6 塊石碑，再到解讀桌闖 6 關${yq.dec === 'on' ? `（石碑 ${cnt(yq.decN, 6)}/6）` : ''}`, ms(yq.dec, !!yq.decT));
    fs('🐾 魔物觀察報告', '石語城・研究員拓拓', '在研究所旁邊的大書寫一份觀察報告（5 題）', ms(yq.inst, !!yq.instN));
    fs('🍵 送熱茶', '石語城・茶館茗姨', `把熱茶送給石岩、書寧、磐叔${yq.tea === 'on' ? `（${cnt(yq.teaN, 3)}/3）` : ''}`, ms(yq.tea, cnt(yq.teaN, 3) >= 3));
    fs('📘 弄丟的書', '石語城・學生小紙', `到墨池、解讀廣場、東南邊的房子找回 3 本書${yq.book === 'on' ? `（${cnt(yq.bookN, 3)}/3）` : ''}`, ms(yq.book, cnt(yq.bookN, 3) >= 3));
    fs('🦉 貓頭鷹的密碼', '石語城・四隻貓頭鷹石像', `聽完 4 隻貓頭鷹的數字，打開神殿後面的寶箱（${cnt(yq.owl, 4)}/4）`, yq.arc ? 'done' : (yq.owl ? 'on' : 'none')); }
  // 雷光高原（v314）
  { const T = rd('stardust3d-thunder'), tq = T.q || {}, cnt = (n, m) => [...Array(m)].filter((_, i) => (n | 0) & (1 << i)).length, st = (s) => s === 'ready' ? 'ready' : ms(s, false);
    fs('💡 讓燈泡亮起來', '雷光高原・發明家阿電', `從 6 樣東西裡，找出 3 樣電走得過去的導體${tq.bulb === 'on' ? `（${cnt(tq.bulbs, 3)}/3）` : ''}`, ms(tq.bulb, cnt(tq.bulbs, 3) >= 3));
    fs('✨ 雷晶排排站', '雷光高原・礦工老銅', `照數字大小點亮 5 顆雷晶，一共兩回合${tq.mine === 'on' ? `（${tq.mineN | 0}/2）` : ''}`, st(tq.mine));
    fs('🥁 數雷聲', '雷光高原・氣象員雲晴', `看到閃光開始數秒，算出雷離我們幾公里${tq.cloud === 'on' ? `（${tq.cloudN | 0}/3）` : ''}`, st(tq.cloud));
    fs('⚡ 避雷塔的祕密', '雷光高原・避雷塔廣場', '讓塔四周的 5 根避雷針全部亮起來，打開寶物「雷光徽章」的寶箱', tq.tower ? 'done' : 'none');
    fs('🐉 打倒雷霆龍王', '雷光高原・雷王座', '打倒 4 隻魔物後，沿著坡道走上雷王座，挑戰雷霆龍王', T.boss ? 'done' : 'none'); }
  // 星砂海岸（v318）
  { const B = rd('stardust3d-shore'), bq = B.q || {}, cnt = (n, m) => [...Array(m)].filter((_, i) => (n | 0) & (1 << i)).length, st = (s) => s === 'ready' ? 'ready' : ms(s, false);
    fs('🐚 剛剛好的貝殼', '星砂海岸・漁村阿海奶奶', `挑幾籃貝殼，加起來剛好等於指定的數，一共三回合${bq.shell === 'on' ? `（${bq.shellN | 0}/3）` : ''}`, st(bq.shell));
    fs('🐢 送小海龜回家', '星砂海岸・海龜保育員小藍', `找到 5 隻走錯路的小海龜，帶到星砂灘的海邊${bq.turtle === 'on' ? `（${cnt(bq.turtles, 5)}/5）` : ''}`, st(bq.turtle));
    fs('🍾 瓶中信', '星砂海岸・造船師大船叔', `沿著海邊撿 4 個瓶子，用 4 條線索找出藏鑰匙的記號${bq.bottle === 'on' ? `（${cnt(bq.bottles, 4)}/4）` : ''}`, st(bq.bottle));
    fs('🕰️ 潮汐鐘的祕密', '星砂海岸・潮汐鐘廣場', `照三塊石碑撥大鐘的長針和短針，讓海水退下去，打開寶物「潮汐懷錶」的寶箱${bq.clockN && !bq.tide ? `（${bq.clockN | 0}/3）` : ''}`, bq.tide ? 'done' : bq.clockN ? 'on' : 'none');
    fs('🐋 打倒星潮鯨皇', '星砂海岸・海皇礁', '打倒 4 隻魔物後，沿著珊瑚堤道走到海皇礁，挑戰星潮鯨皇', B.boss ? 'done' : 'none'); }
  // 潮汐港（v322）
  { const H = rd('stardust3d-harbor'), hq = H.q || {}, cnt = (n, m) => [...Array(m)].filter((_, i) => (n | 0) & (1 << i)).length, fishN = Object.keys(hq.fish || {}).length;
    fs('📦 貨物剛剛好', '潮汐港・港務長海晴', '在大船碼頭的入口裝 3 艘船，讓左邊和右邊一樣重', ms(hq.cargo, !!hq.cargoN));
    fs('💡 燈塔的暗號', '潮汐港・燈塔守阿光', '站在燈塔門口，記住燈光的長短，照著打回去（3 關）', ms(hq.light, !!hq.lightN));
    fs('🐱 小貓不見了', '潮汐港・小水手波波', `一隻愛吃魚、一隻愛高處、一隻愛漁網，把牠們找回來${hq.cat === 'on' ? `（${cnt(hq.catN, 3)}/3）` : ''}`, ms(hq.cat, cnt(hq.catN, 3) >= 3));
    fs('🗺️ 三國的海圖', '潮汐港・雪國使者霜羽', `問到三個王國的線索，再到地球儀推理星核掉在哪裡${hq.chart === 'on' ? `（線索 ${cnt(hq.chartC, 3)}/3）` : ''}`, ms(hq.chart, !!hq.chartN));
    fs('⛵ 出海看一看', '潮汐港・船長老鬍子', '坐上小帆船，看羅盤說出 5 個方向', hq.sail ? 'done' : 'none');
    fs('🎣 十二種魚', '潮汐港・漁翁竿爺', `在釣魚碼頭釣到 12 種不一樣的魚（${fishN}/12）`, hq.fishAll ? 'done' : fishN ? 'on' : 'none');
    fs('🔔 老船鐘的祕密', '潮汐港・岸邊的老船鐘', '看時間敲出正確的鐘聲，打開寶物「航海羅盤」的寶箱', hq.bell ? 'done' : 'none'); }
  for (const q of villageRows()) fs(q.name, `${q.town}・${q.npc.split('・')[1]}`, q.what, q.s);   // v387 村民新任務
  return rows;
}

const CSS = `
#book{position:fixed;inset:0;z-index:85;display:none;align-items:center;justify-content:center;background:#0009;font-family:"Microsoft JhengHei","PingFang TC",sans-serif}
#book .box{width:min(860px,96vw);height:min(640px,92vh);display:flex;flex-direction:column;background:linear-gradient(#f6ead0,#e9d8b2);border:4px solid #6a3a10;border-radius:18px;color:#3a2410;box-shadow:0 10px 40px #000a;overflow:hidden}
#book .hd{display:flex;align-items:center;gap:8px;padding:10px 14px;background:#6a3a10;color:#ffe9b8}
#book .hd b{font-size:22px;flex:1}
#book .tab{font:bold 16px inherit;border:none;border-radius:14px;padding:7px 14px;cursor:pointer;background:#8a5a2a;color:#ffe9b8}
#book .tab.on{background:#ffe27a;color:#4a2a00}
#book .gd{font-weight:bold;font-size:16px;border:none;border-radius:14px;padding:7px 14px;cursor:pointer;background:#c53030;color:#fff;font-family:inherit}
#gbook{position:fixed;inset:0;z-index:95;display:none;flex-direction:column;background:#0b1530}
#gbook .gbar{flex:none;display:flex;align-items:center;gap:10px;padding:6px 12px;background:#1a3a5c;color:#ffe27a;font:bold 16px "Microsoft JhengHei","PingFang TC",sans-serif}
#gbook .gbar span{flex:1}
#gbook .gbar button{font:bold 15px "Microsoft JhengHei",sans-serif;border:2px solid #ffe27a;border-radius:14px;padding:6px 14px;cursor:pointer;background:#c53030;color:#fff}
#gbook iframe{flex:1;width:100%;border:0;background:#faf7f2}
@media (max-height:520px){#gbook .gbar{padding:3px 10px;font-size:14px}#gbook .gbar button{padding:3px 12px;font-size:14px}}
#book .x{font:bold 18px inherit;border:none;border-radius:14px;padding:7px 14px;min-width:46px;min-height:44px;cursor:pointer;background:#1a3a5c;color:#fff}
#book .bd{flex:1;overflow:auto;padding:12px 14px}
#book .sum{font-size:15px;margin-bottom:8px;color:#6a4a20}
#book .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
#book .card{background:#fffaf0;border:2px solid #c9a227;border-radius:14px;padding:8px;text-align:center;cursor:pointer;transition:transform .15s}
#book .card:hover{transform:translateY(-3px)}
#book .pic{height:96px;background-size:600% 300%;background-position:0 0;background-repeat:no-repeat;margin:0 auto;aspect-ratio:.8}
#book .pic.unk{filter:brightness(0) opacity(.45)}
#book .pic.ico{font-size:66px;line-height:96px;background:none}
#book .card b{display:block;font-size:15.5px;margin-top:4px}
#book .st{color:#e0a020;font-size:15px;letter-spacing:2px}
#book .det{display:flex;gap:14px;align-items:flex-start}
#book .det .pic{height:180px;flex:none}#book .det .pic.ico{font-size:120px;line-height:180px}
#book .det h3{margin:0 0 6px;font-size:22px}
#book .det p{margin:5px 0;font-size:15.5px;line-height:1.6}
#book .back{font:bold 15px inherit;border:none;border-radius:14px;padding:6px 14px;cursor:pointer;background:#c9a227;color:#3a2410;margin-bottom:8px}
#book .q{display:flex;align-items:center;gap:10px;background:#fffaf0;border:2px solid #d8c090;border-radius:12px;padding:8px 12px;margin:6px 0}
#book .q .n{flex:1;min-width:0}#book .q .n b{font-size:16px}#book .q .n small{display:block;font-size:13.5px;color:#7a5a30}
#book .tag{flex:none;font-size:13.5px;font-weight:bold;padding:4px 10px;border-radius:10px}
#book .t-done{background:#5ad48a;color:#0a3a1a}#book .t-on{background:#ffd25a;color:#4a2a00}#book .t-ready{background:#ff9a4a;color:#3a1400}#book .t-none{background:#d8d0c0;color:#5a4a30}#book .t-lock{background:#bbb;color:#555}
#book .tip{align-items:flex-start}#book .tip p{margin:5px 0;font-size:15.5px;line-height:1.55}#book .hd{flex-wrap:wrap;gap:6px 8px}#book .hd b{flex:1 0 calc(100% - 70px)}#book .x{order:1}#book .tab,#book .gd{order:2;flex:1 0 auto;padding:7px 8px;white-space:nowrap}
@media (max-width:720px){#book .grid{grid-template-columns:repeat(2,1fr)}}
@media (max-width:520px){#book .hd{flex-wrap:wrap}#book .hd b{flex:1 0 calc(100% - 70px)}#book .x{order:1}#book .tab,#book .gd{order:2;flex:1;padding:7px 4px;font-size:15px;white-space:nowrap}}
@media (max-height:520px){#book .box{height:96vh}#book .hd{padding:5px 10px}#book .hd b{font-size:17px}#book .tab,#book .x{font-size:14px;padding:5px 10px}#book .bd{padding:6px 10px}#book .grid{grid-template-columns:repeat(4,1fr);gap:6px}#book .pic{height:66px}#book .pic.ico{font-size:46px;line-height:66px}#book .det .pic.ico{font-size:90px;line-height:120px}#book .card{padding:4px}#book .card b{font-size:13.5px}#book .det .pic{height:120px}#book .det p{font-size:14px;margin:3px 0}#book .q{padding:5px 10px;margin:4px 0}}
`;
let el = null, tab = 'dex';
// ── ✨ 小發現（2026-12-23）：星落鎮各角落的小驚喜；還沒找到的只給提示 ──
const FINDS = [
  ['frog', '🐸', '溪邊的青蛙', '小溪邊好像有東西在「呱、呱」叫……', '靠太近牠會跳進水裡，等一下又會爬回岸上。'],
  ['jump', '🐟', '跳出水面的魚', '在小溪旁邊多站一會兒，看看水面。', '溪裡的魚會突然跳出水面，濺起小水花。'],
  ['pigeon', '🕊️', '廣場的鴿子', '噴泉廣場上有一群在地上啄東西的小鳥。', '走過去會「啪啪啪」整群飛起來，過一會兒又飛回來。'],
  ['kids', '🧒', '繞著噴泉跑的小朋友', '廣場上好像有小朋友在玩追逐遊戲。', '他們繞著勇者之泉跑，擋在前面會停下來等你。'],
  ['cat', '🐱', '攤位上的貓咪', '市集攤位的木桶上，有誰在睡午覺？', '摸摸牠會呼嚕呼嚕叫，摸滿 5 次有小禮物。'],
  ['hens', '🐔', '高台的雞群', '住宅高台那邊，好像傳來「咕咕咕」的聲音。', '雞舍旁邊有 5 隻雞在啄米，靠近會拍翅膀亂跑。'],
  ['well', '🪣', '西區老水井', '西區的草地上，有一口紅屋頂的井。', '搖井繩打水，第一次桶底有東西喔。'],
  ['mush', '🍄', '發光蘑菇圈', '西南角的大樹下，地上有一圈藍藍的東西……', '走進圈圈中間，蘑菇會一個接一個亮起來。'],
  ['dog', '🐶', '旅店門口的小狗', '東邊旅店門口，有個小窩……裡面好像有誰在搖尾巴。', '丟球給牠，牠會跑去叼回來放在你腳邊；連玩 5 次牠會開心轉圈圈。'],
  ['scope', '🔭', '觀測台望遠鏡', '北邊高高的觀測台上，有個東西對著天空。', '可以看到北斗七星、獵戶座、仙后座、天蠍座，還有星星小知識。'],
  ['picnic', '🧺', '南路旁的野餐墊', '南門大路西邊的草地上，有人鋪了一塊紅白格子布。', '野餐籃裡有謎語紙條，答對了嗎？小心旁邊木頭裡的松鼠來偷餅乾！'],
  ['sundial', '🕰️', '十二時辰日晷', '北邊大路東側的草地上，有一個圓圓的石台，上面插著一片銅板。', '古人用影子看時間！一天有 12 個時辰，一個時辰 = 2 小時。'],
  ['meteor', '🌠', '星落鎮的流星', '這個小鎮叫「星落鎮」……抬頭看看天空吧。', '天上偶爾會劃過一顆流星，看到了就許個願吧！'],
  ['bees', '🐝', '藥草園的蜂窩', '藥草園的花圃旁邊，有東西「嗡嗡嗡」地飛來飛去。', '蜜蜂在花圃和草編蜂窩之間採蜜；看看蜂窩，有 5 則蜜蜂小知識。'],
  ['hop', '🦘', '粉筆跳房子', '住宅高台的石階上去，路上有人用粉筆畫了東西。', '從 1 開始「跳」著往前，一格一格跳到 10 就完成！（用走的不算喔）'],
  ['fishing', '🎣', '小溪釣魚台', '小溪東岸有一座小木棧板。', '浮標往下沉的時候趕快拉！有 4 種魚可以收集。'],
  ['rainbow', '🌈', '噴泉裡的彩虹', '勇者之泉的水霧裡，藏著七種顏色……要站對方向才看得到。', '彩虹要「背對太陽」才看得到！陽光照進小水滴，被分成紅橙黃綠藍靛紫。'],
  ['swing', '🪢', '南草地的鞦韆', '南大道西邊的草地上，有一座紅色座椅的木架子。', '站上去會越盪越高！鞦韆來回一次的時間只跟繩子長短有關，跟盪多高沒關係——這叫「單擺」。'],
  ['grind', '⚙️', '武器街的磨刀石', '武器店旁邊，有一個圓圓的石輪架在水槽上。', '磨劍時火花四濺：那是摩擦發熱、燒起來的小鐵屑。下面的水是用來降溫的。'],
  ['snail', '🐌', '東岸的蝸牛石', '東岸城牆邊長青苔的扁石頭上，有一圈亮晶晶的東西……', '蝸牛的眼睛長在長觸角頂端，舌頭上有上萬顆小牙齒！'],
  ['ants', '🐜', '野餐墊旁的螞蟻搬家', '野餐墊旁邊的小土堆，好像有一排小東西在忙著搬東西……', '螞蟻能舉起比自己重 10～50 倍的東西，還會用氣味排成一條路！'],
  ['laundry', '👕', '旅店後院的曬衣繩', '星眠旅店後面的草地上，好像有什麼東西在風裡飄來飄去……', '衣服會乾，是因為水「蒸發」了；有太陽又有風的日子，乾得最快！'],
  ['sunflower', '🌻', '南草地的向日葵', '南草地西邊，有一排高高的黃色花朵，好像都看著同一個方向……', '花盤的種子排成 34 條和 55 條螺旋，這兩個數都在「費氏數列」裡！'],
  ['web', '🕸️', '籬笆上的蜘蛛網', '南大道東邊，兩根舊木柱之間好像有東西亮晶晶的……', '蜘蛛有 8 隻腳，所以不是昆蟲；蜘蛛絲比一樣粗的鋼絲更強韌。'],
  ['stump', '🪵', '西牆邊的老樹墩', '西邊城牆旁，有一個被砍掉的大樹墩，上面還插著一把斧頭。', '一圈年輪代表一年！數一數就知道樹活了幾歲。'],
  ['moon', '🌙', '觀測台的月相石盤', '北邊觀測台的平台上，有 8 塊圍成一圈的石頭，其中一塊在發光。', '發光的那塊就是「今天」真正的月相；月亮自己不會發光喔。'],
  ['birdhouse', '🐦', '東牆邊的鳥屋', '東邊城牆附近，木柱上好像有一間小房子……洞口有誰在偷看？', '小山雀住在洞口小小的鳥屋裡；鳥的骨頭是空心的，所以飛得起來。'],
  ['chime', '🎐', '旅店南邊的風鈴', '起風的時候，旅店南邊會傳來「叮叮噹噹」的聲音。', '管子越長聲音越低；6 根管子剛好是 Do Re Mi Sol La 高 Do。'],
  ['rabbit', '🐰', '西南角的兔子洞', '西南角的草地上，有三個小洞……走太近，好像有東西「咻」地鑽回去。', '放一根紅蘿蔔、退後等一下，兔子會跳出來啃！兔子的門牙一輩子都在長。'],
];
// 晨星草原、迷霧森林的路旁小發現（2026-12-23）：key 加 m_／f_ 前綴，跟星落鎮的分開
const FINDS_MEADOW = [
  ['m_dandelion', '🌬️', '風之坡道的蒲公英', '往古代石環西邊的坡道上，有一叢白白圓圓、毛茸茸的東西。', '吹一口氣，種子撐著小傘被風帶走；一朵黃花其實是上百朵小花。'],
  ['m_bees', '🐝', '花海旁的蜂窩', '花海東邊的小路旁，樹樁上放著一個草編的東西，旁邊嗡嗡嗡。', '屁股搖得越久花越遠；蜜蜂有 5 隻眼睛，採蜜的都是女生。'],
  ['m_chrysalis', '🦋', '毛毛蟲和蛹', '往古樹之丘的小路旁，一株植物上掛著一個綠色的小東西。', '卵 → 毛毛蟲 → 蛹 → 蝴蝶：完全變態。蝴蝶用腳嚐味道。'],
  ['m_frog', '🐸', '往瀑布路旁的小水塘', '十字路口往瀑布的路上，有一個被石頭圍起來的小水塘。', '蝌蚪先長後腳再長前腳；青蛙也用皮膚呼吸。'],
  ['m_fossil', '🐚', '高原上的菊石化石', '晨星祭壇所在的高原上，有一塊大石頭側面有螺旋花紋。', '高原以前是海底！化石是大自然留下的古代照片。'],
  ['m_sundial', '☀️', '高原上的日晷', '高原往祭壇的路旁，有一個圓圓的石台，上面插著一片三角形。', '照真實時間投影子；時鐘順時針轉，是學日晷影子的方向。'],
  ['m_crows', '🐦', '稻草人和烏鴉', '往風車農地的路旁，有一個戴草帽的「人」張開雙手站著。', '走近烏鴉就飛起來；烏鴉會用工具，還記得人的臉。'],
  ['m_ladybug', '🐞', '小路旁的瓢蟲', '從星落鎮北門進草原，走一小段路，路旁一片大葉子上有個紅點點。', '七星瓢蟲左右各 3 點、中間 1 點；一天吃掉幾十隻蚜蟲。'],
  ['m_eagle', '🦅', '高原上的老鷹巢', '高原的西北角，一塊大岩石上有一堆樹枝……天上好像有東西在繞圈。', '老鷹乘著熱氣流盤旋；視力是人的 4～8 倍。'],
  ['m_vane', '🐓', '坡道上的風向雞', '風之坡道東段，高高的柱子上站著一隻黑色的「公雞」。', '公雞的頭對著風吹來的方向；風杯越轉越快，風就越大。'],
  ['m_mole', '🐾', '路口南邊的小土堆', '十字路口往南走，路旁有三個小土堆……好像有誰在下面挖洞。', '鼴鼠的前腳像鏟子；蚯蚓讓土變肥沃。'],
  ['m_ducks', '🦆', '湖上的鴨子一家', '大湖上，有一列一大四小的東西排隊游泳。', '小鴨把第一眼看到的當媽媽（銘印）；羽毛抹油不怕濕。'],
  ['m_rings', '🪵', '古樹之丘的老樹墩', '古樹之丘上，大古樹旁邊有一個被砍掉的樹墩，好像有小動物在上面跑來跑去。', '一圈年輪一年；年輪寬窄看得出那一年雨水多不多。'],
  ['m_echo', '🗿', '古代石環的回音', '古代石環正中央，有一塊會發光的石板……站上去喊喊看？', '聲音碰到石柱反彈回來就是回音；聲音每秒跑約 340 公尺。'],
  ['m_rainbow2', '🌈', '晨曦瀑布的彩虹', '晨曦瀑布的水潭前面，水霧裡好像有一道淡淡的顏色。', '彩虹其實是一個完整的圓；外面那道副虹顏色是倒過來的。'],
  ['m_mill', '🌾', '風車農地的麥袋', '大風車的門口，堆著幾袋鼓鼓的東西。', '風車把風的力量變成轉動的力量，跟風力發電一樣。'],
  ['m_turtle', '🐢', '小島上的烏龜', '湖中小島的石頭上，好像有幾個綠色的圓殼一動也不動。', '烏龜是變溫動物，要曬太陽才有力氣；殼是肋骨和脊椎長成的。'],
  ['m_clover', '🍀', '花海中心的幸運草', '花海正中央有一片綠綠的小草，傳說裡面藏著很稀有的東西。', '四葉幸運草大約 5,000 株才有 1 株！']
];
const FINDS_VALLEY = [   // 風鳴山谷（2026-12-24）：key 加 v_ 前綴
  ['v_pinwheel', '🌀', '路邊的紙風車', '從星落鎮走進山谷，風口小徑旁插著一個彩色的東西。', '風是流動的空氣；「北風」是從北邊吹來的風。'],
  ['v_chime', '🎐', '風鈴林的大風鈴', '風鈴林的西邊，有一個掛著五根金屬管的木架子。', '聲音是振動；管子越長聲音越低、越短越高。'],
  ['v_samara', '🍁', '會旋轉的種子', '風鈴林北邊，有一棵葉子紅紅的小樹。', '翅果像直升機一樣旋轉，風能把種子帶得更遠。'],
  ['v_echo', '🗣️', '鳴風吊橋的回音', '走到吊橋的正中間，試著大喊一聲。', '聲音每秒約走 340 公尺；碰到岩壁反彈就是回音。'],
  ['v_skip', '🪨', '峽谷河灘的打水漂', '從坡道走下峽谷河灘，河邊有一小堆扁扁的石頭。', '石頭和水面約 20 度最好彈；世界紀錄彈了 88 次。'],
  ['v_strata', '🔍', '峽谷的岩層', '河灘最西邊，岩壁前立著一個放大鏡架。', '岩層一層層堆起來，下面比較老；有貝殼化石代表以前是海底。'],
  ['v_marmot', '🐹', '牧羊高地的土撥鼠', '牧羊高地的東邊，地上有一個圓圓的洞口。', '看到老鷹會吹口哨警告同伴；冬天會冬眠。'],
  ['v_kite', '🪁', '瞭望台的風箏', '爬上雲端瞭望台，天上飄著一隻紅黃色的東西。', '風推著斜斜的風箏面產生升力；線拉住風箏才飛得起來。'],
  ['v_balance', '⚖️', '嵐石原的平衡石', '嵐石原裡，有三顆大石頭疊得搖搖晃晃的。', '重心在下面石頭的正上方就不會倒；風會把石頭磨成怪形狀。'],
  ['v_cloud', '🔭', '山路邊的望遠鏡', '往鷹王之巔的山路起點附近，有一架望遠鏡對著雲海。', '雲是小水滴；每往上 100 公尺約降 0.6 度。']
];
const FINDS_SHIYU = [   // 石語城（2026-12-24）：key 加 s_ 前綴
  ['s_ink', '🖌️', '墨是怎麼來的', '墨池花園旁邊，石桌上放著一枝毛筆。', '墨用燒木頭的黑煙灰和膠做成，一千年都不容易褪色。'],
  ['s_owl', '🪶', '不會發出聲音的翅膀', '大圖書館的東邊，有一根大羽毛。', '貓頭鷹羽毛的邊邊像小梳子，飛起來幾乎沒有聲音。'],
  ['s_gnomon', '🔭', '古代的星星儀器', '大圖書館前面，有一圈一圈的大圓環。', '渾天儀可以用來看星星在天空的哪個位置。'],
  ['s_whisper', '👂', '會說悄悄話的牆', '石語神殿的後面，牆壁好像有聲音。', '聲音可以沿著又硬又彎的牆跑很遠。'],
  ['s_seal', '🔖', '左右相反的字', '書市街的古物攤附近，有一張放印章的小桌子。', '印章上的字是左右相反的，蓋出來才會是正的。']
];
const FINDS_SHORE = [   // 星砂海岸（v318）：key 加 h_ 前綴
  ['h_microscope', '🔬', '沙子裡的星星', '星砂灘的西邊，桌上擺著一台顯微鏡。', '星砂是一種很小的生物「有孔蟲」留下來的殼。'],
  ['h_conch', '🐚', '海螺裡的聲音', '星砂灘的中間，有一個比勇者還大的海螺。', '身邊的聲音在彎彎的殼裡混在一起，聽起來像海浪。'],
  ['h_castle', '🏰', '沙堡為什麼不會倒', '星砂灘的東邊，有人蓋了一座城堡。', '水會把沙子拉在一起，剛剛好的水最堅固。'],
  ['h_coconut', '🥥', '會游泳的種子', '椰林入口的東邊，有一顆長出葉子的椰子。', '椰子會浮在海上，漂到別的沙灘再發芽。'],
  ['h_hermit', '🦀', '換房子大排隊', '珊瑚堤道的入口旁邊，有四隻排隊的小傢伙。', '寄居蟹從大排到小，一個接一個換殼。'],
  ['h_salt', '🧂', '海水變成鹽', '貝殼漁村的南邊，有一小塊白白亮亮的池子。', '太陽把水曬成水蒸氣，留下來的就是鹽。'],
  ['h_eggs', '🥚', '海龜的寶寶房', '望海崖下面的沙灘，有一圈小木樁。', '海龜一次生大約 100 顆蛋；看到窩要離遠一點。'],
  ['h_pool', '⭐', '石頭裡的小海洋', '望海崖北邊的海邊，石頭圍成一個小水池。', '退潮時留在石頭凹洞裡的海水，叫做潮池。'],
  ['h_anchor', '⚓', '船的煞車', '沉船灣的西邊，立著一個大鐵鉤。', '錨勾住海底的泥沙，船就不會被浪推走。'],
  ['h_clean', '♻️', '讓沙灘乾乾淨淨', '潮汐鐘的北邊，沙灘上有一個木箱子。', '塑膠在海裡可能好幾百年都不會消失。']
];
const FINDS_HARBOR = [   // 潮汐港（v322）：key 加 b_ 前綴
  ['b_buoy', '🔴', '海上的紅綠燈', '走到最長的那座碼頭的盡頭，往海上看。', '浮標告訴船長哪一邊的水夠深、可以走。'],
  ['b_knot', '🪢', '越拉越緊的繩結', '岸邊的東邊，有一根綁著繩子的鐵柱子。', '「8 字結」打在繩子的尾巴，就不會滑出去。'],
  ['b_compass', '🧭', '為什麼指針會指北邊', '船錨廣場的地上，有一根金色的尖角。', '地球本身就像一顆大磁鐵。'],
  ['b_gull', '🕊️', '可以喝海水的鳥', '往燈塔的路口旁邊，有誰站在木頭上？', '海鷗會把多的鹽從鼻孔排出來。'],
  ['b_spice', '🌶️', '跟金子一樣貴的胡椒', '港口市集裡，有一攤聞起來會打噴嚏。', '很久以前香料很貴，要坐船好幾個月才買得到。'],
  ['b_scope', '🔭', '船先露出哪裡', '燈塔的後面，有一支對著大海的望遠鏡。', '地球是圓的，所以先看到帆，後看到船身。']
];
const FINDS_THUNDER = [   // 雷光高原（v314）：key 加 l_ 前綴
  ['l_balloon', '🎈', '會黏頭髮的氣球', '靜電草原上，有三顆綁在一起的氣球。', '摩擦會產生靜電；閃電就是超級大的靜電。'],
  ['l_hexagon', '🔷', '六角形的石頭', '六角岩柱林的南邊，有一根小小的石柱。', '岩漿變冷時縮小裂開，變成六角形的柱子。'],
  ['l_lemon', '🍋', '檸檬也能發電', '雷光工坊裡，桌上擺著一顆黃黃的水果。', '兩種不同的金屬加上酸酸的汁，就能產生一點點電。'],
  ['l_fulgurite', '🔍', '閃電做的玻璃', '鏡雷湖的東北邊，地上長出一根歪歪的管子。', '閃電打在沙子上，沙子融化變成玻璃管。'],
  ['l_windsock', '🎏', '風從哪裡來', '雲海觀景台上，有一條長長的布在飄。', '大口對著風吹來的方向；北風是從北邊吹來的風。'],
  ['l_raingauge', '🌧️', '雨下了多少', '從高原入口往北走，路旁有一個透明的筒子。', '看筒子裡的水有多高，就知道雨量，用毫米來算。'],
  ['l_shelter', '🏠', '打雷的時候怎麼辦', '避雷塔廣場的東南邊，有一間小小的屋子。', '聽到雷聲就進到房子或車子裡，不可以躲在大樹下。'],
  ['l_clouds', '☁️', '雲的名字', '往雲海觀景台的路上，架著一支望遠鏡。', '積雲像棉花糖、卷雲像羽毛，打雷下雨的是積雨雲。'],
  ['l_eel', '🐟', '會發電的魚', '鏡雷湖的北邊，有一個小小的石頭水池。', '電鰻身體裡有好多小電池，住在南美洲的河裡。'],
  ['l_handcrank', '🔧', '用手就能發電', '雷晶礦坑的西邊，有一個可以轉的把手。', '磁鐵在線圈旁邊轉動，就會產生電。']
];
const FINDS_RUINS = [   // 星落遺跡（2026-12-24）：key 加 r_ 前綴
  ['r_magnet', '🧲', '會黏磁鐵的石頭', '星晶碎片坡上，有一塊黑黑的石頭，旁邊飄著紅色磁鐵。', '隕石裡常有鐵，所以磁鐵吸得住；木頭、塑膠、紙吸不住。'],
  ['r_sundial', '🌞', '古代的日晷', '從入口往湖邊走，路旁有一個圓圓的石頭時鐘。', '影子指到哪裡就是幾點；中午影子最短。'],
  ['r_dipper', '🔭', '北斗七星', '觀星台附近，架著一支望遠鏡。', '湯匙前面兩顆星的連線延長 5 倍，就是北極星。'],
  ['r_compass', '🧭', '觀星族的羅盤', '環湖石道的西南邊，有一個刻著方向的圓石盤。', '地球像一顆大磁鐵，所以指北針會指向北方。'],
  ['r_lever', '💪', '抬得動大石頭', '神殿階梯的東南邊，有一根木棍架在小石頭上。', '這是槓桿：手離支點越遠越省力。'],
  ['r_wheel', '💦', '古城的水車', '水道迴廊中間，有一個大輪子慢慢在轉。', '水的力量可以磨麥子，也可以發電。'],
  ['r_coins', '🪙', '市集的古錢幣', '古代市集的石台上，有一小疊亮亮的東西。', '沒有錢的時代，大家用東西換東西，叫做以物易物。'],
  ['r_fossil', '🔍', '一層一層的石頭', '遺跡西邊，立著一面有貝殼花紋的岩壁。', '下面的岩層最老；有魚化石，表示以前這裡是海。'],
  ['r_echo', '📢', '拱門下的回音', '水道迴廊的拱門旁，有一個大喇叭。', '聲音碰到牆壁彈回來就是回音，蝙蝠靠它認路。'],
  ['r_prism', '🌈', '星晶裡的彩虹', '星晶碎片坡的北邊，有一塊特別透明的星晶。', '白光是很多顏色混成的，穿過透明的東西就分開了。']
];
// 野外寶物（帶在身上就有效；效果寫在 背包.js applyBooks／relicAtk／relicHp，改這裡也要對）
export const RELICS = [
  ['霧行斗篷', '🌫️', '戰鬥閃避 +5%', '迷霧森林・霧散了才看得到的寶箱'],
  ['裂晶護符', '💎', '攻擊 +5%', '迷霧森林・照 2→4→6→8→10 敲亮數字水晶'],
  ['晨露短劍', '⚔', '攻擊 +5%', '晨星草原・湖中小島'],
  ['麥穗護符', '🌾', '最大生命 +10%', '晨星草原・幫磨坊主算完麥袋'],
  ['晨星之盾', '🛡', '答錯少扣 8%', '晨星草原・高原東北角'],
  ['嵐羽飾帶', '🎀', '爆擊率 +5%', '風鳴山谷・讓三座風車都迎著西北風'],
  ['星紋石環', '💫', '必殺能量累積 +10%', '星落遺跡・照石板的提示轉對四根符文石柱'],
  ['石紋護腕', '🪨', '答錯少扣 5%', '石語城・石匠鋪'],
  ['星文指環', '💍', '爆擊率 +3%', '石語城・石匠鋪'],
  ['古語墜鍊', '📿', '必殺能量累積 +8%', '石語城・石匠鋪'],
  ['賢者書籤', '🔖', '多拿金幣的機率 +5%', '石語城・四隻貓頭鷹各說了一個數字'],
  ['雷光徽章', '⚡', '先攻機率 +10%', '雷光高原・讓避雷塔四周的 5 根避雷針全部亮起來'],
  ['航海羅盤', '🧭', '爆擊率 +4%', '潮汐港・岸邊的老船鐘，照時間敲對鐘聲'],
  ['水手繩環', '🪢', '答錯少扣 5%', '潮汐港・航海公會用 450 金幣買'],
  ['船長望遠鏡', '🔭', '先攻機率 +5%', '潮汐港・航海公會用 550 金幣買'],
  ['藍海耳環', '💧', '閃避率 +3%', '潮汐港・航海公會用 500 金幣買'],
  ['潮汐懷錶', '🕰️', '閃避率 +5%', '星砂海岸・照石碑上的時間，撥動潮汐鐘'],
];
const FINDS_FOREST = [
  ['f_woodpecker', '🐦', '霧之林道的啄木鳥', '森林入口的林道旁，有一棵枯樹幹傳來「篤篤篤」的聲音。', '頭骨像安全帽一樣避震；硬尾羽撐在樹上當三腳架。'],
  ['f_fern', '🌿', '西坡道的蕨類', '西邊坡道旁，有一大叢像羽毛一樣的葉子。', '蕨類沒有花和種子，靠孢子繁殖，比恐龍還早出現。'],
  ['f_log', '🪲', '長滿青苔的倒木', '分岔口東邊，有一根倒下來的大樹幹，上面好像有小東西在爬。', '昆蟲 6 隻腳、身體 3 節；菇類是真菌，不是植物。'],
  ['f_owl', '🦉', '東坡道的貓頭鷹', '東坡道的枯枝上，有一雙圓圓的大眼睛一直盯著你。', '頭可以轉 270 度，因為眼睛不能在眼眶裡轉。'],
  ['f_deer', '🦌', '林間的小鹿', '南邊的路旁，有一隻動物在低頭吃草……走太近牠會跑掉。', '鹿角每年脫落再長；鹿有 4 個胃，會反芻。'],
  ['f_pillbug', '🪨', '石頭下的西瓜蟲', '往觀景點的路旁，有一塊長青苔的石頭……翻開看看？', '西瓜蟲有 14 隻腳，是蝦子螃蟹的親戚。看完要把石頭放回去。']
];
const rdFinds = () => { try { return JSON.parse(localStorage.getItem('stardust3d-finds')) || {}; } catch { return {}; } };
const stars = k => k >= 10 ? '★★★' : k >= 5 ? '★★☆' : k >= 1 ? '★☆☆' : '☆☆☆';
// ── ⭐ 進化指南（2026-12-23）：目前勇者下一次進化還缺什麼、去哪裡拿 ──
// 條件要和 星落鎮格局/進化試煉.js 的 EVO_REQ、選角.js 的形態等級（10／20／35／50）一致
const EVO = [null, { lv: 10, name: '霧嶺皮甲', stone: 1, fire: 0, fee: 20 }, { lv: 20, name: '晨星騎士鎧', stone: 2, fire: 1, fee: 40 },
  { lv: 35, name: '星君星冠鎧', stone: 3, fire: 3, fee: 60 }, { lv: 50, name: '天璇星神鎧', stone: 5, fire: 6, fee: 100 }];
const HERO_NAME = { sword: '星落勇者・晨', mage: '星辰法師・瑠星', knight: '鋼盾騎士・雷恩', assassin: '月影刺客・夜', archer: '疾風弓手・颯', berserker: '狂焰鬥士・焰牙' };
function evoGuide() {
  const H = rd('stardust3d-heroes-v1'), id = H.cur || 'sword', lv = (H.lv?.[id]?.lv) | 0 || 1, done = (H.evo?.[id]) | 0;
  const bag = rd('stardust3d-craft-v1').bag || {}, n = k => bag[k] | 0;
  let fire = 0; try { fire = (JSON.parse(localStorage.getItem('stardust3d-shards-v1')) || []).length; } catch {}
  const gold = window.__G?.getGold ? window.__G.getGold() : bagGold();
  const k = done + 1, R = EVO[k];
  const head = `<div class="sum">目前勇者：<b>${HERO_NAME[id] || id}</b>・Lv ${lv}・已進化 <b>${done} / 4</b> 次</div>`;
  if (!R) return head + `<div class="sum">🏆 已經是最終形態「天璇星神鎧」了！</div>`;
  const row = (ok, name, have, how) => `<div class="q"><div class="n"><b>${ok ? '✔' : '✘'} ${name}</b><small>${have}${ok ? '' : '・' + how}</small></div><span class="tag ${ok ? 't-done' : 't-none'}">${ok ? '已達成' : '還差一點'}</span></div>`;
  const stoneNeed = Math.max(0, R.stone - n('形態進化石'));   // 還要自己合成幾顆
  const sub = (name, per, how) => { const need = per * stoneNeed, have = n(name); return row(have >= need, `${name} ×${need}`, `背包裡有 ${have} 個`, how); };
  const oreNeed = Math.max(0, stoneNeed - n('星塵原石'));
  let h = head + `<div class="sum">下一個形態：<b>${R.name}</b>（第 ${k} 次進化）・湊齊下面全部 ✔，到星落鎮「👥 勇者殿堂（H）」挑戰進化試煉</div>`;
  h += row(lv >= R.lv, `等級 Lv ${R.lv}`, `目前 Lv ${lv}`, '多打魔物、多答對題目就會升級');
  h += row(n('形態進化石') >= R.stone, `形態進化石 ×${R.stone}`, `背包裡有 ${n('形態進化石')} 顆`, '到鍛造坊合成（材料在下面）');
  if (R.fire) h += row(fire >= R.fire, `星燈火種 ×${R.fire}`, `已找到 ${fire} 個（星落鎮城裡共 7 個）`, '橋邊石縫、四盞星燈、智慧之碑、屋頂觀星台、城牆盡頭、夜光花、夜鴉');
  h += row(gold >= R.fee, `報名費 ${R.fee} 金幣`, `目前 ${gold} 金幣`, '打魔物、開寶箱、做任務都會拿到金幣');
  if (stoneNeed > 0) {
    h += `<div class="sum">🔨 合成 ${stoneNeed} 顆形態進化石需要（每顆＝星塵原石 1＋機關齒輪 1＋詩劍墨玉 1）</div>`;
    h += row(n('星塵原石') >= stoneNeed, `星塵原石 ×${stoneNeed}`, `背包裡有 ${n('星塵原石')} 個`, '鍛造坊合成：蒼穹星砂 ×3＋星落星核 ×1');
    h += sub('機關齒輪', 1, '迷霧森林・裂晶石林的「裂晶算獸」會掉');
    h += sub('詩劍墨玉', 1, '迷霧森林・墨色詩碑林的「墨焰詩魄」會掉，補完詩碑的寶箱也有');
    if (oreNeed > 0) {
      h += `<div class="sum">💎 合成 ${oreNeed} 個星塵原石需要</div>`;
      h += row(n('蒼穹星砂') >= oreNeed * 3, `蒼穹星砂 ×${oreNeed * 3}`, `背包裡有 ${n('蒼穹星砂')} 個`, '打倒首領給 2 個（森林的星焰獅王、草原的古樹守衛、山谷的嵐羽鷹王、遺跡的星核巨像、高原的雷霆龍王、海岸的星潮鯨皇；再戰給 1 個）；打小怪也有機會掉');
      h += row(n('星落星核') >= oreNeed, `星落星核 ×${oreNeed}`, `背包裡有 ${n('星落星核')} 個`, '打倒首領（森林的星焰獅王、草原的古樹守衛、風鳴山谷的嵐羽鷹王、星落遺跡的星核巨像、雷光高原的雷霆龍王、星砂海岸的星潮鯨皇，每打一次給 1 個）；第一次通關試煉塔也有');
    }
  }
  return h + `<div class="sum" style="opacity:.8">💡 進化試煉會考數學、國語、英文三道門；沒過只扣報名費，材料會保留</div>`;
}
// ── 🎒 材料圖鑑（2026-12-23）：每種材料從哪裡拿（魔物掉落、首領、寶箱、合成），資料直接讀 材料掉落.js／合成配方.js，改掉落表這頁會跟著變 ──
const RATE_TXT = r => r >= 0.4 ? '常見' : r >= 0.15 ? '偶爾' : '稀有';
const EXTRA_SRC = {   // 不是打怪掉的來源（寫死在各地圖的程式裡，改的時候這裡也要改）
  詩劍墨玉: ['📦 迷霧森林・補完詩碑後的寶箱（1 次）'], 強化石: ['📦 迷霧森林・補完詩碑後的寶箱（1 次）', '📦 晨星草原・幫護林人點亮古樹樹根後的寶箱（1 次）', '📦 風鳴山谷・幫小雲算完羊毛捆後的寶箱（1 次）', '📦 星落遺跡・幫石硯拼回石板後的寶箱（1 次）', '📦 雷光高原・幫老銅排好雷晶後的寶箱（1 次）'],
  機關齒輪: ['📦 雷光高原・幫阿電點亮燈泡後的寶箱（1 次）', '📦 星砂海岸・幫阿海奶奶數完貝殼後的寶箱（1 次）'], 星塵原石: ['📦 雷光高原・礦坑東北邊的隱藏寶箱（1 次）', '📦 雷光高原・幫老銅排好雷晶後的寶箱（1 次）', '📦 星砂海岸・沉船灣東邊的隱藏寶箱（1 次）', '📦 星砂海岸・幫大船叔找到鑰匙後的寶箱（1 次）'],
  星落星核: ['🗼 星落鎮・第一次通關試煉塔'],
  雲羽鱗片: ['📦 風鳴山谷・峽谷河灘的隱藏寶箱（1 次）'], 星語羽: ['📦 風鳴山谷・幫小雲算完羊毛捆後的寶箱（1 次）'], 風羽: ['📦 風鳴山谷・解開風向謎題後的寶箱（1 次）'],
  遺跡星紋片: ['📦 晨星草原・幫考古學家找回符文石後，石環的寶箱（1 次）', '📦 星落遺跡・落星島背面的隱藏寶箱（1 次）', '📦 星落遺跡・幫石硯拼回石板後的寶箱（1 次）'], 遺跡星核: ['📦 星落遺跡・打開 3 個水閘後的寶箱（1 次）', '📦 星落遺跡・解開星門謎題後的寶箱（1 次）'], 嵐心晶片: ['📦 晨星草原・幫護林人點亮古樹樹根後的寶箱（1 次）', '📦 風鳴山谷・幫鈴婆婆找回風鈴後的寶箱（1 次）', '📦 風鳴山谷・幫遠帆做完地圖記號後的寶箱（1 次）', '📦 雷光高原・點亮 5 根避雷針後的寶箱（1 次）', '📦 雷光高原・礦坑東北邊的隱藏寶箱（1 次）', '📦 星砂海岸・沉船灣東邊的隱藏寶箱（1 次）', '📦 星砂海岸・解開潮汐鐘後的寶箱（1 次）'],
  星塵幻粉: ['📦 晨星草原・解開花海謎語木牌的寶箱（1 次）'], 霧海珍珠: ['📦 晨星草原・晨曦瀑布水潭旁的寶箱（1 次）'], 草藥: ['🔨 第一次到鍛造坊，岩爺送的'], 晨露珠: ['🔨 第一次到鍛造坊，岩爺送的'],
};
export function matSources(n) {
  const src = [];
  if (n === LG.SEAL) return ['🌟 每一位首領・傳說難度（第一次一定有，之後有一半機會）'];
  for (const [mon, list] of Object.entries(DROP_TABLE)) for (const [m, t] of list) if (m === n) {
    const d = DEX.find(x => x.n === mon); src.push(`🐾 ${mon}（${RARE.has(mon) ? '稀有魔物，' + ['一定掉', '很容易掉', '有機會掉'][t] : RATE_TXT(TIER_RATE[t])}）${d ? '・' + d.where : ''}`); }
  if (n === '蒼穹星砂') src.push(`🐾 所有小怪（${RATE_TXT(STARSAND_RATE)}）`);
  for (const [b, list] of Object.entries(BOSS_DROPS)) for (const [m, q] of list) if (m === n) src.push(`👑 ${b}・${m === list[list.length - 1][0] ? '第一次必掉，再戰有機會' : `每打一次都給（第一次 ${q} 個）`}`);
  for (const [b, m] of Object.entries(REMATCH_CORE)) if (m === n) src.push(`👑 ${b}・再挑戰有機會`);
  if (n === VOID_CORE) src.push('👑 每一位首領・再挑戰有小機會');
  for (const [t, k] of Object.entries(VTOKEN)) if (k === n) src.push(...Object.values(VQS).filter(q => q.town === t).map(q => `📜 ${t}・${q.name}（第一次全對給 4 個）`), '📮 告示板・村民請求（送你最少的那一種）');
  for (const x of EXTRA_SRC[n] || []) src.push(x);
  const raw = m => m === VOID_CORE || Object.values(DROP_TABLE).some(l => l.some(x => x[0] === m)) || Object.values(BOSS_DROPS).some(l => l.some(x => x[0] === m)) || EXTRA_SRC[m] || m === '蒼穹星砂' || RECIPES.some(r => r.out === m && r.kind === 'material' && r.out !== n);
  for (const r of RECIPES) if (r.out === n && r.kind === 'material' && r.need.every(([a]) => raw(a))) src.push(`🔨 鍛造坊合成：${r.need.map(([a, q]) => `${a}×${q}`).join('＋')}`);
  return src;
}
// 以前就打贏傳說的人：補發稱號和傳說之印時說一聲
function alertBack(L) { const d = document.createElement('div'); d.style.cssText = 'position:fixed;left:50%;top:16%;transform:translateX(-50%);z-index:320;width:max-content;max-width:88vw;padding:14px 26px;border-radius:18px;border:3px solid #ffd75a;background:#2a1c4eee;color:#fff;font:bold 20px/1.6 "Microsoft JhengHei",sans-serif;text-align:center;cursor:pointer';
  d.innerHTML = `🌟 你打贏過傳說首領！<br>補送稱號「${L.map(n => LG.TITLES[n]).join('」「')}」和 ${LG.SEAL} ×${L.length}<br><small style="color:#cfe4ff">稱號可以在冒險手冊「🏅 稱號」換</small>`; d.onclick = () => d.remove(); document.body.appendChild(d); setTimeout(() => d.remove(), 12000);
  const t = setInterval(() => { if (!d.isConnected) clearInterval(t); else if (document.getElementById('battle')?.style.display === 'flex') d.remove(); }, 400); }
// 🏅 稱號（v412）
function titlePage() {
  const cur = LG.title(), L = Object.entries(LG.TITLES), n = L.filter(([b]) => LG.hasTitle(b)).length, seal = rd('stardust3d-craft-v1').bag?.[LG.SEAL] | 0;
  return `<div class="sum">🏅 稱號 <b>${n} / ${L.length}</b>・會顯示在勇者名字旁邊・傳說之印 <b>${seal}</b> 個（3 個可以找岩爺淬鍊 1 件星神裝備）</div>` + L.map(([b, t]) => { const ok = LG.hasTitle(b), on = ok && cur === t;
    return `<div class="q"><div class="n"><b>${ok ? `🌟 ${t}` : '❔ ？？？'}</b><small>${ok ? `打贏傳說難度的${b}` : `提示：打贏傳說難度的${b}`}</small></div>${ok ? `<button class="tab ${on ? 'on' : ''}" style="flex:none;padding:9px 16px" data-ti="${b}">${on ? '✔ 使用中' : '使用'}</button>` : '<span class="tag t-none">還沒拿到</span>'}</div>`; }).join('')
    + (n ? `<div class="q"><div class="n"><b>不顯示稱號</b><small>名字旁邊不放稱號</small></div><button class="tab ${cur ? '' : 'on'}" style="flex:none;padding:9px 16px" data-ti="">${cur ? '收起來' : '✔ 收起來了'}</button></div>` : '');
}
function matGuide() {
  const bag = rd('stardust3d-craft-v1').bag || {};
  const used = new Set(RECIPES.flatMap(r => r.need.map(x => x[0])));
  let h = '', locked = [], total = 0;
  for (const [fam, list] of Object.entries(MATERIAL_FAMILIES)) {
    const rows = [];
    for (const n of list) { if (!used.has(n) && !(bag[n] > 0)) continue; const src = matSources(n);
      if (!src.length) { locked.push(n); continue; } total++; const have = bag[n] | 0;
      rows.push(`<div class="q"><div class="n"><b>${n}</b><small>${src.join('<br>')}</small></div><span class="tag ${have ? 't-done' : 't-none'}">${have ? `有 ${have} 個` : '還沒有'}</span></div>`); }
    if (rows.length) h += `<div class="sum">${fam}</div>` + rows.join('');
  }
  return `<div class="sum">🎒 目前拿得到的材料 <b>${total}</b> 種・常見／偶爾／稀有＝掉落機會大小；右邊是背包裡有幾個</div>` + h
    + (locked.length ? `<div class="sum" style="opacity:.8">🔒 還有 ${locked.length} 種材料（${locked.join('、')}）要等之後的新地圖才拿得到</div>` : '');
}
// 🪞 鏡之湖（發現後才有這一頁）
const MK = 'stardust3d-mirror-v1';
function mirPage() {
  const m = rd(MK), c = m.cur, n = c?.list?.length | 0, d = c?.done?.length | 0, sum = (m.hist || []).reduce((a, h) => a + (h.done | 0), 0);
  const row = (ok, ic, name, desc, hint, tag = '') => `<div class="q"><div class="n"><b>${ok ? `${ic} ${name}` : '❔ ？？？'}</b><small>${ok ? desc : '提示：' + hint}</small></div>${tag || `<span class="tag ${ok ? 't-done' : 't-none'}">${ok ? '✔ 拿到了' : '還沒拿到'}</span>`}</div>`;
  return `<div class="sum">🪞 勇者之泉的倒影裡，有另一座星落鎮。每個星期一，會出現新的鏡子碎片。</div>
    <div class="q"><div class="n"><b>🔮 這個星期的鏡子碎片</b><small>${n ? `變回星光 ${d} / ${n} 片${c.boss ? '・已經打贏水裡的自己' : ''}` : '還沒進去看過'}</small></div><span class="tag ${n && d >= n ? 't-done' : 't-on'}">${n && d >= n ? '✔ 全部完成' : '進行中'}</span></div>
    <div class="q"><div class="n"><b>✨ 一共變回星光</b><small>你把這麼多個「不會」變成「會」</small></div><span class="tag t-done">${sum} 片</span></div>`
    + row(m.win, '🏅', '稱號「戰勝自己的人」', `打贏水裡的自己 ${m.win | 0} 次`, '鏡子碎片變回星光七成，噴泉前面會有人等你')
    + row(m.shield, '🛡️', '鏡面盾', '和首領戰鬥時，每場幫你反彈一次攻擊（自動生效）', '打贏水裡的自己')
    + row(m.ghost, '👥', '鏡之倒影', '出招的時候，銀藍色的分身會跟著你', '打贏水裡的自己', m.ghost ? `<button class="tab ${m.ghostOff ? '' : 'on'}" style="flex:none;padding:9px 16px" data-gh>${m.ghostOff ? '關著' : '✔ 開著'}</button>` : '')
    + row(m.clear, '🏆', '成就「錯題清零」', `一個星期的鏡子碎片全部變回星光，做到 ${m.clear | 0} 次`, '把一個星期的鏡子碎片全部變回星光');
}
function draw(detail) {
  const d = rd(DK), seen = d.seen || {}, kill = d.kill || {};
  let body = '';
  if (tab === 'dex' && detail) {
    const m = DEX.find(x => x.n === detail), k = kill[m.n] | 0, drops = (DROP_TABLE[m.n] || BOSS_DROPS[m.n] || []).map(x => x[0]).join('、') + (DROP_TABLE[m.n] ? '、蒼穹星砂（稀有）' : '');
    body = `<button class="back">◀ 回圖鑑</button><div class="det">${m.icon ? `<div class="pic ico">${m.icon}</div>` : `<div class="pic" style="background-image:url('${IMG(m.n)}')${RUIN.has(m.n) ? ';background-size:contain;background-position:center bottom' : ''}"></div>`}
      <div><h3>${m.n} <span class="st">${stars(k)}</span></h3>
      <p>📍 出沒：${m.where}</p><p>📝 題目：${/^(數學|國語|英文)/.test(m.subj) && window.QE?.subjOn?.({ 數: 'math', 國: 'chinese', 英: 'english' }[m.subj[0]]) === false ? '什麼題目都有' : m.subj}</p><p>⚔️ 打倒：${k} 次${k < 10 ? `（再 ${k < 1 ? 1 : k < 5 ? 5 - k : 10 - k} 次升一顆星）` : '（全星達成！）'}</p>
      <p>🎒 掉落：${drops}</p><p>📖 ${m.lore}</p><p>💡 ${m.tip}</p></div></div>`;
  } else if (tab === 'dex') {
    const got = DEX.filter(m => seen[m.n]).length;
    body = `<div class="sum">已發現 <b>${got} / ${DEX.length}</b> 種魔物・打倒 1／5／10 次會升星，點卡片看詳細資料</div><div class="grid">${DEX.map(m => {
      const s = seen[m.n]; return `<div class="card" data-m="${s ? m.n : ''}">${m.icon ? `<div class="pic ico" style="${s ? '' : 'filter:brightness(0) opacity(.45)'}">${m.icon}</div>` : `<div class="pic ${s ? '' : 'unk'}" style="background-image:url('${IMG(m.n)}')${RUIN.has(m.n) ? ';background-size:contain;background-position:center bottom' : ''}"></div>`}
        <b>${s ? m.n : '？？？'}</b><span class="st">${s ? stars(kill[m.n] | 0) : ''}</span></div>`; }).join('')}</div>`;
  } else if (tab === 'mat') {
    body = matGuide();
  } else if (tab === 'evo') {
    body = evoGuide();
  } else if (tab === 'story') {   // 📖 星星的故事（v351）
    ST.known(); body = ST.page();
  } else if (tab === 'train') {   // 🎯 弱點特訓（v411）
    body = '<div class="sum">…</div>'; import('./弱點特訓.js').then(async m => { const h = await m.page(), b = el.querySelector('.bd'); if (tab !== 'train' || !b) return; b.innerHTML = h;
      b.querySelector('[data-tr]')?.addEventListener('click', () => { closeBook(); m.train({ ...window.__TRAIN }); }); });
  } else if (tab === 'title') {
    body = titlePage();
  } else if (tab === 'mir') {
    body = mirPage();
  } else if (tab === 'tip') {   // 💡 生活小知識（v339）：做過的可以翻回來看重點
    const n = TIPS.filter(x => tipDone(x.k)).length;
    body = `<div class="sum">💡 學會了 <b>${n} / ${TIPS.length}</b> 個生活小知識・都是「大約」的方法，在真實生活裡也用得到</div>` + TIPS.map(x => { const ok = tipDone(x.k);
      return `<div class="q tip"><div class="n"><b>${ok ? `${x.ic} ${x.n}` : `❔ ${x.n}`}</b><small>📍 ${x.place}${ok ? '' : `・提示：${x.hint}`}</small>${ok ? `<p>📏 ${x.rule}</p><p>🏡 ${x.use}</p><p>⚠️ ${x.care}</p>` : ''}</div><span class="tag ${ok ? 't-done' : 't-none'}">${ok ? '✔ 學會了' : '還沒玩過'}</span></div>`; }).join('');
  } else if (tab === 'find') {
    const f = rdFinds();
    let fishN = 0; try { fishN = (JSON.parse(localStorage.getItem('stardust3d-fish')) || []).length; } catch {}
    const row = ([k, ic, n, hint, desc]) => { const ok = f[k];
      return `<div class="q"><div class="n"><b>${ok ? `${ic} ${n}` : '❔ ？？？'}</b><small>${ok ? desc + (k === 'fishing' ? `（魚圖鑑 ${fishN}/4）` : '') : '提示：' + hint}</small></div><span class="tag ${ok ? 't-done' : 't-none'}">${ok ? '✔ 找到了' : '還沒找到'}</span></div>`; };
    const sec = (name, L, title) => { const g = L.filter(x => f[x[0]]).length;
      return `<div class="sum">${name}小發現 <b>${g} / ${L.length}</b>・${g >= L.length ? `🏅 全部找到了！稱號「${title}」` : '到處走走看看，每個角落都有小驚喜'}</div>${L.map(row).join('')}`; };
    body = sec('星落鎮', FINDS, '星落鎮小達人') + sec('🌾 晨星草原', FINDS_MEADOW, '草原博物學家') + sec('🌲 迷霧森林', FINDS_FOREST, '森林觀察家') + sec('⛰️ 風鳴山谷', FINDS_VALLEY, '山谷探險家') + sec('🏛️ 星落遺跡', FINDS_RUINS, '遺跡探險家') + sec('📚 石語城', FINDS_SHIYU, '石語城小學者') + sec('⚡ 雷光高原', FINDS_THUNDER, '雷電小博士') + sec('🏖️ 星砂海岸', FINDS_SHORE, '海洋小博士') + sec('⚓ 潮汐港', FINDS_HARBOR, '港口小船長') + (() => {
      const have = ['stardust3d-forest-v1', 'stardust3d-meadow', 'stardust3d-valley', 'stardust3d-ruins', 'stardust3d-shiyu', 'stardust3d-thunder', 'stardust3d-shore', 'stardust3d-harbor'].flatMap(k => rd(k).items || []), g = RELICS.filter(r => have.includes(r[0])).length;
      return `<div class="sum">🎁 野外寶物 <b>${g} / ${RELICS.length}</b>・帶在身上就有效，不用裝備</div>` + RELICS.map(([n, ic, eff, hint]) => { const ok = have.includes(n);
        return `<div class="q"><div class="n"><b>${ok ? `${ic} ${n}` : '❔ ？？？'}</b><small>${ok ? '效果：' + eff : '提示：' + hint}</small></div><span class="tag ${ok ? 't-done' : 't-none'}">${ok ? '✔ 帶在身上' : '還沒拿到'}</span></div>`; }).join(''); })();
  } else {
    const R = questRows(), done = R.filter(r => r.s === 'done').length;
    const tg = { done: ['t-done', '✔ 完成'], on: ['t-on', '進行中'], ready: ['t-ready', '⭐ 可回報'], none: ['t-none', '還沒開始'], lock: ['t-lock', '🔒 之後開放'] };
    const order = { ready: 0, on: 1, none: 2, lock: 3, done: 4 };
    body = `<div class="sum">完成 <b>${done} / ${R.length}</b> 個任務</div>${R.slice().sort((a, b) => order[a.s] - order[b.s]).map(r => { const [c, t] = tg[r.s] || tg.none;
      return `<div class="q"><div class="n"><b>${r.s === 'lock' ? '？？？' : r.name}</b><small>${r.s === 'lock' ? '完成前一段任務後出現' : `${r.who}・${r.what}`}</small></div><span class="tag ${c}">${t}</span></div>`; }).join('')}`;
  }
  el.innerHTML = `<div class="box"><div class="hd"><b>📖 冒險手冊</b><button class="tab ${tab === 'story' ? 'on' : ''}" data-t="story" style="position:relative">📖 星星的故事${ST.hasNew() ? '<i class="stDot"></i>' : ''}</button><button class="tab ${tab === 'dex' ? 'on' : ''}" data-t="dex">🐾 魔物圖鑑</button><button class="tab ${tab === 'quest' ? 'on' : ''}" data-t="quest">📜 任務日誌</button><button class="tab ${tab === 'train' ? 'on' : ''}" data-t="train">🎯 弱點特訓</button><button class="tab ${tab === 'find' ? 'on' : ''}" data-t="find">✨ 小發現</button><button class="tab ${tab === 'tip' ? 'on' : ''}" data-t="tip">💡 生活小知識</button><button class="tab ${tab === 'evo' ? 'on' : ''}" data-t="evo">⭐ 進化</button><button class="tab ${tab === 'title' ? 'on' : ''}" data-t="title">🏅 稱號</button><button class="tab ${tab === 'mat' ? 'on' : ''}" data-t="mat">🎒 材料</button>${rd(MK).found ? `<button class="tab ${tab === 'mir' ? 'on' : ''}" data-t="mir">🪞 鏡之湖</button>` : ''}<button class="gd">📕 攻略書</button><button class="x">✕</button></div><div class="bd">${body}</div></div>`;
  el.querySelector('.x').onclick = closeBook;
  el.querySelector('.gd').onclick = openGuide;
  el.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
  el.querySelectorAll('[data-m]').forEach(c => c.onclick = () => { if (c.dataset.m) draw(c.dataset.m); });
  el.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { const [c, s] = b.dataset.st.split('|'); ST.play(c, s, () => { const y = el.querySelector('.bd').scrollTop; draw(); el.querySelector('.bd').scrollTop = y; }); });
  el.querySelectorAll('[data-ti]').forEach(b => b.onclick = () => { LG.setTitle(b.dataset.ti); draw(); });
  el.querySelector('.back')?.addEventListener('click', () => draw());
  el.querySelector('[data-gh]')?.addEventListener('click', () => { const m = rd(MK); m.ghostOff = m.ghostOff ? 0 : 1; localStorage.setItem(MK, JSON.stringify(m)); if (window.__MIRQ) window.__MIRQ.S.ghostOff = m.ghostOff; draw(); });
}
export function openBook(t) {
  if (!el) { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); el = document.createElement('div'); el.id = 'book'; document.body.appendChild(el); el.addEventListener('click', e => { if (e.target === el) closeBook(); }); }
  if (t) tab = t; draw(); el.style.display = 'flex';
}
// ── 攻略書：在遊戲裡用全畫面框架打開（不換頁，遊戲進度留著），右上「✕ 回到遊戲」關掉 ──
let gd = null;
export function openGuide() {
  if (!gd) {
    gd = document.createElement('div'); gd.id = 'gbook';
    gd.innerHTML = `<div class="gbar"><span>📕 勇者冒險攻略書</span><button>✕ 回到遊戲</button></div><iframe title="勇者冒險攻略書" src="${new URL('../攻略書/', import.meta.url).href}"></iframe>`;
    document.body.appendChild(gd);
    gd.querySelector('button').onclick = closeGuide;
    addEventListener('message', e => { if (e.data === 'closeGuide') closeGuide(); });
  }
  gd.style.display = 'flex';
}
export function closeGuide() { if (gd) gd.style.display = 'none'; }
const guideOpen = () => gd && gd.style.display === 'flex';
export function closeBook() { if (el) el.style.display = 'none'; }
export const isOpen = () => el && el.style.display === 'flex';

// ── 打開手冊的按鈕：放在指定元素下面（左上角狀態列），找不到就放左上 ──
export function mountButton(anchorFn, side = 'below') {
  const b = document.createElement('button'); b.id = 'bookBtn'; b.textContent = '📖 冒險手冊（B）';
  b.style.cssText = 'position:fixed;left:12px;top:120px;z-index:41;padding:5px 12px;border-radius:14px;border:2px solid #c9a227;background:#16204ad9;color:#ffe27a;font:bold 14px "Microsoft JhengHei",sans-serif;cursor:pointer';
  b.onclick = e => { e.stopPropagation(); openBook(); };
  document.body.appendChild(b); ST.mountDot(b);
  const place = () => { const a = anchorFn?.(); if (a) { const r = a.getBoundingClientRect(); if (r.height) { if (side === 'right') { b.style.top = (r.top + (r.height - b.offsetHeight) / 2) + 'px'; b.style.left = (r.right + 8) + 'px'; } else { b.style.top = (r.bottom + 6) + 'px'; b.style.left = r.left + 'px'; } } } };
  const busy = () => { const bt = document.getElementById('battle'); return bt && getComputedStyle(bt).display !== 'none'; };   // 戰鬥中：藏起按鈕、B 鍵不作用
  setInterval(() => { b.style.display = busy() ? 'none' : ''; place(); }, 300); place();
  addEventListener('keydown', e => { if (busy()) return; if (guideOpen()) { if (e.code === 'Escape') closeGuide(); return; } if (e.code === 'KeyB' && !e.repeat && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName)) isOpen() ? closeBook() : openBook(); if (e.code === 'Escape') closeBook(); });
  return b;
}

// ── 森林、草原用的任務追蹤小卡（星落鎮有自己的，在 任務.js）：放在手冊按鈕下面，列出進行中／可回報的任務 ──
// live()：回傳 { fq：森林村民任務, q：松鼠奶奶任務 }（記憶體裡最新的，還沒存檔也看得到進度）
export function mountTracker(live) {
  const box = document.createElement('div'); box.id = 'qtrackF';
  box.style.cssText = 'position:fixed;left:12px;top:160px;z-index:40;max-width:300px;padding:6px 12px;border-radius:12px;background:#16204ad0;border:2px solid #c9a22799;color:#fff;font:14px/1.6 "Microsoft JhengHei",sans-serif;pointer-events:none;display:none';
  document.body.appendChild(box);
  const st = document.createElement('style'); st.textContent = '#qtrackF b{color:#ffe27a}#qtrackF .r{color:#ffb070}@media (max-height:520px){#qtrackF{font-size:12.5px!important;line-height:1.45!important;max-width:240px!important;padding:3px 8px!important}}'; document.head.appendChild(st);
  const draw = () => {
    const bt = document.getElementById('battle'), btn = document.getElementById('bookBtn');
    const dl = document.getElementById('dlg'), talking = dl && getComputedStyle(dl).display !== 'none' && innerHeight < 620;   // 矮螢幕：對話框出現時先藏起來，免得蓋到對話
    if ((bt && getComputedStyle(bt).display !== 'none') || isOpen() || guideOpen() || talking || document.querySelector('[data-inkpick]')) { box.style.display = 'none'; return; }
    const T = rd('stardust3d-townquest-v1'), F = rd('stardust3d-forest-v1'), Lv = live?.() || {}, fq = Lv.fq || F.fq || {}, q = Lv.q || {}, rows = [];
    const add = (s, txt, back) => { if (s === 'on') rows.push(`❔ ${txt}`); else if (s === 'ready') rows.push(`<span class="r">⭐ ${back}</span>`); };
    add(T.wheat2?.s, `🌾 打史萊姆搶金麥穗 ${Math.min(3, T.wheat2?.n | 0)}/3`, '🌾 金麥穗拿到了！回星落鎮找小麥');
    if (T.iron2?.s === 'on') rows.push('❔ ⚒️ 收集強化石 ×2、霧嶺鐵砂 ×2（回鎮找鐵叔）');
    if (q.hen === 'on') rows.push((q.chick | 0) >= 3 ? '<span class="r">⭐ 🐿️ 小松鼠都找到了！回去找松鼠奶奶</span>' : `❔ 🐿️ 找回小松鼠 ${q.chick | 0}/3`);
    add(fq.hunt?.s, `🎯 獵人三課 ${Math.min(3, fq.hunt?.n | 0)}/3`, '🎯 回去找小獵人阿竹');
    add(fq.lamp?.s, `🏮 點亮霧燈 ${(fq.lamp?.lit || []).length}/3`, '🏮 回去找旅人霧生');
    add(fq.path?.s, '🎒 沿著發光石頭找霧生的背包', '🎒 把背包交給霧生');
    add(fq.mush?.s, `🍄 採 3 的倍數星光菇 ${(fq.mush?.got || []).length}/3`, '🍄 回去找採菇少女小苔');
    for (const q of villageRows()) if (q.map === '迷霧森林') add(q.s, `${q.name}${q.prog}`, `${q.name}完成了！回${q.town}找${q.npc.split('・')[1]}`);
    if (!rows.length) { box.style.display = 'none'; return; }
    box.innerHTML = '<b>📜 任務</b><br>' + rows.slice(0, 4).join('<br>');
    if (btn) { const r = btn.getBoundingClientRect(), bp = document.getElementById('bpBtn')?.getBoundingClientRect(); if (r.height) { box.style.top = (Math.max(r.bottom, bp?.height ? bp.bottom : 0) + 6) + 'px'; box.style.left = r.left + 'px'; } }
    box.style.display = 'block';
  };
  setInterval(draw, 700); draw();
  return box;
}
