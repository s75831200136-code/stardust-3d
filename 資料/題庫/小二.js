// 星塵勇者 3D 題庫：小二（由舊版 v1215 轉入，777 題；id 沿用舊版，不可更改）
// 欄位：grade 年級／level 程度／subj 科目／unit 單元（錯題加權用）／q 題目／options 選項（5 個）／answer 答案／words+seq 排句題／hint 提示／exp 解說／diff 難度 1~5／active:false＝停用不出題
export default [
{
"id": "g2m1",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法（示範題）",
"q": "一盒有 6 顆糖，4 盒共有幾顆糖？",
"answer": "24 顆",
"options": [
"24 顆",
"10 顆",
"18 顆",
"20 顆",
"28 顆"
,
"30 顆"
],
"hint": "想一想 6 的乘法：6、12、18、……",
"exp": "答案：24 顆。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>連加：6＋6＋6＋6＝24。</div><div class=\"method\"><b class=\"mname\">想法二：</b>乘法：6×4＝24。</div><div class=\"fast\">⚡ <b>哪種最快？</b>想法二最快：背好乘法表，一下就知道。</div></div>",
"diff": 2,
"text": "一盒有 6 顆糖，4 盒共有幾顆糖？"
},
{
"id": "g2m2",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "加法",
"unitId": "ma-g2-add",
"tag": "數學・加法（示範題）",
"q": "36＋28＝？",
"answer": "64",
"options": [
"64",
"54",
"66",
"74",
"62"
,
"63"
],
"hint": "先算個位 6＋8，再算十位，記得進位喔。",
"exp": "答案：64。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>直式：個位 6＋8＝14，寫 4 進 1；十位 3＋2＋1＝6，所以是 64。</div><div class=\"method\"><b class=\"mname\">想法二：</b>拆開算：36＋20＝56，56＋8＝64。</div><div class=\"fast\">⚡ <b>哪種最快？</b>想法二最快：先加整十，再加個位。</div></div>",
"diff": 2,
"text": "36＋28＝？"
},
{
"id": "g2m3",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "除法",
"unitId": "ma-g3-div",
"tag": "數學・挑戰・平分（示範題，最高小三）",
"q": "24 顆糖平均分給 4 個人，每個人分到幾顆？",
"answer": "6 顆",
"options": [
"6 顆",
"8 顆",
"5 顆",
"4 顆",
"20 顆"
,
"7 顆"
],
"hint": "想一想：4 乘以多少會等於 24？",
"exp": "答案：6 顆。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>用乘法想：4×6＝24，所以每人 6 顆。</div><div class=\"method\"><b class=\"mname\">想法二：</b>除法：24÷4＝6。</div><div class=\"fast\">⚡ <b>哪種最快？</b>想法一最快：平分問題先想乘法表。</div></div>",
"diff": 4,
"text": "24 顆糖平均分給 4 個人，每個人分到幾顆？"
},
{
"id": "g2p1",
"grade": 2,
"level": 2,
"subj": "poetry",
"unit": "詩句接龍＋白話",
"unitId": "CHI-P-G2-01",
"tag": "古詩・上下句配對（示範題）",
"q": "「春眠不覺曉」的下句是哪一句？",
"answer": "處處聞啼鳥",
"options": [
"處處聞啼鳥",
"處處聞花香",
"夜來風雨聲",
"處處聞鳥啼",
"花落知多少"
,
"處處聞啼聲"
],
"hint": "春天早上醒來，到處聽到什麼聲音？",
"exp": "下句是「處處聞啼鳥」，到處都聽得到小鳥叫。",
"diff": 2,
"text": "「春眠不覺曉」的下句是哪一句？"
},
{
"id": "g2e1",
"grade": 2,
"level": 2,
"subj": "english",
"unit": "be 動詞與代名詞（小二）",
"unitId": "en-g2-be",
"tag": "英文・be 動詞（示範題）",
"q": "I ___ a student.（我是一個學生）",
"answer": "am",
"options": [
"am",
"is",
"are",
"be",
"being"
,
"does"
],
"hint": "I（我）的好朋友是哪一個？",
"exp": "I 要配 am：I am a student.",
"diff": 2,
"active": false,
"text": "I ___ a student.（我是一個學生）"
},
{
"id": "g2e2",
"grade": 2,
"level": 2,
"subj": "english",
"unit": "排句子（小二）",
"unitId": "en-g2-order",
"tag": "英文・排句子（示範題）",
"q": "把單字排成正確的句子：（我喜歡蘋果）有干擾字不用放進去喔。",
"answer": "I like apples",
"words": [
"like",
"I",
"apples",
"likes",
"apple"
],
"seq": [
"I",
"like",
"apples"
],
"hint": "先放 I，再放動作 like。",
"exp": "I like apples. 先說誰（I），再說做什麼（like），最後說東西（apples）。",
"diff": 2,
"active": false,
"text": "把單字排成正確的句子：（我喜歡蘋果）有干擾字不用放進去喔。"
},
{
"id": "g2m4",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法（示範題）",
"q": "7×3＝？",
"answer": "21",
"options": [
"21",
"24",
"18",
"10",
"27"
,
"28"
],
"hint": "想一想 7 的乘法：7、14、……",
"exp": "答案：21。7×3＝21。",
"diff": 2,
"text": "7×3＝？"
},
{
"id": "g2m5",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "減法",
"unitId": "ma-g2-sub",
"tag": "數學・減法（示範題）",
"q": "58－19＝？",
"answer": "39",
"options": [
"39",
"49",
"41",
"31",
"37"
,
"47"
],
"hint": "個位 8 不夠減 9，要向十位借 1。",
"exp": "答案：39。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>直式借位：18－9＝9，十位 5 借走 1 剩 4，4－1＝3，所以是 39。</div><div class=\"method\"><b class=\"mname\">想法二：</b>拆開算：58－20＝38，再加回 1，是 39。</div><div class=\"fast\">⚡ <b>哪種最快？</b>想法二最快：先減整十，再調整。</div></div>",
"diff": 2,
"text": "58－19＝？"
},
{
"id": "g2m6",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "位值",
"unitId": "ma-g2-place",
"tag": "數學・位值（示範題）",
"q": "100 裡面有幾個十？",
"answer": "10 個",
"options": [
"10 個",
"100 個",
"1 個",
"5 個",
"20 個"
,
"9 個"
],
"hint": "10、20、30……數到 100。",
"exp": "答案：10 個。10 個十合起來是 100。",
"diff": 2,
"text": "100 裡面有幾個十？"
},
{
"id": "g2mc1",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（兩步驟，最高小三）",
"q": "24÷3＋5＝？",
"answer": "13",
"options": [
"13",
"8",
"40",
"3",
"16"
,
"14"
],
"hint": "先算除法，再算加法。",
"exp": "答案：13。先算 24÷3＝8，再算 8＋5＝13。",
"diff": 4,
"text": "24÷3＋5＝？"
},
{
"id": "g2mc2",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（應用題，最高小三）",
"q": "一打鉛筆 12 枝，買 2 打，用掉 5 枝，還剩幾枝？",
"answer": "19 枝",
"options": [
"19 枝",
"17 枝",
"24 枝",
"7 枝",
"29 枝"
,
"18 枝"
],
"hint": "先算 2 打共有幾枝，再減掉用掉的。",
"exp": "答案：19 枝。12×2＝24，24－5＝19。",
"diff": 4,
"text": "一打鉛筆 12 枝，買 2 打，用掉 5 枝，還剩幾枝？"
},
{
"id": "g2mc3",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小三）",
"unitId": "ma-g3-time",
"tag": "數學・挑戰（時間，最高小三）",
"q": "現在 2 點 30 分，過了 40 分鐘是幾點幾分？",
"answer": "3 點 10 分",
"options": [
"3 點 10 分",
"2 點 70 分",
"3 點 30 分",
"2 點 40 分",
"3 點 40 分"
,
"3 點 20 分"
],
"hint": "30 分加 40 分是 70 分。",
"exp": "答案：3 點 10 分。30＋40＝70 分，70 分是 1 小時 10 分，所以 2 點加 1 小時是 3 點 10 分。",
"diff": 4,
"text": "現在 2 點 30 分，過了 40 分鐘是幾點幾分？"
},
{
"id": "g2p2",
"grade": 2,
"level": 2,
"subj": "poetry",
"unit": "詩句接龍＋白話",
"unitId": "CHI-P-G2-01",
"tag": "古詩・上下句配對（示範題）",
"q": "「床前明月光」的下句是哪一句？",
"answer": "疑是地上霜",
"options": [
"疑是地上霜",
"疑是地上雪",
"舉頭望明月",
"疑是地上光",
"低頭思故鄉"
,
"疑是天上霜"
],
"hint": "月光照在地上，白白的像什麼？",
"exp": "下句是「疑是地上霜」，月光白得像地上的霜。",
"diff": 2,
"text": "「床前明月光」的下句是哪一句？"
},
{
"id": "g2p3",
"grade": 2,
"level": 2,
"subj": "poetry",
"unit": "詩句接龍＋白話",
"unitId": "CHI-P-G2-01",
"tag": "古詩・上下句配對（示範題）",
"q": "「白日依山盡」的下句是哪一句？",
"answer": "黃河入海流",
"options": [
"黃河入海流",
"黃河入山流",
"欲窮千里目",
"黃河入江流",
"更上一層樓"
,
"長江入海流"
],
"hint": "黃河的水流向哪裡？",
"exp": "下句是「黃河入海流」，黃河滾滾流向大海。",
"diff": 2,
"text": "「白日依山盡」的下句是哪一句？"
},
{
"id": "g2pc1",
"grade": 2,
"level": 2,
"subj": "poetry",
"unit": "詩句接龍＋白話",
"unitId": "CHI-P-G2-01",
"tag": "古詩・挑戰（作者，示範題）",
"q": "「春眠不覺曉」是誰寫的？",
"answer": "孟浩然",
"options": [
"孟浩然",
"李白",
"杜甫",
"王維",
"白居易"
,
"王之渙"
],
"hint": "這首詩叫《春曉》，作者姓孟。",
"exp": "答案：孟浩然。《春曉》寫春天早晨醒來，聽到小鳥叫。",
"diff": 4,
"text": "「春眠不覺曉」是誰寫的？"
},
{
"id": "g2e3",
"grade": 2,
"level": 2,
"subj": "english",
"unit": "be 動詞與代名詞（小二）",
"unitId": "en-g2-be",
"tag": "英文・代名詞（示範題）",
"q": "___ is my friend.（她是我的朋友）",
"answer": "She",
"options": [
"She",
"He",
"I",
"They",
"We"
,
"Her"
],
"hint": "「她」用哪個英文單字？",
"exp": "「她」是 She：She is my friend.",
"diff": 2,
"active": false,
"text": "___ is my friend.（她是我的朋友）"
},
{
"id": "g2e4",
"grade": 2,
"level": 2,
"subj": "english",
"unit": "排句子（小二）",
"unitId": "en-g2-order",
"tag": "英文・排句子（示範題）",
"q": "把單字排成正確的句子：（我看見一隻貓）有干擾字不用放進去喔。",
"answer": "I see a cat",
"words": [
"a cat",
"I",
"see",
"sees",
"am"
],
"seq": [
"I",
"see",
"a cat"
],
"hint": "先放 I，再放動作 see。",
"exp": "I see a cat. 先說誰（I），再說做什麼（see），最後說東西（a cat）。",
"diff": 2,
"active": false,
"text": "把單字排成正確的句子：（我看見一隻貓）有干擾字不用放進去喔。"
},
{
"id": "g2ec1",
"grade": 2,
"level": 2,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・挑戰（has，示範題）",
"q": "He ___ a book.（他有一本書）",
"answer": "has",
"options": [
"has",
"have",
"is",
"haves",
"are"
,
"am"
],
"hint": "He一人，have變has。",
"exp": "He 後面用 has：He has a book.",
"diff": 4,
"active": false,
"text": "He ___ a book.（他有一本書）"
},
{
"id": "g2ec2",
"grade": 2,
"level": 2,
"subj": "english",
"unit": "排句子（小二）",
"unitId": "en-g2-order",
"tag": "英文・挑戰（排句子，示範題）",
"q": "把單字排成正確的句子：（她喜歡紅蘋果）有干擾字不用放進去喔。",
"answer": "She likes red apples",
"words": [
"red apples",
"She",
"likes",
"like",
"red apple"
],
"seq": [
"She",
"likes",
"red apples"
],
"hint": "She 後面的 like 要加 -s。",
"exp": "She likes red apples. She 後面動詞加 -s，用 likes。",
"diff": 4,
"active": false,
"text": "把單字排成正確的句子：（她喜歡紅蘋果）有干擾字不用放進去喔。"
},
{
"id": "g2m7",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "加法",
"unitId": "ma-g2-add",
"tag": "數學・加法（示範題）",
"q": "45＋37＝？",
"answer": "82",
"options": [
"82",
"72",
"812",
"78",
"92"
,
"83"
],
"hint": "個位 5＋7＝12，記得進位喔。",
"exp": "答案：82。個位 5＋7＝12 寫 2 進 1，十位 4＋3＋1＝8。",
"diff": 2,
"text": "45＋37＝？"
},
{
"id": "g2m8",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法（示範題）",
"q": "9×2＝？",
"answer": "18",
"options": [
"18",
"16",
"92",
"11",
"20"
,
"27"
],
"hint": "9＋9 是多少？",
"exp": "答案：18。9×2＝18。",
"diff": 2,
"text": "9×2＝？"
},
{
"id": "g2m9",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "減法",
"unitId": "ma-g2-sub",
"tag": "數學・減法（示範題）",
"q": "70－25＝？",
"answer": "45",
"options": [
"45",
"55",
"51",
"35",
"65"
,
"95"
],
"hint": "先算 70－20，再減 5。",
"exp": "答案：45。70－20＝50，50－5＝45。",
"diff": 2,
"text": "70－25＝？"
},
{
"id": "g2m10",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "時間與錢幣（小二）",
"unitId": "ma-g2-time",
"tag": "數學・時間（示範題）",
"q": "一週有 7 天，2 週有幾天？",
"answer": "14 天",
"options": [
"14 天",
"9 天",
"12 天",
"7 天",
"21 天"
,
"15 天"
],
"hint": "7＋7 是多少？",
"exp": "答案：14 天。7×2＝14。",
"diff": 2,
"text": "一週有 7 天，2 週有幾天？"
},
{
"id": "g2p4",
"grade": 2,
"level": 2,
"subj": "poetry",
"unit": "詩句接龍＋白話",
"unitId": "CHI-P-G2-01",
"tag": "古詩・上下句配對（示範題）",
"q": "「舉頭望明月」的下句是哪一句？",
"answer": "低頭思故鄉",
"options": [
"低頭思故鄉",
"低頭看月亮",
"床前明月光",
"低頭思家鄉",
"舉頭望星星"
,
"低頭望故鄉"
],
"hint": "抬頭看月亮，低頭想念家鄉。",
"exp": "下句是「低頭思故鄉」。",
"diff": 2,
"text": "「舉頭望明月」的下句是哪一句？"
},
{
"id": "g2p5",
"grade": 2,
"level": 2,
"subj": "poetry",
"unit": "詩句接龍＋白話",
"unitId": "CHI-P-G2-01",
"tag": "古詩・上下句配對（示範題）",
"q": "「夜來風雨聲」的下句是哪一句？",
"answer": "花落知多少",
"options": [
"花落知多少",
"花開知多少",
"處處聞啼鳥",
"夜來風雨聲",
"春眠不覺曉"
,
"葉落知多少"
],
"hint": "晚上刮風下雨，花會怎麼樣？",
"exp": "下句是「花落知多少」，不知道花被打落了多少。",
"diff": 2,
"text": "「夜來風雨聲」的下句是哪一句？"
},
{
"id": "g2e5",
"grade": 2,
"level": 2,
"subj": "english",
"unit": "be 動詞與代名詞（小二）",
"unitId": "en-g2-be",
"tag": "英文・代名詞（示範題）",
"q": "___ is a boy.（他是一個男孩）",
"answer": "He",
"options": [
"He",
"She",
"It",
"They",
"I"
,
"Him"
],
"hint": "「他」用哪個英文單字？",
"exp": "「他」是 He：He is a boy.",
"diff": 2,
"active": false,
"text": "___ is a boy.（他是一個男孩）"
},
{
"id": "g2e6",
"grade": 2,
"level": 2,
"subj": "english",
"unit": "單字",
"unitId": "en-g2-vocab",
"tag": "英文・單字（示範題）",
"q": "「貓」的英文是哪一個？",
"answer": "cat",
"options": [
"cat",
"dog",
"bird",
"fish",
"pig"
,
"cow"
],
"hint": "cat 會喵喵叫。",
"exp": "貓是 cat，狗是 dog，鳥是 bird。",
"diff": 2,
"active": false,
"text": "「貓」的英文是哪一個？"
},
{
"id": "g2e7",
"grade": 2,
"level": 2,
"subj": "english",
"unit": "排句子（小二）",
"unitId": "en-g2-order",
"tag": "英文・排句子（示範題）",
"q": "把單字排成正確的句子：（我喜歡狗）有干擾字不用放進去喔。",
"answer": "I like dogs",
"words": [
"dogs",
"I",
"like",
"likes",
"dog"
],
"seq": [
"I",
"like",
"dogs"
],
"hint": "先放 I，再放 like。",
"exp": "I like dogs. 先說誰（I），再說喜歡什麼（dogs）。",
"diff": 2,
"active": false,
"text": "把單字排成正確的句子：（我喜歡狗）有干擾字不用放進去喔。"
},
{
"id": "n2m01",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數加法",
"q": "245＋378＝？",
"answer": "623",
"options": [
"623",
"513",
"613",
"633",
"723"
,
"523"
],
"hint": "個位 5＋8＝13，寫 3 進 1。",
"exp": "答案：623。個位 5＋8＝13 寫 3 進 1，十位 4＋7＋1＝12 寫 2 進 1，百位 2＋3＋1＝6。",
"diff": 2,
"text": "245＋378＝？"
},
{
"id": "n2m02",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數減法",
"q": "512－268＝？",
"answer": "244",
"options": [
"244",
"356",
"254",
"234",
"344"
,
"144"
],
"hint": "個位 2 不夠減 8，要向十位借 1。",
"exp": "答案：244。個位借位 12－8＝4，十位 0 借位後 10－6＝4，百位 5 借走 1 剩 4，4－2＝2。",
"diff": 2,
"text": "512－268＝？"
},
{
"id": "n2m03",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數減法",
"q": "806－457＝？",
"answer": "349",
"options": [
"349",
"451",
"359",
"339",
"449"
,
"249"
],
"hint": "十位是0，向百位借。",
"exp": "答案：349。806 先變成 7 個百、9 個十、16 個一：16－7＝9，9－5＝4，7－4＝3。",
"diff": 2,
"text": "806－457＝？"
},
{
"id": "n2m04",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數加法",
"q": "389＋256＝？",
"answer": "645",
"options": [
"645",
"535",
"635",
"655",
"745"
,
"545"
],
"hint": "個位和十位都會進位，兩次進位都要記得。",
"exp": "答案：645。個位 9＋6＝15 寫 5 進 1，十位 8＋5＋1＝14 寫 4 進 1，百位 3＋2＋1＝6。",
"diff": 2,
"text": "389＋256＝？"
},
{
"id": "n2m05",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數減法",
"q": "700－384＝？",
"answer": "316",
"options": [
"316",
"426",
"326",
"306",
"416"
,
"216"
],
"hint": "700 可以想成 699＋1。",
"exp": "答案：316。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>借位：700 變成 6 個百、9 個十、10 個一，10－4＝6，9－8＝1，6－3＝3。</div><div class=\"method\"><b class=\"mname\">想法二：</b>湊整：699－384＝315，再加回 1，是 316。</div><div class=\"fast\">⚡ <b>哪種最快？</b>想法二最快：整百減法先減 1 就不用連續借位。</div></div>",
"diff": 2,
"text": "700－384＝？"
},
{
"id": "n2m06",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數加法",
"q": "467＋389＝？",
"answer": "856",
"options": [
"856",
"746",
"846",
"866",
"956"
,
"756"
],
"hint": "先算 467＋400。",
"exp": "答案：856。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>直式：個位 7＋9＝16 寫 6 進 1，十位 6＋8＋1＝15 寫 5 進 1，百位 4＋3＋1＝8。</div><div class=\"method\"><b class=\"mname\">想法二：</b>湊整：467＋400＝867，多加了 11，867－11＝856。</div><div class=\"fast\">⚡ <b>哪種最快？</b>想法二最快：接近整百的數先湊整再調整。</div></div>",
"diff": 2,
"text": "467＋389＝？"
},
{
"id": "n2m07",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數減法",
"q": "934－578＝？",
"answer": "356",
"options": [
"356",
"444",
"366",
"346",
"456"
,
"256"
],
"hint": "個位 4 不夠減 8 借位。",
"exp": "答案：356。個位 14－8＝6，十位 2（借走後）不夠減 7 再借，12－7＝5，百位 8－5＝3。",
"diff": 2,
"text": "934－578＝？"
},
{
"id": "n2m08",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數減法應用",
"q": "圖書館有 425 本書，借出 167 本，還剩幾本？",
"answer": "258 本",
"options": [
"258 本",
"342 本",
"268 本",
"248 本",
"592 本"
,
"358 本"
],
"hint": "剩下的要用減法：425－167。",
"exp": "答案：258 本。425－167：個位 15－7＝8，十位 11－6＝5，百位 3－1＝2。",
"diff": 2,
"text": "圖書館有 425 本書，借出 167 本，還剩幾本？"
},
{
"id": "n2m09",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數加法應用",
"q": "媽媽買菜花 285 元，買水果花 196 元，一共花幾元？",
"answer": "481 元",
"options": [
"481 元",
"371 元",
"471 元",
"491 元",
"581 元"
,
"381 元"
],
"hint": "196接近200，先加再減4。",
"exp": "答案：481 元。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>直式：個位 5＋6＝11 寫 1 進 1，十位 8＋9＋1＝18 寫 8 進 1，百位 2＋1＋1＝4。</div><div class=\"method\"><b class=\"mname\">想法二：</b>湊整：285＋200＝485，多加 4，485－4＝481。</div><div class=\"fast\">⚡ <b>哪種最快？</b>想法二最快：196 先看成 200。</div></div>",
"diff": 2,
"text": "媽媽買菜花 285 元，買水果花 196 元，一共花幾元？"
},
{
"id": "n2m10",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數減法",
"q": "1000－625＝？",
"answer": "375",
"options": [
"375",
"475",
"385",
"365",
"425"
,
"275"
],
"hint": "1000 想成 999＋1。",
"exp": "答案：375。999－625＝374，再加 1 是 375。",
"diff": 2,
"text": "1000－625＝？"
},
{
"id": "n2m11",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・兩位數乘法",
"q": "23×4＝？",
"answer": "92",
"options": [
"92",
"82",
"812",
"27",
"96"
,
"102"
],
"hint": "把 23 拆成 20 和 3。",
"exp": "答案：92。20×4＝80，3×4＝12，80＋12＝92。",
"diff": 2,
"text": "23×4＝？"
},
{
"id": "n2m12",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・兩位數乘法",
"q": "36×3＝？",
"answer": "108",
"options": [
"108",
"98",
"118",
"918",
"39"
,
"106"
],
"hint": "30×3 和 6×3 分開算，再加起來。",
"exp": "答案：108。30×3＝90，6×3＝18，90＋18＝108。",
"diff": 2,
"text": "36×3＝？"
},
{
"id": "n2m13",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・三位數乘法",
"q": "124×2＝？",
"answer": "248",
"options": [
"248",
"228",
"268",
"126",
"2248"
,
"238"
],
"hint": "100×2、20×2、4×2 分開算。",
"exp": "答案：248。100×2＝200，20×2＝40，4×2＝8，合起來 248。",
"diff": 2,
"text": "124×2＝？"
},
{
"id": "n2m14",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・兩位數乘法",
"q": "45×6＝？",
"answer": "270",
"options": [
"270",
"240",
"260",
"280",
"300"
,
"250"
],
"hint": "40×6＝240，5×6＝30。",
"exp": "答案：270。40×6＝240，5×6＝30，240＋30＝270。",
"diff": 2,
"text": "45×6＝？"
},
{
"id": "n2m15",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・乘法應用",
"q": "一箱有 24 瓶水，5 箱共有幾瓶？",
"answer": "120 瓶",
"options": [
"120 瓶",
"29 瓶",
"100 瓶",
"110 瓶",
"125 瓶"
,
"130 瓶"
],
"hint": "24×5：20×5 和 4×5 分開算。",
"exp": "答案：120 瓶。20×5＝100，4×5＝20，100＋20＝120。",
"diff": 2,
"text": "一箱有 24 瓶水，5 箱共有幾瓶？"
},
{
"id": "n2m16",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・三位數乘法",
"q": "118×3＝？",
"answer": "354",
"options": [
"354",
"334",
"344",
"364",
"121"
,
"324"
],
"hint": "拆成100、10、8分別乘3。",
"exp": "答案：354。300＋30＋24＝354。",
"diff": 2,
"text": "118×3＝？"
},
{
"id": "n2m17",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・兩位數乘法",
"q": "67×4＝？",
"answer": "268",
"options": [
"268",
"248",
"258",
"278",
"71"
,
"288"
],
"hint": "60×4＝240，7×4＝28，加起來。",
"exp": "答案：268。240＋28＝268。",
"diff": 2,
"text": "67×4＝？"
},
{
"id": "n2m18",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・乘法應用",
"q": "操場每排站 16 人，站了 6 排，共有幾人？",
"answer": "96 人",
"options": [
"96 人",
"86 人",
"106 人",
"22 人",
"90 人"
,
"76 人"
],
"hint": "16×6：10×6 和 6×6 分開算。",
"exp": "答案：96 人。10×6＝60，6×6＝36，60＋36＝96。",
"diff": 2,
"text": "操場每排站 16 人，站了 6 排，共有幾人？"
},
{
"id": "n2m19",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "除法",
"unitId": "ma-g3-div",
"tag": "數學・除法入門",
"q": "36÷4＝？",
"answer": "9",
"options": [
"9",
"8",
"7",
"6",
"32"
,
"40"
],
"hint": "想乘法表：4 乘以多少等於 36？",
"exp": "答案：9。因為 4×9＝36，所以 36÷4＝9。",
"diff": 2,
"text": "36÷4＝？"
},
{
"id": "n2m20",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "除法",
"unitId": "ma-g3-div",
"tag": "數學・除法入門",
"q": "48÷6＝？",
"answer": "8",
"options": [
"8",
"6",
"7",
"9",
"42"
,
"54"
],
"hint": "6 的乘法表裡，哪一個會得到 48？",
"exp": "答案：8。6×8＝48，所以 48÷6＝8。",
"diff": 2,
"text": "48÷6＝？"
},
{
"id": "n2m21",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "除法",
"unitId": "ma-g3-div",
"tag": "數學・除法入門",
"q": "72÷8＝？",
"answer": "9",
"options": [
"9",
"8",
"7",
"6",
"64"
,
"80"
],
"hint": "8×9 是多少？",
"exp": "答案：9。8×9＝72，所以 72÷8＝9。",
"diff": 2,
"text": "72÷8＝？"
},
{
"id": "n2m22",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "除法",
"unitId": "ma-g3-div",
"tag": "數學・平分除法",
"q": "56 顆糖平均分給 7 個人，每個人分到幾顆？",
"answer": "8 顆",
"options": [
"8 顆",
"7 顆",
"9 顆",
"6 顆",
"49 顆"
,
"63 顆"
],
"hint": "平分用除法：56÷7。",
"exp": "答案：8 顆。7×8＝56，所以每人 8 顆。",
"diff": 2,
"text": "56 顆糖平均分給 7 個人，每個人分到幾顆？"
},
{
"id": "n2m23",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "除法",
"unitId": "ma-g3-div",
"tag": "數學・除法入門",
"q": "90÷3＝？",
"answer": "30",
"options": [
"30",
"3",
"27",
"60",
"33"
,
"20"
],
"hint": "90 是 9 個十。",
"exp": "答案：30。9 個十 ÷3＝3 個十，就是 30。",
"diff": 2,
"text": "90÷3＝？"
},
{
"id": "n2m24",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "除法",
"unitId": "ma-g3-div",
"tag": "數學・兩位數除法",
"q": "84÷4＝？",
"answer": "21",
"options": [
"21",
"20",
"24",
"41",
"80"
,
"22"
],
"hint": "把 84 拆成 80 和 4。",
"exp": "答案：21。80÷4＝20，4÷4＝1，20＋1＝21。",
"diff": 2,
"text": "84÷4＝？"
},
{
"id": "n2m25",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "除法",
"unitId": "ma-g3-div",
"tag": "數學・兩位數除法",
"q": "65÷5＝？",
"answer": "13",
"options": [
"13",
"12",
"15",
"11",
"60"
,
"14"
],
"hint": "65 拆成 50 和 15。",
"exp": "答案：13。50÷5＝10，15÷5＝3，10＋3＝13。",
"diff": 2,
"text": "65÷5＝？"
},
{
"id": "n2m26",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "除法",
"unitId": "ma-g3-div",
"tag": "數學・除法應用",
"q": "一條繩子長 96 公分，剪成 3 等份，每份長幾公分？",
"answer": "32 公分",
"options": [
"32 公分",
"36 公分",
"22 公分",
"93 公分",
"39 公分"
,
"31 公分"
],
"hint": "96 拆成 90 和 6，分別除以 3。",
"exp": "答案：32 公分。90÷3＝30，6÷3＝2，30＋2＝32。",
"diff": 2,
"text": "一條繩子長 96 公分，剪成 3 等份，每份長幾公分？"
},
{
"id": "n2m27",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "分數初步",
"unitId": "ma-g3-frac",
"tag": "數學・分數初步",
"q": "一個披薩平分成 8 份，吃掉 3 份，吃掉的是幾分之幾？",
"answer": "3/8",
"options": [
"3/8",
"8/3",
"3/5",
"5/8",
"1/3"
,
"2/8"
],
"hint": "分母是平分的總份數，分子是吃掉的份數。",
"exp": "答案：3/8。平分 8 份寫在分母，吃掉 3 份寫在分子。",
"diff": 2,
"text": "一個披薩平分成 8 份，吃掉 3 份，吃掉的是幾分之幾？"
},
{
"id": "n2m28",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "分數初步",
"unitId": "ma-g3-frac",
"tag": "數學・分數大小",
"q": "下面哪一個分數最大？",
"answer": "1/2",
"options": [
"1/2",
"1/3",
"1/4",
"1/5",
"1/6"
,
"1/8"
],
"hint": "同樣一塊蛋糕，分成越少份，每一份越大。",
"exp": "答案：1/2。分子都是 1 時，分母越小，每一份越大，所以 1/2 最大。",
"diff": 2,
"text": "下面哪一個分數最大？"
},
{
"id": "n2m29",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "分數初步",
"unitId": "ma-g3-frac",
"tag": "數學・分數加法",
"q": "2/7＋3/7＝？",
"answer": "5/7",
"options": [
"5/7",
"5/14",
"6/7",
"4/7",
"1/7"
,
"2/7"
],
"hint": "分母一樣，分子相加，分母不變。",
"exp": "答案：5/7。2 份加 3 份是 5 份，每份都是 1/7，所以是 5/7。",
"diff": 2,
"text": "2/7＋3/7＝？"
},
{
"id": "n2m30",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "分數初步",
"unitId": "ma-g3-frac",
"tag": "數學・分數初步",
"q": "一條緞帶剪去 1/4，還剩幾分之幾？",
"answer": "3/4",
"options": [
"3/4",
"1/4",
"2/4",
"4/3",
"1/2"
,
"1/3"
],
"hint": "整條是 4/4，減去 1/4。",
"exp": "答案：3/4。整條緞帶是 4/4，4/4－1/4＝3/4。",
"diff": 2,
"text": "一條緞帶剪去 1/4，還剩幾分之幾？"
},
{
"id": "n2m31",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "分數初步",
"unitId": "ma-g3-frac",
"tag": "數學・分數應用",
"q": "把 12 顆糖的 1/3 給弟弟，弟弟拿到幾顆？",
"answer": "4 顆",
"options": [
"4 顆",
"3 顆",
"6 顆",
"9 顆",
"36 顆"
,
"8 顆"
],
"hint": "12 顆平分成 3 份，取其中 1 份。",
"exp": "答案：4 顆。12÷3＝4，平分 3 份每份 4 顆，取 1 份就是 4 顆。",
"diff": 2,
"text": "把 12 顆糖的 1/3 給弟弟，弟弟拿到幾顆？"
},
{
"id": "n2m32",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "分數初步",
"unitId": "ma-g3-frac",
"tag": "數學・分數初步",
"q": "下面哪一個塗色部分是整個圖形的 1/2？",
"answer": "長方形平分成 4 份，塗 2 份",
"options": [
"長方形平分成 4 份，塗 2 份",
"長方形平分成 4 份，塗 1 份",
"長方形平分成 3 份，塗 1 份",
"長方形平分成 5 份，塗 2 份",
"長方形平分成 6 份，塗 2 份"
,
"長方形平分成 8 份，塗 3 份"
],
"hint": "塗色份數正好是總份數的一半。",
"exp": "答案：平分成 4 份塗 2 份。2 份是 4 份的一半，2/4 就是 1/2。",
"diff": 2,
"text": "下面哪一個塗色部分是整個圖形的 1/2？"
},
{
"id": "n2m33",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "周長與面積",
"unitId": "ma-g3-measure",
"tag": "數學・周長",
"q": "長方形長 7 公分、寬 3 公分，周長是幾公分？",
"answer": "20 公分",
"options": [
"20 公分",
"21 公分",
"10 公分",
"17 公分",
"24 公分"
,
"14 公分"
],
"hint": "周長是繞一圈：長和寬各有兩條。",
"exp": "答案：20 公分。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>四邊相加：7＋3＋7＋3＝20。</div><div class=\"method\"><b class=\"mname\">想法二：</b>公式：（7＋3）×2＝20。</div><div class=\"fast\">⚡ <b>哪種最快？</b>想法二最快：先加一長一寬再乘以 2。</div></div>",
"diff": 2,
"text": "長方形長 7 公分、寬 3 公分，周長是幾公分？"
},
{
"id": "n2m34",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "周長與面積",
"unitId": "ma-g3-measure",
"tag": "數學・周長",
"q": "正方形邊長 6 公分，周長是幾公分？",
"answer": "24 公分",
"options": [
"24 公分",
"36 公分",
"12 公分",
"18 公分",
"30 公分"
,
"20 公分"
],
"hint": "正方形四條邊一樣長，周長是邊長乘以幾？",
"exp": "答案：24 公分。6×4＝24。36 是面積，不要搞混。",
"diff": 2,
"text": "正方形邊長 6 公分，周長是幾公分？"
},
{
"id": "n2m35",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "周長與面積",
"unitId": "ma-g3-measure",
"tag": "數學・面積概念",
"q": "長方形長 8 公分、寬 5 公分，面積是幾平方公分？",
"answer": "40 平方公分",
"options": [
"40 平方公分",
"26 平方公分",
"13 平方公分",
"35 平方公分",
"45 平方公分"
,
"30 平方公分"
],
"hint": "面積＝長×寬；26 是周長，不是面積。",
"exp": "答案：40 平方公分。8×5＝40。",
"diff": 2,
"text": "長方形長 8 公分、寬 5 公分，面積是幾平方公分？"
},
{
"id": "n2m36",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "周長與面積",
"unitId": "ma-g3-measure",
"tag": "數學・面積概念",
"q": "用邊長 1 公分的小方塊排一個長 5 公分、寬 4 公分的長方形，需要幾塊？",
"answer": "20 塊",
"options": [
"20 塊",
"9 塊",
"18 塊",
"10 塊",
"25 塊"
,
"14 塊"
],
"hint": "一排 5 塊，排 4 排，5×4。",
"exp": "答案：20 塊。每排 5 塊、共 4 排，5×4＝20，這也是面積 20 平方公分。",
"diff": 2,
"text": "用邊長 1 公分的小方塊排一個長 5 公分、寬 4 公分的長方形，需要幾塊？"
},
{
"id": "n2m37",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（多步驟應用）",
"q": "小明有 250 元，買了 3 本每本 45 元的書，還剩幾元？",
"answer": "115 元",
"options": [
"115 元",
"205 元",
"135 元",
"105 元",
"125 元"
,
"160 元"
],
"hint": "先算 3 本書一共多少錢。",
"exp": "答案：115 元。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>先乘後減：45×3＝135，250－135＝115。</div><div class=\"method\"><b class=\"mname\">想法二：</b>一本一本扣：250－45＝205，205－45＝160，160－45＝115。</div><div class=\"fast\">⚡ <b>哪種最快？</b>想法一最快：先算總價再減，一次就好。</div></div>",
"diff": 4,
"text": "小明有 250 元，買了 3 本每本 45 元的書，還剩幾元？"
},
{
"id": "n2m38",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（多步驟應用）",
"q": "4 盒糖果每盒 18 顆，拿走 29 顆，還剩幾顆？",
"answer": "43 顆",
"options": [
"43 顆",
"47 顆",
"53 顆",
"72 顆",
"101 顆"
,
"33 顆"
],
"hint": "先算 4 盒共有幾顆，再減掉拿走的。",
"exp": "答案：43 顆。18×4＝72，72－29＝43。",
"diff": 4,
"text": "4 盒糖果每盒 18 顆，拿走 29 顆，還剩幾顆？"
},
{
"id": "n2m39",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（倍數關係）",
"q": "哥哥收集了 96 張卡，弟弟收集的是哥哥的一半，兩人共收集幾張？",
"answer": "144 張",
"options": [
"144 張",
"48 張",
"192 張",
"140 張",
"150 張"
,
"96 張"
],
"hint": "先算弟弟：96÷2。",
"exp": "答案：144 張。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>先除後加：96÷2＝48，96＋48＝144。</div><div class=\"method\"><b class=\"mname\">想法二：</b>想成份數：哥哥 2 份、弟弟 1 份，每份 48，共 3 份，48×3＝144。</div><div class=\"fast\">⚡ <b>哪種最快？</b>想法二最快：看成 3 份直接乘。</div></div>",
"diff": 4,
"text": "哥哥收集了 96 張卡，弟弟收集的是哥哥的一半，兩人共收集幾張？"
},
{
"id": "n2m40",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（餘數應用）",
"q": "一輛小巴一次最多載 8 人，有 35 人要搭，至少要載幾趟才載得完？",
"answer": "5 趟",
"options": [
"5 趟",
"4 趟",
"6 趟",
"43 趟",
"27 趟"
,
"3 趟"
],
"hint": "35÷8＝4 餘 3。",
"exp": "答案：5 趟。4 趟載 32 人，還剩 3 人，要再跑第 5 趟。",
"diff": 4,
"text": "一輛小巴一次最多載 8 人，有 35 人要搭，至少要載幾趟才載得完？"
},
{
"id": "n2m41",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（找規律）",
"q": "找規律：3、7、12、18、25、？ 下一個數是多少？",
"answer": "33",
"options": [
"33",
"30",
"31",
"32",
"35"
,
"34"
],
"hint": "看相鄰兩數差多少：差 4、差 5。",
"exp": "答案：33。每次多加的數也越來越大：＋4、＋5、＋6、＋7，下一次＋8，25＋8＝33。",
"diff": 4,
"text": "找規律：3、7、12、18、25、？ 下一個數是多少？"
},
{
"id": "n2m42",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（數感湊整）",
"q": "99＋98＋2＝？ 哪一個算法最聰明、答案是多少？",
"answer": "199",
"options": [
"199",
"189",
"209",
"198",
"200"
,
"197"
],
"hint": "98 和 2 是好朋友，先加它們。",
"exp": "答案：199。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>照順序加：99＋98＝197，197＋2＝199。</div><div class=\"method\"><b class=\"mname\">想法二：</b>先湊整：98＋2＝100，100＋99＝199。</div><div class=\"fast\">⚡ <b>哪種最快？</b>想法二最快：先找能湊成 100 的好朋友。</div></div>",
"diff": 4,
"text": "99＋98＋2＝？ 哪一個算法最聰明、答案是多少？"
},
{
"id": "n2m43",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（數感巧算）",
"q": "25×16＝？",
"answer": "400",
"options": [
"400",
"375",
"425",
"350",
"450"
,
"300"
],
"hint": "25×4＝100，16 裡面有幾個 4？",
"exp": "答案：400。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>拆 16：25×4＝100，16 是 4 個 4，100×4＝400。</div><div class=\"method\"><b class=\"mname\">想法二：</b>拆開乘：25×10＝250，25×6＝150，250＋150＝400。</div><div class=\"fast\">⚡ <b>哪種最快？</b>想法一最快：25 和 4 是好朋友，先湊 100。</div></div>",
"diff": 4,
"text": "25×16＝？"
},
{
"id": "n2m44",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（移多補少）",
"q": "姐姐有 48 顆珠子，妹妹有 30 顆。姐姐給妹妹幾顆，兩人就一樣多？",
"answer": "9 顆",
"options": [
"9 顆",
"18 顆",
"6 顆",
"12 顆",
"8 顆"
,
"10 顆"
],
"hint": "差18顆，給一半就一樣多。",
"exp": "答案：9 顆。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>差的一半：48－30＝18，18÷2＝9，給 9 顆後兩人都是 39 顆。</div><div class=\"method\"><b class=\"mname\">想法二：</b>先算平均：兩人共 78 顆，一人 39 顆，姐姐要給出 48－39＝9 顆。</div><div class=\"fast\">⚡ <b>哪種最快？</b>兩種都快：記得給的顆數是差的一半，不是全部的差。</div></div>",
"diff": 4,
"text": "姐姐有 48 顆珠子，妹妹有 30 顆。姐姐給妹妹幾顆，兩人就一樣多？"
},
{
"id": "n2m45",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小三）",
"unitId": "ma-g3-time",
"tag": "數學・挑戰（時間）",
"q": "現在是 9 點 45 分，過了 35 分鐘是幾點幾分？",
"answer": "10 點 20 分",
"options": [
"10 點 20 分",
"9 點 80 分",
"10 點 10 分",
"10 點 30 分",
"9 點 20 分"
,
"11 點 20 分"
],
"hint": "45 分加 35 分是 80 分。",
"exp": "答案：10 點 20 分。45＋35＝80 分，80 分＝1 小時 20 分，9 點加 1 小時是 10 點 20 分。",
"diff": 4,
"text": "現在是 9 點 45 分，過了 35 分鐘是幾點幾分？"
},
{
"id": "n2m46",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（多步驟應用）",
"q": "一本書共 120 頁，小華每天看 15 頁。看到第 5 天結束，還剩幾頁沒看？",
"answer": "45 頁",
"options": [
"45 頁",
"75 頁",
"105 頁",
"60 頁",
"55 頁"
,
"30 頁"
],
"hint": "先算 5 天看了幾頁。",
"exp": "答案：45 頁。15×5＝75，120－75＝45。75 是已看的頁數，不要選錯。",
"diff": 4,
"text": "一本書共 120 頁，小華每天看 15 頁。看到第 5 天結束，還剩幾頁沒看？"
},
{
"id": "n2m47",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（雞兔問題入門）",
"q": "停車場有汽車和機車共 9 輛，輪子共 26 個。汽車有幾輛？（汽車 4 個輪子，機車 2 個）",
"answer": "4 輛",
"options": [
"4 輛",
"5 輛",
"3 輛",
"6 輛",
"2 輛"
,
"7 輛"
],
"hint": "先假設全部是機車。",
"exp": "答案：4 輛。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>假設法：全是機車有 9×2＝18 個輪子，少 26－18＝8 個；每換一輛汽車多 2 個，8÷2＝4 輛汽車。</div><div class=\"method\"><b class=\"mname\">想法二：</b>試算：汽車 4 輛 16 個輪子，機車 5 輛 10 個，合起來 26 個，正確。</div><div class=\"fast\">⚡ <b>哪種最快？</b>想法一最快：假設法不用一直猜。</div></div>",
"diff": 4,
"text": "停車場有汽車和機車共 9 輛，輪子共 26 個。汽車有幾輛？（汽車 4 個輪子，機車 2 個）"
},
{
"id": "n2m48",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（數感估計）",
"q": "下面哪一個數最接近 500？",
"answer": "498",
"options": [
"498",
"512",
"489",
"520",
"475"
,
"530"
],
"hint": "算每個數和 500 差多少。",
"exp": "答案：498。它和 500 只差 2；512 差 12，489 差 11，520 差 20，475 差 25。",
"diff": 4,
"text": "下面哪一個數最接近 500？"
},
{
"id": "n2m49",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（多步驟應用）",
"q": "蘋果每公斤 38 元，媽媽買 5 公斤，付 200 元，找回幾元？",
"answer": "10 元",
"options": [
"10 元",
"20 元",
"30 元",
"162 元",
"190 元"
,
"40 元"
],
"hint": "先算 5 公斤多少錢。",
"exp": "答案：10 元。38×5＝190，200－190＝10。190 是蘋果的價錢，不是找的錢。",
"diff": 4,
"text": "蘋果每公斤 38 元，媽媽買 5 公斤，付 200 元，找回幾元？"
},
{
"id": "n2m50",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "周長與面積",
"unitId": "ma-g3-measure",
"tag": "數學・挑戰（周長應用）",
"q": "長方形花園長 12 公尺、寬 8 公尺。有一條長邊靠著牆，另外三邊要圍籬笆，籬笆要多長？",
"answer": "28 公尺",
"options": [
"28 公尺",
"40 公尺",
"32 公尺",
"20 公尺",
"36 公尺"
,
"24 公尺"
],
"hint": "靠牆的那條長邊不用圍。",
"exp": "答案：28 公尺。12＋8＋8＝28。40 是四邊全圍的周長，靠牆邊要扣掉。",
"diff": 4,
"text": "長方形花園長 12 公尺、寬 8 公尺。有一條長邊靠著牆，另外三邊要圍籬笆，籬笆要多長？"
},
{
"id": "n2m51",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "分數初步",
"unitId": "ma-g3-frac",
"tag": "數學・挑戰（分數應用）",
"q": "一個蛋糕平分成 6 份，哥哥吃 2 份，妹妹吃 1 份，還剩幾分之幾？",
"answer": "1/2",
"options": [
"1/2",
"2/6",
"4/6",
"1/6",
"5/6"
,
"1/4"
],
"hint": "先算剩3份，再換成分數。",
"exp": "答案：1/2。吃了 2＋1＝3 份，剩 6－3＝3 份，3/6 正好是全部的一半，就是 1/2。",
"diff": 4,
"active": false,
"text": "一個蛋糕平分成 6 份，哥哥吃 2 份，妹妹吃 1 份，還剩幾分之幾？"
},
{
"id": "n2m52",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（兩步驟除法）",
"q": "96 顆糖先平均分給 8 個人，每個人再把自己那份平均分給 3 個朋友。每個朋友拿到幾顆？",
"answer": "4 顆",
"options": [
"4 顆",
"12 顆",
"32 顆",
"8 顆",
"24 顆"
,
"6 顆"
],
"hint": "分兩次：先算每人拿到幾顆，再除以 3。",
"exp": "答案：4 顆。96÷8＝12，每人 12 顆；12÷3＝4，每個朋友 4 顆。",
"diff": 4,
"text": "96 顆糖先平均分給 8 個人，每個人再把自己那份平均分給 3 個朋友。每個朋友拿到幾顆？"
},
{
"id": "n2m53",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（倍數關係）",
"q": "爸爸 36 歲，爸爸的年齡是小華的 4 倍，小華幾歲？",
"answer": "9 歲",
"options": [
"9 歲",
"8 歲",
"32 歲",
"40 歲",
"144 歲"
,
"7 歲"
],
"hint": "「是 4 倍」表示把小華的年齡乘以 4。",
"exp": "答案：9 歲。36÷4＝9，檢查：9×4＝36，正確。",
"diff": 4,
"text": "爸爸 36 歲，爸爸的年齡是小華的 4 倍，小華幾歲？"
},
{
"id": "n2m54",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（數感估計）",
"q": "38×7 的答案大約是多少？（用估計，不用算出正確答案）",
"answer": "約 280",
"options": [
"約 280",
"約 210",
"約 350",
"約 240",
"約 300"
,
"約 450"
],
"hint": "38 接近 40，先算 40×7。",
"exp": "答案：約 280。38 看成 40，40×7＝280。正確答案 266，離 280 最近。",
"diff": 4,
"text": "38×7 的答案大約是多少？（用估計，不用算出正確答案）"
},
{
"id": "n2m55",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（排隊問題）",
"q": "排隊時，小明前面有 7 個人，後面有 8 個人。這一隊共有幾個人？",
"answer": "16 人",
"options": [
"16 人",
"15 人",
"56 人",
"14 人",
"17 人"
,
"18 人"
],
"hint": "別忘了小明自己也要算進去！",
"exp": "答案：16 人。前面 7 人＋小明自己 1 人＋後面 8 人＝16 人。",
"diff": 4,
"text": "排隊時，小明前面有 7 個人，後面有 8 個人。這一隊共有幾個人？"
},
{
"id": "n2m56",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小三）",
"unitId": "ma-g3-time",
"tag": "數學・挑戰（星期推算）",
"q": "今天是星期三，10 天後是星期幾？",
"answer": "星期六",
"options": [
"星期六",
"星期五",
"星期日",
"星期三",
"星期四"
,
"星期一"
],
"hint": "7 天後是同一個星期幾。",
"exp": "答案：星期六。7 天後還是星期三，再過 3 天：星期四、五、六。",
"diff": 4,
"text": "今天是星期三，10 天後是星期幾？"
},
{
"id": "n2m57",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小三）",
"unitId": "ma-g3-time",
"tag": "數學・挑戰（錢幣應用）",
"q": "買東西要付 385 元，只用 50 元硬幣付，至少要幾枚才夠？",
"answer": "8 枚",
"options": [
"8 枚",
"7 枚",
"9 枚",
"6 枚",
"10 枚"
,
"5 枚"
],
"hint": "先算 7 枚 50 元是多少。",
"exp": "答案：8 枚。7 枚是 350 元，不夠；8 枚是 400 元，夠付 385 元。",
"diff": 4,
"text": "買東西要付 385 元，只用 50 元硬幣付，至少要幾枚才夠？"
},
{
"id": "n2m58",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（圖形規律）",
"q": "用火柴棒分開擺三角形（不共用邊），1 個三角形用 3 根。擺 5 個三角形要用幾根？",
"answer": "15 根",
"options": [
"15 根",
"13 根",
"10 根",
"20 根",
"8 根"
,
"11 根"
],
"hint": "每個三角形 3 根，5 個就是 3×5。",
"exp": "答案：15 根。分開擺不共用邊，每個都要 3 根，3×5＝15。",
"diff": 4,
"text": "用火柴棒分開擺三角形（不共用邊），1 個三角形用 3 根。擺 5 個三角形要用幾根？"
},
{
"id": "n2m59",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（逆推）",
"q": "一個數先加 15，再乘以 2，結果是 80。這個數是多少？",
"answer": "25",
"options": [
"25",
"35",
"40",
"55",
"20"
,
"65"
],
"hint": "倒著想：先把 80 除以 2。",
"exp": "答案：25。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>逆推：80÷2＝40，40－15＝25。</div><div class=\"method\"><b class=\"mname\">想法二：</b>試算檢查：25＋15＝40，40×2＝80，正確。</div><div class=\"fast\">⚡ <b>哪種最快？</b>想法一最快：從結果倒著算回去。</div></div>",
"diff": 4,
"text": "一個數先加 15，再乘以 2，結果是 80。這個數是多少？"
},
{
"id": "n2m60",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小三）",
"unitId": "ma-g3-time",
"tag": "數學・挑戰（比較買法）",
"q": "鉛筆一枝 6 元，買 8 枝；也可以買一包 10 枝 50 元。哪一種買法比較便宜，便宜幾元？",
"answer": "一枝一枝買，便宜 2 元",
"options": [
"一枝一枝買，便宜 2 元",
"整包買，便宜 2 元",
"兩種一樣多",
"一枝一枝買，便宜 8 元",
"整包買，便宜 8 元"
,
"一枝一枝買，便宜 10 元"
],
"hint": "先算一枝一枝買 8 枝要多少錢。",
"exp": "答案：一枝一枝買，便宜 2 元。6×8＝48 元，比整包 50 元便宜 2 元（還少拿 2 枝，要用多少買多少）。",
"diff": 4,
"text": "鉛筆一枝 6 元，買 8 枝；也可以買一包 10 枝 50 元。哪一種買法比較便宜，便宜幾元？"
},
{
"id": "n2e01",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・現在式第三人稱",
"q": "She ___ breakfast at seven.（她七點吃早餐）",
"answer": "eats",
"options": [
"eats",
"eat",
"eating",
"to eat",
"eates"
,
"eatting"
],
"hint": "主詞 She 是一個人。",
"exp": "She 後面動詞加 -s：eat 變成 eats。She eats breakfast at seven.",
"diff": 2,
"active": false,
"text": "She ___ breakfast at seven.（她七點吃早餐）"
},
{
"id": "n2e02",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・現在式第三人稱",
"q": "My dog ___ fast.（我的狗跑得很快）",
"answer": "runs",
"options": [
"runs",
"run",
"running",
"runes",
"to run"
,
"runned"
],
"hint": "My dog 是一隻狗，動詞要加 -s。",
"exp": "主詞是一隻狗（第三人稱），run 加 -s 變成 runs。",
"diff": 2,
"active": false,
"text": "My dog ___ fast.（我的狗跑得很快）"
},
{
"id": "n2e03",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・現在式第三人稱",
"q": "He ___ TV every night.（他每晚看電視）",
"answer": "watches",
"options": [
"watches",
"watch",
"watchs",
"watching",
"to watch"
,
"watchies"
],
"hint": "He 後面動詞加 -s。",
"exp": "watch 加 -es 變成 watches。He watches TV every night.",
"diff": 2,
"active": false,
"text": "He ___ TV every night.（他每晚看電視）"
},
{
"id": "n2e04",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・現在式第三人稱",
"q": "The bird ___ in the tree.（鳥在樹上唱歌）",
"answer": "sings",
"options": [
"sings",
"sing",
"singing",
"singes",
"to sing"
,
"singging"
],
"hint": "The bird 是一隻鳥。",
"exp": "主詞是一隻鳥，sing 加 -s 變成 sings。",
"diff": 2,
"active": false,
"text": "The bird ___ in the tree.（鳥在樹上唱歌）"
},
{
"id": "n2e05",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・現在式第三人稱",
"q": "Tom ___ his homework after school.（Tom 放學後寫功課）",
"answer": "does",
"options": [
"does",
"do",
"doing",
"to do",
"doses"
,
"dose"
],
"hint": "Tom 是一個人。",
"exp": "Tom 後面用 does：Tom does his homework after school.",
"diff": 2,
"active": false,
"text": "Tom ___ his homework after school.（Tom 放學後寫功課）"
},
{
"id": "n2e06",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・挑戰（doesn't 後用原形）",
"q": "She doesn't ___ milk.（她不喜歡牛奶）",
"answer": "like",
"options": [
"like",
"likes",
"liking",
"to like",
"liked"
,
"likeing"
],
"hint": "doesn't後用動詞原形。",
"exp": "doesn't 後面用原形 like，不能再加 -s。She doesn't like milk.",
"diff": 4,
"active": false,
"text": "She doesn't ___ milk.（她不喜歡牛奶）"
},
{
"id": "n2e07",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "be 動詞疑問句",
"unitId": "en-g3-beq",
"tag": "英文・be 動詞疑問句",
"q": "___ you a student?（你是一個學生嗎？）",
"answer": "Are",
"options": [
"Are",
"Is",
"Am",
"Be",
"Does"
,
"Do"
],
"hint": "you 的好朋友是 are。",
"exp": "Are you a student? you 配 are，疑問句把 Are 放句首。",
"diff": 2,
"active": false,
"text": "___ you a student?（你是一個學生嗎？）"
},
{
"id": "n2e08",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "be 動詞疑問句",
"unitId": "en-g3-beq",
"tag": "英文・be 動詞疑問句",
"q": "___ she your sister?（她是你的姐姐嗎？）",
"answer": "Is",
"options": [
"Is",
"Are",
"Am",
"Does",
"Be"
,
"Do"
],
"hint": "she 的好朋友是 is。",
"exp": "Is she your sister? she 配 is，疑問句把 Is 放句首。",
"diff": 2,
"active": false,
"text": "___ she your sister?（她是你的姐姐嗎？）"
},
{
"id": "n2e09",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "be 動詞疑問句",
"unitId": "en-g3-beq",
"tag": "英文・be 動詞疑問句",
"q": "___ they in the park?（他們在公園裡嗎？）",
"answer": "Are",
"options": [
"Are",
"Is",
"Am",
"Do",
"Be"
,
"Does"
],
"hint": "they 是很多人。",
"exp": "Are they in the park? they 配 are。",
"diff": 2,
"active": false,
"text": "___ they in the park?（他們在公園裡嗎？）"
},
{
"id": "n2e10",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "be 動詞疑問句",
"unitId": "en-g3-beq",
"tag": "英文・挑戰（be 動詞疑問句）",
"q": "___ he happy today?（他今天開心嗎？）",
"answer": "Is",
"options": [
"Is",
"Are",
"Am",
"Does",
"Do"
,
"Be"
],
"hint": "形容詞前用Is。",
"exp": "Is he happy today? 後面是形容詞 happy，要用 be 動詞 is，不能用 Does。",
"diff": 4,
"active": false,
"text": "___ he happy today?（他今天開心嗎？）"
},
{
"id": "n2e11",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "be 動詞疑問句",
"unitId": "en-g3-beq",
"tag": "英文・be 動詞疑問句",
"q": "___ I late?（我遲到了嗎？）",
"answer": "Am",
"options": [
"Am",
"Is",
"Are",
"Do",
"Be"
,
"Does"
],
"hint": "I 的好朋友是 am。",
"exp": "Am I late? I 配 am，疑問句把 Am 放句首。",
"diff": 2,
"active": false,
"text": "___ I late?（我遲到了嗎？）"
},
{
"id": "n2e12",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・can 句型",
"q": "I can ___ a bike.（我會騎腳踏車）",
"answer": "ride",
"options": [
"ride",
"rides",
"riding",
"to ride",
"rode"
,
"rided"
],
"hint": "can 後面的動詞用原形，不加 -s。",
"exp": "can 後面用原形 ride。I can ride a bike.",
"diff": 2,
"active": false,
"text": "I can ___ a bike.（我會騎腳踏車）"
},
{
"id": "n2e13",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・can 句型",
"q": "She can ___ English.（她會說英文）",
"answer": "speak",
"options": [
"speak",
"speaks",
"speaking",
"to speak",
"spoke"
,
"speaked"
],
"hint": "can後用原形speak。",
"exp": "can 後面一律用原形 speak，不加 -s。She can speak English.",
"diff": 2,
"active": false,
"text": "She can ___ English.（她會說英文）"
},
{
"id": "n2e14",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・like 句型",
"q": "They like ___ soccer.（他們喜歡踢足球）",
"answer": "playing",
"options": [
"playing",
"play",
"plays",
"played",
"player"
,
"playes"
],
"hint": "like 後面接動作。",
"exp": "like 後面用 playing。They like playing soccer.",
"diff": 2,
"active": false,
"text": "They like ___ soccer.（他們喜歡踢足球）"
},
{
"id": "n2e15",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・挑戰（can't 句型）",
"q": "He can't ___ .（他不會游泳）",
"answer": "swim",
"options": [
"swim",
"swims",
"swimming",
"to swim",
"swam"
,
"swimed"
],
"hint": "can't後用原形swim。",
"exp": "can't 後面用原形 swim。He can't swim.",
"diff": 4,
"active": false,
"text": "He can't ___ .（他不會游泳）"
},
{
"id": "n2e16",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・like 句型",
"q": "Do you like ___?（你喜歡貓嗎？）",
"answer": "cats",
"options": [
"cats",
"cat",
"a cats",
"cating",
"catss"
,
"cates"
],
"hint": "喜歡某一類動物，名詞要用複數加 -s。",
"exp": "Do you like cats? 泛指貓這一類，要用複數 cats。",
"diff": 2,
"active": false,
"text": "Do you like ___?（你喜歡貓嗎？）"
},
{
"id": "n2e17",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀理解（小三）",
"unitId": "en-g3-read",
"tag": "英文・短句閱讀理解",
"q": "Amy has a red bag. She puts a book in it. What color is Amy's bag?",
"answer": "Red",
"options": [
"Red",
"Blue",
"Green",
"Black",
"Yellow"
,
"White"
],
"hint": "找找看句子裡 bag 前面的顏色單字。",
"exp": "答案：Red。第一句說 Amy has a red bag，bag 是紅色的。",
"diff": 2,
"active": false,
"text": "Amy has a red bag. She puts a book in it. What color is Amy's bag?"
},
{
"id": "n2e18",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀理解（小三）",
"unitId": "en-g3-read",
"tag": "英文・短句閱讀理解",
"q": "Ben gets up at six. He eats breakfast at seven. When does Ben eat breakfast?",
"answer": "At seven",
"options": [
"At seven",
"At six",
"At eight",
"At night",
"In the park"
,
"At nine"
],
"hint": "起床和吃早餐是兩個不同的時間。",
"exp": "答案：At seven。Ben 六點起床（gets up at six），七點吃早餐（eats breakfast at seven）。",
"diff": 2,
"active": false,
"text": "Ben gets up at six. He eats breakfast at seven. When does Ben eat breakfast?"
},
{
"id": "n2e19",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀理解（小三）",
"unitId": "en-g3-read",
"tag": "英文・短句閱讀理解",
"q": "The cat is under the table. The dog is on the chair. Where is the cat?",
"answer": "Under the table",
"options": [
"Under the table",
"On the chair",
"Under the chair",
"On the table",
"In the bag"
,
"In the box"
],
"hint": "under 是「在下面」。",
"exp": "答案：Under the table。貓在桌子下面（under the table），狗才在椅子上。",
"diff": 2,
"active": false,
"text": "The cat is under the table. The dog is on the chair. Where is the cat?"
},
{
"id": "n2e20",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀理解（小三）",
"unitId": "en-g3-read",
"tag": "英文・挑戰（閱讀加計算）",
"q": "Tom has three pencils. He gives one to May. Now he has ___ pencils.",
"answer": "two",
"options": [
"two",
"three",
"four",
"one",
"five"
,
"six"
],
"hint": "3枝給1枝，剩下幾枝？",
"exp": "答案：two。3 枝給掉 1 枝，剩 2 枝，英文是 two。",
"diff": 4,
"active": false,
"text": "Tom has three pencils. He gives one to May. Now he has ___ pencils."
},
{
"id": "n2e21",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀理解（小三）",
"unitId": "en-g3-read",
"tag": "英文・短句閱讀理解",
"q": "It is rainy today. Lisa takes an umbrella. Why does Lisa take an umbrella?",
"answer": "Because it is rainy",
"options": [
"Because it is rainy",
"Because it is sunny",
"Because she is hungry",
"Because it is cold",
"Because she wants to swim"
,
"Because she is sleepy"
],
"hint": "rainy 是下雨。",
"exp": "答案：Because it is rainy。今天下雨，所以 Lisa 帶雨傘。",
"diff": 2,
"active": false,
"text": "It is rainy today. Lisa takes an umbrella. Why does Lisa take an umbrella?"
},
{
"id": "n2e22",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀理解（小三）",
"unitId": "en-g3-read",
"tag": "英文・挑戰（閱讀理解）",
"q": "Sam can swim, but he can't fly. He likes the pool. Which is true?",
"answer": "Sam can swim",
"options": [
"Sam can swim",
"Sam can fly",
"Sam doesn't like the pool",
"Sam can't swim",
"Sam is a bird"
,
"Sam hates water"
],
"hint": "but 後面是「但是」。",
"exp": "答案：Sam can swim。Sam 會游泳、不會飛，而且喜歡游泳池（pool）。",
"diff": 4,
"active": false,
"text": "Sam can swim, but he can't fly. He likes the pool. Which is true?"
},
{
"id": "n2e23",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "排句子（小三）",
"unitId": "en-g3-order",
"tag": "英文・排句子（有干擾字）",
"q": "把單字排成正確的句子：（她每天讀書）有一個干擾字不用放進去喔。",
"answer": "She reads books every day",
"words": [
"reads",
"She",
"books",
"every day",
"read"
],
"seq": [
"She",
"reads",
"books",
"every day"
],
"hint": "She 後面動詞加 -s。",
"exp": "She reads books every day. 干擾字 read 沒有加 -s，不能用在 She 後面。",
"diff": 2,
"active": false,
"text": "把單字排成正確的句子：（她每天讀書）有一個干擾字不用放進去喔。"
},
{
"id": "n2e24",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "排句子（小三）",
"unitId": "en-g3-order",
"tag": "英文・排句子（有干擾字）",
"q": "把單字排成正確的句子：（我會騎腳踏車）有一個干擾字不用放進去喔。",
"answer": "I can ride a bike",
"words": [
"can",
"I",
"a bike",
"ride",
"rides"
],
"seq": [
"I",
"can",
"ride",
"a bike"
],
"hint": "can 後面用原形 ride。",
"exp": "I can ride a bike. can 後面用原形，rides 是干擾字。",
"diff": 2,
"active": false,
"text": "把單字排成正確的句子：（我會騎腳踏車）有一個干擾字不用放進去喔。"
},
{
"id": "n2e25",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "排句子（小三）",
"unitId": "en-g3-order",
"tag": "英文・排句子（有干擾字）",
"q": "把單字排成正確的句子：（他喜歡狗嗎？）有一個干擾字不用放進去喔。",
"answer": "Does he like dogs",
"words": [
"he",
"Does",
"dogs",
"like",
"likes"
],
"seq": [
"Does",
"he",
"like",
"dogs"
],
"hint": "問句用 Does 開頭。",
"exp": "Does he like dogs? Does 已經幫忙，like 用原形，likes 是干擾字。",
"diff": 2,
"active": false,
"text": "把單字排成正確的句子：（他喜歡狗嗎？）有一個干擾字不用放進去喔。"
},
{
"id": "n2e26",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "排句子（小三）",
"unitId": "en-g3-order",
"tag": "英文・挑戰（排句子）",
"q": "把單字排成正確的句子：（我的媽媽是老師）有干擾字不用放進去喔。",
"answer": "My mother is a teacher",
"words": [
"is",
"My mother",
"a teacher",
"are",
"am"
],
"seq": [
"My mother",
"is",
"a teacher"
],
"hint": "My mother 是一個人。",
"exp": "My mother is a teacher. 媽媽是一個人，用 is；are、am 是干擾字。",
"diff": 4,
"active": false,
"text": "把單字排成正確的句子：（我的媽媽是老師）有干擾字不用放進去喔。"
},
{
"id": "n2e27",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "排句子（小三）",
"unitId": "en-g3-order",
"tag": "英文・排句子（有干擾字）",
"q": "把單字排成正確的句子：（他們在公園玩）有干擾字不用放進去喔。",
"answer": "They play in the park",
"words": [
"in the park",
"They",
"play",
"plays",
"playing"
],
"seq": [
"They",
"play",
"in the park"
],
"hint": "They 是很多人。",
"exp": "They play in the park. They 後面用原形 play，plays、playing 是干擾字。",
"diff": 2,
"active": false,
"text": "把單字排成正確的句子：（他們在公園玩）有干擾字不用放進去喔。"
},
{
"id": "n2e28",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "排句子（小三）",
"unitId": "en-g3-order",
"tag": "英文・挑戰（排句子）",
"q": "把單字排成正確的句子：（她不喜歡牛奶）有一個干擾字不用放進去喔。",
"answer": "She doesn't like milk",
"words": [
"like",
"She",
"milk",
"doesn't",
"likes"
],
"seq": [
"She",
"doesn't",
"like",
"milk"
],
"hint": "doesn't 後面用原形 like。",
"exp": "She doesn't like milk. doesn't 後面用原形，likes 是干擾字。",
"diff": 4,
"active": false,
"text": "把單字排成正確的句子：（她不喜歡牛奶）有一個干擾字不用放進去喔。"
},
{
"id": "n2e29",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "排句子（小三）",
"unitId": "en-g3-order",
"tag": "英文・排句子（有干擾字）",
"q": "把單字排成正確的句子：（你會游泳嗎？）有干擾字不用放進去喔。",
"answer": "Can you swim",
"words": [
"you",
"Can",
"swim",
"swims",
"swimming"
],
"seq": [
"Can",
"you",
"swim"
],
"hint": "can 問句把 Can 放最前面。",
"exp": "Can you swim? Can 後面用原形 swim，swims、swimming 是干擾字。",
"diff": 2,
"active": false,
"text": "把單字排成正確的句子：（你會游泳嗎？）有干擾字不用放進去喔。"
},
{
"id": "n2e30",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "排句子（小三）",
"unitId": "en-g3-order",
"tag": "英文・挑戰（排句子）",
"q": "把單字排成正確的句子：（我哥哥每天七點起床）有一個干擾字不用放進去喔。",
"answer": "My brother gets up at seven every day",
"words": [
"gets up",
"My brother",
"at seven",
"every day",
"get up"
],
"seq": [
"My brother",
"gets up",
"at seven",
"every day"
],
"hint": "My brother 是一個人。",
"exp": "My brother gets up at seven every day. 主詞是一個人用 gets up，get up 是干擾字。",
"diff": 4,
"active": false,
"text": "把單字排成正確的句子：（我哥哥每天七點起床）有一個干擾字不用放進去喔。"
},
{
"id": "n2p01",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・白話翻譯",
"q": "「春眠不覺曉」是什麼意思？",
"answer": "春天睡覺，不知不覺天亮了",
"options": [
"春天睡覺，不知不覺天亮了",
"春天睡不著，整夜沒睡",
"春天的花開得很早",
"早上被鳥叫醒，很生氣",
"春天很冷，要多睡一點"
,
"春天的早上，天亮得特別晚"
],
"hint": "「不覺」是不知不覺，「曉」是天亮。",
"exp": "答案：春天睡覺，不知不覺天亮了。這是孟浩然《春曉》的第一句。",
"diff": 2,
"text": "「春眠不覺曉」是什麼意思？"
},
{
"id": "n2p02",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・白話翻譯",
"q": "「床前明月光」是什麼意思？",
"answer": "明亮的月光照在床前",
"options": [
"明亮的月光照在床前",
"月亮掉到了床上",
"床前放著一盞燈",
"月光把床照得很熱",
"床前放著一面鏡子"
,
"床前的燈光像月亮一樣亮"
],
"hint": "「明月光」就是明亮的月光。",
"exp": "答案：明亮的月光照在床前。這是李白《靜夜思》的第一句。",
"diff": 2,
"text": "「床前明月光」是什麼意思？"
},
{
"id": "n2p03",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・白話翻譯",
"q": "「白日依山盡」是什麼意思？",
"answer": "太陽靠著山邊慢慢落下",
"options": [
"太陽靠著山邊慢慢落下",
"太陽升到了山頂上",
"山邊的太陽很刺眼",
"白色的山在太陽下發光",
"太陽落進海裡了"
,
"白天時山上一片雪白"
],
"hint": "「依」是靠著，「盡」是落下、消失。",
"exp": "答案：太陽靠著山邊慢慢落下。這是王之渙《登鸛雀樓》的第一句。",
"diff": 2,
"text": "「白日依山盡」是什麼意思？"
},
{
"id": "n2p04",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・白話翻譯",
"q": "「舉頭望明月」是什麼意思？",
"answer": "抬起頭看著明亮的月亮",
"options": [
"抬起頭看著明亮的月亮",
"把月亮舉到頭上",
"抬頭看見了星星",
"月亮照著他的頭",
"低著頭想念家鄉"
,
"舉起手指著月亮"
],
"hint": "「舉頭」是抬起頭，「望」是看。",
"exp": "答案：抬起頭看著明亮的月亮。下一句「低頭思故鄉」才是想念家鄉。",
"diff": 2,
"text": "「舉頭望明月」是什麼意思？"
},
{
"id": "n2p05",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・白話翻譯",
"q": "「夜來風雨聲」是什麼意思？",
"answer": "夜裡傳來風吹雨打的聲音",
"options": [
"夜裡傳來風吹雨打的聲音",
"夜裡有人在唱歌",
"風把雨都吹走了",
"晚上風停了，雨也停了",
"夜裡的風把門吹開了"
,
"白天下了一場大雨"
],
"hint": "「夜來」是夜裡傳來。",
"exp": "答案：夜裡傳來風吹雨打的聲音。所以下一句才擔心花被打落了多少。",
"diff": 2,
"text": "「夜來風雨聲」是什麼意思？"
},
{
"id": "n2p06",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・白話翻譯",
"q": "「兩個黃鸝鳴翠柳」是什麼意思？",
"answer": "兩隻黃鸝在翠綠的柳樹上叫",
"options": [
"兩隻黃鸝在翠綠的柳樹上叫",
"柳樹上有兩個黃色的果子",
"黃鸝把柳樹染成了綠色",
"兩棵柳樹在風中搖",
"黃鸝躲在柳樹下睡覺"
,
"兩隻黃鸝在柳樹下吃東西"
],
"hint": "「鳴」是叫，「翠柳」是翠綠的柳樹。",
"exp": "答案：兩隻黃鸝在翠綠的柳樹上叫。這是杜甫《絕句》的第一句。",
"diff": 2,
"text": "「兩個黃鸝鳴翠柳」是什麼意思？"
},
{
"id": "n2p07",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・白話翻譯",
"q": "「飛流直下三千尺」是什麼意思？",
"answer": "瀑布的水從高處直直落下，好像有三千尺那麼高",
"options": [
"瀑布的水從高處直直落下，好像有三千尺那麼高",
"瀑布的水流得很慢",
"有三千個人站在瀑布下面",
"瀑布的水飛到天上去了",
"瀑布真的量出來是三千尺長"
,
"瀑布的水從低處往上流"
],
"hint": "「三千尺」是誇張的說法，表示瀑布非常高。",
"exp": "答案：瀑布從高處直直落下，好像有三千尺那麼高。李白用誇張的數字寫瀑布的氣勢。",
"diff": 2,
"text": "「飛流直下三千尺」是什麼意思？"
},
{
"id": "n2p08",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・白話翻譯",
"q": "「欲窮千里目」是什麼意思？",
"answer": "想要看盡千里外的景色",
"options": [
"想要看盡千里外的景色",
"想要走一千里路",
"眼睛真的能看到一千里遠",
"想要把眼睛閉起來",
"千里外有人在看他"
,
"千里外的景色已經看完了"
],
"hint": "「欲」是想要，「窮」是看盡。",
"exp": "答案：想要看盡千里外的景色。所以下一句說要再爬上一層樓。",
"diff": 2,
"text": "「欲窮千里目」是什麼意思？"
},
{
"id": "n2p09",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・白話翻譯",
"q": "「停車坐愛楓林晚」是什麼意思？",
"answer": "停下車，因為喜愛傍晚的楓樹林",
"options": [
"停下車，因為喜愛傍晚的楓樹林",
"坐在楓樹下等車來",
"停車是因為車子壞了",
"傍晚的楓林裡有人在唱歌",
"傍晚楓樹林的風很大"
,
"停車場旁邊有一片楓樹林"
],
"hint": "這裡的「坐」是「因為」的意思。",
"exp": "答案：停下車，因為喜愛傍晚的楓樹林。「坐」在這裡是因為的意思，這是杜牧《山行》。",
"diff": 2,
"text": "「停車坐愛楓林晚」是什麼意思？"
},
{
"id": "n2p10",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・挑戰（白話翻譯）",
"q": "「誰知盤中餐」是什麼意思？",
"answer": "有誰知道盤子裡的飯是怎麼來的",
"options": [
"有誰知道盤子裡的飯是怎麼來的",
"誰把飯放在盤子裡",
"盤子裡的飯很好吃",
"誰知道飯要煮多久",
"這個盤子是誰的"
,
"誰知道盤子裡裝了什麼菜"
],
"hint": "「餐」是飯食，詩人在問。",
"exp": "答案：有誰知道盤子裡的飯是怎麼來的。這是李紳《憫農》，提醒大家珍惜食物。",
"diff": 4,
"text": "「誰知盤中餐」是什麼意思？"
},
{
"id": "n2p11",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・挑戰（白話翻譯）",
"q": "「粒粒皆辛苦」是什麼意思？",
"answer": "每一粒米都是農夫辛苦種出來的",
"options": [
"每一粒米都是農夫辛苦種出來的",
"每一粒米吃起來都很苦",
"米粒一粒一粒掉下來",
"米粒太小，很難夾起來",
"種米的人不喜歡吃飯"
,
"吃每一粒米都覺得很辛苦"
],
"hint": "「皆」是全部、都的意思。",
"exp": "答案：每一粒米都是農夫辛苦種出來的。「辛苦」說的是農夫的辛勞，不是米很苦。",
"diff": 4,
"text": "「粒粒皆辛苦」是什麼意思？"
},
{
"id": "n2p12",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・挑戰（白話翻譯）",
"q": "「孤舟蓑笠翁」是什麼意思？",
"answer": "一條小船上，有個穿蓑衣戴斗笠的老翁",
"options": [
"一條小船上，有個穿蓑衣戴斗笠的老翁",
"小船被蓑衣蓋住了",
"老翁把斗笠丟進水裡",
"船上有很多老翁",
"蓑衣和斗笠放在船上，沒人穿"
,
"一條小船上，有個老翁在賣蓑衣和斗笠"
],
"hint": "「孤舟」是一條孤單的小船，「翁」是老翁。",
"exp": "答案：一條小船上，有個穿蓑衣戴斗笠的老翁。這是柳宗元《江雪》。",
"diff": 4,
"text": "「孤舟蓑笠翁」是什麼意思？"
},
{
"id": "n2p13",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・挑戰（白話翻譯）",
"q": "「獨釣寒江雪」是什麼意思？",
"answer": "一個人在寒冷的江上，雪中釣魚",
"options": [
"一個人在寒冷的江上，雪中釣魚",
"釣到了一條雪做的魚",
"江裡的雪被釣起來了",
"很多人一起在雪中釣魚",
"冬天江水結冰，不能釣魚"
,
"一個人在溫暖的江邊看雪"
],
"hint": "「獨」是一個人，「寒江」是寒冷的江。",
"exp": "答案：一個人在寒冷的江上，雪中釣魚。老翁一個人安安靜靜地釣魚。",
"diff": 4,
"text": "「獨釣寒江雪」是什麼意思？"
},
{
"id": "n2p14",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・白話翻譯",
"q": "「兒童散學歸來早」是什麼意思？",
"answer": "小朋友放學回來得很早",
"options": [
"小朋友放學回來得很早",
"小朋友不想上學",
"小朋友在學校跑來跑去",
"放學後小朋友去散步",
"小朋友早上很早去上學"
,
"小朋友一大早就散步回來"
],
"hint": "「散學」是放學，「歸來」是回來。",
"exp": "答案：小朋友放學回來得很早。這是高鼎《村居》，下一句他們趁風放風箏。",
"diff": 2,
"text": "「兒童散學歸來早」是什麼意思？"
},
{
"id": "n2p15",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・挑戰（白話翻譯）",
"q": "「忙趁東風放紙鳶」是什麼意思？",
"answer": "趁著東風，忙著放風箏",
"options": [
"趁著東風，忙著放風箏",
"東風把紙吹走了",
"忙著做一隻紙做的鳥",
"風箏被東風吹壞了",
"趁風大趕快回家"
,
"趁著西風，忙著放風箏"
],
"hint": "「紙鳶」就是風箏，「趁」是趁著。",
"exp": "答案：趁著東風，忙著放風箏。「紙鳶」是古時候對風箏的叫法。",
"diff": 4,
"text": "「忙趁東風放紙鳶」是什麼意思？"
},
{
"id": "n2p16",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・白話選詩句",
"q": "「到處聽到小鳥叫」是哪一句詩？",
"answer": "處處聞啼鳥",
"options": [
"處處聞啼鳥",
"處處聞花香",
"花落知多少",
"夜來風雨聲",
"春眠不覺曉"
,
"處處聞鳥啼"
],
"hint": "「聞」是聽到，「啼鳥」是叫著的鳥。",
"exp": "答案：「處處聞啼鳥」。到處都聽得到小鳥叫，是《春曉》的第二句。",
"diff": 2,
"text": "「到處聽到小鳥叫」是哪一句詩？"
},
{
"id": "n2p17",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・白話選詩句",
"q": "「月光白白的，好像地上結了霜」是哪一句詩？",
"answer": "疑是地上霜",
"options": [
"疑是地上霜",
"疑是地上雪",
"床前明月光",
"舉頭望明月",
"低頭思故鄉"
,
"疑是地上光"
],
"hint": "「疑是」是好像、以為是。",
"exp": "答案：「疑是地上霜」。月光太白，好像地上結了一層霜。",
"diff": 2,
"text": "「月光白白的，好像地上結了霜」是哪一句詩？"
},
{
"id": "n2p18",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・白話選詩句",
"q": "「黃河的水滾滾流向大海」是哪一句詩？",
"answer": "黃河入海流",
"options": [
"黃河入海流",
"黃河入山流",
"白日依山盡",
"欲窮千里目",
"更上一層樓"
,
"黃河入江流"
],
"hint": "黃河最後流進大海，「入海」就是流進海裡。",
"exp": "答案：「黃河入海流」。這是《登鸛雀樓》的第二句。",
"diff": 2,
"text": "「黃河的水滾滾流向大海」是哪一句詩？"
},
{
"id": "n2p19",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・白話選詩句",
"q": "「再爬上一層樓」是哪一句詩？",
"answer": "更上一層樓",
"options": [
"更上一層樓",
"更上一層山",
"欲窮千里目",
"白日依山盡",
"黃河入海流"
,
"更上一層天"
],
"hint": "「更上」是再往上爬。",
"exp": "答案：「更上一層樓」。站得更高，才能看得更遠。",
"diff": 2,
"text": "「再爬上一層樓」是哪一句詩？"
},
{
"id": "n2p20",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・白話選詩句",
"q": "「低著頭，想念自己的家鄉」是哪一句詩？",
"answer": "低頭思故鄉",
"options": [
"低頭思故鄉",
"低頭看月亮",
"舉頭望明月",
"床前明月光",
"疑是地上霜"
,
"低頭思家鄉"
],
"hint": "「思」是想念，「故鄉」是家鄉。",
"exp": "答案：「低頭思故鄉」。這是《靜夜思》的最後一句。",
"diff": 2,
"text": "「低著頭，想念自己的家鄉」是哪一句詩？"
},
{
"id": "n2p21",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・白話選詩句",
"q": "「鵝彎著脖子，對著天空叫」是哪一句詩？",
"answer": "曲項向天歌",
"options": [
"曲項向天歌",
"白毛浮綠水",
"紅掌撥清波",
"鵝鵝鵝",
"曲項向天飛"
,
"曲項向天叫"
],
"hint": "「曲項」是彎著脖子，「歌」在這裡是叫。",
"exp": "答案：「曲項向天歌」。這是駱賓王《詠鵝》寫鵝彎脖子朝天叫。",
"diff": 2,
"text": "「鵝彎著脖子，對著天空叫」是哪一句詩？"
},
{
"id": "n2p22",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・白話選詩句",
"q": "「白色的羽毛浮在綠色的水面上」是哪一句詩？",
"answer": "白毛浮綠水",
"options": [
"白毛浮綠水",
"紅掌撥清波",
"曲項向天歌",
"白毛浮清水",
"綠水浮白毛"
,
"白毛撥綠水"
],
"hint": "白毛、綠水，順序不要顛倒。",
"exp": "答案：「白毛浮綠水」。白色的羽毛浮在綠水上，下一句是紅掌撥清波。",
"diff": 2,
"text": "「白色的羽毛浮在綠色的水面上」是哪一句詩？"
},
{
"id": "n2p23",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・挑戰（白話選詩句）",
"q": "「瀑布好像銀河從九重天上落下來」是哪一句詩？",
"answer": "疑是銀河落九天",
"options": [
"疑是銀河落九天",
"疑是銀河落人間",
"飛流直下三千尺",
"日照香爐生紫煙",
"遙看瀑布掛前川"
,
"疑是星河落九天"
],
"hint": "「九天」是最高的天空，不是人間。",
"exp": "答案：「疑是銀河落九天」。李白把瀑布想像成銀河從天上落下來。",
"diff": 4,
"text": "「瀑布好像銀河從九重天上落下來」是哪一句詩？"
},
{
"id": "n2p24",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・挑戰（白話選詩句）",
"q": "「因為自己就在這座山裡」是哪一句詩？",
"answer": "只緣身在此山中",
"options": [
"只緣身在此山中",
"只緣身在雲霧中",
"不識廬山真面目",
"橫看成嶺側成峰",
"遠近高低各不同"
,
"只緣身在此山外"
],
"hint": "「只緣」是只因為。",
"exp": "答案：「只緣身在此山中」。人在山裡看不到全貌，這是蘇軾《題西林壁》。",
"diff": 4,
"text": "「因為自己就在這座山裡」是哪一句詩？"
},
{
"id": "n2p25",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・白話選詩句",
"q": "「傍晚的楓葉被霜染紅，比二月的花還紅」是哪一句詩？",
"answer": "霜葉紅於二月花",
"options": [
"霜葉紅於二月花",
"霜葉紅於二月天",
"停車坐愛楓林晚",
"遠上寒山石徑斜",
"白雲生處有人家"
,
"霜葉紅於三月花"
],
"hint": "「紅於」是比……還紅，比較的是二月的花。",
"exp": "答案：「霜葉紅於二月花」。秋天的楓葉比春天的花還要紅。",
"diff": 2,
"text": "「傍晚的楓葉被霜染紅，比二月的花還紅」是哪一句詩？"
},
{
"id": "n2p26",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・挑戰（白話選詩句）",
"q": "「慈愛的母親手裡拿著針線」是哪一句詩？",
"answer": "慈母手中線",
"options": [
"慈母手中線",
"遊子身上衣",
"臨行密密縫",
"意恐遲遲歸",
"誰言寸草心"
,
"慈母手中針"
],
"hint": "母親手中的「線」，就是針線。",
"exp": "答案：「慈母手中線」。這是孟郊《遊子吟》，寫媽媽為孩子縫衣服。",
"diff": 4,
"text": "「慈愛的母親手裡拿著針線」是哪一句詩？"
},
{
"id": "n2p27",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・挑戰（白話選詩句）",
"q": "「誰說小草的心」是哪一句？",
"answer": "誰言寸草心",
"options": [
"誰言寸草心",
"報得三春暉",
"慈母手中線",
"遊子身上衣",
"臨行密密縫"
,
"誰知寸草心"
],
"hint": "「寸草」是小草，「誰言」是誰說。",
"exp": "答案：「誰言寸草心」。下一句「報得三春暉」，比喻孩子報答不完媽媽的愛。",
"diff": 4,
"text": "「誰說小草的心」是哪一句？"
},
{
"id": "n2p28",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・白話選詩句",
"q": "「趁著東風，趕快放風箏」是哪一句詩？",
"answer": "忙趁東風放紙鳶",
"options": [
"忙趁東風放紙鳶",
"兒童散學歸來早",
"忙趁西風放紙鳶",
"東風吹落紙鳶",
"兒童忙放紙鳶"
,
"忙趁東風放紙船"
],
"hint": "「紙鳶」是風箏，吹的是東風。",
"exp": "答案：「忙趁東風放紙鳶」。小朋友放學後趁東風放風箏。",
"diff": 2,
"text": "「趁著東風，趕快放風箏」是哪一句詩？"
},
{
"id": "n2p29",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・挑戰（白話選詩句）",
"q": "「所有的山都看不到鳥在飛」是哪一句詩？",
"answer": "千山鳥飛絕",
"options": [
"千山鳥飛絕",
"萬徑人蹤滅",
"孤舟蓑笠翁",
"獨釣寒江雪",
"千山鳥飛來"
,
"萬山鳥飛絕"
],
"hint": "「絕」是完全沒有；這句寫的是鳥，不是人。",
"exp": "答案：「千山鳥飛絕」。千山萬嶺都看不到鳥飛，下一句才是路上沒有人跡。",
"diff": 4,
"text": "「所有的山都看不到鳥在飛」是哪一句詩？"
},
{
"id": "n2p30",
"grade": 2,
"level": 3,
"subj": "poetry",
"unit": "古詩白話理解（小三程度，舊題歸類）",
"unitId": "CHI-P-G3-01",
"tag": "古詩・挑戰（白話選詩句）",
"q": "「一個人在寒冷的江上，雪中釣魚」是哪一句詩？",
"answer": "獨釣寒江雪",
"options": [
"獨釣寒江雪",
"孤舟蓑笠翁",
"千山鳥飛絕",
"萬徑人蹤滅",
"寒江獨釣翁"
,
"獨釣寒江魚"
],
"hint": "關鍵是「釣」這個動作，和寒江、雪。",
"exp": "答案：「獨釣寒江雪」。「孤舟蓑笠翁」寫的是船和老翁的樣子，這句寫釣魚的動作。",
"diff": 4,
"text": "「一個人在寒冷的江上，雪中釣魚」是哪一句詩？"
},
{
"id": "v5q001",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（小雨的紅雨傘）",
"q": "放學時，阿哲為什麼站在走廊柱子旁？",
"answer": "他把傘忘在家裡的鞋櫃上",
"options": [
"他把傘忘在家裡的鞋櫃上",
"他在等媽媽來接他",
"他的傘被風吹壞了",
"他想看雨下得大不大",
"他把書包忘在教室裡"
,
"他的傘借給別的同學了"
],
"hint": "想想阿哲小聲說的話。",
"exp": "答案：他把傘忘在家裡的鞋櫃上。阿哲說他早上趕著上學，把傘忘在家裡的鞋櫃上，所以只能站在柱子旁躲雨。",
"passage": "pass-g2-01",
"passageOrder": 1,
"diff": 2,
"text": "放學時，阿哲為什麼站在走廊柱子旁？"
},
{
"id": "v5q002",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（小雨的紅雨傘）",
"q": "小雨和阿哲一起走的時候，怎麼做？",
"answer": "一人握傘柄，一人扶傘骨，避開水窪",
"options": [
"小雨把整把傘都給阿哲，自己淋雨",
"一人握傘柄，一人扶傘骨，避開水窪",
"兩個人跑得很快，衝過水窪",
"阿哲撐傘，小雨躲在書包下面",
"他們站在雜貨店等雨完全停"
,
"小雨撐傘，阿哲幫忙拿書包"
],
"hint": "回想兩人怎麼分工拿傘。",
"exp": "答案：一人握傘柄，一人扶傘骨，避開水窪。文中寫兩人一人握傘柄、一人扶傘骨，慢慢避開地上的水窪。",
"passage": "pass-g2-01",
"passageOrder": 2,
"diff": 3,
"text": "小雨和阿哲一起走的時候，怎麼做？"
},
{
"id": "v5q003",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（小雨的紅雨傘）",
"q": "隔天早上，阿哲做了什麼？",
"answer": "帶了傘，還在傘柄綁藍緞帶",
"options": [
"又忘了帶傘",
"送小雨一把新雨傘",
"帶了傘，還在傘柄綁藍緞帶",
"把紅雨傘還給小雨",
"在傘面上畫一朵白花"
,
"向小雨借了紅雨傘"
],
"hint": "注意故事最後一句。",
"exp": "答案：帶了傘，還在傘柄綁藍緞帶。阿哲隔天真的帶了傘，還在傘柄綁藍緞帶提醒自己不要忘記。",
"passage": "pass-g2-01",
"passageOrder": 3,
"diff": 4,
"text": "隔天早上，阿哲做了什麼？"
},
{
"id": "v5q004",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（小貓找媽媽）",
"q": "咪咪為什麼找不到媽媽？",
"answer": "追黃蝴蝶跑太遠，到了不認識的地方",
"options": [
"媽媽把牠丟在公園裡",
"牠睡著了，醒來媽媽不見了",
"牠被其他小貓追著跑",
"追黃蝴蝶跑太遠，到了不認識的地方",
"牠躲在灌木叢裡玩捉迷藏"
,
"牠跟著媽媽去雜貨店時走丟了"
],
"hint": "想想蝴蝶出現之後的事。",
"exp": "答案：追黃蝴蝶跑太遠，到了不認識的地方。咪咪追黃蝴蝶鑽過灌木叢、繞過長椅，等蝴蝶飛走時四周全是不認識的樹。",
"passage": "pass-g2-02",
"passageOrder": 1,
"diff": 2,
"text": "咪咪為什麼找不到媽媽？"
},
{
"id": "v5q005",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（小貓找媽媽）",
"q": "迷路時，咪咪怎麼做？",
"answer": "爬上長椅坐好，每隔一會兒叫一次",
"options": [
"一直往前跑找媽媽",
"躲進灌木叢裡不出聲",
"跟著其他人走出公園",
"爬到大榕樹的最上面",
"爬上長椅坐好，每隔一會兒叫一次"
,
"跑回曬太陽的草地等媽媽"
],
"hint": "媽媽以前教過牠什麼？",
"exp": "答案：爬上長椅坐好，每隔一會兒叫一次。媽媽教過迷路時不要亂跑，找高一點的地方等；咪咪爬上長椅，隔一會兒叫一次。",
"passage": "pass-g2-02",
"passageOrder": 2,
"diff": 3,
"text": "迷路時，咪咪怎麼做？"
},
{
"id": "v5q006",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（小貓找媽媽）",
"q": "回家的路上，媽媽教咪咪認哪三個地方？",
"answer": "紅色長椅、大榕樹、公園大門",
"options": [
"紅色長椅、大榕樹、公園大門",
"灌木叢、草地、曬太陽的地方",
"藍色項圈、小鈴鐺、長椅",
"大門、雜貨店、巷口",
"公園大門、大榕樹、紅色長椅"
,
"紅色長椅、灌木叢、公園大門"
],
"hint": "照順序回想回程路線。",
"exp": "答案：紅色長椅、大榕樹、公園大門。媽媽教牠先過紅色長椅，再經過大榕樹，最後是公園大門。",
"passage": "pass-g2-02",
"passageOrder": 3,
"diff": 4,
"text": "回家的路上，媽媽教咪咪認哪三個地方？"
},
{
"id": "v5q007",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（阿宏種豆子）",
"q": "阿宏的綠豆為什麼四天都沒有發芽？",
"answer": "水澆太多了，豆子泡在水裡",
"options": [
"綠豆被蟲吃掉了",
"水澆太多了，豆子泡在水裡",
"紙杯放在太暗的地方",
"他忘了澆水，棉花乾掉了",
"綠豆被同學拿走了"
,
"紙杯被太陽曬得太熱"
],
"hint": "老師看了紙杯怎麼說？",
"exp": "答案：水澆太多了，豆子泡在水裡。老師說水太多，豆子泡在水裡反而喘不過氣，所以一直沒發芽。",
"passage": "pass-g2-03",
"passageOrder": 1,
"diff": 2,
"text": "阿宏的綠豆為什麼四天都沒有發芽？"
},
{
"id": "v5q008",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（阿宏種豆子）",
"q": "發現問題後，阿宏怎麼改？",
"answer": "倒掉多餘的水，換濕棉花，只噴一點水",
"options": [
"每天倒更多水進去",
"把紙杯放到冰箱裡",
"倒掉多餘的水，換濕棉花，只噴一點水",
"把綠豆換成紅豆",
"用力搖晃紙杯叫醒豆子"
,
"把紙杯拿到太陽下曬乾"
],
"hint": "回想他換棉花之後的做法。",
"exp": "答案：倒掉多餘的水，換濕棉花，只噴一點水。阿宏倒掉多餘的水，換上新的濕棉花，只噴一點點水，豆子才發芽。",
"passage": "pass-g2-03",
"passageOrder": 2,
"diff": 3,
"text": "發現問題後，阿宏怎麼改？"
},
{
"id": "v5q009",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（阿宏種豆子）",
"q": "阿宏在紙杯上記錄了什麼？",
"answer": "豆子每天長高多少和澆水次數",
"options": [
"同學的名字",
"每天的天氣",
"綠豆的價錢",
"豆子每天長高多少和澆水次數",
"老師說的每一句話"
,
"同學豆子發芽的日期"
],
"hint": "看看故事後半段。",
"exp": "答案：豆子每天長高多少和澆水次數。阿宏畫線記錄豆子長高多少，還把澆水次數寫在旁邊。",
"passage": "pass-g2-03",
"passageOrder": 3,
"diff": 4,
"text": "阿宏在紙杯上記錄了什麼？"
},
{
"id": "v5q010",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（小鳥的早餐）",
"q": "啾啾第一次啄紅果子，為什麼酸得直搖頭？",
"answer": "那顆果子顏色太淡，還沒熟",
"options": [
"果子被蟲蛀壞了",
"果子是媽媽藏起來的",
"啾啾不喜歡吃果子",
"果子太冰了",
"那顆果子顏色太淡，還沒熟"
,
"果子已經熟透爛掉了"
],
"hint": "媽媽怎麼教牠挑果子？",
"exp": "答案：那顆果子顏色太淡，還沒熟。媽媽說顏色太淡的還沒熟，要挑深紅色、摸起來軟軟的。",
"passage": "pass-g2-04",
"passageOrder": 1,
"diff": 2,
"text": "啾啾第一次啄紅果子，為什麼酸得直搖頭？"
},
{
"id": "v5q011",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（小鳥的早餐）",
"q": "啾啾找到熟果子後，先做了什麼？",
"answer": "啄成小塊，先叼回去分給妹妹",
"options": [
"啄成小塊，先叼回去分給妹妹",
"自己一口全部吃完",
"把果子藏在樹葉下面",
"丟給媽媽吃",
"把果子丟到地上"
,
"先拿給媽媽看看能不能吃"
],
"hint": "想想牠和妹妹的互動。",
"exp": "答案：啄成小塊，先叼回去分給妹妹。啾啾把熟果子啄成小塊，先叼回去分給妹妹，自己才慢慢吃。",
"passage": "pass-g2-04",
"passageOrder": 2,
"diff": 3,
"text": "啾啾找到熟果子後，先做了什麼？"
},
{
"id": "v5q012",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（小鳥的早餐）",
"q": "這天啾啾學會了什麼？",
"answer": "用眼睛看、用嘴巴試，分辨能吃的果子",
"options": [
"飛得比媽媽還快",
"用眼睛看、用嘴巴試，分辨能吃的果子",
"自己築一個新鳥窩",
"抓蟲給妹妹吃",
"在夜裡找食物"
,
"在天亮前叫醒妹妹"
],
"hint": "看故事最後啾啾的想法。",
"exp": "答案：用眼睛看、用嘴巴試，分辨能吃的果子。啾啾發現找食物要用眼睛看、用嘴巴試，學會分辨才不會餓肚子。",
"passage": "pass-g2-04",
"passageOrder": 3,
"diff": 4,
"text": "這天啾啾學會了什麼？"
},
{
"id": "v5q013",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（妹妹學騎車）",
"q": "哥哥一開始怎麼教小晴騎車？",
"answer": "先不踩踏板，用腳滑行學平衡",
"options": [
"直接騎上馬路練習",
"坐在後座載著她騎",
"先不踩踏板，用腳滑行學平衡",
"先學轉彎再學煞車",
"把輔助輪裝回去"
,
"扶著她直接踩踏板繞圈"
],
"hint": "回想哥哥在空地說的話。",
"exp": "答案：先不踩踏板，用腳滑行學平衡。哥哥說先不踩踏板，用腳滑，學會平衡再說。",
"passage": "pass-g2-05",
"passageOrder": 1,
"diff": 2,
"text": "哥哥一開始怎麼教小晴騎車？"
},
{
"id": "v5q014",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（妹妹學騎車）",
"q": "小晴差點衝向草地，是因為什麼？",
"answer": "轉彎時忘了捏煞車",
"options": [
"哥哥突然放手推她",
"車鈴壞掉了",
"地上有一顆大石頭",
"轉彎時忘了捏煞車",
"安全帽掉了下來"
,
"她騎得太快，撞到涼亭"
],
"hint": "想想轉彎處發生什麼事。",
"exp": "答案：轉彎時忘了捏煞車。到了轉彎處小晴忘了捏煞車，車子衝向草地，哥哥跑過來扶住。",
"passage": "pass-g2-05",
"passageOrder": 2,
"diff": 3,
"text": "小晴差點衝向草地，是因為什麼？"
},
{
"id": "v5q015",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（妹妹學騎車）",
"q": "傍晚回家前，小晴做到了什麼？",
"answer": "自己騎到涼亭又騎回來",
"options": [
"載著哥哥騎了一圈",
"騎到橋邊又回來",
"學會不用手騎車",
"把腳踏車借給同學騎",
"自己騎到涼亭又騎回來"
,
"一個人騎回家給媽媽看"
],
"hint": "注意故事結尾。",
"exp": "答案：自己騎到涼亭又騎回來。小晴自己騎到涼亭又騎回來，開心得笑瞇了眼。",
"passage": "pass-g2-05",
"passageOrder": 3,
"diff": 4,
"text": "傍晚回家前，小晴做到了什麼？"
},
{
"id": "v5q016",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（小螞蟻搬餅乾）",
"q": "小力搬不動餅乾屑時，先做了什麼？",
"answer": "沿牆角回洞口，留下氣味記號找同伴",
"options": [
"沿牆角回洞口，留下氣味記號找同伴",
"坐在餅乾屑旁邊哭",
"把餅乾屑推到水槽裡",
"自己把餅乾屑咬碎吃掉",
"躲回洞裡睡覺"
,
"把餅乾屑藏在牆角，明天再搬"
],
"hint": "想想牠怎麼叫來同伴。",
"exp": "答案：沿牆角回洞口，留下氣味記號找同伴。小力沿著牆角跑回洞口，一路上留下氣味記號，同伴跟著氣味來幫忙。",
"passage": "pass-g2-06",
"passageOrder": 1,
"diff": 2,
"text": "小力搬不動餅乾屑時，先做了什麼？"
},
{
"id": "v5q017",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（小螞蟻搬餅乾）",
"q": "螞蟻們怎麼分工搬餅乾屑？",
"answer": "前面拉、後面推、上面壓住",
"options": [
"全部站在同一邊推",
"前面拉、後面推、上面壓住",
"輪流一隻一隻搬",
"把餅乾屑滾著走",
"請蜘蛛來幫忙拉絲"
,
"大家輪流用頭頂著走"
],
"hint": "回想十幾隻螞蟻的站位。",
"exp": "答案：前面拉、後面推、上面壓住。幾隻在前面拉、幾隻在後面推，還有兩隻爬到上面壓住免得翻倒。",
"passage": "pass-g2-06",
"passageOrder": 2,
"diff": 3,
"text": "螞蟻們怎麼分工搬餅乾屑？"
},
{
"id": "v5q018",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（小螞蟻搬餅乾）",
"q": "到了洞口，餅乾屑比洞口還寬，大家怎麼辦？",
"answer": "合力咬成小塊，一塊一塊搬進去",
"options": [
"把洞口挖得更大",
"把餅乾屑丟在洞外",
"合力咬成小塊，一塊一塊搬進去",
"只搬一半進去",
"等餅乾屑自己變小"
,
"請小幼蟻出來吃"
],
"hint": "看故事最後一段。",
"exp": "答案：合力咬成小塊，一塊一塊搬進去。大家合力把餅乾屑咬成小塊，一塊一塊搬進洞裡。",
"passage": "pass-g2-06",
"passageOrder": 3,
"diff": 4,
"text": "到了洞口，餅乾屑比洞口還寬，大家怎麼辦？"
},
{
"id": "v5q019",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（爺爺的眼鏡）",
"q": "小安找眼鏡前，先問爺爺什麼？",
"answer": "最後一次戴眼鏡是在做什麼",
"options": [
"眼鏡是什麼顏色的",
"眼鏡買了多少錢",
"有沒有借給別人",
"最後一次戴眼鏡是在做什麼",
"報紙看到第幾頁"
,
"眼鏡是什麼時候買的"
],
"hint": "想想找東西的第一步。",
"exp": "答案：最後一次戴眼鏡是在做什麼。小安先問爺爺最後一次戴眼鏡在做什麼，爺爺說下午在客廳看新聞。",
"passage": "pass-g2-07",
"passageOrder": 1,
"diff": 2,
"text": "小安找眼鏡前，先問爺爺什麼？"
},
{
"id": "v5q020",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（爺爺的眼鏡）",
"q": "眼鏡最後在哪裡找到？",
"answer": "沙發墊子下面",
"options": [
"茶几上的茶杯旁邊",
"電視櫃上面",
"陽台的花盆旁邊",
"沙發底下的地板上",
"沙發墊子下面"
,
"爺爺的口袋裡"
],
"hint": "回想小安找過的地方順序。",
"exp": "答案：沙發墊子下面。小安找了茶几、電視櫃和沙發底下，最後在沙發墊子下面找到眼鏡。",
"passage": "pass-g2-07",
"passageOrder": 2,
"diff": 3,
"text": "眼鏡最後在哪裡找到？"
},
{
"id": "v5q021",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（爺爺的眼鏡）",
"q": "找到眼鏡後，小安想了什麼辦法？",
"answer": "放一個小盒子在茶几上，眼鏡固定放那裡",
"options": [
"放一個小盒子在茶几上，眼鏡固定放那裡",
"幫爺爺買一副新眼鏡",
"把眼鏡綁在爺爺脖子上",
"請爺爺不要再看報紙",
"把眼鏡藏起來考爺爺"
,
"在眼鏡上貼爺爺的名字"
],
"hint": "注意小盒子的用途。",
"exp": "答案：放一個小盒子在茶几上，眼鏡固定放那裡。小安找來小盒子放在茶几上，讓眼鏡固定睡在盒子裡，找的時候先看那裡。",
"passage": "pass-g2-07",
"passageOrder": 3,
"diff": 4,
"text": "找到眼鏡後，小安想了什麼辦法？"
},
{
"id": "v5q022",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（小鴨過橋）",
"q": "小黃站在橋頭，為什麼不敢走？",
"answer": "木橋踩上去會咯吱響，還會晃",
"options": [
"橋上有大石頭擋路",
"木橋踩上去會咯吱響，還會晃",
"媽媽不讓牠過橋",
"溪水太深，橋被淹沒了",
"弟弟擋在橋頭不讓牠走"
,
"橋上有一隻大鵝擋路"
],
"hint": "想想木橋的樣子。",
"exp": "答案：木橋踩上去會咯吱響，還會晃。木橋橋板踩上去咯吱咯吱響，小黃伸長脖子看了好久不敢踏出第一步。",
"passage": "pass-g2-08",
"passageOrder": 1,
"diff": 2,
"text": "小黃站在橋頭，為什麼不敢走？"
},
{
"id": "v5q023",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（小鴨過橋）",
"q": "走到橋中間時，發生什麼事嚇到小黃？",
"answer": "小魚跳出水面，濺起水花",
"options": [
"木板斷了一塊",
"媽媽走回來找牠",
"小魚跳出水面，濺起水花",
"弟弟在後面推牠",
"一隻大鳥飛過來"
,
"對岸的媽媽突然大叫"
],
"hint": "回想橋中間的那一幕。",
"exp": "答案：小魚跳出水面，濺起水花。溪水裡的小魚跳出水面濺起水花，小黃嚇了一跳，差點退回去。",
"passage": "pass-g2-08",
"passageOrder": 2,
"diff": 3,
"text": "走到橋中間時，發生什麼事嚇到小黃？"
},
{
"id": "v5q024",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（小鴨過橋）",
"q": "小黃最後怎麼走完木橋？",
"answer": "數著木板，一步一步慢慢走",
"options": [
"閉著眼睛衝過去",
"跳進溪裡游過去",
"讓媽媽背牠過去",
"數著木板，一步一步慢慢走",
"跟在弟弟後面走"
,
"讓弟弟先走，自己在後面跟著"
],
"hint": "媽媽教牠的方法是什麼？",
"exp": "答案：數著木板，一步一步慢慢走。小黃數著木板，一、二、三，一步一步走到對岸草地。",
"passage": "pass-g2-08",
"passageOrder": 3,
"diff": 4,
"text": "小黃最後怎麼走完木橋？"
},
{
"id": "v5q025",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（圖書館的安靜約定）",
"q": "小文為什麼不直接開口告訴小傑恐龍的事？",
"answer": "圖書館要安靜，旁邊有人在看書",
"options": [
"小傑聽不見她說話",
"她忘記暴龍的名字",
"管理員老師不准她說話",
"小傑正在睡覺",
"圖書館要安靜，旁邊有人在看書"
,
"小傑戴著耳機聽不到"
],
"hint": "想想圖書館的環境。",
"exp": "答案：圖書館要安靜，旁邊有人在看書。圖書館裡安安靜靜，旁邊有阿姨在看書，小文把話吞了回去。",
"passage": "pass-g2-09",
"passageOrder": 1,
"diff": 2,
"text": "小文為什麼不直接開口告訴小傑恐龍的事？"
},
{
"id": "v5q026",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（圖書館的安靜約定）",
"q": "小文用什麼方法和小傑聊天？",
"answer": "寫便條紙，輕輕推給對方",
"options": [
"寫便條紙，輕輕推給對方",
"小聲唱歌給小傑聽",
"用手比出恐龍的樣子",
"跑到門口大聲喊",
"在圖鑑上寫字給小傑看"
,
"用手機傳訊息"
],
"hint": "回想紙條上寫了什麼。",
"exp": "答案：寫便條紙，輕輕推給對方。小文在便條紙寫暴龍牙齒的事推給小傑，兩人用紙條聊了好幾回。",
"passage": "pass-g2-09",
"passageOrder": 2,
"diff": 3,
"text": "小文用什麼方法和小傑聊天？"
},
{
"id": "v5q027",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（圖書館的安靜約定）",
"q": "離開圖書館後，他們約好什麼？",
"answer": "一人借一本書，交換著看",
"options": [
"明天不要再來圖書館",
"一人借一本書，交換著看",
"一起去看真的恐龍",
"把紙條丟進回收桶",
"請管理員老師講故事"
,
"明天一起來圖書館寫作業"
],
"hint": "注意台階上的約定。",
"exp": "答案：一人借一本書，交換著看。他們坐在門口台階大聲討論恐龍，約好一人借一本、交換著看。",
"passage": "pass-g2-09",
"passageOrder": 3,
"diff": 4,
"text": "離開圖書館後，他們約好什麼？"
},
{
"id": "v5q028",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（雪人戴帽子）",
"q": "雪人做好後，小傑覺得少了什麼？",
"answer": "雪人光著頭，看起來很冷",
"options": [
"雪人沒有手臂",
"雪人的鼻子太小",
"雪人光著頭，看起來很冷",
"雪人站不穩會倒",
"雪人沒有圍巾的顏色"
,
"雪人沒有眼睛"
],
"hint": "姊姊說了什麼？",
"exp": "答案：雪人光著頭，看起來很冷。姊姊說雪人光著頭看起來好冷，小傑才跑去拿毛線帽。",
"passage": "pass-g2-10",
"passageOrder": 1,
"diff": 2,
"text": "雪人做好後，小傑覺得少了什麼？"
},
{
"id": "v5q029",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（雪人戴帽子）",
"q": "帽子第一次戴好後，發生什麼事？",
"answer": "被風吹到樹枝上",
"options": [
"被鄰居弟弟拿走",
"掉進雪堆裡找不到",
"被雪人壓扁了",
"被風吹到樹枝上",
"媽媽拿去洗了"
,
"被小傑自己拿下來"
],
"hint": "回想那陣風。",
"exp": "答案：被風吹到樹枝上。一陣風吹來，帽子飛到旁邊的樹枝上，兩個人笑著追過去撿。",
"passage": "pass-g2-10",
"passageOrder": 2,
"diff": 3,
"text": "帽子第一次戴好後，發生什麼事？"
},
{
"id": "v5q030",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（雪人戴帽子）",
"q": "姊姊怎麼讓帽子不再飛走？",
"answer": "用圍巾把帽子輕輕綁住",
"options": [
"用膠帶把帽子黏住",
"把帽子縫在雪人頭上",
"拿石頭壓住帽子",
"叫小傑一直扶著帽子",
"用圍巾把帽子輕輕綁住"
,
"把帽子往下拉蓋住雪人的眼睛"
],
"hint": "想想第二次戴帽子的方法。",
"exp": "答案：用圍巾把帽子輕輕綁住。姊姊用圍巾把帽子輕輕綁住，雪人才完整了。",
"passage": "pass-g2-10",
"passageOrder": 3,
"diff": 4,
"text": "姊姊怎麼讓帽子不再飛走？"
},
{
"id": "v5q081",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「今天是___天，我們去公園玩。」",
"answer": "晴",
"options": [
"晴",
"睛",
"清",
"情",
"請"
,
"精"
],
"hint": "想一想詞語的意思。",
"exp": "答案：晴。正確詞語是「晴天」，要用「晴」字。",
"diff": 1,
"text": "選出正確的字填入空格：「今天是___天，我們去公園玩。」"
},
{
"id": "v5q082",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「他的___睛很大，看得很清楚。」",
"answer": "眼",
"options": [
"限",
"眼",
"根",
"恨",
"銀"
,
"跟"
],
"hint": "想一想詞語的意思。",
"exp": "答案：眼。正確詞語是「眼睛」，要用「眼」字。",
"diff": 2,
"text": "選出正確的字填入空格：「他的___睛很大，看得很清楚。」"
},
{
"id": "v5q083",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「小溪的___水很乾淨。」",
"answer": "清",
"options": [
"晴",
"睛",
"清",
"情",
"請"
,
"精"
],
"hint": "想一想詞語的意思。",
"exp": "答案：清。正確詞語是「清水」，要用「清」字。",
"diff": 1,
"text": "選出正確的字填入空格：「小溪的___水很乾淨。」"
},
{
"id": "v5q084",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「收到禮物，她的心___很好。」",
"answer": "情",
"options": [
"晴",
"睛",
"清",
"情",
"請"
,
"精"
],
"hint": "想一想詞語的意思。",
"exp": "答案：情。正確詞語是「心情」，要用「情」字。",
"diff": 2,
"text": "選出正確的字填入空格：「收到禮物，她的心___很好。」"
},
{
"id": "v5q085",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「___你坐下來休息。」",
"answer": "請",
"options": [
"晴",
"睛",
"清",
"情",
"請"
,
"精"
],
"hint": "想一想詞語的意思。",
"exp": "答案：請。正確詞語是「請坐」，要用「請」字。",
"diff": 1,
"text": "選出正確的字填入空格：「___你坐下來休息。」"
},
{
"id": "v5q086",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「媽媽___著弟弟去散步。」",
"answer": "抱",
"options": [
"抱",
"跑",
"泡",
"炮",
"飽"
,
"袍"
],
"hint": "想一想詞語的意思。",
"exp": "答案：抱。正確詞語是「抱著」，要用「抱」字。",
"diff": 2,
"text": "選出正確的字填入空格：「媽媽___著弟弟去散步。」"
},
{
"id": "v5q087",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「他___得很快，一下就到終點。」",
"answer": "跑",
"options": [
"抱",
"跑",
"泡",
"炮",
"飽"
,
"袍"
],
"hint": "想一想詞語的意思。",
"exp": "答案：跑。正確詞語是「跑得快」，要用「跑」字。",
"diff": 1,
"text": "選出正確的字填入空格：「他___得很快，一下就到終點。」"
},
{
"id": "v5q088",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「運動後我很___，想喝水。」",
"answer": "渴",
"options": [
"喝",
"竭",
"渴",
"歇",
"揭"
,
"褐"
],
"hint": "想一想詞語的意思。",
"exp": "答案：渴。正確詞語是「口渴」，要用「渴」字。",
"diff": 2,
"text": "選出正確的字填入空格：「運動後我很___，想喝水。」"
},
{
"id": "v5q089",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「請___一口水再說話。」",
"answer": "喝",
"options": [
"渴",
"竭",
"歇",
"喝",
"揭"
,
"褐"
],
"hint": "想一想詞語的意思。",
"exp": "答案：喝。正確詞語是「喝水」，要用「喝」字。",
"diff": 3,
"text": "選出正確的字填入空格：「請___一口水再說話。」"
},
{
"id": "v5q090",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「請___在椅子上。」",
"answer": "坐",
"options": [
"座",
"在",
"再",
"左",
"坐"
,
"作"
],
"hint": "想一想詞語的意思。",
"exp": "答案：坐。正確詞語是「坐下」，要用「坐」字。",
"diff": 3,
"text": "選出正確的字填入空格：「請___在椅子上。」"
},
{
"id": "v5q091",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「教室裡有很多___位。」",
"answer": "座",
"options": [
"座",
"坐",
"在",
"再",
"左"
,
"做"
],
"hint": "想一想詞語的意思。",
"exp": "答案：座。正確詞語是「座位」，要用「座」字。",
"diff": 3,
"text": "選出正確的字填入空格：「教室裡有很多___位。」"
},
{
"id": "v5q092",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「我___學校寫功課。」",
"answer": "在",
"options": [
"再",
"在",
"坐",
"座",
"左"
,
"存"
],
"hint": "想一想詞語的意思。",
"exp": "答案：在。正確詞語是「在學校」，要用「在」字。",
"diff": 3,
"text": "選出正確的字填入空格：「我___學校寫功課。」"
},
{
"id": "v5q093",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「明天___來玩，好嗎？」",
"answer": "再",
"options": [
"在",
"坐",
"再",
"座",
"左"
,
"載"
],
"hint": "想一想詞語的意思。",
"exp": "答案：再。正確詞語是「再來」，要用「再」字。",
"diff": 3,
"text": "選出正確的字填入空格：「明天___來玩，好嗎？」"
},
{
"id": "v5q094",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「這本書是媽媽___。」",
"answer": "的",
"options": [
"得",
"地",
"他",
"的",
"她"
,
"約"
],
"hint": "想一想詞語的意思。",
"exp": "答案：的。正確詞語是「媽媽的」，要用「的」字。",
"diff": 3,
"text": "選出正確的字填入空格：「這本書是媽媽___。」"
},
{
"id": "v5q095",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「他跑___很快。」",
"answer": "得",
"options": [
"的",
"地",
"面",
"白",
"得"
,
"德"
],
"hint": "想一想詞語的意思。",
"exp": "答案：得。正確詞語是「跑得快」，要用「得」字。",
"diff": 3,
"text": "選出正確的字填入空格：「他跑___很快。」"
},
{
"id": "v5q096",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「小鳥在天上飛，___上有一片葉子。」",
"answer": "地",
"options": [
"地",
"的",
"得",
"池",
"他"
,
"她"
],
"hint": "想一想詞語的意思。",
"exp": "答案：地。正確詞語是「地上」，要用「地」字。",
"diff": 3,
"text": "選出正確的字填入空格：「小鳥在天上飛，___上有一片葉子。」"
},
{
"id": "v5q097",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「我要去___一枝鉛筆。」",
"answer": "買",
"options": [
"賣",
"買",
"實",
"賓",
"寶"
,
"貫"
],
"hint": "想一想詞語的意思。",
"exp": "答案：買。正確詞語是「買鉛筆」，要用「買」字。",
"diff": 4,
"text": "選出正確的字填入空格：「我要去___一枝鉛筆。」"
},
{
"id": "v5q098",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「商店___很多玩具。」",
"answer": "賣",
"options": [
"買",
"實",
"賣",
"賓",
"寶"
,
"貫"
],
"hint": "想一想詞語的意思。",
"exp": "答案：賣。正確詞語是「賣玩具」，要用「賣」字。",
"diff": 5,
"text": "選出正確的字填入空格：「商店___很多玩具。」"
},
{
"id": "v5q099",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「冬天很___，要穿外套。」",
"answer": "冷",
"options": [
"令",
"領",
"鈴",
"冷",
"嶺"
,
"伶"
],
"hint": "想一想詞語的意思。",
"exp": "答案：冷。正確詞語是「很冷」，要用「冷」字。",
"diff": 4,
"text": "選出正確的字填入空格：「冬天很___，要穿外套。」"
},
{
"id": "v5q100",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「下課___聲響了。」",
"answer": "鈴",
"options": [
"冷",
"令",
"領",
"嶺",
"鈴"
,
"玲"
],
"hint": "想一想詞語的意思。",
"exp": "答案：鈴。正確詞語是「鈴聲」，要用「鈴」字。",
"diff": 5,
"text": "選出正確的字填入空格：「下課___聲響了。」"
},
{
"id": "v5q101",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「花___裡開滿了花。」",
"answer": "園",
"options": [
"園",
"圓",
"員",
"元",
"遠"
,
"源"
],
"hint": "想一想詞語的意思。",
"exp": "答案：園。正確詞語是「花園」，要用「園」字。",
"diff": 4,
"text": "選出正確的字填入空格：「花___裡開滿了花。」"
},
{
"id": "v5q102",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：「月亮___圓的，像盤子。」",
"answer": "圓",
"options": [
"園",
"圓",
"員",
"元",
"遠"
,
"緣"
],
"hint": "想一想詞語的意思。",
"exp": "答案：圓。正確詞語是「圓圓的」，要用「圓」字。",
"diff": 5,
"text": "選出正確的字填入空格：「月亮___圓的，像盤子。」"
},
{
"id": "v5q103",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「長大」的「長」字，讀音是哪一個？",
"answer": "ㄓㄤˇ",
"options": [
"ㄔㄤˊ",
"ㄓㄤ",
"ㄓㄤˇ",
"ㄔㄤˇ",
"ㄓㄤˋ"
,
"ㄓㄤˊ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄓㄤˇ。「長大」的「長」念ㄓㄤˇ。",
"diff": 1,
"text": "「長大」的「長」字，讀音是哪一個？"
},
{
"id": "v5q104",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「銀行」的「行」字，讀音是哪一個？",
"answer": "ㄏㄤˊ",
"options": [
"ㄒㄧㄥˊ",
"ㄏㄤ",
"ㄒㄧㄥˇ",
"ㄏㄤˊ",
"ㄏㄤˇ"
,
"ㄒㄧㄥ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄏㄤˊ。「銀行」的「行」念ㄏㄤˊ。",
"diff": 2,
"text": "「銀行」的「行」字，讀音是哪一個？"
},
{
"id": "v5q105",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「音樂」的「樂」字，讀音是哪一個？",
"answer": "ㄩㄝˋ",
"options": [
"ㄌㄜˋ",
"ㄩㄝ",
"ㄌㄜ",
"ㄩㄝˇ",
"ㄩㄝˋ"
,
"ㄧㄠˋ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄩㄝˋ。「音樂」的「樂」念ㄩㄝˋ。",
"diff": 1,
"text": "「音樂」的「樂」字，讀音是哪一個？"
},
{
"id": "v5q106",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「重要」的「重」字，讀音是哪一個？",
"answer": "ㄓㄨㄥˋ",
"options": [
"ㄓㄨㄥˋ",
"ㄔㄨㄥˊ",
"ㄓㄨㄥ",
"ㄔㄨㄥ",
"ㄓㄨㄥˇ"
,
"ㄔㄨㄥˇ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄓㄨㄥˋ。「重要」的「重」念ㄓㄨㄥˋ。",
"diff": 2,
"text": "「重要」的「重」字，讀音是哪一個？"
},
{
"id": "v5q107",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「還給」的「還」字，讀音是哪一個？",
"answer": "ㄏㄨㄢˊ",
"options": [
"ㄏㄞˊ",
"ㄏㄨㄢˊ",
"ㄏㄨㄢ",
"ㄏㄞ",
"ㄏㄨㄢˇ"
,
"ㄏㄞˇ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄏㄨㄢˊ。「還給」的「還」念ㄏㄨㄢˊ。",
"diff": 1,
"text": "「還給」的「還」字，讀音是哪一個？"
},
{
"id": "v5q108",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「都是」的「都」字，讀音是哪一個？",
"answer": "ㄉㄡ",
"options": [
"ㄉㄨ",
"ㄉㄡˇ",
"ㄉㄡ",
"ㄉㄨˊ",
"ㄉㄡˋ"
,
"ㄉㄨˇ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄉㄡ。「都是」的「都」念ㄉㄡ。",
"diff": 2,
"text": "「都是」的「都」字，讀音是哪一個？"
},
{
"id": "v5q109",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「睡覺」的「覺」字，讀音是哪一個？",
"answer": "ㄐㄧㄠˋ",
"options": [
"ㄐㄩㄝˊ",
"ㄐㄧㄠ",
"ㄐㄩㄝ",
"ㄐㄧㄠˋ",
"ㄐㄧㄠˇ"
,
"ㄐㄩㄝˋ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄐㄧㄠˋ。「睡覺」的「覺」念ㄐㄧㄠˋ。",
"diff": 1,
"text": "「睡覺」的「覺」字，讀音是哪一個？"
},
{
"id": "v5q110",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「乾淨」的「乾」字，讀音是哪一個？",
"answer": "ㄍㄢ",
"options": [
"ㄑㄧㄢˊ",
"ㄍㄢˋ",
"ㄑㄧㄢ",
"ㄍㄢˇ",
"ㄍㄢ"
,
"ㄍㄢˊ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄍㄢ。「乾淨」的「乾」念ㄍㄢ。",
"diff": 2,
"text": "「乾淨」的「乾」字，讀音是哪一個？"
},
{
"id": "v5q111",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「頭髮」的「髮」字，讀音是哪一個？",
"answer": "ㄈㄚˇ",
"options": [
"ㄈㄚˇ",
"ㄈㄚ",
"ㄈㄚˋ",
"ㄈㄚˊ",
"˙ㄈㄚ"
,
"ㄈㄢˇ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄈㄚˇ。「頭髮」的「髮」念ㄈㄚˇ。",
"diff": 3,
"text": "「頭髮」的「髮」字，讀音是哪一個？"
},
{
"id": "v5q112",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「便宜」的「便」字，讀音是哪一個？",
"answer": "ㄆㄧㄢˊ",
"options": [
"ㄅㄧㄢˋ",
"ㄆㄧㄢˊ",
"ㄆㄧㄢ",
"ㄅㄧㄢ",
"ㄆㄧㄢˇ"
,
"ㄅㄧㄢˊ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄆㄧㄢˊ。「便宜」的「便」念ㄆㄧㄢˊ。",
"diff": 3,
"text": "「便宜」的「便」字，讀音是哪一個？"
},
{
"id": "v5q113",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「教室」的「教」字，讀音是哪一個？",
"answer": "ㄐㄧㄠˋ",
"options": [
"ㄐㄧㄠ",
"ㄐㄧㄠˇ",
"ㄐㄧㄠˋ",
"ㄐㄧㄠˊ",
"˙ㄐㄧㄠ"
,
"ㄐㄧㄡˋ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄐㄧㄠˋ。「教室」的「教」念ㄐㄧㄠˋ。",
"diff": 3,
"text": "「教室」的「教」字，讀音是哪一個？"
},
{
"id": "v5q114",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「數學」的「數」字，讀音是哪一個？",
"answer": "ㄕㄨˋ",
"options": [
"ㄕㄨˇ",
"ㄕㄨㄛˋ",
"ㄕㄨ",
"ㄕㄨˋ",
"ㄕㄨˊ"
,
"ㄙㄨˋ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄕㄨˋ。「數學」的「數」念ㄕㄨˋ。",
"diff": 3,
"text": "「數學」的「數」字，讀音是哪一個？"
},
{
"id": "v5q115",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「空地」的「空」字，讀音是哪一個？",
"answer": "ㄎㄨㄥˋ",
"options": [
"ㄎㄨㄥ",
"ㄎㄨㄥˇ",
"ㄎㄨㄥˊ",
"˙ㄎㄨㄥ",
"ㄎㄨㄥˋ"
,
"ㄍㄨㄥˋ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄎㄨㄥˋ。「空地」的「空」念ㄎㄨㄥˋ。",
"diff": 3,
"text": "「空地」的「空」字，讀音是哪一個？"
},
{
"id": "v5q116",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「因為」的「為」字，讀音是哪一個？",
"answer": "ㄨㄟˋ",
"options": [
"ㄨㄟˋ",
"ㄨㄟˊ",
"ㄨㄟ",
"ㄨㄟˇ",
"˙ㄨㄟ"
,
"ㄨㄞˋ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄨㄟˋ。「因為」的「為」念ㄨㄟˋ。",
"diff": 3,
"text": "「因為」的「為」字，讀音是哪一個？"
},
{
"id": "v5q117",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「更好」的「更」字，讀音是哪一個？",
"answer": "ㄍㄥˋ",
"options": [
"ㄍㄥ",
"ㄍㄥˋ",
"ㄍㄥˇ",
"ㄍㄥˊ",
"˙ㄍㄥ"
,
"ㄎㄥˋ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄍㄥˋ。「更好」的「更」念ㄍㄥˋ。",
"diff": 3,
"text": "「更好」的「更」字，讀音是哪一個？"
},
{
"id": "v5q118",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「一隻貓」的「隻」字，讀音是哪一個？",
"answer": "ㄓ",
"options": [
"ㄓˇ",
"ㄓˊ",
"ㄓ",
"ㄓˋ",
"˙ㄓ"
,
"ㄗ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄓ。「一隻貓」的「隻」念ㄓ。",
"diff": 3,
"text": "「一隻貓」的「隻」字，讀音是哪一個？"
},
{
"id": "v5q119",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「種子」的「種」字，讀音是哪一個？",
"answer": "ㄓㄨㄥˇ",
"options": [
"ㄓㄨㄥˋ",
"ㄓㄨㄥ",
"ㄓㄨㄥˊ",
"ㄓㄨㄥˇ",
"˙ㄓㄨㄥ"
,
"ㄔㄨㄥˊ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄓㄨㄥˇ。「種子」的「種」念ㄓㄨㄥˇ。",
"diff": 4,
"text": "「種子」的「種」字，讀音是哪一個？"
},
{
"id": "v5q120",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「結果」的「結」字，讀音是哪一個？",
"answer": "ㄐㄧㄝˊ",
"options": [
"ㄐㄧㄚˊ",
"ㄐㄧㄝˇ",
"ㄐㄧㄝˋ",
"˙ㄐㄧㄝ",
"ㄐㄧㄝˊ"
,
"ㄐㄩㄝˊ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄐㄧㄝˊ。「結果」的「結」念ㄐㄧㄝˊ。",
"diff": 5,
"text": "「結果」的「結」字，讀音是哪一個？"
},
{
"id": "v5q121",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「了解」的「了」字，讀音是哪一個？",
"answer": "ㄌㄧㄠˇ",
"options": [
"ㄌㄧㄠˇ",
"ㄌㄜ˙",
"ㄌㄧㄠˋ",
"ㄌㄧㄠ",
"ㄌㄜˊ"
,
"ㄌㄧㄠˊ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄌㄧㄠˇ。「了解」的「了」念ㄌㄧㄠˇ。",
"diff": 4,
"text": "「了解」的「了」字，讀音是哪一個？"
},
{
"id": "v5q122",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「擔心」的「擔」字，讀音是哪一個？",
"answer": "ㄉㄢ",
"options": [
"ㄉㄢˋ",
"ㄉㄢ",
"ㄉㄢˇ",
"ㄉㄢˊ",
"˙ㄉㄢ"
,
"ㄊㄢ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄉㄢ。「擔心」的「擔」念ㄉㄢ。",
"diff": 5,
"text": "「擔心」的「擔」字，讀音是哪一個？"
},
{
"id": "v5q123",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「盛飯」的「盛」字，讀音是哪一個？",
"answer": "ㄔㄥˊ",
"options": [
"ㄕㄥˋ",
"ㄔㄥ",
"ㄔㄥˊ",
"ㄕㄥ",
"ㄔㄥˇ"
,
"ㄔㄥˋ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄔㄥˊ。「盛飯」的「盛」念ㄔㄥˊ。",
"diff": 4,
"text": "「盛飯」的「盛」字，讀音是哪一個？"
},
{
"id": "v5q124",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「假日」的「假」字，讀音是哪一個？",
"answer": "ㄐㄧㄚˋ",
"options": [
"ㄐㄧㄚˇ",
"ㄐㄧㄚ",
"ㄐㄧㄚˊ",
"ㄐㄧㄚˋ",
"˙ㄐㄧㄚ"
,
"ㄒㄧㄚˋ"
],
"hint": "想這個詞怎麼念。",
"exp": "答案：ㄐㄧㄚˋ。「假日」的「假」念ㄐㄧㄚˋ。",
"diff": 5,
"text": "「假日」的「假」字，讀音是哪一個？"
},
{
"id": "v5q125",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「開心」意思相近？",
"answer": "快樂",
"options": [
"難過",
"生氣",
"安靜",
"疲倦",
"快樂"
,
"害怕"
],
"hint": "先想這個詞的意思。",
"exp": "答案：快樂。「快樂」和「開心」意思相近。",
"diff": 1,
"text": "哪一個詞和「開心」意思相近？"
},
{
"id": "v5q126",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「難過」意思相反？",
"answer": "開心",
"options": [
"開心",
"傷心",
"流淚",
"低落",
"沉默"
,
"哭泣"
],
"hint": "先想這個詞的意思。",
"exp": "答案：開心。「開心」和「難過」意思相反。",
"diff": 2,
"text": "哪一個詞和「難過」意思相反？"
},
{
"id": "v5q127",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「美麗」意思相近？",
"answer": "漂亮",
"options": [
"醜陋",
"漂亮",
"普通",
"乾淨",
"整齊"
,
"危險"
],
"hint": "先想這個詞的意思。",
"exp": "答案：漂亮。「漂亮」和「美麗」意思相近。",
"diff": 1,
"text": "哪一個詞和「美麗」意思相近？"
},
{
"id": "v5q128",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「勇敢」意思相反？",
"answer": "膽小",
"options": [
"堅強",
"大膽",
"膽小",
"無畏",
"努力"
,
"英勇"
],
"hint": "先想這個詞的意思。",
"exp": "答案：膽小。「膽小」和「勇敢」意思相反。",
"diff": 2,
"text": "哪一個詞和「勇敢」意思相反？"
},
{
"id": "v5q129",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「安靜」意思相反？",
"answer": "吵鬧",
"options": [
"平靜",
"沉默",
"休息",
"吵鬧",
"睡覺"
,
"寂靜"
],
"hint": "先想這個詞的意思。",
"exp": "答案：吵鬧。「吵鬧」和「安靜」意思相反。",
"diff": 1,
"text": "哪一個詞和「安靜」意思相反？"
},
{
"id": "v5q130",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「快速」意思相近？",
"answer": "迅速",
"options": [
"緩慢",
"小心",
"認真",
"用力",
"迅速"
,
"安靜"
],
"hint": "先想這個詞的意思。",
"exp": "答案：迅速。「迅速」和「快速」意思相近。",
"diff": 2,
"text": "哪一個詞和「快速」意思相近？"
},
{
"id": "v5q131",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「明亮」意思相反？",
"answer": "黑暗",
"options": [
"黑暗",
"光亮",
"清楚",
"鮮豔",
"溫暖"
,
"閃亮"
],
"hint": "先想這個詞的意思。",
"exp": "答案：黑暗。「黑暗」和「明亮」意思相反。",
"diff": 1,
"text": "哪一個詞和「明亮」意思相反？"
},
{
"id": "v5q132",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「喜歡」意思相反？",
"answer": "討厭",
"options": [
"愛護",
"討厭",
"珍惜",
"欣賞",
"期待"
,
"喜愛"
],
"hint": "先想這個詞的意思。",
"exp": "答案：討厭。「討厭」和「喜歡」意思相反。",
"diff": 2,
"text": "哪一個詞和「喜歡」意思相反？"
},
{
"id": "v5q133",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「仔細」意思相近？",
"answer": "認真",
"options": [
"粗心",
"隨便",
"認真",
"快速",
"安靜"
,
"馬虎"
],
"hint": "先想這個詞的意思。",
"exp": "答案：認真。「認真」和「仔細」意思相近。",
"diff": 3,
"text": "哪一個詞和「仔細」意思相近？"
},
{
"id": "v5q134",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「高大」意思相反？",
"answer": "矮小",
"options": [
"強壯",
"寬廣",
"沉重",
"矮小",
"明亮"
,
"巨大"
],
"hint": "先想這個詞的意思。",
"exp": "答案：矮小。「矮小」和「高大」意思相反。",
"diff": 3,
"text": "哪一個詞和「高大」意思相反？"
},
{
"id": "v5q135",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「溫暖」意思相反？",
"answer": "寒冷",
"options": [
"舒服",
"柔軟",
"明亮",
"安靜",
"寒冷"
,
"暖和"
],
"hint": "先想這個詞的意思。",
"exp": "答案：寒冷。「寒冷」和「溫暖」意思相反。",
"diff": 3,
"text": "哪一個詞和「溫暖」意思相反？"
},
{
"id": "v5q136",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「幫助」意思相近？",
"answer": "協助",
"options": [
"協助",
"阻擋",
"欺負",
"忘記",
"離開"
,
"破壞"
],
"hint": "先想這個詞的意思。",
"exp": "答案：協助。「協助」和「幫助」意思相近。",
"diff": 3,
"text": "哪一個詞和「幫助」意思相近？"
},
{
"id": "v5q137",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「開始」意思相反？",
"answer": "結束",
"options": [
"出發",
"結束",
"準備",
"進行",
"繼續"
,
"展開"
],
"hint": "先想這個詞的意思。",
"exp": "答案：結束。「結束」和「開始」意思相反。",
"diff": 3,
"text": "哪一個詞和「開始」意思相反？"
},
{
"id": "v5q138",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「容易」意思相反？",
"answer": "困難",
"options": [
"簡單",
"輕鬆",
"困難",
"方便",
"快速"
,
"順利"
],
"hint": "先想這個詞的意思。",
"exp": "答案：困難。「困難」和「容易」意思相反。",
"diff": 3,
"text": "哪一個詞和「容易」意思相反？"
},
{
"id": "v5q139",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「乾淨」意思相反？",
"answer": "骯髒",
"options": [
"整齊",
"明亮",
"新鮮",
"骯髒",
"安靜"
,
"清潔"
],
"hint": "先想這個詞的意思。",
"exp": "答案：骯髒。「骯髒」和「乾淨」意思相反。",
"diff": 3,
"text": "哪一個詞和「乾淨」意思相反？"
},
{
"id": "v5q140",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「聰明」意思相近？",
"answer": "機靈",
"options": [
"愚笨",
"努力",
"勇敢",
"誠實",
"機靈"
,
"糊塗"
],
"hint": "先想這個詞的意思。",
"exp": "答案：機靈。「機靈」和「聰明」意思相近。",
"diff": 3,
"text": "哪一個詞和「聰明」意思相近？"
},
{
"id": "v5q141",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「誠實」意思相反？",
"answer": "說謊",
"options": [
"說謊",
"老實",
"可靠",
"守信",
"善良"
,
"正直"
],
"hint": "先想這個詞的意思。",
"exp": "答案：說謊。「說謊」和「誠實」意思相反。",
"diff": 4,
"text": "哪一個詞和「誠實」意思相反？"
},
{
"id": "v5q142",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「忙碌」意思相反？",
"answer": "清閒",
"options": [
"辛苦",
"清閒",
"認真",
"快速",
"疲倦"
,
"勤勞"
],
"hint": "先想這個詞的意思。",
"exp": "答案：清閒。「清閒」和「忙碌」意思相反。",
"diff": 5,
"text": "哪一個詞和「忙碌」意思相反？"
},
{
"id": "v5q143",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「寬廣」意思相反？",
"answer": "狹窄",
"options": [
"遼闊",
"明亮",
"狹窄",
"平坦",
"堅固"
,
"廣大"
],
"hint": "先想這個詞的意思。",
"exp": "答案：狹窄。「狹窄」和「寬廣」意思相反。",
"diff": 4,
"text": "哪一個詞和「寬廣」意思相反？"
},
{
"id": "v5q144",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「保護」意思相近？",
"answer": "守護",
"options": [
"破壞",
"攻擊",
"丟棄",
"守護",
"忘記"
,
"傷害"
],
"hint": "先想這個詞的意思。",
"exp": "答案：守護。「守護」和「保護」意思相近。",
"diff": 5,
"text": "哪一個詞和「保護」意思相近？"
},
{
"id": "v5q145",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「進步」意思相反？",
"answer": "退步",
"options": [
"努力",
"練習",
"成長",
"學習",
"退步"
,
"前進"
],
"hint": "先想這個詞的意思。",
"exp": "答案：退步。「退步」和「進步」意思相反。",
"diff": 4,
"text": "哪一個詞和「進步」意思相反？"
},
{
"id": "v5q146",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "哪一個詞和「熱鬧」意思相反？",
"answer": "冷清",
"options": [
"冷清",
"歡樂",
"擁擠",
"明亮",
"溫暖"
,
"喧嘩"
],
"hint": "先想這個詞的意思。",
"exp": "答案：冷清。「冷清」和「熱鬧」意思相反。",
"diff": 5,
"text": "哪一個詞和「熱鬧」意思相反？"
},
{
"id": "v5q147",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「你今天去學校嗎___」",
"answer": "？",
"options": [
"。",
"？",
"！",
"，",
"、"
,
"："
],
"hint": "看句子的語氣。",
"exp": "答案：？。這是問句，要用「？」。",
"diff": 1,
"text": "空格應該填哪個標點符號：「你今天去學校嗎___」"
},
{
"id": "v5q148",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「太好了，我們贏了___」",
"answer": "！",
"options": [
"：",
"？",
"！",
"，",
"、"
,
"；"
],
"hint": "看句子的語氣。",
"exp": "答案：！。這是驚喜的語氣，要用「！」。",
"diff": 2,
"text": "空格應該填哪個標點符號：「太好了，我們贏了___」"
},
{
"id": "v5q149",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「我喜歡蘋果___香蕉和葡萄。」",
"answer": "、",
"options": [
"，",
"。",
"？",
"、",
"！"
,
"："
],
"hint": "看句子的語氣。",
"exp": "答案：、。列舉物品用頓號，要用「、」。",
"diff": 1,
"text": "空格應該填哪個標點符號：「我喜歡蘋果___香蕉和葡萄。」"
},
{
"id": "v5q150",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「媽媽說___「要早點睡覺。」」",
"answer": "：",
"options": [
"，",
"。",
"？",
"！",
"："
,
"、"
],
"hint": "看句子的語氣。",
"exp": "答案：：。說話前用冒號，要用「：」。",
"diff": 2,
"text": "空格應該填哪個標點符號：「媽媽說___「要早點睡覺。」」"
},
{
"id": "v5q151",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「下雨了___我們快回家。」",
"answer": "，",
"options": [
"，",
"、",
"。",
"？",
"！"
,
"："
],
"hint": "看句子的語氣。",
"exp": "答案：，。句子中間停頓用逗號，要用「，」。",
"diff": 1,
"text": "空格應該填哪個標點符號：「下雨了___我們快回家。」"
},
{
"id": "v5q152",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「他是誰___」",
"answer": "？",
"options": [
"。",
"？",
"！",
"，",
"、"
,
"："
],
"hint": "看句子的語氣。",
"exp": "答案：？。這是問句，要用「？」。",
"diff": 2,
"text": "空格應該填哪個標點符號：「他是誰___」"
},
{
"id": "v5q153",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「小心___前面有水坑。」",
"answer": "！",
"options": [
"《",
"？",
"！",
"：",
"、"
,
"；"
],
"hint": "看句子的語氣。",
"exp": "答案：！。提醒警告用驚嘆號，要用「！」。",
"diff": 1,
"text": "空格應該填哪個標點符號：「小心___前面有水坑。」"
},
{
"id": "v5q154",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「書包裡有課本___鉛筆和橡皮擦。」",
"answer": "、",
"options": [
"，",
"。",
"？",
"、",
"！"
,
"："
],
"hint": "看句子的語氣。",
"exp": "答案：、。列舉物品用頓號，要用「、」。",
"diff": 2,
"text": "空格應該填哪個標點符號：「書包裡有課本___鉛筆和橡皮擦。」"
},
{
"id": "v5q155",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「我寫完功課了___」",
"answer": "。",
"options": [
"？",
"：",
"，",
"、",
"。"
,
"；"
],
"hint": "看句子的語氣。",
"exp": "答案：。。話說完了用句號，要用「。」。",
"diff": 3,
"text": "空格應該填哪個標點符號：「我寫完功課了___」"
},
{
"id": "v5q156",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「老師問___「誰願意回答？」」",
"answer": "：",
"options": [
"：",
"，",
"。",
"？",
"！"
,
"、"
],
"hint": "看句子的語氣。",
"exp": "答案：：。說話前用冒號，要用「：」。",
"diff": 3,
"text": "空格應該填哪個標點符號：「老師問___「誰願意回答？」」"
},
{
"id": "v5q157",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「春天到了___花都開了。」",
"answer": "，",
"options": [
"、",
"，",
"。",
"？",
"！"
,
"："
],
"hint": "看句子的語氣。",
"exp": "答案：，。句子中間停頓用逗號，要用「，」。",
"diff": 3,
"text": "空格應該填哪個標點符號：「春天到了___花都開了。」"
},
{
"id": "v5q158",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「這本書真好看___」",
"answer": "！",
"options": [
"：",
"？",
"！",
"，",
"、"
,
"；"
],
"hint": "看句子的語氣。",
"exp": "答案：！。讚嘆語氣用驚嘆號，要用「！」。",
"diff": 3,
"text": "空格應該填哪個標點符號：「這本書真好看___」"
},
{
"id": "v5q159",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「你的鉛筆在哪裡___」",
"answer": "？",
"options": [
"。",
"！",
"，",
"？",
"、"
,
"："
],
"hint": "看句子的語氣。",
"exp": "答案：？。這是問句，要用「？」。",
"diff": 3,
"text": "空格應該填哪個標點符號：「你的鉛筆在哪裡___」"
},
{
"id": "v5q160",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「動物園裡有獅子___老虎和大象。」",
"answer": "、",
"options": [
"，",
"。",
"？",
"！",
"、"
,
"："
],
"hint": "看句子的語氣。",
"exp": "答案：、。列舉物品用頓號，要用「、」。",
"diff": 3,
"text": "空格應該填哪個標點符號：「動物園裡有獅子___老虎和大象。」"
},
{
"id": "v5q161",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「天黑了___我們回家吧。」",
"answer": "，",
"options": [
"，",
"、",
"。",
"？",
"！"
,
"："
],
"hint": "看句子的語氣。",
"exp": "答案：，。句子中間停頓用逗號，要用「，」。",
"diff": 3,
"text": "空格應該填哪個標點符號：「天黑了___我們回家吧。」"
},
{
"id": "v5q162",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「弟弟說___「我想吃冰淇淋。」」",
"answer": "：",
"options": [
"，",
"：",
"。",
"？",
"！"
,
"、"
],
"hint": "看句子的語氣。",
"exp": "答案：：。說話前用冒號，要用「：」。",
"diff": 3,
"text": "空格應該填哪個標點符號：「弟弟說___「我想吃冰淇淋。」」"
},
{
"id": "v5q163",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「哇___好大的彩虹。」",
"answer": "！",
"options": [
"。",
"？",
"！",
"：",
"、"
,
"；"
],
"hint": "看句子的語氣。",
"exp": "答案：！。驚訝語氣用驚嘆號，要用「！」。",
"diff": 4,
"text": "空格應該填哪個標點符號：「哇___好大的彩虹。」"
},
{
"id": "v5q164",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「明天會下雨嗎___」",
"answer": "？",
"options": [
"。",
"！",
"，",
"？",
"、"
,
"："
],
"hint": "看句子的語氣。",
"exp": "答案：？。這是問句，要用「？」。",
"diff": 5,
"text": "空格應該填哪個標點符號：「明天會下雨嗎___」"
},
{
"id": "v5q165",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「我愛爸爸___媽媽和妹妹。」",
"answer": "、",
"options": [
"，",
"。",
"？",
"！",
"、"
,
"："
],
"hint": "看句子的語氣。",
"exp": "答案：、。列舉人物用頓號，要用「、」。",
"diff": 4,
"text": "空格應該填哪個標點符號：「我愛爸爸___媽媽和妹妹。」"
},
{
"id": "v5q166",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「放學了___大家排隊回家。」",
"answer": "，",
"options": [
"，",
"、",
"。",
"？",
"！"
,
"："
],
"hint": "看句子的語氣。",
"exp": "答案：，。句子中間停頓用逗號，要用「，」。",
"diff": 5,
"text": "空格應該填哪個標點符號：「放學了___大家排隊回家。」"
},
{
"id": "v5q167",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「他每天跑步___身體很健康。」",
"answer": "，",
"options": [
"、",
"，",
"。",
"？",
"！"
,
"："
],
"hint": "看句子的語氣。",
"exp": "答案：，。句子中間停頓用逗號，要用「，」。",
"diff": 4,
"text": "空格應該填哪個標點符號：「他每天跑步___身體很健康。」"
},
{
"id": "v5q168",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "空格應該填哪個標點符號：「太棒了___你做到了。」",
"answer": "！",
"options": [
"。",
"？",
"！",
"：",
"、"
,
"；"
],
"hint": "看句子的語氣。",
"exp": "答案：！。讚美語氣用驚嘆號，要用「！」。",
"diff": 5,
"text": "空格應該填哪個標點符號：「太棒了___你做到了。」"
},
{
"id": "v5q169",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「___下雨了，___我們留在教室。」",
"answer": "因為……所以",
"options": [
"雖然……但是",
"如果……就",
"不但……而且",
"因為……所以",
"只要……就"
,
"一邊……一邊"
],
"hint": "看前後句的關係。",
"exp": "答案：因為……所以。這是前因後果的關係，用「因為……所以」。",
"diff": 1,
"text": "空格應該填哪組關聯詞：「___下雨了，___我們留在教室。」"
},
{
"id": "v5q170",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「___很累，___他還是寫完功課。」",
"answer": "雖然……但是",
"options": [
"因為……所以",
"如果……就",
"只要……就",
"只有……才",
"雖然……但是"
,
"一邊……一邊"
],
"hint": "看前後句的關係。",
"exp": "答案：雖然……但是。這是前後轉折的關係，用「雖然……但是」。",
"diff": 2,
"text": "空格應該填哪組關聯詞：「___很累，___他還是寫完功課。」"
},
{
"id": "v5q171",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「___明天放晴，___我們去爬山。」",
"answer": "如果……就",
"options": [
"如果……就",
"因為……所以",
"雖然……但是",
"不但……而且",
"一邊……一邊"
,
"先……再"
],
"hint": "看前後句的關係。",
"exp": "答案：如果……就。這是假設條件的關係，用「如果……就」。",
"diff": 1,
"text": "空格應該填哪組關聯詞：「___明天放晴，___我們去爬山。」"
},
{
"id": "v5q172",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「他___會畫畫，___會唱歌。」",
"answer": "不但……而且",
"options": [
"因為……所以",
"不但……而且",
"雖然……但是",
"如果……就",
"只有……才"
,
"無論……都"
],
"hint": "看前後句的關係。",
"exp": "答案：不但……而且。這是意思更進一層的關係，用「不但……而且」。",
"diff": 2,
"text": "空格應該填哪組關聯詞：「他___會畫畫，___會唱歌。」"
},
{
"id": "v5q173",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「___努力練習，___會進步。」",
"answer": "只要……就",
"options": [
"因為……所以",
"雖然……但是",
"只要……就",
"無論……都",
"不但……而且"
,
"一邊……一邊"
],
"hint": "看前後句的關係。",
"exp": "答案：只要……就。這是有條件就有結果的關係，用「只要……就」。",
"diff": 1,
"text": "空格應該填哪組關聯詞：「___努力練習，___會進步。」"
},
{
"id": "v5q174",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「___認真聽講，___學得好。」",
"answer": "只有……才",
"options": [
"因為……所以",
"如果……就",
"不但……而且",
"只有……才",
"一邊……一邊"
,
"雖然……但是"
],
"hint": "看前後句的關係。",
"exp": "答案：只有……才。這是唯一的條件的關係，用「只有……才」。",
"diff": 2,
"text": "空格應該填哪組關聯詞：「___認真聽講，___學得好。」"
},
{
"id": "v5q175",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「她___走路，___唱歌。」",
"answer": "一邊……一邊",
"options": [
"因為……所以",
"雖然……但是",
"如果……就",
"只要……就",
"一邊……一邊"
,
"既然……就"
],
"hint": "看前後句的關係。",
"exp": "答案：一邊……一邊。這是同時做兩件事的關係，用「一邊……一邊」。",
"diff": 1,
"text": "空格應該填哪組關聯詞：「她___走路，___唱歌。」"
},
{
"id": "v5q176",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「我們___洗手，___吃飯。」",
"answer": "先……再",
"options": [
"先……再",
"因為……所以",
"雖然……但是",
"不但……而且",
"只有……才"
,
"越……越"
],
"hint": "看前後句的關係。",
"exp": "答案：先……再。這是先後順序的關係，用「先……再」。",
"diff": 2,
"text": "空格應該填哪組關聯詞：「我們___洗手，___吃飯。」"
},
{
"id": "v5q177",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「雨下得___大，路就___滑。」",
"answer": "越……越",
"options": [
"因為……所以",
"越……越",
"如果……就",
"只要……就",
"一邊……一邊"
,
"雖然……但是"
],
"hint": "看前後句的關係。",
"exp": "答案：越……越。這是跟著變化的關係，用「越……越」。",
"diff": 3,
"text": "空格應該填哪組關聯詞：「雨下得___大，路就___滑。」"
},
{
"id": "v5q178",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「___你來了，我們___出發吧。」",
"answer": "既然……就",
"options": [
"因為……所以",
"雖然……但是",
"既然……就",
"不但……而且",
"只有……才"
,
"一邊……一邊"
],
"hint": "看前後句的關係。",
"exp": "答案：既然……就。這是已經這樣就接著做的關係，用「既然……就」。",
"diff": 3,
"text": "空格應該填哪組關聯詞：「___你來了，我們___出發吧。」"
},
{
"id": "v5q179",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「___下多大的雨，他___準時到校。」",
"answer": "無論……都",
"options": [
"因為……所以",
"如果……就",
"只要……就",
"無論……都",
"一邊……一邊"
,
"雖然……但是"
],
"hint": "看前後句的關係。",
"exp": "答案：無論……都。這是任何情況都一樣的關係，用「無論……都」。",
"diff": 3,
"text": "空格應該填哪組關聯詞：「___下多大的雨，他___準時到校。」"
},
{
"id": "v5q180",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「這件衣服___好看，___便宜。」",
"answer": "既……又",
"options": [
"因為……所以",
"雖然……但是",
"如果……就",
"只有……才",
"既……又"
,
"一邊……一邊"
],
"hint": "看前後句的關係。",
"exp": "答案：既……又。這是兩個優點都有的關係，用「既……又」。",
"diff": 3,
"text": "空格應該填哪組關聯詞：「這件衣服___好看，___便宜。」"
},
{
"id": "v5q181",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「___去看電影，___去公園玩。」",
"answer": "不是……就是",
"options": [
"不是……就是",
"因為……所以",
"雖然……但是",
"不但……而且",
"只要……就"
,
"一邊……一邊"
],
"hint": "看前後句的關係。",
"exp": "答案：不是……就是。這是二選一的關係，用「不是……就是」。",
"diff": 3,
"text": "空格應該填哪組關聯詞：「___去看電影，___去公園玩。」"
},
{
"id": "v5q182",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「他___生病了，___堅持上學。」",
"answer": "儘管……還是",
"options": [
"因為……所以",
"儘管……還是",
"如果……就",
"只要……就",
"一邊……一邊"
,
"只有……才"
],
"hint": "看前後句的關係。",
"exp": "答案：儘管……還是。這是前後轉折的關係，用「儘管……還是」。",
"diff": 3,
"text": "空格應該填哪組關聯詞：「他___生病了，___堅持上學。」"
},
{
"id": "v5q183",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「___功課寫完了，___可以出去玩。」",
"answer": "只有……才",
"options": [
"因為……所以",
"雖然……但是",
"只有……才",
"不但……而且",
"一邊……一邊"
,
"越……越"
],
"hint": "看前後句的關係。",
"exp": "答案：只有……才。這是唯一的條件的關係，用「只有……才」。",
"diff": 3,
"text": "空格應該填哪組關聯詞：「___功課寫完了，___可以出去玩。」"
},
{
"id": "v5q184",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「___天氣很好，___我們去野餐。」",
"answer": "因為……所以",
"options": [
"雖然……但是",
"如果……就",
"不但……而且",
"因為……所以",
"只要……就"
,
"一邊……一邊"
],
"hint": "看前後句的關係。",
"exp": "答案：因為……所以。這是前因後果的關係，用「因為……所以」。",
"diff": 3,
"text": "空格應該填哪組關聯詞：「___天氣很好，___我們去野餐。」"
},
{
"id": "v5q185",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「___這本書很厚，___我還是看完了。」",
"answer": "雖然……但是",
"options": [
"因為……所以",
"如果……就",
"只要……就",
"只有……才",
"雖然……但是"
,
"一邊……一邊"
],
"hint": "看前後句的關係。",
"exp": "答案：雖然……但是。這是前後轉折的關係，用「雖然……但是」。",
"diff": 4,
"text": "空格應該填哪組關聯詞：「___這本書很厚，___我還是看完了。」"
},
{
"id": "v5q186",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「___你不舒服，___先休息。」",
"answer": "如果……就",
"options": [
"如果……就",
"因為……所以",
"雖然……但是",
"不但……而且",
"一邊……一邊"
,
"無論……都"
],
"hint": "看前後句的關係。",
"exp": "答案：如果……就。這是假設條件的關係，用「如果……就」。",
"diff": 5,
"text": "空格應該填哪組關聯詞：「___你不舒服，___先休息。」"
},
{
"id": "v5q187",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「小明___跑得快，___跳得高。」",
"answer": "不但……而且",
"options": [
"因為……所以",
"不但……而且",
"雖然……但是",
"如果……就",
"只有……才"
,
"一邊……一邊"
],
"hint": "看前後句的關係。",
"exp": "答案：不但……而且。這是意思更進一層的關係，用「不但……而且」。",
"diff": 4,
"text": "空格應該填哪組關聯詞：「小明___跑得快，___跳得高。」"
},
{
"id": "v5q188",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「___多喝水，___身體健康。」",
"answer": "只要……就",
"options": [
"因為……所以",
"雖然……但是",
"只要……就",
"不但……而且",
"一邊……一邊"
,
"先……再"
],
"hint": "看前後句的關係。",
"exp": "答案：只要……就。這是有條件就有結果的關係，用「只要……就」。",
"diff": 5,
"text": "空格應該填哪組關聯詞：「___多喝水，___身體健康。」"
},
{
"id": "v5q189",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「爸爸___開車，___聽音樂。」",
"answer": "一邊……一邊",
"options": [
"因為……所以",
"如果……就",
"只要……就",
"一邊……一邊",
"只有……才"
,
"無論……都"
],
"hint": "看前後句的關係。",
"exp": "答案：一邊……一邊。這是同時做兩件事的關係，用「一邊……一邊」。",
"diff": 4,
"text": "空格應該填哪組關聯詞：「爸爸___開車，___聽音樂。」"
},
{
"id": "v5q190",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "空格應該填哪組關聯詞：「我___刷牙，___上床睡覺。」",
"answer": "先……再",
"options": [
"因為……所以",
"雖然……但是",
"不但……而且",
"只有……才",
"先……再"
,
"越……越"
],
"hint": "看前後句的關係。",
"exp": "答案：先……再。這是先後順序的關係，用「先……再」。",
"diff": 5,
"text": "空格應該填哪組關聯詞：「我___刷牙，___上床睡覺。」"
},
{
"id": "v5q306",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "加法",
"unitId": "ma-g2-add",
"tag": "數學・加法",
"q": "67＋73＝？",
"answer": "140",
"options": [
"140",
"130",
"150",
"139",
"141"
,
"120"
],
"hint": "個位先算，滿十進位。",
"exp": "答案：140。個位先加，滿十進位，67＋73＝140。",
"diff": 1,
"text": "67＋73＝？"
},
{
"id": "v5q307",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "加法",
"unitId": "ma-g2-add",
"tag": "數學・加法",
"q": "小華有 88 個卡片，又買了 38 個，現在共有幾個？",
"answer": "126",
"options": [
"116",
"126",
"136",
"125",
"127"
,
"106"
],
"hint": "個位先算，滿十進位。",
"exp": "答案：126。合起來用加法：88＋38＝126。",
"diff": 2,
"text": "小華有 88 個卡片，又買了 38 個，現在共有幾個？"
},
{
"id": "v5q308",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "加法",
"unitId": "ma-g2-add",
"tag": "數學・加法",
"q": "□＋61＝104，□是多少？",
"answer": "43",
"options": [
"33",
"53",
"43",
"42",
"44"
,
"165"
],
"hint": "個位先算，滿十進位。",
"exp": "答案：43。用減法反推：104－61＝43。",
"diff": 1,
"text": "□＋61＝104，□是多少？"
},
{
"id": "v5q309",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "加法",
"unitId": "ma-g2-add",
"tag": "數學・加法",
"q": "阿哲收集了 45 張貼紙，哥哥給他 31 張，姐姐又給他 62 張，共有幾張？",
"answer": "138",
"options": [
"128",
"148",
"137",
"138",
"139"
,
"118"
],
"hint": "個位先算，滿十進位。",
"exp": "答案：138。三個數相加：45＋31＋62＝138。",
"diff": 2,
"text": "阿哲收集了 45 張貼紙，哥哥給他 31 張，姐姐又給他 62 張，共有幾張？"
},
{
"id": "v5q310",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "加法",
"unitId": "ma-g2-add",
"tag": "數學・加法",
"q": "比 83 多 28 的數是多少？",
"answer": "111",
"options": [
"101",
"121",
"110",
"112",
"111"
,
"55"
],
"hint": "個位先算，滿十進位。",
"exp": "答案：111。「比……多」用加法：83＋28＝111。",
"diff": 1,
"text": "比 83 多 28 的數是多少？"
},
{
"id": "v5q311",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "加法",
"unitId": "ma-g2-add",
"tag": "數學・加法",
"q": "學校圖書館上午借出 81 本書，下午借出 49 本，今天共借出幾本？",
"answer": "130",
"options": [
"130",
"120",
"140",
"129",
"131"
,
"32"
],
"hint": "個位先算，滿十進位。",
"exp": "答案：130。上午加下午：81＋49＝130。",
"diff": 2,
"text": "學校圖書館上午借出 81 本書，下午借出 49 本，今天共借出幾本？"
},
{
"id": "v5q312",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "加法",
"unitId": "ma-g2-add",
"tag": "數學・加法",
"q": "37＋38＝？",
"answer": "75",
"options": [
"65",
"75",
"85",
"74",
"76"
,
"95"
],
"hint": "個位先算，滿十進位。",
"exp": "答案：75。個位先加，滿十進位，37＋38＝75。",
"diff": 1,
"text": "37＋38＝？"
},
{
"id": "v5q313",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "加法",
"unitId": "ma-g2-add",
"tag": "數學・加法",
"q": "阿宏有 533 個郵票，又買了 315 個，現在共有幾個？",
"answer": "848",
"options": [
"838",
"858",
"848",
"847",
"849"
,
"218"
],
"hint": "個位先算，滿十進位。",
"exp": "答案：848。合起來用加法：533＋315＝848。",
"diff": 3,
"text": "阿宏有 533 個郵票，又買了 315 個，現在共有幾個？"
},
{
"id": "v5q314",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "加法",
"unitId": "ma-g2-add",
"tag": "數學・加法",
"q": "□＋274＝634，□是多少？",
"answer": "360",
"options": [
"350",
"370",
"359",
"360",
"361"
,
"908"
],
"hint": "個位先算，滿十進位。",
"exp": "答案：360。用減法反推：634－274＝360。",
"diff": 3,
"text": "□＋274＝634，□是多少？"
},
{
"id": "v5q315",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "加法",
"unitId": "ma-g2-add",
"tag": "數學・加法",
"q": "小華收集了 186 張卡片，哥哥給他 235 張，姐姐又給他 77 張，共有幾張？",
"answer": "498",
"options": [
"488",
"508",
"497",
"499",
"498"
,
"398"
],
"hint": "個位先算，滿十進位。",
"exp": "答案：498。三個數相加：186＋235＋77＝498。",
"diff": 3,
"text": "小華收集了 186 張卡片，哥哥給他 235 張，姐姐又給他 77 張，共有幾張？"
},
{
"id": "v5q316",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "加法",
"unitId": "ma-g2-add",
"tag": "數學・加法",
"q": "比 502 多 358 的數是多少？",
"answer": "860",
"options": [
"860",
"850",
"870",
"859",
"861"
,
"144"
],
"hint": "個位先算，滿十進位。",
"exp": "答案：860。「比……多」用加法：502＋358＝860。",
"diff": 3,
"text": "比 502 多 358 的數是多少？"
},
{
"id": "v5q317",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "加法",
"unitId": "ma-g2-add",
"tag": "數學・加法",
"q": "學校圖書館上午借出 136 本書，下午借出 119 本，今天共借出幾本？",
"answer": "255",
"options": [
"245",
"255",
"265",
"254",
"256"
,
"17"
],
"hint": "個位先算，滿十進位。",
"exp": "答案：255。上午加下午：136＋119＝255。",
"diff": 3,
"text": "學校圖書館上午借出 136 本書，下午借出 119 本，今天共借出幾本？"
},
{
"id": "v5q318",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "加法",
"unitId": "ma-g2-add",
"tag": "數學・加法",
"q": "484＋172＝？",
"answer": "656",
"options": [
"646",
"666",
"656",
"655",
"657"
,
"556"
],
"hint": "個位先算，滿十進位。",
"exp": "答案：656。個位先加，滿十進位，484＋172＝656。",
"diff": 3,
"text": "484＋172＝？"
},
{
"id": "v5q319",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "加法",
"unitId": "ma-g2-add",
"tag": "數學・加法",
"q": "小宇有 353 個貝殼，又買了 280 個，現在共有幾個？",
"answer": "633",
"options": [
"623",
"643",
"632",
"633",
"634"
,
"73"
],
"hint": "個位先算，滿十進位。",
"exp": "答案：633。合起來用加法：353＋280＝633。",
"diff": 3,
"text": "小宇有 353 個貝殼，又買了 280 個，現在共有幾個？"
},
{
"id": "v5q320",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "加法",
"unitId": "ma-g2-add",
"tag": "數學・加法",
"q": "□＋592＝1477，□是多少？",
"answer": "885",
"options": [
"875",
"895",
"884",
"886",
"885"
,
"2069"
],
"hint": "個位先算，滿十進位。",
"exp": "答案：885。用減法反推：1477－592＝885。",
"diff": 4,
"text": "□＋592＝1477，□是多少？"
},
{
"id": "v5q321",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "加法",
"unitId": "ma-g2-add",
"tag": "數學・加法",
"q": "阿宏收集了 517 張郵票，哥哥給他 350 張，姐姐又給他 24 張，共有幾張？",
"answer": "891",
"options": [
"891",
"881",
"901",
"890",
"892"
,
"791"
],
"hint": "個位先算，滿十進位。",
"exp": "答案：891。三個數相加：517＋350＋24＝891。",
"diff": 5,
"text": "阿宏收集了 517 張郵票，哥哥給他 350 張，姐姐又給他 24 張，共有幾張？"
},
{
"id": "v5q322",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "加法",
"unitId": "ma-g2-add",
"tag": "數學・加法",
"q": "比 426 多 323 的數是多少？",
"answer": "749",
"options": [
"739",
"749",
"759",
"748",
"750"
,
"103"
],
"hint": "個位先算，滿十進位。",
"exp": "答案：749。「比……多」用加法：426＋323＝749。",
"diff": 4,
"text": "比 426 多 323 的數是多少？"
},
{
"id": "v5q323",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "加法",
"unitId": "ma-g2-add",
"tag": "數學・加法",
"q": "學校圖書館上午借出 660 本書，下午借出 682 本，今天共借出幾本？",
"answer": "1342",
"options": [
"1332",
"1352",
"1342",
"1341",
"1343"
,
"1242"
],
"hint": "個位先算，滿十進位。",
"exp": "答案：1342。上午加下午：660＋682＝1342。",
"diff": 5,
"text": "學校圖書館上午借出 660 本書，下午借出 682 本，今天共借出幾本？"
},
{
"id": "v5q324",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "減法",
"unitId": "ma-g2-sub",
"tag": "數學・減法",
"q": "46－30＝？",
"answer": "16",
"options": [
"26",
"6",
"17",
"16",
"15"
,
"76"
],
"hint": "不夠減就借位。",
"exp": "答案：16。個位不夠減向十位借位，46－30＝16。",
"diff": 1,
"text": "46－30＝？"
},
{
"id": "v5q325",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "減法",
"unitId": "ma-g2-sub",
"tag": "數學・減法",
"q": "阿哲有 83 個郵票，送給朋友 26 個，還剩幾個？",
"answer": "57",
"options": [
"67",
"47",
"58",
"56",
"57"
,
"63"
],
"hint": "不夠減就借位。",
"exp": "答案：57。拿走一部分用減法：83－26＝57。",
"diff": 2,
"text": "阿哲有 83 個郵票，送給朋友 26 個，還剩幾個？"
},
{
"id": "v5q326",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "減法",
"unitId": "ma-g2-sub",
"tag": "數學・減法",
"q": "□－35＝56，□是多少？",
"answer": "91",
"options": [
"91",
"101",
"81",
"92",
"90"
,
"21"
],
"hint": "不夠減就借位。",
"exp": "答案：91。用加法反推：56＋35＝91。",
"diff": 1,
"text": "□－35＝56，□是多少？"
},
{
"id": "v5q327",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "減法",
"unitId": "ma-g2-sub",
"tag": "數學・減法",
"q": "小宇有 62 元，買文具花 18 元，買點心花 31 元，還剩多少元？",
"answer": "13",
"options": [
"23",
"13",
"3",
"14",
"12"
,
"49"
],
"hint": "不夠減就借位。",
"exp": "答案：13。連續減：62－18－31＝13。",
"diff": 2,
"text": "小宇有 62 元，買文具花 18 元，買點心花 31 元，還剩多少元？"
},
{
"id": "v5q328",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "減法",
"unitId": "ma-g2-sub",
"tag": "數學・減法",
"q": "76 比 52 多多少？",
"answer": "24",
"options": [
"34",
"14",
"24",
"25",
"23"
,
"128"
],
"hint": "不夠減就借位。",
"exp": "答案：24。求相差用減法：76－52＝24。",
"diff": 1,
"text": "76 比 52 多多少？"
},
{
"id": "v5q329",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "減法",
"unitId": "ma-g2-sub",
"tag": "數學・減法",
"q": "停車場原有 60 輛車，開走 38 輛，還剩幾輛？",
"answer": "22",
"options": [
"32",
"12",
"23",
"22",
"21"
,
"98"
],
"hint": "不夠減就借位。",
"exp": "答案：22。原有減開走：60－38＝22。",
"diff": 2,
"text": "停車場原有 60 輛車，開走 38 輛，還剩幾輛？"
},
{
"id": "v5q330",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "減法",
"unitId": "ma-g2-sub",
"tag": "數學・減法",
"q": "71－24＝？",
"answer": "47",
"options": [
"57",
"37",
"48",
"46",
"47"
,
"53"
],
"hint": "不夠減就借位。",
"exp": "答案：47。個位不夠減向十位借位，71－24＝47。",
"diff": 1,
"text": "71－24＝？"
},
{
"id": "v5q331",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "減法",
"unitId": "ma-g2-sub",
"tag": "數學・減法",
"q": "小華有 857 個卡片，送給朋友 110 個，還剩幾個？",
"answer": "747",
"options": [
"747",
"757",
"737",
"748",
"746"
,
"967"
],
"hint": "不夠減就借位。",
"exp": "答案：747。拿走一部分用減法：857－110＝747。",
"diff": 3,
"text": "小華有 857 個卡片，送給朋友 110 個，還剩幾個？"
},
{
"id": "v5q332",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "減法",
"unitId": "ma-g2-sub",
"tag": "數學・減法",
"q": "□－61＝103，□是多少？",
"answer": "164",
"options": [
"174",
"164",
"154",
"165",
"163"
,
"42"
],
"hint": "不夠減就借位。",
"exp": "答案：164。用加法反推：103＋61＝164。",
"diff": 3,
"text": "□－61＝103，□是多少？"
},
{
"id": "v5q333",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "減法",
"unitId": "ma-g2-sub",
"tag": "數學・減法",
"q": "阿哲有 499 元，買文具花 170 元，買點心花 274 元，還剩多少元？",
"answer": "55",
"options": [
"65",
"45",
"55",
"56",
"54"
,
"444"
],
"hint": "不夠減就借位。",
"exp": "答案：55。連續減：499－170－274＝55。",
"diff": 3,
"text": "阿哲有 499 元，買文具花 170 元，買點心花 274 元，還剩多少元？"
},
{
"id": "v5q334",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "減法",
"unitId": "ma-g2-sub",
"tag": "數學・減法",
"q": "509 比 124 多多少？",
"answer": "385",
"options": [
"395",
"375",
"386",
"385",
"384"
,
"425"
],
"hint": "不夠減就借位。",
"exp": "答案：385。求相差用減法：509－124＝385。",
"diff": 3,
"text": "509 比 124 多多少？"
},
{
"id": "v5q335",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "減法",
"unitId": "ma-g2-sub",
"tag": "數學・減法",
"q": "停車場原有 708 輛車，開走 394 輛，還剩幾輛？",
"answer": "314",
"options": [
"324",
"304",
"315",
"313",
"314"
,
"414"
],
"hint": "不夠減就借位。",
"exp": "答案：314。原有減開走：708－394＝314。",
"diff": 3,
"text": "停車場原有 708 輛車，開走 394 輛，還剩幾輛？"
},
{
"id": "v5q336",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "減法",
"unitId": "ma-g2-sub",
"tag": "數學・減法",
"q": "642－198＝？",
"answer": "444",
"options": [
"444",
"454",
"434",
"445",
"443"
,
"544"
],
"hint": "不夠減就借位。",
"exp": "答案：444。個位不夠減向十位借位，642－198＝444。",
"diff": 3,
"text": "642－198＝？"
},
{
"id": "v5q337",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "減法",
"unitId": "ma-g2-sub",
"tag": "數學・減法",
"q": "阿宏有 372 個貼紙，送給朋友 351 個，還剩幾個？",
"answer": "21",
"options": [
"31",
"21",
"11",
"22",
"20"
,
"723"
],
"hint": "不夠減就借位。",
"exp": "答案：21。拿走一部分用減法：372－351＝21。",
"diff": 3,
"text": "阿宏有 372 個貼紙，送給朋友 351 個，還剩幾個？"
},
{
"id": "v5q338",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "減法",
"unitId": "ma-g2-sub",
"tag": "數學・減法",
"q": "□－623＝231，□是多少？",
"answer": "854",
"options": [
"864",
"844",
"854",
"855",
"853"
,
"392"
],
"hint": "不夠減就借位。",
"exp": "答案：854。用加法反推：231＋623＝854。",
"diff": 4,
"text": "□－623＝231，□是多少？"
},
{
"id": "v5q339",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "減法",
"unitId": "ma-g2-sub",
"tag": "數學・減法",
"q": "小華有 575 元，買文具花 364 元，買點心花 166 元，還剩多少元？",
"answer": "45",
"options": [
"55",
"35",
"46",
"45",
"44"
,
"530"
],
"hint": "不夠減就借位。",
"exp": "答案：45。連續減：575－364－166＝45。",
"diff": 5,
"text": "小華有 575 元，買文具花 364 元，買點心花 166 元，還剩多少元？"
},
{
"id": "v5q340",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "減法",
"unitId": "ma-g2-sub",
"tag": "數學・減法",
"q": "435 比 87 多多少？",
"answer": "348",
"options": [
"358",
"338",
"349",
"347",
"348"
,
"452"
],
"hint": "不夠減就借位。",
"exp": "答案：348。求相差用減法：435－87＝348。",
"diff": 4,
"text": "435 比 87 多多少？"
},
{
"id": "v5q341",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "減法",
"unitId": "ma-g2-sub",
"tag": "數學・減法",
"q": "停車場原有 558 輛車，開走 47 輛，還剩幾輛？",
"answer": "511",
"options": [
"511",
"521",
"501",
"512",
"510"
,
"605"
],
"hint": "不夠減就借位。",
"exp": "答案：511。原有減開走：558－47＝511。",
"diff": 5,
"text": "停車場原有 558 輛車，開走 47 輛，還剩幾輛？"
},
{
"id": "v5q342",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法",
"q": "9×4＝？",
"answer": "36",
"options": [
"45",
"36",
"27",
"40",
"32"
,
"13"
],
"hint": "想乘法表，幾倍乘幾。",
"exp": "答案：36。想乘法表或拆開算：9×4＝36。",
"diff": 1,
"text": "9×4＝？"
},
{
"id": "v5q343",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法",
"q": "每盒有 8 個貝殼，8 盒共有幾個？",
"answer": "64",
"options": [
"72",
"56",
"64",
"74",
"54"
,
"16"
],
"hint": "想乘法表，幾倍乘幾。",
"exp": "答案：64。每盒數量乘盒數：8×8＝64。",
"diff": 2,
"text": "每盒有 8 個貝殼，8 盒共有幾個？"
},
{
"id": "v5q344",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法",
"q": "9 的 8 倍是多少？",
"answer": "72",
"options": [
"81",
"63",
"80",
"72",
"64"
,
"17"
],
"hint": "想乘法表，幾倍乘幾。",
"exp": "答案：72。幾倍就是乘幾：9×8＝72。",
"diff": 1,
"text": "9 的 8 倍是多少？"
},
{
"id": "v5q345",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法",
"q": "阿宏每天讀 8 頁書，7 天共讀幾頁？",
"answer": "56",
"options": [
"64",
"48",
"63",
"49",
"56"
,
"15"
],
"hint": "想乘法表，幾倍乘幾。",
"exp": "答案：56。每天頁數乘天數：8×7＝56。",
"diff": 2,
"text": "阿宏每天讀 8 頁書，7 天共讀幾頁？"
},
{
"id": "v5q346",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法",
"q": "□×7＝35，□是多少？",
"answer": "5",
"options": [
"5",
"40",
"12",
"15",
"6"
,
"28"
],
"hint": "想乘法表，幾倍乘幾。",
"exp": "答案：5。用除法反推：35÷7＝5。",
"diff": 1,
"text": "□×7＝35，□是多少？"
},
{
"id": "v5q347",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法",
"q": "教室有 6 排座位，每排 3 個，共有幾個座位？",
"answer": "18",
"options": [
"21",
"18",
"15",
"24",
"12"
,
"9"
],
"hint": "想乘法表，幾倍乘幾。",
"exp": "答案：18。排數乘每排個數：6×3＝18。",
"diff": 2,
"text": "教室有 6 排座位，每排 3 個，共有幾個座位？"
},
{
"id": "v5q348",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法",
"q": "7×8＝？",
"answer": "56",
"options": [
"63",
"49",
"56",
"64",
"48"
,
"15"
],
"hint": "想乘法表，幾倍乘幾。",
"exp": "答案：56。想乘法表或拆開算：7×8＝56。",
"diff": 1,
"text": "7×8＝？"
},
{
"id": "v5q349",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法",
"q": "每盒有 16 個貼紙，6 盒共有幾個？",
"answer": "96",
"options": [
"112",
"80",
"102",
"96",
"90"
,
"22"
],
"hint": "想乘法表，幾倍乘幾。",
"exp": "答案：96。每盒數量乘盒數：16×6＝96。",
"diff": 3,
"text": "每盒有 16 個貼紙，6 盒共有幾個？"
},
{
"id": "v5q350",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法",
"q": "42 的 9 倍是多少？",
"answer": "378",
"options": [
"420",
"336",
"387",
"369",
"378"
,
"51"
],
"hint": "想乘法表，幾倍乘幾。",
"exp": "答案：378。幾倍就是乘幾：42×9＝378。",
"diff": 3,
"text": "42 的 9 倍是多少？"
},
{
"id": "v5q351",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法",
"q": "小宇每天讀 24 頁書，5 天共讀幾頁？",
"answer": "120",
"options": [
"120",
"144",
"96",
"125",
"115"
,
"29"
],
"hint": "想乘法表，幾倍乘幾。",
"exp": "答案：120。每天頁數乘天數：24×5＝120。",
"diff": 3,
"text": "小宇每天讀 24 頁書，5 天共讀幾頁？"
},
{
"id": "v5q352",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法",
"q": "□×5＝135，□是多少？",
"answer": "27",
"options": [
"162",
"27",
"32",
"22",
"37"
,
"130"
],
"hint": "想乘法表，幾倍乘幾。",
"exp": "答案：27。用除法反推：135÷5＝27。",
"diff": 3,
"text": "□×5＝135，□是多少？"
},
{
"id": "v5q353",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法",
"q": "教室有 9 排座位，每排 49 個，共有幾個座位？",
"answer": "441",
"options": [
"490",
"392",
"441",
"450",
"432"
,
"58"
],
"hint": "想乘法表，幾倍乘幾。",
"exp": "答案：441。排數乘每排個數：9×49＝441。",
"diff": 3,
"text": "教室有 9 排座位，每排 49 個，共有幾個座位？"
},
{
"id": "v5q354",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法",
"q": "14×4＝？",
"answer": "56",
"options": [
"70",
"42",
"60",
"56",
"52"
,
"18"
],
"hint": "想乘法表，幾倍乘幾。",
"exp": "答案：56。想乘法表或拆開算：14×4＝56。",
"diff": 3,
"text": "14×4＝？"
},
{
"id": "v5q355",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法",
"q": "每盒有 24 個卡片，5 盒共有幾個？",
"answer": "120",
"options": [
"144",
"96",
"125",
"115",
"120"
,
"29"
],
"hint": "想乘法表，幾倍乘幾。",
"exp": "答案：120。每盒數量乘盒數：24×5＝120。",
"diff": 3,
"text": "每盒有 24 個卡片，5 盒共有幾個？"
},
{
"id": "v5q356",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法",
"q": "79 的 6 倍是多少？",
"answer": "474",
"options": [
"474",
"553",
"395",
"480",
"468"
,
"85"
],
"hint": "想乘法表，幾倍乘幾。",
"exp": "答案：474。幾倍就是乘幾：79×6＝474。",
"diff": 4,
"text": "79 的 6 倍是多少？"
},
{
"id": "v5q357",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法",
"q": "阿哲每天讀 57 頁書，9 天共讀幾頁？",
"answer": "513",
"options": [
"570",
"513",
"456",
"522",
"504"
,
"66"
],
"hint": "想乘法表，幾倍乘幾。",
"exp": "答案：513。每天頁數乘天數：57×9＝513。",
"diff": 5,
"text": "阿哲每天讀 57 頁書，9 天共讀幾頁？"
},
{
"id": "v5q358",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法",
"q": "□×7＝259，□是多少？",
"answer": "37",
"options": [
"296",
"44",
"37",
"30",
"47"
,
"252"
],
"hint": "想乘法表，幾倍乘幾。",
"exp": "答案：37。用除法反推：259÷7＝37。",
"diff": 4,
"text": "□×7＝259，□是多少？"
},
{
"id": "v5q359",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小二）",
"unitId": "ma-g2-mul",
"tag": "數學・乘法",
"q": "教室有 9 排座位，每排 38 個，共有幾個座位？",
"answer": "342",
"options": [
"380",
"304",
"351",
"342",
"333"
,
"47"
],
"hint": "想乘法表，幾倍乘幾。",
"exp": "答案：342。排數乘每排個數：9×38＝342。",
"diff": 5,
"text": "教室有 9 排座位，每排 38 個，共有幾個座位？"
},
{
"id": "v5q360",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "位值",
"unitId": "ma-g2-place",
"tag": "數學・位值",
"q": "388 的十位數字是多少？",
"answer": "8",
"options": [
"9",
"7",
"18",
"108",
"8"
,
"3"
],
"hint": "先看數字的位置。",
"exp": "答案：8。388 的十位是 8，表示 8 個十。",
"diff": 1,
"text": "388 的十位數字是多少？"
},
{
"id": "v5q361",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "位值",
"unitId": "ma-g2-place",
"tag": "數學・位值",
"q": "434 裡面有幾個百？",
"answer": "4",
"options": [
"4",
"5",
"3",
"14",
"104"
,
"43"
],
"hint": "先看數字的位置。",
"exp": "答案：4。434 的百位是 4，有 4 個百。",
"diff": 2,
"text": "434 裡面有幾個百？"
},
{
"id": "v5q362",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "位值",
"unitId": "ma-g2-place",
"tag": "數學・位值",
"q": "9 個百、9 個十、7 個一合起來是多少？",
"answer": "997",
"options": [
"998",
"997",
"996",
"1007",
"987"
,
"979"
],
"hint": "先看數字的位置。",
"exp": "答案：997。900＋90＋7＝997。",
"diff": 1,
"text": "9 個百、9 個十、7 個一合起來是多少？"
},
{
"id": "v5q363",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "位值",
"unitId": "ma-g2-place",
"tag": "數學・位值",
"q": "261 和 271，哪一個比較大？",
"answer": "271",
"options": [
"272",
"270",
"271",
"281",
"261"
,
"260"
],
"hint": "先看數字的位置。",
"exp": "答案：271。先比百位，再比十位、個位，271 比較大。",
"diff": 2,
"text": "261 和 271，哪一個比較大？"
},
{
"id": "v5q364",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "位值",
"unitId": "ma-g2-place",
"tag": "數學・位值",
"q": "493 的個位數字表示幾個一？",
"answer": "3",
"options": [
"4",
"2",
"13",
"3",
"103"
,
"9"
],
"hint": "先看數字的位置。",
"exp": "答案：3。個位是 3，表示 3 個一。",
"diff": 1,
"text": "493 的個位數字表示幾個一？"
},
{
"id": "v5q365",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "位值",
"unitId": "ma-g2-place",
"tag": "數學・位值",
"q": "比 498 多 1 個十的數是多少？",
"answer": "508",
"options": [
"509",
"507",
"518",
"498",
"508"
,
"499"
],
"hint": "先看數字的位置。",
"exp": "答案：508。多 1 個十就是加 10：498＋10＝508。",
"diff": 2,
"text": "比 498 多 1 個十的數是多少？"
},
{
"id": "v5q366",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "位值",
"unitId": "ma-g2-place",
"tag": "數學・位值",
"q": "974 的十位數字是多少？",
"answer": "7",
"options": [
"7",
"8",
"6",
"17",
"107"
,
"9"
],
"hint": "先看數字的位置。",
"exp": "答案：7。974 的十位是 7，表示 7 個十。",
"diff": 1,
"text": "974 的十位數字是多少？"
},
{
"id": "v5q367",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "位值",
"unitId": "ma-g2-place",
"tag": "數學・位值",
"q": "371 裡面有幾個百？",
"answer": "3",
"options": [
"4",
"3",
"2",
"13",
"103"
,
"37"
],
"hint": "先看數字的位置。",
"exp": "答案：3。371 的百位是 3，有 3 個百。",
"diff": 3,
"text": "371 裡面有幾個百？"
},
{
"id": "v5q368",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "位值",
"unitId": "ma-g2-place",
"tag": "數學・位值",
"q": "8 個百、7 個十、8 個一合起來是多少？",
"answer": "878",
"options": [
"879",
"877",
"878",
"888",
"868"
,
"887"
],
"hint": "先看數字的位置。",
"exp": "答案：878。800＋70＋8＝878。",
"diff": 3,
"text": "8 個百、7 個十、8 個一合起來是多少？"
},
{
"id": "v5q369",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "位值",
"unitId": "ma-g2-place",
"tag": "數學・位值",
"q": "723 和 713，哪一個比較大？",
"answer": "723",
"options": [
"724",
"722",
"733",
"723",
"713"
,
"712"
],
"hint": "先看數字的位置。",
"exp": "答案：723。先比百位，再比十位、個位，723 比較大。",
"diff": 3,
"text": "723 和 713，哪一個比較大？"
},
{
"id": "v5q370",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "位值",
"unitId": "ma-g2-place",
"tag": "數學・位值",
"q": "384 的個位數字表示幾個一？",
"answer": "4",
"options": [
"5",
"3",
"14",
"104",
"4"
,
"8"
],
"hint": "先看數字的位置。",
"exp": "答案：4。個位是 4，表示 4 個一。",
"diff": 3,
"text": "384 的個位數字表示幾個一？"
},
{
"id": "v5q371",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "位值",
"unitId": "ma-g2-place",
"tag": "數學・位值",
"q": "比 479 多 1 個十的數是多少？",
"answer": "489",
"options": [
"489",
"490",
"488",
"499",
"479"
,
"480"
],
"hint": "先看數字的位置。",
"exp": "答案：489。多 1 個十就是加 10：479＋10＝489。",
"diff": 3,
"text": "比 479 多 1 個十的數是多少？"
},
{
"id": "v5q372",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "位值",
"unitId": "ma-g2-place",
"tag": "數學・位值",
"q": "524 的十位數字是多少？",
"answer": "2",
"options": [
"3",
"2",
"1",
"12",
"102"
,
"5"
],
"hint": "先看數字的位置。",
"exp": "答案：2。524 的十位是 2，表示 2 個十。",
"diff": 3,
"text": "524 的十位數字是多少？"
},
{
"id": "v5q373",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "位值",
"unitId": "ma-g2-place",
"tag": "數學・位值",
"q": "193 裡面有幾個百？",
"answer": "1",
"options": [
"2",
"0",
"1",
"11",
"101"
,
"9"
],
"hint": "先看數字的位置。",
"exp": "答案：1。193 的百位是 1，有 1 個百。",
"diff": 3,
"text": "193 裡面有幾個百？"
},
{
"id": "v5q374",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "位值",
"unitId": "ma-g2-place",
"tag": "數學・位值",
"q": "8 個百、0 個十、5 個一合起來是多少？",
"answer": "805",
"options": [
"806",
"804",
"815",
"805",
"795"
,
"850"
],
"hint": "先看數字的位置。",
"exp": "答案：805。800＋00＋5＝805。",
"diff": 4,
"text": "8 個百、0 個十、5 個一合起來是多少？"
},
{
"id": "v5q375",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "位值",
"unitId": "ma-g2-place",
"tag": "數學・位值",
"q": "666 和 676，哪一個比較大？",
"answer": "676",
"options": [
"677",
"675",
"686",
"666",
"676"
,
"667"
],
"hint": "先看數字的位置。",
"exp": "答案：676。先比百位，再比十位、個位，676 比較大。",
"diff": 5,
"text": "666 和 676，哪一個比較大？"
},
{
"id": "v5q376",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "位值",
"unitId": "ma-g2-place",
"tag": "數學・位值",
"q": "103 的個位數字表示幾個一？",
"answer": "3",
"options": [
"3",
"4",
"2",
"13",
"103"
,
"1"
],
"hint": "先看數字的位置。",
"exp": "答案：3。個位是 3，表示 3 個一。",
"diff": 4,
"text": "103 的個位數字表示幾個一？"
},
{
"id": "v5q377",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "位值",
"unitId": "ma-g2-place",
"tag": "數學・位值",
"q": "比 344 多 1 個十的數是多少？",
"answer": "354",
"options": [
"355",
"354",
"353",
"364",
"344"
,
"345"
],
"hint": "先看數字的位置。",
"exp": "答案：354。多 1 個十就是加 10：344＋10＝354。",
"diff": 5,
"text": "比 344 多 1 個十的數是多少？"
},
{
"id": "v5q378",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "時間與錢幣（小二）",
"unitId": "ma-g2-time",
"tag": "數學・時間與錢幣",
"q": "小華 3 時 30 分開始寫功課，寫了 60 分鐘，幾時幾分寫完？",
"answer": "4 時 30 分",
"options": [
"4 時 45 分",
"5 時 30 分",
"4 時 30 分",
"3 時 30 分",
"4 時 0 分"
,
"4 時 15 分"
],
"hint": "先看單位再計算。",
"exp": "答案：4 時 30 分。開始時間加上經過時間，是 4 時 30 分。",
"diff": 1,
"text": "小華 3 時 30 分開始寫功課，寫了 60 分鐘，幾時幾分寫完？"
},
{
"id": "v5q379",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "時間與錢幣（小二）",
"unitId": "ma-g2-time",
"tag": "數學・時間與錢幣",
"q": "小美買文具花 55 元，付 100 元，找回多少元？",
"answer": "45 元",
"options": [
"55 元",
"35 元",
"50 元",
"45 元",
"46 元"
,
"65 元"
],
"hint": "先看單位再計算。",
"exp": "答案：45 元。100－55＝45 元。",
"diff": 2,
"text": "小美買文具花 55 元，付 100 元，找回多少元？"
},
{
"id": "v5q380",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "時間與錢幣（小二）",
"unitId": "ma-g2-time",
"tag": "數學・時間與錢幣",
"q": "3 個星期共有幾天？",
"answer": "21 天",
"options": [
"28 天",
"14 天",
"15 天",
"10 天",
"21 天"
,
"24 天"
],
"hint": "先看單位再計算。",
"exp": "答案：21 天。一個星期 7 天，3×7＝21 天。",
"diff": 1,
"text": "3 個星期共有幾天？"
},
{
"id": "v5q381",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "時間與錢幣（小二）",
"unitId": "ma-g2-time",
"tag": "數學・時間與錢幣",
"q": "錢包裡有 6 個 10 元、3 個 5 元、8 個 1 元，共有多少元？",
"answer": "83 元",
"options": [
"83 元",
"93 元",
"73 元",
"88 元",
"82 元"
,
"17 元"
],
"hint": "先看單位再計算。",
"exp": "答案：83 元。分別算再相加，共 83 元。",
"diff": 2,
"text": "錢包裡有 6 個 10 元、3 個 5 元、8 個 1 元，共有多少元？"
},
{
"id": "v5q382",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "時間與錢幣（小二）",
"unitId": "ma-g2-time",
"tag": "數學・時間與錢幣",
"q": "180 分鐘是幾小時？",
"answer": "3 小時",
"options": [
"4 小時",
"3 小時",
"180 分鐘",
"3 小時 30 分鐘",
"2 小時"
,
"18 小時"
],
"hint": "先看單位再計算。",
"exp": "答案：3 小時。60 分鐘是 1 小時，180 分鐘是 3 小時。",
"diff": 1,
"text": "180 分鐘是幾小時？"
},
{
"id": "v5q383",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "時間與錢幣（小二）",
"unitId": "ma-g2-time",
"tag": "數學・時間與錢幣",
"q": "校外教學 10 時出發，12 時回到學校，經過幾小時？",
"answer": "2 小時",
"options": [
"3 小時",
"1 小時",
"2 小時",
"10 小時",
"12 小時"
,
"22 小時"
],
"hint": "先看單位再計算。",
"exp": "答案：2 小時。12－10＝2 小時。",
"diff": 2,
"text": "校外教學 10 時出發，12 時回到學校，經過幾小時？"
},
{
"id": "v5q384",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "時間與錢幣（小二）",
"unitId": "ma-g2-time",
"tag": "數學・時間與錢幣",
"q": "阿宏 9 時 45 分開始寫功課，寫了 30 分鐘，幾時幾分寫完？",
"answer": "10 時 15 分",
"options": [
"10 時 30 分",
"11 時 15 分",
"9 時 45 分",
"10 時 15 分",
"10 時 45 分"
,
"10 時 0 分"
],
"hint": "先看單位再計算。",
"exp": "答案：10 時 15 分。開始時間加上經過時間，是 10 時 15 分。",
"diff": 1,
"text": "阿宏 9 時 45 分開始寫功課，寫了 30 分鐘，幾時幾分寫完？"
},
{
"id": "v5q385",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小二）",
"unitId": "ma-g2-time",
"tag": "數學・時間與錢幣",
"q": "小明買文具花 35 元，付 100 元，找回多少元？",
"answer": "65 元",
"options": [
"75 元",
"55 元",
"70 元",
"35 元",
"65 元"
,
"135 元"
],
"hint": "先看單位再計算。",
"exp": "答案：65 元。100－35＝65 元。",
"diff": 3,
"text": "小明買文具花 35 元，付 100 元，找回多少元？"
},
{
"id": "v5q386",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小二）",
"unitId": "ma-g2-time",
"tag": "數學・時間與錢幣",
"q": "6 個星期共有幾天？",
"answer": "42 天",
"options": [
"42 天",
"49 天",
"35 天",
"30 天",
"13 天"
,
"36 天"
],
"hint": "先看單位再計算。",
"exp": "答案：42 天。一個星期 7 天，6×7＝42 天。",
"diff": 3,
"text": "6 個星期共有幾天？"
},
{
"id": "v5q387",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小二）",
"unitId": "ma-g2-time",
"tag": "數學・時間與錢幣",
"q": "錢包裡有 4 個 10 元、2 個 5 元、2 個 1 元，共有多少元？",
"answer": "52 元",
"options": [
"62 元",
"52 元",
"42 元",
"57 元",
"51 元"
,
"8 元"
],
"hint": "先看單位再計算。",
"exp": "答案：52 元。分別算再相加，共 52 元。",
"diff": 3,
"text": "錢包裡有 4 個 10 元、2 個 5 元、2 個 1 元，共有多少元？"
},
{
"id": "v5q388",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小二）",
"unitId": "ma-g2-time",
"tag": "數學・時間與錢幣",
"q": "120 分鐘是幾小時？",
"answer": "2 小時",
"options": [
"3 小時",
"120 分鐘",
"2 小時",
"2 小時 30 分鐘",
"1 小時"
,
"12 小時"
],
"hint": "先看單位再計算。",
"exp": "答案：2 小時。60 分鐘是 1 小時，120 分鐘是 2 小時。",
"diff": 3,
"text": "120 分鐘是幾小時？"
},
{
"id": "v5q389",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小二）",
"unitId": "ma-g2-time",
"tag": "數學・時間與錢幣",
"q": "校外教學 8 時出發，9 時回到學校，經過幾小時？",
"answer": "1 小時",
"options": [
"2 小時",
"0 小時",
"8 小時",
"1 小時",
"9 小時"
,
"17 小時"
],
"hint": "先看單位再計算。",
"exp": "答案：1 小時。9－8＝1 小時。",
"diff": 3,
"text": "校外教學 8 時出發，9 時回到學校，經過幾小時？"
},
{
"id": "v5q390",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小二）",
"unitId": "ma-g2-time",
"tag": "數學・時間與錢幣",
"q": "小宇 9 時 0 分開始寫功課，寫了 45 分鐘，幾時幾分寫完？",
"answer": "9 時 45 分",
"options": [
"9 時 0 分",
"10 時 45 分",
"9 時 15 分",
"9 時 30 分",
"9 時 45 分"
,
"8 時 45 分"
],
"hint": "先看單位再計算。",
"exp": "答案：9 時 45 分。開始時間加上經過時間，是 9 時 45 分。",
"diff": 3,
"text": "小宇 9 時 0 分開始寫功課，寫了 45 分鐘，幾時幾分寫完？"
},
{
"id": "v5q391",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小二）",
"unitId": "ma-g2-time",
"tag": "數學・時間與錢幣",
"q": "小珊買文具花 45 元，付 100 元，找回多少元？",
"answer": "55 元",
"options": [
"55 元",
"65 元",
"45 元",
"60 元",
"56 元"
,
"145 元"
],
"hint": "先看單位再計算。",
"exp": "答案：55 元。100－45＝55 元。",
"diff": 3,
"text": "小珊買文具花 45 元，付 100 元，找回多少元？"
},
{
"id": "v5q392",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小二）",
"unitId": "ma-g2-time",
"tag": "數學・時間與錢幣",
"q": "4 個星期共有幾天？",
"answer": "28 天",
"options": [
"35 天",
"28 天",
"21 天",
"20 天",
"11 天"
,
"24 天"
],
"hint": "先看單位再計算。",
"exp": "答案：28 天。一個星期 7 天，4×7＝28 天。",
"diff": 4,
"text": "4 個星期共有幾天？"
},
{
"id": "v5q393",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小二）",
"unitId": "ma-g2-time",
"tag": "數學・時間與錢幣",
"q": "錢包裡有 4 個 10 元、3 個 5 元、6 個 1 元，共有多少元？",
"answer": "61 元",
"options": [
"71 元",
"51 元",
"61 元",
"66 元",
"60 元"
,
"13 元"
],
"hint": "先看單位再計算。",
"exp": "答案：61 元。分別算再相加，共 61 元。",
"diff": 5,
"text": "錢包裡有 4 個 10 元、3 個 5 元、6 個 1 元，共有多少元？"
},
{
"id": "v5q394",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小二）",
"unitId": "ma-g2-time",
"tag": "數學・時間與錢幣",
"q": "60 分鐘是幾小時？",
"answer": "1 小時",
"options": [
"2 小時",
"60 分鐘",
"1 小時 30 分鐘",
"1 小時",
"1 小時 40 分鐘"
,
"6 小時"
],
"hint": "先看單位再計算。",
"exp": "答案：1 小時。60 分鐘是 1 小時，60 分鐘是 1 小時。",
"diff": 4,
"text": "60 分鐘是幾小時？"
},
{
"id": "v5q395",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小二）",
"unitId": "ma-g2-time",
"tag": "數學・時間與錢幣",
"q": "校外教學 9 時出發，11 時回到學校，經過幾小時？",
"answer": "2 小時",
"options": [
"3 小時",
"1 小時",
"9 小時",
"11 小時",
"2 小時"
,
"20 小時"
],
"hint": "先看單位再計算。",
"exp": "答案：2 小時。11－9＝2 小時。",
"diff": 5,
"text": "校外教學 9 時出發，11 時回到學校，經過幾小時？"
},
{
"id": "v5q506",
"grade": 2,
"level": 2,
"subj": "english",
"unit": "單字",
"unitId": "en-g2-vocab",
"tag": "英文・學校與家庭",
"q": "「老師」的英文是哪一個？",
"answer": "teacher",
"options": [
"teacher",
"student",
"doctor",
"farmer",
"singer"
,
"nurse"
],
"hint": "想想單字的意思。",
"exp": "答案：teacher。學校裡教我們讀書的是老師。",
"diff": 1,
"active": false,
"text": "「老師」的英文是哪一個？"
},
{
"id": "v5q507",
"grade": 2,
"level": 2,
"subj": "english",
"unit": "單字",
"unitId": "en-g2-vocab",
"tag": "英文・學校與家庭",
"q": "「教室」的英文是哪一個？",
"answer": "classroom",
"options": [
"bedroom",
"classroom",
"kitchen",
"bathroom",
"library"
,
"living room"
],
"hint": "想想單字的意思。",
"exp": "答案：classroom。上課的地方是教室。",
"diff": 2,
"active": false,
"text": "「教室」的英文是哪一個？"
},
{
"id": "v5q508",
"grade": 2,
"level": 2,
"subj": "english",
"unit": "單字",
"unitId": "en-g2-vocab",
"tag": "英文・學校與家庭",
"q": "「書包」的英文是哪一個？",
"answer": "school bag",
"options": [
"pencil box",
"lunch box",
"school bag",
"toy box",
"notebook"
,
"paper bag"
],
"hint": "想想單字的意思。",
"exp": "答案：school bag。裝課本的包包是書包。",
"diff": 1,
"active": false,
"text": "「書包」的英文是哪一個？"
},
{
"id": "v5q509",
"grade": 2,
"level": 2,
"subj": "english",
"unit": "單字",
"unitId": "en-g2-vocab",
"tag": "英文・學校與家庭",
"q": "「媽媽」的英文是哪一個？",
"answer": "mother",
"options": [
"father",
"sister",
"brother",
"mother",
"aunt"
,
"grandma"
],
"hint": "想想單字的意思。",
"exp": "答案：mother。mother 是媽媽。",
"diff": 2,
"active": false,
"text": "「媽媽」的英文是哪一個？"
},
{
"id": "v5q510",
"grade": 2,
"level": 2,
"subj": "english",
"unit": "單字",
"unitId": "en-g2-vocab",
"tag": "英文・學校與家庭",
"q": "「弟弟」的英文是哪一個？",
"answer": "brother",
"options": [
"sister",
"mother",
"father",
"uncle",
"brother"
,
"cousin"
],
"hint": "想想單字的意思。",
"exp": "答案：brother。brother 是兄弟。",
"diff": 1,
"active": false,
"text": "「弟弟」的英文是哪一個？"
},
{
"id": "v5q511",
"grade": 2,
"level": 2,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・學校與家庭",
"q": "This is my ___.（這是我的姐姐）",
"answer": "sister",
"options": [
"sister",
"brother",
"father",
"teacher",
"cousin"
,
"mother"
],
"hint": "想想單字的意思。",
"exp": "答案：sister。sister 是姐妹。",
"diff": 2,
"active": false,
"text": "This is my ___.（這是我的姐姐）"
},
{
"id": "v5q512",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・學校與家庭",
"q": "I have a ___.（我有一枝鉛筆）",
"answer": "pencil",
"options": [
"book",
"pencil",
"bag",
"chair",
"ruler"
,
"eraser"
],
"hint": "想想單字的意思。",
"exp": "答案：pencil。pencil 是鉛筆。",
"diff": 3,
"active": false,
"text": "I have a ___.（我有一枝鉛筆）"
},
{
"id": "v5q513",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "be 動詞與代名詞（小二）",
"unitId": "en-g2-be",
"tag": "英文・學校與家庭",
"q": "___ is my teacher.（她是我的老師）",
"answer": "She",
"options": [
"He",
"It",
"She",
"They",
"We"
,
"I"
],
"hint": "想想單字的意思。",
"exp": "答案：She。女生用 She。",
"diff": 3,
"active": false,
"text": "___ is my teacher.（她是我的老師）"
},
{
"id": "v5q514",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "be 動詞與代名詞（小二）",
"unitId": "en-g2-be",
"tag": "英文・學校與家庭",
"q": "___ are my friends.（他們是我的朋友）",
"answer": "They",
"options": [
"He",
"She",
"It",
"They",
"I"
,
"Them"
],
"hint": "想想單字的意思。",
"exp": "答案：They。很多人用 They。",
"diff": 3,
"active": false,
"text": "___ are my friends.（他們是我的朋友）"
},
{
"id": "v5q515",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "單字",
"unitId": "en-g2-vocab",
"tag": "英文・學校與家庭",
"q": "Where is my ___?（我的橡皮擦在哪裡？）",
"answer": "eraser",
"options": [
"ruler",
"book",
"desk",
"pen",
"eraser"
,
"chair"
],
"hint": "想想單字的意思。",
"exp": "答案：eraser。eraser 是橡皮擦。",
"diff": 3,
"active": false,
"text": "Where is my ___?（我的橡皮擦在哪裡？）"
},
{
"id": "v5q516",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "單字",
"unitId": "en-g2-vocab",
"tag": "英文・學校與家庭",
"q": "「圖書館」的英文是哪一個？",
"answer": "library",
"options": [
"library",
"classroom",
"office",
"playground",
"hospital"
,
"kitchen"
],
"hint": "想想單字的意思。",
"exp": "答案：library。借書的地方是圖書館。",
"diff": 3,
"active": false,
"text": "「圖書館」的英文是哪一個？"
},
{
"id": "v5q517",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・學校與家庭",
"q": "My father is a ___.（我爸爸是醫生）",
"answer": "doctor",
"options": [
"teacher",
"doctor",
"farmer",
"singer",
"driver"
,
"cook"
],
"hint": "想想單字的意思。",
"exp": "答案：doctor。doctor 是醫生。",
"diff": 3,
"active": false,
"text": "My father is a ___.（我爸爸是醫生）"
},
{
"id": "v5q518",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "be 動詞與代名詞（小二）",
"unitId": "en-g2-be",
"tag": "英文・學校與家庭",
"q": "___ you a student?（你是學生嗎？）",
"answer": "Are",
"options": [
"Is",
"Am",
"Are",
"Do",
"Does"
,
"Be"
],
"hint": "想想單字的意思。",
"exp": "答案：Are。you 搭配 Are。",
"diff": 4,
"active": false,
"text": "___ you a student?（你是學生嗎？）"
},
{
"id": "v5q519",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "單字",
"unitId": "en-g2-vocab",
"tag": "英文・學校與家庭",
"q": "「操場」的英文是哪一個？",
"answer": "playground",
"options": [
"classroom",
"library",
"office",
"playground",
"market"
,
"kitchen"
],
"hint": "想想單字的意思。",
"exp": "答案：playground。下課玩耍的地方是操場。",
"diff": 5,
"active": false,
"text": "「操場」的英文是哪一個？"
},
{
"id": "v5q520",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・學校與家庭",
"q": "I love my ___.（我愛我的家人）",
"answer": "family",
"options": [
"school",
"class",
"friend",
"teacher",
"family"
,
"bike"
],
"hint": "想想單字的意思。",
"exp": "答案：family。family 是家人。",
"diff": 4,
"active": false,
"text": "I love my ___.（我愛我的家人）"
},
{
"id": "r12g2001",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（小種子的旅行）",
"q": "蒲公英種子最後落在哪裡？",
"answer": "一片鬆軟的泥土上",
"options": [
"小河的水面上",
"大樹的樹枝上",
"菜園的屋頂上",
"一片鬆軟的泥土上",
"農夫的帽子上"
,
"金黃色的花朵上"
],
"hint": "想想風變小時它落下處。",
"exp": "答案：一片鬆軟的泥土上。風變小後，種子落在鬆軟的泥土上，旁邊有大樹擋太陽。",
"passage": "pass-g2-11",
"passageOrder": 1,
"diff": 2,
"text": "蒲公英種子最後落在哪裡？"
},
{
"id": "r12g2002",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（小種子的旅行）",
"q": "種子喝飽雨水後，先做了什麼？",
"answer": "伸出細細的根抓緊大地",
"options": [
"伸出細細的根抓緊大地",
"馬上開出金黃色的花",
"長出兩片嫩葉",
"請蜜蜂來採蜜",
"飛回媽媽身邊"
,
"被風吹回山坡上"
],
"hint": "想想它在土裡的變化。",
"exp": "答案：伸出細細的根抓緊大地。種子先長根，春天才冒出嫩葉、開花。",
"passage": "pass-g2-11",
"passageOrder": 2,
"diff": 2,
"text": "種子喝飽雨水後，先做了什麼？"
},
{
"id": "r12g2003",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（小種子的旅行）",
"q": "這篇文章主要想告訴我們什麼？",
"answer": "找到能好好長大的地方很重要",
"options": [
"大樹可以擋太陽",
"找到能好好長大的地方很重要",
"下雨天不要出門",
"蜜蜂喜歡金黃色的花",
"風可以把種子吹得很遠"
,
"一定要飛得比別人遠"
],
"hint": "想想種子最後的想法。",
"exp": "答案：找到能好好長大的地方很重要。種子說旅行不是跑得遠，而是找到能好好長大的地方。",
"passage": "pass-g2-11",
"passageOrder": 3,
"diff": 3,
"text": "這篇文章主要想告訴我們什麼？"
},
{
"id": "r12g2004",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（雨後的蝸牛）",
"q": "小安發現蝸牛時，蝸牛正在做什麼？",
"answer": "慢慢爬過石頭",
"options": [
"爬上小安的手",
"慢慢爬過石頭",
"吃花盆裡的花",
"躲在殼裡睡覺",
"跟小安玩捉迷藏"
,
"在葉子上喝水珠"
],
"hint": "想想花圃裡的畫面。",
"exp": "答案：慢慢爬過石頭。蝸牛揹著殼，觸角一伸一縮，慢慢爬過石頭。",
"passage": "pass-g2-12",
"passageOrder": 1,
"diff": 2,
"text": "小安發現蝸牛時，蝸牛正在做什麼？"
},
{
"id": "r12g2005",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（雨後的蝸牛）",
"q": "奶奶為什麼不讓小安把蝸牛放到葉子上？",
"answer": "硬拉會讓蝸牛受傷",
"options": [
"奶奶怕蝸牛",
"蝸牛跑得太快",
"硬拉會讓蝸牛受傷",
"蝸牛不喜歡葉子",
"葉子太高搆不到"
,
"蝸牛會咬人"
],
"hint": "想想奶奶說的話。",
"exp": "答案：硬拉會讓蝸牛受傷。蝸牛身體很軟，奶奶說在旁邊看就好。",
"passage": "pass-g2-12",
"passageOrder": 2,
"diff": 2,
"text": "奶奶為什麼不讓小安把蝸牛放到葉子上？"
},
{
"id": "r12g2006",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（雨後的蝸牛）",
"q": "小安從蝸牛身上學到什麼？",
"answer": "不放棄就能到想去的地方",
"options": [
"走路要慢慢走",
"畫圖要把殼畫大",
"不放棄就能到想去的地方",
"下雨後要去花圃",
"觸角可以探路"
,
"要跑得比別人快"
],
"hint": "想想小安心裡的話。",
"exp": "答案：不放棄就能到想去的地方。蝸牛爬得慢卻不停，最後吃到嫩葉。",
"passage": "pass-g2-12",
"passageOrder": 3,
"diff": 3,
"text": "小安從蝸牛身上學到什麼？"
},
{
"id": "r12g2007",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（阿嬤的菜園）",
"q": "阿嬤的菜園裡種了哪些菜？",
"answer": "空心菜、地瓜葉和番茄",
"options": [
"高麗菜、蘿蔔和蔥",
"西瓜、芒果和香蕉",
"白菜、芹菜和韭菜",
"空心菜、地瓜葉和番茄",
"玉米、花生和地瓜"
,
"空心菜、蔥和番茄"
],
"hint": "想想文章開頭。",
"exp": "答案：空心菜、地瓜葉和番茄。",
"passage": "pass-g2-13",
"passageOrder": 1,
"diff": 2,
"text": "阿嬤的菜園裡種了哪些菜？"
},
{
"id": "r12g2008",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（阿嬤的菜園）",
"q": "阿嬤為什麼不噴藥趕走蟲？",
"answer": "蟲也是小生命，沒藥的菜吃起來安心",
"options": [
"蟲會幫忙澆水",
"阿嬤不會噴藥",
"蟲也是小生命，沒藥的菜吃起來安心",
"噴藥太貴了",
"鄰居不喜歡藥味"
,
"蟲會自己飛走"
],
"hint": "想想阿嬤的回答。",
"exp": "答案：蟲也是小生命，沒藥的菜吃起來安心。阿嬤寧可多花時間照顧。",
"passage": "pass-g2-13",
"passageOrder": 2,
"diff": 2,
"text": "阿嬤為什麼不噴藥趕走蟲？"
},
{
"id": "r12g2009",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（阿嬤的菜園）",
"q": "番茄紅了以後，阿嬤怎麼做？",
"answer": "切成四份和鄰居分享",
"options": [
"留給小庭一個人吃",
"做成番茄醬",
"全部賣到市場",
"送給農夫伯伯",
"切成四份和鄰居分享"
,
"放進冰箱留到晚餐"
],
"hint": "想想鄰居送來什麼。",
"exp": "答案：切成四份和鄰居分享。鄰居也送來自己種的蔥。",
"passage": "pass-g2-13",
"passageOrder": 3,
"diff": 2,
"text": "番茄紅了以後，阿嬤怎麼做？"
},
{
"id": "r12g2010",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（迷路的小狗）",
"q": "小黃狗為什麼會迷路？",
"answer": "被鞭炮聲嚇到掙脫繩子",
"options": [
"牠自己跑去公園玩",
"牠追蝴蝶跑太遠",
"項圈斷掉了",
"主人不要牠了",
"被鞭炮聲嚇到掙脫繩子"
,
"被大雨淋濕找不到路"
],
"hint": "想想姐姐說的話。",
"exp": "答案：被鞭炮聲嚇到掙脫繩子。布丁受驚跑掉，姐姐找了好久。",
"passage": "pass-g2-14",
"passageOrder": 1,
"diff": 2,
"text": "小黃狗為什麼會迷路？"
},
{
"id": "r12g2011",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（迷路的小狗）",
"q": "阿哲一開始怎麼幫助小狗？",
"answer": "倒水給牠喝，讓牠不發抖",
"options": [
"餵牠吃餅乾",
"拉著項圈找主人",
"馬上抱起牠回家",
"倒水給牠喝，讓牠不發抖",
"大聲喊主人"
,
"用外套把牠包起來"
],
"hint": "想想阿哲先做的事。",
"exp": "答案：倒水給牠喝，讓牠不發抖。阿哲先蹲下來倒水，沒有馬上抱牠。",
"passage": "pass-g2-14",
"passageOrder": 2,
"diff": 2,
"text": "阿哲一開始怎麼幫助小狗？"
},
{
"id": "r12g2012",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（迷路的小狗）",
"q": "姐姐提醒大家帶小狗出門要注意什麼？",
"answer": "牽好繩子，項圈寫聯絡電話",
"options": [
"不要放鞭炮",
"要幫小狗洗澡",
"牽好繩子，項圈寫聯絡電話",
"要帶水壺",
"不要去公園"
,
"要幫小狗穿衣服"
],
"hint": "想想姐姐的提醒。",
"exp": "答案：牽好繩子，項圈寫聯絡電話。這樣小狗走失也找得回來。",
"passage": "pass-g2-14",
"passageOrder": 3,
"diff": 3,
"text": "姐姐提醒大家帶小狗出門要注意什麼？"
},
{
"id": "r12g2013",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（星星郵局）",
"q": "小月寫信給表哥時，忘了寫什麼？",
"answer": "地址",
"options": [
"自己的名字",
"日期",
"郵票",
"表哥的名字",
"地址"
,
"信封上的圖畫"
],
"hint": "想想信封上少了什麼。",
"exp": "答案：地址。信封只寫「海邊的表哥收」，沒有地址。",
"passage": "pass-g2-15",
"passageOrder": 1,
"diff": 2,
"text": "小月寫信給表哥時，忘了寫什麼？"
},
{
"id": "r12g2014",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（星星郵局）",
"q": "郵差阿伯怎麼把信送到？",
"answer": "打電話請海邊郵局同事幫忙",
"options": [
"把信退回去",
"自己騎車到海邊",
"等表哥來山上",
"打電話請海邊郵局同事幫忙",
"請小月重寫一封"
,
"請表哥到山上郵局拿信"
],
"hint": "想想阿伯想起的事。",
"exp": "答案：打電話請海邊郵局同事幫忙。阿伯記得表哥住在漁港旁的藍色房子。",
"passage": "pass-g2-15",
"passageOrder": 2,
"diff": 2,
"text": "郵差阿伯怎麼把信送到？"
},
{
"id": "r12g2015",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "人物心情",
"unitId": "CHI-R-G2-01",
"tag": "國語・閱讀理解（星星郵局）",
"q": "小月收到回信後，把信貼在牆上，為什麼？",
"answer": "看著信就像聽見海的聲音",
"options": [
"表哥叫她貼的",
"要給郵差阿伯看",
"牆上太空了",
"怕信被風吹走",
"看著信就像聽見海的聲音"
,
"信封上的太陽很好看"
],
"hint": "想想文章最後一句。",
"exp": "答案：看著信就像聽見海的聲音。信封上畫著海浪，讓她想起海邊。",
"passage": "pass-g2-15",
"passageOrder": 3,
"diff": 3,
"text": "小月收到回信後，把信貼在牆上，為什麼？"
},
{
"id": "r12g2016",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：今天天氣__朗，我們去公園玩。",
"answer": "晴",
"options": [
"睛",
"情",
"清",
"晴",
"請"
,
"精"
],
"hint": "想想和天氣有關的字。",
"exp": "答案：「晴」。「晴」是天氣晴朗，部首是日，和太陽有關。",
"diff": 4,
"text": "選出正確的字填入空格：今天天氣__朗，我們去公園玩。"
},
{
"id": "r12g2018",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：小河的水很__澈，可以看見魚。",
"answer": "清",
"options": [
"晴",
"情",
"睛",
"請",
"清"
,
"精"
],
"hint": "想想和水有關的字。",
"exp": "答案：「清」。「清澈」的清是水部，形容水乾淨透明。",
"diff": 2,
"text": "選出正確的字填入空格：小河的水很__澈，可以看見魚。"
},
{
"id": "r12g2020",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・量詞",
"q": "選出正確的字填入空格：媽媽買了一__新鞋給我。",
"answer": "雙",
"options": [
"條",
"隻",
"雙",
"張",
"個"
,
"件"
],
"hint": "想想鞋子的量詞。",
"exp": "答案：「雙」。鞋子一雙，量詞用「雙」。",
"diff": 4,
"text": "選出正確的字填入空格：媽媽買了一__新鞋給我。"
},
{
"id": "r12g2021",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：他把功課寫完__去玩。",
"answer": "才",
"options": [
"裁",
"財",
"材",
"栽",
"才"
,
"存"
],
"hint": "想想先後順序。",
"exp": "答案：「才」。寫完功課「才」去玩，表示先做完一件事。",
"diff": 2,
"text": "選出正確的字填入空格：他把功課寫完__去玩。"
},
{
"id": "r12g2023",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：我__歡吃蘋果。",
"answer": "喜",
"options": [
"希",
"嬉",
"稀",
"嘻",
"喜"
,
"禧"
],
"hint": "想想喜歡的喜。",
"exp": "答案：「喜」。「喜歡」的喜，不要寫成希望的希。",
"diff": 2,
"text": "選出正確的字填入空格：我__歡吃蘋果。"
},
{
"id": "r12g2025",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：這條路很__，車子開不過去。",
"answer": "窄",
"options": [
"容",
"客",
"窖",
"寬",
"窄"
,
"作"
],
"hint": "想想路的寬窄。",
"exp": "答案：「窄」。路很「窄」，車子開不過去。",
"diff": 3,
"text": "選出正確的字填入空格：這條路很__，車子開不過去。"
},
{
"id": "r12g2027",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：奶奶__了一個故事給我聽。",
"answer": "講",
"options": [
"溝",
"媾",
"構",
"購",
"講"
,
"請"
],
"hint": "想想說故事的講。",
"exp": "答案：「講」。「講故事」的講是言部。",
"diff": 2,
"text": "選出正確的字填入空格：奶奶__了一個故事給我聽。"
},
{
"id": "r12g2028",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：我們在教室裡__書。",
"answer": "讀",
"options": [
"實",
"讀",
"買",
"賣",
"續"
,
"讚"
],
"hint": "想想讀書的讀。",
"exp": "答案：「讀」。「讀書」的讀是言部。",
"diff": 4,
"text": "選出正確的字填入空格：我們在教室裡__書。"
},
{
"id": "r12g2030",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：他__起頭看星星。",
"answer": "抬",
"options": [
"抬",
"台",
"始",
"胎",
"治"
,
"冶"
],
"hint": "想想抬頭的抬。",
"exp": "答案：「抬」。「抬頭」的抬是手部，把頭舉起來。",
"diff": 2,
"text": "選出正確的字填入空格：他__起頭看星星。"
},
{
"id": "r12g2032",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：我__了三本書給圖書館。",
"answer": "還",
"options": [
"環",
"遠",
"圓",
"園",
"還"
,
"壞"
],
"hint": "想想歸還的意思。",
"exp": "答案：「還」。「還書」是把書歸還，讀ㄏㄨㄢˊ。",
"diff": 4,
"text": "選出正確的字填入空格：我__了三本書給圖書館。"
},
{
"id": "r12g2034",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：這是我的__位。",
"answer": "座",
"options": [
"座",
"作",
"做",
"坐",
"左"
,
"佐"
],
"hint": "想想座位的座。",
"exp": "答案：「座」。「座位」是名詞，指坐的地方。",
"diff": 3,
"text": "選出正確的字填入空格：這是我的__位。"
},
{
"id": "r12g2035",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：媽媽__飯給我們吃。",
"answer": "煮",
"options": [
"都",
"者",
"著",
"豬",
"煮"
,
"諸"
],
"hint": "想想煮飯的煮。",
"exp": "答案：「煮」。「煮飯」的煮下面有火。",
"diff": 2,
"text": "選出正確的字填入空格：媽媽__飯給我們吃。"
},
{
"id": "r12g2037",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：小鳥在樹上__歌。",
"answer": "唱",
"options": [
"猖",
"娼",
"唱",
"昌",
"倡"
,
"晶"
],
"hint": "想想唱歌的唱。",
"exp": "答案：「唱」。「唱歌」的唱是口部。",
"diff": 3,
"text": "選出正確的字填入空格：小鳥在樹上__歌。"
},
{
"id": "r12g2039",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "形近字",
"unitId": "CHI-W-G2-01",
"tag": "國語・形近字",
"q": "選出正確的字填入空格：他把玩具__好，才去睡覺。",
"answer": "收",
"options": [
"故",
"改",
"收",
"牧",
"攻"
,
"敗"
],
"hint": "想想收拾的意思。",
"exp": "答案：「收」。把玩具「收」好，就是收拾整齊。",
"diff": 2,
"text": "選出正確的字填入空格：他把玩具__好，才去睡覺。"
},
{
"id": "r12g2040",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「銀行」的「行」讀音是哪一個？",
"answer": "ㄏㄤˊ",
"options": [
"ㄒㄧㄥ",
"ㄏㄥˊ",
"ㄏㄤˊ",
"ㄏㄤ",
"ㄒㄧㄥˊ"
,
"ㄏㄤˇ"
],
"hint": "想想銀行的行。",
"exp": "答案：ㄏㄤˊ。「銀行」的行讀ㄏㄤˊ，指金融機構。",
"diff": 4,
"text": "「銀行」的「行」讀音是哪一個？"
},
{
"id": "r12g2042",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「音樂」的「樂」讀音是哪一個？",
"answer": "ㄩㄝˋ",
"options": [
"ㄩㄝˋ",
"ㄌㄜ",
"ㄩㄝ",
"ㄌㄜˋ",
"ㄧㄠˋ"
,
"ㄩㄝˊ"
],
"hint": "想想音樂的樂。",
"exp": "答案：ㄩㄝˋ。「音樂」的樂讀ㄩㄝˋ。",
"diff": 3,
"text": "「音樂」的「樂」讀音是哪一個？"
},
{
"id": "r12g2043",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「快樂」的「樂」讀音是哪一個？",
"answer": "ㄌㄜˋ",
"options": [
"ㄌㄜ",
"ㄧㄠˋ",
"ㄌㄜˋ",
"ㄩㄝ",
"ㄩㄝˋ"
,
"ㄌㄜˊ"
],
"hint": "想想快樂的樂。",
"exp": "答案：ㄌㄜˋ。「快樂」的樂讀ㄌㄜˋ。",
"diff": 4,
"text": "「快樂」的「樂」讀音是哪一個？"
},
{
"id": "r12g2045",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「很長」的「長」讀音是哪一個？",
"answer": "ㄔㄤˊ",
"options": [
"ㄔㄤˊ",
"ㄔㄤ",
"ㄔㄤˇ",
"ㄓㄤˇ",
"ㄓㄤˋ"
,
"ㄔㄤˋ"
],
"hint": "想想長度的長。",
"exp": "答案：ㄔㄤˊ。「很長」的長讀ㄔㄤˊ，指長度。",
"diff": 3,
"text": "「很長」的「長」讀音是哪一個？"
},
{
"id": "r12g2047",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「重複」的「重」讀音是哪一個？",
"answer": "ㄔㄨㄥˊ",
"options": [
"ㄔㄨㄥˇ",
"ㄓㄨㄥˋ",
"ㄔㄨㄥˊ",
"ㄓㄨㄥ",
"ㄔㄨㄥ"
,
"ㄔㄨㄥˋ"
],
"hint": "想想再一次的意思。",
"exp": "答案：ㄔㄨㄥˊ。「重複」的重讀ㄔㄨㄥˊ，指再一次。",
"diff": 3,
"text": "「重複」的「重」讀音是哪一個？"
},
{
"id": "r12g2049",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「覺得」的「覺」讀音是哪一個？",
"answer": "ㄐㄩㄝˊ",
"options": [
"ㄐㄩㄝ",
"ㄐㄩㄝˇ",
"ㄐㄧㄠ",
"ㄐㄧㄠˋ",
"ㄐㄩㄝˊ"
,
"ㄐㄩㄝˋ"
],
"hint": "想想感覺的覺。",
"exp": "答案：ㄐㄩㄝˊ。「覺得」的覺讀ㄐㄩㄝˊ。",
"diff": 4,
"text": "「覺得」的「覺」讀音是哪一個？"
},
{
"id": "r12g2050",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「還是」的「還」讀音是哪一個？",
"answer": "ㄏㄞˊ",
"options": [
"ㄏㄞˊ",
"ㄏㄞ",
"ㄏㄞˇ",
"ㄏㄨㄢ",
"ㄏㄨㄢˊ"
,
"ㄏㄞˋ"
],
"hint": "想想還是的還。",
"exp": "答案：ㄏㄞˊ。「還是」的還讀ㄏㄞˊ。",
"diff": 3,
"text": "「還是」的「還」讀音是哪一個？"
},
{
"id": "r12g2052",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「乾淨」的「乾」讀音是哪一個？",
"answer": "ㄍㄢ",
"options": [
"ㄑㄧㄢ",
"ㄑㄧㄢˊ",
"ㄍㄢˇ",
"ㄍㄢˋ",
"ㄍㄢ"
,
"ㄍㄢˊ"
],
"hint": "想想乾淨的乾。",
"exp": "答案：ㄍㄢ。「乾淨」的乾讀ㄍㄢ。",
"diff": 4,
"text": "「乾淨」的「乾」讀音是哪一個？"
},
{
"id": "r12g2054",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「方便」的「便」讀音是哪一個？",
"answer": "ㄅㄧㄢˋ",
"options": [
"ㄆㄧㄢ",
"ㄆㄧㄢˊ",
"ㄅㄧㄢ",
"ㄅㄧㄢˇ",
"ㄅㄧㄢˋ"
,
"ㄅㄧㄢˊ"
],
"hint": "想想方便的便。",
"exp": "答案：ㄅㄧㄢˋ。「方便」的便讀ㄅㄧㄢˋ。",
"diff": 3,
"text": "「方便」的「便」讀音是哪一個？"
},
{
"id": "r12g2056",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「參加」的「參」讀音是哪一個？",
"answer": "ㄘㄢ",
"options": [
"ㄘㄣ",
"ㄕㄢ",
"ㄘㄢ",
"ㄘㄢˋ",
"ㄕㄣ"
,
"ㄘㄢˇ"
],
"hint": "想想參加的參。",
"exp": "答案：ㄘㄢ。「參加」的參讀ㄘㄢ。",
"diff": 3,
"text": "「參加」的「參」讀音是哪一個？"
},
{
"id": "r12g2057",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「人參」的「參」讀音是哪一個？",
"answer": "ㄕㄣ",
"options": [
"ㄕㄣ",
"ㄕㄣˇ",
"ㄘㄣ",
"ㄘㄢ",
"ㄕㄣˋ"
,
"ㄕㄣˊ"
],
"hint": "想想藥材人參。",
"exp": "答案：ㄕㄣ。「人參」的參讀ㄕㄣ。",
"diff": 3,
"text": "「人參」的「參」讀音是哪一個？"
},
{
"id": "r12g2059",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "多音字",
"unitId": "CHI-W-G2-02",
"tag": "國語・多音字",
"q": "「都是」的「都」讀音是哪一個？",
"answer": "ㄉㄡ",
"options": [
"ㄉㄡˇ",
"ㄉㄨˋ",
"ㄉㄨ",
"ㄉㄡˋ",
"ㄉㄡ"
,
"ㄉㄨˊ"
],
"hint": "想想全部的意思。",
"exp": "答案：ㄉㄡ。「都是」的都讀ㄉㄡ，指全部。",
"diff": 3,
"text": "「都是」的「都」讀音是哪一個？"
},
{
"id": "r12g2060",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "「高興」的近義詞是哪一個？",
"answer": "開心",
"options": [
"生氣",
"無聊",
"難過",
"害怕",
"開心"
,
"失望"
],
"hint": "想想心情好的詞。",
"exp": "答案：開心。「高興」和「開心」意思相近。",
"diff": 3,
"text": "「高興」的近義詞是哪一個？"
},
{
"id": "r12g2062",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "「立刻」的近義詞是哪一個？",
"answer": "馬上",
"options": [
"常常",
"慢慢",
"昨天",
"馬上",
"以後"
,
"偶爾"
],
"hint": "想想馬上的意思。",
"exp": "答案：馬上。「立刻」就是「馬上」。",
"diff": 2,
"text": "「立刻」的近義詞是哪一個？"
},
{
"id": "r12g2064",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "「幫助」的近義詞是哪一個？",
"answer": "協助",
"options": [
"忘記",
"阻擋",
"離開",
"欺負",
"協助"
,
"破壞"
],
"hint": "想想幫忙的詞。",
"exp": "答案：協助。「幫助」和「協助」意思相近。",
"diff": 2,
"text": "「幫助」的近義詞是哪一個？"
},
{
"id": "r12g2065",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "「安靜」的近義詞是哪一個？",
"answer": "寧靜",
"options": [
"吵鬧",
"忙碌",
"熱鬧",
"寧靜",
"大聲"
,
"活潑"
],
"hint": "想想沒有聲音。",
"exp": "答案：寧靜。「安靜」和「寧靜」意思相近。",
"diff": 2,
"text": "「安靜」的近義詞是哪一個？"
},
{
"id": "r12g2067",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "「常常」的近義詞是哪一個？",
"answer": "經常",
"options": [
"偶爾",
"剛剛",
"從不",
"很少",
"經常"
,
"有時"
],
"hint": "想想次數很多。",
"exp": "答案：經常。「常常」就是「經常」。",
"diff": 2,
"text": "「常常」的近義詞是哪一個？"
},
{
"id": "r12g2069",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "「朋友」的近義詞是哪一個？",
"answer": "夥伴",
"options": [
"鄰居",
"老師",
"夥伴",
"陌生人",
"敵人"
,
"對手"
],
"hint": "想想一起玩的人。",
"exp": "答案：夥伴。「朋友」和「夥伴」意思相近。",
"diff": 3,
"text": "「朋友」的近義詞是哪一個？"
},
{
"id": "r12g2071",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "「大」的反義詞是哪一個？",
"answer": "小",
"options": [
"高",
"寬",
"長",
"多",
"小"
,
"粗"
],
"hint": "想想大小相反。",
"exp": "答案：小。「大」的相反是「小」。",
"diff": 2,
"text": "「大」的反義詞是哪一個？"
},
{
"id": "r12g2072",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "「快」的反義詞是哪一個？",
"answer": "慢",
"options": [
"慢",
"先",
"急",
"早",
"速"
,
"高"
],
"hint": "想想速度相反。",
"exp": "答案：慢。「快」的相反是「慢」。",
"diff": 3,
"text": "「快」的反義詞是哪一個？"
},
{
"id": "r12g2074",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "「熱」的反義詞是哪一個？",
"answer": "冷",
"options": [
"溫",
"冷",
"暖",
"燙",
"涼快"
,
"炎"
],
"hint": "想想溫度相反。",
"exp": "答案：冷。「熱」的相反是「冷」。",
"diff": 2,
"text": "「熱」的反義詞是哪一個？"
},
{
"id": "r12g2076",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "「多」的反義詞是哪一個？",
"answer": "少",
"options": [
"滿",
"大",
"夠",
"少",
"足"
,
"全"
],
"hint": "想想數量相反。",
"exp": "答案：少。「多」的相反是「少」。",
"diff": 2,
"text": "「多」的反義詞是哪一個？"
},
{
"id": "r12g2078",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "「進」的反義詞是哪一個？",
"answer": "出",
"options": [
"入",
"到",
"來",
"出",
"往"
,
"前"
],
"hint": "想想進出相反。",
"exp": "答案：出。「進」的相反是「出」。",
"diff": 3,
"text": "「進」的反義詞是哪一個？"
},
{
"id": "r12g2079",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "「笑」的反義詞是哪一個？",
"answer": "哭",
"options": [
"哭",
"歡",
"鬧",
"喜",
"樂"
,
"唱"
],
"hint": "想想表情相反。",
"exp": "答案：哭。「笑」的相反是「哭」。",
"diff": 2,
"text": "「笑」的反義詞是哪一個？"
},
{
"id": "r12g2081",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "「安全」的反義詞是哪一個？",
"answer": "危險",
"options": [
"危險",
"放心",
"保護",
"穩固",
"平安"
,
"安穩"
],
"hint": "想想相反的狀況。",
"exp": "答案：危險。「安全」的相反是「危險」。",
"diff": 3,
"text": "「安全」的反義詞是哪一個？"
},
{
"id": "r12g2083",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "近反義詞",
"unitId": "CHI-W-G2-03",
"tag": "國語・近反義詞",
"q": "「開始」的反義詞是哪一個？",
"answer": "結束",
"options": [
"結束",
"出發",
"準備",
"進行",
"繼續"
,
"展開"
],
"hint": "想想起訖相反。",
"exp": "答案：結束。「開始」的相反是「結束」。",
"diff": 2,
"text": "「開始」的反義詞是哪一個？"
},
{
"id": "r12g2084",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "哪一句的標點最正確？",
"answer": "你吃飯了嗎？",
"options": [
"你吃飯了嗎。",
"你，吃飯了嗎",
"你吃飯了嗎、",
"你吃飯了嗎；",
"你吃飯了嗎？"
,
"你吃飯了嗎："
],
"hint": "想想問句的結尾。",
"exp": "答案：你吃飯了嗎？。問句結尾要用問號「？」。",
"diff": 4,
"text": "哪一句的標點最正確？"
},
{
"id": "r12g2086",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "「媽媽說：『快去洗手。』」這句用了哪種標點？",
"answer": "引號",
"options": [
"引號",
"括號",
"刪節號",
"書名號",
"破折號"
,
"頓號"
],
"hint": "想想說話內容的標記。",
"exp": "答案：引號。引用說話內容用引號「『』」。",
"diff": 2,
"text": "「媽媽說：『快去洗手。』」這句用了哪種標點？"
},
{
"id": "r12g2088",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "一句話說完，要用什麼標點？",
"answer": "句號",
"options": [
"逗號",
"句號",
"頓號",
"冒號",
"引號"
,
"括號"
],
"hint": "想想句子的結尾。",
"exp": "答案：句號。一句話說完用句號「。」。",
"diff": 4,
"text": "一句話說完，要用什麼標點？"
},
{
"id": "r12g2090",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "「這是誰的書包__」空格應填什麼？",
"answer": "？",
"options": [
"。",
"？",
"：",
"；",
"、"
,
"，"
],
"hint": "想想這句在問問題。",
"exp": "答案：？。這是問句，結尾用問號。",
"diff": 3,
"text": "「這是誰的書包__」空格應填什麼？"
},
{
"id": "r12g2092",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "書名《小王子》用了哪種標點？",
"answer": "書名號",
"options": [
"逗號",
"頓號",
"書名號",
"引號",
"括號"
,
"冒號"
],
"hint": "想想書名的標記。",
"exp": "答案：書名號。書名用書名號《》。",
"diff": 4,
"text": "書名《小王子》用了哪種標點？"
},
{
"id": "r12g2093",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "哪一個句子的標點沒有錯誤？",
"answer": "老師問：「誰要回答？」",
"options": [
"老師問、誰要回答、",
"老師問誰要回答",
"老師問；誰要回答；",
"老師問：「誰要回答？」",
"老師問。誰要回答。"
,
"老師問！「誰要回答？」"
],
"hint": "想想說話前的標點。",
"exp": "答案：老師問：「誰要回答？」。說話內容前用冒號，內容用引號。",
"diff": 3,
"text": "哪一個句子的標點沒有錯誤？"
},
{
"id": "r12g2095",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "哪一句是問句？",
"answer": "你明天要去哪裡？",
"options": [
"我明天去公園。",
"哇，好漂亮！",
"請坐下。",
"我喜歡畫畫。",
"你明天要去哪裡？"
,
"我知道你明天要去哪裡。"
],
"hint": "想想哪句在問問題。",
"exp": "答案：你明天要去哪裡？。「你明天要去哪裡？」是問句。",
"diff": 2,
"text": "哪一句是問句？"
},
{
"id": "r12g2097",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "「下雨了__我們快回家吧！」空格應填什麼？",
"answer": "，",
"options": [
"：",
"。",
"？",
"、",
"，"
,
"；"
],
"hint": "想想句子中間停頓。",
"exp": "答案：，。句子中間停頓用逗號。",
"diff": 2,
"text": "「下雨了__我們快回家吧！」空格應填什麼？"
},
{
"id": "r12g2099",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "標點",
"unitId": "CHI-S-G2-01",
"tag": "國語・標點",
"q": "標點正確的是哪一句？",
"answer": "爸爸、媽媽和我一起去爬山。",
"options": [
"爸爸、媽媽和我一起去爬山",
"爸爸。媽媽和我一起去爬山？",
"爸爸媽媽和我一起去爬山！",
"爸爸；媽媽和我一起去爬山、",
"爸爸、媽媽和我一起去爬山。"
,
"爸爸、媽媽和我一起去爬山："
],
"hint": "想想並列的人。",
"exp": "答案：爸爸、媽媽和我一起去爬山。。並列的人名之間用頓號，結尾句號。",
"diff": 3,
"text": "標點正確的是哪一句？"
},
{
"id": "r12g2100",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "選出正確的關聯詞：__下雨，__我們取消了戶外教學。",
"answer": "因為……所以",
"options": [
"不但……而且",
"如果……就",
"一邊……一邊",
"雖然……但是",
"因為……所以"
,
"越……越"
],
"hint": "想想原因和結果。",
"exp": "答案：因為……所以。下雨是原因，取消是結果，用「因為……所以」。",
"diff": 3,
"text": "選出正確的關聯詞：__下雨，__我們取消了戶外教學。"
},
{
"id": "r12g2102",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "選出正確的關聯詞：__今天很冷，__他還是去跑步。",
"answer": "雖然……但是",
"options": [
"如果……就",
"越……越",
"因為……所以",
"雖然……但是",
"不但……而且"
,
"一邊……一邊"
],
"hint": "想想轉折的意思。",
"exp": "答案：雖然……但是。天冷卻去跑步是轉折，用「雖然……但是」。",
"diff": 3,
"text": "選出正確的關聯詞：__今天很冷，__他還是去跑步。"
},
{
"id": "r12g2104",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "選出正確的關聯詞：他__會唱歌，__會跳舞。",
"answer": "不但……而且",
"options": [
"因為……所以",
"雖然……但是",
"如果……就",
"先……再",
"不但……而且"
,
"無論……都"
],
"hint": "想想兩種本領。",
"exp": "答案：不但……而且。兩種本領都具備，用「不但……而且」。",
"diff": 3,
"text": "選出正確的關聯詞：他__會唱歌，__會跳舞。"
},
{
"id": "r12g2106",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "選出正確的關聯詞：__洗手，__吃飯。",
"answer": "先……再",
"options": [
"不但……而且",
"雖然……但是",
"一邊……一邊",
"先……再",
"因為……所以"
,
"越……越"
],
"hint": "想想先後順序。",
"exp": "答案：先……再。有先後順序，用「先……再」。",
"diff": 3,
"text": "選出正確的關聯詞：__洗手，__吃飯。"
},
{
"id": "r12g2108",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "選出正確的關聯詞：__你認真練習，__一定會進步。",
"answer": "只要……就",
"options": [
"一邊……一邊",
"先……再",
"越……越",
"只要……就",
"雖然……但是"
,
"無論……都"
],
"hint": "想想條件和結果。",
"exp": "答案：只要……就。只要認真就會進步，用「只要……就」。",
"diff": 3,
"text": "選出正確的關聯詞：__你認真練習，__一定會進步。"
},
{
"id": "r12g2109",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "選出正確的關聯詞：__生病了，__他還是來上學。",
"answer": "雖然……但是",
"options": [
"因為……所以",
"如果……就",
"先……再",
"不但……而且",
"雖然……但是"
,
"一邊……一邊"
],
"hint": "想想轉折的意思。",
"exp": "答案：雖然……但是。生病卻來上學是轉折，用「雖然……但是」。",
"diff": 4,
"text": "選出正確的關聯詞：__生病了，__他還是來上學。"
},
{
"id": "r12g2111",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "選出正確的關聯詞：他__跑步，__唱歌，心情很好。",
"answer": "一邊……一邊",
"options": [
"雖然……但是",
"如果……就",
"先……再",
"一邊……一邊",
"因為……所以"
,
"無論……都"
],
"hint": "想想同時做兩件事。",
"exp": "答案：一邊……一邊。同時跑步和唱歌，用「一邊……一邊」。",
"diff": 4,
"text": "選出正確的關聯詞：他__跑步，__唱歌，心情很好。"
},
{
"id": "r12g2113",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "選出正確的關聯詞：這本書__有趣，__可以學到知識。",
"answer": "不但……而且",
"options": [
"因為……所以",
"先……再",
"不但……而且",
"如果……就",
"一邊……一邊"
,
"雖然……但是"
],
"hint": "想想兩個優點。",
"exp": "答案：不但……而且。有趣又學知識，用「不但……而且」。",
"diff": 4,
"text": "選出正確的關聯詞：這本書__有趣，__可以學到知識。"
},
{
"id": "r12g2115",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "選出正確的關聯詞：他__練習，__熟練。",
"answer": "越……越",
"options": [
"雖然……但是",
"越……越",
"如果……就",
"因為……所以",
"先……再"
,
"一邊……一邊"
],
"hint": "想想程度加深。",
"exp": "答案：越……越。越練習越熟練，用「越……越」。",
"diff": 4,
"text": "選出正確的關聯詞：他__練習，__熟練。"
},
{
"id": "r12g2117",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "關聯詞",
"unitId": "CHI-S-G2-02",
"tag": "國語・關聯詞",
"q": "選出正確的關聯詞：__這件衣服很漂亮，__太小了穿不下。",
"answer": "雖然……但是",
"options": [
"先……再",
"一邊……一邊",
"雖然……但是",
"如果……就",
"因為……所以"
,
"不但……而且"
],
"hint": "想想轉折的意思。",
"exp": "答案：雖然……但是。漂亮卻太小是轉折，用「雖然……但是」。",
"diff": 4,
"text": "選出正確的關聯詞：__這件衣服很漂亮，__太小了穿不下。"
},
{
"id": "r12g2118",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "詩句接龍＋白話",
"unitId": "CHI-P-G2-01",
"tag": "古詩・上下句配對",
"q": "「春風又綠江南岸」的下句是哪一句？",
"answer": "明月何時照我還",
"options": [
"明月幾時照我還",
"明月何時照我還",
"明月何時照我家",
"春風又綠江南邊",
"明月何時照我來"
,
"明月何時送我還"
],
"hint": "想想王安石的詩。",
"exp": "答案：明月何時照我還。下句是「明月何時照我還」，出自王安石〈泊船瓜洲〉。",
"diff": 2,
"text": "「春風又綠江南岸」的下句是哪一句？"
},
{
"id": "r12g2120",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "詩句接龍＋白話",
"unitId": "CHI-P-G2-01",
"tag": "古詩・上下句配對",
"q": "「泉眼無聲惜細流」的下句是哪一句？",
"answer": "樹陰照水愛晴柔",
"options": [
"樹陰照水愛晴柔",
"泉眼無聲惜細水",
"樹陰照水愛晴和",
"樹陰照水愛晴光",
"樹陰照水愛晴天"
,
"樹影照水愛晴柔"
],
"hint": "想想小池邊的樹陰。",
"exp": "答案：樹陰照水愛晴柔。下句是「樹陰照水愛晴柔」。",
"diff": 2,
"text": "「泉眼無聲惜細流」的下句是哪一句？"
},
{
"id": "r12g2122",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "詩句接龍＋白話",
"unitId": "CHI-P-G2-01",
"tag": "古詩・上下句配對",
"q": "「清明時節雨紛紛」的下句是哪一句？",
"answer": "路上行人欲斷魂",
"options": [
"路上行人欲斷腸",
"清明時節雨紛飛",
"路上行人欲斷心",
"路上行人欲斷魂",
"路上行人欲斷夢"
,
"路上行人欲斷魄"
],
"hint": "想想清明下雨的心情。",
"exp": "答案：路上行人欲斷魂。下句是「路上行人欲斷魂」。",
"diff": 2,
"text": "「清明時節雨紛紛」的下句是哪一句？"
},
{
"id": "r12g2123",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "詩句接龍＋白話",
"unitId": "CHI-P-G2-01",
"tag": "古詩・上下句配對",
"q": "「忽如一夜春風來」的下句是哪一句？",
"answer": "千樹萬樹梨花開",
"options": [
"千樹萬樹桃花開",
"萬樹千樹梨花開",
"千樹萬樹梅花開",
"忽如一夜春風去",
"千樹萬樹梨花開"
,
"千樹萬樹杏花開"
],
"hint": "想想雪像什麼花。",
"exp": "答案：千樹萬樹梨花開。下句是「千樹萬樹梨花開」，寫雪景像梨花盛開。",
"diff": 3,
"text": "「忽如一夜春風來」的下句是哪一句？"
},
{
"id": "r12g2125",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "詩句接龍＋白話",
"unitId": "CHI-P-G2-01",
"tag": "古詩・上下句配對",
"q": "「籬落疏疏一徑深」的下句是哪一句？",
"answer": "樹頭花落未成陰",
"options": [
"樹頭花開未成陰",
"樹頭花落未成林",
"樹頭花落未成陰",
"籬落疏疏一徑遠",
"樹頭花落已成陰"
,
"枝頭花落未成陰"
],
"hint": "想想樹頭的花。",
"exp": "答案：樹頭花落未成陰。下句是「樹頭花落未成陰」。",
"diff": 3,
"text": "「籬落疏疏一徑深」的下句是哪一句？"
},
{
"id": "r12g2127",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "詩句接龍＋白話",
"unitId": "CHI-P-G2-01",
"tag": "古詩・上下句配對",
"q": "「勝日尋芳泗水濱」的下句是哪一句？",
"answer": "無邊光景一時新",
"options": [
"勝日尋芳泗水邊",
"無邊風景一時新",
"無邊光景一時新",
"無邊光景一時明",
"無邊光景一時清"
,
"無邊春景一時新"
],
"hint": "想想春天的景色。",
"exp": "答案：無邊光景一時新。下句是「無邊光景一時新」。",
"diff": 3,
"text": "「勝日尋芳泗水濱」的下句是哪一句？"
},
{
"id": "r12g2128",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "詩句接龍＋白話",
"unitId": "CHI-P-G2-01",
"tag": "古詩・上下句配對",
"q": "「梅子金黃杏子肥」的下句是哪一句？",
"answer": "麥花雪白菜花稀",
"options": [
"麥花雪白菜花稀",
"麥花雪白稻花稀",
"麥花雪白菜花香",
"麥花雪白菜花開",
"梅子金黃杏子圓"
,
"麥花金黃菜花稀"
],
"hint": "想想初夏的田野。",
"exp": "答案：麥花雪白菜花稀。下句是「麥花雪白菜花稀」，出自范成大〈四時田園雜興〉。",
"diff": 2,
"text": "「梅子金黃杏子肥」的下句是哪一句？"
},
{
"id": "r12g2130",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "詩句接龍＋白話",
"unitId": "CHI-P-G2-01",
"tag": "古詩・上下句配對",
"q": "「接天蓮葉無窮碧」的下句是哪一句？",
"answer": "映日荷花別樣紅",
"options": [
"接天蓮葉無窮綠",
"映日蓮花別樣紅",
"映日荷花別樣紅",
"映月荷花別樣紅",
"映日荷花別樣美"
,
"映日荷花分外紅"
],
"hint": "想想荷花在太陽下。",
"exp": "答案：映日荷花別樣紅。下句是「映日荷花別樣紅」，出自楊萬里〈曉出淨慈寺送林子方〉。",
"diff": 2,
"text": "「接天蓮葉無窮碧」的下句是哪一句？"
},
{
"id": "r12g2132",
"grade": 2,
"level": 3,
"subj": "chinese",
"unit": "詩句接龍＋白話",
"unitId": "CHI-P-G2-01",
"tag": "古詩・上下句配對",
"q": "「山外青山樓外樓」的下句是哪一句？",
"answer": "西湖歌舞幾時休",
"options": [
"西湖歌舞幾時停",
"山外青山樓外山",
"西湖歌舞幾時來",
"西湖歌舞何時休",
"西湖歌舞幾時休"
,
"西湖歌聲幾時休"
],
"hint": "想想西湖的歌舞。",
"exp": "答案：西湖歌舞幾時休。下句是「西湖歌舞幾時休」，出自林升〈題臨安邸〉。",
"diff": 2,
"text": "「山外青山樓外樓」的下句是哪一句？"
},
{
"id": "r12g2133",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數加法應用",
"q": "圖書館原有386本書，又買進247本，現在共有幾本？",
"answer": "633本",
"options": [
"623本",
"533本",
"643本",
"633本",
"634本"
,
"733本"
],
"hint": "個位十位百位對齊相加。",
"exp": "答案：633本。386＋247＝633。",
"diff": 2,
"text": "圖書館原有386本書，又買進247本，現在共有幾本？"
},
{
"id": "r12g2134",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數減法應用",
"q": "計算 458－365＝？",
"answer": "93",
"options": [
"83",
"193",
"92",
"103",
"93"
,
"113"
],
"hint": "不夠減時向前一位借。",
"exp": "答案：93。458－365＝93。",
"diff": 2,
"text": "計算 458－365＝？"
},
{
"id": "r12g2136",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數減法應用",
"q": "計算 745－198＝？",
"answer": "547",
"options": [
"547",
"647",
"537",
"557",
"546"
,
"653"
],
"hint": "不夠減時向前一位借。",
"exp": "答案：547。745－198＝547。",
"diff": 2,
"text": "計算 745－198＝？"
},
{
"id": "r12g2137",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數加法應用",
"q": "倉庫有512箱餅乾，送出389箱，還剩幾箱？",
"answer": "123箱",
"options": [
"133箱",
"123箱",
"233箱",
"223箱",
"113箱"
,
"901箱"
],
"hint": "「還剩」要用減法；個位不夠減，記得向十位借 1。",
"exp": "答案：123箱。「還剩幾箱」要用減法：512－389＝123。個位、十位不夠減，要向前一位借 1 當 10。驗算：123＋389＝512。",
"diff": 2,
"text": "倉庫有512箱餅乾，送出389箱，還剩幾箱？"
},
{
"id": "r12g2139",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數加法應用",
"q": "停車場有934輛車，開走587輛，還剩幾輛？",
"answer": "347輛",
"options": [
"347輛",
"457輛",
"353輛",
"447輛",
"357輛"
,
"453輛"
],
"hint": "「還剩」要用減法；個位不夠減，記得向十位借 1。",
"exp": "答案：347輛。「還剩幾輛」要用減法：934－587＝347。個位、十位不夠減，要向前一位借 1 當 10。驗算：347＋587＝934。",
"diff": 3,
"text": "停車場有934輛車，開走587輛，還剩幾輛？"
},
{
"id": "r12g2140",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數減法應用",
"q": "果園有476棵蘋果樹，砍掉生病的328棵，還剩幾棵？",
"answer": "148棵",
"options": [
"158棵",
"248棵",
"148棵",
"138棵",
"147棵"
,
"152棵"
],
"hint": "不夠減時向前一位借。",
"exp": "答案：148棵。476－328＝148。",
"diff": 3,
"text": "果園有476棵蘋果樹，砍掉生病的328棵，還剩幾棵？"
},
{
"id": "r12g2141",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數加法應用",
"q": "小宇有658張貼紙，送給朋友479張，還剩幾張？",
"answer": "179張",
"options": [
"221張",
"189張",
"179張",
"279張",
"169張"
,
"178張"
],
"hint": "「還剩」要用減法；個位不夠減，記得向十位借 1。",
"exp": "答案：179張。「還剩幾張」要用減法：658－479＝179。個位、十位不夠減，要向前一位借 1 當 10。驗算：179＋479＝658。",
"diff": 3,
"text": "小宇有658張貼紙，送給朋友479張，還剩幾張？"
},
{
"id": "r12g2143",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數加法應用",
"q": "學校有591位學生，轉來276位新同學，現在共有幾位？",
"answer": "867位",
"options": [
"857位",
"868位",
"767位",
"867位",
"877位"
,
"315位"
],
"hint": "個位十位百位對齊相加。",
"exp": "答案：867位。591＋276＝867。",
"diff": 3,
"text": "學校有591位學生，轉來276位新同學，現在共有幾位？"
},
{
"id": "r12g2144",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數減法應用",
"q": "計算 748－459＝？",
"answer": "289",
"options": [
"279",
"389",
"288",
"289",
"299"
,
"311"
],
"hint": "不夠減時向前一位借。",
"exp": "答案：289。748－459＝289。",
"diff": 3,
"text": "計算 748－459＝？"
},
{
"id": "r12g2146",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數減法應用",
"q": "倉庫有927箱餅乾，送出638箱，還剩幾箱？",
"answer": "289箱",
"options": [
"299箱",
"389箱",
"288箱",
"279箱",
"289箱"
,
"311箱"
],
"hint": "不夠減時向前一位借。",
"exp": "答案：289箱。927－638＝289。",
"diff": 3,
"text": "倉庫有927箱餅乾，送出638箱，還剩幾箱？"
},
{
"id": "r12g2147",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數加法應用",
"q": "一本故事書有584頁，小月看了397頁，還剩幾頁沒看？",
"answer": "187頁",
"options": [
"213頁",
"197頁",
"287頁",
"187頁",
"177頁"
,
"186頁"
],
"hint": "「還剩」要用減法；個位不夠減，記得向十位借 1。",
"exp": "答案：187頁。「還剩幾頁」要用減法：584－397＝187。個位、十位不夠減，要向前一位借 1 當 10。驗算：187＋397＝584。",
"diff": 4,
"text": "一本故事書有584頁，小月看了397頁，還剩幾頁沒看？"
},
{
"id": "r12g2149",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數加法應用",
"q": "果園有438棵蘋果樹，砍掉生病的259棵，還剩幾棵？",
"answer": "179棵",
"options": [
"221棵",
"189棵",
"279棵",
"179棵",
"169棵"
,
"178棵"
],
"hint": "「還剩」要用減法；個位不夠減，記得向十位借 1。",
"exp": "答案：179棵。「還剩幾棵」要用減法：438－259＝179。個位、十位不夠減，要向前一位借 1 當 10。驗算：179＋259＝438。",
"diff": 4,
"text": "果園有438棵蘋果樹，砍掉生病的259棵，還剩幾棵？"
},
{
"id": "r12g2150",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "三位數加減",
"unitId": "ma-g3-addsub",
"tag": "數學・三位數減法應用",
"q": "小宇有856張貼紙，送給朋友567張，還剩幾張？",
"answer": "289張",
"options": [
"299張",
"288張",
"279張",
"389張",
"289張"
,
"311張"
],
"hint": "不夠減時向前一位借。",
"exp": "答案：289張。856－567＝289。",
"diff": 4,
"text": "小宇有856張貼紙，送給朋友567張，還剩幾張？"
},
{
"id": "r12g2151",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・乘法應用",
"q": "一盒有24顆巧克力，買6盒共有幾顆？",
"answer": "144顆",
"options": [
"154顆",
"144顆",
"120顆",
"134顆",
"150顆"
,
"30顆"
],
"hint": "先算個位再算十位。",
"exp": "答案：144顆。24×6＝144。",
"diff": 2,
"text": "一盒有24顆巧克力，買6盒共有幾顆？"
},
{
"id": "r12g2152",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・乘法應用",
"q": "每排坐36位學生，5排共有幾位？",
"answer": "180位",
"options": [
"180位",
"185位",
"170位",
"144位",
"190位"
,
"41位"
],
"hint": "先算個位再算十位。",
"exp": "答案：180位。36×5＝180。",
"diff": 2,
"text": "每排坐36位學生，5排共有幾位？"
},
{
"id": "r12g2154",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・乘法應用",
"q": "每箱裝125瓶飲料，4箱共有幾瓶？",
"answer": "500瓶",
"options": [
"375瓶",
"490瓶",
"504瓶",
"500瓶",
"510瓶"
,
"129瓶"
],
"hint": "先算個位再算十位。",
"exp": "答案：500瓶。125×4＝500。",
"diff": 2,
"text": "每箱裝125瓶飲料，4箱共有幾瓶？"
},
{
"id": "r12g2155",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・乘法應用",
"q": "一本筆記本236元，買3本要幾元？",
"answer": "708元",
"options": [
"708元",
"472元",
"698元",
"718元",
"711元"
,
"239元"
],
"hint": "先算個位再算十位。",
"exp": "答案：708元。236×3＝708。",
"diff": 2,
"text": "一本筆記本236元，買3本要幾元？"
},
{
"id": "r12g2157",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・乘法應用",
"q": "一盒有69顆巧克力，買6盒共有幾顆？",
"answer": "414顆",
"options": [
"424顆",
"404顆",
"420顆",
"345顆",
"414顆"
,
"75顆"
],
"hint": "先算個位再算十位。",
"exp": "答案：414顆。69×6＝414。",
"diff": 3,
"text": "一盒有69顆巧克力，買6盒共有幾顆？"
},
{
"id": "r12g2158",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・乘法應用",
"q": "每排坐142位學生，5排共有幾位？",
"answer": "710位",
"options": [
"720位",
"568位",
"700位",
"715位",
"710位"
,
"147位"
],
"hint": "先算個位再算十位。",
"exp": "答案：710位。142×5＝710。",
"diff": 3,
"text": "每排坐142位學生，5排共有幾位？"
},
{
"id": "r12g2159",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・乘法應用",
"q": "一包有318枝鉛筆，3包共有幾枝？",
"answer": "954枝",
"options": [
"944枝",
"957枝",
"964枝",
"636枝",
"954枝"
,
"321枝"
],
"hint": "先算個位再算十位。",
"exp": "答案：954枝。318×3＝954。",
"diff": 3,
"text": "一包有318枝鉛筆，3包共有幾枝？"
},
{
"id": "r12g2161",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・乘法應用",
"q": "一本筆記本96元，買4本要幾元？",
"answer": "384元",
"options": [
"394元",
"374元",
"288元",
"388元",
"384元"
,
"100元"
],
"hint": "先算個位再算十位。",
"exp": "答案：384元。96×4＝384。",
"diff": 3,
"text": "一本筆記本96元，買4本要幾元？"
},
{
"id": "r12g2162",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・乘法應用",
"q": "每輛車載214人，4輛車可載幾人？",
"answer": "856人",
"options": [
"856人",
"642人",
"866人",
"860人",
"846人"
,
"218人"
],
"hint": "先算個位再算十位。",
"exp": "答案：856人。214×4＝856。",
"diff": 3,
"text": "每輛車載214人，4輛車可載幾人？"
},
{
"id": "r12g2164",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・乘法應用",
"q": "每排坐358位學生，2排共有幾位？",
"answer": "716位",
"options": [
"718位",
"726位",
"358位",
"706位",
"716位"
,
"616位"
],
"hint": "先算個位再算十位。",
"exp": "答案：716位。358×2＝716。",
"diff": 3,
"text": "每排坐358位學生，2排共有幾位？"
},
{
"id": "r12g2165",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・乘法應用",
"q": "一包有76枝鉛筆，8包共有幾枝？",
"answer": "608枝",
"options": [
"532枝",
"598枝",
"616枝",
"618枝",
"608枝"
,
"84枝"
],
"hint": "先算個位再算十位。",
"exp": "答案：608枝。76×8＝608。",
"diff": 4,
"text": "一包有76枝鉛筆，8包共有幾枝？"
},
{
"id": "r12g2167",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・乘法應用",
"q": "一本筆記本264元，買3本要幾元？",
"answer": "792元",
"options": [
"782元",
"528元",
"802元",
"795元",
"792元"
,
"267元"
],
"hint": "先算個位再算十位。",
"exp": "答案：792元。264×3＝792。",
"diff": 4,
"text": "一本筆記本264元，買3本要幾元？"
},
{
"id": "r12g2168",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "乘法（小三）",
"unitId": "ma-g3-mul",
"tag": "數學・乘法應用",
"q": "每輛車載93人，7輛車可載幾人？",
"answer": "651人",
"options": [
"641人",
"658人",
"558人",
"651人",
"661人"
,
"100人"
],
"hint": "先算個位再算十位。",
"exp": "答案：651人。93×7＝651。",
"diff": 4,
"text": "每輛車載93人，7輛車可載幾人？"
},
{
"id": "r12g2169",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "除法",
"unitId": "ma-g3-div",
"tag": "數學・除法應用",
"q": "有96顆糖果，平分給8位小朋友，每人幾顆？",
"answer": "12顆",
"options": [
"14顆",
"12顆",
"10顆",
"11顆",
"17顆"
,
"13顆"
],
"hint": "想想乘法口訣反推。",
"exp": "答案：12顆。96÷8＝12。",
"diff": 3,
"text": "有96顆糖果，平分給8位小朋友，每人幾顆？"
},
{
"id": "r12g2171",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "除法",
"unitId": "ma-g3-div",
"tag": "數學・除法應用",
"q": "有125頁的書，每天看5頁，幾天看完？",
"answer": "25天",
"options": [
"27天",
"30天",
"24天",
"23天",
"25天"
,
"26天"
],
"hint": "想想乘法口訣反推。",
"exp": "答案：25天。125÷5＝25。",
"diff": 3,
"text": "有125頁的書，每天看5頁，幾天看完？"
},
{
"id": "r12g2172",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "除法",
"unitId": "ma-g3-div",
"tag": "數學・除法應用",
"q": "有144顆橘子，每9顆裝一袋，可以裝幾袋？",
"answer": "16袋",
"options": [
"14袋",
"18袋",
"15袋",
"16袋",
"21袋"
,
"17袋"
],
"hint": "想想乘法口訣反推。",
"exp": "答案：16袋。144÷9＝16。",
"diff": 3,
"text": "有144顆橘子，每9顆裝一袋，可以裝幾袋？"
},
{
"id": "r12g2173",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "除法",
"unitId": "ma-g3-div",
"tag": "數學・除法應用",
"q": "有168顆糖果，平分給7位小朋友，每人幾顆？",
"answer": "24顆",
"options": [
"24顆",
"26顆",
"29顆",
"22顆",
"23顆"
,
"25顆"
],
"hint": "想想乘法口訣反推。",
"exp": "答案：24顆。168÷7＝24。",
"diff": 3,
"text": "有168顆糖果，平分給7位小朋友，每人幾顆？"
},
{
"id": "r12g2175",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "除法",
"unitId": "ma-g3-div",
"tag": "數學・除法應用",
"q": "有156頁的書，每天看6頁，幾天看完？",
"answer": "26天",
"options": [
"24天",
"28天",
"25天",
"26天",
"31天"
,
"27天"
],
"hint": "想想乘法口訣反推。",
"exp": "答案：26天。156÷6＝26。",
"diff": 3,
"text": "有156頁的書，每天看6頁，幾天看完？"
},
{
"id": "r12g2177",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "除法",
"unitId": "ma-g3-div",
"tag": "數學・除法應用",
"q": "有132顆糖果，平分給6位小朋友，每人幾顆？",
"answer": "22顆",
"options": [
"27顆",
"21顆",
"20顆",
"24顆",
"22顆"
,
"23顆"
],
"hint": "想想乘法口訣反推。",
"exp": "答案：22顆。132÷6＝22。",
"diff": 3,
"text": "有132顆糖果，平分給6位小朋友，每人幾顆？"
},
{
"id": "r12g2178",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "除法",
"unitId": "ma-g3-div",
"tag": "數學・除法應用",
"q": "有175枝鉛筆，每5枝裝一盒，可以裝幾盒？",
"answer": "35盒",
"options": [
"35盒",
"34盒",
"40盒",
"33盒",
"37盒"
,
"36盒"
],
"hint": "想想乘法口訣反推。",
"exp": "答案：35盒。175÷5＝35。",
"diff": 3,
"text": "有175枝鉛筆，每5枝裝一盒，可以裝幾盒？"
},
{
"id": "r12g2179",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "除法",
"unitId": "ma-g3-div",
"tag": "數學・除法應用",
"q": "有216頁的書，每天看9頁，幾天看完？",
"answer": "24天",
"options": [
"22天",
"29天",
"24天",
"26天",
"23天"
,
"25天"
],
"hint": "想想乘法口訣反推。",
"exp": "答案：24天。216÷9＝24。",
"diff": 3,
"text": "有216頁的書，每天看9頁，幾天看完？"
},
{
"id": "r12g2181",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "除法",
"unitId": "ma-g3-div",
"tag": "數學・除法應用",
"q": "有186顆糖果，平分給6位小朋友，每人幾顆？",
"answer": "31顆",
"options": [
"30顆",
"33顆",
"31顆",
"29顆",
"36顆"
,
"32顆"
],
"hint": "想想乘法口訣反推。",
"exp": "答案：31顆。186÷6＝31。",
"diff": 4,
"text": "有186顆糖果，平分給6位小朋友，每人幾顆？"
},
{
"id": "r12g2183",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "除法",
"unitId": "ma-g3-div",
"tag": "數學・除法應用",
"q": "有165頁的書，每天看5頁，幾天看完？",
"answer": "33天",
"options": [
"33天",
"35天",
"31天",
"38天",
"32天"
,
"34天"
],
"hint": "想想乘法口訣反推。",
"exp": "答案：33天。165÷5＝33。",
"diff": 4,
"text": "有165頁的書，每天看5頁，幾天看完？"
},
{
"id": "r12g2184",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "除法",
"unitId": "ma-g3-div",
"tag": "數學・除法應用",
"q": "有252顆橘子，每7顆裝一袋，可以裝幾袋？",
"answer": "36袋",
"options": [
"41袋",
"38袋",
"35袋",
"34袋",
"36袋"
,
"37袋"
],
"hint": "想想乘法口訣反推。",
"exp": "答案：36袋。252÷7＝36。",
"diff": 4,
"text": "有252顆橘子，每7顆裝一袋，可以裝幾袋？"
},
{
"id": "r12g2185",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "分數初步",
"unitId": "ma-g3-frac",
"tag": "數學・分數初步",
"q": "一塊蛋糕平分成8份，小安吃了3份，他吃了幾分之幾？",
"answer": "3/8",
"options": [
"5/8",
"1/8",
"3/5",
"8/3",
"3/8"
,
"2/8"
],
"hint": "分母是總份數。",
"exp": "答案：3/8。平分成8份是分母，吃了3份是分子，所以是3/8。",
"diff": 4,
"text": "一塊蛋糕平分成8份，小安吃了3份，他吃了幾分之幾？"
},
{
"id": "r12g2187",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "分數初步",
"unitId": "ma-g3-frac",
"tag": "數學・分數初步",
"q": "一盒餅乾有12片，吃了5片，吃了幾分之幾？",
"answer": "5/12",
"options": [
"12/5",
"5/12",
"7/12",
"1/12",
"5/7"
,
"4/12"
],
"hint": "分母是總片數。",
"exp": "答案：5/12。總共12片，吃了5片，是5/12。",
"diff": 3,
"text": "一盒餅乾有12片，吃了5片，吃了幾分之幾？"
},
{
"id": "r12g2188",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "分數初步",
"unitId": "ma-g3-frac",
"tag": "數學・分數初步",
"q": "哪一個分數比較大？",
"answer": "3/4",
"options": [
"1/4",
"3/4",
"3/8",
"2/8",
"2/4"
,
"1/8"
],
"hint": "分母相同比分子。",
"exp": "答案：3/4。3/4的分子最大（同分母比），比3/8也大，所以3/4最大。",
"diff": 4,
"text": "哪一個分數比較大？"
},
{
"id": "r12g2189",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "分數初步",
"unitId": "ma-g3-frac",
"tag": "數學・分數初步",
"q": "哪一個分數比較小？",
"answer": "1/8",
"options": [
"3/8",
"1/4",
"1/8",
"5/8",
"1/2"
,
"7/8"
],
"hint": "分子相同分母大者小。",
"exp": "答案：1/8。分子都是1時，分母越大分數越小，1/8最小。",
"diff": 3,
"text": "哪一個分數比較小？"
},
{
"id": "r12g2191",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "分數初步",
"unitId": "ma-g3-frac",
"tag": "數學・分數初步",
"q": "5/9－2/9＝？",
"answer": "3/9",
"options": [
"7/9",
"3/0",
"3/9",
"3/18",
"1/9"
,
"2/9"
],
"hint": "分母不變分子相減。",
"exp": "答案：3/9。分子5－2＝3，所以是3/9。",
"diff": 4,
"text": "5/9－2/9＝？"
},
{
"id": "r12g2193",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "分數初步",
"unitId": "ma-g3-frac",
"tag": "數學・分數初步",
"q": "小月喝了1/3杯果汁，小安喝了1/3杯，兩人共喝幾分之幾杯？",
"answer": "2/3",
"options": [
"2/3",
"1/3",
"3/3",
"1/9",
"2/6"
,
"2/9"
],
"hint": "分母不變分子相加。",
"exp": "答案：2/3。1/3＋1/3＝2/3杯。",
"diff": 3,
"text": "小月喝了1/3杯果汁，小安喝了1/3杯，兩人共喝幾分之幾杯？"
},
{
"id": "r12g2194",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "分數初步",
"unitId": "ma-g3-frac",
"tag": "數學・分數初步",
"q": "一條繩子長1公尺，剪掉2/5公尺，還剩幾分之幾公尺？",
"answer": "3/5",
"options": [
"3/10",
"1/5",
"2/5",
"5/5",
"3/5"
,
"4/5"
],
"hint": "用1減去剪掉的。",
"exp": "答案：3/5。1＝5/5，5/5－2/5＝3/5公尺。",
"diff": 4,
"text": "一條繩子長1公尺，剪掉2/5公尺，還剩幾分之幾公尺？"
},
{
"id": "r12g2195",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "分數初步",
"unitId": "ma-g3-frac",
"tag": "數學・分數初步",
"q": "哪一個分數等於1？",
"answer": "6/6",
"options": [
"5/6",
"6/6",
"6/5",
"6/1",
"1/6"
,
"7/6"
],
"hint": "分子分母相同。",
"exp": "答案：6/6。分子和分母相同時，分數等於1。",
"diff": 3,
"text": "哪一個分數等於1？"
},
{
"id": "r12g2197",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "分數初步",
"unitId": "ma-g3-frac",
"tag": "數學・分數初步",
"q": "3/10＋4/10＋2/10＝？",
"answer": "9/10",
"options": [
"9/10",
"8/10",
"9/30",
"7/10",
"10/10"
,
"9/20"
],
"hint": "分子全部相加。",
"exp": "答案：9/10。分子3＋4＋2＝9，所以是9/10。",
"diff": 4,
"text": "3/10＋4/10＋2/10＝？"
},
{
"id": "r12g2199",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "分數初步",
"unitId": "ma-g3-frac",
"tag": "數學・分數初步",
"q": "哪一個分數最接近1？",
"answer": "9/10",
"options": [
"9/10",
"3/10",
"5/10",
"1/10",
"7/10"
,
"6/10"
],
"hint": "分子越接近分母越大。",
"exp": "答案：9/10。9/10只差1/10就到1，最接近1。",
"diff": 3,
"text": "哪一個分數最接近1？"
},
{
"id": "r12g2200",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "分數初步",
"unitId": "ma-g3-frac",
"tag": "數學・分數初步",
"q": "8/11－5/11＋2/11＝？",
"answer": "5/11",
"options": [
"5/11",
"3/11",
"5/33",
"1/11",
"7/11"
,
"4/11"
],
"hint": "由左到右計算。",
"exp": "答案：5/11。8－5＋2＝5，所以是5/11。",
"diff": 4,
"text": "8/11－5/11＋2/11＝？"
},
{
"id": "r12g2201",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "周長與面積",
"unitId": "ma-g3-measure",
"tag": "數學・周長",
"q": "長方形長8公分、寬5公分，周長是幾公分？",
"answer": "26公分",
"options": [
"26公分",
"24公分",
"13公分",
"30公分",
"40公分"
,
"21公分"
],
"hint": "周長是長加寬再乘2。",
"exp": "答案：26公分。（8＋5）×2＝26公分。",
"diff": 3,
"text": "長方形長8公分、寬5公分，周長是幾公分？"
},
{
"id": "r12g2202",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "周長與面積",
"unitId": "ma-g3-measure",
"tag": "數學・面積",
"q": "長方形長12公分、寬7公分，面積是幾平方公分？",
"answer": "84平方公分",
"options": [
"84平方公分",
"77平方公分",
"94平方公分",
"38平方公分",
"96平方公分"
,
"19平方公分"
],
"hint": "面積是長乘寬。",
"exp": "答案：84平方公分。12×7＝84平方公分。",
"diff": 3,
"text": "長方形長12公分、寬7公分，面積是幾平方公分？"
},
{
"id": "r12g2204",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "周長與面積",
"unitId": "ma-g3-measure",
"tag": "數學・面積",
"q": "長方形長20公分、寬6公分，面積是幾平方公分？",
"answer": "120平方公分",
"options": [
"120平方公分",
"114平方公分",
"52平方公分",
"140平方公分",
"130平方公分"
,
"26平方公分"
],
"hint": "面積是長乘寬。",
"exp": "答案：120平方公分。20×6＝120平方公分。",
"diff": 3,
"text": "長方形長20公分、寬6公分，面積是幾平方公分？"
},
{
"id": "r12g2205",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "周長與面積",
"unitId": "ma-g3-measure",
"tag": "數學・周長",
"q": "長方形長9公分、寬9公分，周長是幾公分？",
"answer": "36公分",
"options": [
"40公分",
"34公分",
"81公分",
"36公分",
"18公分"
,
"27公分"
],
"hint": "周長是長加寬再乘2。",
"exp": "答案：36公分。（9＋9）×2＝36公分。",
"diff": 3,
"text": "長方形長9公分、寬9公分，周長是幾公分？"
},
{
"id": "r12g2207",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "周長與面積",
"unitId": "ma-g3-measure",
"tag": "數學・周長",
"q": "長方形長18公分、寬11公分，周長是幾公分？",
"answer": "58公分",
"options": [
"56公分",
"198公分",
"29公分",
"62公分",
"58公分"
,
"47公分"
],
"hint": "周長是長加寬再乘2。",
"exp": "答案：58公分。（18＋11）×2＝58公分。",
"diff": 3,
"text": "長方形長18公分、寬11公分，周長是幾公分？"
},
{
"id": "r12g2208",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "周長與面積",
"unitId": "ma-g3-measure",
"tag": "數學・面積",
"q": "長方形長25公分、寬8公分，面積是幾平方公分？",
"answer": "200平方公分",
"options": [
"192平方公分",
"200平方公分",
"66平方公分",
"225平方公分",
"210平方公分"
,
"33平方公分"
],
"hint": "面積是長乘寬。",
"exp": "答案：200平方公分。25×8＝200平方公分。",
"diff": 3,
"text": "長方形長25公分、寬8公分，面積是幾平方公分？"
},
{
"id": "r12g2210",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "周長與面積",
"unitId": "ma-g3-measure",
"tag": "數學・面積",
"q": "長方形長30公分、寬12公分，面積是幾平方公分？",
"answer": "360平方公分",
"options": [
"390平方公分",
"360平方公分",
"84平方公分",
"348平方公分",
"370平方公分"
,
"42平方公分"
],
"hint": "面積是長乘寬。",
"exp": "答案：360平方公分。30×12＝360平方公分。",
"diff": 3,
"text": "長方形長30公分、寬12公分，面積是幾平方公分？"
},
{
"id": "r12g2211",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "周長與面積",
"unitId": "ma-g3-measure",
"tag": "數學・周長",
"q": "長方形長11公分、寬6公分，周長是幾公分？",
"answer": "34公分",
"options": [
"32公分",
"38公分",
"66公分",
"17公分",
"34公分"
,
"28公分"
],
"hint": "周長是長加寬再乘2。",
"exp": "答案：34公分。（11＋6）×2＝34公分。",
"diff": 4,
"text": "長方形長11公分、寬6公分，周長是幾公分？"
},
{
"id": "r12g2213",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "周長與面積",
"unitId": "ma-g3-measure",
"tag": "數學・周長",
"q": "長方形長17公分、寬9公分，周長是幾公分？",
"answer": "52公分",
"options": [
"153公分",
"50公分",
"52公分",
"26公分",
"56公分"
,
"43公分"
],
"hint": "周長是長加寬再乘2。",
"exp": "答案：52公分。（17＋9）×2＝52公分。",
"diff": 4,
"text": "長方形長17公分、寬9公分，周長是幾公分？"
},
{
"id": "r12g2214",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "周長與面積",
"unitId": "ma-g3-measure",
"tag": "數學・面積",
"q": "長方形長26公分、寬14公分，面積是幾平方公分？",
"answer": "364平方公分",
"options": [
"80平方公分",
"350平方公分",
"374平方公分",
"364平方公分",
"390平方公分"
,
"40平方公分"
],
"hint": "面積是長乘寬。",
"exp": "答案：364平方公分。26×14＝364平方公分。",
"diff": 4,
"text": "長方形長26公分、寬14公分，面積是幾平方公分？"
},
{
"id": "r12g2215",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小三）",
"unitId": "ma-g3-time",
"tag": "數學・時間與錢幣",
"q": "一節課40分鐘，兩節課共幾分鐘？",
"answer": "80分鐘",
"options": [
"70分鐘",
"60分鐘",
"80分鐘",
"90分鐘",
"100分鐘"
,
"120分鐘"
],
"hint": "40加40。",
"exp": "答案：80分鐘。40＋40＝80分鐘。",
"diff": 3,
"text": "一節課40分鐘，兩節課共幾分鐘？"
},
{
"id": "r12g2216",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小三）",
"unitId": "ma-g3-time",
"tag": "數學・時間與錢幣",
"q": "現在是上午9時20分，再過50分鐘是幾時幾分？",
"answer": "10時10分",
"options": [
"10時10分",
"9時70分",
"10時20分",
"9時50分",
"11時10分"
,
"10時30分"
],
"hint": "60分鐘是1小時。",
"exp": "答案：10時10分。9時20分加50分＝10時10分。",
"diff": 3,
"text": "現在是上午9時20分，再過50分鐘是幾時幾分？"
},
{
"id": "r12g2218",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小三）",
"unitId": "ma-g3-time",
"tag": "數學・時間與錢幣",
"q": "小安7時30分出門，8時10分到校，路上花了幾分鐘？",
"answer": "40分鐘",
"options": [
"40分鐘",
"80分鐘",
"20分鐘",
"30分鐘",
"50分鐘"
,
"60分鐘"
],
"hint": "先算到8時再加。",
"exp": "答案：40分鐘。7時30分到8時是30分，再加10分，共40分鐘。",
"diff": 3,
"text": "小安7時30分出門，8時10分到校，路上花了幾分鐘？"
},
{
"id": "r12g2219",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小三）",
"unitId": "ma-g3-time",
"tag": "數學・時間與錢幣",
"q": "一星期有7天，4星期有幾天？",
"answer": "28天",
"options": [
"30天",
"14天",
"21天",
"28天",
"35天"
,
"11天"
],
"hint": "7乘4。",
"exp": "答案：28天。7×4＝28天。",
"diff": 3,
"text": "一星期有7天，4星期有幾天？"
},
{
"id": "r12g2221",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小三）",
"unitId": "ma-g3-time",
"tag": "數學・時間與錢幣",
"q": "買一本書要85元，付100元，找回幾元？",
"answer": "15元",
"options": [
"15元",
"10元",
"20元",
"25元",
"5元"
,
"185元"
],
"hint": "100減85。",
"exp": "答案：15元。100－85＝15元。",
"diff": 3,
"text": "買一本書要85元，付100元，找回幾元？"
},
{
"id": "r12g2222",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小三）",
"unitId": "ma-g3-time",
"tag": "數學・時間與錢幣",
"q": "一個麵包25元，買4個要幾元？",
"answer": "100元",
"options": [
"100元",
"75元",
"90元",
"110元",
"80元"
,
"29元"
],
"hint": "25乘4。",
"exp": "答案：100元。25×4＝100元。",
"diff": 3,
"text": "一個麵包25元，買4個要幾元？"
},
{
"id": "r12g2224",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小三）",
"unitId": "ma-g3-time",
"tag": "數學・時間與錢幣",
"q": "下午3時15分，用24小時制表示是幾時幾分？",
"answer": "15時15分",
"options": [
"13時15分",
"15時15分",
"3時15分",
"17時15分",
"15時45分"
,
"14時15分"
],
"hint": "下午加12小時。",
"exp": "答案：15時15分。3＋12＝15，所以是15時15分。",
"diff": 3,
"text": "下午3時15分，用24小時制表示是幾時幾分？"
},
{
"id": "r12g2225",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小三）",
"unitId": "ma-g3-time",
"tag": "數學・時間與錢幣",
"q": "從上午10時到下午2時，經過幾小時？",
"answer": "4小時",
"options": [
"2小時",
"3小時",
"4小時",
"6小時",
"5小時"
,
"8小時"
],
"hint": "先算到中午再算下午。",
"exp": "答案：4小時。10時到12時2小時，12時到下午2時2小時，共4小時。",
"diff": 3,
"text": "從上午10時到下午2時，經過幾小時？"
},
{
"id": "r12g2227",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小三）",
"unitId": "ma-g3-time",
"tag": "數學・時間與錢幣",
"q": "小宇存錢：每天存20元，存了9天，共存幾元？",
"answer": "180元",
"options": [
"160元",
"200元",
"140元",
"220元",
"180元"
,
"29元"
],
"hint": "20乘9。",
"exp": "答案：180元。20×9＝180元。",
"diff": 3,
"text": "小宇存錢：每天存20元，存了9天，共存幾元？"
},
{
"id": "r12g2228",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "時間與錢幣（小三）",
"unitId": "ma-g3-time",
"tag": "數學・時間與錢幣",
"q": "一打鉛筆12枝，半打是幾枝？",
"answer": "6枝",
"options": [
"10枝",
"8枝",
"4枝",
"6枝",
"3枝"
,
"24枝"
],
"hint": "12的一半。",
"exp": "答案：6枝。12÷2＝6枝。",
"diff": 3,
"text": "一打鉛筆12枝，半打是幾枝？"
},
{
"id": "r12g2229",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "找規律：2、5、8、11、__，空格是多少？",
"answer": "14",
"options": [
"15",
"14",
"13",
"12",
"16"
,
"17"
],
"hint": "每次加3。",
"exp": "答案：14。每次加3，11＋3＝14。",
"diff": 5,
"text": "找規律：2、5、8、11、__，空格是多少？"
},
{
"id": "r12g2230",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "找規律：3、6、12、24、__，空格是多少？",
"answer": "48",
"options": [
"30",
"42",
"48",
"36",
"60"
,
"96"
],
"hint": "每次乘2。",
"exp": "答案：48。每次乘2，24×2＝48。",
"diff": 4,
"text": "找規律：3、6、12、24、__，空格是多少？"
},
{
"id": "r12g2232",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "找規律：1、4、9、16、__，空格是多少？",
"answer": "25",
"options": [
"30",
"24",
"25",
"36",
"20"
,
"23"
],
"hint": "想想平方數。",
"exp": "答案：25。1、4、9、16是1²、2²、3²、4²，下一個5²＝25。",
"diff": 4,
"text": "找規律：1、4、9、16、__，空格是多少？"
},
{
"id": "r12g2233",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "找規律：5、10、20、40、__，空格是多少？",
"answer": "80",
"options": [
"60",
"50",
"90",
"70",
"80"
,
"100"
],
"hint": "每次乘2。",
"exp": "答案：80。每次乘2，40×2＝80。",
"diff": 5,
"text": "找規律：5、10、20、40、__，空格是多少？"
},
{
"id": "r12g2235",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "一本書的頁碼從1到20，其中有幾個數字「1」？",
"answer": "12",
"options": [
"13",
"12",
"10",
"9",
"11"
,
"14"
],
"hint": "逐一數：1、10-19。",
"exp": "答案：12。1出現1次，10到19中：10、12-19各1次共9次，11有2次，合計12次。",
"diff": 5,
"text": "一本書的頁碼從1到20，其中有幾個數字「1」？"
},
{
"id": "r12g2236",
"grade": 2,
"level": 2,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "雞和兔共8隻，腳共22隻，兔子有幾隻？",
"answer": "3",
"options": [
"2",
"3",
"4",
"6",
"5"
,
"7"
],
"hint": "先假設全部是雞。",
"exp": "答案：3。假設全是雞有16隻腳，少6隻，每換一隻兔多2隻，6÷2＝3隻兔。",
"diff": 4,
"text": "雞和兔共8隻，腳共22隻，兔子有幾隻？"
},
{
"id": "r12g2238",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "一根繩子剪成5段，要剪幾刀？",
"answer": "4",
"options": [
"5",
"3",
"4",
"6",
"2"
,
"1"
],
"hint": "段數比刀數多1。",
"exp": "答案：4。剪4刀得到5段。",
"diff": 4,
"text": "一根繩子剪成5段，要剪幾刀？"
},
{
"id": "r12g2239",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "找規律：7、14、21、28、__，空格是多少？",
"answer": "35",
"options": [
"32",
"42",
"35",
"34",
"36"
,
"33"
],
"hint": "每次加7。",
"exp": "答案：35。每次加7，28＋7＝35。",
"diff": 5,
"text": "找規律：7、14、21、28、__，空格是多少？"
},
{
"id": "r12g2241",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "三個小朋友握手，每兩人握一次，共握幾次？",
"answer": "3",
"options": [
"4",
"2",
"1",
"3",
"6"
,
"5"
],
"hint": "逐一配對數。",
"exp": "答案：3。甲乙、甲丙、乙丙，共3次。",
"diff": 5,
"text": "三個小朋友握手，每兩人握一次，共握幾次？"
},
{
"id": "r12g2242",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "一張正方形紙，先上下對摺，再左右對摺，然後打開。摺痕會把紙分成幾個一樣大的小正方形？",
"answer": "4",
"options": [
"2",
"3",
"4",
"6",
"8"
,
"5"
],
"hint": "每對摺一次，紙的塊數就變成 2 倍。",
"exp": "答案：4。上下對摺→分成 2 塊；再左右對摺→每塊又分成 2 塊，2×2＝4。打開後是「十」字形摺痕，4 個小正方形。",
"diff": 4,
"text": "一張正方形紙，先上下對摺，再左右對摺，然後打開。摺痕會把紙分成幾個一樣大的小正方形？"
},
{
"id": "r12g2244",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "一列火車有6節車廂，每節坐45人，共可坐幾人？",
"answer": "270",
"options": [
"260",
"300",
"280",
"270",
"240"
,
"51"
],
"hint": "45乘6。",
"exp": "答案：270。45×6＝270人。",
"diff": 4,
"text": "一列火車有6節車廂，每節坐45人，共可坐幾人？"
},
{
"id": "r12g2245",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "找規律：81、27、9、3、__，空格是多少？",
"answer": "1",
"options": [
"0",
"6",
"2",
"1",
"27"
,
"3"
],
"hint": "每次除以3。",
"exp": "答案：1。每次除以3，3÷3＝1。",
"diff": 5,
"text": "找規律：81、27、9、3、__，空格是多少？"
},
{
"id": "r12g2247",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "一個數加上15等於42，這個數是多少？",
"answer": "27",
"options": [
"25",
"27",
"57",
"29",
"17"
,
"37"
],
"hint": "用42減15。",
"exp": "答案：27。42－15＝27。",
"diff": 5,
"text": "一個數加上15等於42，這個數是多少？"
},
{
"id": "r12g2248",
"grade": 2,
"level": 3,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小三）",
"unitId": "ma-g3-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "一個數乘以6等於54，這個數是多少？",
"answer": "9",
"options": [
"10",
"9",
"7",
"8",
"48"
,
"60"
],
"hint": "想想乘法口訣。",
"exp": "答案：9。54÷6＝9。",
"diff": 4,
"text": "一個數乘以6等於54，這個數是多少？"
},
{
"id": "r12g2249",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "This is ___ notebook.（這是我的筆記本）",
"answer": "my",
"options": [
"I",
"me",
"mine",
"myself",
"my"
,
"I'm"
],
"hint": "「我的」用 my。",
"exp": "答案：my。my notebook，我的筆記本。",
"diff": 3,
"text": "This is ___ notebook.（這是我的筆記本）"
},
{
"id": "r12g2250",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "That is ___ bag.（那是你的書包）",
"answer": "your",
"options": [
"you",
"yours",
"you're",
"your",
"me"
,
"yourself"
],
"hint": "「你的」用 your。",
"exp": "答案：your。your bag，你的書包。",
"diff": 4,
"text": "That is ___ bag.（那是你的書包）"
},
{
"id": "r12g2251",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "He is ___ brother.（他是她的哥哥）",
"answer": "her",
"options": [
"hers",
"him",
"she's",
"her",
"she"
,
"herself"
],
"hint": "「她的」用 her。",
"exp": "答案：her。her brother，她的哥哥。",
"diff": 3,
"text": "He is ___ brother.（他是她的哥哥）"
},
{
"id": "r12g2252",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "She is ___ sister.（她是他的姐姐）",
"answer": "his",
"options": [
"he is",
"his",
"him",
"he",
"her"
,
"himself"
],
"hint": "「他的」用 his。",
"exp": "答案：his。his sister，他的姐姐。",
"diff": 4,
"text": "She is ___ sister.（她是他的姐姐）"
},
{
"id": "r12g2253",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "We love ___ school.（我們愛我們的學校）",
"answer": "our",
"options": [
"ours",
"we're",
"our",
"us",
"we"
,
"ourselves"
],
"hint": "「我們的」用 our。",
"exp": "答案：our。our school，我們的學校。",
"diff": 3,
"text": "We love ___ school.（我們愛我們的學校）"
},
{
"id": "r12g2254",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "They play with ___ dog.（他們和他們的狗玩）",
"answer": "their",
"options": [
"they",
"them",
"their",
"theirs",
"they're"
,
"themselves"
],
"hint": "「他們的」用 their。",
"exp": "答案：their。their dog，他們的狗。",
"diff": 4,
"text": "They play with ___ dog.（他們和他們的狗玩）"
},
{
"id": "r12g2255",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "The cat licks ___ paw.（貓舔牠的爪子）",
"answer": "its",
"options": [
"it's",
"their",
"its",
"it is",
"it"
,
"itself"
],
"hint": "「牠的」用 its。",
"exp": "答案：its。its paw，牠的爪子。",
"diff": 3,
"text": "The cat licks ___ paw.（貓舔牠的爪子）"
},
{
"id": "r12g2256",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "___ name is Amy.（她的名字是 Amy）",
"answer": "Her",
"options": [
"Him",
"Her",
"Hers",
"She",
"His"
,
"Herself"
],
"hint": "句首「她的」用 Her。",
"exp": "答案：Her。Her name is Amy.",
"diff": 4,
"text": "___ name is Amy.（她的名字是 Amy）"
},
{
"id": "r12g2257",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "___ father is a farmer.（他的爸爸是農夫）",
"answer": "His",
"options": [
"Her",
"Him",
"His",
"He",
"He is"
,
"Himself"
],
"hint": "句首「他的」用 His。",
"exp": "答案：His。His father is a farmer.",
"diff": 3,
"text": "___ father is a farmer.（他的爸爸是農夫）"
},
{
"id": "r12g2258",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "This pen is ___.（這枝筆是我的）",
"answer": "mine",
"options": [
"I",
"myself",
"mine",
"my",
"me"
,
"mines"
],
"hint": "句尾「我的」用 mine。",
"exp": "答案：mine。This pen is mine.",
"diff": 4,
"text": "This pen is ___.（這枝筆是我的）"
},
{
"id": "r12g2259",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "That bike is ___.（那輛腳踏車是你的）",
"answer": "yours",
"options": [
"yours",
"yourself",
"me",
"your",
"you"
,
"your's"
],
"hint": "句尾「你的」用 yours。",
"exp": "答案：yours。That bike is yours.",
"diff": 3,
"text": "That bike is ___.（那輛腳踏車是你的）"
},
{
"id": "r12g2260",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "The red bag is ___.（紅色書包是她的）",
"answer": "hers",
"options": [
"she",
"his",
"herself",
"hers",
"her"
,
"her's"
],
"hint": "句尾「她的」用 hers。",
"exp": "答案：hers。The red bag is hers.",
"diff": 4,
"text": "The red bag is ___.（紅色書包是她的）"
},
{
"id": "r12g2261",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "___ book is this? It is mine.（這是誰的書？是我的）",
"answer": "Whose",
"options": [
"Whose",
"When",
"Who",
"What",
"Where"
,
"Why"
],
"hint": "問誰的用 Whose。",
"exp": "答案：Whose。Whose book is this?",
"diff": 3,
"text": "___ book is this? It is mine.（這是誰的書？是我的）"
},
{
"id": "r12g2262",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "___ bag is that? It is hers.（那是誰的書包？是她的）",
"answer": "Whose",
"options": [
"Whose",
"What",
"Who's",
"Who",
"Whom"
,
"Where"
],
"hint": "問誰的用 Whose。",
"exp": "答案：Whose。Whose bag is that?",
"diff": 4,
"text": "___ bag is that? It is hers.（那是誰的書包？是她的）"
},
{
"id": "r12g2263",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "I wash ___ hands before lunch.（我午餐前洗我的手）",
"answer": "my",
"options": [
"my",
"me",
"mine",
"myself",
"I"
,
"I'm"
],
"hint": "「我的」用 my。",
"exp": "答案：my。wash my hands，洗我的手。",
"diff": 3,
"text": "I wash ___ hands before lunch.（我午餐前洗我的手）"
},
{
"id": "r12g2264",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "She brushes ___ teeth every morning.（她每天早上刷她的牙）",
"answer": "her",
"options": [
"him",
"her",
"hers",
"she",
"his"
,
"herself"
],
"hint": "「她的」用 her。",
"exp": "答案：her。brush her teeth，刷她的牙。",
"diff": 4,
"text": "She brushes ___ teeth every morning.（她每天早上刷她的牙）"
},
{
"id": "r12g2265",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "Our classroom is big. ___ windows are clean.（我們教室很大，它的窗戶很乾淨）",
"answer": "Its",
"options": [
"It",
"Its",
"It's",
"Their",
"Our"
,
"Itself"
],
"hint": "教室的窗戶用 Its。",
"exp": "答案：Its。Its windows are clean.",
"diff": 3,
"text": "Our classroom is big. ___ windows are clean.（我們教室很大，它的窗戶很乾淨）"
},
{
"id": "r12g2266",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "Tom and Ben are brothers. ___ mother is a teacher.（Tom 和 Ben 是兄弟，他們的媽媽是老師）",
"answer": "Their",
"options": [
"Them",
"They",
"Theirs",
"Our",
"Their"
,
"Themselves"
],
"hint": "「他們的」用 Their。",
"exp": "答案：Their。Their mother is a teacher.",
"diff": 4,
"text": "Tom and Ben are brothers. ___ mother is a teacher.（Tom 和 Ben 是兄弟，他們的媽媽是老師）"
},
{
"id": "r12g2267",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "Tom is ___ than Ben.（Tom 比 Ben 高）",
"answer": "taller",
"options": [
"taller",
"tallest",
"more tall",
"tall than",
"tall"
,
"tallar"
],
"hint": "比較級加 er。",
"exp": "答案：taller。taller than，比……高。",
"diff": 3,
"text": "Tom is ___ than Ben.（Tom 比 Ben 高）"
},
{
"id": "r12g2268",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "This book is ___ than that one.（這本書比那本厚）",
"answer": "thicker",
"options": [
"more thick",
"thicker",
"thick",
"thick than",
"thickest"
,
"thickker"
],
"hint": "比較級加 er。",
"exp": "答案：thicker。thicker than，比……厚。",
"diff": 4,
"text": "This book is ___ than that one.（這本書比那本厚）"
},
{
"id": "r12g2269",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "She runs ___ than me.（她跑得比我快）",
"answer": "faster",
"options": [
"fastier",
"fast than",
"faster",
"fast",
"fastest"
,
"fastter"
],
"hint": "比較級加 er。",
"exp": "答案：faster。faster than，比……快。",
"diff": 3,
"text": "She runs ___ than me.（她跑得比我快）"
},
{
"id": "r12g2270",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "Today is ___ than yesterday.（今天比昨天熱）",
"answer": "hotter",
"options": [
"hot",
"hotest",
"more hot",
"hot than",
"hotter"
,
"hoter"
],
"hint": "hot 雙寫 t 加 er。",
"exp": "答案：hotter。hotter than，比……熱。",
"diff": 4,
"text": "Today is ___ than yesterday.（今天比昨天熱）"
},
{
"id": "r12g2271",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "This bag is ___ than that bag.（這個書包比那個重）",
"answer": "heavier",
"options": [
"heavyer",
"heaviest",
"heavy",
"heavyier",
"heavier"
,
"heavyest"
],
"hint": "y 改 i 加 er。",
"exp": "答案：heavier。heavier than，比……重。",
"diff": 3,
"text": "This bag is ___ than that bag.（這個書包比那個重）"
},
{
"id": "r12g2272",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "My sister is ___ than me.（我姐姐比我大）",
"answer": "older",
"options": [
"older",
"old",
"old than",
"more old",
"oldest"
,
"oldder"
],
"hint": "比較級加 er。",
"exp": "答案：older。older than，比……大。",
"diff": 4,
"text": "My sister is ___ than me.（我姐姐比我大）"
},
{
"id": "r12g2273",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "This flower is ___ than that one.（這朵花比那朵漂亮）",
"answer": "more beautiful",
"options": [
"beautiful than",
"beautiful",
"beautifuler",
"most beautiful",
"more beautiful"
,
"beautifuller"
],
"hint": "長形容詞用 more。",
"exp": "答案：more beautiful。more beautiful than。",
"diff": 3,
"text": "This flower is ___ than that one.（這朵花比那朵漂亮）"
},
{
"id": "r12g2274",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "He is ___ at math than me.（他數學比我好）",
"answer": "better",
"options": [
"more good",
"better",
"best",
"gooder",
"good"
,
"bester"
],
"hint": "good 的比較級是 better。",
"exp": "答案：better。better than，比……好。",
"diff": 4,
"text": "He is ___ at math than me.（他數學比我好）"
},
{
"id": "r12g2275",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "This test is ___ than the last one.（這次考試比上次難）",
"answer": "harder",
"options": [
"hard",
"hardest",
"more hard",
"harder",
"hard than"
,
"hardder"
],
"hint": "比較級加 er。",
"exp": "答案：harder。harder than，比……難。",
"diff": 3,
"text": "This test is ___ than the last one.（這次考試比上次難）"
},
{
"id": "r12g2276",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "The elephant is ___ than the horse.（大象比馬大）",
"answer": "bigger",
"options": [
"bigest",
"big than",
"more big",
"big",
"bigger"
,
"biger"
],
"hint": "big 雙寫 g 加 er。",
"exp": "答案：bigger。bigger than，比……大。",
"diff": 4,
"text": "The elephant is ___ than the horse.（大象比馬大）"
},
{
"id": "r12g2277",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "She is ___ than her brother.（她比她哥哥矮）",
"answer": "shorter",
"options": [
"shorter",
"short",
"short than",
"more short",
"shortest"
,
"shortter"
],
"hint": "比較級加 er。",
"exp": "答案：shorter。shorter than，比……矮。",
"diff": 3,
"text": "She is ___ than her brother.（她比她哥哥矮）"
},
{
"id": "r12g2278",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "This road is ___ than that road.（這條路比那條長）",
"answer": "longer",
"options": [
"long than",
"long",
"longest",
"more long",
"longer"
,
"longger"
],
"hint": "比較級加 er。",
"exp": "答案：longer。longer than，比……長。",
"diff": 4,
"text": "This road is ___ than that road.（這條路比那條長）"
},
{
"id": "r12g2279",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "Winter is ___ than autumn.（冬天比秋天冷）",
"answer": "colder",
"options": [
"colder",
"coldest",
"more cold",
"cold",
"cold than"
,
"coldder"
],
"hint": "比較級加 er。",
"exp": "答案：colder。colder than，比……冷。",
"diff": 3,
"text": "Winter is ___ than autumn.（冬天比秋天冷）"
},
{
"id": "r12g2280",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "He gets up ___ than me.（他比我早起）",
"answer": "earlier",
"options": [
"early",
"more early",
"earlyer",
"earlier",
"earliest"
,
"earler"
],
"hint": "y 改 i 加 er。",
"exp": "答案：earlier。earlier than，比……早。",
"diff": 4,
"text": "He gets up ___ than me.（他比我早起）"
},
{
"id": "r12g2281",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "This apple is ___ than that one.（這顆蘋果比那顆甜）",
"answer": "sweeter",
"options": [
"sweetest",
"sweet",
"sweet than",
"sweeter",
"more sweet"
,
"sweetter"
],
"hint": "比較級加 er。",
"exp": "答案：sweeter。sweeter than，比……甜。",
"diff": 3,
"text": "This apple is ___ than that one.（這顆蘋果比那顆甜）"
},
{
"id": "r12g2282",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "My bag is ___ than yours.（我的書包比你的輕）",
"answer": "lighter",
"options": [
"light than",
"light",
"more light",
"lighter",
"lightest"
,
"lightter"
],
"hint": "比較級加 er。",
"exp": "答案：lighter。lighter than，比……輕。",
"diff": 4,
"text": "My bag is ___ than yours.（我的書包比你的輕）"
},
{
"id": "r12g2283",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "He is the ___ boy in our class.（他是我們班最高的男孩）",
"answer": "tallest",
"options": [
"tallest",
"more tall",
"tall than",
"taller",
"tall"
,
"tallist"
],
"hint": "最高級加 est。",
"exp": "答案：tallest。the tallest，最高的。",
"diff": 3,
"text": "He is the ___ boy in our class.（他是我們班最高的男孩）"
},
{
"id": "r12g2284",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "This is the ___ book in the library.（這是圖書館最厚的書）",
"answer": "thickest",
"options": [
"thicker",
"more thick",
"thick",
"thickest",
"thick than"
,
"thickkest"
],
"hint": "最高級加 est。",
"exp": "答案：thickest。the thickest，最厚的。",
"diff": 4,
"text": "This is the ___ book in the library.（這是圖書館最厚的書）"
},
{
"id": "r12g2285",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "She is the ___ runner in school.（她是學校跑最快的）",
"answer": "fastest",
"options": [
"fast than",
"fastest",
"fastier",
"fast",
"faster"
,
"fastist"
],
"hint": "最高級加 est。",
"exp": "答案：fastest。the fastest，最快的。",
"diff": 3,
"text": "She is the ___ runner in school.（她是學校跑最快的）"
},
{
"id": "r12g2286",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "Summer is the ___ season.（夏天是最熱的季節）",
"answer": "hottest",
"options": [
"hottest",
"more hot",
"hotter",
"hotest",
"hot"
,
"hotist"
],
"hint": "hot 雙寫 t 加 est。",
"exp": "答案：hottest。the hottest，最熱的。",
"diff": 4,
"text": "Summer is the ___ season.（夏天是最熱的季節）"
},
{
"id": "r12g2287",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "This is the ___ flower in the garden.（這是花園最漂亮的花）",
"answer": "most beautiful",
"options": [
"beautiful than",
"beautifulest",
"more beautiful",
"most beautiful",
"beautiful"
,
"beautifullest"
],
"hint": "長形容詞用 most。",
"exp": "答案：most beautiful。the most beautiful。",
"diff": 3,
"text": "This is the ___ flower in the garden.（這是花園最漂亮的花）"
},
{
"id": "r12g2288",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "He is the ___ student in class.（他是班上最好的學生）",
"answer": "best",
"options": [
"most good",
"better",
"goodest",
"best",
"good"
,
"bestest"
],
"hint": "good 的最高級 best。",
"exp": "答案：best。the best，最好的。",
"diff": 4,
"text": "He is the ___ student in class.（他是班上最好的學生）"
},
{
"id": "r12g2289",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "The elephant is the ___ animal in the zoo.（大象是動物園最大的動物）",
"answer": "biggest",
"options": [
"biggest",
"bigest",
"bigger",
"big",
"more big"
,
"bigist"
],
"hint": "big 雙寫 g 加 est。",
"exp": "答案：biggest。the biggest，最大的。",
"diff": 3,
"text": "The elephant is the ___ animal in the zoo.（大象是動物園最大的動物）"
},
{
"id": "r12g2290",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "Winter is the ___ season.（冬天是最冷的季節）",
"answer": "coldest",
"options": [
"more cold",
"cold than",
"coldest",
"colder",
"cold"
,
"coldist"
],
"hint": "最高級加 est。",
"exp": "答案：coldest。the coldest，最冷的。",
"diff": 4,
"text": "Winter is the ___ season.（冬天是最冷的季節）"
},
{
"id": "r12g2291",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "She is the ___ girl in our class.（她是我們班最年輕的女孩）",
"answer": "youngest",
"options": [
"more young",
"younger",
"young than",
"young",
"youngest"
,
"youngist"
],
"hint": "最高級加 est。",
"exp": "答案：youngest。the youngest，最年輕的。",
"diff": 3,
"text": "She is the ___ girl in our class.（她是我們班最年輕的女孩）"
},
{
"id": "r12g2292",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "This is the ___ day of the year.（這是一年中最長的一天）",
"answer": "longest",
"options": [
"more long",
"long than",
"long",
"longest",
"longer"
,
"longist"
],
"hint": "最高級加 est。",
"exp": "答案：longest。the longest，最長的。",
"diff": 4,
"text": "This is the ___ day of the year.（這是一年中最長的一天）"
},
{
"id": "r12g2293",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "He gets up the ___ in his family.（他是家人中最早起的）",
"answer": "earliest",
"options": [
"earlier",
"more early",
"early",
"earliest",
"earlyest"
,
"earlist"
],
"hint": "y 改 i 加 est。",
"exp": "答案：earliest。the earliest，最早的。",
"diff": 3,
"text": "He gets up the ___ in his family.（他是家人中最早起的）"
},
{
"id": "r12g2294",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "This apple is the ___ of all.（這顆蘋果是全部最甜的）",
"answer": "sweetest",
"options": [
"sweetest",
"sweet than",
"sweet",
"more sweet",
"sweeter"
,
"sweetist"
],
"hint": "最高級加 est。",
"exp": "答案：sweetest。the sweetest，最甜的。",
"diff": 4,
"text": "This apple is the ___ of all.（這顆蘋果是全部最甜的）"
},
{
"id": "r12g2295",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "Yesterday I ___ to the park.（我昨天去公園）",
"answer": "went",
"options": [
"goes",
"going",
"goed",
"go",
"went"
,
"gone"
],
"hint": "yesterday 用過去式。",
"exp": "答案：went。went 是 go 的過去式。",
"diff": 3,
"text": "Yesterday I ___ to the park.（我昨天去公園）"
},
{
"id": "r12g2296",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "She ___ a book last night.（她昨晚讀了一本書）",
"answer": "read",
"options": [
"reads",
"read",
"readed",
"reading",
"to read"
,
"readding"
],
"hint": "last night 用過去式。",
"exp": "答案：read。read 過去式拼法不變，讀音不同。",
"diff": 4,
"text": "She ___ a book last night.（她昨晚讀了一本書）"
},
{
"id": "r12g2297",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "We ___ soccer yesterday afternoon.（我們昨天下午踢足球）",
"answer": "played",
"options": [
"played",
"plays",
"play yesterday",
"play",
"playing"
,
"plaied"
],
"hint": "規則動詞加 ed。",
"exp": "答案：played。played，踢了足球。",
"diff": 3,
"text": "We ___ soccer yesterday afternoon.（我們昨天下午踢足球）"
},
{
"id": "r12g2298",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "He ___ TV last night.（他昨晚看電視）",
"answer": "watched",
"options": [
"watch yesterday",
"watch",
"watched",
"watching",
"watches"
,
"watchd"
],
"hint": "規則動詞加 ed。",
"exp": "答案：watched。watched，看了電視。",
"diff": 4,
"text": "He ___ TV last night.（他昨晚看電視）"
},
{
"id": "r12g2299",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "They ___ happy yesterday.（他們昨天很開心）",
"answer": "were",
"options": [
"is",
"was",
"were",
"am",
"are"
,
"be"
],
"hint": "they 過去式用 were。",
"exp": "答案：were。They were happy yesterday.",
"diff": 3,
"text": "They ___ happy yesterday.（他們昨天很開心）"
},
{
"id": "r12g2300",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "I ___ at home last Sunday.（我上星期天在家）",
"answer": "was",
"options": [
"am",
"was",
"is",
"are",
"were"
,
"be"
],
"hint": "I 過去式用 was。",
"exp": "答案：was。I was at home last Sunday.",
"diff": 4,
"text": "I ___ at home last Sunday.（我上星期天在家）"
},
{
"id": "r12g2301",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "She ___ her homework last night.（她昨晚寫功課）",
"answer": "did",
"options": [
"doing",
"done homework",
"did",
"does",
"do"
,
"doed"
],
"hint": "do 的過去式 did。",
"exp": "答案：did。did her homework。",
"diff": 3,
"text": "She ___ her homework last night.（她昨晚寫功課）"
},
{
"id": "r12g2302",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "We ___ a good time at the party yesterday.（昨天我們在派對玩得很開心）",
"answer": "had",
"options": [
"having",
"has",
"have had",
"have",
"had"
,
"haved"
],
"hint": "have 的過去式 had。",
"exp": "答案：had。had a good time。",
"diff": 4,
"text": "We ___ a good time at the party yesterday.（昨天我們在派對玩得很開心）"
},
{
"id": "r12g2303",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "He ___ an apple this morning.（他今天早上吃了一顆蘋果）",
"answer": "ate",
"options": [
"eats",
"eated",
"ate",
"eating",
"eat"
,
"eaten"
],
"hint": "eat 的過去式 ate。",
"exp": "答案：ate。ate an apple。",
"diff": 3,
"text": "He ___ an apple this morning.（他今天早上吃了一顆蘋果）"
},
{
"id": "r12g2304",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "She ___ a letter yesterday.（她昨天寫了一封信）",
"answer": "wrote",
"options": [
"writed",
"wrote",
"writing",
"writes",
"write"
,
"written"
],
"hint": "write 的過去式 wrote。",
"exp": "答案：wrote。wrote a letter。",
"diff": 4,
"text": "She ___ a letter yesterday.（她昨天寫了一封信）"
},
{
"id": "r12g2305",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "They ___ to school by bus yesterday.（他們昨天搭公車上學）",
"answer": "went",
"options": [
"gone",
"went",
"goes",
"go",
"going"
,
"goed"
],
"hint": "go 的過去式 went。",
"exp": "答案：went。went to school。",
"diff": 3,
"text": "They ___ to school by bus yesterday.（他們昨天搭公車上學）"
},
{
"id": "r12g2306",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "I ___ a dog in the park yesterday.（我昨天在公園看見一隻狗）",
"answer": "saw",
"options": [
"seeing",
"sees",
"see",
"saw",
"seed"
,
"seen"
],
"hint": "see 的過去式 saw。",
"exp": "答案：saw。saw a dog。",
"diff": 4,
"text": "I ___ a dog in the park yesterday.（我昨天在公園看見一隻狗）"
},
{
"id": "r12g2307",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "He ___ up at six yesterday.（他昨天六點起床）",
"answer": "got",
"options": [
"gets",
"getting",
"get",
"geted",
"got"
,
"gotten"
],
"hint": "get 的過去式 got。",
"exp": "答案：got。got up at six。",
"diff": 3,
"text": "He ___ up at six yesterday.（他昨天六點起床）"
},
{
"id": "r12g2308",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "She ___ a song at the party yesterday.（昨天她在派對唱了一首歌）",
"answer": "sang",
"options": [
"singed",
"sings",
"singing",
"sing",
"sang"
,
"sanged"
],
"hint": "sing 的過去式 sang。",
"exp": "答案：sang。sang a song。",
"diff": 4,
"text": "She ___ a song at the party yesterday.（昨天她在派對唱了一首歌）"
},
{
"id": "r12g2309",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "We ___ in the pool last summer.（我們去年夏天在泳池游泳）",
"answer": "swam",
"options": [
"swimed",
"swim",
"swims",
"swam",
"swimming"
,
"swammed"
],
"hint": "swim 的過去式 swam。",
"exp": "答案：swam。swam in the pool。",
"diff": 3,
"text": "We ___ in the pool last summer.（我們去年夏天在泳池游泳）"
},
{
"id": "r12g2310",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "He ___ his bike to school yesterday.（他昨天騎腳踏車上學）",
"answer": "rode",
"options": [
"rided",
"rode",
"rides",
"riding",
"ride"
,
"ridden"
],
"hint": "ride 的過去式 rode。",
"exp": "答案：rode。rode his bike。",
"diff": 4,
"text": "He ___ his bike to school yesterday.（他昨天騎腳踏車上學）"
},
{
"id": "r12g2311",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "She ___ to bed early last night.（她昨晚早睡）",
"answer": "went",
"options": [
"went",
"going",
"gone",
"goes",
"go"
,
"goed"
],
"hint": "go 的過去式 went。",
"exp": "答案：went。went to bed early。",
"diff": 3,
"text": "She ___ to bed early last night.（她昨晚早睡）"
},
{
"id": "r12g2312",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "They ___ basketball after school yesterday.（他們昨天放學後打籃球）",
"answer": "played",
"options": [
"playing",
"plays",
"played",
"play",
"play yesterday"
,
"plaied"
],
"hint": "規則動詞加 ed。",
"exp": "答案：played。played basketball。",
"diff": 4,
"text": "They ___ basketball after school yesterday.（他們昨天放學後打籃球）"
},
{
"id": "r12g2313",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "I ___ my mother cook dinner yesterday.（我昨天幫媽媽煮晚餐）",
"answer": "helped",
"options": [
"help",
"help yesterday",
"helps",
"helped",
"helping"
,
"helpped"
],
"hint": "規則動詞加 ed。",
"exp": "答案：helped。helped my mother。",
"diff": 3,
"text": "I ___ my mother cook dinner yesterday.（我昨天幫媽媽煮晚餐）"
},
{
"id": "r12g2314",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "He ___ a picture yesterday.（他昨天畫了一幅畫）",
"answer": "drew",
"options": [
"drew",
"drawing",
"draws",
"draw",
"drawed"
,
"drawn"
],
"hint": "draw 的過去式 drew。",
"exp": "答案：drew。drew a picture。",
"diff": 4,
"text": "He ___ a picture yesterday.（他昨天畫了一幅畫）"
},
{
"id": "r12g2315",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 go 的過去式是哪一個？",
"answer": "went",
"options": [
"gone",
"goes",
"went",
"goed",
"going"
,
"go"
],
"hint": "想想不規則變化。",
"exp": "答案：went。go 的過去式是 went。",
"diff": 3,
"text": "動詞 go 的過去式是哪一個？"
},
{
"id": "r12g2316",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 see 的過去式是哪一個？",
"answer": "saw",
"options": [
"seen",
"seeing",
"sees",
"seed",
"saw"
,
"see"
],
"hint": "想想不規則變化。",
"exp": "答案：saw。see 的過去式是 saw。",
"diff": 4,
"text": "動詞 see 的過去式是哪一個？"
},
{
"id": "r12g2317",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 eat 的過去式是哪一個？",
"answer": "ate",
"options": [
"eaten",
"eating",
"eated",
"ate",
"eats"
,
"eat"
],
"hint": "想想不規則變化。",
"exp": "答案：ate。eat 的過去式是 ate。",
"diff": 3,
"text": "動詞 eat 的過去式是哪一個？"
},
{
"id": "r12g2318",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 write 的過去式是哪一個？",
"answer": "wrote",
"options": [
"writed",
"writing",
"writes",
"wrote",
"written"
,
"write"
],
"hint": "想想不規則變化。",
"exp": "答案：wrote。write 的過去式是 wrote。",
"diff": 4,
"text": "動詞 write 的過去式是哪一個？"
},
{
"id": "r12g2319",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 sing 的過去式是哪一個？",
"answer": "sang",
"options": [
"sings",
"sung",
"singing",
"singed",
"sang"
,
"sing"
],
"hint": "想想不規則變化。",
"exp": "答案：sang。sing 的過去式是 sang。",
"diff": 3,
"text": "動詞 sing 的過去式是哪一個？"
},
{
"id": "r12g2320",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 swim 的過去式是哪一個？",
"answer": "swam",
"options": [
"swimming",
"swam",
"swimed",
"swum",
"swims"
,
"swim"
],
"hint": "想想不規則變化。",
"exp": "答案：swam。swim 的過去式是 swam。",
"diff": 4,
"text": "動詞 swim 的過去式是哪一個？"
},
{
"id": "r12g2321",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 ride 的過去式是哪一個？",
"answer": "rode",
"options": [
"riding",
"rides",
"rode",
"rided",
"ridden"
,
"ride"
],
"hint": "想想不規則變化。",
"exp": "答案：rode。ride 的過去式是 rode。",
"diff": 3,
"text": "動詞 ride 的過去式是哪一個？"
},
{
"id": "r12g2322",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 draw 的過去式是哪一個？",
"answer": "drew",
"options": [
"drawed",
"draws",
"drawing",
"drawn",
"drew"
,
"draw"
],
"hint": "想想不規則變化。",
"exp": "答案：drew。draw 的過去式是 drew。",
"diff": 4,
"text": "動詞 draw 的過去式是哪一個？"
},
{
"id": "r12g2323",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 run 的過去式是哪一個？",
"answer": "ran",
"options": [
"running",
"run",
"ran",
"runs",
"runned"
,
"runed"
],
"hint": "想想不規則變化。",
"exp": "答案：ran。run 的過去式是 ran。",
"diff": 3,
"text": "動詞 run 的過去式是哪一個？"
},
{
"id": "r12g2324",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 come 的過去式是哪一個？",
"answer": "came",
"options": [
"comes",
"coming",
"come",
"came",
"comed"
,
"comming"
],
"hint": "想想不規則變化。",
"exp": "答案：came。come 的過去式是 came。",
"diff": 4,
"text": "動詞 come 的過去式是哪一個？"
},
{
"id": "r12g2325",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 give 的過去式是哪一個？",
"answer": "gave",
"options": [
"gives",
"given",
"gave",
"gived",
"giving"
,
"give"
],
"hint": "想想不規則變化。",
"exp": "答案：gave。give 的過去式是 gave。",
"diff": 3,
"text": "動詞 give 的過去式是哪一個？"
},
{
"id": "r12g2326",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 take 的過去式是哪一個？",
"answer": "took",
"options": [
"took",
"taked",
"taken",
"takes",
"taking"
,
"take"
],
"hint": "想想不規則變化。",
"exp": "答案：took。take 的過去式是 took。",
"diff": 4,
"text": "動詞 take 的過去式是哪一個？"
},
{
"id": "r12g2327",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 buy 的過去式是哪一個？",
"answer": "bought",
"options": [
"buyed",
"boughten",
"buying",
"buys",
"bought"
,
"buy"
],
"hint": "想想不規則變化。",
"exp": "答案：bought。buy 的過去式是 bought。",
"diff": 3,
"text": "動詞 buy 的過去式是哪一個？"
},
{
"id": "r12g2328",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 think 的過去式是哪一個？",
"answer": "thought",
"options": [
"thinking",
"thought",
"thoughten",
"thinked",
"thinks"
,
"think"
],
"hint": "想想不規則變化。",
"exp": "答案：thought。think 的過去式是 thought。",
"diff": 4,
"text": "動詞 think 的過去式是哪一個？"
},
{
"id": "r12g2329",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 teach 的過去式是哪一個？",
"answer": "taught",
"options": [
"teaches",
"teached",
"taught",
"taughten",
"teaching"
,
"teach"
],
"hint": "想想不規則變化。",
"exp": "答案：taught。teach 的過去式是 taught。",
"diff": 3,
"text": "動詞 teach 的過去式是哪一個？"
},
{
"id": "r12g2330",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 catch 的過去式是哪一個？",
"answer": "caught",
"options": [
"catched",
"catches",
"caughten",
"caught",
"catching"
,
"catch"
],
"hint": "想想不規則變化。",
"exp": "答案：caught。catch 的過去式是 caught。",
"diff": 4,
"text": "動詞 catch 的過去式是哪一個？"
},
{
"id": "r12e2001",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "Please put ___ shoes by the door.（請把你的鞋子放在門邊）",
"answer": "your",
"options": [
"me",
"yours",
"your",
"you",
"you're"
,
"yourself"
],
"hint": "「你的」用 your。",
"exp": "答案：your。「你的」用 your。",
"diff": 3,
"text": "Please put ___ shoes by the door.（請把你的鞋子放在門邊）"
},
{
"id": "r12e2002",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "Mia loves ___ new kite.（Mia 喜歡她的新風箏）",
"answer": "her",
"options": [
"her",
"his",
"hers",
"she",
"him"
,
"herself"
],
"hint": "「她的」用 her。",
"exp": "答案：her。「她的」用 her。",
"diff": 4,
"text": "Mia loves ___ new kite.（Mia 喜歡她的新風箏）"
},
{
"id": "r12e2003",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "Ben rides ___ bike to school.（Ben 騎他的腳踏車上學）",
"answer": "his",
"options": [
"him",
"he is",
"her",
"he",
"his"
,
"himself"
],
"hint": "「他的」用 his。",
"exp": "答案：his。「他的」用 his。",
"diff": 3,
"text": "Ben rides ___ bike to school.（Ben 騎他的腳踏車上學）"
},
{
"id": "r12e2004",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "We clean ___ classroom together.（我們一起打掃我們的教室）",
"answer": "our",
"options": [
"we're",
"our",
"ours",
"we",
"us"
,
"ourselves"
],
"hint": "「我們的」用 our。",
"exp": "答案：our。「我們的」用 our。",
"diff": 4,
"text": "We clean ___ classroom together.（我們一起打掃我們的教室）"
},
{
"id": "r12e2005",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "The birds build ___ nest in the tree.（鳥兒在樹上築牠們的巢）",
"answer": "their",
"options": [
"they",
"theirs",
"its",
"them",
"their"
,
"themselves"
],
"hint": "「牠們的」用 their。",
"exp": "答案：their。「牠們的」用 their。",
"diff": 3,
"text": "The birds build ___ nest in the tree.（鳥兒在樹上築牠們的巢）"
},
{
"id": "r12e2006",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "I found ___ pencil under the desk.（我在桌下找到我的鉛筆）",
"answer": "my",
"options": [
"I",
"mine",
"my",
"me",
"I'm"
,
"myself"
],
"hint": "「我的」用 my。",
"exp": "答案：my。「我的」用 my。",
"diff": 4,
"text": "I found ___ pencil under the desk.（我在桌下找到我的鉛筆）"
},
{
"id": "r12e2007",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "The rabbit eats ___ carrot slowly.（兔子慢慢吃牠的紅蘿蔔）",
"answer": "its",
"options": [
"it is",
"its",
"it",
"it's",
"their"
,
"itself"
],
"hint": "「牠的」用 its。",
"exp": "答案：its。「牠的」用 its。",
"diff": 3,
"text": "The rabbit eats ___ carrot slowly.（兔子慢慢吃牠的紅蘿蔔）"
},
{
"id": "r12e2008",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "This jacket is ___, not yours.（這件外套是我的，不是你的）",
"answer": "mine",
"options": [
"my",
"I",
"me",
"myself",
"mine"
,
"mines"
],
"hint": "句尾「我的」用 mine。",
"exp": "答案：mine。句尾「我的」用 mine。",
"diff": 4,
"text": "This jacket is ___, not yours.（這件外套是我的，不是你的）"
},
{
"id": "r12e2009",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "Is that lunch box ___?（那個便當盒是她的嗎？）",
"answer": "hers",
"options": [
"her",
"his",
"she",
"herself",
"hers"
,
"her's"
],
"hint": "句尾「她的」用 hers。",
"exp": "答案：hers。句尾「她的」用 hers。",
"diff": 3,
"text": "Is that lunch box ___?（那個便當盒是她的嗎？）"
},
{
"id": "r12e2010",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "___ coat is on the chair? It is his.（誰的外套在椅子上？是他的）",
"answer": "Whose",
"options": [
"Who",
"Where",
"What",
"Whose",
"When"
,
"Why"
],
"hint": "問誰的用 Whose。",
"exp": "答案：Whose。問誰的用 Whose。",
"diff": 4,
"text": "___ coat is on the chair? It is his.（誰的外套在椅子上？是他的）"
},
{
"id": "r12e2011",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "___ mother makes yummy soup.（她的媽媽煮好喝的湯）",
"answer": "Her",
"options": [
"Hers",
"Her",
"She",
"His",
"Him"
,
"Herself"
],
"hint": "句首「她的」用 Her。",
"exp": "答案：Her。句首「她的」用 Her。",
"diff": 3,
"text": "___ mother makes yummy soup.（她的媽媽煮好喝的湯）"
},
{
"id": "r12e2012",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "___ dog is very friendly.（他的狗很友善）",
"answer": "His",
"options": [
"His",
"He is",
"Him",
"He",
"Her"
,
"Himself"
],
"hint": "句首「他的」用 His。",
"exp": "答案：His。句首「他的」用 His。",
"diff": 4,
"text": "___ dog is very friendly.（他的狗很友善）"
},
{
"id": "r12e2013",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "They wash ___ hands before dinner.（他們晚餐前洗他們的手）",
"answer": "their",
"options": [
"they",
"theirs",
"them",
"their",
"our"
,
"themselves"
],
"hint": "「他們的」用 their。",
"exp": "答案：their。「他們的」用 their。",
"diff": 3,
"text": "They wash ___ hands before dinner.（他們晚餐前洗他們的手）"
},
{
"id": "r12e2014",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "You can borrow ___ ruler.（你可以借我的尺）",
"answer": "my",
"options": [
"me",
"your",
"I",
"my",
"mine"
,
"myself"
],
"hint": "「我的」用 my。",
"exp": "答案：my。「我的」用 my。",
"diff": 4,
"text": "You can borrow ___ ruler.（你可以借我的尺）"
},
{
"id": "r12e2015",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "She puts ___ books in the bag.（她把她的書放進書包）",
"answer": "her",
"options": [
"her",
"him",
"she",
"his",
"hers"
,
"herself"
],
"hint": "「她的」用 her。",
"exp": "答案：her。「她的」用 her。",
"diff": 3,
"text": "She puts ___ books in the bag.（她把她的書放進書包）"
},
{
"id": "r12e2016",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "Our teacher likes ___ class very much.（老師很喜歡我們班）",
"answer": "our",
"options": [
"ours",
"we",
"us",
"their",
"our"
,
"ourselves"
],
"hint": "「我們的」用 our。",
"exp": "答案：our。「我們的」用 our。",
"diff": 4,
"text": "Our teacher likes ___ class very much.（老師很喜歡我們班）"
},
{
"id": "r12e2017",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "The blue hat is ___.（藍色帽子是你的）",
"answer": "yours",
"options": [
"yourself",
"you",
"your",
"yours",
"me"
,
"your's"
],
"hint": "句尾「你的」用 yours。",
"exp": "答案：yours。句尾「你的」用 yours。",
"diff": 3,
"text": "The blue hat is ___.（藍色帽子是你的）"
},
{
"id": "r12e2018",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "___ eraser is this? It is mine.（這是誰的橡皮擦？是我的）",
"answer": "Whose",
"options": [
"Whom",
"Who's",
"Whose",
"Who",
"What"
,
"Where"
],
"hint": "問誰的用 Whose。",
"exp": "答案：Whose。問誰的用 Whose。",
"diff": 4,
"text": "___ eraser is this? It is mine.（這是誰的橡皮擦？是我的）"
},
{
"id": "r12e2019",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "A giraffe is ___ than a horse.（長頸鹿比馬高）",
"answer": "taller",
"options": [
"tallest",
"more tall",
"taller",
"tall than",
"tall"
,
"tallar"
],
"hint": "比較級加 er。",
"exp": "答案：taller。比較級加 er。",
"diff": 3,
"text": "A giraffe is ___ than a horse.（長頸鹿比馬高）"
},
{
"id": "r12e2020",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "January is ___ than October here.（這裡一月比十月冷）",
"answer": "colder",
"options": [
"more cold",
"colder",
"coldest",
"cold",
"cold than"
,
"coldder"
],
"hint": "比較級加 er。",
"exp": "答案：colder。比較級加 er。",
"diff": 4,
"text": "January is ___ than October here.（這裡一月比十月冷）"
},
{
"id": "r12e2021",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "This road is ___ than that road.（這條路比那條寬）",
"answer": "wider",
"options": [
"wider",
"wide",
"more wide",
"widest",
"wide than"
,
"wideer"
],
"hint": "wide 去 e 加 r。",
"exp": "答案：wider。wide 去 e 加 r。",
"diff": 3,
"text": "This road is ___ than that road.（這條路比那條寬）"
},
{
"id": "r12e2022",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "My bag is ___ than yours.（我的書包比你的重）",
"answer": "heavier",
"options": [
"heavier",
"heaviest",
"heavyier",
"heavy",
"heavyer"
,
"heavyest"
],
"hint": "y 改 i 加 er。",
"exp": "答案：heavier。y 改 i 加 er。",
"diff": 4,
"text": "My bag is ___ than yours.（我的書包比你的重）"
},
{
"id": "r12e2023",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "A cheetah runs ___ than a dog.（獵豹跑得比狗快）",
"answer": "faster",
"options": [
"fastest",
"fast than",
"fastier",
"fast",
"faster"
,
"fastter"
],
"hint": "比較級加 er。",
"exp": "答案：faster。比較級加 er。",
"diff": 3,
"text": "A cheetah runs ___ than a dog.（獵豹跑得比狗快）"
},
{
"id": "r12e2024",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "This cake is ___ than that one.（這個蛋糕比那個甜）",
"answer": "sweeter",
"options": [
"sweet than",
"sweet",
"more sweet",
"sweetest",
"sweeter"
,
"sweetter"
],
"hint": "比較級加 er。",
"exp": "答案：sweeter。比較級加 er。",
"diff": 4,
"text": "This cake is ___ than that one.（這個蛋糕比那個甜）"
},
{
"id": "r12e2025",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "This afternoon is ___ than this morning.（今天下午比上午熱）",
"answer": "hotter",
"options": [
"hoter",
"hottest",
"more hot",
"hotter",
"hot"
,
"hotest"
],
"hint": "重複 t 加 er。",
"exp": "答案：hotter。重複 t 加 er。",
"diff": 3,
"text": "This afternoon is ___ than this morning.（今天下午比上午熱）"
},
{
"id": "r12e2026",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "A plane is ___ than a bus.（飛機比公車大）",
"answer": "bigger",
"options": [
"big",
"biger",
"bigger",
"more big",
"biggest"
,
"bigest"
],
"hint": "重複 g 加 er。",
"exp": "答案：bigger。重複 g 加 er。",
"diff": 4,
"text": "A plane is ___ than a bus.（飛機比公車大）"
},
{
"id": "r12e2027",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "This story is ___ than that story.（這個故事比那個有趣）",
"answer": "more interesting",
"options": [
"more interest",
"interesting",
"most interesting",
"more interesting",
"interestinger"
,
"more interested"
],
"hint": "長字用 more。",
"exp": "答案：more interesting。長字用 more。",
"diff": 3,
"text": "This story is ___ than that story.（這個故事比那個有趣）"
},
{
"id": "r12e2028",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "She is ___ than her sister.（她比她姐姐年輕）",
"answer": "younger",
"options": [
"younger",
"youngest",
"young",
"more young",
"young than"
,
"youngger"
],
"hint": "比較級加 er。",
"exp": "答案：younger。比較級加 er。",
"diff": 4,
"text": "She is ___ than her sister.（她比她姐姐年輕）"
},
{
"id": "r12e2029",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "Ice is ___ than water.（冰比水硬）",
"answer": "harder",
"options": [
"hardest",
"more hard",
"hard than",
"hard",
"harder"
,
"hardder"
],
"hint": "比較級加 er。",
"exp": "答案：harder。比較級加 er。",
"diff": 3,
"text": "Ice is ___ than water.（冰比水硬）"
},
{
"id": "r12e2030",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "This box is ___ than that box.（這個箱子比那個輕）",
"answer": "lighter",
"options": [
"lighter",
"lightest",
"light",
"light than",
"more light"
,
"lightter"
],
"hint": "比較級加 er。",
"exp": "答案：lighter。比較級加 er。",
"diff": 4,
"text": "This box is ___ than that box.（這個箱子比那個輕）"
},
{
"id": "r12e2031",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "Math is ___ than art for me.（對我來說數學比美術難）",
"answer": "harder",
"options": [
"hardest",
"hard than",
"hard",
"more hard",
"harder"
,
"hardder"
],
"hint": "比較級加 er。",
"exp": "答案：harder。比較級加 er。",
"diff": 3,
"text": "Math is ___ than art for me.（對我來說數學比美術難）"
},
{
"id": "r12e2032",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "A rabbit is ___ than a turtle.（兔子比烏龜快）",
"answer": "faster",
"options": [
"fast than",
"fastier",
"fast",
"fastest",
"faster"
,
"fastter"
],
"hint": "比較級加 er。",
"exp": "答案：faster。比較級加 er。",
"diff": 4,
"text": "A rabbit is ___ than a turtle.（兔子比烏龜快）"
},
{
"id": "r12e2033",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "This river is ___ than that river.（這條河比那條長）",
"answer": "longer",
"options": [
"longer",
"long",
"long than",
"longest",
"more long"
,
"longger"
],
"hint": "比較級加 er。",
"exp": "答案：longer。比較級加 er。",
"diff": 3,
"text": "This river is ___ than that river.（這條河比那條長）"
},
{
"id": "r12e2034",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "Grandpa walks ___ than Dad.（爺爺走得比爸爸慢）",
"answer": "more slowly",
"options": [
"more slowly",
"most slowly",
"more slow",
"slowly",
"slowlyer"
,
"slowlier"
],
"hint": "長字用 more。",
"exp": "答案：more slowly。長字用 more。",
"diff": 4,
"text": "Grandpa walks ___ than Dad.（爺爺走得比爸爸慢）"
},
{
"id": "r12e2035",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "Tom is the ___ boy in his class.（Tom 是班上最高的男生）",
"answer": "tallest",
"options": [
"tallest",
"taller",
"most tall",
"tall",
"tall than"
,
"tallist"
],
"hint": "最高級加 est。",
"exp": "答案：tallest。最高級加 est。",
"diff": 3,
"text": "Tom is the ___ boy in his class.（Tom 是班上最高的男生）"
},
{
"id": "r12e2036",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "This is the ___ day of the year.（這是一年中最熱的一天）",
"answer": "hottest",
"options": [
"hot",
"hottest",
"most hot",
"hotter",
"hotest"
,
"hotist"
],
"hint": "重複 t 加 est。",
"exp": "答案：hottest。重複 t 加 est。",
"diff": 4,
"text": "This is the ___ day of the year.（這是一年中最熱的一天）"
},
{
"id": "r12e2037",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "She is the ___ girl in school.（她是學校最年輕的女生）",
"answer": "youngest",
"options": [
"most young",
"youngest",
"young than",
"younger",
"young"
,
"youngist"
],
"hint": "最高級加 est。",
"exp": "答案：youngest。最高級加 est。",
"diff": 3,
"text": "She is the ___ girl in school.（她是學校最年輕的女生）"
},
{
"id": "r12e2038",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "Taipei 101 is the ___ building in Taiwan.（台北101是台灣最高的建築）",
"answer": "highest",
"options": [
"higher",
"highest",
"most high",
"high",
"high than"
,
"highist"
],
"hint": "最高級加 est。",
"exp": "答案：highest。最高級加 est。",
"diff": 4,
"text": "Taipei 101 is the ___ building in Taiwan.（台北101是台灣最高的建築）"
},
{
"id": "r12e2039",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "This cake is the ___ of all.（這個蛋糕是全部最甜的）",
"answer": "sweetest",
"options": [
"most sweet",
"sweetest",
"sweeter",
"sweet",
"sweet than"
,
"sweetist"
],
"hint": "最高級加 est。",
"exp": "答案：sweetest。最高級加 est。",
"diff": 3,
"text": "This cake is the ___ of all.（這個蛋糕是全部最甜的）"
},
{
"id": "r12e2040",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "A cheetah is the ___ animal on land.（獵豹是陸地上最快的動物）",
"answer": "fastest",
"options": [
"most fast",
"faster",
"fastest",
"fast",
"fast than"
,
"fastist"
],
"hint": "最高級加 est。",
"exp": "答案：fastest。最高級加 est。",
"diff": 4,
"text": "A cheetah is the ___ animal on land.（獵豹是陸地上最快的動物）"
},
{
"id": "r12e2041",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "Winter is the ___ season here.（冬天是這裡最冷的季節）",
"answer": "coldest",
"options": [
"most cold",
"cold than",
"colder",
"cold",
"coldest"
,
"coldist"
],
"hint": "最高級加 est。",
"exp": "答案：coldest。最高級加 est。",
"diff": 3,
"text": "Winter is the ___ season here.（冬天是這裡最冷的季節）"
},
{
"id": "r12e2042",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "This is the ___ box of the three.（這是三個箱子中最輕的）",
"answer": "lightest",
"options": [
"lighter",
"light than",
"lightest",
"most light",
"light"
,
"lightist"
],
"hint": "最高級加 est。",
"exp": "答案：lightest。最高級加 est。",
"diff": 4,
"text": "This is the ___ box of the three.（這是三個箱子中最輕的）"
},
{
"id": "r12e2043",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "Ben is the ___ student in class.（Ben 是班上最聰明的學生）",
"answer": "smartest",
"options": [
"smart",
"smart than",
"smartest",
"smarter",
"most smart"
,
"smartist"
],
"hint": "最高級加 est。",
"exp": "答案：smartest。最高級加 est。",
"diff": 3,
"text": "Ben is the ___ student in class.（Ben 是班上最聰明的學生）"
},
{
"id": "r12e2044",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "This river is the ___ in Taiwan.（這是台灣最長的河）",
"answer": "longest",
"options": [
"long than",
"most long",
"longer",
"longest",
"long"
,
"longist"
],
"hint": "最高級加 est。",
"exp": "答案：longest。最高級加 est。",
"diff": 4,
"text": "This river is the ___ in Taiwan.（這是台灣最長的河）"
},
{
"id": "r12e2045",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "That is the ___ story in the book.（那是書中最有趣的故事）",
"answer": "most interesting",
"options": [
"more interesting",
"most interesting",
"interesting",
"interestinger",
"interestingest"
,
"most interested"
],
"hint": "長字用 most。",
"exp": "答案：most interesting。長字用 most。",
"diff": 3,
"text": "That is the ___ story in the book.（那是書中最有趣的故事）"
},
{
"id": "r12e2046",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "Grandma is the ___ in my family.（奶奶是我家年紀最大的）",
"answer": "oldest",
"options": [
"old than",
"older",
"old",
"most old",
"oldest"
,
"oldist"
],
"hint": "最高級加 est。",
"exp": "答案：oldest。最高級加 est。",
"diff": 4,
"text": "Grandma is the ___ in my family.（奶奶是我家年紀最大的）"
},
{
"id": "r12e2047",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "We ___ to the zoo last Sunday.（我們上週日去動物園）",
"answer": "went",
"options": [
"going",
"goed",
"goes",
"went",
"go"
,
"gone"
],
"hint": "go 的過去式 went。",
"exp": "答案：went。go 的過去式 went。",
"diff": 3,
"text": "We ___ to the zoo last Sunday.（我們上週日去動物園）"
},
{
"id": "r12e2048",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "She ___ a letter to Grandma yesterday.（她昨天寫信給奶奶）",
"answer": "wrote",
"options": [
"wrote",
"write",
"writed",
"writes",
"writing"
,
"written"
],
"hint": "write 的過去式 wrote。",
"exp": "答案：wrote。write 的過去式 wrote。",
"diff": 4,
"text": "She ___ a letter to Grandma yesterday.（她昨天寫信給奶奶）"
},
{
"id": "r12e2049",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "They ___ soccer after school yesterday.（他們昨天放學後踢足球）",
"answer": "played",
"options": [
"played",
"playing",
"plaied",
"play",
"plays"
,
"playd"
],
"hint": "play 加 ed。",
"exp": "答案：played。play 加 ed。",
"diff": 3,
"text": "They ___ soccer after school yesterday.（他們昨天放學後踢足球）"
},
{
"id": "r12e2050",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "I ___ my homework last night.（我昨晚寫完功課）",
"answer": "finished",
"options": [
"finishes",
"finishd",
"finished",
"finishing",
"finish"
,
"finishs"
],
"hint": "finish 加 ed。",
"exp": "答案：finished。finish 加 ed。",
"diff": 4,
"text": "I ___ my homework last night.（我昨晚寫完功課）"
},
{
"id": "r12e2051",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "He ___ a big fish yesterday.（他昨天釣到一條大魚）",
"answer": "caught",
"options": [
"caught",
"catching",
"catched",
"catches",
"catch"
,
"caughted"
],
"hint": "catch 的過去式 caught。",
"exp": "答案：caught。catch 的過去式 caught。",
"diff": 3,
"text": "He ___ a big fish yesterday.（他昨天釣到一條大魚）"
},
{
"id": "r12e2052",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "Mom ___ a cake for my birthday yesterday.（昨天媽媽為我生日做蛋糕）",
"answer": "made",
"options": [
"making",
"made",
"make",
"maked",
"makes"
,
"maded"
],
"hint": "make 的過去式 made。",
"exp": "答案：made。make 的過去式 made。",
"diff": 4,
"text": "Mom ___ a cake for my birthday yesterday.（昨天媽媽為我生日做蛋糕）"
},
{
"id": "r12e2053",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "The boys ___ in the river last summer.（男孩們去年夏天在河裡游泳）",
"answer": "swam",
"options": [
"swimming",
"swam",
"swims",
"swim",
"swimed"
,
"swammed"
],
"hint": "swim 的過去式 swam。",
"exp": "答案：swam。swim 的過去式 swam。",
"diff": 3,
"text": "The boys ___ in the river last summer.（男孩們去年夏天在河裡游泳）"
},
{
"id": "r12e2054",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "Amy ___ two songs at the school show yesterday.（昨天Amy 在學校表演唱了兩首歌）",
"answer": "sang",
"options": [
"sings",
"sing",
"singed",
"sang",
"singing"
,
"sanged"
],
"hint": "sing 的過去式 sang。",
"exp": "答案：sang。sing 的過去式 sang。",
"diff": 4,
"text": "Amy ___ two songs at the school show yesterday.（昨天Amy 在學校表演唱了兩首歌）"
},
{
"id": "r12e2055",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "Dad ___ me a new bike yesterday.（昨天爸爸買了一輛新腳踏車給我）",
"answer": "bought",
"options": [
"buys",
"buy",
"buying",
"bought",
"buyed"
,
"boughted"
],
"hint": "buy 的過去式 bought。",
"exp": "答案：bought。buy 的過去式 bought。",
"diff": 3,
"text": "Dad ___ me a new bike yesterday.（昨天爸爸買了一輛新腳踏車給我）"
},
{
"id": "r12e2056",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "I ___ a rainbow this morning.（我今早看到彩虹）",
"answer": "saw",
"options": [
"sees",
"seed",
"seeing",
"saw",
"see"
,
"seen"
],
"hint": "see 的過去式 saw。",
"exp": "答案：saw。see 的過去式 saw。",
"diff": 4,
"text": "I ___ a rainbow this morning.（我今早看到彩虹）"
},
{
"id": "r12e2057",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "The twins ___ home by bus yesterday.（雙胞胎昨天搭公車回家）",
"answer": "went",
"options": [
"go",
"going",
"went",
"goed",
"goes"
,
"gone"
],
"hint": "go 的過去式 went。",
"exp": "答案：went。go 的過去式 went。",
"diff": 3,
"text": "The twins ___ home by bus yesterday.（雙胞胎昨天搭公車回家）"
},
{
"id": "r12e2058",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "He ___ his lunch at twelve yesterday.（昨天他十二點吃午餐）",
"answer": "ate",
"options": [
"eated",
"eat",
"ate",
"eating",
"eats"
,
"eaten"
],
"hint": "eat 的過去式 ate。",
"exp": "答案：ate。eat 的過去式 ate。",
"diff": 4,
"text": "He ___ his lunch at twelve yesterday.（昨天他十二點吃午餐）"
},
{
"id": "r12e2059",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "We ___ pictures in art class yesterday.（昨天我們在美術課畫圖）",
"answer": "drew",
"options": [
"draws",
"drawed",
"draw",
"drawing",
"drew"
,
"drawn"
],
"hint": "draw 的過去式 drew。",
"exp": "答案：drew。draw 的過去式 drew。",
"diff": 3,
"text": "We ___ pictures in art class yesterday.（昨天我們在美術課畫圖）"
},
{
"id": "r12e2060",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "She ___ to my house last night.（她昨晚來我家）",
"answer": "came",
"options": [
"come",
"came",
"comed",
"comes",
"coming"
,
"comming"
],
"hint": "come 的過去式 came。",
"exp": "答案：came。come 的過去式 came。",
"diff": 4,
"text": "She ___ to my house last night.（她昨晚來我家）"
},
{
"id": "r12e2061",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "I ___ my keys yesterday.（我昨天弄丟鑰匙）",
"answer": "lost",
"options": [
"lose",
"losing",
"lost",
"loses",
"losed"
,
"losted"
],
"hint": "lose 的過去式 lost。",
"exp": "答案：lost。lose 的過去式 lost。",
"diff": 3,
"text": "I ___ my keys yesterday.（我昨天弄丟鑰匙）"
},
{
"id": "r12e2062",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "They ___ a movie last Friday.（他們上週五看電影）",
"answer": "watched",
"options": [
"watch",
"watchd",
"watches",
"watched",
"watching"
,
"watchs"
],
"hint": "watch 加 ed。",
"exp": "答案：watched。watch 加 ed。",
"diff": 4,
"text": "They ___ a movie last Friday.（他們上週五看電影）"
},
{
"id": "r12e2063",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "He ___ very fast in the race yesterday.（昨天他在比賽跑很快）",
"answer": "ran",
"options": [
"ran",
"run",
"running",
"runed",
"runs"
,
"runned"
],
"hint": "run 的過去式 ran。",
"exp": "答案：ran。run 的過去式 ran。",
"diff": 3,
"text": "He ___ very fast in the race yesterday.（昨天他在比賽跑很快）"
},
{
"id": "r12e2064",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "We ___ English words yesterday.（我們昨天學英文單字）",
"answer": "learned",
"options": [
"learning",
"learns",
"learn",
"learned",
"learnd"
,
"learnned"
],
"hint": "learn 加 ed。",
"exp": "答案：learned。learn 加 ed。",
"diff": 4,
"text": "We ___ English words yesterday.（我們昨天學英文單字）"
},
{
"id": "r12e2065",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "She ___ her friend a gift yesterday.（昨天她給朋友一份禮物）",
"answer": "gave",
"options": [
"gived",
"gives",
"giving",
"gave",
"give"
,
"given"
],
"hint": "give 的過去式 gave。",
"exp": "答案：gave。give 的過去式 gave。",
"diff": 3,
"text": "She ___ her friend a gift yesterday.（昨天她給朋友一份禮物）"
},
{
"id": "r12e2066",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "I ___ well last night.（我昨晚睡得很好）",
"answer": "slept",
"options": [
"sleep",
"sleeping",
"sleeps",
"sleeped",
"slept"
,
"sleept"
],
"hint": "sleep 的過去式 slept。",
"exp": "答案：slept。sleep 的過去式 slept。",
"diff": 4,
"text": "I ___ well last night.（我昨晚睡得很好）"
},
{
"id": "r12e2067",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 begin 的過去式是哪一個？",
"answer": "began",
"options": [
"to begin",
"began",
"begins",
"beginning",
"begined"
,
"begun"
],
"hint": "想想動詞表。",
"exp": "答案：began。begin 的過去式是 began。",
"diff": 3,
"text": "動詞 begin 的過去式是哪一個？"
},
{
"id": "r12e2068",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "「break → ___」空格應該填哪一個？",
"answer": "broke",
"options": [
"breaked",
"breaks",
"breaking",
"to break",
"broke"
,
"broken"
],
"hint": "想想動詞表。",
"exp": "答案：broke。break 的過去式是 broke。",
"diff": 4,
"text": "「break → ___」空格應該填哪一個？"
},
{
"id": "r12e2069",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "choose 的過去式，選正確的一個：",
"answer": "chose",
"options": [
"chooses",
"choosing",
"chose",
"choosed",
"to choose"
,
"chosen"
],
"hint": "想想動詞表。",
"exp": "答案：chose。choose 的過去式是 chose。",
"diff": 3,
"text": "choose 的過去式，選正確的一個："
},
{
"id": "r12e2070",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "把 drink 變成過去式是哪一個？",
"answer": "drank",
"options": [
"drinked",
"drank",
"drinks",
"to drink",
"drinking"
,
"drunk"
],
"hint": "想想動詞表。",
"exp": "答案：drank。drink 的過去式是 drank。",
"diff": 4,
"text": "把 drink 變成過去式是哪一個？"
},
{
"id": "r12e2071",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 drive 的過去式是哪一個？",
"answer": "drove",
"options": [
"drove",
"to drive",
"drives",
"drived",
"driving"
,
"driven"
],
"hint": "想想動詞表。",
"exp": "答案：drove。drive 的過去式是 drove。",
"diff": 3,
"text": "動詞 drive 的過去式是哪一個？"
},
{
"id": "r12e2072",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "「fall → ___」空格應該填哪一個？",
"answer": "fell",
"options": [
"falling",
"falled",
"fell",
"to fall",
"falls"
,
"fallen"
],
"hint": "想想動詞表。",
"exp": "答案：fell。fall 的過去式是 fell。",
"diff": 4,
"text": "「fall → ___」空格應該填哪一個？"
},
{
"id": "r12e2073",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "forget 的過去式，選正確的一個：",
"answer": "forgot",
"options": [
"forgot",
"forgetting",
"forgets",
"to forget",
"forgeted"
,
"forgotten"
],
"hint": "想想動詞表。",
"exp": "答案：forgot。forget 的過去式是 forgot。",
"diff": 3,
"text": "forget 的過去式，選正確的一個："
},
{
"id": "r12e2074",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "把 get 變成過去式是哪一個？",
"answer": "got",
"options": [
"to get",
"getted",
"gets",
"getting",
"got"
,
"gotten"
],
"hint": "想想動詞表。",
"exp": "答案：got。get 的過去式是 got。",
"diff": 4,
"text": "把 get 變成過去式是哪一個？"
},
{
"id": "r12e2075",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 grow 的過去式是哪一個？",
"answer": "grew",
"options": [
"grew",
"grows",
"growing",
"growed",
"to grow"
,
"grown"
],
"hint": "想想動詞表。",
"exp": "答案：grew。grow 的過去式是 grew。",
"diff": 3,
"text": "動詞 grow 的過去式是哪一個？"
},
{
"id": "r12e2076",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "「hear → ___」空格應該填哪一個？",
"answer": "heard",
"options": [
"heard",
"hears",
"hearing",
"heared",
"to hear"
,
"hear"
],
"hint": "想想動詞表。",
"exp": "答案：heard。hear 的過去式是 heard。",
"diff": 4,
"text": "「hear → ___」空格應該填哪一個？"
},
{
"id": "r12e2077",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "hold 的過去式，選正確的一個：",
"answer": "held",
"options": [
"held",
"holds",
"to hold",
"holding",
"holded"
,
"hold"
],
"hint": "想想動詞表。",
"exp": "答案：held。hold 的過去式是 held。",
"diff": 3,
"text": "hold 的過去式，選正確的一個："
},
{
"id": "r12e2078",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "把 know 變成過去式是哪一個？",
"answer": "knew",
"options": [
"knows",
"knowed",
"knowing",
"knew",
"to know"
,
"known"
],
"hint": "想想動詞表。",
"exp": "答案：knew。know 的過去式是 knew。",
"diff": 4,
"text": "把 know 變成過去式是哪一個？"
},
{
"id": "r12e2079",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 pay 的過去式是哪一個？",
"answer": "paid",
"options": [
"paid",
"paying",
"pays",
"to pay",
"payed"
,
"pay"
],
"hint": "想想動詞表。",
"exp": "答案：paid。pay 的過去式是 paid。",
"diff": 3,
"text": "動詞 pay 的過去式是哪一個？"
},
{
"id": "r12e2080",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "「say → ___」空格應該填哪一個？",
"answer": "said",
"options": [
"says",
"sayed",
"said",
"saying",
"to say"
,
"say"
],
"hint": "想想動詞表。",
"exp": "答案：said。say 的過去式是 said。",
"diff": 4,
"text": "「say → ___」空格應該填哪一個？"
},
{
"id": "r12e2081",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "sell 的過去式，選正確的一個：",
"answer": "sold",
"options": [
"sells",
"selling",
"sold",
"to sell",
"selled"
,
"sell"
],
"hint": "想想動詞表。",
"exp": "答案：sold。sell 的過去式是 sold。",
"diff": 3,
"text": "sell 的過去式，選正確的一個："
},
{
"id": "r12e2082",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "把 send 變成過去式是哪一個？",
"answer": "sent",
"options": [
"sending",
"sended",
"to send",
"sent",
"sends"
,
"send"
],
"hint": "想想動詞表。",
"exp": "答案：sent。send 的過去式是 sent。",
"diff": 4,
"text": "把 send 變成過去式是哪一個？"
},
{
"id": "r12e2083",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 show 的過去式是哪一個？",
"answer": "showed",
"options": [
"showing",
"shows",
"showd",
"showed",
"to show"
,
"shown"
],
"hint": "想想動詞表。",
"exp": "答案：showed。show 的過去式是 showed。",
"diff": 3,
"text": "動詞 show 的過去式是哪一個？"
},
{
"id": "r13g2001",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "___ tail is long.（那隻猴子的尾巴很長）",
"answer": "The monkey's",
"options": [
"The monkeys",
"The monkey's",
"The monkey",
"Monkeys",
"The monkey is"
,
"The monkeys'"
],
"hint": "一隻猴子的，加 's。",
"exp": "答案：The monkey's。一隻猴子加 's：The monkey's tail。",
"diff": 3,
"text": "___ tail is long.（那隻猴子的尾巴很長）"
},
{
"id": "r13g2002",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "___ room is clean.（我妹妹的房間很乾淨）",
"answer": "My sister's",
"options": [
"My sisters",
"My sister",
"My sister's",
"Sisters",
"My sister is"
,
"My sisters's"
],
"hint": "妹妹的，加 's。",
"exp": "答案：My sister's。my sister 加 's 表示妹妹的。",
"diff": 4,
"text": "___ room is clean.（我妹妹的房間很乾淨）"
},
{
"id": "r13g2003",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "___ toys are on the floor.（孩子們的玩具在地板上）",
"answer": "The children's",
"options": [
"The childrens",
"The children",
"Childrens'",
"The children's",
"The childs'"
,
"The children is"
],
"hint": "children 後加 's。",
"exp": "答案：The children's。children 不以 s 結尾，加 's。",
"diff": 3,
"text": "___ toys are on the floor.（孩子們的玩具在地板上）"
},
{
"id": "r13g2004",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "___ nests are in the tree.（鳥兒們的巢在樹上）",
"answer": "The birds'",
"options": [
"The bird's",
"The birds'",
"The birds",
"Birds",
"The bird"
,
"The birds's"
],
"hint": "很多鳥，s 後加 '。",
"exp": "答案：The birds'。複數 birds 以 s 結尾，只加 '。",
"diff": 4,
"text": "___ nests are in the tree.（鳥兒們的巢在樹上）"
},
{
"id": "r13g2005",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "___ hat is red.（我爸爸的帽子是紅色的）",
"answer": "My father's",
"options": [
"My fathers",
"My father",
"Fathers",
"My father's",
"My father is"
,
"My fathers'"
],
"hint": "爸爸的，加 's。",
"exp": "答案：My father's。my father 加 's 表示爸爸的。",
"diff": 3,
"text": "___ hat is red.（我爸爸的帽子是紅色的）"
},
{
"id": "r13g2006",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "___ classroom is big.（學生們的教室很大）",
"answer": "The students'",
"options": [
"The student's",
"The students",
"The students'",
"Students",
"The student"
,
"The students's"
],
"hint": "學生們，s 後加 '。",
"exp": "答案：The students'。複數 students 以 s 結尾，只加 '。",
"diff": 4,
"text": "___ classroom is big.（學生們的教室很大）"
},
{
"id": "r13g2007",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "___ bag is under the desk.（老師的書包在桌子下面）",
"answer": "The teacher's",
"options": [
"The teachers",
"The teacher",
"The teacher's",
"Teachers",
"The teacher is"
,
"The teachers's"
],
"hint": "老師的，加 's。",
"exp": "答案：The teacher's。the teacher 加 's 表示老師的。",
"diff": 3,
"text": "___ bag is under the desk.（老師的書包在桌子下面）"
},
{
"id": "r13g2008",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "___ ears are long.（兔子們的耳朵很長）",
"answer": "The rabbits'",
"options": [
"The rabbit's",
"The rabbits",
"Rabbits",
"The rabbits'",
"The rabbit"
,
"The rabbits's"
],
"hint": "很多兔子，s 後加 '。",
"exp": "答案：The rabbits'。複數 rabbits 以 s 結尾，只加 '。",
"diff": 4,
"text": "___ ears are long.（兔子們的耳朵很長）"
},
{
"id": "r13g2009",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "This is ___ umbrella.（這是她的雨傘）",
"answer": "her",
"options": [
"hers",
"she",
"her",
"she's",
"him"
,
"herself"
],
"hint": "名詞前用 her。",
"exp": "答案：her。her umbrella，她的雨傘。",
"diff": 3,
"text": "This is ___ umbrella.（這是她的雨傘）"
},
{
"id": "r13g2010",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "Those books are ___.（那些書是我們的）",
"answer": "ours",
"options": [
"our",
"we",
"us",
"ours",
"ourselves"
,
"our's"
],
"hint": "句尾用 ours。",
"exp": "答案：ours。Those books are ours。",
"diff": 4,
"text": "Those books are ___.（那些書是我們的）"
},
{
"id": "r13g2011",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "___ house is near the park.（他們的房子在公園附近）",
"answer": "Their",
"options": [
"Theirs",
"They",
"Them",
"Their",
"They're"
,
"Themselves"
],
"hint": "句首「他們的」用 Their。",
"exp": "答案：Their。Their house is near the park。",
"diff": 3,
"text": "___ house is near the park.（他們的房子在公園附近）"
},
{
"id": "r13g2012",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "基本句型",
"unitId": "en-g2-pattern",
"tag": "英文・所有格",
"q": "The dog wags ___ tail.（狗搖牠的尾巴）",
"answer": "its",
"options": [
"it's",
"it",
"their",
"its",
"it is"
,
"itself"
],
"hint": "「牠的」用 its。",
"exp": "答案：its。its tail，牠的尾巴。",
"diff": 4,
"text": "The dog wags ___ tail.（狗搖牠的尾巴）"
},
{
"id": "r13g2013",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "A bus is ___ than a bike.（公車比腳踏車大）",
"answer": "bigger",
"options": [
"biggest",
"more big",
"bigger",
"big than",
"big"
,
"biger"
],
"hint": "比較級加 er 並重複 g。",
"exp": "答案：bigger。bigger than，比……大。",
"diff": 3,
"text": "A bus is ___ than a bike.（公車比腳踏車大）"
},
{
"id": "r13g2014",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "Winter is ___ than summer.（冬天比夏天冷）",
"answer": "colder",
"options": [
"coldest",
"colder",
"more cold",
"cold than",
"cold"
,
"coldder"
],
"hint": "比較級加 er。",
"exp": "答案：colder。colder than，比……冷。",
"diff": 4,
"text": "Winter is ___ than summer.（冬天比夏天冷）"
},
{
"id": "r13g2015",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "This box is ___ than that one.（這個箱子比那個重）",
"answer": "heavier",
"options": [
"heaviest",
"heavyier",
"heavy than",
"heavier",
"heavy"
,
"heavyer"
],
"hint": "y 改 i 再加 er。",
"exp": "答案：heavier。heavy 改 heavier。",
"diff": 3,
"text": "This box is ___ than that one.（這個箱子比那個重）"
},
{
"id": "r13g2016",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "My brother is ___ than my sister.（我哥哥比我姐姐大）",
"answer": "older",
"options": [
"oldest",
"more old",
"older",
"old than",
"old"
,
"oldder"
],
"hint": "比較級加 er。",
"exp": "答案：older。older than，比……大。",
"diff": 4,
"text": "My brother is ___ than my sister.（我哥哥比我姐姐大）"
},
{
"id": "r13g2017",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "A rabbit runs ___ than a turtle.（兔子跑得比烏龜快）",
"answer": "faster",
"options": [
"fastest",
"fastier",
"fast than",
"fast",
"faster"
,
"fastter"
],
"hint": "比較級加 er。",
"exp": "答案：faster。faster than，比……快。",
"diff": 3,
"text": "A rabbit runs ___ than a turtle.（兔子跑得比烏龜快）"
},
{
"id": "r13g2018",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "The soup is ___ than the tea.（湯比茶燙）",
"answer": "hotter",
"options": [
"hotest",
"more hot",
"hotter",
"hot than",
"hot"
,
"hoter"
],
"hint": "重複 t 再加 er。",
"exp": "答案：hotter。hot 改 hotter，湯比茶燙。",
"diff": 4,
"text": "The soup is ___ than the tea.（湯比茶燙）"
},
{
"id": "r13g2019",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "My hair is ___ than yours.（我的頭髮比你的長）",
"answer": "longer",
"options": [
"longest",
"longer",
"more long",
"long than",
"long"
,
"longger"
],
"hint": "比較級加 er。",
"exp": "答案：longer。longer than，比……長。",
"diff": 3,
"text": "My hair is ___ than yours.（我的頭髮比你的長）"
},
{
"id": "r13g2020",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "English is ___ than math for me.（對我來說，英文比數學容易）",
"answer": "easier",
"options": [
"easiest",
"more easy",
"easy than",
"easier",
"easy"
,
"easyer"
],
"hint": "y 改 i 再加 er。",
"exp": "答案：easier。easy 改 easier。",
"diff": 4,
"text": "English is ___ than math for me.（對我來說，英文比數學容易）"
},
{
"id": "r13g2021",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "The red apple is ___ than the green one.（紅蘋果比青蘋果甜）",
"answer": "sweeter",
"options": [
"sweetest",
"sweeter",
"more sweet",
"sweet than",
"sweet"
,
"sweetter"
],
"hint": "比較級加 er。",
"exp": "答案：sweeter。sweeter than，比……甜。",
"diff": 3,
"text": "The red apple is ___ than the green one.（紅蘋果比青蘋果甜）"
},
{
"id": "r13g2022",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "My bag is ___ than yours.（我的書包比你的小）",
"answer": "smaller",
"options": [
"smallest",
"more small",
"small than",
"smaller",
"small"
,
"smallar"
],
"hint": "比較級加 er。",
"exp": "答案：smaller。smaller than，比……小。",
"diff": 4,
"text": "My bag is ___ than yours.（我的書包比你的小）"
},
{
"id": "r13g2023",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・比較級",
"q": "This story is ___ than that one.（這個故事比那個有趣）",
"answer": "more interesting",
"options": [
"interestinger",
"interesting",
"most interesting",
"more interesting",
"interesting than"
,
"more interested"
],
"hint": "長形容詞用 more。",
"exp": "答案：more interesting。more interesting than。",
"diff": 3,
"text": "This story is ___ than that one.（這個故事比那個有趣）"
},
{
"id": "r13g2024",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "He is the ___ runner in our class.（他是我們班跑最快的人）",
"answer": "fastest",
"options": [
"faster",
"fastier",
"fastest",
"fast than",
"fast"
,
"fastist"
],
"hint": "最高級加 est。",
"exp": "答案：fastest。the fastest，最快的。",
"diff": 4,
"text": "He is the ___ runner in our class.（他是我們班跑最快的人）"
},
{
"id": "r13g2025",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "This is the ___ day of the year.（這是一年中最冷的一天）",
"answer": "coldest",
"options": [
"colder",
"coldest",
"more cold",
"cold than",
"cold"
,
"coldist"
],
"hint": "最高級加 est。",
"exp": "答案：coldest。the coldest，最冷的。",
"diff": 3,
"text": "This is the ___ day of the year.（這是一年中最冷的一天）"
},
{
"id": "r13g2026",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "The elephant is the ___ animal in the zoo.（大象是動物園裡最大的動物）",
"answer": "biggest",
"options": [
"bigger",
"more big",
"big than",
"biggest",
"big"
,
"bigest"
],
"hint": "重複 g 再加 est。",
"exp": "答案：biggest。the biggest，最大的。",
"diff": 4,
"text": "The elephant is the ___ animal in the zoo.（大象是動物園裡最大的動物）"
},
{
"id": "r13g2027",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "She is the ___ girl in her family.（她是家裡最小的女孩）",
"answer": "youngest",
"options": [
"younger",
"more young",
"youngest",
"young than",
"young"
,
"youngist"
],
"hint": "最高級加 est。",
"exp": "答案：youngest。the youngest，最小的。",
"diff": 3,
"text": "She is the ___ girl in her family.（她是家裡最小的女孩）"
},
{
"id": "r13g2028",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "Taipei 101 was the ___ building in the world.（台北101曾是世界最高的建築）",
"answer": "highest",
"options": [
"higher",
"more high",
"high than",
"high",
"highest"
,
"highist"
],
"hint": "最高級加 est。",
"exp": "答案：highest。the highest，最高的。",
"diff": 4,
"text": "Taipei 101 was the ___ building in the world.（台北101曾是世界最高的建築）"
},
{
"id": "r13g2029",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "This is the ___ book of the three.（三本書裡，這本最薄）",
"answer": "thinnest",
"options": [
"thiner",
"thinest",
"thinnest",
"thin than",
"thin"
,
"thinner"
],
"hint": "重複 n 再加 est。",
"exp": "答案：thinnest。thin 改 thinnest。",
"diff": 3,
"text": "This is the ___ book of the three.（三本書裡，這本最薄）"
},
{
"id": "r13g2030",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "July is the ___ month of the year.（七月是一年中最熱的月份）",
"answer": "hottest",
"options": [
"hotter",
"more hot",
"hot than",
"hottest",
"hot"
,
"hotest"
],
"hint": "重複 t 再加 est。",
"exp": "答案：hottest。hot 改 hottest。",
"diff": 4,
"text": "July is the ___ month of the year.（七月是一年中最熱的月份）"
},
{
"id": "r13g2031",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "He is the ___ student in our class.（他是我們班最聰明的學生）",
"answer": "smartest",
"options": [
"smarter",
"smartest",
"more smart",
"smart than",
"smart"
,
"smartist"
],
"hint": "最高級加 est。",
"exp": "答案：smartest。the smartest，最聰明的。",
"diff": 3,
"text": "He is the ___ student in our class.（他是我們班最聰明的學生）"
},
{
"id": "r13g2032",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "can／like 句型",
"unitId": "en-g3-pattern",
"tag": "英文・最高級",
"q": "This is the ___ cake in the shop.（這是店裡最美味的蛋糕）",
"answer": "most delicious",
"options": [
"deliciouser",
"more delicious",
"delicious than",
"most delicious",
"delicious"
,
"deliciousest"
],
"hint": "長形容詞用 most。",
"exp": "答案：most delicious。the most delicious。",
"diff": 4,
"text": "This is the ___ cake in the shop.（這是店裡最美味的蛋糕）"
},
{
"id": "r13g2033",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "Last night, we ___ a movie at home.（我們昨晚在家看電影）",
"answer": "watched",
"options": [
"watch",
"watches",
"watched",
"watching",
"to watch"
,
"watchd"
],
"hint": "last night 用過去式。",
"exp": "答案：watched。watch 的過去式是 watched。",
"diff": 3,
"text": "Last night, we ___ a movie at home.（我們昨晚在家看電影）"
},
{
"id": "r13g2034",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "She ___ her homework yesterday.（她昨天做完功課）",
"answer": "did",
"options": [
"do",
"does",
"doing",
"did",
"done"
,
"doed"
],
"hint": "yesterday 用過去式。",
"exp": "答案：did。do 的過去式是 did。",
"diff": 4,
"text": "She ___ her homework yesterday.（她昨天做完功課）"
},
{
"id": "r13g2035",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "We ___ basketball in the park yesterday.（我們昨天在公園打籃球）",
"answer": "played",
"options": [
"play",
"plays",
"playing",
"to play",
"played"
,
"plaied"
],
"hint": "yesterday 用過去式。",
"exp": "答案：played。play 的過去式是 played。",
"diff": 3,
"text": "We ___ basketball in the park yesterday.（我們昨天在公園打籃球）"
},
{
"id": "r13g2036",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "I ___ a letter to Grandma last week.（我上週寫信給奶奶）",
"answer": "wrote",
"options": [
"write",
"writes",
"wrote",
"writing",
"written"
,
"writed"
],
"hint": "last week 用過去式。",
"exp": "答案：wrote。write 的過去式是 wrote。",
"diff": 4,
"text": "I ___ a letter to Grandma last week.（我上週寫信給奶奶）"
},
{
"id": "r13g2037",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "The baby ___ all night last night.（寶寶昨晚整晚哭）",
"answer": "cried",
"options": [
"cry",
"cries",
"crying",
"cried",
"crys"
,
"cryed"
],
"hint": "y 改 i 再加 ed。",
"exp": "答案：cried。cry 改 cried。",
"diff": 3,
"text": "The baby ___ all night last night.（寶寶昨晚整晚哭）"
},
{
"id": "r13g2038",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "We ___ to the beach last Sunday.（我們上週日去海邊）",
"answer": "went",
"options": [
"go",
"goes",
"going",
"gone",
"went"
,
"goed"
],
"hint": "last Sunday 用過去式。",
"exp": "答案：went。go 的過去式是 went。",
"diff": 4,
"text": "We ___ to the beach last Sunday.（我們上週日去海邊）"
},
{
"id": "r13g2039",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "She ___ her wallet on the bus yesterday.（她昨天在公車上弄丟錢包）",
"answer": "lost",
"options": [
"lose",
"loses",
"losing",
"lost",
"losted"
,
"losed"
],
"hint": "lose 的過去式不規則。",
"exp": "答案：lost。lose 的過去式是 lost。",
"diff": 3,
"text": "She ___ her wallet on the bus yesterday.（她昨天在公車上弄丟錢包）"
},
{
"id": "r13g2040",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "Mom ___ a cake for my birthday yesterday.（媽媽昨天為我生日做了一個蛋糕）",
"answer": "made",
"options": [
"make",
"makes",
"making",
"maked",
"made"
,
"maded"
],
"hint": "make 的過去式不規則。",
"exp": "答案：made。make 的過去式是 made。",
"diff": 4,
"text": "Mom ___ a cake for my birthday yesterday.（媽媽昨天為我生日做了一個蛋糕）"
},
{
"id": "r13g2041",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "The cat ___ on the sofa last night.（貓昨晚睡在沙發上）",
"answer": "slept",
"options": [
"sleep",
"sleeps",
"sleeping",
"slept",
"sleeped"
,
"slepted"
],
"hint": "sleep 的過去式不規則。",
"exp": "答案：slept。sleep 的過去式是 slept。",
"diff": 3,
"text": "The cat ___ on the sofa last night.（貓昨晚睡在沙發上）"
},
{
"id": "r13g2042",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "I ___ my teeth before bed last night.（我昨晚睡前刷牙）",
"answer": "brushed",
"options": [
"brush",
"brushes",
"brushed",
"brushing",
"to brush"
,
"brushd"
],
"hint": "last night 用過去式。",
"exp": "答案：brushed。brush 的過去式是 brushed。",
"diff": 4,
"text": "I ___ my teeth before bed last night.（我昨晚睡前刷牙）"
},
{
"id": "r13g2043",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "They ___ in the pool yesterday.（他們昨天在泳池游泳）",
"answer": "swam",
"options": [
"swim",
"swims",
"swimming",
"swimed",
"swam"
,
"swimmed"
],
"hint": "swim 的過去式不規則。",
"exp": "答案：swam。swim 的過去式是 swam。",
"diff": 3,
"text": "They ___ in the pool yesterday.（他們昨天在泳池游泳）"
},
{
"id": "r13g2044",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・過去式句子",
"q": "She ___ a song at the party last night.（她昨晚在派對上唱了一首歌）",
"answer": "sang",
"options": [
"sing",
"sings",
"singing",
"sang",
"singed"
,
"sanged"
],
"hint": "sing 的過去式不規則。",
"exp": "答案：sang。sing 的過去式是 sang。",
"diff": 4,
"text": "She ___ a song at the party last night.（她昨晚在派對上唱了一首歌）"
},
{
"id": "r13g2045",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 bend 的過去式是哪一個？",
"answer": "bent",
"options": [
"bentted",
"bends",
"bent",
"bending",
"been"
,
"bend"
],
"hint": "想想不規則變化。",
"exp": "答案：bent。bend 的過去式是 bent。",
"diff": 3,
"text": "動詞 bend 的過去式是哪一個？"
},
{
"id": "r13g2046",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 dig 的過去式是哪一個？",
"answer": "dug",
"options": [
"digged",
"digs",
"digging",
"dug",
"digen"
,
"dig"
],
"hint": "想想不規則變化。",
"exp": "答案：dug。dig 的過去式是 dug。",
"diff": 4,
"text": "動詞 dig 的過去式是哪一個？"
},
{
"id": "r13g2047",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 fall 的過去式是哪一個？",
"answer": "fell",
"options": [
"falled",
"falls",
"falling",
"fallen",
"fell"
,
"fall"
],
"hint": "想想不規則變化。",
"exp": "答案：fell。fall 的過去式是 fell。",
"diff": 3,
"text": "動詞 fall 的過去式是哪一個？"
},
{
"id": "r13g2048",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 fly 的過去式是哪一個？",
"answer": "flew",
"options": [
"flyed",
"flies",
"flying",
"flew",
"flown"
,
"fly"
],
"hint": "想想不規則變化。",
"exp": "答案：flew。fly 的過去式是 flew。",
"diff": 4,
"text": "動詞 fly 的過去式是哪一個？"
},
{
"id": "r13g2049",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 hit 的過去式是哪一個？",
"answer": "hit",
"options": [
"hitted",
"hits",
"hitting",
"hit",
"hot"
,
"hited"
],
"hint": "這個動詞過去式不變。",
"exp": "答案：hit。hit 的過去式還是 hit。",
"diff": 3,
"text": "動詞 hit 的過去式是哪一個？"
},
{
"id": "r13g2050",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 know 的過去式是哪一個？",
"answer": "knew",
"options": [
"knowed",
"knows",
"knowing",
"known",
"knew"
,
"know"
],
"hint": "想想不規則變化。",
"exp": "答案：knew。know 的過去式是 knew。",
"diff": 4,
"text": "動詞 know 的過去式是哪一個？"
},
{
"id": "r13g2051",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 sell 的過去式是哪一個？",
"answer": "sold",
"options": [
"selled",
"sells",
"selling",
"sold",
"selt"
,
"sell"
],
"hint": "想想不規則變化。",
"exp": "答案：sold。sell 的過去式是 sold。",
"diff": 3,
"text": "動詞 sell 的過去式是哪一個？"
},
{
"id": "r13g2052",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 send 的過去式是哪一個？",
"answer": "sent",
"options": [
"sended",
"sends",
"sending",
"sent",
"sendt"
,
"send"
],
"hint": "想想不規則變化。",
"exp": "答案：sent。send 的過去式是 sent。",
"diff": 4,
"text": "動詞 send 的過去式是哪一個？"
},
{
"id": "r13g2053",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 break 的過去式是哪一個？",
"answer": "broke",
"options": [
"breaked",
"breaks",
"breaking",
"broken",
"broke"
,
"break"
],
"hint": "想想不規則變化。",
"exp": "答案：broke。break 的過去式是 broke。",
"diff": 3,
"text": "動詞 break 的過去式是哪一個？"
},
{
"id": "r13g2054",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "現在式第三人稱",
"unitId": "en-g3-third",
"tag": "英文・動詞表（過去式）",
"q": "動詞 drink 的過去式是哪一個？",
"answer": "drank",
"options": [
"drinked",
"drinks",
"drinking",
"drunk",
"drank"
,
"drink"
],
"hint": "想想不規則變化。",
"exp": "答案：drank。drink 的過去式是 drank。",
"diff": 4,
"text": "動詞 drink 的過去式是哪一個？"
},
{
"id": "k2c7001",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・生字",
"unitId": "CHI-K7-G2-01",
"zc": "shape",
"tag": "國語・二上第七課",
"q": "「她在逛ㄐㄧㄝ買東西」，「ㄐㄧㄝ」是哪個字？",
"answer": "街",
"options": [
"皆",
"街",
"階",
"接",
"節"
,
"揭"
],
"hint": "逛街就是在街上走走看看。",
"exp": "答案：街。「逛街」是在街道上走走看看、買東西；接是接住、節是節日、階是台階、皆是全部。",
"diff": 2,
"text": "「她在逛ㄐㄧㄝ買東西」，「ㄐㄧㄝ」是哪個字？"
},
{
"id": "k2c7002",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・生字",
"unitId": "CHI-K7-G2-01",
"zc": "shape",
"tag": "國語・二上第七課",
"q": "「發現自己（　）服上的胸針不見了」，括號裡的字注音是「ㄧ」（一聲），是哪個字？",
"answer": "衣",
"options": [
"醫",
"一",
"依",
"伊",
"衣"
,
"椅"
],
"hint": "穿在身上的叫什麼？",
"exp": "答案：衣。「衣服」是穿在身上的；依是依靠、醫是醫生。",
"diff": 1,
"text": "「發現自己（　）服上的胸針不見了」，括號裡的字注音是「ㄧ」（一聲），是哪個字？"
},
{
"id": "k2c7003",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・生字",
"unitId": "CHI-K7-G2-01",
"zc": "shape",
"tag": "國語・二上第七課",
"q": "「衣服上的胸ㄓㄣ不見了」，「ㄓㄣ」是哪個字？",
"answer": "針",
"options": [
"診",
"珍",
"針",
"真",
"枕"
,
"貞"
],
"hint": "胸針是金屬做的小裝飾。",
"exp": "答案：針。胸針是別在衣服上的金屬裝飾，所以是「金」字旁；真是真假、珍是珍珠、診是看病、枕是枕頭。",
"diff": 2,
"text": "「衣服上的胸ㄓㄣ不見了」，「ㄓㄣ」是哪個字？"
},
{
"id": "k2c7004",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・生字",
"unitId": "CHI-K7-G2-01",
"zc": "shape",
"tag": "國語・二上第七課",
"q": "「心裡好ㄏㄨㄤ張」，「ㄏㄨㄤ」是哪個字？",
"answer": "慌",
"options": [
"荒",
"謊",
"慌",
"晃",
"黃"
,
"恍"
],
"hint": "「慌張」是心裡的感覺。",
"exp": "答案：慌。慌張是心裡著急的感覺，所以是「忄」（心）字旁；荒是荒地、謊是說謊、黃是顏色、晃是搖晃。",
"diff": 3,
"text": "「心裡好ㄏㄨㄤ張」，「ㄏㄨㄤ」是哪個字？"
},
{
"id": "k2c7005",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・生字",
"unitId": "CHI-K7-G2-01",
"zc": "shape",
"tag": "國語・二上第七課",
"q": "「買東ㄒㄧ」，「ㄒㄧ」是哪個字？",
"answer": "西",
"options": [
"希",
"吸",
"洗",
"息",
"西"
,
"溪"
],
"hint": "東、南、西、北。",
"exp": "答案：西。「東西」的西和「東南西北」的西是同一個字。",
"diff": 1,
"text": "「買東ㄒㄧ」，「ㄒㄧ」是哪個字？"
},
{
"id": "k2c7006",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・注音",
"unitId": "CHI-K7-G2-02",
"zc": "sound",
"tag": "國語・二上第七課",
"q": "「勇敢」的「敢」，注音是哪一個？",
"answer": "ㄍㄢˇ",
"options": [
"ㄎㄢˇ",
"ㄍㄤˇ",
"ㄍㄢˋ",
"ㄍㄢˇ",
"ㄍㄢ"
,
"ㄍㄢˊ"
],
"hint": "唸唸看「勇敢」，第二個字是第幾聲？",
"exp": "答案：ㄍㄢˇ（三聲）。「敢」唸ㄍㄢˇ，韻母是ㄢ不是ㄤ，聲母是ㄍ不是ㄎ。",
"diff": 3,
"text": "「勇敢」的「敢」，注音是哪一個？"
},
{
"id": "k2c7007",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・注音",
"unitId": "CHI-K7-G2-02",
"zc": "sound",
"tag": "國語・二上第七課",
"q": "「棒子」的「棒」，注音是哪一個？",
"answer": "ㄅㄤˋ",
"options": [
"ㄆㄤˋ",
"ㄅㄤˇ",
"ㄅㄢˋ",
"ㄅㄤ",
"ㄅㄤˋ"
,
"ㄅㄤˊ"
],
"hint": "「你好棒」的棒是第幾聲？",
"exp": "答案：ㄅㄤˋ（四聲）。聲母是ㄅ不是ㄆ，韻母是ㄤ不是ㄢ。",
"diff": 2,
"text": "「棒子」的「棒」，注音是哪一個？"
},
{
"id": "k2c7008",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・注音",
"unitId": "CHI-K7-G2-02",
"zc": "sound",
"tag": "國語・二上第七課",
"q": "「思想」的「思」，注音是哪一個？",
"answer": "ㄙ",
"options": [
"ㄕ",
"ㄘ",
"ㄙ",
"ㄙˇ",
"ㄙˋ"
,
"ㄙˊ"
],
"hint": "「思」是平舌音，一聲。",
"exp": "答案：ㄙ（一聲）。思是平舌音ㄙ，不是翹舌的ㄕ。",
"diff": 2,
"text": "「思想」的「思」，注音是哪一個？"
},
{
"id": "k2c7009",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・注音",
"unitId": "CHI-K7-G2-02",
"zc": "sound",
"tag": "國語・二上第七課",
"q": "「直直的」的「直」，注音是哪一個？",
"answer": "ㄓˊ",
"options": [
"ㄗˊ",
"ㄓˊ",
"ㄓˋ",
"ㄓ",
"ㄔˊ"
,
"ㄓˇ"
],
"hint": "「直」是翹舌音，第二聲。",
"exp": "答案：ㄓˊ（二聲）。直是翹舌音ㄓ，不是平舌的ㄗ。",
"diff": 2,
"text": "「直直的」的「直」，注音是哪一個？"
},
{
"id": "k2c7010",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・注音",
"unitId": "CHI-K7-G2-02",
"zc": "sound",
"tag": "國語・二上第七課",
"q": "「眼睛」的「眼」，注音是哪一個？",
"answer": "ㄧㄢˇ",
"options": [
"ㄧㄢˋ",
"ㄧㄤˇ",
"ㄧㄣˇ",
"ㄧㄢ",
"ㄧㄢˇ"
,
"ㄧㄢˊ"
],
"hint": "「眼」是第三聲。",
"exp": "答案：ㄧㄢˇ（三聲）。韻是ㄧㄢ，不是ㄧㄣ或ㄧㄤ。",
"diff": 2,
"text": "「眼睛」的「眼」，注音是哪一個？"
},
{
"id": "k2c7011",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・詞語",
"unitId": "CHI-K7-G2-03",
"zc": "word",
"tag": "國語・二上第七課",
"q": "下面哪個詞語寫對了？",
"answer": "勇敢",
"options": [
"勇感",
"勇幹",
"勇趕",
"勇敢",
"用敢"
,
"湧敢"
],
"hint": "不怕困難、敢去做，叫做什麼？",
"exp": "答案：勇敢。「感」是感覺、「趕」是趕快、「幹」是幹活，都是同音或音近的別字。",
"diff": 3,
"text": "下面哪個詞語寫對了？"
},
{
"id": "k2c7012",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・詞語",
"unitId": "CHI-K7-G2-03",
"zc": "word",
"tag": "國語・二上第七課",
"q": "下面哪個詞語寫對了？",
"answer": "眼睛",
"options": [
"眼睛",
"眼精",
"眼清",
"眼晴",
"艮睛"
,
"眼請"
],
"hint": "眼睛和眼有關，所以是「目」字旁。",
"exp": "答案：眼睛。「睛」是目字旁；「晴」是日字旁（晴天），「精」是米字旁（精神）。",
"diff": 2,
"text": "下面哪個詞語寫對了？"
},
{
"id": "k2c7013",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・詞語",
"unitId": "CHI-K7-G2-03",
"zc": "word",
"tag": "國語・二上第七課",
"q": "「這份考卷的試題很（　），大家很快就寫完了。」括號裡要填什麼？",
"answer": "簡單",
"options": [
"簡單",
"清單",
"簡直",
"困難",
"名單"
,
"菜單"
],
"hint": "大家很快就寫完了，題目應該是怎樣？",
"exp": "答案：簡單。題目簡單才會很快寫完；清單、名單是一張列出東西的紙，困難意思相反，簡直是「差不多就是」。",
"diff": 2,
"text": "「這份考卷的試題很（　），大家很快就寫完了。」括號裡要填什麼？"
},
{
"id": "k2c7014",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・詞語",
"unitId": "CHI-K7-G2-03",
"zc": "word",
"tag": "國語・二上第七課",
"q": "「小狗很（　），一下子就學會定點上廁所。」括號裡要填什麼？",
"answer": "聰明",
"options": [
"明白",
"光明",
"聰明",
"聽說",
"明亮"
,
"說明"
],
"hint": "一下子就學會，表示小狗怎麼樣？",
"exp": "答案：聰明。聰明是很會學、很快就懂；明白是「懂了」，不能說「小狗很明白」。",
"diff": 2,
"text": "「小狗很（　），一下子就學會定點上廁所。」括號裡要填什麼？"
},
{
"id": "k2c7015",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・詞語",
"unitId": "CHI-K7-G2-03",
"zc": "word",
"tag": "國語・二上第七課",
"q": "「為了準時搭車上學，哥哥（　）每天提早一個小時起床。」括號裡要填什麼？",
"answer": "只好",
"options": [
"好玩",
"因為",
"好吃",
"只好",
"只有"
,
"好看"
],
"hint": "沒有別的辦法，只能這樣做。",
"exp": "答案：只好。「只好」表示沒有別的辦法、只能這麼做；「只有」是只擁有，放在這裡句子不通順。",
"diff": 3,
"text": "「為了準時搭車上學，哥哥（　）每天提早一個小時起床。」括號裡要填什麼？"
},
{
"id": "k2c7016",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・詞語",
"unitId": "CHI-K7-G2-03",
"zc": "word",
"tag": "國語・二上第七課",
"q": "「這是媽媽為我（　）縫製的洋裝。」括號裡要填什麼？",
"answer": "一針一線",
"options": [
"一針一線",
"一模一樣",
"一筆一畫",
"一問一答",
"一上一下"
,
"一前一後"
],
"hint": "縫衣服要用什麼工具？",
"exp": "答案：一針一線。縫衣服要用針和線；一筆一畫是用來形容寫字或畫畫。",
"diff": 2,
"text": "「這是媽媽為我（　）縫製的洋裝。」括號裡要填什麼？"
},
{
"id": "k2c7017",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・課文",
"unitId": "CHI-K7-G2-04",
"zc": "read",
"tag": "國語・二上第七課",
"q": "課文〈國王的新衣〉裡，國王為什麼每天都要穿新衣服？",
"answer": "他非常喜歡新衣服，愛打扮",
"options": [
"舊衣服都破掉了",
"他的衣服太多，穿不完",
"大臣規定國王要這樣做",
"他非常喜歡新衣服，愛打扮",
"天氣每天都在變"
,
"他的舊衣服都送給百姓了"
],
"hint": "想想國王最喜歡什麼。",
"exp": "答案：他非常喜歡新衣服，愛打扮。不是因為衣服太多，而是國王太愛新衣服。",
"diff": 2,
"text": "課文〈國王的新衣〉裡，國王為什麼每天都要穿新衣服？"
},
{
"id": "k2c7018",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・課文",
"unitId": "CHI-K7-G2-04",
"zc": "read",
"tag": "國語・二上第七課",
"q": "兩個騙子說，他們織的布有什麼神奇的地方？",
"answer": "愚笨的人看不見這種布",
"options": [
"布永遠不會弄髒",
"穿上它就能飛起來",
"愚笨的人看不見這種布",
"布會自己發光",
"穿上它就能隱形"
,
"穿上它就會變聰明"
],
"hint": "騙子說「誰」會看不見布？",
"exp": "答案：愚笨的人看不見這種布。騙子說的是「笨的人看不見」，不是穿上會隱形；大家怕被說笨，所以都假裝看得見。",
"diff": 3,
"text": "兩個騙子說，他們織的布有什麼神奇的地方？"
},
{
"id": "k2c7019",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・課文",
"unitId": "CHI-K7-G2-04",
"zc": "read",
"tag": "國語・二上第七課",
"q": "國王穿著「新衣」走在路上時，身上其實穿了什麼？",
"answer": "根本沒有穿新衣服",
"options": [
"全國最漂亮的新衣",
"原本的舊衣服",
"一件金色的盔甲",
"根本沒有穿新衣服",
"騙子送的披風"
,
"騙子織好的金線新衣"
],
"hint": "那件新衣真的存在嗎？",
"exp": "答案：根本沒有穿新衣服。騙子根本沒有織布，所以國王身上其實沒有新衣，只是大家都不敢說。",
"diff": 3,
"text": "國王穿著「新衣」走在路上時，身上其實穿了什麼？"
},
{
"id": "k2c7020",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・課文",
"unitId": "CHI-K7-G2-04",
"zc": "read",
"tag": "國語・二上第七課",
"q": "故事裡的大個子和小個子，其實是什麼人？",
"answer": "騙子",
"options": [
"騙子",
"國王的兒子",
"裁縫師",
"大臣",
"士兵"
,
"小孩子"
],
"hint": "他們真的有織布嗎？",
"exp": "答案：騙子。他們假裝在織布，其實什麼也沒做，騙走國王的錢和金線。",
"diff": 2,
"text": "故事裡的大個子和小個子，其實是什麼人？"
},
{
"id": "k2c7021",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・句型",
"unitId": "CHI-K7-G2-05",
"zc": "conj",
"tag": "國語・二上第七課",
"q": "哪一句「明明……怎麼……」用得正確？",
"answer": "我明明把作業放進書包了，怎麼找不到呢？",
"options": [
"我明明把作業放進書包了，怎麼找不到呢？",
"我明明怎麼把作業放進書包。",
"明明我怎麼很喜歡畫畫。",
"我怎麼明明把作業放進書包。",
"我明明作業，怎麼書包呢？"
,
"明明我把作業怎麼放進書包。"
],
"hint": "「明明」後面接確定的事，「怎麼」後面接想不通的地方。",
"exp": "答案：我明明把作業放進書包了，怎麼找不到呢？「明明」說的是確定做過的事，「怎麼」接後來奇怪、想不通的結果。",
"diff": 3,
"text": "哪一句「明明……怎麼……」用得正確？"
},
{
"id": "k2c7022",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・句型",
"unitId": "CHI-K7-G2-05",
"zc": "conj",
"tag": "國語・二上第七課",
"q": "用「不敢」造句，哪一句正確？",
"answer": "弟弟怕黑，晚上不敢一個人去廁所。",
"options": [
"今天天氣很不敢熱。",
"我不敢吃了三碗飯。",
"弟弟很勇敢，所以不敢去爬山。",
"小狗不敢很開心。",
"弟弟怕黑，晚上不敢一個人去廁所。"
,
"姊姊不敢很高興。"
],
"hint": "「不敢」是因為害怕而不去做。",
"exp": "答案：弟弟怕黑，晚上不敢一個人去廁所。「不敢」是因為害怕不去做某件事；勇敢的人「不敢」前後矛盾，其他句子「不敢」放錯地方。",
"diff": 3,
"text": "用「不敢」造句，哪一句正確？"
},
{
"id": "k2c7023",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・閱讀",
"unitId": "CHI-K7-G2-06",
"zc": "read",
"tag": "國語・二上第七課（松鼠等花生）",
"q": "故事的主角是誰？",
"answer": "松鼠",
"options": [
"大樹",
"地鼠",
"花生",
"小黃花",
"松鼠"
,
"小鳥"
],
"hint": "故事一直在說誰在等？",
"exp": "答案：松鼠。整個故事都在說松鼠每天去等花生。",
"diff": 1,
"text": "故事的主角是誰？",
"passage": "pass-g2-k7",
"passageOrder": 1
},
{
"id": "k2c7024",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・閱讀",
"unitId": "CHI-K7-G2-06",
"zc": "read",
"tag": "國語・二上第七課（松鼠等花生）",
"q": "故事發生在什麼地方？",
"answer": "大樹旁邊",
"options": [
"大樹旁邊",
"松鼠的家",
"小河邊",
"學校",
"菜市場"
,
"地鼠的洞裡"
],
"hint": "黃色小花開在哪裡？",
"exp": "答案：大樹旁邊。小黃花開在大樹旁，松鼠也每天跑到大樹旁。",
"diff": 1,
"text": "故事發生在什麼地方？",
"passage": "pass-g2-k7",
"passageOrder": 2
},
{
"id": "k2c7025",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・閱讀",
"unitId": "CHI-K7-G2-06",
"zc": "read",
"tag": "國語・二上第七課（松鼠等花生）",
"q": "松鼠為什麼每天都跑到大樹旁？",
"answer": "想等花生長出來，摘來吃",
"options": [
"想在樹上蓋房子",
"想躲雨",
"想找地鼠一起玩",
"想等花生長出來，摘來吃",
"想欣賞黃色小花"
,
"想幫地鼠澆花"
],
"hint": "松鼠心裡想的是什麼？",
"exp": "答案：想等花生長出來，摘來吃。松鼠心想等果實長出來就要摘下來好好吃一頓（這是故事的起因）。",
"diff": 2,
"text": "松鼠為什麼每天都跑到大樹旁？",
"passage": "pass-g2-k7",
"passageOrder": 3
},
{
"id": "k2c7026",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・閱讀",
"unitId": "CHI-K7-G2-06",
"zc": "read",
"tag": "國語・二上第七課（松鼠等花生）",
"q": "故事的結果是什麼？",
"answer": "花都掉光了，松鼠還是沒看到花生",
"options": [
"地鼠把花生送給松鼠",
"松鼠種了新的花",
"大樹長出很多果實",
"花都掉光了，松鼠還是沒看到花生",
"松鼠吃到好多花生"
,
"松鼠把小黃花都摘下來吃了"
],
"hint": "故事最後一段發生了什麼事？",
"exp": "答案：花都掉光了，松鼠還是沒看到花生。松鼠等了好多天，連一顆花生也沒看到。",
"diff": 2,
"text": "故事的結果是什麼？",
"passage": "pass-g2-k7",
"passageOrder": 4
},
{
"id": "k2c7027",
"grade": 2,
"level": 2,
"subj": "chinese",
"unit": "二上第七課・閱讀",
"unitId": "CHI-K7-G2-06",
"zc": "read",
"tag": "國語・二上第七課（松鼠等花生）",
"q": "想一想：松鼠為什麼一直看不到花生？",
"answer": "花生的果實長在土裡，從地上看不到",
"options": [
"松鼠每天都走錯地方",
"小鳥把花生吃光了",
"花生的果實長在土裡，從地上看不到",
"花生根本不會結果",
"風把花生吹走了"
,
"松鼠來得太晚，花生被摘光了"
],
"hint": "花生又叫「落花生」，花謝了以後果實會往哪裡長？",
"exp": "答案：花生的果實長在土裡，從地上看不到。花生又叫「落花生」：花謝了以後，會往土裡鑽，果實藏在土裡，所以松鼠在地面上怎麼找都找不到。",
"diff": 4,
"text": "想一想：松鼠為什麼一直看不到花生？",
"passage": "pass-g2-k7",
"passageOrder": 5
},
{
"id": "gp2001",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（單數）",
"unitId": "en-gp2-poss1",
"tag": "英文・所有格",
"q": "This is ___ kite. Sam likes his kite very much.（這是山姆的風箏）",
"answer": "Sam's",
"options": [
"Sams'",
"Sam",
"Sam's",
"Sam is",
"Sams"
,
"Sams's"
],
"hint": "想想：是「一個人」的東西嗎？",
"exp": "答案：Sam's。一個人／一個東西的 → 名詞後面加「's」。",
"diff": 3,
"text": "This is ___ kite. Sam likes his kite very much.（這是山姆的風箏）"
},
{
"id": "gp2002",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（單數）",
"unitId": "en-gp2-poss1",
"tag": "英文・所有格",
"q": "The ___ new toy is on the floor.（這個寶寶的新玩具在地上）",
"answer": "baby's",
"options": [
"baby",
"babys'",
"babie's",
"baby's",
"babys"
,
"babies"
],
"hint": "想想：是「一個人」的東西嗎？",
"exp": "答案：baby's。一個人／一個東西的 → 名詞後面加「's」。",
"diff": 3,
"text": "The ___ new toy is on the floor.（這個寶寶的新玩具在地上）"
},
{
"id": "gp2003",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（單數）",
"unitId": "en-gp2-poss1",
"tag": "英文・所有格",
"q": "My ___ dog can run very fast.（我朋友的狗跑得很快）",
"answer": "friend's",
"options": [
"friend",
"friend is",
"friends's",
"friends",
"friend's"
,
"friend'"
],
"hint": "想想：是「一個人」的東西嗎？",
"exp": "答案：friend's。一個人／一個東西的 → 名詞後面加「's」。",
"diff": 3,
"text": "My ___ dog can run very fast.（我朋友的狗跑得很快）"
},
{
"id": "gp2004",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（單數）",
"unitId": "en-gp2-poss1",
"tag": "英文・所有格",
"q": "___ dresses are in the wardrobe.（陳老師的洋裝在衣櫃裡）",
"answer": "Miss Chin's",
"options": [
"Miss Chin's",
"Miss's Chin",
"Miss Chins'",
"Miss Chins",
"Miss Chin"
,
"Miss Chin is"
],
"hint": "想想：是「一個人」的東西嗎？",
"exp": "答案：Miss Chin's。一個人／一個東西的 → 名詞後面加「's」。",
"diff": 4,
"text": "___ dresses are in the wardrobe.（陳老師的洋裝在衣櫃裡）"
},
{
"id": "gp2005",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（單數）",
"unitId": "en-gp2-poss1",
"tag": "英文・所有格",
"q": "Is that ___ pet?（那是梅麗莎的寵物嗎？）",
"answer": "Melissa's",
"options": [
"Melissas'",
"Melissas",
"Melissa",
"Melissa is",
"Melissa's"
,
"Melissa'"
],
"hint": "想想：是「一個人」的東西嗎？",
"exp": "答案：Melissa's。一個人／一個東西的 → 名詞後面加「's」。",
"diff": 3,
"text": "Is that ___ pet?（那是梅麗莎的寵物嗎？）"
},
{
"id": "gp2006",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（單數）",
"unitId": "en-gp2-poss1",
"tag": "英文・所有格",
"q": "___ shoes are behind the door.（卡爾的鞋子在門後面）",
"answer": "Carl's",
"options": [
"Carls",
"Carl is",
"Carl's",
"Carls'",
"Carl"
,
"Carl'"
],
"hint": "想想：是「一個人」的東西嗎？",
"exp": "答案：Carl's。一個人／一個東西的 → 名詞後面加「's」。",
"diff": 3,
"text": "___ shoes are behind the door.（卡爾的鞋子在門後面）"
},
{
"id": "gp2007",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（單數）",
"unitId": "en-gp2-poss1",
"tag": "英文・所有格",
"q": "That poor ___ trousers are torn.（那個可憐男人的褲子破了）",
"answer": "man's",
"options": [
"mans'",
"mans",
"men",
"man",
"man's"
,
"man is"
],
"hint": "想想：是「一個人」的東西嗎？",
"exp": "答案：man's。一個人／一個東西的 → 名詞後面加「's」。",
"diff": 4,
"text": "That poor ___ trousers are torn.（那個可憐男人的褲子破了）"
},
{
"id": "gp2008",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（單數）",
"unitId": "en-gp2-poss1",
"tag": "英文・所有格",
"q": "The ___ umbrella has a hole.（那位女士的雨傘破了一個洞）",
"answer": "woman's",
"options": [
"womans'",
"woman's",
"womans",
"women",
"woman"
,
"woman is"
],
"hint": "想想：是「一個人」的東西嗎？",
"exp": "答案：woman's。一個人／一個東西的 → 名詞後面加「's」。",
"diff": 4,
"text": "The ___ umbrella has a hole.（那位女士的雨傘破了一個洞）"
},
{
"id": "gp2009",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（單數）",
"unitId": "en-gp2-poss1",
"tag": "英文・所有格",
"q": "This ___ wings are pretty.（這隻蝴蝶的翅膀很漂亮）",
"answer": "butterfly's",
"options": [
"butterflies",
"butterfly's",
"butterfly",
"butterflys",
"butterflies'"
,
"butterflys'"
],
"hint": "想想：是「一個人」的東西嗎？",
"exp": "答案：butterfly's。一個人／一個東西的 → 名詞後面加「's」。",
"diff": 4,
"text": "This ___ wings are pretty.（這隻蝴蝶的翅膀很漂亮）"
},
{
"id": "gp2010",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（單數）",
"unitId": "en-gp2-poss1",
"tag": "英文・所有格",
"q": "The ___ bag is full of letters.（郵差的袋子裝滿了信）",
"answer": "postman's",
"options": [
"postmans",
"postman's",
"postmens'",
"postman",
"postmen"
,
"postmans'"
],
"hint": "想想：是「一個人」的東西嗎？",
"exp": "答案：postman's。一個人／一個東西的 → 名詞後面加「's」。",
"diff": 4,
"text": "The ___ bag is full of letters.（郵差的袋子裝滿了信）"
},
{
"id": "gp2011",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（單數）",
"unitId": "en-gp2-poss1",
"tag": "英文・所有格",
"q": "That ___ uniform is dirty.（那個學生的制服髒了）",
"answer": "pupil's",
"options": [
"pupils'",
"pupil is",
"pupils",
"pupil's",
"pupil"
,
"pupils's"
],
"hint": "想想：是「一個人」的東西嗎？",
"exp": "答案：pupil's。一個人／一個東西的 → 名詞後面加「's」。",
"diff": 3,
"text": "That ___ uniform is dirty.（那個學生的制服髒了）"
},
{
"id": "gp2012",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（單數）",
"unitId": "en-gp2-poss1",
"tag": "英文・所有格",
"q": "Do not go near the ___ basket. It is dangerous.（不要靠近那隻貓的籃子）",
"answer": "cat's",
"options": [
"cat's",
"cats",
"cat is",
"cat",
"cats's"
,
"cat'"
],
"hint": "想想：是「一個人」的東西嗎？",
"exp": "答案：cat's。一個人／一個東西的 → 名詞後面加「's」。",
"diff": 3,
"text": "Do not go near the ___ basket. It is dangerous.（不要靠近那隻貓的籃子）"
},
{
"id": "gp2013",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（複數）",
"unitId": "en-gp2-poss2",
"tag": "英文・所有格",
"q": "The teacher is checking the ___ teeth.（老師在檢查男孩們的牙齒）",
"answer": "boys'",
"options": [
"boy's",
"boys'",
"boys",
"boyes'",
"boys's"
,
"boyes"
],
"hint": "先看名詞是不是複數、字尾有沒有 s。",
"exp": "答案：boys'。複數名詞字尾已經有 s → 只加一撇「'」，不要再加 s。",
"diff": 3,
"text": "The teacher is checking the ___ teeth.（老師在檢查男孩們的牙齒）"
},
{
"id": "gp2014",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（複數）",
"unitId": "en-gp2-poss2",
"tag": "英文・所有格",
"q": "The ___ changing room is over there.（女士們的更衣室在那邊）",
"answer": "ladies'",
"options": [
"ladys'",
"ladies'",
"ladies",
"ladies's",
"lady's"
,
"ladys"
],
"hint": "先看名詞是不是複數、字尾有沒有 s。",
"exp": "答案：ladies'。複數名詞字尾已經有 s → 只加一撇「'」，不要再加 s。",
"diff": 4,
"text": "The ___ changing room is over there.（女士們的更衣室在那邊）"
},
{
"id": "gp2015",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（複數）",
"unitId": "en-gp2-poss2",
"tag": "英文・所有格",
"q": "These are my ___ marbles.（這些是我哥哥們的彈珠）",
"answer": "brothers'",
"options": [
"brothers'",
"brothers",
"brotheres'",
"brothers's",
"brother's"
,
"brother"
],
"hint": "先看名詞是不是複數、字尾有沒有 s。",
"exp": "答案：brothers'。複數名詞字尾已經有 s → 只加一撇「'」，不要再加 s。",
"diff": 3,
"text": "These are my ___ marbles.（這些是我哥哥們的彈珠）"
},
{
"id": "gp2016",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（複數）",
"unitId": "en-gp2-poss2",
"tag": "英文・所有格",
"q": "The ___ coach is ready to start the training.（球員們的教練準備開始訓練）",
"answer": "players'",
"options": [
"players's",
"player's",
"players",
"player",
"players'"
,
"playeres'"
],
"hint": "先看名詞是不是複數、字尾有沒有 s。",
"exp": "答案：players'。複數名詞字尾已經有 s → 只加一撇「'」，不要再加 s。",
"diff": 3,
"text": "The ___ coach is ready to start the training.（球員們的教練準備開始訓練）"
},
{
"id": "gp2017",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（複數）",
"unitId": "en-gp2-poss2",
"tag": "英文・所有格",
"q": "The ___ cage is big and strong.（那些動物的籠子又大又堅固）",
"answer": "animals'",
"options": [
"animal's",
"animal",
"animals",
"animals's",
"animals'"
,
"animales'"
],
"hint": "先看名詞是不是複數、字尾有沒有 s。",
"exp": "答案：animals'。複數名詞字尾已經有 s → 只加一撇「'」，不要再加 s。",
"diff": 3,
"text": "The ___ cage is big and strong.（那些動物的籠子又大又堅固）"
},
{
"id": "gp2018",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（複數）",
"unitId": "en-gp2-poss2",
"tag": "英文・所有格",
"q": "They are my ___ friends.（他們是我爸媽的朋友）",
"answer": "parents'",
"options": [
"parent's",
"parents'",
"parents's",
"parent",
"parents"
,
"parentes'"
],
"hint": "先看名詞是不是複數、字尾有沒有 s。",
"exp": "答案：parents'。複數名詞字尾已經有 s → 只加一撇「'」，不要再加 s。",
"diff": 3,
"text": "They are my ___ friends.（他們是我爸媽的朋友）"
},
{
"id": "gp2019",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（複數）",
"unitId": "en-gp2-poss2",
"tag": "英文・所有格",
"q": "This shop sells ___ toys.（這家店賣兒童的玩具）",
"answer": "children's",
"options": [
"childrens'",
"childrens",
"childs'",
"children'",
"children's"
,
"childs"
],
"hint": "先看名詞是不是複數、字尾有沒有 s。",
"exp": "答案：children's。複數不是 s 結尾（men、children、women…）→ 跟單數一樣加「's」。",
"diff": 4,
"text": "This shop sells ___ toys.（這家店賣兒童的玩具）"
},
{
"id": "gp2020",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（複數）",
"unitId": "en-gp2-poss2",
"tag": "英文・所有格",
"q": "The ___ boots are black.（那些男人的靴子是黑色的）",
"answer": "men's",
"options": [
"mens",
"mans'",
"mens'",
"men'",
"men's"
,
"mens's"
],
"hint": "先看名詞是不是複數、字尾有沒有 s。",
"exp": "答案：men's。複數不是 s 結尾（men、children、women…）→ 跟單數一樣加「's」。",
"diff": 4,
"text": "The ___ boots are black.（那些男人的靴子是黑色的）"
},
{
"id": "gp2021",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（複數）",
"unitId": "en-gp2-poss2",
"tag": "英文・所有格",
"q": "The ___ car is at the gate.（警察們的車在大門口）",
"answer": "policemen's",
"options": [
"policemens'",
"policemen's",
"policemen'",
"policeman",
"policemans'"
,
"policemens"
],
"hint": "先看名詞是不是複數、字尾有沒有 s。",
"exp": "答案：policemen's。複數不是 s 結尾（men、children、women…）→ 跟單數一樣加「's」。",
"diff": 4,
"text": "The ___ car is at the gate.（警察們的車在大門口）"
},
{
"id": "gp2022",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（複數）",
"unitId": "en-gp2-poss2",
"tag": "英文・所有格",
"q": "The ___ boat is sinking.（漁夫們的船正在下沉）",
"answer": "fishermen's",
"options": [
"fishermens'",
"fishermans'",
"fisherman",
"fishermen's",
"fishermen'"
,
"fishermens"
],
"hint": "先看名詞是不是複數、字尾有沒有 s。",
"exp": "答案：fishermen's。複數不是 s 結尾（men、children、women…）→ 跟單數一樣加「's」。",
"diff": 4,
"text": "The ___ boat is sinking.（漁夫們的船正在下沉）"
},
{
"id": "gp2023",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（複數）",
"unitId": "en-gp2-poss2",
"tag": "英文・所有格",
"q": "They are checking the ___ stalls.（他們在檢查小販們的攤位）",
"answer": "hawkers'",
"options": [
"hawkeres'",
"hawker's",
"hawkers's",
"hawkers'",
"hawkers"
,
"hawker"
],
"hint": "先看名詞是不是複數、字尾有沒有 s。",
"exp": "答案：hawkers'。複數名詞字尾已經有 s → 只加一撇「'」，不要再加 s。",
"diff": 4,
"text": "They are checking the ___ stalls.（他們在檢查小販們的攤位）"
},
{
"id": "gp2024",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（複數）",
"unitId": "en-gp2-poss2",
"tag": "英文・所有格",
"q": "Leave the books on the ___ desks.（把書放在老師們的桌上）",
"answer": "teachers'",
"options": [
"teacher's",
"teachers",
"teacher",
"teachers'",
"teachers's"
,
"teacheres'"
],
"hint": "先看名詞是不是複數、字尾有沒有 s。",
"exp": "答案：teachers'。複數名詞字尾已經有 s → 只加一撇「'」，不要再加 s。",
"diff": 3,
"text": "Leave the books on the ___ desks.（把書放在老師們的桌上）"
},
{
"id": "gp2025",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（複數）",
"unitId": "en-gp2-poss2",
"tag": "英文・所有格",
"q": "Today is ___ Day.（今天是兒童節）",
"answer": "Children's",
"options": [
"Childrens",
"Children'",
"Childrens'",
"Childs'",
"Children's"
,
"Childs"
],
"hint": "先看名詞是不是複數、字尾有沒有 s。",
"exp": "答案：Children's。複數不是 s 結尾（men、children、women…）→ 跟單數一樣加「's」。",
"diff": 4,
"text": "Today is ___ Day.（今天是兒童節）"
},
{
"id": "gp2026",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "所有格（複數）",
"unitId": "en-gp2-poss2",
"tag": "英文・所有格",
"q": "The ___ tails look like walking sticks.（猴子們的尾巴看起來像拐杖）",
"answer": "monkeys'",
"options": [
"monkeys'",
"monkeys",
"monkies'",
"monkey's",
"monkeys's"
,
"monkies"
],
"hint": "先看名詞是不是複數、字尾有沒有 s。",
"exp": "答案：monkeys'。複數名詞字尾已經有 s → 只加一撇「'」，不要再加 s。",
"diff": 4,
"text": "The ___ tails look like walking sticks.（猴子們的尾巴看起來像拐杖）"
},
{
"id": "gp2027",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "比較級",
"unitId": "en-gp2-comp",
"tag": "英文・比較級",
"q": "The woman is ___ than the man.（那位女士比那位男士瘦）",
"answer": "thinner",
"options": [
"thin",
"thiner",
"thinest",
"thinner",
"thinnest"
,
"thinnier"
],
"hint": "兩個比較，用比較級（-er 或 more）。",
"exp": "答案：thinner。短母音＋一個子音結尾（thin、big、sad）→ 子音重複再加 -er／-est。",
"diff": 3,
"text": "The woman is ___ than the man.（那位女士比那位男士瘦）"
},
{
"id": "gp2028",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "比較級",
"unitId": "en-gp2-comp",
"tag": "英文・比較級",
"q": "This end of the pool is ___ than that end.（泳池這頭比那頭深）",
"answer": "deeper",
"options": [
"deepper",
"deepest",
"deep",
"deeppest",
"deeper"
,
"deepier"
],
"hint": "兩個比較，用比較級（-er 或 more）。",
"exp": "答案：deeper。兩個比較 → 形容詞加 -er，後面接 than。",
"diff": 3,
"text": "This end of the pool is ___ than that end.（泳池這頭比那頭深）"
},
{
"id": "gp2029",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "比較級",
"unitId": "en-gp2-comp",
"tag": "英文・比較級",
"q": "The rock is ___ than the stone.（大岩石比小石頭重）",
"answer": "heavier",
"options": [
"heavy",
"heavier",
"heaviest",
"heavyier",
"heavyer"
,
"heavyest"
],
"hint": "兩個比較，用比較級（-er 或 more）。",
"exp": "答案：heavier。子音＋y 結尾 → 把 y 改成 i 再加 -er／-est（heavy → heavier）。",
"diff": 3,
"text": "The rock is ___ than the stone.（大岩石比小石頭重）"
},
{
"id": "gp2030",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "比較級",
"unitId": "en-gp2-comp",
"tag": "英文・比較級",
"q": "The drain is ___ than the road.（水溝比馬路窄）",
"answer": "narrower",
"options": [
"narrowly",
"narowwer",
"narrow",
"narrower",
"narrowest"
,
"narrowwer"
],
"hint": "兩個比較，用比較級（-er 或 more）。",
"exp": "答案：narrower。兩個比較 → 形容詞加 -er，後面接 than。",
"diff": 4,
"text": "The drain is ___ than the road.（水溝比馬路窄）"
},
{
"id": "gp2031",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "比較級",
"unitId": "en-gp2-comp",
"tag": "英文・比較級",
"q": "The train is ___ than the bus.（火車比公車快）",
"answer": "faster",
"options": [
"fastest",
"fast",
"faster",
"fastter",
"fastier"
,
"fastor"
],
"hint": "兩個比較，用比較級（-er 或 more）。",
"exp": "答案：faster。兩個比較 → 形容詞加 -er，後面接 than。",
"diff": 3,
"text": "The train is ___ than the bus.（火車比公車快）"
},
{
"id": "gp2032",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "比較級",
"unitId": "en-gp2-comp",
"tag": "英文・比較級",
"q": "The ring is ___ than the watch.（戒指比手錶貴）",
"answer": "more expensive",
"options": [
"more expensiver",
"more expensive",
"most expensive",
"expensivest",
"expensiver"
,
"expensive"
],
"hint": "兩個比較，用比較級（-er 或 more）。",
"exp": "答案：more expensive。長的形容詞（兩個音節以上，如 beautiful、expensive）→ 前面加 more／most，字本身不變。",
"diff": 4,
"text": "The ring is ___ than the watch.（戒指比手錶貴）"
},
{
"id": "gp2033",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "比較級",
"unitId": "en-gp2-comp",
"tag": "英文・比較級",
"q": "Mrs Lee is ___ than Mr Lee.（李太太比李先生親切）",
"answer": "kinder",
"options": [
"kindest",
"kinder",
"kind",
"kindder",
"more kinder"
,
"kindier"
],
"hint": "兩個比較，用比較級（-er 或 more）。",
"exp": "答案：kinder。兩個比較 → 形容詞加 -er，後面接 than。",
"diff": 4,
"text": "Mrs Lee is ___ than Mr Lee.（李太太比李先生親切）"
},
{
"id": "gp2034",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "比較級",
"unitId": "en-gp2-comp",
"tag": "英文・比較級",
"q": "The swan is ___ than the duck.（天鵝比鴨子大）",
"answer": "larger",
"options": [
"larget",
"largest",
"large",
"larger",
"largger"
,
"largeer"
],
"hint": "兩個比較，用比較級（-er 或 more）。",
"exp": "答案：larger。e 結尾 → 只加 -r／-st（large → larger）。",
"diff": 3,
"text": "The swan is ___ than the duck.（天鵝比鴨子大）"
},
{
"id": "gp2035",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "比較級",
"unitId": "en-gp2-comp",
"tag": "英文・比較級",
"q": "The string is ___ than the belt.（繩子比皮帶便宜）",
"answer": "cheaper",
"options": [
"cheapper",
"cheaper",
"cheapier",
"cheapest",
"cheap"
,
"cheapeer"
],
"hint": "兩個比較，用比較級（-er 或 more）。",
"exp": "答案：cheaper。兩個比較 → 形容詞加 -er，後面接 than。",
"diff": 3,
"text": "The string is ___ than the belt.（繩子比皮帶便宜）"
},
{
"id": "gp2036",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "比較級",
"unitId": "en-gp2-comp",
"tag": "英文・比較級",
"q": "The butterfly is ___ than the moth.（蝴蝶比蛾漂亮）",
"answer": "more beautiful",
"options": [
"beautifuller",
"beautiful",
"more beautiful",
"most beautiful",
"more beautifuller"
,
"beautifuler"
],
"hint": "兩個比較，用比較級（-er 或 more）。",
"exp": "答案：more beautiful。長的形容詞（兩個音節以上，如 beautiful、expensive）→ 前面加 more／most，字本身不變。",
"diff": 4,
"text": "The butterfly is ___ than the moth.（蝴蝶比蛾漂亮）"
},
{
"id": "gp2037",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "比較級",
"unitId": "en-gp2-comp",
"tag": "英文・比較級",
"q": "Mark is usually ___ than Daniel.（馬克通常比丹尼爾快樂）",
"answer": "happier",
"options": [
"more happier",
"happy",
"happiest",
"happyer",
"happier"
,
"happyier"
],
"hint": "兩個比較，用比較級（-er 或 more）。",
"exp": "答案：happier。子音＋y 結尾 → 把 y 改成 i 再加 -er／-est（heavy → heavier）。",
"diff": 4,
"text": "Mark is usually ___ than Daniel.（馬克通常比丹尼爾快樂）"
},
{
"id": "gp2038",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "比較級",
"unitId": "en-gp2-comp",
"tag": "英文・比較級",
"q": "Mark is always ___ than Daniel.（馬克總是比丹尼爾幸運）",
"answer": "luckier",
"options": [
"luckier",
"more luckier",
"luckiest",
"lucky",
"luckyer"
,
"luckyier"
],
"hint": "兩個比較，用比較級（-er 或 more）。",
"exp": "答案：luckier。子音＋y 結尾 → 把 y 改成 i 再加 -er／-est（heavy → heavier）。",
"diff": 4,
"text": "Mark is always ___ than Daniel.（馬克總是比丹尼爾幸運）"
},
{
"id": "gp2039",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "比較級",
"unitId": "en-gp2-comp",
"tag": "英文・比較級",
"q": "Daniel usually looks ___ than Mark.（丹尼爾通常看起來比馬克難過）",
"answer": "sadder",
"options": [
"sad",
"more sadder",
"sader",
"saddest",
"sadder"
,
"saddier"
],
"hint": "兩個比較，用比較級（-er 或 more）。",
"exp": "答案：sadder。短母音＋一個子音結尾（thin、big、sad）→ 子音重複再加 -er／-est。",
"diff": 4,
"text": "Daniel usually looks ___ than Mark.（丹尼爾通常看起來比馬克難過）"
},
{
"id": "gp2040",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "比較級",
"unitId": "en-gp2-comp",
"tag": "英文・比較級",
"q": "Your umbrella is ___ than mine.（你的雨傘比我的色彩繽紛）",
"answer": "more colourful",
"options": [
"most colourful",
"more colourfuller",
"more colourful",
"colourfull",
"colourfuller"
,
"colourful"
],
"hint": "兩個比較，用比較級（-er 或 more）。",
"exp": "答案：more colourful。長的形容詞（兩個音節以上，如 beautiful、expensive）→ 前面加 more／most，字本身不變。",
"diff": 4,
"text": "Your umbrella is ___ than mine.（你的雨傘比我的色彩繽紛）"
},
{
"id": "gp2041",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "比較級",
"unitId": "en-gp2-comp",
"tag": "英文・比較級",
"q": "Today is ___ than yesterday.（今天比昨天涼）",
"answer": "cooler",
"options": [
"more cooler",
"coolest",
"cool",
"cooller",
"cooler"
,
"coolier"
],
"hint": "兩個比較，用比較級（-er 或 more）。",
"exp": "答案：cooler。兩個比較 → 形容詞加 -er，後面接 than。",
"diff": 3,
"text": "Today is ___ than yesterday.（今天比昨天涼）"
},
{
"id": "gp2042",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "最高級",
"unitId": "en-gp2-sup",
"tag": "英文・最高級",
"q": "Kenny is the ___ of the three boys.（肯尼是三個男孩裡最高的）",
"answer": "tallest",
"options": [
"tallist",
"most tallest",
"taller",
"tall",
"tallest"
,
"talest"
],
"hint": "三個以上比較、「最……」，用最高級（-est 或 most）。",
"exp": "答案：tallest。三個以上比較、「最……」→ 形容詞加 -est，前面用 the。",
"diff": 3,
"text": "Kenny is the ___ of the three boys.（肯尼是三個男孩裡最高的）"
},
{
"id": "gp2043",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "最高級",
"unitId": "en-gp2-sup",
"tag": "英文・最高級",
"q": "The giraffe has the ___ neck of all the animals.（長頸鹿的脖子是所有動物裡最長的）",
"answer": "longest",
"options": [
"most longest",
"longer",
"longest",
"longgest",
"long"
,
"longist"
],
"hint": "三個以上比較、「最……」，用最高級（-est 或 most）。",
"exp": "答案：longest。三個以上比較、「最……」→ 形容詞加 -est，前面用 the。",
"diff": 3,
"text": "The giraffe has the ___ neck of all the animals.（長頸鹿的脖子是所有動物裡最長的）"
},
{
"id": "gp2044",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "最高級",
"unitId": "en-gp2-sup",
"tag": "英文・最高級",
"q": "The pen is the ___ of all the things on the table.（筆是桌上所有東西裡最貴的）",
"answer": "most expensive",
"options": [
"more expensive",
"most expensivest",
"expensive",
"expensivest",
"most expensive"
,
"expensiver"
],
"hint": "三個以上比較、「最……」，用最高級（-est 或 most）。",
"exp": "答案：most expensive。長的形容詞（兩個音節以上，如 beautiful、expensive）→ 前面加 more／most，字本身不變。",
"diff": 4,
"text": "The pen is the ___ of all the things on the table.（筆是桌上所有東西裡最貴的）"
},
{
"id": "gp2045",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "最高級",
"unitId": "en-gp2-sup",
"tag": "英文・最高級",
"q": "The packet of cotton wool is the ___ of the three.（那包棉花是三包裡最輕的）",
"answer": "lightest",
"options": [
"lightest",
"lightiest",
"light",
"lighter",
"most lightest"
,
"lightist"
],
"hint": "三個以上比較、「最……」，用最高級（-est 或 most）。",
"exp": "答案：lightest。三個以上比較、「最……」→ 形容詞加 -est，前面用 the。",
"diff": 3,
"text": "The packet of cotton wool is the ___ of the three.（那包棉花是三包裡最輕的）"
},
{
"id": "gp2046",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "最高級",
"unitId": "en-gp2-sup",
"tag": "英文・最高級",
"q": "The ostrich lays the ___ egg.（鴕鳥生的蛋最大）",
"answer": "biggest",
"options": [
"biggest",
"most biggest",
"big",
"bigger",
"bigest"
,
"biggist"
],
"hint": "三個以上比較、「最……」，用最高級（-est 或 most）。",
"exp": "答案：biggest。短母音＋一個子音結尾（thin、big、sad）→ 子音重複再加 -er／-est。",
"diff": 4,
"text": "The ostrich lays the ___ egg.（鴕鳥生的蛋最大）"
},
{
"id": "gp2047",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "最高級",
"unitId": "en-gp2-sup",
"tag": "英文・最高級",
"q": "George is the ___ boy in his class.（喬治是班上最聰明的男孩）",
"answer": "cleverest",
"options": [
"cleverer",
"clever",
"most cleverest",
"cleverist",
"cleverest"
,
"cleveriest"
],
"hint": "三個以上比較、「最……」，用最高級（-est 或 most）。",
"exp": "答案：cleverest。三個以上比較、「最……」→ 形容詞加 -est，前面用 the。",
"diff": 4,
"text": "George is the ___ boy in his class.（喬治是班上最聰明的男孩）"
},
{
"id": "gp2048",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "最高級",
"unitId": "en-gp2-sup",
"tag": "英文・最高級",
"q": "Miss Chin is the ___ teacher in the school.（陳老師是學校裡最漂亮的老師）",
"answer": "prettiest",
"options": [
"prettiest",
"prettest",
"pretty",
"prettier",
"prettyest"
,
"most prettiest"
],
"hint": "三個以上比較、「最……」，用最高級（-est 或 most）。",
"exp": "答案：prettiest。子音＋y 結尾 → 把 y 改成 i 再加 -er／-est（heavy → heavier）。",
"diff": 4,
"text": "Miss Chin is the ___ teacher in the school.（陳老師是學校裡最漂亮的老師）"
},
{
"id": "gp2049",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "最高級",
"unitId": "en-gp2-sup",
"tag": "英文・最高級",
"q": "Sam is the ___ boy in the team.（山姆是隊上最安靜的男孩）",
"answer": "quietest",
"options": [
"most quietest",
"quietest",
"quiet",
"quietist",
"quieter"
,
"quietiest"
],
"hint": "三個以上比較、「最……」，用最高級（-est 或 most）。",
"exp": "答案：quietest。三個以上比較、「最……」→ 形容詞加 -est，前面用 the。",
"diff": 4,
"text": "Sam is the ___ boy in the team.（山姆是隊上最安靜的男孩）"
},
{
"id": "gp2050",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "最高級",
"unitId": "en-gp2-sup",
"tag": "英文・最高級",
"q": "Michelle is the ___ girl I know.（蜜雪兒是我認識最愛說話的女孩）",
"answer": "most talkative",
"options": [
"most talkative",
"talkativest",
"talkative",
"most talkativest",
"more talkative"
,
"talkativer"
],
"hint": "三個以上比較、「最……」，用最高級（-est 或 most）。",
"exp": "答案：most talkative。長的形容詞（兩個音節以上，如 beautiful、expensive）→ 前面加 more／most，字本身不變。",
"diff": 4,
"text": "Michelle is the ___ girl I know.（蜜雪兒是我認識最愛說話的女孩）"
},
{
"id": "gp2051",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "最高級",
"unitId": "en-gp2-sup",
"tag": "英文・最高級",
"q": "Among the girls, Anna is the ___ runner.（女生裡安娜跑得最快）",
"answer": "fastest",
"options": [
"fastest",
"fastst",
"most fastest",
"fast",
"faster"
,
"fastist"
],
"hint": "三個以上比較、「最……」，用最高級（-est 或 most）。",
"exp": "答案：fastest。三個以上比較、「最……」→ 形容詞加 -est，前面用 the。",
"diff": 3,
"text": "Among the girls, Anna is the ___ runner.（女生裡安娜跑得最快）"
},
{
"id": "gp2052",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "最高級",
"unitId": "en-gp2-sup",
"tag": "英文・最高級",
"q": "The teddy bear is the ___ toy in the shop.（泰迪熊是店裡最便宜的玩具）",
"answer": "cheapest",
"options": [
"cheupest",
"cheappest",
"cheaper",
"cheapest",
"cheapist"
,
"cheapiest"
],
"hint": "三個以上比較、「最……」，用最高級（-est 或 most）。",
"exp": "答案：cheapest。三個以上比較、「最……」→ 形容詞加 -est，前面用 the。",
"diff": 4,
"text": "The teddy bear is the ___ toy in the shop.（泰迪熊是店裡最便宜的玩具）"
},
{
"id": "gp2053",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "最高級",
"unitId": "en-gp2-sup",
"tag": "英文・最高級",
"q": "James is the ___ person at home.（詹姆士是家裡最懶的人）",
"answer": "laziest",
"options": [
"lazier",
"lazy",
"lazest",
"laziest",
"lazyest"
,
"most laziest"
],
"hint": "三個以上比較、「最……」，用最高級（-est 或 most）。",
"exp": "答案：laziest。子音＋y 結尾 → 把 y 改成 i 再加 -er／-est（heavy → heavier）。",
"diff": 4,
"text": "James is the ___ person at home.（詹姆士是家裡最懶的人）"
},
{
"id": "gp2054",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "最高級",
"unitId": "en-gp2-sup",
"tag": "英文・最高級",
"q": "This test is the ___ of all.（這次考試是所有考試裡最簡單的）",
"answer": "easiest",
"options": [
"easier",
"easy",
"easiest",
"easyest",
"easist"
,
"most easiest"
],
"hint": "三個以上比較、「最……」，用最高級（-est 或 most）。",
"exp": "答案：easiest。子音＋y 結尾 → 把 y 改成 i 再加 -er／-est（heavy → heavier）。",
"diff": 4,
"text": "This test is the ___ of all.（這次考試是所有考試裡最簡單的）"
},
{
"id": "gp2055",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "最高級",
"unitId": "en-gp2-sup",
"tag": "英文・最高級",
"q": "This is the ___ test of the year.（這是今年最難的考試）",
"answer": "most difficult",
"options": [
"difficult",
"most difficult",
"most difficultest",
"more difficult",
"difficultest"
,
"difficulter"
],
"hint": "三個以上比較、「最……」，用最高級（-est 或 most）。",
"exp": "答案：most difficult。長的形容詞（兩個音節以上，如 beautiful、expensive）→ 前面加 more／most，字本身不變。",
"diff": 4,
"text": "This is the ___ test of the year.（這是今年最難的考試）"
},
{
"id": "gp2056",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "最高級",
"unitId": "en-gp2-sup",
"tag": "英文・最高級",
"q": "She is the ___ pupil in our class.（她是我們班最聰明的學生）",
"answer": "smartest",
"options": [
"smarter",
"most smartest",
"smartest",
"smartist",
"smart"
,
"smartiest"
],
"hint": "三個以上比較、「最……」，用最高級（-est 或 most）。",
"exp": "答案：smartest。三個以上比較、「最……」→ 形容詞加 -est，前面用 the。",
"diff": 3,
"text": "She is the ___ pupil in our class.（她是我們班最聰明的學生）"
},
{
"id": "gp2057",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "最高級",
"unitId": "en-gp2-sup",
"tag": "英文・最高級",
"q": "Dave is the ___ pupil in my class.（戴夫是我們班最樂於助人的學生）",
"answer": "most helpful",
"options": [
"helpfulest",
"most helpfullest",
"more helpful",
"most helpful",
"helpfull"
,
"helpfuller"
],
"hint": "三個以上比較、「最……」，用最高級（-est 或 most）。",
"exp": "答案：most helpful。長的形容詞（兩個音節以上，如 beautiful、expensive）→ 前面加 more／most，字本身不變。",
"diff": 4,
"text": "Dave is the ___ pupil in my class.（戴夫是我們班最樂於助人的學生）"
},
{
"id": "gp2058",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "過去式（規則 -ed）",
"unitId": "en-gp2-past",
"tag": "英文・過去式句子",
"q": "Mrs Fan ___ fish yesterday.（范太太昨天煮了魚）",
"answer": "cooked",
"options": [
"cook",
"cooks",
"cookt",
"cooking",
"cooked"
,
"cookd"
],
"hint": "看句子裡的時間詞：yesterday、last、just now 表示過去。",
"exp": "答案：cooked。過去發生的事 → 動詞加 -ed。",
"diff": 3,
"text": "Mrs Fan ___ fish yesterday.（范太太昨天煮了魚）"
},
{
"id": "gp2059",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "過去式（規則 -ed）",
"unitId": "en-gp2-past",
"tag": "英文・過去式句子",
"q": "She ___ her hands with a towel just now.（她剛才用毛巾擦乾手）",
"answer": "dried",
"options": [
"dried",
"drieded",
"dryed",
"dries",
"dry"
,
"drying"
],
"hint": "看句子裡的時間詞：yesterday、last、just now 表示過去。",
"exp": "答案：dried。子音＋y 結尾的動詞 → 把 y 改成 i 再加 -ed（dry → dried）。",
"diff": 4,
"text": "She ___ her hands with a towel just now.（她剛才用毛巾擦乾手）"
},
{
"id": "gp2060",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "過去式（規則 -ed）",
"unitId": "en-gp2-past",
"tag": "英文・過去式句子",
"q": "It ___ to rain at six o'clock yesterday.（昨天六點開始下雨）",
"answer": "started",
"options": [
"startd",
"started",
"startted",
"starts",
"start"
,
"starting"
],
"hint": "看句子裡的時間詞：yesterday、last、just now 表示過去。",
"exp": "答案：started。過去發生的事 → 動詞加 -ed。",
"diff": 3,
"text": "It ___ to rain at six o'clock yesterday.（昨天六點開始下雨）"
},
{
"id": "gp2061",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "過去式（規則 -ed）",
"unitId": "en-gp2-past",
"tag": "英文・過去式句子",
"q": "The man ___ the snake with an axe last week.（那個人上星期用斧頭殺了蛇）",
"answer": "killed",
"options": [
"killed",
"kill",
"killt",
"kills",
"kiled"
,
"killing"
],
"hint": "看句子裡的時間詞：yesterday、last、just now 表示過去。",
"exp": "答案：killed。過去發生的事 → 動詞加 -ed。",
"diff": 3,
"text": "The man ___ the snake with an axe last week.（那個人上星期用斧頭殺了蛇）"
},
{
"id": "gp2062",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "過去式（規則 -ed）",
"unitId": "en-gp2-past",
"tag": "英文・過去式句子",
"q": "The pupils ___ to the news last night.（學生們昨晚聽了新聞）",
"answer": "listened",
"options": [
"listen",
"listens",
"listening",
"listenned",
"listened"
,
"listend"
],
"hint": "看句子裡的時間詞：yesterday、last、just now 表示過去。",
"exp": "答案：listened。過去發生的事 → 動詞加 -ed。",
"diff": 3,
"text": "The pupils ___ to the news last night.（學生們昨晚聽了新聞）"
},
{
"id": "gp2063",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "過去式（規則 -ed）",
"unitId": "en-gp2-past",
"tag": "英文・過去式句子",
"q": "My dog ___ loudly last night.（我的狗昨晚叫得很大聲）",
"answer": "barked",
"options": [
"barkt",
"bark",
"barkd",
"barks",
"barked"
,
"barking"
],
"hint": "看句子裡的時間詞：yesterday、last、just now 表示過去。",
"exp": "答案：barked。過去發生的事 → 動詞加 -ed。",
"diff": 3,
"text": "My dog ___ loudly last night.（我的狗昨晚叫得很大聲）"
},
{
"id": "gp2064",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "過去式（規則 -ed）",
"unitId": "en-gp2-past",
"tag": "英文・過去式句子",
"q": "They ___ to the top of the hill last week.（他們上星期爬到山頂）",
"answer": "climbed",
"options": [
"climb",
"climed",
"climbt",
"climbed",
"climbs"
,
"climbing"
],
"hint": "看句子裡的時間詞：yesterday、last、just now 表示過去。",
"exp": "答案：climbed。過去發生的事 → 動詞加 -ed。",
"diff": 3,
"text": "They ___ to the top of the hill last week.（他們上星期爬到山頂）"
},
{
"id": "gp2065",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "過去式（規則 -ed）",
"unitId": "en-gp2-past",
"tag": "英文・過去式句子",
"q": "They ___ at the clown yesterday.（他們昨天被小丑逗笑了）",
"answer": "laughed",
"options": [
"laugh",
"laughted",
"laughed",
"laught",
"laughs"
,
"laughing"
],
"hint": "看句子裡的時間詞：yesterday、last、just now 表示過去。",
"exp": "答案：laughed。過去發生的事 → 動詞加 -ed。",
"diff": 4,
"text": "They ___ at the clown yesterday.（他們昨天被小丑逗笑了）"
},
{
"id": "gp2066",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "過去式（規則 -ed）",
"unitId": "en-gp2-past",
"tag": "英文・過去式句子",
"q": "She ___ the dirty water away just now.（她剛才把髒水倒掉）",
"answer": "poured",
"options": [
"poured",
"pour",
"pourd",
"pourred",
"pours"
,
"pouring"
],
"hint": "看句子裡的時間詞：yesterday、last、just now 表示過去。",
"exp": "答案：poured。過去發生的事 → 動詞加 -ed。",
"diff": 3,
"text": "She ___ the dirty water away just now.（她剛才把髒水倒掉）"
},
{
"id": "gp2067",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "過去式（規則 -ed）",
"unitId": "en-gp2-past",
"tag": "英文・過去式句子",
"q": "It ___ heavily last night.（昨晚雨下得很大）",
"answer": "rained",
"options": [
"rains",
"rained",
"rain",
"rainned",
"raind"
,
"raining"
],
"hint": "看句子裡的時間詞：yesterday、last、just now 表示過去。",
"exp": "答案：rained。過去發生的事 → 動詞加 -ed。",
"diff": 3,
"text": "It ___ heavily last night.（昨晚雨下得很大）"
},
{
"id": "gp2068",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "過去式（規則 -ed）",
"unitId": "en-gp2-past",
"tag": "英文・過去式句子",
"q": "We ___ round the island last Sunday.（上星期天我們乘船繞了小島一圈）",
"answer": "sailed",
"options": [
"sailed",
"saild",
"sails",
"sailled",
"sail"
,
"sailing"
],
"hint": "看句子裡的時間詞：yesterday、last、just now 表示過去。",
"exp": "答案：sailed。過去發生的事 → 動詞加 -ed。",
"diff": 3,
"text": "We ___ round the island last Sunday.（上星期天我們乘船繞了小島一圈）"
},
{
"id": "gp2069",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "過去式（規則 -ed）",
"unitId": "en-gp2-past",
"tag": "英文・過去式句子",
"q": "My mother ___ me yesterday.（我媽媽昨天罵了我）",
"answer": "scolded",
"options": [
"scolds",
"scold",
"scoldded",
"scoldid",
"scolded"
,
"scolding"
],
"hint": "看句子裡的時間詞：yesterday、last、just now 表示過去。",
"exp": "答案：scolded。過去發生的事 → 動詞加 -ed。",
"diff": 4,
"text": "My mother ___ me yesterday.（我媽媽昨天罵了我）"
},
{
"id": "gp2070",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "過去式（規則 -ed）",
"unitId": "en-gp2-past",
"tag": "英文・過去式句子",
"q": "He ___ off the light in the room just now.（他剛才把房間的燈關掉）",
"answer": "switched",
"options": [
"switches",
"switcht",
"switch",
"switchd",
"switched"
,
"switching"
],
"hint": "看句子裡的時間詞：yesterday、last、just now 表示過去。",
"exp": "答案：switched。過去發生的事 → 動詞加 -ed。",
"diff": 4,
"text": "He ___ off the light in the room just now.（他剛才把房間的燈關掉）"
},
{
"id": "gp2071",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "過去式（規則 -ed）",
"unitId": "en-gp2-past",
"tag": "英文・過去式句子",
"q": "Long ago there ___ a good prince.（很久以前有一位好王子）",
"answer": "was",
"options": [
"is",
"was",
"been",
"were",
"be"
,
"are"
],
"hint": "看句子裡的時間詞：yesterday、last、just now 表示過去。",
"exp": "答案：was。be 動詞的過去式：一個人／一件事用 was，很多個用 were。",
"diff": 3,
"text": "Long ago there ___ a good prince.（很久以前有一位好王子）"
},
{
"id": "gp2072",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "過去式（規則 -ed）",
"unitId": "en-gp2-past",
"tag": "英文・過去式句子",
"q": "Long ago, the prince ___ the princess from a terrible dragon.（很久以前，王子從可怕的龍手中救了公主）",
"answer": "saved",
"options": [
"savd",
"save",
"saved",
"saveed",
"saves"
,
"saving"
],
"hint": "看句子裡的時間詞：yesterday、last、just now 表示過去。",
"exp": "答案：saved。e 結尾的動詞 → 只加 -d（save → saved）。",
"diff": 3,
"text": "Long ago, the prince ___ the princess from a terrible dragon.（很久以前，王子從可怕的龍手中救了公主）"
},
{
"id": "gp2073",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "過去式（規則 -ed）",
"unitId": "en-gp2-past",
"tag": "英文・過去式句子",
"q": "In the end, the princess ___ the prince.（最後公主嫁給了王子）",
"answer": "married",
"options": [
"marries",
"married",
"marryed",
"marriedd",
"marry"
,
"marrying"
],
"hint": "看句子裡的時間詞：yesterday、last、just now 表示過去。",
"exp": "答案：married。子音＋y 結尾的動詞 → 把 y 改成 i 再加 -ed（dry → dried）。",
"diff": 4,
"text": "In the end, the princess ___ the prince.（最後公主嫁給了王子）"
},
{
"id": "gp2074",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "過去式（規則 -ed）",
"unitId": "en-gp2-past",
"tag": "英文・過去式句子",
"q": "Long ago, they ___ happily ever after.（從此以後他們過著幸福快樂的日子）",
"answer": "lived",
"options": [
"lives",
"livved",
"lived",
"liveed",
"live"
,
"living"
],
"hint": "看句子裡的時間詞：yesterday、last、just now 表示過去。",
"exp": "答案：lived。e 結尾的動詞 → 只加 -d（save → saved）。",
"diff": 3,
"text": "Long ago, they ___ happily ever after.（從此以後他們過著幸福快樂的日子）"
},
{
"id": "gp2075",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "過去式（規則 -ed）",
"unitId": "en-gp2-past",
"tag": "英文・過去式句子",
"q": "Alex ___ the ball to Greg yesterday.（艾力克斯昨天把球踢給葛瑞格）",
"answer": "kicked",
"options": [
"kicks",
"kick",
"kicked",
"kickt",
"kickd"
,
"kicking"
],
"hint": "看句子裡的時間詞：yesterday、last、just now 表示過去。",
"exp": "答案：kicked。過去發生的事 → 動詞加 -ed。",
"diff": 3,
"text": "Alex ___ the ball to Greg yesterday.（艾力克斯昨天把球踢給葛瑞格）"
},
{
"id": "gp2076",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "過去式（規則 -ed）",
"unitId": "en-gp2-past",
"tag": "英文・過去式句子",
"q": "Miss Lee ___ her work this morning.（李老師今天早上完成了工作）",
"answer": "finished",
"options": [
"finish",
"finishes",
"finishd",
"finished",
"finishet"
,
"finishing"
],
"hint": "看句子裡的時間詞：yesterday、last、just now 表示過去。",
"exp": "答案：finished。過去發生的事 → 動詞加 -ed。",
"diff": 3,
"text": "Miss Lee ___ her work this morning.（李老師今天早上完成了工作）"
},
{
"id": "ph2001",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？",
"answer": "whale",
"options": [
"whail",
"while",
"whole",
"wale",
"whale"
,
"wheel"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：whale。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 3,
"text": "這張圖是哪個英文字？",
"pic": "🐋"
},
{
"id": "ph2002",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？（母鹿）",
"answer": "doe",
"options": [
"due",
"do",
"doe",
"dot",
"dough"
,
"dog"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：doe。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 4,
"text": "這張圖是哪個英文字？（母鹿）",
"pic": "doe.webp"
},
{
"id": "ph2003",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？",
"answer": "mole",
"options": [
"mall",
"mold",
"mile",
"mule",
"mole"
,
"male"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：mole。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 3,
"text": "這張圖是哪個英文字？",
"pic": "mole.webp"
},
{
"id": "ph2004",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？（豬，比較少見的說法）",
"answer": "swine",
"options": [
"swim",
"sweet",
"swing",
"swan",
"swine"
,
"sweep"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：swine。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 4,
"text": "這張圖是哪個英文字？（豬，比較少見的說法）",
"pic": "🐖"
},
{
"id": "ph2005",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？",
"answer": "plane",
"options": [
"plant",
"plane",
"plain",
"plan",
"plate"
,
"place"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：plane。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 3,
"text": "這張圖是哪個英文字？",
"pic": "✈️"
},
{
"id": "ph2006",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？（背脊骨）",
"answer": "spine",
"options": [
"spoon",
"spine",
"pine",
"spin",
"spike"
,
"spice"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：spine。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 4,
"text": "這張圖是哪個英文字？（背脊骨）",
"pic": "spine.webp"
},
{
"id": "ph2007",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？",
"answer": "cape",
"options": [
"cope",
"coat",
"cap",
"cape",
"cake"
,
"cane"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：cape。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 3,
"text": "這張圖是哪個英文字？",
"pic": "cape.webp"
},
{
"id": "ph2008",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？（獅子脖子上的長毛）",
"answer": "mane",
"options": [
"man",
"mine",
"main",
"name",
"mane"
,
"mate"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：mane。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 4,
"text": "這張圖是哪個英文字？（獅子脖子上的長毛）",
"pic": "mane.webp"
},
{
"id": "ph2009",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？（海水漲退的潮水）",
"answer": "tide",
"options": [
"tidy",
"ride",
"tied",
"tide",
"time"
,
"side"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：tide。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 4,
"text": "這張圖是哪個英文字？（海水漲退的潮水）",
"pic": "🌊"
},
{
"id": "ph2010",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？",
"answer": "stripe",
"options": [
"strip",
"strype",
"strike",
"strap",
"stripe"
,
"stride"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：stripe。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 4,
"text": "這張圖是哪個英文字？",
"pic": "stripe.webp"
},
{
"id": "ph2011",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？",
"answer": "nose",
"options": [
"nose",
"noise",
"rose",
"knows",
"not"
,
"note"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：nose。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 3,
"text": "這張圖是哪個英文字？",
"pic": "👃"
},
{
"id": "ph2012",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？",
"answer": "globe",
"options": [
"glow",
"globe",
"globs",
"glob",
"glove"
,
"gloss"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：globe。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 3,
"text": "這張圖是哪個英文字？",
"pic": "🌍"
},
{
"id": "ph2013",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？",
"answer": "bride",
"options": [
"bridge",
"bird",
"ride",
"bread",
"bride"
,
"brine"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：bride。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 4,
"text": "這張圖是哪個英文字？",
"pic": "👰"
},
{
"id": "ph2014",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？",
"answer": "cave",
"options": [
"cage",
"cove",
"gave",
"cave",
"calf"
,
"cake"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：cave。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 3,
"text": "這張圖是哪個英文字？",
"pic": "cave.webp"
},
{
"id": "ph2015",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？",
"answer": "tube",
"options": [
"tub",
"tube",
"tuba",
"cube",
"tune"
,
"tile"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：tube。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 4,
"text": "這張圖是哪個英文字？",
"pic": "tube.webp"
},
{
"id": "ph2016",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？",
"answer": "skydive",
"options": [
"skydiver",
"skydrive",
"skyhive",
"skydive",
"skidive"
,
"skyline"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：skydive。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 4,
"text": "這張圖是哪個英文字？",
"pic": "🪂"
},
{
"id": "ph2017",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？（一疊書）",
"answer": "pile",
"options": [
"file",
"pail",
"pole",
"pile",
"pill"
,
"pine"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：pile。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 4,
"text": "這張圖是哪個英文字？（一疊書）",
"pic": "📚"
},
{
"id": "ph2018",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "bride 的空格要填哪個母音？ br _ d e",
"answer": "i",
"options": [
"o",
"a",
"u",
"i",
"e"
,
"ea"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：i。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 3,
"text": "bride 的空格要填哪個母音？ br _ d e"
},
{
"id": "ph2019",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "globe 的空格要填哪個母音？ gl _ b e",
"answer": "o",
"options": [
"u",
"e",
"o",
"i",
"a"
,
"oa"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：o。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 3,
"text": "globe 的空格要填哪個母音？ gl _ b e"
},
{
"id": "ph2020",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "tube 的空格要填哪個母音？ t _ b e",
"answer": "u",
"options": [
"e",
"i",
"a",
"u",
"o"
,
"oo"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：u。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 3,
"text": "tube 的空格要填哪個母音？ t _ b e"
},
{
"id": "ph2021",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "哪一個字的母音念法跟 stripe 一樣？",
"answer": "wipe",
"options": [
"wipe",
"strap",
"stone",
"rude",
"ship"
,
"cake"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：wipe。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 3,
"text": "哪一個字的母音念法跟 stripe 一樣？"
},
{
"id": "ph2022",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "哪一個字的母音念法跟 cape 一樣？",
"answer": "wade",
"options": [
"wade",
"cup",
"ride",
"true",
"cap"
,
"kite"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：wade。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 3,
"text": "哪一個字的母音念法跟 cape 一樣？"
},
{
"id": "ph2023",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "哪一個字的母音念法跟 bone 一樣？",
"answer": "cone",
"options": [
"white",
"bun",
"cone",
"bake",
"bon"
,
"cute"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：cone。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 3,
"text": "哪一個字的母音念法跟 bone 一樣？"
},
{
"id": "ph2024",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "哪一個字的母音念法跟 fuse 一樣？",
"answer": "mute",
"options": [
"nose",
"mutt",
"mute",
"hop",
"fuss"
,
"fist"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：mute。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 4,
"text": "哪一個字的母音念法跟 fuse 一樣？"
},
{
"id": "ph2025",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・長母音（magic e）",
"unitId": "en-ph-long",
"tag": "英文・自然發音",
"q": "哪一個字的母音念法跟 twice 一樣？",
"answer": "time",
"options": [
"time",
"rat",
"twist",
"taste",
"tim"
,
"tone"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：time。母音＋子音＋不發音的 e（magic e），前面的母音要念它的字母名：a-e 念 /e/、i-e 念 /aɪ/、o-e 念 /o/、u-e 念 /ju/ 或 /u/。",
"diff": 3,
"text": "哪一個字的母音念法跟 twice 一樣？"
},
{
"id": "ph2026",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・看解釋選單字",
"unitId": "en-ph-meaning",
"tag": "英文・自然發音",
"q": "not different",
"answer": "same",
"options": [
"sane",
"name",
"same",
"game",
"some"
,
"came"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：same。看英文解釋，選出意思相符的單字。",
"diff": 3,
"text": "not different"
},
{
"id": "ph2027",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・看解釋選單字",
"unitId": "en-ph-meaning",
"tag": "英文・自然發音",
"q": "the opposite of half",
"answer": "whole",
"options": [
"hole",
"while",
"whale",
"who",
"whole"
,
"wheel"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：whole。看英文解釋，選出意思相符的單字。",
"diff": 4,
"text": "the opposite of half"
},
{
"id": "ph2028",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・看解釋選單字",
"unitId": "en-ph-meaning",
"tag": "英文・自然發音",
"q": "a small animal that lives underground",
"answer": "mole",
"options": [
"mouse",
"hole",
"mole",
"mile",
"mule"
,
"male"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：mole。看英文解釋，選出意思相符的單字。",
"diff": 4,
"text": "a small animal that lives underground"
},
{
"id": "ph2029",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・看解釋選單字",
"unitId": "en-ph-meaning",
"tag": "英文・自然發音",
"q": "a kind of flower",
"answer": "rose",
"options": [
"ros",
"nose",
"rise",
"rose",
"rope"
,
"robe"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：rose。看英文解釋，選出意思相符的單字。",
"diff": 3,
"text": "a kind of flower"
},
{
"id": "ph2030",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・看解釋選單字",
"unitId": "en-ph-meaning",
"tag": "英文・自然發音",
"q": "don't like",
"answer": "hate",
"options": [
"hit",
"hate",
"late",
"heat",
"hat"
,
"hot"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：hate。看英文解釋，選出意思相符的單字。",
"diff": 3,
"text": "don't like"
},
{
"id": "ph2031",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・看解釋選單字",
"unitId": "en-ph-meaning",
"tag": "英文・自然發音",
"q": "something funny",
"answer": "joke",
"options": [
"poke",
"juke",
"joke",
"jock",
"joy"
,
"jog"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：joke。看英文解釋，選出意思相符的單字。",
"diff": 3,
"text": "something funny"
},
{
"id": "ph2032",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・看解釋選單字",
"unitId": "en-ph-meaning",
"tag": "英文・自然發音",
"q": "don't let other people see",
"answer": "hide",
"options": [
"high",
"hide",
"hid",
"ride",
"side"
,
"hike"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：hide。看英文解釋，選出意思相符的單字。",
"diff": 3,
"text": "don't let other people see"
},
{
"id": "ph2033",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・看解釋選單字",
"unitId": "en-ph-meaning",
"tag": "英文・自然發音",
"q": "something that comes out when you burn something",
"answer": "smoke",
"options": [
"stoke",
"smile",
"spoke",
"smock",
"smoke"
,
"snake"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：smoke。看英文解釋，選出意思相符的單字。",
"diff": 4,
"text": "something that comes out when you burn something"
},
{
"id": "ph2034",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・看解釋選單字",
"unitId": "en-ph-meaning",
"tag": "英文・自然發音",
"q": "a mammal that lives in the sea",
"answer": "whale",
"options": [
"whale",
"shell",
"wheel",
"while",
"snail"
,
"wall"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：whale。看英文解釋，選出意思相符的單字。",
"diff": 4,
"text": "a mammal that lives in the sea"
},
{
"id": "ph2035",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・看解釋選單字",
"unitId": "en-ph-meaning",
"tag": "英文・自然發音",
"q": "I am the opposite of east. What am I?",
"answer": "west",
"options": [
"north",
"vest",
"west",
"south",
"rest"
,
"nest"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：west。看英文解釋，選出意思相符的單字。",
"diff": 3,
"text": "I am the opposite of east. What am I?"
},
{
"id": "ph2036",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・看解釋選單字",
"unitId": "en-ph-meaning",
"tag": "英文・自然發音",
"q": "I am as hard as a stone. You may find me in the woods. What am I?",
"answer": "rock",
"options": [
"rack",
"rock",
"sock",
"knob",
"nod"
,
"lock"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：rock。看英文解釋，選出意思相符的單字。",
"diff": 3,
"text": "I am as hard as a stone. You may find me in the woods. What am I?"
},
{
"id": "ph2037",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・看解釋選單字",
"unitId": "en-ph-meaning",
"tag": "英文・自然發音",
"q": "I cover your feet, but I am not a shoe. What am I?",
"answer": "sock",
"options": [
"flop",
"suck",
"sock",
"sack",
"log"
,
"sick"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：sock。看英文解釋，選出意思相符的單字。",
"diff": 3,
"text": "I cover your feet, but I am not a shoe. What am I?"
},
{
"id": "ph2038",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・看解釋選單字",
"unitId": "en-ph-meaning",
"tag": "英文・自然發音",
"q": "I am hair the color of straw or gold. What am I?",
"answer": "blond",
"options": [
"blind",
"bond",
"blend",
"pond",
"blond"
,
"blank"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：blond。看英文解釋，選出意思相符的單字。",
"diff": 4,
"text": "I am hair the color of straw or gold. What am I?"
},
{
"id": "ph2039",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・看解釋選單字",
"unitId": "en-ph-meaning",
"tag": "英文・自然發音",
"q": "Rabbits like to do this. It is another word for \"jump\".",
"answer": "hop",
"options": [
"cot",
"hope",
"hip",
"box",
"hop"
,
"hot"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：hop。看英文解釋，選出意思相符的單字。",
"diff": 3,
"text": "Rabbits like to do this. It is another word for \"jump\"."
},
{
"id": "ph2040",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・短母音",
"unitId": "en-ph-short",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？（現金）",
"answer": "cash",
"options": [
"cush",
"crash",
"catch",
"cast",
"cash"
,
"cat"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：cash。短母音：a /æ/、e /ɛ/、i /ɪ/、o /ɑ/、u /ʌ/，字尾沒有 magic e。",
"diff": 3,
"text": "這張圖是哪個英文字？（現金）",
"pic": "💵"
},
{
"id": "ph2041",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・短母音",
"unitId": "en-ph-short",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？（小熊）",
"answer": "cub",
"options": [
"club",
"cup",
"cube",
"cub",
"cab"
,
"cut"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：cub。短母音：a /æ/、e /ɛ/、i /ɪ/、o /ɑ/、u /ʌ/，字尾沒有 magic e。",
"diff": 4,
"text": "這張圖是哪個英文字？（小熊）",
"pic": "cub.webp"
},
{
"id": "ph2042",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・短母音",
"unitId": "en-ph-short",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？",
"answer": "nest",
"options": [
"test",
"nets",
"next",
"nest",
"neat"
,
"vest"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：nest。短母音：a /æ/、e /ɛ/、i /ɪ/、o /ɑ/、u /ʌ/，字尾沒有 magic e。",
"diff": 3,
"text": "這張圖是哪個英文字？",
"pic": "🪺"
},
{
"id": "ph2043",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・短母音",
"unitId": "en-ph-short",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？（懸崖）",
"answer": "cliff",
"options": [
"clip",
"clif",
"cuff",
"click",
"cliff"
,
"clap"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：cliff。短母音：a /æ/、e /ɛ/、i /ɪ/、o /ɑ/、u /ʌ/，字尾沒有 magic e。",
"diff": 4,
"text": "這張圖是哪個英文字？（懸崖）",
"pic": "cliff.webp"
},
{
"id": "ph2044",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・短母音",
"unitId": "en-ph-short",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？",
"answer": "lock",
"options": [
"lick",
"look",
"lock",
"rock",
"luck"
,
"lack"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：lock。短母音：a /æ/、e /ɛ/、i /ɪ/、o /ɑ/、u /ʌ/，字尾沒有 magic e。",
"diff": 3,
"text": "這張圖是哪個英文字？",
"pic": "🔒"
},
{
"id": "ph2045",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・短母音",
"unitId": "en-ph-short",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？（雪橇）",
"answer": "sled",
"options": [
"slid",
"slad",
"sled",
"sleed",
"sold"
,
"slot"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：sled。短母音：a /æ/、e /ɛ/、i /ɪ/、o /ɑ/、u /ʌ/，字尾沒有 magic e。",
"diff": 4,
"text": "這張圖是哪個英文字？（雪橇）",
"pic": "🛷"
},
{
"id": "ph2047",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・短母音",
"unitId": "en-ph-short",
"tag": "英文・自然發音",
"q": "這張圖是哪個英文字？（計程車的另一個說法）",
"answer": "cab",
"options": [
"cave",
"cap",
"cob",
"cub",
"cab"
,
"can"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：cab。短母音：a /æ/、e /ɛ/、i /ɪ/、o /ɑ/、u /ʌ/，字尾沒有 magic e。",
"diff": 4,
"text": "這張圖是哪個英文字？（計程車的另一個說法）",
"pic": "🚕"
},
{
"id": "ph2049",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・短母音",
"unitId": "en-ph-short",
"tag": "英文・自然發音",
"q": "哪一個字的母音念法跟 lid 一樣？",
"answer": "thing",
"options": [
"left",
"thing",
"lied",
"lad",
"fog"
,
"cup"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：thing。短母音：a /æ/、e /ɛ/、i /ɪ/、o /ɑ/、u /ʌ/，字尾沒有 magic e。",
"diff": 3,
"text": "哪一個字的母音念法跟 lid 一樣？"
},
{
"id": "ph2050",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・短母音",
"unitId": "en-ph-short",
"tag": "英文・自然發音",
"q": "哪一個字的母音念法跟 duck 一樣？",
"answer": "cut",
"options": [
"cat",
"dock",
"cut",
"dig",
"cute"
,
"bed"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：cut。短母音：a /æ/、e /ɛ/、i /ɪ/、o /ɑ/、u /ʌ/，字尾沒有 magic e。",
"diff": 3,
"text": "哪一個字的母音念法跟 duck 一樣？"
},
{
"id": "ph2052",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・短母音",
"unitId": "en-ph-short",
"tag": "英文・自然發音",
"q": "哪一個字的母音念法跟 pet 一樣？",
"answer": "best",
"options": [
"best",
"stop",
"pete",
"kick",
"pat"
,
"pin"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：best。短母音：a /æ/、e /ɛ/、i /ɪ/、o /ɑ/、u /ʌ/，字尾沒有 magic e。",
"diff": 3,
"text": "哪一個字的母音念法跟 pet 一樣？"
},
{
"id": "ph2053",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・短母音",
"unitId": "en-ph-short",
"tag": "英文・自然發音",
"q": "哪一個字的母音念法跟 shop 一樣？",
"answer": "chop",
"options": [
"hip",
"scrub",
"shape",
"chop",
"ship"
,
"map"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：chop。短母音：a /æ/、e /ɛ/、i /ɪ/、o /ɑ/、u /ʌ/，字尾沒有 magic e。",
"diff": 3,
"text": "哪一個字的母音念法跟 shop 一樣？"
},
{
"id": "ph2054",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・不發音字母（kn／wr／sc）",
"unitId": "en-ph-silent",
"tag": "英文・自然發音",
"q": "___ee（膝蓋）空格要填什麼？",
"answer": "kn",
"options": [
"kn",
"wr",
"kh",
"n",
"sc"
,
"gh"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：kn。kn 的 k 不發音（念 /n/），wr 的 w 不發音（念 /r/），sc 在 i、e 前面念 /s/。",
"diff": 3,
"text": "___ee（膝蓋）空格要填什麼？"
},
{
"id": "ph2055",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・不發音字母（kn／wr／sc）",
"unitId": "en-ph-silent",
"tag": "英文・自然發音",
"q": "這是 ___issors，空格要填什麼？",
"answer": "sc",
"options": [
"sh",
"c",
"sc",
"s",
"sk"
,
"ch"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：sc。kn 的 k 不發音（念 /n/），wr 的 w 不發音（念 /r/），sc 在 i、e 前面念 /s/。",
"diff": 3,
"text": "這是 ___issors，空格要填什麼？",
"pic": "✂️"
},
{
"id": "ph2056",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・不發音字母（kn／wr／sc）",
"unitId": "en-ph-silent",
"tag": "英文・自然發音",
"q": "___ong（錯誤的）空格要填什麼？",
"answer": "wr",
"options": [
"wh",
"rw",
"wr",
"kn",
"r"
,
"w"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：wr。kn 的 k 不發音（念 /n/），wr 的 w 不發音（念 /r/），sc 在 i、e 前面念 /s/。",
"diff": 3,
"text": "___ong（錯誤的）空格要填什麼？"
},
{
"id": "ph2057",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・不發音字母（kn／wr／sc）",
"unitId": "en-ph-silent",
"tag": "英文・自然發音",
"q": "這是 ___ight，空格要填什麼？",
"answer": "kn",
"options": [
"gh",
"wr",
"kn",
"n",
"nk"
,
"k"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：kn。kn 的 k 不發音（念 /n/），wr 的 w 不發音（念 /r/），sc 在 i、e 前面念 /s/。",
"diff": 4,
"text": "這是 ___ight，空格要填什麼？",
"pic": "knight.webp"
},
{
"id": "ph2058",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・不發音字母（kn／wr／sc）",
"unitId": "en-ph-silent",
"tag": "英文・自然發音",
"q": "___ist（手腕）空格要填什麼？",
"answer": "wr",
"options": [
"w",
"wh",
"r",
"wr",
"kn"
,
"rw"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：wr。kn 的 k 不發音（念 /n/），wr 的 w 不發音（念 /r/），sc 在 i、e 前面念 /s/。",
"diff": 3,
"text": "___ist（手腕）空格要填什麼？"
},
{
"id": "ph2059",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・不發音字母（kn／wr／sc）",
"unitId": "en-ph-silent",
"tag": "英文・自然發音",
"q": "___ience（科學）空格要填什麼？",
"answer": "sc",
"options": [
"sc",
"s",
"sk",
"c",
"sh"
,
"ch"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：sc。kn 的 k 不發音（念 /n/），wr 的 w 不發音（念 /r/），sc 在 i、e 前面念 /s/。",
"diff": 3,
"text": "___ience（科學）空格要填什麼？"
},
{
"id": "ph2060",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・不發音字母（kn／wr／sc）",
"unitId": "en-ph-silent",
"tag": "英文・自然發音",
"q": "這是 ___eath，空格要填什麼？",
"answer": "wr",
"options": [
"r",
"wr",
"w",
"kn",
"wh"
,
"rw"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：wr。kn 的 k 不發音（念 /n/），wr 的 w 不發音（念 /r/），sc 在 i、e 前面念 /s/。",
"diff": 4,
"text": "這是 ___eath，空格要填什麼？",
"pic": "wreath.webp"
},
{
"id": "ph2061",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・不發音字母（kn／wr／sc）",
"unitId": "en-ph-silent",
"tag": "英文・自然發音",
"q": "Mary loves the ___ of apple pie in the air.（香味）",
"answer": "scent",
"options": [
"scent",
"cent",
"science",
"sent",
"scene"
,
"seen"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：scent。kn 的 k 不發音（念 /n/），wr 的 w 不發音（念 /r/），sc 在 i、e 前面念 /s/。",
"diff": 4,
"text": "Mary loves the ___ of apple pie in the air.（香味）"
},
{
"id": "ph2062",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・不發音字母（kn／wr／sc）",
"unitId": "en-ph-silent",
"tag": "英文・自然發音",
"q": "___ the dough until it feels soft.（揉麵團）",
"answer": "Knead",
"options": [
"Kneel",
"Knead",
"Nead",
"Need",
"Knit"
,
"Knock"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：Knead。kn 的 k 不發音（念 /n/），wr 的 w 不發音（念 /r/），sc 在 i、e 前面念 /s/。",
"diff": 4,
"text": "___ the dough until it feels soft.（揉麵團）"
},
{
"id": "ph2063",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・不發音字母（kn／wr／sc）",
"unitId": "en-ph-silent",
"tag": "英文・自然發音",
"q": "Amelia loves to read and hopes to be a ___ when she grows up.",
"answer": "writer",
"options": [
"wrapper",
"writer",
"wider",
"writter",
"righter"
,
"rider"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：writer。kn 的 k 不發音（念 /n/），wr 的 w 不發音（念 /r/），sc 在 i、e 前面念 /s/。",
"diff": 4,
"text": "Amelia loves to read and hopes to be a ___ when she grows up."
},
{
"id": "ph2064",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・不發音字母（kn／wr／sc）",
"unitId": "en-ph-silent",
"tag": "英文・自然發音",
"q": "Three of your answers are ___.",
"answer": "wrong",
"options": [
"rong",
"wreck",
"wronge",
"wring",
"wrong"
,
"wrist"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：wrong。kn 的 k 不發音（念 /n/），wr 的 w 不發音（念 /r/），sc 在 i、e 前面念 /s/。",
"diff": 3,
"text": "Three of your answers are ___."
},
{
"id": "ph2065",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・不發音字母（kn／wr／sc）",
"unitId": "en-ph-silent",
"tag": "英文・自然發音",
"q": "Carl ___ who wrote this story.",
"answer": "knows",
"options": [
"knots",
"kneels",
"nose",
"knows",
"nows"
,
"knits"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：knows。kn 的 k 不發音（念 /n/），wr 的 w 不發音（念 /r/），sc 在 i、e 前面念 /s/。",
"diff": 4,
"text": "Carl ___ who wrote this story."
},
{
"id": "ph2066",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・不發音字母（kn／wr／sc）",
"unitId": "en-ph-silent",
"tag": "英文・自然發音",
"q": "哪一個字開頭的音跟 knead 一樣？",
"answer": "know",
"options": [
"kick",
"kiss",
"king",
"know",
"kid"
,
"kite"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：know。kn 的 k 不發音（念 /n/），wr 的 w 不發音（念 /r/），sc 在 i、e 前面念 /s/。",
"diff": 3,
"text": "哪一個字開頭的音跟 knead 一樣？"
},
{
"id": "ph2067",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・不發音字母（kn／wr／sc）",
"unitId": "en-ph-silent",
"tag": "英文・自然發音",
"q": "哪一個字開頭的音跟 writer 一樣？",
"answer": "wreath",
"options": [
"wire",
"wreath",
"water",
"white",
"knit"
,
"wing"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：wreath。kn 的 k 不發音（念 /n/），wr 的 w 不發音（念 /r/），sc 在 i、e 前面念 /s/。",
"diff": 4,
"text": "哪一個字開頭的音跟 writer 一樣？"
},
{
"id": "ph2068",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・不發音字母（kn／wr／sc）",
"unitId": "en-ph-silent",
"tag": "英文・自然發音",
"q": "哪一個字開頭的音跟 scent 一樣？",
"answer": "scene",
"options": [
"shop",
"kite",
"cute",
"chin",
"scene"
,
"cake"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：scene。kn 的 k 不發音（念 /n/），wr 的 w 不發音（念 /r/），sc 在 i、e 前面念 /s/。",
"diff": 5,
"text": "哪一個字開頭的音跟 scent 一樣？"
},
{
"id": "ph2069",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・不發音字母（kn／wr／sc）",
"unitId": "en-ph-silent",
"tag": "英文・自然發音",
"q": "哪一個字開頭的音跟 science 一樣？",
"answer": "sing",
"options": [
"kite",
"scoop",
"scooter",
"chip",
"sing"
,
"cat"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：sing。kn 的 k 不發音（念 /n/），wr 的 w 不發音（念 /r/），sc 在 i、e 前面念 /s/。",
"diff": 5,
"text": "哪一個字開頭的音跟 science 一樣？"
},
{
"id": "ph2070",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・不發音字母（kn／wr／sc）",
"unitId": "en-ph-silent",
"tag": "英文・自然發音",
"q": "把 trot 的 tr 換成 kn，變成什麼？（繩結）",
"answer": "knot",
"options": [
"knob",
"not",
"knot",
"knock",
"knit"
,
"knee"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：knot。kn 的 k 不發音（念 /n/），wr 的 w 不發音（念 /r/），sc 在 i、e 前面念 /s/。",
"diff": 3,
"text": "把 trot 的 tr 換成 kn，變成什麼？（繩結）"
},
{
"id": "ph2071",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・不發音字母（kn／wr／sc）",
"unitId": "en-ph-silent",
"tag": "英文・自然發音",
"q": "把 twist 的 tw 換成 wr，變成什麼？（手腕）",
"answer": "wrist",
"options": [
"rist",
"wrist",
"wrisk",
"wrest",
"twrist"
,
"twist"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：wrist。kn 的 k 不發音（念 /n/），wr 的 w 不發音（念 /r/），sc 在 i、e 前面念 /s/。",
"diff": 3,
"text": "把 twist 的 tw 換成 wr，變成什麼？（手腕）"
},
{
"id": "ph2072",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字首雙字母（sh／ch）",
"unitId": "en-ph-begin",
"tag": "英文・自然發音",
"q": "這是 ___eep，空格要填什麼？",
"answer": "sh",
"options": [
"th",
"s",
"sh",
"sch",
"ch"
,
"wh"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：sh。sh 念 /ʃ/（嘘），ch 念 /tʃ/（去）。",
"diff": 3,
"text": "這是 ___eep，空格要填什麼？",
"pic": "🐑"
},
{
"id": "ph2073",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字首雙字母（sh／ch）",
"unitId": "en-ph-begin",
"tag": "英文・自然發音",
"q": "這是 ___erry，空格要填什麼？",
"answer": "ch",
"options": [
"ch",
"sh",
"c",
"th",
"tch"
,
"wh"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：ch。sh 念 /ʃ/（嘘），ch 念 /tʃ/（去）。",
"diff": 3,
"text": "這是 ___erry，空格要填什麼？",
"pic": "🍒"
},
{
"id": "ph2074",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字首雙字母（sh／ch）",
"unitId": "en-ph-begin",
"tag": "英文・自然發音",
"q": "這是 ___eese，空格要填什麼？",
"answer": "ch",
"options": [
"c",
"ch",
"tch",
"th",
"sh"
,
"wh"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：ch。sh 念 /ʃ/（嘘），ch 念 /tʃ/（去）。",
"diff": 3,
"text": "這是 ___eese，空格要填什麼？",
"pic": "🧀"
},
{
"id": "ph2075",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字首雙字母（sh／ch）",
"unitId": "en-ph-begin",
"tag": "英文・自然發音",
"q": "這是 ___ovel，空格要填什麼？",
"answer": "sh",
"options": [
"ch",
"s",
"sch",
"sh",
"th"
,
"wh"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：sh。sh 念 /ʃ/（嘘），ch 念 /tʃ/（去）。",
"diff": 4,
"text": "這是 ___ovel，空格要填什麼？",
"pic": "shovel.webp"
},
{
"id": "ph2076",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字首雙字母（sh／ch）",
"unitId": "en-ph-begin",
"tag": "英文・自然發音",
"q": "這是 ___ess，空格要填什麼？",
"answer": "ch",
"options": [
"sh",
"tch",
"ch",
"s",
"c"
,
"th"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：ch。sh 念 /ʃ/（嘘），ch 念 /tʃ/（去）。",
"diff": 3,
"text": "這是 ___ess，空格要填什麼？",
"pic": "♟️"
},
{
"id": "ph2078",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字首雙字母（sh／ch）",
"unitId": "en-ph-begin",
"tag": "英文・自然發音",
"q": "這是 ___illy（好冷）？",
"answer": "ch",
"options": [
"th",
"tch",
"sh",
"c",
"ch"
,
"wh"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：ch。sh 念 /ʃ/（嘘），ch 念 /tʃ/（去）。",
"diff": 4,
"text": "這是 ___illy（好冷）？",
"pic": "🥶"
},
{
"id": "ph2079",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字首雙字母（sh／ch）",
"unitId": "en-ph-begin",
"tag": "英文・自然發音",
"q": "這是 ___air，空格要填什麼？",
"answer": "ch",
"options": [
"c",
"ch",
"th",
"wh",
"sh"
,
"tch"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：ch。sh 念 /ʃ/（嘘），ch 念 /tʃ/（去）。",
"diff": 3,
"text": "這是 ___air，空格要填什麼？",
"pic": "🪑"
},
{
"id": "ph2080",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字首雙字母（sh／ch）",
"unitId": "en-ph-begin",
"tag": "英文・自然發音",
"q": "Please don't ___ange your seat.",
"answer": "ch",
"options": [
"sh",
"tch",
"c",
"ch",
"th"
,
"wh"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：ch。sh 念 /ʃ/（嘘），ch 念 /tʃ/（去）。",
"diff": 3,
"text": "Please don't ___ange your seat."
},
{
"id": "ph2081",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字首雙字母（sh／ch）",
"unitId": "en-ph-begin",
"tag": "英文・自然發音",
"q": "David needs to ___ovel the snow in the morning.",
"answer": "sh",
"options": [
"sch",
"ch",
"sh",
"th",
"s"
,
"wh"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：sh。sh 念 /ʃ/（嘘），ch 念 /tʃ/（去）。",
"diff": 3,
"text": "David needs to ___ovel the snow in the morning."
},
{
"id": "ph2082",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字首雙字母（sh／ch）",
"unitId": "en-ph-begin",
"tag": "英文・自然發音",
"q": "I need to take a ___ower before 9 o'clock.",
"answer": "sh",
"options": [
"w",
"sh",
"th",
"s",
"ch"
,
"zh"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：sh。sh 念 /ʃ/（嘘），ch 念 /tʃ/（去）。",
"diff": 3,
"text": "I need to take a ___ower before 9 o'clock."
},
{
"id": "ph2083",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字首雙字母（sh／ch）",
"unitId": "en-ph-begin",
"tag": "英文・自然發音",
"q": "Kate ___eated on her math test.（作弊）",
"answer": "ch",
"options": [
"ch",
"wh",
"c",
"th",
"sh"
,
"tch"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：ch。sh 念 /ʃ/（嘘），ch 念 /tʃ/（去）。",
"diff": 4,
"text": "Kate ___eated on her math test.（作弊）"
},
{
"id": "ph2084",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字首雙字母（sh／ch）",
"unitId": "en-ph-begin",
"tag": "英文・自然發音",
"q": "Those ___ildren are playing on the playground.",
"answer": "ch",
"options": [
"sh",
"wh",
"c",
"th",
"ch"
,
"tch"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：ch。sh 念 /ʃ/（嘘），ch 念 /tʃ/（去）。",
"diff": 3,
"text": "Those ___ildren are playing on the playground."
},
{
"id": "ph2085",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字首雙字母（sh／ch）",
"unitId": "en-ph-begin",
"tag": "英文・自然發音",
"q": "Mr. Flint always ___aves in the morning.（刮鬍子）",
"answer": "sh",
"options": [
"sch",
"zh",
"sh",
"ch",
"th"
,
"wh"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：sh。sh 念 /ʃ/（嘘），ch 念 /tʃ/（去）。",
"diff": 4,
"text": "Mr. Flint always ___aves in the morning.（刮鬍子）"
},
{
"id": "ph2086",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字尾雙字母（sh／ch／th／ph）",
"unitId": "en-ph-end",
"tag": "英文・自然發音",
"q": "這是 bea___，空格要填什麼？",
"answer": "ch",
"options": [
"ph",
"ch",
"sh",
"tch",
"th"
,
"gh"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：ch。sh 念 /ʃ/，ch 念 /tʃ/，th 念 /θ/，ph 念 /f/。",
"diff": 3,
"text": "這是 bea___，空格要填什麼？",
"pic": "🏖️"
},
{
"id": "ph2087",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字尾雙字母（sh／ch／th／ph）",
"unitId": "en-ph-end",
"tag": "英文・自然發音",
"q": "這是 gra___（圖表），空格要填什麼？",
"answer": "ph",
"options": [
"ff",
"gh",
"ph",
"f",
"th"
,
"ch"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：ph。sh 念 /ʃ/，ch 念 /tʃ/，th 念 /θ/，ph 念 /f/。",
"diff": 4,
"text": "這是 gra___（圖表），空格要填什麼？",
"pic": "📈"
},
{
"id": "ph2088",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字尾雙字母（sh／ch／th／ph）",
"unitId": "en-ph-end",
"tag": "英文・自然發音",
"q": "這是 photogra___，空格要填什麼？",
"answer": "ph",
"options": [
"sh",
"ff",
"f",
"th",
"ph"
,
"ch"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：ph。sh 念 /ʃ/，ch 念 /tʃ/，th 念 /θ/，ph 念 /f/。",
"diff": 4,
"text": "這是 photogra___，空格要填什麼？",
"pic": "🖼️"
},
{
"id": "ph2089",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字尾雙字母（sh／ch／th／ph）",
"unitId": "en-ph-end",
"tag": "英文・自然發音",
"q": "這是 sandwi___，空格要填什麼？",
"answer": "ch",
"options": [
"ph",
"tch",
"th",
"sh",
"ch"
,
"gh"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：ch。sh 念 /ʃ/，ch 念 /tʃ/，th 念 /θ/，ph 念 /f/。",
"diff": 3,
"text": "這是 sandwi___，空格要填什麼？",
"pic": "🥪"
},
{
"id": "ph2090",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字尾雙字母（sh／ch／th／ph）",
"unitId": "en-ph-end",
"tag": "英文・自然發音",
"q": "指北針上的 N 是 nor___，空格要填什麼？",
"answer": "th",
"options": [
"ph",
"th",
"f",
"sh",
"ch"
,
"tch"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：th。sh 念 /ʃ/，ch 念 /tʃ/，th 念 /θ/，ph 念 /f/。",
"diff": 3,
"text": "指北針上的 N 是 nor___，空格要填什麼？",
"pic": "🧭"
},
{
"id": "ph2091",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字尾雙字母（sh／ch／th／ph）",
"unitId": "en-ph-end",
"tag": "英文・自然發音",
"q": "這是 tee___，空格要填什麼？",
"answer": "th",
"options": [
"th",
"ch",
"sh",
"ph",
"f"
,
"tch"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：th。sh 念 /ʃ/，ch 念 /tʃ/，th 念 /θ/，ph 念 /f/。",
"diff": 3,
"text": "這是 tee___，空格要填什麼？",
"pic": "😁"
},
{
"id": "ph2092",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字尾雙字母（sh／ch／th／ph）",
"unitId": "en-ph-end",
"tag": "英文・自然發音",
"q": "這是 wa___，空格要填什麼？",
"answer": "tch",
"options": [
"ph",
"th",
"ch",
"tch",
"sh"
,
"gh"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：tch。sh 念 /ʃ/，ch 念 /tʃ/，th 念 /θ/，ph 念 /f/。",
"diff": 5,
"text": "這是 wa___，空格要填什麼？",
"pic": "⌚"
},
{
"id": "ph2093",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字尾雙字母（sh／ch／th／ph）",
"unitId": "en-ph-end",
"tag": "英文・自然發音",
"q": "這是 chur___，空格要填什麼？",
"answer": "ch",
"options": [
"ph",
"th",
"sh",
"ch",
"tch"
,
"gh"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：ch。sh 念 /ʃ/，ch 念 /tʃ/，th 念 /θ/，ph 念 /f/。",
"diff": 4,
"text": "這是 chur___，空格要填什麼？",
"pic": "⛪"
},
{
"id": "ph2094",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字尾雙字母（sh／ch／th／ph）",
"unitId": "en-ph-end",
"tag": "英文・自然發音",
"q": "I wish you would wa___ that dish after dinner.",
"answer": "sh",
"options": [
"ch",
"th",
"zh",
"ph",
"sh"
,
"gh"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：sh。sh 念 /ʃ/，ch 念 /tʃ/，th 念 /θ/，ph 念 /f/。",
"diff": 3,
"text": "I wish you would wa___ that dish after dinner."
},
{
"id": "ph2095",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字尾雙字母（sh／ch／th／ph）",
"unitId": "en-ph-end",
"tag": "英文・自然發音",
"q": "Both boys are in the fif___ grade.",
"answer": "th",
"options": [
"sh",
"ph",
"ch",
"f",
"th"
,
"tch"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：th。sh 念 /ʃ/，ch 念 /tʃ/，th 念 /θ/，ph 念 /f/。",
"diff": 4,
"text": "Both boys are in the fif___ grade."
},
{
"id": "ph2096",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字尾雙字母（sh／ch／th／ph）",
"unitId": "en-ph-end",
"tag": "英文・自然發音",
"q": "The man is eating lun___ on the bench.",
"answer": "ch",
"options": [
"sh",
"ph",
"th",
"ch",
"tch"
,
"gh"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：ch。sh 念 /ʃ/，ch 念 /tʃ/，th 念 /θ/，ph 念 /f/。",
"diff": 3,
"text": "The man is eating lun___ on the bench."
},
{
"id": "ph2097",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字尾雙字母（sh／ch／th／ph）",
"unitId": "en-ph-end",
"tag": "英文・自然發音",
"q": "The singer's autogra___ is expensive.",
"answer": "ph",
"options": [
"ff",
"th",
"gh",
"f",
"ph"
,
"ch"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：ph。sh 念 /ʃ/，ch 念 /tʃ/，th 念 /θ/，ph 念 /f/。",
"diff": 4,
"text": "The singer's autogra___ is expensive."
},
{
"id": "ph2098",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字尾雙字母（sh／ch／th／ph）",
"unitId": "en-ph-end",
"tag": "英文・自然發音",
"q": "哪一個字的字尾跟 wreath 一樣？",
"answer": "path",
"options": [
"lunch",
"graph",
"fish",
"bush",
"path"
,
"beach"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：path。sh 念 /ʃ/，ch 念 /tʃ/，th 念 /θ/，ph 念 /f/。",
"diff": 3,
"text": "哪一個字的字尾跟 wreath 一樣？"
},
{
"id": "ph2099",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "自然發音・字尾雙字母（sh／ch／th／ph）",
"unitId": "en-ph-end",
"tag": "英文・自然發音",
"q": "哪一個字的字尾跟 bush 一樣？",
"answer": "leash",
"options": [
"teeth",
"leash",
"graph",
"bench",
"watch"
,
"path"
],
"hint": "先把每個選項念出來，聽聽看哪個對。",
"exp": "答案：leash。sh 念 /ʃ/，ch 念 /tʃ/，th 念 /θ/，ph 念 /f/。",
"diff": 3,
"text": "哪一個字的字尾跟 bush 一樣？"
},
{
"id": "vc2001",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「a person or animal that is fully grown」？",
"answer": "adult",
"options": [
"adopt",
"offspring",
"adult",
"alive",
"eaglet"
,
"baby"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：adult（成人）。",
"diff": 3,
"text": "哪個單字的意思是：「a person or animal that is fully grown」？"
},
{
"id": "vc2002",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「living」？",
"answer": "alive",
"options": [
"alive",
"alone",
"alike",
"arrive",
"adult"
,
"afraid"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：alive（活著的）。",
"diff": 3,
"text": "哪個單字的意思是：「living」？"
},
{
"id": "vc2003",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "After the snow, every car was ___ snow.",
"answer": "covered with",
"options": [
"covered by with",
"cover with",
"covered on",
"covered with",
"covering"
,
"covered of"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：covered with（被……覆蓋）。",
"diff": 4,
"text": "After the snow, every car was ___ snow."
},
{
"id": "vc2004",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「hair that animals have」？",
"answer": "fur",
"options": [
"fun",
"fir",
"fur",
"far",
"feather"
,
"fin"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：fur（毛（動物的））。",
"diff": 3,
"text": "哪個單字的意思是：「hair that animals have」？"
},
{
"id": "vc2005",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「the soft feathers on birds」？",
"answer": "down",
"options": [
"beak",
"down",
"fur",
"gown",
"dawn"
,
"claw"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：down（絨毛）。",
"diff": 4,
"text": "哪個單字的意思是：「the soft feathers on birds」？"
},
{
"id": "vc2006",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「very large」？",
"answer": "giant",
"options": [
"gaint",
"tiny",
"giraffe",
"grant",
"giant"
,
"gentle"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：giant（巨大的）。",
"diff": 3,
"text": "哪個單字的意思是：「very large」？",
"pic": "🐘"
},
{
"id": "vc2007",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "The bird uses its beak to ___ its feathers and keep them clean.",
"answer": "groom",
"options": [
"grow",
"green",
"gloom",
"groom",
"broom"
,
"group"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：groom（梳理、整潔）。",
"diff": 4,
"text": "The bird uses its beak to ___ its feathers and keep them clean."
},
{
"id": "vc2008",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「any warm-blooded animal that feeds milk to its babies」？",
"answer": "mammal",
"options": [
"bird",
"mammal",
"mammel",
"mammoth",
"manual"
,
"reptile"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：mammal（哺乳動物）。",
"diff": 4,
"text": "哪個單字的意思是：「any warm-blooded animal that feeds milk to its babies」？"
},
{
"id": "vc2009",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「the child or young of people or animals」？",
"answer": "offspring",
"options": [
"offshore",
"spring",
"adult",
"eagle",
"offspring"
,
"parent"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：offspring（後代、幼獸）。",
"diff": 4,
"text": "哪個單字的意思是：「the child or young of people or animals」？"
},
{
"id": "vc2010",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "The eagle has ___ eyes and can see a fish from far away.",
"answer": "sharp",
"options": [
"shape",
"soft",
"shark",
"share",
"sharp"
,
"sleepy"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：sharp（敏銳的）。",
"diff": 4,
"text": "The eagle has ___ eyes and can see a fish from far away.",
"pic": "🦅"
},
{
"id": "vc2011",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "You can ___ more cheese to your pizza for one more dollar.",
"answer": "add on",
"options": [
"add in on",
"odd on",
"and on",
"add on",
"added"
,
"adds on"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：add on（附加）。",
"diff": 4,
"text": "You can ___ more cheese to your pizza for one more dollar.",
"pic": "🍕"
},
{
"id": "vc2012",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「a kind of white-headed, large, and fish-eating eagle from North America」？",
"answer": "bald eagle",
"options": [
"hawk",
"bald beagle",
"bold eagle",
"bald eagle",
"eaglet"
,
"baby eagle"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：bald eagle（白頭鷹）。",
"diff": 4,
"text": "哪個單字的意思是：「a kind of white-headed, large, and fish-eating eagle from North America」？",
"pic": "🦅"
},
{
"id": "vc2013",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「a hard, pointed part of a bird's mouth, or a bill」？",
"answer": "beak",
"options": [
"bead",
"claw",
"bake",
"beak",
"peak"
,
"wing"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：beak（鳥嘴）。",
"diff": 3,
"text": "哪個單字的意思是：「a hard, pointed part of a bird's mouth, or a bill」？"
},
{
"id": "vc2014",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "Last summer we ___ a little tree house.",
"answer": "built",
"options": [
"builds",
"build",
"builded",
"built",
"bulit"
,
"building"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：built（建造（過去式））。",
"diff": 4,
"text": "Last summer we ___ a little tree house."
},
{
"id": "vc2015",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「animals' or birds' nails」？",
"answer": "claw",
"options": [
"crow",
"claws'",
"claw",
"clay",
"beak"
,
"feather"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：claw（爪子）。",
"diff": 3,
"text": "哪個單字的意思是：「animals' or birds' nails」？"
},
{
"id": "vc2016",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「a young eagle」？",
"answer": "eaglet",
"options": [
"eaglest",
"piglet",
"owlet",
"eaglet",
"eagle"
,
"duckling"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：eaglet（小鷹）。",
"diff": 3,
"text": "哪個單字的意思是：「a young eagle」？"
},
{
"id": "vc2017",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "The farmer goes out each morning to ___ the chickens.",
"answer": "feed",
"options": [
"fed",
"feed",
"fees",
"food",
"feet"
,
"feeds"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：feed（餵）。",
"diff": 3,
"text": "The farmer goes out each morning to ___ the chickens.",
"pic": "🐔"
},
{
"id": "vc2018",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「water that falls from a high place, like a river falling over a cliff」？",
"answer": "waterfall",
"options": [
"rainfall",
"waterslide",
"waterfull",
"fountain",
"waterfall"
,
"puddle"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：waterfall（瀑布）。",
"diff": 3,
"text": "哪個單字的意思是：「water that falls from a high place, like a river falling over a cliff」？"
},
{
"id": "vc2019",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「to find and kill animals for food」？",
"answer": "hunt",
"options": [
"haunt",
"hint",
"hunter",
"hunt",
"hurt"
,
"hide"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：hunt（獵食）。",
"diff": 3,
"text": "哪個單字的意思是：「to find and kill animals for food」？",
"pic": "🦁"
},
{
"id": "vc2020",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "Can you ___ my cat while I am on holiday?",
"answer": "watch over",
"options": [
"watch on",
"watched over",
"wash over",
"watch out",
"watch over"
,
"watching over"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：watch over（照看）。",
"diff": 4,
"text": "Can you ___ my cat while I am on holiday?"
},
{
"id": "vc2021",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "Rob is very ___ of his puppy and plays with it every day.",
"answer": "fond",
"options": [
"found",
"fond",
"fund",
"font",
"fondly"
,
"find"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：fond（喜歡的）。",
"diff": 4,
"text": "Rob is very ___ of his puppy and plays with it every day.",
"pic": "🐶"
},
{
"id": "vc2022",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「to think that something is true」？",
"answer": "believe",
"options": [
"believe",
"relieve",
"beleive",
"behave",
"belief"
,
"deceive"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：believe（相信）。",
"diff": 4,
"text": "哪個單字的意思是：「to think that something is true」？"
},
{
"id": "vc2023",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「tasty, or yummy」？",
"answer": "delicious",
"options": [
"dilicious",
"delicious",
"delicate",
"disgusting",
"precious"
,
"dangerous"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：delicious（美味的）。",
"diff": 3,
"text": "哪個單字的意思是：「tasty, or yummy」？",
"pic": "🍕"
},
{
"id": "vc2024",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「a large or fancy meal」？",
"answer": "feast",
"options": [
"beast",
"feast",
"snack",
"fast",
"least"
,
"fist"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：feast（盛宴）。",
"diff": 4,
"text": "哪個單字的意思是：「a large or fancy meal」？"
},
{
"id": "vc2025",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「a group of animals」？",
"answer": "flock",
"options": [
"flock",
"clock",
"flack",
"flick",
"block"
,
"flake"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：flock（（動物）群）。",
"diff": 4,
"text": "哪個單字的意思是：「a group of animals」？"
},
{
"id": "vc2026",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「something that teaches you how to be a better person」？",
"answer": "lesson",
"options": [
"lesson",
"listen",
"lessen",
"lemon",
"lessons'"
,
"loosen"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：lesson（教訓、課）。",
"diff": 4,
"text": "哪個單字的意思是：「something that teaches you how to be a better person」？"
},
{
"id": "vc2027",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「wonderful」？",
"answer": "remarkable",
"options": [
"removable",
"terrible",
"markable",
"remember",
"remarkable"
,
"horrible"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：remarkable（引人注目的）。",
"diff": 5,
"text": "哪個單字的意思是：「wonderful」？",
"pic": "🌈"
},
{
"id": "vc2028",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「to grab something quickly」？",
"answer": "snatch",
"options": [
"snap",
"scratch",
"snitch",
"snatch",
"snack"
,
"snore"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：snatch（奪走）。",
"diff": 4,
"text": "哪個單字的意思是：「to grab something quickly」？"
},
{
"id": "vc2029",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「a made-up tale」？",
"answer": "story",
"options": [
"storey",
"history",
"story",
"store",
"stair"
,
"star"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：story（故事）。",
"diff": 3,
"text": "哪個單字的意思是：「a made-up tale」？",
"pic": "📖"
},
{
"id": "vc2030",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「a person who watches over sheep」？",
"answer": "shepherd",
"options": [
"shepherd",
"sheperd",
"shopper",
"shepard",
"sheephard"
,
"sheep"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：shepherd（牧羊人）。",
"diff": 4,
"text": "哪個單字的意思是：「a person who watches over sheep」？"
},
{
"id": "vc2031",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「feeling unhappy」？",
"answer": "angry",
"options": [
"angel",
"happy",
"agree",
"hungry",
"angry"
,
"angle"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：angry（生氣的）。",
"diff": 3,
"text": "哪個單字的意思是：「feeling unhappy」？",
"pic": "😠"
},
{
"id": "vc2032",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「a person or animal in a story, play, or movie」？",
"answer": "character",
"options": [
"character",
"charity",
"charter",
"charactor",
"chapter"
,
"charcoal"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：character（角色）。",
"diff": 4,
"text": "哪個單字的意思是：「a person or animal in a story, play, or movie」？"
},
{
"id": "vc2033",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "My brother ___ when he saw a spider on his desk.",
"answer": "cried out",
"options": [
"cried out",
"crowd out",
"cry out",
"cried at",
"cryed out"
,
"crying out"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：cried out（大聲喊叫（過去式））。",
"diff": 4,
"text": "My brother ___ when he saw a spider on his desk."
},
{
"id": "vc2034",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「the highest part of a hill」？",
"answer": "hilltop",
"options": [
"hilltrop",
"mountain",
"hilltip",
"hillside",
"hilltop"
,
"valley"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：hilltop（山頂）。",
"diff": 3,
"text": "哪個單字的意思是：「the highest part of a hill」？",
"pic": "⛰️"
},
{
"id": "vc2035",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「something that is not true」？",
"answer": "lie",
"options": [
"lid",
"lie",
"lion",
"truth",
"lay"
,
"fact"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：lie（謊話）。",
"diff": 3,
"text": "哪個單字的意思是：「something that is not true」？"
},
{
"id": "vc2036",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「to create a story that is not real」？",
"answer": "make up",
"options": [
"made of",
"wake up",
"take up",
"make out",
"make up"
,
"give up"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：make up（編造）。",
"diff": 4,
"text": "哪個單字的意思是：「to create a story that is not real」？"
},
{
"id": "vc2037",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「food you sit down to eat, like breakfast, lunch, or dinner」？",
"answer": "meal",
"options": [
"mill",
"mail",
"meal",
"menu",
"mean"
,
"metal"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：meal（餐點）。",
"diff": 3,
"text": "哪個單字的意思是：「food you sit down to eat, like breakfast, lunch, or dinner」？",
"pic": "🍳"
},
{
"id": "vc2038",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「in a soft way, or gently」？",
"answer": "softly",
"options": [
"softy",
"swiftly",
"softly",
"safely",
"loudly"
,
"sadly"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：softly（輕輕地）。",
"diff": 4,
"text": "哪個單字的意思是：「in a soft way, or gently」？"
},
{
"id": "vc2039",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「one who lives in a village」？",
"answer": "villager",
"options": [
"villager",
"village",
"villain",
"visitor",
"villa"
,
"valley"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：villager（村民）。",
"diff": 4,
"text": "哪個單字的意思是：「one who lives in a village」？"
},
{
"id": "vc2040",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「crying sadly」？",
"answer": "weeping",
"options": [
"keeping",
"weeding",
"weeping",
"sweeping",
"wiping"
,
"sleeping"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：weeping（流淚的）。",
"diff": 4,
"text": "哪個單字的意思是：「crying sadly」？",
"pic": "😢"
},
{
"id": "vc2041",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "We walked ___ the street to the park.",
"answer": "across",
"options": [
"a cross",
"acress",
"across",
"cross",
"along to"
,
"acrossed"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：across（穿越）。",
"diff": 3,
"text": "We walked ___ the street to the park.",
"pic": "🚸"
},
{
"id": "vc2042",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「to take something and agree to return it later」？",
"answer": "borrow",
"options": [
"barrow",
"borrow",
"tomorrow",
"lend",
"burrow"
,
"sell"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：borrow（借）。",
"diff": 4,
"text": "哪個單字的意思是：「to take something and agree to return it later」？",
"pic": "📚"
},
{
"id": "vc2043",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「land that is away from cities or large towns」？",
"answer": "countryside",
"options": [
"countryside",
"city",
"seaside",
"countside",
"countrysite"
,
"downtown"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：countryside（鄉間）。",
"diff": 4,
"text": "哪個單字的意思是：「land that is away from cities or large towns」？"
},
{
"id": "vc2044",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "Please ___ the light switch on when you come in.",
"answer": "flip",
"options": [
"flap",
"flipped",
"slip",
"flop",
"flip"
,
"flips"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：flip（撥動）。",
"diff": 4,
"text": "Please ___ the light switch on when you come in."
},
{
"id": "vc2045",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "Mom ___ that we wear our seatbelts in the car.",
"answer": "insists",
"options": [
"insists",
"insults",
"insist",
"insisted on",
"assists"
,
"insisting"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：insists（堅持）。",
"diff": 5,
"text": "Mom ___ that we wear our seatbelts in the car."
},
{
"id": "vc2046",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「to give money back to someone」？",
"answer": "pay back",
"options": [
"pay black",
"pay back",
"pay off back",
"pay for",
"play back"
,
"pay attention"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：pay back（還錢）。",
"diff": 4,
"text": "哪個單字的意思是：「to give money back to someone」？",
"pic": "💵"
},
{
"id": "vc2047",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「to find the answer」？",
"answer": "solve",
"options": [
"solve",
"save",
"salve",
"serve",
"solid"
,
"sold"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：solve（解決）。",
"diff": 4,
"text": "哪個單字的意思是：「to find the answer」？"
},
{
"id": "vc2048",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「a place that is bigger than a village but smaller than a city」？",
"answer": "town",
"options": [
"down",
"country",
"torn",
"town",
"tower"
,
"village"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：town（鎮）。",
"diff": 4,
"text": "哪個單字的意思是：「a place that is bigger than a village but smaller than a city」？"
},
{
"id": "vc2049",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「a kind of energy that powers lights, TVs, and other things」？",
"answer": "electricity",
"options": [
"electricty",
"eletricity",
"electronic",
"electric",
"electricity"
,
"electrician"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：electricity（電力）。",
"diff": 4,
"text": "哪個單字的意思是：「a kind of energy that powers lights, TVs, and other things」？",
"pic": "⚡"
},
{
"id": "vc2050",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "My baby brother knows how to ___ the light in our bedroom.",
"answer": "turn on",
"options": [
"turned on",
"turn on",
"burn on",
"turn in",
"turn up on"
,
"turns on"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：turn on（打開）。",
"diff": 4,
"text": "My baby brother knows how to ___ the light in our bedroom.",
"pic": "💡"
},
{
"id": "vc2051",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「a huge place for people to live in or do things, like houses or schools」？",
"answer": "building",
"options": [
"builting",
"bedding",
"built",
"bulding",
"building"
,
"builder"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：building（建築物）。",
"diff": 3,
"text": "哪個單字的意思是：「a huge place for people to live in or do things, like houses or schools」？",
"pic": "🏢"
},
{
"id": "vc2052",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「the amount of money you need to buy something」？",
"answer": "cost",
"options": [
"coast",
"coat",
"cast",
"cost",
"cot"
,
"coin"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：cost（費用）。",
"diff": 4,
"text": "哪個單字的意思是：「the amount of money you need to buy something」？"
},
{
"id": "vc2053",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「a short time ago; lately」？",
"answer": "recently",
"options": [
"rarely",
"reccently",
"recently",
"resently",
"really"
,
"rapidly"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：recently（最近地）。",
"diff": 5,
"text": "哪個單字的意思是：「a short time ago; lately」？"
},
{
"id": "vc2054",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「feeling very happy」？",
"answer": "excited",
"options": [
"expected",
"exciting",
"exited",
"excited",
"excuse"
,
"exercise"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：excited（興奮的）。",
"diff": 4,
"text": "哪個單字的意思是：「feeling very happy」？",
"pic": "🥳"
},
{
"id": "vc2055",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「a thing that gives light」？",
"answer": "lamp",
"options": [
"limp",
"lamb",
"camp",
"lump",
"lamp"
,
"lap"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：lamp（檯燈）。",
"diff": 3,
"text": "哪個單字的意思是：「a thing that gives light」？"
},
{
"id": "vc2056",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「unhappy because you are alone」？",
"answer": "lonely",
"options": [
"lively",
"lovely",
"lonly",
"lonely",
"only"
,
"lucky"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：lonely（孤單的）。",
"diff": 4,
"text": "哪個單字的意思是：「unhappy because you are alone」？"
},
{
"id": "vc2057",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「a flat tool that catches sunlight and makes electricity」？",
"answer": "solar panel",
"options": [
"solar power",
"solar panel",
"sun glasses",
"sola panel",
"solar panal"
,
"solar system"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：solar panel（太陽能板）。",
"diff": 4,
"text": "哪個單字的意思是：「a flat tool that catches sunlight and makes electricity」？"
},
{
"id": "vc2058",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「energy that comes from the sun」？",
"answer": "solar power",
"options": [
"sun flower",
"soler power",
"solar panel",
"polar power",
"solar power"
,
"solar system"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：solar power（太陽能）。",
"diff": 4,
"text": "哪個單字的意思是：「energy that comes from the sun」？",
"pic": "☀️"
},
{
"id": "vc2059",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「the answer to the problem」？",
"answer": "solution",
"options": [
"question",
"solution",
"salute",
"soldier",
"pollution"
,
"station"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：solution（解決辦法）。",
"diff": 4,
"text": "哪個單字的意思是：「the answer to the problem」？"
},
{
"id": "vc2060",
"grade": 2,
"level": 3,
"subj": "english",
"unit": "閱讀單字（Wonders 2.2～2.3）",
"unitId": "en-voc-wonders2",
"tag": "英文・閱讀單字",
"q": "哪個單字的意思是：「small groups of houses in the countryside」？",
"answer": "village",
"options": [
"voltage",
"city",
"village",
"villager",
"vilage"
,
"valley"
],
"hint": "先想想每個單字的中文意思，再看拼字有沒有怪怪的。",
"exp": "答案：village（村莊）。",
"diff": 3,
"text": "哪個單字的意思是：「small groups of houses in the countryside」？"
}
];
