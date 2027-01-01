// ════════ 弱點特訓（v411）：每天一回合 10 題，自動挑最近最常錯的 2～3 個題型 ════════
// 入口：秘笈書庫・墨老、冒險手冊「🎯 弱點特訓」（三座城鎮都能開始；野外只能看）
// 開始前看規則小卡（圖＋一句話＋2 個例子）；答錯時顯示那一條規則，再答對才繼續；不扣血。獎勵每天一次，可以再練
// 挑題：最近 30 天、每個題型最近 20 次，至少 5 次、正確率低於九成的，從最低的開始；科目照家長比例，0% 的不出；資料不夠就用一般抽題
import QE from './出題引擎.js';
import { open, shut, mix } from './任務面板.js';
import { quizRun, load as turnLoad } from './交任務答題.js';
import { addPotion } from './背包.js';

const KEY = 'stardust3d-train-v1', N = 10, NEED = 5, LAST = 20, GOLD = 60, SRC = '村莊・弱點特訓';   // 存檔 { d 日期, n 今天練完幾回合, got 今天領過獎勵, h: [{ t, s: { 題型: [答對, 題數] } }] }
const day = () => new Date().toLocaleDateString('sv');
const load = () => { let s; try { s = JSON.parse(localStorage.getItem(KEY)); } catch {} s ||= { h: [] }; s.h ||= []; const d = day(); if (s.d !== d) { s.d = d; s.n = 0; s.got = 0; } return s; };
const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const mc = q => q && q.q && Array.isArray(q.options) && q.options.length >= 4 && q.options.includes(q.answer);
const grp = s => s === 'poetry' ? 'chinese' : s;

