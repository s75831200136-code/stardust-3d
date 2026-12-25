// 年輪連環題（v401）：同一篇短文連問 2～3 題，後一題要用到前一題的答案。英文以藍思 450L 為準；選項第 1 個是答案，遊戲中會打亂
// 每篇：[編號, 標題, 短文, [[問題, 解說, 答案, 5 個其他選項…], …]]；上線前請 Codex 交叉檢查過
const EN = [
 ['01', 'The Lost Cat', 'Mia has a cat named Dot. Dot likes to sleep in the sun. One day, Mia cannot find Dot. She looks under the bed and in the kitchen. Then she sees that the window is open. Mia runs to the garden. Dot is asleep on the warm grass!', [
  ['Where does Mia find Dot?', '最後兩句：Mia 跑到花園，Dot 睡在溫暖的草地上。', 'In the garden', 'Under the bed', 'In the kitchen', 'At school', 'On the roof', 'In a box'],
  ['How did Dot most likely get to that place?', '先知道 Dot 在花園，再想：窗戶是開著的，所以最有可能是從窗戶出去。', 'Dot went out the open window.', 'Mia took Dot there.', 'A friend carried Dot there.', 'Dot rode in a car.', 'Dot went there with a dog.', 'Dot went under the bed.'],
  ['Why does Dot like that place?', '短文說 Dot 喜歡在太陽下睡覺，花園的草地很溫暖。', 'It is sunny and warm.', 'It is dark and cold.', 'It has many fish.', 'It is full of toys.', 'It is near the school.', 'It has a soft bed.']]],
 ['02', 'The Race', 'Turtle, Rabbit, and Fox have a race. Rabbit runs very fast, but he stops to eat. Fox stops to help Bird. Turtle is slow, but he does not stop. Turtle gets to the big tree first. Fox comes next. Rabbit is still eating!', [
  ['Who gets to the big tree first?', '短文說 Turtle gets to the big tree first.', 'Turtle', 'Rabbit', 'Fox', 'Bird', 'Bear', 'Frog'],
  ['Why does that animal win the race?', '第一名是烏龜。牠很慢，可是一直沒有停下來。', 'He does not stop.', 'He is the fastest.', 'He eats a lot.', 'Bird helps him.', 'He starts before the others.', 'Rabbit carries him.'],
  ['Which racer is not at the tree yet?', '烏龜第一、狐狸第二，兔子還在吃東西，所以還沒到。', 'Rabbit', 'Turtle', 'Fox', 'Bear', 'Frog', 'Duck']]],
 ['03', 'Sam and the Seeds', 'Sam plants some seeds in a pot. He gives them water every day. After two weeks, nothing grows. Sam is sad. His grandma says, "The pot is in a dark room. Plants need light." Sam puts the pot by the window. Soon he sees small green leaves!', [
  ['What does Grandma say plants need?', '奶奶說 Plants need light（植物需要光）。', 'Light', 'More seeds', 'A new pot', 'Hot water', 'Milk', 'Sugar'],
  ['What does Sam do to give the plants that?', '植物需要光，所以 Sam 把花盆放到窗邊。', 'He puts the pot by the window.', 'He puts the pot in a dark room.', 'He buys a new pot.', 'He gives them more water.', 'He plants more seeds.', 'He gives the pot to Grandma.'],
  ['How does Sam most likely feel at the end?', '本來沒長出來，Sam 很難過；最後長出綠葉了，所以他最有可能很開心。', 'Happy', 'Sad', 'Angry', 'Scared', 'Sick', 'Lonely']]],
 ['04', 'A Rainy Picnic', 'Today is Saturday. Leo and his dad want to have a picnic in the park. They make sandwiches and pack some apples. But when they open the door, it is raining hard! Dad has an idea. He puts a blanket on the living room floor. They have their picnic there.', [
  ['What is the problem?', '他們打開門，外面下大雨，不能去公園野餐。', 'It is raining hard.', 'They have no food.', 'Leo is sick.', 'Dad has to work.', 'They cannot find the park.', 'The blanket is wet.'],
  ['So, where do they have their picnic?', '因為下大雨，爸爸把毯子鋪在客廳地上，他們在那裡野餐。', 'In the living room', 'In the park', 'At school', 'In the car', 'In the yard', 'In the kitchen'],
  ['What do they most likely sit on?', '在客廳野餐，地上鋪了毯子，所以最有可能坐在毯子上。', 'The blanket', 'The grass', 'A park bench', 'A rock', 'A bus', 'The apples']]],
 ['05', 'Three Pets', 'Amy, Ben, and Cody each have one pet. The pets are a dog, a bird, and a fish. Amy\'s pet lives in water. Ben\'s pet has four legs.', [
  ['What is Amy\'s pet?', 'Amy 的寵物住在水裡，所以是魚。', 'A fish', 'A dog', 'A bird', 'A cat', 'A rabbit', 'A hamster'],
  ['What is Cody\'s pet?', 'Amy 的是魚，Ben 的有四條腿，是狗；剩下的鳥就是 Cody 的。', 'A bird', 'A dog', 'A fish', 'A cat', 'A rabbit', 'A hamster'],
  ['What does Cody\'s pet have?', 'Cody 的寵物是鳥，鳥有兩隻翅膀。', 'Two wings', 'Four legs', 'Six legs', 'Two arms', 'Eight eyes', 'Long hair']]],
 ['06', 'Owls', 'Owls are birds. Many owls sleep in the day and wake up at night. They have big eyes, so they can see well in the dark. Owls eat mice and other small animals. Their soft wings make very little sound. A mouse cannot hear an owl coming!', [
  ['When do many owls look for food?', '很多貓頭鷹白天睡覺、晚上醒來，所以牠們在晚上找食物。', 'At night', 'In the morning', 'At noon', 'In the afternoon', 'Only on Sundays', 'After lunch'],
  ['What helps them see at that time?', '貓頭鷹在晚上找食物，大眼睛讓牠們在黑暗中也看得清楚。', 'Their big eyes', 'Their soft wings', 'Their small feet', 'Their long tails', 'The bright sun', 'The little mice'],
  ['Why can\'t a mouse hear an owl coming?', '貓頭鷹柔軟的翅膀幾乎不會發出聲音。', 'Its wings are very quiet.', 'The mouse is always asleep.', 'The owl sings loudly.', 'The owl has big eyes.', 'The owl is far away.', 'The mouse has no ears.']]],
 ['07', 'Eggs for a Cake', 'It is Grandpa\'s birthday. Nina wants to make a cake. She has flour and sugar, but she has no eggs. The store is closed. Nina visits Mrs. Lee next door. Mrs. Lee has five hens! She gives Nina some eggs. Nina bakes the cake and takes a big piece to Mrs. Lee.', [
  ['What does Mrs. Lee give Nina?', 'Mrs. Lee 給 Nina 一些蛋。', 'Some eggs', 'Some flour', 'Some sugar', 'A hen', 'A cake', 'Some money'],
  ['Where do they most likely come from?', 'Mrs. Lee 給的是蛋，她養了五隻母雞，所以蛋最有可能是母雞生的。', 'Mrs. Lee\'s hens', 'The store', 'Grandpa\'s house', 'Nina\'s kitchen', 'The school', 'A big fish'],
  ['Why does Nina take a piece of cake to Mrs. Lee?', 'Mrs. Lee 幫忙給了蛋，Nina 用蛋糕謝謝她。', 'To thank her for her help', 'It is Mrs. Lee\'s birthday.', 'Grandpa does not like cake.', 'Nina wants a hen.', 'The store is closed.', 'The cake is bad.']]],
 ['08', 'Kevin\'s Week', 'Kevin plays soccer on Monday and Wednesday. The day after each soccer day, he has a piano class. On Friday, he visits his grandma. Kevin has no plans on Saturday and Sunday.', [
  ['On which days does Kevin have a piano class?', '足球日是星期一和星期三，隔天就是星期二和星期四。', 'Tuesday and Thursday', 'Monday and Wednesday', 'Wednesday and Friday', 'Saturday and Sunday', 'Monday and Tuesday', 'Thursday and Friday'],
  ['What does Kevin do the day after his Thursday class?', '星期四上鋼琴課，隔天是星期五，他去看奶奶。', 'He visits his grandma.', 'He plays soccer.', 'He has a piano class.', 'He has no plans.', 'He goes swimming.', 'He visits a zoo.'],
  ['On how many days does Kevin have no plans?', '星期六和星期日沒有事，一共兩天。', 'Two', 'One', 'Three', 'Four', 'Five', 'Six']]],
 ['09', 'Penguins', 'Penguins are birds, but they cannot fly. Their wings help them swim fast. Some penguins live in very cold places. They stand close together to stay warm. It is warmest in the middle, so the penguins take turns there.', [
  ['What can\'t penguins do?', '短文第一句說企鵝是鳥，可是不會飛。', 'Fly', 'Swim', 'Walk', 'Eat', 'Stand', 'Sleep'],
  ['What do their wings help them do?', '企鵝的翅膀不能用來飛，是用來游得很快。', 'Swim fast', 'Fly high', 'Make a fire', 'Climb trees', 'Sing songs', 'Dig for gold'],
  ['Why do they take turns in the middle?', '中間最溫暖，大家輪流，每一隻都可以變暖。', 'So they can all get warm', 'So they can all fly', 'So they can catch fish there', 'Because the middle is cold', 'Because they want to be alone', 'Because the middle is wet']]],
 ['10', 'The Library Book', 'Ella had a library book about space. She had to take it back on Friday. On Thursday, she looked in her bag, but the book was not there. She thought hard. On Tuesday, she read it in the car! Ella ran to the car. The book was under the seat.', [
  ['Where was the book?', '最後一句說書在（車子的）座位下面。', 'Under the car seat', 'In her bag', 'At the library', 'Under her bed', 'On her desk', 'At school'],
  ['How did the book most likely get there?', '書在車上。Ella 星期二在車上看書，所以最有可能是那天留在車上的。', 'Ella left it there on Tuesday.', 'Ella left it there on Friday.', 'A teacher put it there.', 'Ella bought it there.', 'It fell out of the library.', 'A dog took it there.'],
  ['Did Ella find the book before Friday?', 'Ella 在星期四找書，並且跑去車上找到了，比星期五早。', 'Yes, she found it on Thursday.', 'Yes, she found it on Monday.', 'No, she found it on Saturday.', 'No, she found it on Sunday.', 'No, she never found it.', 'Yes, she found it on Wednesday.']]],
 ['11', 'In a Line', 'Four friends stand in a line. Jack is first. Rose is last. Tim is right behind Jack. Lily stands between Tim and Rose.', [
  ['Who is third in line?', '順序是 Jack、Tim、Lily、Rose，第三個是 Lily。', 'Lily', 'Jack', 'Tim', 'Rose', 'Ben', 'Amy'],
  ['Who is right in front of that person?', '第三個是 Lily，她前面是 Tim。', 'Tim', 'Jack', 'Rose', 'Lily', 'Ben', 'Amy'],
  ['Jack leaves the line. Who is first now?', 'Jack 離開後，原本第二個的 Tim 變成第一個。', 'Tim', 'Rose', 'Lily', 'Jack', 'Ben', 'Amy']]],
 ['12', 'The Ant and the Bird', 'A little ant fell into the river. A bird saw her and dropped a leaf. The ant climbed onto the leaf and was safe. The next day, a man came to catch the bird. The ant bit his foot. "Ouch!" the man shouted. The bird heard him and flew away.', [
  ['Who helped the ant in the river?', '鳥丟了一片葉子，讓螞蟻爬上去。', 'The bird', 'The man', 'A fish', 'A frog', 'Another ant', 'A dog'],
  ['How did the ant help that animal the next day?', '幫螞蟻的是鳥。隔天有人要抓鳥，螞蟻咬了他的腳。', 'She bit the man\'s foot.', 'She dropped a leaf.', 'She jumped into the river.', 'She sang a song.', 'She gave the bird some food.', 'She flew away.'],
  ['What does this story teach us?', '鳥先幫螞蟻，後來螞蟻也幫了鳥：幫助別人，別人也可能幫助你。', 'If you help others, they may help you.', 'Never play near a river.', 'Birds are smarter than ants.', 'Do not eat leaves.', 'It is good to shout.', 'Small animals cannot help.']]],
];
// 單獨再考這一題時（錯題必回），改用這個完整的問法，不會看不懂「that place」是哪裡
const SOLO = {
  'How did Dot most likely get to that place?': 'How did Dot most likely get to the garden?',
  'Why does Dot like that place?': 'Why does Dot like the garden?',
  'Why does that animal win the race?': 'Why does Turtle win the race?',
  'What does Sam do to give the plants that?': 'What does Sam do to give the plants light?',
  'So, where do they have their picnic?': 'Where do they have their picnic?',
  'What helps them see at that time?': 'What helps owls see at night?',
  'Where do they most likely come from?': 'Where do Mrs. Lee\'s eggs most likely come from?',
  'What do their wings help them do?': 'What do penguins\' wings help them do?',
  'Why do they take turns in the middle?': 'Why do penguins take turns in the middle?',
  'Who is right in front of that person?': 'Who is right in front of Lily?',
  'How did the ant help that animal the next day?': 'How did the ant help the bird the next day?',
};
export const RING_TEXT = Object.fromEntries(EN.map(([id, t, p]) => ['pass-en-' + id, `〈${t}〉\n${p}`]));
export const RING_EN = EN.map(([id, t, , Q]) => Q.map(([q, exp, answer, ...rest], i) => ({ id: `rg${id}${i + 1}`, grade: 2, level: 2, diff: 4, subj: 'english', unit: '短文連環題', unitId: 'ENG-R-RING', tag: `英文・短文連環（${t}）`, q: SOLO[q] || q, text: SOLO[q] || q, ringQ: q, answer, options: [answer, ...rest], exp: `答案：${answer}。${exp}`, passage: 'pass-en-' + id, passageOrder: i + 1 })));
