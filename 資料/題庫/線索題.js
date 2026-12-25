// 嵐羽鷹王「風捲線索」（v405）：每題都有用得到的句子（need）和風吹來、用不到的句子（junk，兩句）
// 英雄只混進 1 句、傳說混進 2 句。先找出用不到的，再作答。英文照藍思 450L；全部經 Codex 盲解比對
// [編號, 用得到的句子, 用不到的句子, 問題, 答案, 5 個錯的選項, 解說]
const EN = [
  ['key', ['The key is in the blue box.', 'The blue box is under the bed.'], ['The red box is on the desk.', 'The bed is new.'], 'Where is the key?', 'Under the bed', ['On the desk', 'On the bed', 'In the red box', 'Under the desk', 'Behind the door'], 'The key is in the blue box, and the blue box is under the bed.（鑰匙在藍盒子裡，藍盒子在床底下）'],
  ['short', ['Ann is taller than Ben.', 'Ben is taller than Cam.'], ['Cam has a red bike.', 'Ann likes milk.'], 'Who is the shortest?', 'Cam', ['Ann', 'Ben', 'Ann and Ben', 'Ann and Cam', 'Ben and Cam'], 'Ann > Ben > Cam.（安最高，卡姆最矮）'],
  ['lunch', ['Sam eats only fruit for lunch.', 'There is an apple, a cake, and a hot dog on the table.'], ['The table is brown.', 'Sam has a little sister.'], 'What will Sam eat from the table?', 'The apple', ['The cake', 'The hot dog', 'The cake and the apple', 'The cake and the hot dog', 'The hot dog and the apple'], 'Only the apple is a fruit.（桌上只有蘋果是水果）'],
  ['rain', ['It is raining hard today.', 'Dad never rides his bike in the rain.', 'Dad goes to work by bike or by bus.'], ['Dad\'s bike is green.', 'Dad has a big lunch box.'], 'How will Dad go to work today?', 'By bus', ['By bike', 'By train', 'By boat', 'By plane', 'On foot'], 'He does not ride his bike in the rain, so he takes the bus.（下雨不騎車，所以搭公車）'],
  ['pet', ['The pet shop has a bird, a fish, and a rabbit.', 'Lily wants a pet that can fly.'], ['The shop is next to the park.', 'Lily has a blue bag.'], 'Which pet will Lily pick?', 'The bird', ['The fish', 'The rabbit', 'The dog', 'The cat', 'The turtle'], 'Only the bird can fly.（只有鳥會飛）'],
  ['trip', ['School ends on Friday this week.', 'The trip is one day after school ends.'], ['The school has a big yard.', 'Kate has a new hat.'], 'What day is the trip?', 'Saturday', ['Sunday', 'Monday', 'Thursday', 'Friday', 'Wednesday'], 'One day after Friday is Saturday.（星期五的後一天是星期六）'],
  ['home', ['Nina gets home before Jake.', 'Jake gets home before Rosa.'], ['Rosa has long hair.', 'Nina likes red apples.'], 'Who gets home last?', 'Rosa', ['Nina', 'Jake', 'Nina and Jake', 'Jake and Rosa', 'Nina and Rosa'], 'Nina is first, Jake is next, and Rosa is last.（羅莎最後到家）'],
  ['baby', ['The baby sleeps in the room with a yellow door.', 'The room by the stairs has a yellow door.', 'There is only one yellow door in the house.'], ['The baby has a toy duck.', 'The kitchen is big.'], 'Where does the baby sleep?', 'In the room by the stairs', ['In the kitchen', 'In the yard', 'In the car', 'On the stairs', 'In a room with a white door'], 'The only yellow door is on the room by the stairs.（黃色門的房間在樓梯旁）'],
  ['sugar', ['Mom needs sugar for the cake.', 'The sugar is in the green jar.'], ['The kitchen is clean.', 'Mom has a new hat.'], 'Which jar will Mom open to make the cake?', 'The green jar', ['The red jar', 'The blue jar', 'The black jar', 'The white jar', 'The yellow jar'], 'She needs sugar, and it is in the green jar.（糖在綠罐子裡）'],
  ['storm', ['The dog hides when it hears a loud sound.', 'The storm is very loud tonight.'], ['The dog has brown ears.', 'The dog ate fish this morning.'], 'What will the dog most likely do tonight?', 'Hide', ['Swim', 'Read', 'Cook', 'Eat fish', 'Play in the park'], 'The storm is loud, so the dog will hide.（暴風雨很大聲，狗會躲起來）'],
];
const ZH = [
  ['key', ['鑰匙在藍盒子裡。', '藍盒子放在床底下。'], ['紅盒子放在桌上。', '這張床是新買的。'], '鑰匙在哪裡？', '床底下', ['桌上', '紅盒子裡', '桌子底下', '門後面', '床上'], '鑰匙在藍盒子裡，藍盒子在床底下。'],
  ['rain', ['今天下大雨。', '爸爸下雨天從來不騎腳踏車。', '爸爸不是騎腳踏車，就是搭公車上班。'], ['爸爸的腳踏車是綠色的。', '爸爸帶了便當。'], '爸爸今天怎麼去上班？', '搭公車', ['騎腳踏車', '搭火車', '走路', '搭船', '搭飛機'], '下雨天不騎腳踏車，所以搭公車。'],
  ['trip', ['這個星期六開始放假。', '校外教學在放假的前一天。'], ['學校的操場很大。', '小華有一頂新帽子。'], '校外教學是星期幾？', '星期五', ['星期六', '星期日', '星期四', '星期一', '星期三'], '星期六的前一天是星期五。'],
  ['home', ['小美比小華早到家。', '小華比小明早到家。'], ['小明的頭髮很短。', '小美喜歡吃蘋果。'], '誰最晚到家？', '小明', ['小美', '小華', '小美和小華', '小華和小明', '小美和小明'], '小美最早，小華第二，小明最晚。'],
  ['dog', ['小狗一聽到打雷就會躲起來。', '今天晚上一直打雷。'], ['小狗的耳朵是咖啡色的。', '小狗早上吃了魚。'], '小狗今天晚上最可能做什麼？', '躲起來', ['去游泳', '去公園玩', '吃魚', '看書', '出門散步'], '一直打雷，所以小狗會躲起來。'],
];
const mk = (sub, p) => ([k, need, junk, q, a, bad, exp]) => ({ id: `wind-${p}-${k}`, grade: 2, level: 2, diff: 4, subj: sub, unit: '風捲線索', unitId: 'WIND', tag: (sub === 'english' ? '英文' : '國語') + '・風捲線索', need, junk, ask: q, q: need.join(sub === 'english' ? ' ' : '') + (sub === 'english' ? ' ' : '') + q, text: q, answer: a, options: [a, ...bad], exp });
export const WIND_EN = EN.map(mk('english', 'en')), WIND_ZH = ZH.map(mk('chinese', 'zh'));
