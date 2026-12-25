// 星核巨像「符文密碼」（v406）：看線索猜出胸口的鎖。英雄給 3 條線索，傳說只給前 2 條（前 2 條就足夠猜出唯一答案）
// 英文照藍思 450L；全部經 Codex 盲解比對
// [編號, 3 條線索, 問題, 答案, 5 個錯的選項, 解說]
const EN = [
  ['clock', ['It has a face and two hands.', 'It has no legs.', 'It tells you the time.'], 'What is it?', 'a clock', ['a cat', 'a chair', 'a ball', 'a book', 'a boy'], 'A clock has a face and hands, but no legs.（時鐘）'],
  ['penguin', ['It is a bird.', 'It cannot fly, but it can swim.', 'It lives in a cold place.'], 'What is it?', 'a penguin', ['an eagle', 'a fish', 'a rabbit', 'a parrot', 'a shark'], 'A penguin is a bird that swims but cannot fly.（企鵝）'],
  ['umbrella', ['You hold it over your head.', 'You open it when it rains.', 'It keeps you dry.'], 'What is it?', 'an umbrella', ['a boat', 'a lamp', 'a door', 'a kite', 'a spoon'], 'You open an umbrella in the rain.（雨傘）'],
  ['snowman', ['It is made of snow.', 'It looks like a person.', 'It goes away when it gets hot.'], 'What is it?', 'a snowman', ['a snowball', 'a doll', 'a robot', 'an ice cube', 'a polar bear'], 'A snowman is made of snow and looks like a person.（雪人）'],
  ['spider', ['It has eight legs.', 'It makes a web.', 'It eats bugs.'], 'What is it?', 'a spider', ['an ant', 'an octopus', 'a bee', 'a frog', 'a cat'], 'A spider has eight legs and makes a web.（蜘蛛）'],
  ['moon', ['You can see it in the sky at night.', 'It looks round on some nights and thin on other nights.', 'It goes around the earth.'], 'What is it?', 'the moon', ['the sun', 'a star', 'a cloud', 'a bird', 'a plane'], 'The moon looks round or thin on different nights.（月亮）'],
  ['library', ['You go there to read.', 'You can take books home, but you must bring them back.', 'You must be quiet there.'], 'What place is it?', 'a library', ['a bookstore', 'a park', 'a zoo', 'a bank', 'a farm'], 'You borrow books from a library.（圖書館）'],
  ['banana', ['It is a yellow fruit.', 'It is long, and monkeys like it.', 'You take off the skin before you eat it.'], 'What is it?', 'a banana', ['a lemon', 'an apple', 'a grape', 'a carrot', 'a cherry'], 'A banana is a long, yellow fruit.（香蕉）'],
  ['turtle', ['It walks slowly.', 'It can hide inside its shell.', 'It has four legs.'], 'What is it?', 'a turtle', ['a rabbit', 'a horse', 'a snake', 'a frog', 'a bear'], 'A turtle is slow and hides in its shell.（烏龜）'],
  ['scissors', ['You use them to cut paper.', 'They have two holes for your fingers.', 'Be careful! They are sharp.'], 'What are they?', 'scissors', ['pencils', 'gloves', 'shoes', 'glasses', 'spoons'], 'You cut paper with scissors.（剪刀）'],
  ['winter', ['It comes after fall.', 'It is the coldest time of the year.', 'People wear warm coats.'], 'Which season is it?', 'winter', ['spring', 'summer', 'fall', 'spring and summer', 'summer and fall'], 'Winter comes after fall and is cold.（冬天）'],
  ['fire', ['This person rides in a big red truck.', 'This person helps when there is a fire.', 'This person uses a lot of water.'], 'Who is this person?', 'a firefighter', ['a teacher', 'a farmer', 'a cook', 'a singer', 'a pilot'], 'A firefighter helps when there is a fire.（消防員）'],
];
const ZH = [
  ['umbrella', ['下雨時，人們把它打開，舉在頭上。', '它可以收起來帶著走。', '它讓你不會淋濕。'], '它是什麼？', '雨傘', ['書包', '水桶', '電燈', '窗戶', '風箏'], '下雨時舉在頭上的是雨傘。'],
  ['clock', ['它有長針和短針，卻不會縫衣服。', '它的針每天繞圈圈，告訴你時間。', '它會滴答滴答響。'], '它是什麼？', '時鐘', ['仙人掌', '電風扇', '日曆', '剪刀', '收音機'], '時鐘有長針和短針，告訴我們時間。'],
  ['shadow', ['有光的時候，它會跟著你。', '你走它也走，可是你抓不到它。', '它黑黑的，躺在地上。'], '它是什麼？', '影子', ['小狗', '風', '樹葉', '朋友', '書包'], '影子跟著人走，可是抓不到。'],
  ['firefly', ['牠是會飛的小昆蟲。', '牠的肚子在晚上會發亮。', '夏天的晚上比較容易看到牠。'], '牠是什麼？', '螢火蟲', ['蝴蝶', '蜜蜂', '蚊子', '螞蟻', '蜻蜓'], '晚上肚子會發亮的小昆蟲是螢火蟲。'],
  ['teeth', ['它們又白又硬，住在嘴巴裡。', '吃東西時，我們用它們來咬。', '你早晚都要刷它們。'], '它們是什麼？', '牙齒', ['舌頭', '指甲', '石頭', '湯匙', '頭髮'], '嘴巴裡又白又硬、用來咬東西的是牙齒。'],
];
const NO = ['①', '②', '③'];
const mk = (sub, p) => ([k, clues, ask, a, bad, exp]) => ({ id: `rune-${p}-${k}`, grade: 2, level: 2, diff: 4, subj: sub, unit: '符文密碼', unitId: 'RUNE', tag: (sub === 'english' ? '英文' : '國語') + '・符文密碼', clues, ask, q: clues.map((c, i) => NO[i] + c).join(' ') + ' ' + ask, text: ask, answer: a, options: [a, ...bad], exp });
export const RUNE_EN = EN.map(mk('english', 'en')), RUNE_ZH = ZH.map(mk('chinese', 'zh'));