// 題型：大單元裡混著好幾種文法，先照題目分細一點（代名詞、比較級、y 字尾、不規則過去式），其他照單元
const PRON = /^(I|me|my|mine|myself|you|your|yours|he|him|his|she|her|hers|it|its|it's|we|us|our|ours|they|them|their|theirs)$/i;
export function skill(q) {
  if (q.subj !== 'english' || /所有格|發音|單字|^閱讀/.test(q.unit)) return q.unit;
  const t = q.q || '', a = String(q.answer || ''), o = q.options || [];
  if (o.filter(x => PRON.test(x)).length >= 3 && PRON.test(a)) return '代名詞';
  if (/ than /.test(t) && (/er$/.test(a) || /^more /.test(a))) return '比較級';
  if (/the ___/i.test(t) && (/est$/.test(a) || /^most /.test(a))) return '最高級';
  if (/^字尾|^不規則/.test(q.unit)) return q.unit;
  if (/^[a-z]+$/i.test(a) && /yesterday|last (night|week|month|year|summer|sunday|friday)| ago/i.test(t) && !/^(was|were|did)$/i.test(a) && !/ than /.test(t)) return /ied$/.test(a) ? '字尾 y 變化' : /ed$/.test(a) ? '過去式（規則 -ed）' : '不規則過去式';
  return q.unit;
}
// 規則小卡：[圖, 一句話, 例子, 例子]
const CARD = {
  '所有格（單數）': ['🧒🎒', '「一個」人的東西，後面加 <b>\'s</b>。', 'one boy → the boy<b>\'s</b> bag', 'one baby → the baby<b>\'s</b> toy（y 不用變）'],
  '所有格（複數）': ['👧👧🎒', '「很多個」的東西：字尾有 s，只加 <b>\'</b>；字尾沒有 s，加 <b>\'s</b>。', 'two ladies → the ladies<b>\'</b> hats', 'children → the children<b>\'s</b> toys'],
  '比較級': ['🐘🐭', '兩個比一比：短的字加 <b>er</b>；字尾 y 變 i 再加 er；長的字前面放 <b>more</b>。', 'light → light<b>er</b>　happy → happ<b>ier</b>', 'beautiful → <b>more</b> beautiful'],
  '最高級': ['🥇', '三個以上的第一名：<b>the</b>＋字尾 <b>est</b>；字尾 y 變 i 再加 est；長的字前面放 <b>most</b>。', 'light → the light<b>est</b>（不用多加 i）', 'easy → the eas<b>iest</b>　good → the <b>best</b>'],
  '代名詞': ['👉👧', '先看空格<b>在說什麼</b>，再選字：', '誰做動作：<b>They</b> run fast.', '動作或 to、with 的後面：Look at <b>me</b>.', '東西是誰的：<b>my</b> cup（後面有東西）／ It is <b>mine</b>.（後面沒有）', '動作回到自己：She saw <b>herself</b> in the mirror.', '<b>its</b> 牠的　<b>it\'s</b> ＝ it is'],
  '字尾 y 變化': ['🔤➡️ℹ️', 'y 前面是子音：y 變 <b>i</b>；y 前面是 a、e、i、o、u：y <b>不變</b>。', 'baby → bab<b>ies</b>　study → stud<b>ied</b>', 'play → pla<b>yed</b>　toy → to<b>ys</b>'],
  '不規則過去式': ['⏪', '有些動作的過去式不加 ed，<b>整個字會變</b>，要記起來。', 'have → <b>had</b>　go → <b>went</b>', 'see → <b>saw</b>　buy → <b>bought</b>', '少數完全不變：put → <b>put</b>'],
  '閱讀故事': ['📖', '先看問的是什麼字，再回句子裡找。', '<b>Who</b> 誰　<b>When</b> 什麼時候', '<b>Where</b> 哪裡　<b>Why</b> 為什麼', '<b>lesson</b> 故事教我們的道理'],
  '閱讀寫句子': ['✍️', '寫完句子，檢查<b>四件事</b>。', '① 開頭<b>大寫</b>　② 名字<b>大寫</b>（<b>G</b>reen <b>P</b>ark）', '③ <b>拼字</b>　④ 句尾的<b>句點</b> <b>.</b>'],
  '閱讀・草莓的一生': ['🍓', '草莓長大的順序：', '<b>seed</b> 種子 → <b>sprout</b> 冒芽 → <b>seedling</b> 小苗', '→ <b>mature plant</b> 長大 → <b>flowers</b> 開花 → <b>fruit</b> 果實'],
  '看圖自然發音': ['🖼️', '先說出圖裡的東西，再慢慢唸，聽少了哪個音。', '<b>kn</b> 的 k 不出聲：<b>kn</b>ot、<b>kn</b>ob', '字尾有 <b>e</b>，母音唸自己的名字：twin<b>e</b>、crat<b>e</b>'],
  'was 和 were': ['🌳', '以前有什麼：看後面的東西，<b>一個</b>用 <b>was</b>，<b>兩個以上</b>用 <b>were</b>。', 'There <b>was</b> a big tree.（一棵）', 'There <b>were</b> three birds.（三隻）', 'milk、juice 不能一個一個數，也用 <b>was</b>'],
  '字尾雙寫過去式': ['👯', '短的字，最後是「<b>子音＋母音＋子音</b>」：最後一個字母<b>多寫一次</b>，再加 ed。', 'hop → hop<b>ped</b>　stop → stop<b>ped</b>', '兩個母音就不用：cook → cook<b>ed</b>', '最後是 <b>x、w、y</b> 也不用：fix → fix<b>ed</b>　snow → snow<b>ed</b>　play → play<b>ed</b>'],
  '過去式（規則 -ed）': ['⏪', '昨天做的事：動作後面加 <b>ed</b>；字尾是 e 只加 <b>d</b>。', 'cook → cook<b>ed</b>', 'save → save<b>d</b>'],
  '自然發音・短母音': ['🗣️', '兩個子音夾一個母音，母音通常唸<b>短短的音</b>。', 'c<b>a</b>t　b<b>e</b>d　p<b>i</b>g', 'd<b>o</b>g　s<b>u</b>n'],
  '自然發音・長母音（magic e）': ['🪄', '字尾有魔法 <b>e</b>：e 不出聲，前面的母音唸<b>自己的名字</b>。', 'cap → c<b>a</b>p<b>e</b>', 'kit → k<b>i</b>t<b>e</b>', 'u 有兩種：c<b>u</b>be 唸「ㄧㄨ」，r<b>u</b>de 唸「ㄨ」'],
  '自然發音・不發音字母（kn／wr／sc）': ['🤫', '有些字母會躲起來<b>不出聲</b>。', '<b>k</b>nee 的 k 不唸', '<b>w</b>rite 的 w 不唸'],
  '自然發音・字首雙字母（sh／ch）': ['👂', '兩個字母合起來，只唸<b>一個音</b>。', '<b>sh</b>：<b>sh</b>ip、<b>sh</b>oe', '<b>ch</b>：<b>ch</b>air、<b>ch</b>in'],
  '自然發音・字尾雙字母（sh／ch／th／ph）': ['👂', '字尾的兩個字母合起來，只唸<b>一個音</b>。', 'fi<b>sh</b>　lun<b>ch</b>', 'ba<b>th</b>　gra<b>ph</b>'],
  '現在式第三人稱': ['🕺', '他、她、牠<b>每天</b>做的事：動作後面加 <b>s</b> 或 <b>es</b>。', 'He run<b>s</b> every day.', 'She go<b>es</b> to school every day.'],
  '加法': ['➕', '先加個位，<b>滿 10 就進 1</b>，再加十位。', '36＋28：6＋8＝14，寫 4 進 1', '3＋2＋1＝6 → 64'],
  '減法': ['➖', '個位不夠減，就跟十位<b>借 1 當 10</b>。', '58－19：18－9＝9', '十位 5 借走 1 剩 4，4－1＝3 → 39'],
  '乘法（小二）': ['✖️', '每一份<b>一樣多</b>，就用乘法。', '4 盒、每盒 6 顆 → 6×4', '6×4＝24'],
  '除法': ['➗', '<b>平均分</b>就用除法，用乘法想答案。', '24÷4：4 乘多少是 24？', '4×6＝24 → 6'],
  '近反義詞': ['🔁', '先看題目要<b>相近</b>還是<b>相反</b>，再把詞放進句子唸唸看。', '相近：開心、快樂', '相反：開心、難過'],
  '形近字': ['🔍', '長得很像的字，看<b>部首</b>就知道意思。', '晴：有「日」，跟太陽有關', '清：有「水」，跟水有關'],
  '多音字': ['🗣️', '同一個字，<b>意思不同，讀音就不同</b>。', '長大：ㄓㄤˇ', '很長：ㄔㄤˊ'],
  '標點': ['✏️', '把句子唸一遍，看它是<b>說完、在問，還是很驚訝</b>。', '說完了用「。」　在問用「？」', '很驚訝、很高興用「！」'],
  '關聯詞': ['🔗', '先想兩句話的<b>關係</b>，再選詞。', '有原因：因為……所以……', '意思轉彎：雖然……但是……']
};
// 代名詞答錯時，照那一題的文法類型給小卡（成績和弱點統計仍然合在「代名詞」一項）
const PCARD = {
  sub: ['代名詞・主格（誰）', '🏃', '<b>「誰」</b>做動作，放在動作<b>前面</b>：I、he、she、we、they。', '<b>We</b> play ball.（誰打球？我們）', '<b>She</b> is happy.（誰很開心？她）'],
  obj: ['代名詞・受格', '👉👧', '放在<b>動作後面</b>，或 to、with、for、next to 的<b>後面</b>：me、him、her、us、them。', 'I sit next to <b>her</b>.（next to 後面）', 'I will call <b>him</b>.（動作 call 後面）'],
  pos: ['代名詞・所有格（誰的）', '🎒', '說東西是<b>誰的</b>。後面<b>有</b>東西的名字：my、her、their；<b>沒有</b>：mine、hers、theirs。', 'It is <b>her</b> bag. → The bag is <b>hers</b>.', '<b>My</b> kite is big. → <b>Mine</b> is big.（is 不是東西的名字）'],
  self: ['代名詞・反身（自己）', '🪞', '動作<b>回到自己</b>身上：myself、himself、herself。', 'He did not hurt <b>himself</b>.（沒有弄傷他自己）', '男生用 <b>himself</b>，女生用 <b>herself</b>'],
  its: ['its 和 it\'s', '🐶', '<b>its</b> 是「牠的」，後面接東西；<b>it\'s</b> 就是 <b>it is</b>。', 'The dog wags <b>its</b> tail.（牠的尾巴）', '把 <b>it is</b> 放進去唸得通，就用 <b>it\'s</b>：<b>It\'s</b> sunny.']
};
// 題目有標類型就照標的；其他單元的代名詞題，看答案和空格後面有沒有接字
export function pronType(q) {
  if (PCARD[q.pron]) return q.pron;
  const a = String(q.answer || '').toLowerCase(), noun = /_{2,}\s+[a-z]/i.test(q.q || '');
  if (/^it'?s$/.test(a)) return 'its';
  if (/self$/.test(a)) return 'self';
  if (/^(my|mine|your|yours|his|hers|our|ours|their|theirs)$/.test(a) || (a === 'her' && noun)) return 'pos';
  if (/^(me|him|her|us|them)$/.test(a)) return 'obj';
  return /^(you|it)$/.test(a) && !/^\s*_{2,}|[.!?]\s*_{2,}/.test(q.q || '') ? 'obj' : 'sub';
}
// 比較級、最高級、過去式單元裡，規則不一樣的題目另外給小卡（v445；成績和弱點統計仍合在原本的題型）
const XCARD = {
  very: ['very＋原來的字', '👍', '前面有 <b>very</b>，又沒有跟別人比：用<b>原來的字</b>，不加 er、est，也不加 more、most。', 'very <b>tall</b>（✘ very taller）', 'very <b>beautiful</b>（✘ very more beautiful）'],
  order: ['排順序', '📏', '一句一句看<b>誰比誰更……</b>，在紙上排成一排，再看題目要<b>從哪一邊開始</b>。', 'Ben is taller than Amy. → Ben ＞ Amy', 'Tom is taller than Ben. → Tom ＞ Ben ＞ Amy', '從最高排到最矮：Tom, Ben, Amy；從最矮開始就<b>反過來</b>'],
  xwy: ['過去式・字尾 x、w、y', '✋', '最後是「母音＋<b>x、w、y</b>」：<b>不用雙寫</b>，直接加 <b>ed</b>。', 'fix → fix<b>ed</b>（✘ fixxed）', 'snow → snow<b>ed</b>　play → play<b>ed</b>']
};
export function ruleType(q) {
  if (q.subj !== 'english') return '';
  const t = q.q || '', a = String(q.answer || ''), k = skill(q);
  if (/^(比較級|最高級)$/.test(k)) return /\bvery _{2,}/i.test(t) && !/ than /i.test(t) && !/^(more|most|the) |(er|est)$/i.test(a) ? 'very' : a.split(',').length >= 3 && / than /i.test(t) ? 'order' : '';
  return k === '過去式（規則 -ed）' && /[aeiou][xwy]ed$/i.test(a) ? 'xwy' : '';
}
// 逐題教學卡（v468）：大題型的規則跟這一題的答案不合時，照題號換一張；成績和弱點統計不變
const ECARD = {
  base: ['沒有跟別人比', '👍', '沒有說<b>比誰</b>更怎麼樣：用<b>原來的字</b>，不加 er、est。', 'The train is <b>fast</b>.（只說它很快）', '有比才變：A train is fast<b>er</b> than a bus.', 'friendly 本來就是 ly 結尾：a <b>friendly</b> boy（友善的男孩）'],
  burn: ['burn 的過去式', '🔥', 'burn 有<b>兩種</b>過去式，兩種都對。', 'burn → <b>burned</b>（直接加 ed）', 'burn → <b>burnt</b>（也可以這樣寫）'],
  lie: ['lie 有兩個意思', '🤥🛏️', '先看是哪個意思，過去式不一樣。', '說謊：lie → <b>lied</b>（字尾有 e，只加 d）', '躺下：lie → <b>lay</b>（整個字會變）'],
  same: ['過去式不會變', '🟰', '有些字的過去式跟原來<b>一模一樣</b>，也不加 ed。', 'put → <b>put</b>　let → <b>let</b>', 'hurt → <b>hurt</b>　cut → <b>cut</b>'],
  be: ['was 和 were', '⏪', '以前的「是」：先看<b>前面是誰</b>。', 'I、he、she、it → <b>was</b>', 'we、you、they → <b>were</b>'],
  two: ['there 後面有兩樣東西', '👀', '只看<b>最前面</b>（離空格最近）的那一樣。', 'There <b>was</b> <u>a cat</u> and a mouse.（最前面是一隻）', 'There <b>were</b> <u>two dogs</u> and a cat.（最前面是兩隻）'],
  uu: ['長母音 u 有兩種唸法', '🪈', '唸唸看，聽開頭有沒有「<b>一</b>」的音。', '唸「<b>ㄨ</b>」：fl<b>u</b>te、r<b>u</b>de、gl<b>ue</b>、r<b>u</b>le、pl<b>u</b>me', '唸「<b>ㄧㄨ</b>」（字母 u 的名字）：c<b>u</b>be、m<b>u</b>te、f<b>u</b>se'],
  tube: ['tube 的 u', '🪄', '字尾的 e 不出聲，u 唸<b>長長的音</b>。', 't<b>u</b>b（短音，浴缸）→ t<b>u</b>b<b>e</b>（長音，管子）'],
  odd: ['找出不一樣的音', '👂', '每個字慢慢唸，只聽<b>中間的母音</b>：五個一樣，一個不同。', '短短的音：c<b>a</b>t、b<b>e</b>d、p<b>i</b>g、d<b>o</b>g、s<b>u</b>n', '長長的音：n<b>a</b>me、n<b>ee</b>d、l<b>i</b>ke、r<b>u</b>de'],
  sc: ['sc 唸 s', '🤫', 'sc 後面是 <b>e、i</b>：c 不出聲，只唸 <b>s</b>。', '<b>sc</b>ene、<b>sc</b>ent、<b>sc</b>issors、<b>sc</b>ience', '後面是別的字母，就要唸 k：<b>sc</b>hool、<b>sc</b>an'],
  shch: ['sh 和 ch', '👂', '兩個字母合起來，只唸<b>一個音</b>。', '<b>sh</b>：<b>sh</b>ip、fi<b>sh</b>', '<b>ch</b>：<b>ch</b>air、lun<b>ch</b>'],
  toe: ['oe 的唸法', '🦶', 'oe 合起來唸 <b>o</b> 的名字，e 不出聲。', 't<b>oe</b> 腳趾　d<b>oe</b> 母鹿'],
  spec: ['母音要特別記的字', '⭐', '這幾個字不照規則唸，要記起來。', 'g<b>i</b>ve：字尾有 e，i 還是<b>短音</b>', 'f<b>i</b>nd、gr<b>i</b>nd：沒有 e，i 卻唸<b>自己的名字</b>']
};
const QCARD = {
  'tr-cb01': 'base', 'tr-cb02': 'base', 'tr-ir04': 'burn', 'tr-ir05': 'lie', 'tr-x16': 'lie', 'tr-x11': 'be', 'tr-x12': 'be', 'tr-x28': 'be', 'tr-bq01': 'two', 'tr-bq02': 'two',
  'tr-la12': 'uu', 'tr-la14': 'uu', 'tr-la16': 'uu', 'tr-la18': 'uu', ph2024: 'uu', ph2015: 'tube', ph2020: 'tube', 'tr-sh07': 'odd', 'tr-sh08': 'odd', 'tr-sh09': 'odd', 'tr-sh10': 'odd', 'tr-sh11': 'odd',
  ph2055: 'sc', ph2059: 'sc', ph2061: 'sc', ph2068: 'sc', ph2069: 'sc', 'tr-kn04': 'sc', 'tr-kn06': 'sc', 'tr-pv03': 'shch', 'tr-pv04': 'shch', 'tr-pv05': 'shch', 'tr-pv06': 'shch', 'tr-pv07': 'shch', 'tr-pv08': 'shch', 'tr-pv09': 'shch', 'tr-pv10': 'shch',
  'tr-pv17': 'toe', 'tr-pv18': 'spec', 'tr-pv19': 'spec', 'tr-pv20': 'spec',
  'tr-pv11': '=自然發音・短母音', 'tr-pv12': '=自然發音・短母音', 'tr-pv13': '=自然發音・短母音', 'tr-pv14': '=自然發音・短母音', 'tr-pv15': '=自然發音・長母音（magic e）', 'tr-pv16': '=自然發音・長母音（magic e）', gp2059: '=字尾 y 變化', gp2073: '=字尾 y 變化', gp2071: '=was 和 were'
};
const ENDE = /^(close|save|live|like|arrive|move|decide|hope|smile|dance|bake|place|invite|chase|love|use|share|wave|change|taste|race|hate|believe|solve)d$/;
// 過去式的小卡直接用這一題的字當例子（invite 只加 d、plan 雙寫 n）
function own(q, k) {
  const a = String(q.answer || ''), b = a.slice(0, -1), s = a.slice(0, -3);
  if (k === '過去式（規則 -ed）' && ENDE.test(a)) return ['過去式・字尾是 e', '⏪', '字尾<b>已經有 e</b>：只加 <b>d</b>，不用再加 ed。', `${b} → ${b}<b>d</b>（✘ ${b}ed）`, '最後一個字母也不用雙寫'];
  if (k === '字尾雙寫過去式' && /([a-z])\1ed$/.test(a)) return [k, '👯', `最後是「<b>子音＋母音＋子音</b>」：最後的 <b>${s.slice(-1)}</b> 多寫一次，再加 ed。`, `${s} → ${s}<b>${s.slice(-1)}ed</b>（✘ ${s}ed）`, '兩個母音就不用：cook → cook<b>ed</b>'];
  return k === '不規則過去式' && /^(hurt|let|put|cut|hit|shut|cost|set)$/.test(a) ? ECARD.same : null;
}
const fill = q => { const t = esc(q.q).replace(/\s+/g, ' '); return /_{2,}/.test(t) ? t.replace(/_{2,}/, `<b>${esc(q.answer)}</b>`) : `${t} → <b>${esc(q.answer)}</b>`; };
const card = (k, ex = []) => CARD[k] || ['💡', '看清楚題目，把每個選項都放進去想一想。', ...ex.map(fill)];
const box = (k, [ic, rule, ...e]) => `<div class="tr-c"><div class="ic">${ic}</div><div><h4>${esc(k)}</h4><p>${rule}</p>${e.map(x => `<small>・${x}</small>`).join('')}</div></div>`;
const cardHTML = (k, ex) => box(k, card(k, ex));
export const noteHTML = q => { const k = skill(q), c = QCARD[q.id], o = c ? ECARD[c] : own(q, k); if (o) return box(o[0], o.slice(1)); if (c) return cardHTML(c.slice(1)); if (k === '代名詞') { const [n, ...c] = PCARD[pronType(q)]; return box(n, c); } const x = XCARD[ruleType(q)]; if (x) return box(x[0], x.slice(1)); return CARD[k] ? cardHTML(k) : ''; };   // 答錯時的小卡

// 每個題型最近的成績（照作答紀錄；題庫找不到的題，用紀錄裡的單元）
async function stats() {
  const bank = await QE.loadBank(), by = new Map(bank.map(q => [q.id, skill(q)])), S = {}, from = Date.now() - 30 * 864e5;
  const L = QE.data().log; for (let i = L.length - 1; i >= 0 && L[i][0] >= from; i--) { const e = L[i], k = by.get(e[1]) || e[2], s = S[k] ||= { k, subj: grp(e[3]), n: 0, ok: 0 }; if (s.n < LAST) { s.n++; s.ok += e[4]; } }
  const P = {}; for (const q of bank) if (mc(q) && QE.subjOn(q.subj) && QE.weight(q) > 0 && !QE.doneToday(q)) (P[skill(q)] ||= []).push(q);
  return { S, P, bank };
}
export async function weak() {
  const { S, P, bank } = await stats();
  const L = Object.values(S).filter(s => s.n >= NEED && s.ok / s.n < 0.9 && P[s.k]?.length >= 4 && QE.subjOn(s.subj)).sort((a, b) => a.ok / a.n - b.ok / b.n || b.n - a.n);
  return { L, S, P, bank };
}
// 挑 3 個題型：每一格先照家長的科目比例決定科目，再拿那科最弱的
function choose(L) {
  const set = QE.settings().subj || {}, auto = !Object.values(set).some(v => v > 0), left = [...L], out = [];
  while (out.length < 3 && left.length) { const ks = [...new Set(left.map(s => s.subj))]; let r = Math.random() * ks.reduce((a, k) => a + (auto ? 1 : set[k]), 0), k = ks[0];
    for (const x of ks) if ((r -= auto ? 1 : set[x]) <= 0) { k = x; break; }
    out.push(left.splice(left.findIndex(s => s.subj === k), 1)[0]); }
  return out;
}
async function plan() {
  const { L, S, P, bank } = await weak(), W = choose(L), qs = [], has = new Set(), key = q => q.q + '|' + q.answer, put = a => { for (const q of a) if (qs.length < N && !has.has(key(q))) { has.add(key(q)); qs.push(q); } };
  W.forEach((w, i) => put(QE.pick(P[w.k], Math.floor(N / W.length) + (i < N % W.length ? 1 : 0), { any: true, strict: true }).slice(0, W.length === 1 ? 6 : N)));
  if (qs.length < N && W.length) put(QE.pick(W.flatMap(w => P[w.k]).filter(q => !has.has(key(q))), W.length === 1 ? 0 : N - qs.length, { any: true, strict: true }));
  if (qs.length < N) put(await QE.draw(N - qs.length, { ok: q => mc(q) && !has.has(key(q)) }));
  return { W, S, qs: mix(qs), bank };
}
const CSS = `
#qPan .tr-c{display:flex;gap:14px;align-items:center;background:#0004;border-radius:14px;padding:10px 16px;margin-top:8px;text-align:left}#qPan .tr-c .ic{font-size:40px;min-width:76px;text-align:center}
#qPan .tr-c h4{margin:0;font-size:20px;color:#9ae8ff}#qPan .tr-c p{margin:2px 0;font-size:20px;line-height:1.45}#qPan .tr-c small{display:block;font-size:18px;line-height:1.5;color:#ffe9b0}#qPan .tr-c b{color:#ffe27a}
#qPan .tr-r{display:grid;grid-template-columns:1fr auto auto;gap:8px 18px;align-items:center;background:#0004;border-radius:14px;padding:12px 18px;font-size:20px}#qPan .tr-r i{font-style:normal;color:#9ae8ff;font-size:17px}#qPan .tr-r .up{color:#8dffb0}#qPan .tr-r b{color:#ffe27a}
@media (max-width:600px),(max-height:520px){#qPan .tr-c{padding:6px 10px;gap:8px;margin-top:5px}#qPan .tr-c .ic{font-size:26px;min-width:46px}#qPan .tr-c h4,#qPan .tr-c p{font-size:15px}#qPan .tr-c small{font-size:14px}#qPan .tr-r{font-size:16px;padding:8px 10px;gap:5px 10px}#qPan .tr-r i{font-size:14px}}`;
const pct = ([a, n]) => Math.round(a / n * 100);
export const css = () => { if (!document.getElementById('trCss')) { const s = document.createElement('style'); s.id = 'trCss'; s.textContent = CSS; document.head.appendChild(s); } };
let busy = false;
// name：誰帶你練；pause(v)、gold(n) 由城鎮提供；done()：結束後（回到書庫畫面）
export async function train({ name = '墨老', pause, gold, done } = {}) {
  if (busy) return; busy = true;
  try {
    css();
    const s0 = load(), id = `train-${s0.d}-${s0.n}`, old = turnLoad()[id], P = await plan(); let qs = P.qs, ks = P.W.map(w => w.k);
    if (old?.qs?.length && old.qs.every(QE.askOK)) { qs = old.qs; ks = old.ks || []; }   // 上次練到一半：接著練
    if (!qs.length) return void await new Promise(r => { const b = open('🎯 弱點特訓', { pause, leave: '知道了', shutCb: r }); b.innerHTML = '<div class="tq-sub" style="text-align:center;font-size:19px;padding:18px 6px">📡 題目還沒下載好，連上網路再試一次！</div>'; });   // v441
    const ex = {}; for (const k of new Set(qs.map(skill))) if (!CARD[k]) { const used = new Set(qs.map(q => q.id)); ex[k] = P.bank.filter(q => skill(q) === k && mc(q) && !q.passage && !q.pic && !used.has(q.id)).slice(0, 2); }
    const go = await new Promise(r => { let ok = false; const b = open('🎯 弱點特訓', { pause, page: `${N} 題`, leave: '先離開', key: k => { if (k === 'Enter') b.querySelector('.go').click(); }, shutCb: () => r(ok) });
      b.innerHTML = `<div class="tq-sub" style="text-align:center;font-size:19px;color:#9ae8ff">${ks.length ? '先看規則小卡，再來練習。答錯沒關係，不會扣血！' : '今天先綜合練習，多答幾題就會找出最需要練的題型。'}</div>${ks.map(k => cardHTML(k, ex[k])).join('')}<div class="ft" style="margin-top:10px"><button class="go">${old?.i ? `接著練 ▶ 第 ${old.i + 1} 題` : '我看懂了，開始 ▶'}</button></div>`;
      b.querySelector('.go').onclick = () => { ok = true; shut(); }; });
    if (!go) return;
    const r = await quizRun(id, { qs, extra: { ks }, name, title: '🎯 弱點特訓', pause, src: SRC, sub: '慢慢想，答錯會再看一次規則', done: '看結果 ▶', note: noteHTML });
    if (!r.ok || !r.total) return;
    const s = load(), now = {}, tot = [0, 0]; r.qs.forEach((q, i) => { const a = now[skill(q)] ||= [0, 0]; a[1]++; tot[1]++; if (r.fr[i]) { a[0]++; tot[0]++; } });
    const last = s.h.at(-1), lt = last && Object.values(last.s).reduce((a, x) => [a[0] + x[0], a[1] + x[1]], [0, 0]), first = !s.got;
    const show = ks.length ? ks.filter(k => now[k]) : Object.keys(now).slice(0, 4);
    const rows = show.map(k => { const p = s.h.findLast(h => h.s[k])?.s[k], b = P.S[k], v = pct(now[k]), u = p ? pct(p) : b?.n >= NEED ? Math.round(b.ok / b.n * 100) : null;
      return `<span>${esc(k)}</span><i>${u == null ? '第一次練' : `${p ? '上次' : '平常'} ${u}%`}</i><b class="${u != null && v > u ? 'up' : ''}">這次 ${v}%${u != null && v > u ? ' ⬆' : ''}</b>`; }).join('');
    s.h.push({ t: Date.now(), s: now }); if (s.h.length > 60) s.h.shift(); s.n++; s.got = 1; save(s);
    if (first) { gold?.(GOLD); addPotion('small', 1); }
    await new Promise(res => { const b = open('🎯 特訓完成！', { pause, leave: '關閉', key: k => { if (k === 'Enter') shut(); }, shutCb: res });
      b.innerHTML = `<div class="q">第一次就答對 <b>${tot[0]} / ${tot[1]}</b> 題${lt ? `（上次 ${lt[0]} / ${lt[1]}）` : ''}<br>${first ? `得到 <b>💰 ${GOLD}</b>、<b>🧪 星露小藥水 ×1</b>` : '今天的獎勵已經領過了，多練一次更厲害！'}</div><div class="tr-r" style="margin-top:10px">${rows}</div><div class="ft" style="margin-top:12px"><button class="go">好！</button></div>`;
      b.querySelector('.go').onclick = shut; });
  } finally { busy = false; done?.(); }
}
export const today = () => { const s = load(); return { n: s.n | 0, got: !!s.got, h: s.h }; };
// 冒險手冊的一頁
export async function page() {
  const { L } = await weak(), t = today(), can = !!window.__TRAIN;
  const C = await import('./考前刷題.js');
  return `<div class="q" style="border-color:#9ae8ff"><div class="n"><b>⏳ 精神時光屋</b><small>${can ? '選首領一邊戰鬥一邊刷題，還有「👑 首領連戰」和「♾️ 無限首領戰」' : '回到城鎮就能去'}</small></div>${can ? '<button class="tab on" style="flex:none;padding:11px 20px" data-room>出發 ▶</button>' : ''}</div>
    <div class="q" style="border-color:#ffe27a"><div class="n"><b>📚 考前刷題</b><small>${can ? C.cardLine() : '回到城鎮就能刷題'}</small></div>${can ? '<button class="tab on" style="flex:none;padding:11px 20px" data-cram>開始刷題 ▶</button>' : ''}</div>
    <div class="sum">🎯 每天練 ${N} 題，專門練最近最常錯的題型。${t.got ? '今天的獎勵領過了，還可以再練。' : `今天完成可以得到 💰 ${GOLD}、🧪 星露小藥水 ×1`}</div>
    <div class="q"><div class="n"><b>${can ? '現在就來練習' : '回到城鎮就能練習'}</b><small>${can ? `今天練完 ${t.n} 回合` : '星落鎮、石語城、潮汐港都可以，也可以找秘笈書庫的墨老'}</small></div>${can ? '<button class="tab on" style="flex:none;padding:11px 20px" data-tr>開始 ▶</button>' : ''}</div>`
    + (L.length ? L.slice(0, 5).map(s => `<div class="q"><div class="n"><b>${esc(s.k)}</b><small>最近 ${s.n} 題答對 ${s.ok} 題</small></div><span class="tag t-on">可以更好</span></div>`).join('') : '<div class="q"><div class="n"><b>還沒找到弱點</b><small>多答幾題，就會知道最需要練哪一種</small></div></div>');
}
if (typeof window !== 'undefined') window.__TRN = { train, weak, skill, plan, load, CARD, PCARD, pronType, noteHTML };   // 測試用
