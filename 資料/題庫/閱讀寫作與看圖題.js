// v467：閱讀寫作模擬考、5W 故事、草莓小考、看圖題（圖用 Tripo 做，放在 資料/題圖/）。故事段落是照考卷重點重新寫的短句
// 一題 = [題目, 答案, [5 個錯的], 發音提示, 說明, 圖檔]
const BLANK = w => `這是 ${w}，空格要填什麼？`, PIC = zh => `這張圖是哪個英文字？${zh ? `（${zh}）` : ''}`, W = (s, q) => `${s ? `「${s}」` : ''}${q} 哪一句<b>完全</b>寫對？`.replace(/<\/?b>/g, '');
// 看圖：字母和拼字
export const PV = [
  [BLANK('___ot（繩結）'), 'kn', ['n', 'k', 'wr', 'gn', 'nk'], '', 'knot 的 k 不出聲。', 'knot.webp'],
  [BLANK('___ob（門把）'), 'kn', ['n', 'k', 'wr', 'gn', 'nk'], '', 'knob 的 k 不出聲。', 'knob.webp'],
  [BLANK('lea___（牽狗的繩子）'), 'sh', ['ch', 'th', 'ph', 's', 'tch'], '', 'leash 的字尾是 sh。', 'leash.webp'],
  [BLANK('___ampoo（洗髮精）'), 'sh', ['ch', 'th', 'ph', 's', 'tch'], '', 'shampoo 的開頭是 sh。', 'shampoo.webp'],
  [BLANK('___awl（披肩）'), 'sh', ['ch', 'th', 'ph', 's', 'tch'], '', 'shawl 的開頭是 sh。', 'shawl.webp'],
  [BLANK('___ime（風鈴、鐘聲）'), 'ch', ['sh', 'th', 'ph', 'c', 'tch'], '', 'chime 的開頭是 ch。', 'chime.webp'],
  [BLANK('mat___（火柴）'), 'ch', ['sh', 'th', 'ph', 'k', 's'], '', 'match 的字尾是 ch。', 'match.webp'],
  [BLANK('ben___（長椅）'), 'ch', ['sh', 'th', 'ph', 'k', 'tch'], '', 'bench 的字尾是 ch。', 'bench.webp'],
  [BLANK('bru___（梳子）'), 'sh', ['ch', 'th', 'ph', 's', 'tch'], '', 'brush 的字尾是 sh。', 'brush.webp'],
  [BLANK('bu___（矮樹叢）'), 'sh', ['ch', 'th', 'ph', 's', 'tch'], '', 'bush 的字尾是 sh。', 'bush.webp'],
  [BLANK('l___d（鍋蓋）'), 'i', ['e', 'a', 'o', 'u', 'ie'], '', 'lid 是短母音 i。', 'lid.webp'],
  [BLANK('pl___g（插頭）'), 'u', ['a', 'o', 'i', 'e', 'oo'], '', 'plug 是短母音 u。', 'plug.webp'],
  [BLANK('cl___m（蛤蜊）'), 'a', ['e', 'i', 'o', 'u', 'ai'], '', 'clam 是短母音 a。', 'clam.webp'],
  [BLANK('sp___ll（打翻、灑出來）'), 'i', ['e', 'a', 'o', 'u', 'ie'], '', 'spill 是短母音 i。', 'spill.webp'],
  [PIC('細麻繩'), 'twine', ['twin', 'twinne', 'twien', 'tween', 'twime'], '', 'twine 有不出聲的 e，i 唸自己的名字；twin 是雙胞胎。', 'twine.webp'],
  [PIC('大木箱'), 'crate', ['crat', 'craet', 'creat', 'grate', 'crite'], '', 'crate 有不出聲的 e，a 唸自己的名字。', 'crate.webp'],
  [PIC('箭頭指的地方'), 'toe', ['to', 'tow', 'teo', 'heel', 'nose'], '', 'toe 是腳趾，oe 唸 o 的名字。', 'toe.webp'],
  ['哪一組的母音念法<b>一樣</b>？'.replace(/<\/?b>/g, ''), 'find／wipe', ['give／dive', 'cap／cape', 'plan／sled', 'smog／smoke', 'cut／cute'], '', 'find 和 wipe 的 i 都唸自己的名字；give 的 i 是短音，要特別記。'],
  ['哪一組的母音念法不一樣？', 'give／dive', ['find／wipe', 'pale／cage', 'junk／jump', 'hitched／pick', 'mop／pond'], '', 'give 很特別：字尾有 e，i 還是短音；dive 的 i 唸自己的名字。'],
  ['哪一組的母音念法一樣？', 'crime／grind', ['whip／crime', 'flake／grind', 'tub／tune', 'hop／hope', 'cab／cape'], '', 'crime 和 grind 的 i 都唸自己的名字；grind 沒有 e，要特別記。']
];
// 看圖：單字
export const PW = [
  [PIC('老鷹的寶寶'), 'eaglet', ['eagle', 'eaglit', 'eglet', 'eagled', 'piglet'], '', 'eaglet 是小老鷹；eagle 是大老鷹。', 'eaglet.webp'],
  [PIC('瀑布'), 'waterfall', ['waterfell', 'watterfall', 'waterfull', 'water flow', 'fallwater'], '', 'water（水）＋ fall（落下）＝ waterfall。', 'waterfall.webp'],
  [PIC('鄉下的小村子'), 'village', ['villige', 'vilage', 'villager', 'city', 'villege'], '', 'village 是村子；villager 是村民。', 'village.webp'],
];
// 草莓小考
export const BERRY = [
  ['草莓種子剛剛冒出來的「芽」叫什麼？（只有兩片圓圓的小葉子）', 'sprout', ['seedling', 'flower', 'mature plant', 'fruit', 'runner'], '', 'sprout 是剛冒出來的芽；再長大一點、有了鋸齒葉子，才叫 seedling。', 'sprout.webp'],
  ['這棵草莓比 sprout 大一點，有鋸齒葉子，還很小。它叫什麼？', 'seedling', ['sprout', 'seed', 'flower', 'fruit', 'mature plant'], '', '順序：seed → sprout → seedling → mature plant。', 'seedling.webp'],
  ['草莓的一生：mature plant 之後，接著會長出什麼？', 'flowers', ['sprout', 'seedling', 'seed', 'roots', 'soil'], '', '先開花（flowers），再結果實（fruit）。', 'berryflower.webp'],
  ['草莓的一生，哪一個順序對？', 'seed → sprout → seedling', ['seed → seedling → sprout', 'sprout → seed → seedling', 'seedling → sprout → seed', 'sprout → seedling → seed', 'seedling → seed → sprout'], '', '種子（seed）→ 冒芽（sprout）→ 小苗（seedling）。'],
  ['A baby strawberry plant grows where a runner touches the ___.（匍匐莖碰到哪裡，就長出小草莓苗）', 'soil', ['sky', 'sun', 'leaf', 'fruit', 'flower'], '', 'soil 是泥土，碰到泥土才會長根。'],
  ['草莓變熟的顏色，哪一個順序對？', 'green → white → pink → red', ['green → pink → white → red', 'white → green → pink → red', 'red → pink → white → green', 'pink → white → green → red', 'green → red → white → pink'], '', '先綠、再白、變粉紅，最後才紅。'],
  ['A green strawberry is ___.（綠色的草莓吃起來怎麼樣？）', 'hard and sour', ['soft and sweet', 'hard and sweet', 'soft and salty', 'red and sweet', 'big and spicy'], '', 'hard 是硬硬的，sour 是酸酸的。'],
  ['Strawberries grow best in ___ weather.（草莓最喜歡涼涼的天氣）', 'cool', ['hot', 'cook', 'stormy', 'cute', 'coal'], '', 'cool 是涼爽的。']
];
// 讀一小段再回答
export const STORY = [
  ['「Long ago, a shepherd boy sat on a hilltop and watched the sheep.」 What is the setting of the story?（故事發生的時間和地方）', 'long ago, on a hilltop', ['long ago, in a nest', 'one day, in the village', 'today, on a hilltop', 'last night, by the sea', 'long ago, in a school'], '', 'setting 要看「什麼時候」和「在哪裡」。'],
  ['「The shepherd boy was not fond of his job.」 這句話是說他 ___。', 'did not like his job', ['loved his job', 'lost his job', 'finished his job', 'found a new job', 'did a great job'], '', 'be fond of 是喜歡；not fond of 就是不喜歡。'],
  ['「To stay busy, the boy watched the clouds move softly by.」 What did the boy do to stay busy?', 'He watched the clouds.', ['He counted the sheep.', 'He played with the sheep.', 'He read a book.', 'He took a nap.', 'He talked to a wolf.'], '', '句子裡寫 watched the clouds（看雲）。'],
  ['「The boy tricked the villagers twice. Then a real wolf came, but nobody helped him.」 Why did nobody help him?', 'They thought it was a trick again.', ['They liked the wolf.', 'They had no sheep.', 'The boy was very strong.', 'The wolf was very small.', 'The boy did not need help.'], '', '他騙過大家兩次，大家就不相信他了。'],
  ['「A kind man talked to the boy as they walked back to the village.」 Who talked to the boy?', 'a kind man', ['his teacher', 'his father', 'the wolf', 'a little girl', 'his brother'], '', 'Who 問「誰」，要找人。'],
  ['「Nobody believes a person who tells lies.」 What is the lesson?（這個故事教我們什麼？）', 'It is better to tell the truth.', ['It is fun to play tricks.', 'It is good to tell lies.', 'You must love your job.', 'Wolves are kind animals.', 'Never sit on a hilltop.'], '', 'tell the truth 是說實話，tell lies 是說謊。'],
  ['「A tiny mouse ran across the lion\'s paw by mistake. The lion woke up with a loud roar.」 Why did the lion wake up?', 'A mouse ran across his paw.', ['It started to rain hard.', 'Hunters shouted at him.', 'He was very hungry.', 'A bird sang a song.', 'The mouse called his name.'], '', 'Why 問「為什麼」，看獅子醒來以前發生什麼事。'],
  ['「The lion felt kind and let the mouse run away.」 Which sentence is true?（哪一句是對的？）', 'The lion let the mouse go.', ['The lion refused to let the mouse go.', 'The lion ate the mouse.', 'The mouse let the lion go.', 'The lion was afraid of the mouse.', 'The lion hurt the mouse.'], '', 'let … go 是放走；refused to 是「不肯」，意思相反。'],
  ['「The lion refused to let the mouse go.」 這句話是什麼意思？', '獅子不肯放老鼠走', ['獅子放老鼠走了', '獅子忘了放老鼠走', '老鼠不肯離開', '老鼠不肯放獅子走', '獅子幫老鼠逃走'], '', 'refuse 是「不肯、拒絕」。'],
  ['「The mouse used her sharp teeth to chew through the ropes, and the lion was free.」 How did the mouse help the lion?', 'She chewed the ropes.', ['She called other animals.', 'She found a key.', 'She pulled the net away.', 'She talked to the hunter.', 'She gave him some food.'], '', 'chew 是咬、嚼；rope 是繩子。'],
  ['「The mouse heard the lion\'s cries and ran quickly to find him.」 Which sentence is false?（哪一句是錯的？）', 'The mouse stayed home.', ['The mouse heard the lion.', 'The mouse ran quickly.', 'The lion cried out.', 'The mouse went to find the lion.', 'The mouse did not stay home.'], '', '老鼠跑去找獅子，沒有待在家裡。'],
  ['「A tiny mouse saved a big, strong lion.」 What is the lesson?', 'Even a small friend can help.', ['Never sleep under a tree.', 'Big animals need no friends.', 'Lions are always angry.', 'Small animals are lazy.', 'Never help a lion.'], '', 'even 是「就連」：就連小小的朋友也能幫大忙。'],
  ['A short story with talking animals and a lesson is a ___.（動物會說話、又教我們道理的故事）', 'fable', ['biography', 'nonfiction', 'map', 'recipe', 'dictionary'], '', 'fable 是寓言故事；biography 是寫真人的傳記；nonfiction 是寫真的事。'],
  ['「Last Sunday, I went to the beach with Mia.」 When did it happen?', 'last Sunday', ['the beach', 'with Mia', 'last Friday', 'next Sunday', 'to swim'], '', 'When 問「什麼時候」，要找時間。'],
  ['「Last Sunday, I went to the beach with Mia.」 Where did it happen?', 'at the beach', ['last Sunday', 'with Mia', 'at the farm', 'at school', 'on Friday'], '', 'Where 問「哪裡」，要找地方。'],
  ['「All of Mia\'s cousins were at the beach. The family came together to celebrate her birthday.」 Why did the family come together?', 'to celebrate Mia\'s birthday', ['at the beach', 'all of Mia\'s cousins', 'last Sunday', 'to help Grandpa', 'to buy a kite'], '', 'Why 問「為什麼」，找 to 後面的原因。'],
  ['「All of Ben\'s brothers and I were at Green Park last Friday.」 Who was there?', 'Ben\'s brothers and I', ['Green Park', 'last Friday', 'Ben\'s sisters and I', 'Ben\'s birthday', 'at the park'], '', 'Who 問「誰」，要找人。'],
  ['「Yesterday, I went to Sunny Farm with Chloe. The farm was near the river.」 Where did it happen?', 'at Sunny Farm', ['yesterday', 'with Chloe', 'at Green Park', 'in the morning', 'tomorrow'], '', 'Where 問地方；yesterday 是時間，是 When 的答案。'],
  ['「The family came to the farm to help Grandpa plant vegetables.」 Why did the family come?', 'to help Grandpa plant vegetables', ['at the farm', 'the whole family', 'yesterday morning', 'to eat Grandpa\'s vegetables', 'to celebrate a birthday'], '', 'Why 問「為什麼」：來幫爺爺種菜。'],
  ['「When Debby was little, her home had no electricity. She lit a candle to read at night.」 Why did she light a candle?', 'Her home had no electricity.', ['She liked candles.', 'It was her birthday.', 'Her lamp was too bright.', 'She wanted to cook.', 'She lost her book.'], '', 'no electricity 是沒有電，晚上只好點蠟燭。']
];
// 把答案寫成正確的句子：開頭大寫、專有名詞大寫、拼字、句點
export const WRITE = [
  [W('', '這篇文章的題目是 Lighting Lives。'), 'The title is Lighting Lives.', ['The title is Lighting lives.', 'The title is lighting lives.', 'the title is Lighting Lives.', 'The title is Lighting Lives', 'The tittle is Lighting Lives.'], '', '題目的每個重要的字都要大寫：Lighting Lives。句尾要有句點。'],
  [W('Debby\'s family cooked over a fire.', 'How did her family cook?'), 'Her family cooked over a fire.', ['her family cooked over a fire.', 'Her family cooked over a fire', 'Her family cook over a fire.', 'Her family cooked on a stove.', 'Her famliy cooked over a fire.'], '', '開頭大寫、過去式 cooked、句尾有句點。'],
  [W('Debby lived in Arizona.', 'Where did she live?'), 'She lived in Arizona.', ['She lived in arizona.', 'she lived in Arizona.', 'She lived in Arizona', 'She live in Arizona.', 'She lived in Korea.'], '', '地名 Arizona 要大寫。'],
  [W('Debby wanted to know more about solar power.', 'What did she want to learn?'), 'She wanted to learn about solar power.', ['She wanted to learn about solar power', 'she wanted to learn about solar power.', 'She wanted to learn about swimming.', 'She wanted to learned about solar power.', 'She wantted to learn about solar power.'], '', 'to 後面用原形 learn；want 直接加 ed。'],
  [W('Debby liked her new home because it had electricity.', 'Why did she like it?'), 'Her new home had electricity.', ['Her new home had eletricity.', 'Her new home had solar power.', 'her new home had electricity.', 'Her new home had electricity', 'Her new home have electricity.'], '', 'electricity 中間有 c：e-lec-tri-ci-ty。'],
  [W('People put solar panels on the roof.', 'Where do they put them?'), 'They put them on the roof.', ['They put them on the roof', 'they put them on the roof.', 'They put them in the basement.', 'They puts them on the roof.', 'Thay put them on the roof.'], '', 'They 後面的 put 不加 s，句尾要有句點。'],
  [W('Solar panels cost money, but using the Sun\'s power is free.', 'What is the good news?'), 'There is no cost for using the Sun\'s power.', ['There is no cost for buying the panels.', 'There is no cost for using the Suns power.', 'there is no cost for using the Sun\'s power.', 'There is no cost for using the Sun\'s power', 'There is no cost for use the Sun\'s power.'], '', '買太陽能板要錢，用太陽的能量不用錢。for 後面用 using。'],
  [W('Arizona is very sunny.', 'Why does solar power work well there?'), 'There is a lot of sun.', ['There is a lot of sun', 'there is a lot of sun.', 'There is a lot of sand.', 'There are a lot of sun.', 'There is alot of sun.'], '', 'a lot 要分開寫，句尾要有句點。'],
  [W('Debby taught the children about solar power.', 'What did she teach them?'), 'She taught them about solar power.', ['She teached them about solar power.', 'She taught them about solar power', 'she taught them about solar power.', 'She taught them about water.', 'She taught they about solar power.'], '', 'teach 的過去式是 taught。'],
  [W('', '這是寫真人真事的故事（narrative nonfiction）。'), 'The genre is narrative nonfiction.', ['The genre is narrative nofiction.', 'the genre is narrative nonfiction.', 'The genre is narrative nonfiction', 'The genre is narrative fiction.', 'The gener is narrative nonfiction.'], '', 'non ＋ fiction ＝ nonfiction，n 不要漏掉。'],
  ['「We went to Green Park.」 It happened at ___ behind the school.', 'Green Park', ['the Green Park', 'green park', 'Green park', 'the green park', 'Greens Park'], '', '公園的名字 Green Park 兩個字都大寫，前面不用加 the。'],
  ['Ben is eight years old today. It is his ___ birthday.（第八個生日）', 'eighth', ['eight', 'eightth', 'eigth', 'eighty', 'eights'], '', '「第八」是 eighth，比 eight 多一個 h。'],
  ['「Yesterday was a wonderful day.」 When did it happen? It happened ___.', 'yesterday', ['Yesterday', 'yesturday', 'Yester day', 'yesterdays', 'tomorrow'], '', 'yesterday 不是句子的開頭，y 用小寫。'],
  ['All of Mia\'s ___ were there.（表兄弟姊妹們）', 'cousins', ['counsins', 'cousin', 'cousin\'s', 'cosins', 'cuosins'], '', 'cousin 裡只有一個 n，在最後面；很多人加 s。'],
  ['The family came together to ___ Mia\'s birthday.（慶祝）', 'celebrate', ['celbrate', 'celebrat', 'selebrate', 'celibrate', 'celebrated'], '', 'ce-le-brate，一段一段拼；to 後面用原形。']
];
// 過去式（12/21、12/23 複習卷）
export const IR4 = [
  ['The students ___ their classroom before the teacher arrived.（掃地）', 'swept', ['sweeped', 'sweep', 'swepted', 'sweeping', 'sweeps']],
  ['The little girl ___ her hands when she saw the clown yesterday.（搖一搖）', 'shook', ['shaked', 'shaken', 'shake', 'shooked', 'shaking']],
  ['The farmer ___ up some vegetables in the field last week.（挖）', 'dug', ['digged', 'dig', 'dugged', 'digs', 'digging']],
  ['The wind ___ strongly last night.（風吹）', 'blew', ['blowed', 'blowwed', 'blow', 'blown', 'blows']],
  ['The sun ___ early this morning.（太陽剛才升起來了）', 'rose', ['rised', 'risen', 'rise', 'rosed', 'rising']],
  ['The little girl ___ the paper into small pieces yesterday.（撕）', 'tore', ['teared', 'torn', 'tear', 'tored', 'tears']],
  ['She ___ a strange noise five minutes ago.（聽到）', 'heard', ['heared', 'hear', 'heart', 'hears', 'hearing']],
  ['In the end, the cat ___ up and left.（放棄了）', 'gave', ['gived', 'given', 'give', 'gaved', 'giving']]
];
export const RG4 = [
  ['The dog ___ the cat last night.（追）', 'chased', ['chassed', 'chase', 'chases', 'chasing', 'chaseed']],
  ['They ___ at the joke yesterday.（笑）', 'laughed', ['laught', 'laugh', 'laughd', 'laughs', 'laughing']],
  ['The mouse ___ to eat some cheese yesterday.（想要）', 'wanted', ['want', 'wantted', 'wants', 'wantd', 'wanting']],
  ['The cat ___ outside for a long time last night.（等）', 'waited', ['wait', 'waitted', 'waits', 'waitd', 'waiting']],
  ['The dog ___ loudly last night.（叫）', 'barked', ['barkd', 'barkked', 'bark', 'barks', 'barking']],
  ['She ___ her homework before dinner yesterday.（做完）', 'finished', ['finishd', 'finish', 'finishes', 'finishing', 'finishhed']]
];
export const Y4 = [
  ['Lucy ___ her room before her friends came over yesterday.（整理）', 'tidied', ['tidyed', 'tidy', 'tidies', 'tided', 'tidyied']]
];
// 第 16 週單字
const D = d => `哪個單字的意思是：「${d}」？`;
export const W16 = [
  [D('the light that comes from the moon'), 'moonlight', ['moonlite', 'sunlight', 'nighttime', 'daylight', 'moon night'], '', 'moon（月亮）＋ light（光）＝ moonlight。'],
  [D('to complain in a quiet, angry way'), 'grumble', ['crumble', 'gurmble', 'giggle', 'gamble', 'whistle'], '', 'grumble 是小聲抱怨；crumble 是碎掉。'],
  [D('very happy'), 'delighted', ['dilighted', 'delited', 'lighted', 'angry', 'tired'], '', 'delighted 是非常高興。'],
  [D('a person who lives next to you or near you'), 'neighbor', ['nieghbor', 'neighber', 'stranger', 'teacher', 'nabor'], '', 'neighbor 中間的 gh 不出聲。'],
  [D('to like doing something'), 'enjoy', ['injoy', 'enjoi', 'grumble', 'refuse', 'enter'], '', 'enjoy 是喜歡、享受。'],
  [D('the time when it is dark outside'), 'nighttime', ['nightime', 'daytime', 'lunchtime', 'nitetime', 'sometimes'], '', 'night ＋ time ＝ nighttime，中間有兩個 t。'],
  [D('an exciting trip or experience'), 'adventure', ['advencher', 'adventer', 'telescope', 'aventure', 'homework'], '', 'adventure 是冒險。'],
  [D('a tool that makes faraway things look closer'), 'telescope', ['telescop', 'teliscope', 'microphone', 'television', 'telephone'], '', 'telescope 是望遠鏡，可以看星星。'],
  [D('pictures and stories in your mind while you sleep'), 'dream', ['dreem', 'drame', 'drum', 'cream', 'dram'], '', 'dream 是夢，ea 唸 e 的名字。'],
  [D('a night when children stay at a friend\'s house'), 'sleepover', ['sleepower', 'sleeping bag', 'slipover', 'leftover', 'sleepy'], '', 'sleep（睡）＋ over ＝ sleepover，到朋友家過夜。'],
  ['We looked at the stars through a ___.', 'telescope', ['sleepover', 'moonlight', 'neighbor', 'blanket', 'spoon'], '', '看星星要用望遠鏡。'],
  ['My ___ lives in the house next to mine.', 'neighbor', ['adventure', 'telescope', 'nighttime', 'dream', 'moonlight'], '', '住在隔壁的人是 neighbor。'],
  ['Do not ___ about your homework. Just do it.（抱怨）', 'grumble', ['enjoy', 'dream', 'sleep', 'grumbles', 'grumbled'], '', 'Do not 後面用原形 grumble。'],
  ['I was ___ when I got a new bike for my birthday.（非常高興）', 'delighted', ['delight', 'angry', 'grumble', 'bored', 'sad'], '', '收到新腳踏車會很高興。'],
  ['Six friends stayed at my house last night. We had a ___.', 'sleepover', ['telescope', 'neighbor', 'moonlight', 'classroom', 'bus stop'], '', '朋友來家裡過夜是 sleepover。'],
  ['Last night I had a ___ that I could fly.', 'dream', ['telescope', 'neighbor', 'sleep', 'moonlight', 'grumble'], '', '夢到自己會飛是 have a dream。']
];
export const BE4 = [
  ['There ___ a cat and a mouse in the house last night.（照老師的規則：看最前面的東西）', 'was', ['were', 'are', 'is', 'be', 'been'], '', '最靠近的是 a cat（一隻），所以用 was。'],
  ['There ___ two dogs and a cat in the yard yesterday.（照老師的規則：看最前面的東西）', 'were', ['was', 'are', 'is', 'be', 'been'], '', '最靠近的是 two dogs（兩隻），所以用 were。']
];
