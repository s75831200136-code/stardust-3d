// 星塵勇者 3D 題庫：小四（由舊版 v1215 轉入，681 題；id 沿用舊版，不可更改）
// 欄位：grade 年級／level 程度／subj 科目／unit 單元（錯題加權用）／q 題目／options 選項（5 個）／answer 答案／words+seq 排句題／hint 提示／exp 解說／diff 難度 1~5／active:false＝停用不出題
export default [
{
"id": "m1a",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・基礎（空間）",
"q": "甲積木每層 3×4 顆、共疊 2 層；乙積木每層 2×4 顆、共疊 3 層。哪一座積木比較多顆？（每顆都是邊長 1 公分的小方塊）",
"answer": "一樣多，都是 24 顆",
"options": [
"一樣多，都是 24 顆",
"甲比較多",
"乙比較多",
"一樣多，都是 12 顆",
"一樣多，都是 36 顆",
"一樣多，都是 18 顆"
],
"hint": "分層算：甲12×2、乙8×3再比。",
"exp": "答案：一樣多，都是 24 顆（體積 24 立方公分）。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>分層數。甲一層 3×4＝12 顆，2 層共 24 顆；乙一層 2×4＝8 顆，3 層共 24 顆。</div><div class=\"method\"><b class=\"mname\">想法二：</b>空間旋轉。把甲整座翻轉、立起來，底面就變成 2×4、高變成 3 層——正好就是乙的形狀！只是換個方向放，顆數當然不變。</div><div class=\"fast\">⚡ <b>哪種最快？</b>想法二最快：不用算，只要看出乙是甲翻轉後的樣子，數量一定一樣。先觀察形狀，常常比硬算快！</div></div>",
"diff": 2,
"text": "甲積木每層 3×4 顆、共疊 2 層；乙積木每層 2×4 顆、共疊 3 層。哪一座積木比較多顆？（每顆都是邊長 1 公分的小方塊）"
},
{
"id": "m3adv",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・挑戰（分數）",
"q": "一條緞帶，第一次用掉全長的1/3，第二次用掉全長的1/4，還剩全長的多少？",
"answer": "5/12",
"options": [
"7/12",
"1/2",
"5/12",
"1/7",
"4/12",
"5/7"
],
"hint": "把整條緞帶想成12等份。",
"exp": "答案：5/12。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>1－4/12－3/12＝5/12。</div><div class=\"method\"><b class=\"mname\">想法二：</b>畫12格，第一次劃掉4格，第二次劃掉3格，剩5格。</div><div class=\"fast\">⚡ <b>哪種最快？</b>把整條緞帶想成12等份。</div></div>",
"diff": 4,
"text": "一條緞帶，第一次用掉全長的1/3，第二次用掉全長的1/4，還剩全長的多少？"
},
{
"id": "d3q3",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・挑戰（幾何空間）",
"q": "3×3×3 正方體積木六面塗色，恰好兩面塗色的小積木有幾顆？",
"answer": "12 顆",
"options": [
"8 顆",
"12 顆",
"6 顆",
"27 顆",
"9 顆",
"24 顆"
],
"hint": "每一條邊正中間那顆恰好塗兩面。",
"exp": "每條邊中間 1 顆恰好兩面塗色，12 條邊 × 1 ＝ 12 顆。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>找位置：恰好兩面塗色的在每條邊的中間，3×3×3 每條邊中間有 1 顆。</div><div class=\"method\"><b class=\"mname\">想法二：</b>數邊：正方體有 12 條邊，12 條邊 × 每邊 1 顆 ＝ 12 顆。</div><div class=\"fast\">⚡ <b>哪種最快？</b>記住「兩面塗色在邊上」，直接數邊最快。</div></div>",
"diff": 4,
"text": "3×3×3 正方體積木六面塗色，恰好兩面塗色的小積木有幾顆？"
},
{
"id": "p2a",
"grade": 4,
"level": 4,
"subj": "poetry",
"unit": "古詩背誦與賞析（舊題歸類）",
"unitId": "CHI-P-G4-01",
"tag": "古詩・上下句配對",
"q": "「秦時明月漢時關」的下句是哪一句？",
"answer": "萬里長征人未還",
"options": [
"萬里長征人未還",
"萬里長征人已還",
"千里長征人未還",
"萬里長征人未歸",
"不破樓蘭終不還",
"萬里長城人未還"
],
"hint": "士兵出征很遠，還沒有回家。",
"exp": "下句是「萬里長征人未還」，「未還」就是還沒回來。",
"diff": 2,
"text": "「秦時明月漢時關」的下句是哪一句？"
},
{
"id": "e1a",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文文法・第三人稱 -s",
"q": "He ___ soccer every day.（他每天踢足球）",
"answer": "plays",
"options": [
"play",
"playing",
"plays",
"played",
"to play",
"playes"
],
"hint": "主詞是 He（他），動詞後面要加什麼？",
"exp": "主詞 He 是第三人稱，動詞 play 要加 -s，變成 plays。",
"diff": 2,
"text": "He ___ soccer every day.（他每天踢足球）"
},
{
"id": "e1b",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "排句子（小四）",
"unitId": "en-g4-order",
"tag": "英文文法・排句子",
"q": "把單字排成正確的句子：（她每晚讀一本書）（有一個詞用不到喔）",
"answer": "She reads a book every night",
"words": [
"reads",
"She",
"every night",
"a book",
"read"
],
"seq": [
"She",
"reads",
"a book",
"every night"
],
"hint": "先放主詞 She，再放動詞。",
"exp": "She reads a book every night. 主詞 She 後面動詞加 -s，用 reads。",
"diff": 2,
"text": "把單字排成正確的句子：（她每晚讀一本書）（有一個詞用不到喔）"
},
{
"id": "g4m2",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘法",
"q": "48×6＝？",
"answer": "288",
"options": [
"288",
"268",
"248",
"240",
"208",
"278"
],
"hint": "先算 40×6，再算 8×6。",
"exp": "答案：288。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>拆開算：40×6＝240，8×6＝48，240＋48＝288。</div><div class=\"method\"><b class=\"mname\">想法二：</b>直式：個位 8×6＝48 寫 8 進 4，十位 4×6＋4＝28。</div><div class=\"fast\">⚡ <b>哪種最快？</b>想法一最快：拆成整十和個位，心算就夠了。</div></div>",
"diff": 2,
"text": "48×6＝？"
},
{
"id": "g4m3",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數加法",
"q": "3/5＋1/5＝？",
"answer": "4/5",
"options": [
"4/5",
"4/10",
"2/5",
"4/25",
"1/5",
"3/5"
],
"hint": "分母一樣時，分子直接相加，分母不變。",
"exp": "答案：4/5。分母相同，分子 3＋1＝4，分母還是 5。",
"diff": 2,
"text": "3/5＋1/5＝？"
},
{
"id": "g4m4",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長",
"q": "長方形長 9 公分、寬 4 公分，周長是幾公分？",
"answer": "26 公分",
"options": [
"26 公分",
"36 公分",
"13 公分",
"18 公分",
"22 公分",
"24 公分"
],
"hint": "周長是繞一圈的長度，長和寬各有兩條。",
"exp": "答案：26 公分。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>四邊相加：9＋4＋9＋4＝26。</div><div class=\"method\"><b class=\"mname\">想法二：</b>公式：（9＋4）×2＝26。</div><div class=\"fast\">⚡ <b>哪種最快？</b>想法二最快：先加一長一寬，再乘以 2。</div></div>",
"diff": 2,
"text": "長方形長 9 公分、寬 4 公分，周長是幾公分？"
},
{
"id": "g4mc1",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（四則運算）",
"q": "125×8÷5＝？",
"answer": "200",
"options": [
"200",
"25",
"1000",
"20",
"500",
"250"
],
"hint": "乘除同級，由左到右算。",
"exp": "答案：200。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>由左到右：125×8＝1000，1000÷5＝200。</div><div class=\"method\"><b class=\"mname\">想法二：</b>先想 125×8＝1000 這個好朋友，再除以 5。</div><div class=\"fast\">⚡ <b>哪種最快？</b>想法二最快：記住 125×8＝1000。</div></div>",
"diff": 4,
"text": "125×8÷5＝？"
},
{
"id": "g4mc2",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・挑戰（分數應用）",
"q": "一本書 120 頁，第一天看全書的 1/4，第二天看全書的 1/3，兩天共看幾頁？",
"answer": "70 頁",
"options": [
"70 頁",
"60 頁",
"80 頁",
"50 頁",
"90 頁",
"40 頁"
],
"hint": "分別算120的1/4與1/3再加。",
"exp": "答案：70 頁。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>第一天 120÷4＝30 頁，第二天 120÷3＝40 頁，共 70 頁。</div><div class=\"method\"><b class=\"mname\">想法二：</b>先算分率和：1/4＋1/3＝7/12，120×7/12＝70 頁。</div><div class=\"fast\">⚡ <b>哪種最快？</b>想法一最快：分別算頁數再相加。</div></div>",
"diff": 4,
"text": "一本書 120 頁，第一天看全書的 1/4，第二天看全書的 1/3，兩天共看幾頁？"
},
{
"id": "g4mc3",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（雞兔問題）",
"q": "雞和兔共 10 隻，腳共 28 隻。兔子有幾隻？",
"answer": "4 隻",
"options": [
"4 隻",
"6 隻",
"3 隻",
"5 隻",
"2 隻",
"7 隻"
],
"hint": "先假設全部是雞。",
"exp": "答案：4 隻。<div class=\"methods\"><div class=\"method\"><b class=\"mname\">想法一：</b>假設全是雞：10×2＝20 隻腳，少 8 隻；每換一隻兔多 2 隻腳，8÷2＝4 隻兔。</div><div class=\"method\"><b class=\"mname\">想法二：</b>列式想：兔 4 隻腳 16、雞 6 隻腳 12，共 28 隻，正確。</div><div class=\"fast\">⚡ <b>哪種最快？</b>想法一最快：假設法是雞兔問題的鑰匙。</div></div>",
"diff": 4,
"text": "雞和兔共 10 隻，腳共 28 隻。兔子有幾隻？"
},
{
"id": "g4p2",
"grade": 4,
"level": 4,
"subj": "poetry",
"unit": "古詩背誦與賞析（舊題歸類）",
"unitId": "CHI-P-G4-01",
"tag": "古詩・上下句配對",
"q": "「飛流直下三千尺」的下句是哪一句？",
"answer": "疑是銀河落九天",
"options": [
"疑是銀河落九天",
"疑是銀河落人間",
"飛流直下三千丈",
"疑是銀河落九霄",
"飛流直下三千里",
"疑是銀河下九天"
],
"hint": "瀑布像銀河從天上掉下來。",
"exp": "下句是「疑是銀河落九天」，好像銀河從九重天落下來。",
"diff": 2,
"text": "「飛流直下三千尺」的下句是哪一句？"
},
{
"id": "g4p3",
"grade": 4,
"level": 4,
"subj": "poetry",
"unit": "古詩背誦與賞析（舊題歸類）",
"unitId": "CHI-P-G4-01",
"tag": "古詩・上下句配對",
"q": "「不識廬山真面目」的下句是哪一句？",
"answer": "只緣身在此山中",
"options": [
"只緣身在此山中",
"只緣身在雲霧中",
"不識廬山真面貌",
"只緣身在此山外",
"橫看成嶺側成峰",
"只緣身在此峰中"
],
"hint": "因為自己就站在山裡面，所以看不清全貌。",
"exp": "下句是「只緣身在此山中」，因為人在山中，看不到整座山的樣子。",
"diff": 2,
"text": "「不識廬山真面目」的下句是哪一句？"
},
{
"id": "g4pc1",
"grade": 4,
"level": 4,
"subj": "poetry",
"unit": "古詩背誦與賞析（舊題歸類）",
"unitId": "CHI-P-G4-01",
"tag": "古詩・挑戰（作者）",
"q": "「秦時明月漢時關」出自王昌齡的哪一首詩？",
"answer": "出塞",
"options": [
"出塞",
"望廬山瀑布",
"靜夜思",
"涼州詞",
"從軍行",
"春曉"
],
"hint": "這首詩寫士兵出征邊塞、盼望良將。",
"exp": "答案：《出塞》。王昌齡寫邊塞士兵盼望飛將軍李廣再來守邊關。",
"diff": 4,
"text": "「秦時明月漢時關」出自王昌齡的哪一首詩？"
},
{
"id": "g4e2",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文文法・第三人稱 -s",
"q": "She ___ to school by bus.（她搭公車上學）",
"answer": "goes",
"options": [
"go",
"goes",
"going",
"gos",
"went",
"goed"
],
"hint": "主詞 She 是第三人稱。",
"exp": "She 後面動詞加 -es：go 變成 goes。",
"diff": 2,
"text": "She ___ to school by bus.（她搭公車上學）"
},
{
"id": "g4e3",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "排句子（小四）",
"unitId": "en-g4-order",
"tag": "英文文法・排句子",
"q": "把單字排成正確的句子：（他們放學後打籃球）（有一個詞用不到喔）",
"answer": "They play basketball after school",
"words": [
"basketball",
"They",
"after school",
"play",
"plays"
],
"seq": [
"They",
"play",
"basketball",
"after school"
],
"hint": "先放主詞 They，再放動詞 play。",
"exp": "They play basketball after school. 主詞 They 後面動詞用原形 play。",
"diff": 2,
"text": "把單字排成正確的句子：（他們放學後打籃球）（有一個詞用不到喔）"
},
{
"id": "g4ec1",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・挑戰（doesn't 後用原形）",
"q": "He doesn't ___ soccer on Sundays.（他星期天不踢足球）",
"answer": "play",
"options": [
"play",
"plays",
"playing",
"played",
"to play",
"playes"
],
"hint": "doesn't後用動詞原形。",
"exp": "doesn't 後面用原形動詞 play，不能再加 -s。",
"diff": 4,
"text": "He doesn't ___ soccer on Sundays.（他星期天不踢足球）"
},
{
"id": "g4ec2",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "排句子（小四）",
"unitId": "en-g4-order",
"tag": "英文・挑戰（排句子）",
"q": "把單字排成正確的句子：（我哥哥每晚讀一個故事）（有一個詞用不到喔）",
"answer": "My brother reads a story every night",
"words": [
"every night",
"reads",
"My brother",
"a story",
"read"
],
"seq": [
"My brother",
"reads",
"a story",
"every night"
],
"hint": "主詞是 My brother（一個人）。",
"exp": "My brother reads a story every night. 主詞是一個人，動詞加 -s 用 reads。",
"diff": 4,
"text": "把單字排成正確的句子：（我哥哥每晚讀一個故事）（有一個詞用不到喔）"
},
{
"id": "g4m5",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・除法",
"q": "360÷4＝？",
"answer": "90",
"options": [
"90",
"80",
"96",
"9",
"900",
"70"
],
"hint": "先想 36÷4＝9。",
"exp": "答案：90。36 個十除以 4 是 9 個十，就是 90。",
"diff": 2,
"text": "360÷4＝？"
},
{
"id": "g4m6",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數加法",
"q": "2.4＋1.6＝？",
"answer": "4",
"options": [
"4",
"3.10",
"4.10",
"3.9",
"5",
"4.2"
],
"hint": "小數點對齊，十分位 4＋6＝10。",
"exp": "答案：4。十分位 4＋6＝10，進位到個位，2＋1＋1＝4。",
"diff": 2,
"text": "2.4＋1.6＝？"
},
{
"id": "g4m7",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・面積",
"q": "長方形長 8 公分、寬 5 公分，面積是幾平方公分？",
"answer": "40 平方公分",
"options": [
"40 平方公分",
"26 平方公分",
"13 平方公分",
"35 平方公分",
"45 平方公分",
"30 平方公分"
],
"hint": "面積＝長×寬，不要和周長搞混喔。",
"exp": "答案：40 平方公分。8×5＝40。",
"diff": 2,
"active": false,
"text": "長方形長 8 公分、寬 5 公分，面積是幾平方公分？"
},
{
"id": "g4m8",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "3 公斤是幾公克？",
"answer": "3000 公克",
"options": [
"3000 公克",
"300 公克",
"30 公克",
"30000 公克",
"3000 公斤",
"3 公克"
],
"hint": "1 公斤＝1000 公克。",
"exp": "答案：3000 公克。3×1000＝3000。",
"diff": 2,
"text": "3 公斤是幾公克？"
},
{
"id": "g4p4",
"grade": 4,
"level": 4,
"subj": "poetry",
"unit": "古詩背誦與賞析（舊題歸類）",
"unitId": "CHI-P-G4-01",
"tag": "古詩・上下句配對",
"q": "「舉頭望明月」的下句是哪一句？",
"answer": "低頭思故鄉",
"options": [
"低頭思故鄉",
"低頭思家鄉",
"舉頭望星星",
"低頭思故園",
"床前明月光",
"低頭望故鄉"
],
"hint": "抬頭看月亮，低頭想念哪裡？",
"exp": "下句是「低頭思故鄉」，想念自己的家鄉。",
"diff": 2,
"active": false,
"text": "「舉頭望明月」的下句是哪一句？"
},
{
"id": "g4p5",
"grade": 4,
"level": 4,
"subj": "poetry",
"unit": "古詩背誦與賞析（舊題歸類）",
"unitId": "CHI-P-G4-01",
"tag": "古詩・上下句配對",
"q": "「欲窮千里目」的下句是哪一句？",
"answer": "更上一層樓",
"options": [
"更上一層樓",
"更上一層山",
"白日依山盡",
"更上一層塔",
"黃河入海流",
"更登一層樓"
],
"hint": "想看得更遠，就要站得更高。",
"exp": "下句是「更上一層樓」，站得高看得遠。",
"diff": 2,
"text": "「欲窮千里目」的下句是哪一句？"
},
{
"id": "g4e4",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・be 動詞",
"q": "They ___ happy.（他們很開心）",
"answer": "are",
"options": [
"are",
"is",
"am",
"be",
"being",
"was"
],
"hint": "They（他們）是複數。",
"exp": "They 後面用 are：They are happy.",
"diff": 2,
"text": "They ___ happy.（他們很開心）"
},
{
"id": "g4e5",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・單字",
"q": "「蘋果」的英文是哪一個？",
"answer": "apple",
"options": [
"apple",
"banana",
"orange",
"grape",
"peach",
"lemon"
],
"hint": "apple 是紅紅圓圓的水果。",
"exp": "蘋果是 apple，香蕉是 banana，柳橙是 orange。",
"diff": 2,
"text": "「蘋果」的英文是哪一個？"
},
{
"id": "g4e6",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "排句子（小四）",
"unitId": "en-g4-order",
"tag": "英文文法・排句子",
"q": "把單字排成正確的句子：（我們一起踢足球）（有一個詞用不到喔）",
"answer": "We play soccer together",
"words": [
"soccer",
"We",
"together",
"play",
"plays"
],
"seq": [
"We",
"play",
"soccer",
"together"
],
"hint": "先放主詞 We，再放動詞 play。",
"exp": "We play soccer together. 先說誰（We），再說做什麼（play soccer）。",
"diff": 2,
"text": "把單字排成正確的句子：（我們一起踢足球）（有一個詞用不到喔）"
},
{
"id": "g4cm01",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（巧算）",
"q": "25×36＝？",
"answer": "900",
"options": [
"900",
"850",
"950",
"800",
"925",
"750"
],
"hint": "把 36 拆成 4×9，先算 25×4。",
"exp": "答案：900。25×36＝25×4×9＝100×9＝900，看到 25 就找 4 當好朋友。",
"diff": 4,
"text": "25×36＝？"
},
{
"id": "g4cm02",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・挑戰（分數減法）",
"q": "7/8－3/4＝？",
"answer": "1/8",
"options": [
"1/8",
"4/4",
"1/4",
"3/8",
"1/2",
"5/8"
],
"hint": "先把 3/4 通分成幾分之八？",
"exp": "答案：1/8。3/4＝6/8，7/8－6/8＝1/8。",
"diff": 4,
"text": "7/8－3/4＝？"
},
{
"id": "g4cm03",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・挑戰（周長逆推）",
"q": "一個長方形周長 36 公分，長 11 公分，寬是幾公分？",
"answer": "7 公分",
"options": [
"7 公分",
"25 公分",
"14 公分",
"18 公分",
"6 公分",
"8 公分"
],
"hint": "周長的一半是「長＋寬」。",
"exp": "答案：7 公分。36÷2＝18，18－11＝7。",
"diff": 4,
"text": "一個長方形周長 36 公分，長 11 公分，寬是幾公分？"
},
{
"id": "g4cm04",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・挑戰（小數除法）",
"q": "3.6÷0.9＝？",
"answer": "4",
"options": [
"4",
"0.4",
"40",
"3",
"4.5",
"0.04"
],
"hint": "被除數和除數同時乘以 10，商不變。",
"exp": "答案：4。3.6÷0.9＝36÷9＝4。",
"diff": 4,
"text": "3.6÷0.9＝？"
},
{
"id": "g4cm05",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（等差數列）",
"q": "1＋2＋3＋……＋20＝？",
"answer": "210",
"options": [
"210",
"200",
"220",
"190",
"240",
"230"
],
"hint": "頭尾配對，每對和是21。",
"exp": "答案：210。頭尾配對每對 21，共 10 對，21×10＝210。",
"diff": 4,
"text": "1＋2＋3＋……＋20＝？"
},
{
"id": "g4cm06",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（除法逆推）",
"q": "一個數除以 5，商是 12，餘數是 3。這個數是多少？",
"answer": "63",
"options": [
"63",
"60",
"57",
"65",
"62",
"68"
],
"hint": "被除數＝除數×商＋餘數。",
"exp": "答案：63。5×12＋3＝63。",
"diff": 4,
"text": "一個數除以 5，商是 12，餘數是 3。這個數是多少？"
},
{
"id": "g4cm07",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（雞兔問題）",
"q": "雞和兔共 15 隻，腳共 40 隻。兔子有幾隻？",
"answer": "5 隻",
"options": [
"5 隻",
"10 隻",
"4 隻",
"6 隻",
"8 隻",
"7 隻"
],
"hint": "先假設全部是雞，腳少了幾隻？",
"exp": "答案：5 隻。全是雞有 30 隻腳，少 10 隻；每換一隻兔多 2 隻腳，10÷2＝5。",
"diff": 4,
"text": "雞和兔共 15 隻，腳共 40 隻。兔子有幾隻？"
},
{
"id": "g4cm08",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・挑戰（分數比較）",
"q": "5/6、7/9、3/4 三個分數中，哪一個最大？",
"answer": "5/6",
"options": [
"5/6",
"7/9",
"3/4",
"一樣大",
"無法比較",
"1/2"
],
"hint": "通分成同分母 36 再比分子。",
"exp": "答案：5/6。通分後是 30/36、28/36、27/36，30 最大。",
"diff": 4,
"text": "5/6、7/9、3/4 三個分數中，哪一個最大？"
},
{
"id": "g4cm09",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・挑戰（面積變化）",
"q": "正方形邊長從 6 公分變成 8 公分，面積增加了幾平方公分？",
"answer": "28 平方公分",
"options": [
"28 平方公分",
"4 平方公分",
"16 平方公分",
"36 平方公分",
"20 平方公分",
"64 平方公分"
],
"hint": "先算兩個正方形的面積再相減。",
"exp": "答案：28 平方公分。8×8＝64，6×6＝36，64－36＝28。",
"diff": 4,
"text": "正方形邊長從 6 公分變成 8 公分，面積增加了幾平方公分？"
},
{
"id": "g4cm10",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（速率）",
"q": "一輛車 4 小時行駛 240 公里，照這樣的速度，5 小時行駛幾公里？",
"answer": "300 公里",
"options": [
"300 公里",
"280 公里",
"320 公里",
"260 公里",
"340 公里",
"360 公里"
],
"hint": "先算每小時行駛幾公里。",
"exp": "答案：300 公里。240÷4＝60 公里／小時，60×5＝300。",
"diff": 4,
"text": "一輛車 4 小時行駛 240 公里，照這樣的速度，5 小時行駛幾公里？"
},
{
"id": "g4cm11",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（植樹問題）",
"q": "一條路長 60 公尺，每隔 5 公尺種一棵樹，兩端都種，共種幾棵？",
"answer": "13 棵",
"options": [
"13 棵",
"12 棵",
"11 棵",
"15 棵",
"10 棵",
"14 棵"
],
"hint": "先算有幾個間隔。",
"exp": "答案：13 棵。60÷5＝12 個間隔，12＋1＝13 棵。",
"diff": 4,
"text": "一條路長 60 公尺，每隔 5 公尺種一棵樹，兩端都種，共種幾棵？"
},
{
"id": "g4cm12",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（年齡問題）",
"q": "爸爸今年 40 歲，兒子 10 歲。幾年後爸爸的年齡是兒子的 3 倍？",
"answer": "5 年後",
"options": [
"5 年後",
"10 年後",
"3 年後",
"15 年後",
"8 年後",
"20 年後"
],
"hint": "兩人年齡差一直是 30 歲。",
"exp": "答案：5 年後。年齡差 30 歲＝兒子年齡的 2 倍，兒子 15 歲時爸爸 45 歲，15－10＝5 年後。",
"diff": 4,
"text": "爸爸今年 40 歲，兒子 10 歲。幾年後爸爸的年齡是兒子的 3 倍？"
},
{
"id": "g4cm13",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（找規律）",
"q": "數列 2、6、12、20、30、？，下一個數是多少？",
"answer": "42",
"options": [
"42",
"40",
"36",
"44",
"38",
"50"
],
"hint": "看看相鄰兩數的差：4、6、8、10……",
"exp": "答案：42。差依序是 4、6、8、10，下一個差是 12，30＋12＝42。",
"diff": 4,
"text": "數列 2、6、12、20、30、？，下一個數是多少？"
},
{
"id": "g4cm14",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（餘數應用）",
"q": "糖果分給 8 個人，每人 7 顆，還剩 5 顆。糖果共有幾顆？",
"answer": "61 顆",
"options": [
"61 顆",
"56 顆",
"60 顆",
"65 顆",
"59 顆",
"51 顆"
],
"hint": "分出去的加上剩下的。",
"exp": "答案：61 顆。8×7＝56，56＋5＝61。",
"diff": 4,
"text": "糖果分給 8 個人，每人 7 顆，還剩 5 顆。糖果共有幾顆？"
},
{
"id": "g4cm15",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・挑戰（單位換算）",
"q": "2.5 公升是幾毫升？",
"answer": "2500 毫升",
"options": [
"2500 毫升",
"250 毫升",
"25 毫升",
"25000 毫升",
"2050 毫升",
"2005 毫升"
],
"hint": "1 公升＝1000 毫升。",
"exp": "答案：2500 毫升。2.5×1000＝2500。",
"diff": 4,
"text": "2.5 公升是幾毫升？"
},
{
"id": "g4cm16",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・挑戰（三角形內角）",
"q": "一個三角形兩個內角分別是 65 度和 55 度，第三個角是幾度？",
"answer": "60 度",
"options": [
"60 度",
"70 度",
"50 度",
"120 度",
"80 度",
"40 度"
],
"hint": "三角形三個內角加起來是 180 度。",
"exp": "答案：60 度。180－65－55＝60。",
"diff": 4,
"text": "一個三角形兩個內角分別是 65 度和 55 度，第三個角是幾度？"
},
{
"id": "g4cm17",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（平均）",
"q": "小明 4 次測驗平均 85 分，前 3 次是 80、90、85 分，第 4 次是幾分？",
"answer": "85 分",
"options": [
"85 分",
"80 分",
"90 分",
"75 分",
"95 分",
"70 分"
],
"hint": "先算 4 次總分，再扣掉前 3 次。",
"exp": "答案：85 分。總分 85×4＝340，前 3 次共 255，340－255＝85。",
"diff": 4,
"text": "小明 4 次測驗平均 85 分，前 3 次是 80、90、85 分，第 4 次是幾分？"
},
{
"id": "g4cm18",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（折扣）",
"q": "一件外套原價 800 元，打八折後是幾元？",
"answer": "640 元",
"options": [
"640 元",
"720 元",
"560 元",
"680 元",
"600 元",
"160 元"
],
"hint": "八折就是原價的 0.8 倍。",
"exp": "答案：640 元。一折是 80 元，八折 80×8＝640 元。",
"diff": 4,
"text": "一件外套原價 800 元，打八折後是幾元？"
},
{
"id": "g4cm19",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（最大公因數）",
"q": "36 和 48 的最大公因數是多少？",
"answer": "12",
"options": [
"12",
"6",
"18",
"24",
"4",
"8"
],
"hint": "把兩個數的因數列出來。",
"exp": "答案：12。36＝12×3，48＝12×4，12 是兩數共同因數中最大的。",
"diff": 4,
"text": "36 和 48 的最大公因數是多少？"
},
{
"id": "g4cm20",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・挑戰（表面積）",
"q": "邊長 5 公分的正方體，表面積是幾平方公分？",
"answer": "150 平方公分",
"options": [
"150 平方公分",
"125 平方公分",
"100 平方公分",
"75 平方公分",
"180 平方公分",
"25 平方公分"
],
"hint": "正方體有 6 個面。",
"exp": "答案：150 平方公分。每面 5×5＝25，6 面共 25×6＝150。",
"diff": 4,
"text": "邊長 5 公分的正方體，表面積是幾平方公分？"
},
{
"id": "g4cp01",
"grade": 4,
"level": 4,
"subj": "poetry",
"unit": "古詩背誦與賞析（舊題歸類）",
"unitId": "CHI-P-G4-01",
"tag": "古詩・挑戰（作者）",
"q": "「不識廬山真面目，只緣身在此山中」是哪位詩人的作品？",
"answer": "蘇軾",
"options": [
"蘇軾",
"李白",
"杜甫",
"王維",
"白居易",
"陸游"
],
"hint": "這首《題西林壁》是宋代大文豪寫的。",
"exp": "答案：蘇軾。這是蘇軾《題西林壁》，道理是人在局中看不清全貌。",
"diff": 4,
"text": "「不識廬山真面目，只緣身在此山中」是哪位詩人的作品？"
},
{
"id": "g4cp02",
"grade": 4,
"level": 4,
"subj": "poetry",
"unit": "古詩背誦與賞析（舊題歸類）",
"unitId": "CHI-P-G4-01",
"tag": "古詩・挑戰（詩名）",
"q": "「飛流直下三千尺，疑是銀河落九天」出自哪一首詩？",
"answer": "望廬山瀑布",
"options": [
"望廬山瀑布",
"靜夜思",
"登鸛雀樓",
"春曉",
"出塞",
"楓橋夜泊"
],
"hint": "詩人站在瀑布前，抬頭望著它。",
"exp": "答案：《望廬山瀑布》，李白把瀑布比喻成從天上落下的銀河。",
"diff": 4,
"text": "「飛流直下三千尺，疑是銀河落九天」出自哪一首詩？"
},
{
"id": "g4cp03",
"grade": 4,
"level": 4,
"subj": "poetry",
"unit": "古詩背誦與賞析（舊題歸類）",
"unitId": "CHI-P-G4-01",
"tag": "古詩・挑戰（上下句）",
"q": "「但使龍城飛將在」的下句是哪一句？",
"answer": "不教胡馬度陰山",
"options": [
"不教胡馬度陰山",
"萬里長征人未還",
"疑是銀河落九天",
"更上一層樓",
"低頭思故鄉",
"春風不度玉門關"
],
"hint": "只要飛將軍在，就不讓敵人的馬跨過陰山。",
"exp": "答案：「不教胡馬度陰山」，出自王昌齡《出塞》。",
"diff": 4,
"text": "「但使龍城飛將在」的下句是哪一句？"
},
{
"id": "g4cp04",
"grade": 4,
"level": 4,
"subj": "poetry",
"unit": "古詩背誦與賞析（舊題歸類）",
"unitId": "CHI-P-G4-01",
"tag": "古詩・挑戰（作者）",
"q": "「春眠不覺曉，處處聞啼鳥」是哪位詩人的作品？",
"answer": "孟浩然",
"options": [
"孟浩然",
"李白",
"杜牧",
"王昌齡",
"柳宗元",
"王維"
],
"hint": "這首《春曉》寫春天清晨醒來的感受。",
"exp": "答案：孟浩然《春曉》，寫春日清晨聽見鳥叫、想起昨夜風雨落花。",
"diff": 4,
"text": "「春眠不覺曉，處處聞啼鳥」是哪位詩人的作品？"
},
{
"id": "g4cp05",
"grade": 4,
"level": 4,
"subj": "poetry",
"unit": "古詩背誦與賞析（舊題歸類）",
"unitId": "CHI-P-G4-01",
"tag": "古詩・挑戰（上下句）",
"q": "「白日依山盡」的下句是哪一句？",
"answer": "黃河入海流",
"options": [
"黃河入海流",
"更上一層樓",
"疑是銀河落九天",
"處處聞啼鳥",
"萬里長征人未還",
"黃河遠上白雲間"
],
"hint": "太陽靠著山落下，黃河向大海流去。",
"exp": "答案：「黃河入海流」，出自王之渙《登鸛雀樓》。",
"diff": 4,
"active": false,
"text": "「白日依山盡」的下句是哪一句？"
},
{
"id": "g4cp06",
"grade": 4,
"level": 4,
"subj": "poetry",
"unit": "古詩背誦與賞析（舊題歸類）",
"unitId": "CHI-P-G4-01",
"tag": "古詩・挑戰（上下句）",
"q": "「葡萄美酒夜光杯」的下句是哪一句？",
"answer": "欲飲琵琶馬上催",
"options": [
"欲飲琵琶馬上催",
"醉臥沙場君莫笑",
"古來征戰幾人回",
"羌笛何須怨楊柳",
"春風不度玉門關",
"黃河遠上白雲間"
],
"hint": "正要喝酒，馬上傳來琵琶聲催促出發。",
"exp": "答案：「欲飲琵琶馬上催」，出自王翰《涼州詞》。",
"diff": 4,
"text": "「葡萄美酒夜光杯」的下句是哪一句？"
},
{
"id": "g4cp07",
"grade": 4,
"level": 4,
"subj": "poetry",
"unit": "古詩背誦與賞析（舊題歸類）",
"unitId": "CHI-P-G4-01",
"tag": "古詩・挑戰（上下句）",
"q": "「海內存知己」的下句是哪一句？",
"answer": "天涯若比鄰",
"options": [
"天涯若比鄰",
"兒女共沾巾",
"城闕輔三秦",
"風煙望五津",
"無為在歧路",
"與君離別意"
],
"hint": "有知心朋友，就算相隔天涯也像鄰居一樣近。",
"exp": "答案：「天涯若比鄰」，出自王勃《送杜少府之任蜀州》。",
"diff": 4,
"text": "「海內存知己」的下句是哪一句？"
},
{
"id": "g4cp08",
"grade": 4,
"level": 4,
"subj": "poetry",
"unit": "古詩背誦與賞析（舊題歸類）",
"unitId": "CHI-P-G4-01",
"tag": "古詩・挑戰（上下句）",
"q": "「獨在異鄉為異客」的下句是哪一句？",
"answer": "每逢佳節倍思親",
"options": [
"每逢佳節倍思親",
"遍插茱萸少一人",
"遙知兄弟登高處",
"一片孤城萬仞山",
"羌笛何須怨楊柳",
"低頭思故鄉"
],
"hint": "每到節日，就特別想念親人。",
"exp": "答案：「每逢佳節倍思親」，出自王維《九月九日憶山東兄弟》。",
"diff": 4,
"text": "「獨在異鄉為異客」的下句是哪一句？"
},
{
"id": "g4cp09",
"grade": 4,
"level": 4,
"subj": "poetry",
"unit": "古詩背誦與賞析（舊題歸類）",
"unitId": "CHI-P-G4-01",
"tag": "古詩・挑戰（上下句）",
"q": "「山重水複疑無路」的下句是哪一句？",
"answer": "柳暗花明又一村",
"options": [
"柳暗花明又一村",
"衣冠簡樸古風存",
"豐年留客足雞豚",
"莫笑農家臘酒渾",
"蕭鼓追隨春社近",
"從今若許閑乘月"
],
"hint": "以為沒路了，轉個彎又出現一個村莊。",
"exp": "答案：「柳暗花明又一村」，出自陸游《遊山西村》，比喻困境中出現轉機。",
"diff": 4,
"text": "「山重水複疑無路」的下句是哪一句？"
},
{
"id": "g4cp10",
"grade": 4,
"level": 4,
"subj": "poetry",
"unit": "古詩背誦與賞析（舊題歸類）",
"unitId": "CHI-P-G4-01",
"tag": "古詩・挑戰（寓意）",
"q": "「欲窮千里目，更上一層樓」告訴我們什麼道理？",
"answer": "站得高，看得遠",
"options": [
"站得高，看得遠",
"讀書要趁早",
"朋友要互相幫助",
"做事不能半途而廢",
"要珍惜時間",
"做人要誠實"
],
"hint": "想看更遠的風景，就要爬得更高。",
"exp": "答案：站得高，看得遠。出自王之渙《登鸛雀樓》，比喻眼界越高、看得越遠。",
"diff": 4,
"text": "「欲窮千里目，更上一層樓」告訴我們什麼道理？"
},
{
"id": "g4ce01",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・挑戰（doesn't 後用原形）",
"q": "He doesn't ___ TV on school days.（他上學日不看電視）",
"answer": "watch",
"options": [
"watch",
"watches",
"watching",
"watched",
"to watch",
"watchs"
],
"hint": "doesn't 後面的動詞要用原形。",
"exp": "doesn't 後面用原形 watch，不能再加 -es。",
"diff": 4,
"text": "He doesn't ___ TV on school days.（他上學日不看電視）"
},
{
"id": "g4ce02",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "疑問句",
"unitId": "en-g4-question",
"tag": "英文・挑戰（There are）",
"q": "There ___ two books on the desk.（桌上有兩本書）",
"answer": "are",
"options": [
"are",
"is",
"am",
"be",
"was",
"being"
],
"hint": "two books 是複數。",
"exp": "複數用 are：There are two books on the desk.",
"diff": 4,
"text": "There ___ two books on the desk.（桌上有兩本書）"
},
{
"id": "g4ce03",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "疑問句",
"unitId": "en-g4-question",
"tag": "英文・挑戰（Does 疑問句）",
"q": "___ your brother like dogs?（你哥哥喜歡狗嗎？）",
"answer": "Does",
"options": [
"Does",
"Do",
"Is",
"Are",
"Has",
"Was"
],
"hint": "主詞一人，問句用Does。",
"exp": "主詞是第三人稱單數，疑問句用 Does 開頭，後面動詞 like 用原形。",
"diff": 4,
"text": "___ your brother like dogs?（你哥哥喜歡狗嗎？）"
},
{
"id": "g4ce04",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・挑戰（比較級）",
"q": "Tom is ___ than Jack.（Tom 比 Jack 高）",
"answer": "taller",
"options": [
"taller",
"tall",
"tallest",
"more tall",
"talling",
"tallar"
],
"hint": "有 than（比）時，形容詞要變比較級。",
"exp": "比較級用 taller：Tom is taller than Jack.",
"diff": 4,
"text": "Tom is ___ than Jack.（Tom 比 Jack 高）"
},
{
"id": "g4ce05",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・挑戰（最高級）",
"q": "This is the ___ elephant in the zoo.（這是動物園裡最大的大象）",
"answer": "biggest",
"options": [
"biggest",
"bigger",
"big",
"more big",
"bigest",
"biger"
],
"hint": "the 後面用最高級。",
"exp": "最高級用 biggest（big→biggest），前面要加 the。",
"diff": 4,
"text": "This is the ___ elephant in the zoo.（這是動物園裡最大的大象）"
},
{
"id": "g4ce06",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・挑戰（過去式）",
"q": "Yesterday we ___ to the zoo.（昨天我們去動物園）",
"answer": "went",
"options": [
"went",
"go",
"goes",
"going",
"gone",
"goed"
],
"hint": "Yesterday 是昨天。",
"exp": "go 的過去式是 went：Yesterday we went to the zoo.",
"diff": 4,
"text": "Yesterday we ___ to the zoo.（昨天我們去動物園）"
},
{
"id": "g4ce07",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・挑戰（複數名詞）",
"q": "How many ___ are there in your class?（你們班有幾個學生？）",
"answer": "students",
"options": [
"students",
"student",
"studentes",
"a student",
"student's",
"students'"
],
"hint": "How many 後面接複數名詞。",
"exp": "How many 後面用複數 students。",
"diff": 4,
"text": "How many ___ are there in your class?（你們班有幾個學生？）"
},
{
"id": "g4ce08",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・挑戰（a / an）",
"q": "I have ___ apple and ___ banana.（我有一個蘋果和一根香蕉）",
"answer": "an / a",
"options": [
"an / a",
"a / a",
"an / an",
"a / an",
"the / a",
"a / the"
],
"hint": "apple 開頭是母音，用 an。",
"exp": "母音開頭用 an（an apple），子音開頭用 a（a banana）。",
"diff": 4,
"text": "I have ___ apple and ___ banana.（我有一個蘋果和一根香蕉）"
},
{
"id": "g4ce09",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "排句子（小四）",
"unitId": "en-g4-order",
"tag": "英文・挑戰（排句子）",
"q": "把單字排成正確的句子：（貓在桌子底下）（有一個詞用不到喔）",
"answer": "The cat is under the table",
"words": [
"under",
"The cat",
"is",
"the table",
"on"
],
"seq": [
"The cat",
"is",
"under",
"the table"
],
"hint": "先放主詞 The cat，再放 is。",
"exp": "The cat is under the table. under 是「在……底下」。",
"diff": 4,
"text": "把單字排成正確的句子：（貓在桌子底下）（有一個詞用不到喔）"
},
{
"id": "g4ce10",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "排句子（小四）",
"unitId": "en-g4-order",
"tag": "英文・挑戰（排問句）",
"q": "把單字排成正確的問句：（你住在哪裡？）（有一個詞用不到喔）",
"answer": "Where do you live",
"words": [
"live",
"Where",
"do",
"you",
"lives"
],
"seq": [
"Where",
"do",
"you",
"live"
],
"hint": "問句用 Where 開頭。",
"exp": "Where do you live? 疑問詞 Where＋do＋主詞＋原形動詞。",
"diff": 4,
"text": "把單字排成正確的問句：（你住在哪裡？）（有一個詞用不到喔）"
},
{
"id": "g4ce11",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・挑戰（所有格代名詞）",
"q": "Whose book is this? It's ___.（這是誰的書？是我的）",
"answer": "mine",
"options": [
"mine",
"my",
"me",
"I",
"myself",
"mines"
],
"hint": "後面沒名詞，用mine。",
"exp": "It's mine. mine 是「我的」，後面不用再加名詞。",
"diff": 4,
"text": "Whose book is this? It's ___.（這是誰的書？是我的）"
},
{
"id": "g4ce12",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・挑戰（can 後用原形）",
"q": "She can ___ very well.（她游泳游得很好）",
"answer": "swim",
"options": [
"swim",
"swims",
"swimming",
"swam",
"to swim",
"swimed"
],
"hint": "can 後面的動詞要用原形。",
"exp": "can 後面用原形 swim：She can swim very well.",
"diff": 4,
"text": "She can ___ very well.（她游泳游得很好）"
},
{
"id": "g4ce13",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "閱讀理解（小四）",
"unitId": "en-g4-read",
"tag": "英文・挑戰（閱讀加計算）",
"q": "Amy has 3 pens. Ben has twice as many pens as Amy. How many pens does Ben have?（Amy 有 3 支筆，Ben 的筆是 Amy 的兩倍，Ben 有幾支？）",
"answer": "6",
"options": [
"6",
"5",
"3",
"9",
"12",
"8"
],
"hint": "twice 是兩倍，3 的兩倍是多少？",
"exp": "答案：6。twice as many 是兩倍，3×2＝6。",
"diff": 4,
"text": "Amy has 3 pens. Ben has twice as many pens as Amy. How many pens does Ben have?（"
},
{
"id": "g4ce14",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・挑戰（時間說法）",
"q": "It's half past seven. 現在是幾點？",
"answer": "7:30",
"options": [
"7:30",
"7:15",
"6:30",
"7:45",
"8:30",
"7:00"
],
"hint": "half past 是「過了半小時」。",
"exp": "half past seven 是七點半，也就是 7:30。",
"diff": 4,
"text": "It's half past seven. 現在是幾點？"
},
{
"id": "g4bm01",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘法",
"q": "36×5＝？",
"answer": "180",
"options": [
"180",
"150",
"160",
"175",
"190",
"170"
],
"hint": "先算 30×5，再算 6×5。",
"exp": "答案：180。30×5＝150，6×5＝30，150＋30＝180。",
"diff": 2,
"text": "36×5＝？"
},
{
"id": "g4bm02",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數減法",
"q": "7/9－2/9＝？",
"answer": "5/9",
"options": [
"5/9",
"5/18",
"9/9",
"3/9",
"5/0",
"4/9"
],
"hint": "分母一樣，分子相減，分母不變。",
"exp": "答案：5/9。7－2＝5，分母還是 9。",
"diff": 2,
"text": "7/9－2/9＝？"
},
{
"id": "g4bm03",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "1 公尺 20 公分是幾公分？",
"answer": "120 公分",
"options": [
"120 公分",
"102 公分",
"1200 公分",
"21 公分",
"200 公分",
"12 公分"
],
"hint": "1 公尺＝100 公分。",
"exp": "答案：120 公分。100＋20＝120。",
"diff": 2,
"text": "1 公尺 20 公分是幾公分？"
},
{
"id": "g4bm04",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長",
"q": "正方形邊長 7 公分，周長是幾公分？",
"answer": "28 公分",
"options": [
"28 公分",
"14 公分",
"49 公分",
"21 公分",
"35 公分",
"24 公分"
],
"hint": "正方形四邊一樣長，周長＝邊長×4。",
"exp": "答案：28 公分。7×4＝28。",
"diff": 2,
"text": "正方形邊長 7 公分，周長是幾公分？"
},
{
"id": "g4bp01",
"grade": 4,
"level": 4,
"subj": "poetry",
"unit": "古詩背誦與賞析（舊題歸類）",
"unitId": "CHI-P-G4-01",
"tag": "古詩・上下句配對",
"q": "「床前明月光」的下句是哪一句？",
"answer": "疑是地上霜",
"options": [
"疑是地上霜",
"舉頭望明月",
"低頭思故鄉",
"疑是銀河落九天",
"處處聞啼鳥",
"疑是地上雪"
],
"hint": "月光照在地上，白白的像什麼？",
"exp": "下句是「疑是地上霜」，出自李白《靜夜思》。",
"diff": 2,
"active": false,
"text": "「床前明月光」的下句是哪一句？"
},
{
"id": "g4bp02",
"grade": 4,
"level": 4,
"subj": "poetry",
"unit": "古詩背誦與賞析（舊題歸類）",
"unitId": "CHI-P-G4-01",
"tag": "古詩・上下句配對",
"q": "「日照香爐生紫煙」的下句是哪一句？",
"answer": "遙看瀑布掛前川",
"options": [
"遙看瀑布掛前川",
"飛流直下三千尺",
"疑是銀河落九天",
"白日依山盡",
"黃河入海流",
"遙看瀑布掛長川"
],
"hint": "遠遠看著瀑布掛在山前，像一條河。",
"exp": "下句是「遙看瀑布掛前川」，出自李白《望廬山瀑布》。",
"diff": 2,
"text": "「日照香爐生紫煙」的下句是哪一句？"
},
{
"id": "g4bp03",
"grade": 4,
"level": 4,
"subj": "poetry",
"unit": "古詩背誦與賞析（舊題歸類）",
"unitId": "CHI-P-G4-01",
"tag": "古詩・上下句配對",
"q": "「兩個黃鸝鳴翠柳」的下句是哪一句？",
"answer": "一行白鷺上青天",
"options": [
"一行白鷺上青天",
"窗含西嶺千秋雪",
"門泊東吳萬里船",
"春眠不覺曉",
"處處聞啼鳥",
"一行白鷺下青天"
],
"hint": "一排白鷺飛上藍天。",
"exp": "下句是「一行白鷺上青天」，出自杜甫《絕句》。",
"diff": 2,
"text": "「兩個黃鸝鳴翠柳」的下句是哪一句？"
},
{
"id": "g4bp04",
"grade": 4,
"level": 4,
"subj": "poetry",
"unit": "古詩背誦與賞析（舊題歸類）",
"unitId": "CHI-P-G4-01",
"tag": "古詩・上下句配對",
"q": "「停車坐愛楓林晚」的下句是哪一句？",
"answer": "霜葉紅於二月花",
"options": [
"霜葉紅於二月花",
"遠上寒山石徑斜",
"白雲生處有人家",
"停車坐愛楓林早",
"停車坐愛楓林秋",
"霜葉紅如二月花"
],
"hint": "秋天的楓葉比春天的花還紅。",
"exp": "下句是「霜葉紅於二月花」，出自杜牧《山行》。",
"diff": 2,
"text": "「停車坐愛楓林晚」的下句是哪一句？"
},
{
"id": "g4be01",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・be 動詞",
"q": "I ___ a student.（我是一個學生）",
"answer": "am",
"options": [
"am",
"is",
"are",
"be",
"being",
"were"
],
"hint": "I 後面固定用哪個 be 動詞？",
"exp": "I 後面用 am：I am a student.",
"diff": 2,
"text": "I ___ a student.（我是一個學生）"
},
{
"id": "g4be02",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・單字",
"q": "What color is the sky on a sunny day?（晴天天空是什麼顏色？）",
"answer": "blue",
"options": [
"blue",
"green",
"red",
"black",
"yellow",
"brown"
],
"hint": "晴朗的天空是藍色的。",
"exp": "天空是 blue（藍色）。",
"diff": 2,
"text": "What color is the sky on a sunny day?（晴天天空是什麼顏色？）"
},
{
"id": "g4be03",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "排句子（小四）",
"unitId": "en-g4-order",
"tag": "英文・排句子",
"q": "把單字排成正確的句子：（我喜歡蘋果）（有兩個詞用不到喔）",
"answer": "I like apples",
"words": [
"apples",
"I",
"like",
"likes",
"apple"
],
"seq": [
"I",
"like",
"apples"
],
"hint": "先放主詞 I，再放動詞 like。",
"exp": "I like apples. 主詞 I 後面動詞用原形 like。",
"diff": 2,
"text": "把單字排成正確的句子：（我喜歡蘋果）（有兩個詞用不到喔）"
},
{
"id": "g4be04",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "This is ___ book.（這是我的書）",
"answer": "my",
"options": [
"my",
"me",
"I",
"mine",
"myself",
"mines"
],
"hint": "名詞 book 前面要用 my（我的）。",
"exp": "名詞前面用 my：This is my book.",
"diff": 2,
"text": "This is ___ book.（這是我的書）"
},
{
"id": "v5q031",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（社區圖書角）",
"q": "小庭決定募集舊書之前，先做了什麼？",
"answer": "問十個小朋友最想看什麼書",
"options": [
"問十個小朋友最想看什麼書",
"先買了一百本新書",
"先請里長把書櫃搬走",
"先規定借書要付錢",
"先把舊雜誌全部丟掉",
"先把書櫃漆成新的顏色"
],
"hint": "想想她怎麼知道大家想看什麼。",
"exp": "答案：問十個小朋友最想看什麼書。小庭先問了十個小朋友最想看什麼書，才貼出募集舊書的海報。",
"passage": "pass-g4-01",
"passageOrder": 1,
"diff": 2,
"text": "小庭決定募集舊書之前，先做了什麼？"
},
{
"id": "v5q032",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "段落關係",
"unitId": "CHI-R-G4-02",
"tag": "國語・閱讀理解（社區圖書角）",
"q": "募集來的書是怎麼整理的？",
"answer": "分成故事、知識、漫畫三類，書背貼顏色貼紙",
"options": [
"全部堆在走廊地上",
"分成故事、知識、漫畫三類，書背貼顏色貼紙",
"照捐書人的名字排",
"只留下漫畫，其他退回",
"鎖進櫃子不讓人借",
"照書的大小排列"
],
"hint": "回想分類的方法。",
"exp": "答案：分成故事、知識、漫畫三類，書背貼顏色貼紙。小庭和同學把書分成故事、知識、漫畫三類，書背貼上顏色貼紙。",
"passage": "pass-g4-01",
"passageOrder": 2,
"diff": 3,
"text": "募集來的書是怎麼整理的？"
},
{
"id": "v5q033",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（社區圖書角）",
"q": "借書的規定是什麼？",
"answer": "一次借兩本，兩週內歸還",
"options": [
"一次借五本，一個月歸還",
"只能在活動中心看，不能借走",
"一次借兩本，兩週內歸還",
"借書要先寫心得",
"一次借一本，第二天歸還",
"一次借三本，一週內歸還"
],
"hint": "看看登記簿的規定。",
"exp": "答案：一次借兩本，兩週內歸還。規定一次借兩本、兩週內歸還，並登記在借書登記簿上。",
"passage": "pass-g4-01",
"passageOrder": 3,
"diff": 4,
"text": "借書的規定是什麼？"
},
{
"id": "v5q034",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（社區圖書角）",
"q": "有五本書逾期沒還，小庭怎麼處理？",
"answer": "加一張提醒小卡，請借書人自己寫歸還日期",
"options": [
"把逾期的人名字貼在公告欄罵",
"以後不再借書給任何人",
"請奶奶去每戶人家催書",
"加一張提醒小卡，請借書人自己寫歸還日期",
"把圖書角關閉一個月",
"自己出錢買新書補上"
],
"hint": "想想她沒有生氣，做了什麼。",
"exp": "答案：加一張提醒小卡，請借書人自己寫歸還日期。小庭在登記簿旁加提醒小卡，請借書的人自己寫下歸還日期。",
"passage": "pass-g4-01",
"passageOrder": 4,
"diff": 3,
"text": "有五本書逾期沒還，小庭怎麼處理？"
},
{
"id": "v5q035",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（社區圖書角）",
"q": "奶奶認為圖書角最厲害的地方是什麼？",
"answer": "大家開始學會自己管理",
"options": [
"書的數量變得很多",
"書櫃換了新的",
"小朋友不再追逐打鬧",
"借書的人越來越多",
"大家開始學會自己管理",
"活動中心變得很漂亮"
],
"hint": "注意故事最後奶奶的話。",
"exp": "答案：大家開始學會自己管理。奶奶說最厲害的不是書變多，而是大家開始學會自己管理。",
"passage": "pass-g4-01",
"passageOrder": 5,
"diff": 3,
"text": "奶奶認為圖書角最厲害的地方是什麼？"
},
{
"id": "v5q036",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（老街的修鞋師傅）",
"q": "陳師傅的修鞋店為什麼客人越來越少？",
"answer": "許多人鞋子一壞就直接買新的",
"options": [
"許多人鞋子一壞就直接買新的",
"店面被市場收回去了",
"陳師傅的手受傷了",
"附近開了更大的修鞋店",
"修鞋的價錢漲太高",
"老街要拆除改建"
],
"hint": "想想現代人處理壞鞋的方式。",
"exp": "答案：許多人鞋子一壞就直接買新的。近幾年許多人鞋子一壞就買新的，修鞋的客人越來越少。",
"passage": "pass-g4-02",
"passageOrder": 1,
"diff": 2,
"text": "陳師傅的修鞋店為什麼客人越來越少？"
},
{
"id": "v5q037",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "段落關係",
"unitId": "CHI-R-G4-02",
"tag": "國語・閱讀理解（老街的修鞋師傅）",
"q": "陳師傅用什麼方法讓客人願意進店？",
"answer": "貼出修鞋前後照片，並寫明價錢",
"options": [
"每天在門口大聲招攬",
"貼出修鞋前後照片，並寫明價錢",
"把修鞋價錢降到免費",
"送客人一雙新鞋",
"把店面裝潢得很豪華",
"在網路上打廣告"
],
"hint": "回想店門口貼了什麼。",
"exp": "答案：貼出修鞋前後照片，並寫明價錢。陳師傅貼出修鞋前後的照片，還寫明換鞋底、補鞋跟的價錢。",
"passage": "pass-g4-02",
"passageOrder": 2,
"diff": 3,
"text": "陳師傅用什麼方法讓客人願意進店？"
},
{
"id": "v5q038",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（老街的修鞋師傅）",
"q": "陳師傅教學生怎麼保養運動鞋？",
"answer": "輪流穿、淋濕後陰乾，不要曬大太陽",
"options": [
"每天用水沖洗鞋子",
"放在太陽下曬乾殺菌",
"輪流穿、淋濕後陰乾，不要曬大太陽",
"只穿同一雙鞋就好",
"鞋子開膠就用膠帶黏",
"用吹風機把鞋子吹乾"
],
"hint": "想想他邊修邊教的話。",
"exp": "答案：輪流穿、淋濕後陰乾，不要曬大太陽。陳師傅教他輪流穿、淋濕後陰乾，不要拿去曬大太陽。",
"passage": "pass-g4-02",
"passageOrder": 3,
"diff": 4,
"text": "陳師傅教學生怎麼保養運動鞋？"
},
{
"id": "v5q039",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（老街的修鞋師傅）",
"q": "那個學生為什麼捨不得丟掉開膠的運動鞋？",
"answer": "那是他存錢買的",
"options": [
"那是學校發的鞋子",
"那是陳師傅送他的",
"那雙鞋是限量款很貴",
"那是他存錢買的",
"媽媽規定他不能丟",
"那是爸爸穿過的舊鞋"
],
"hint": "注意學生來店裡時說的話。",
"exp": "答案：那是他存錢買的。學生說運動鞋是他存錢買的，捨不得丟，才拿來修。",
"passage": "pass-g4-02",
"passageOrder": 4,
"diff": 3,
"text": "那個學生為什麼捨不得丟掉開膠的運動鞋？"
},
{
"id": "v5q040",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（老街的修鞋師傅）",
"q": "陳師傅說修鞋有什麼好處？",
"answer": "省錢，也少製造一雙新鞋，替地球省力氣",
"options": [
"修過的鞋比新鞋更耐穿十倍",
"修鞋可以讓腳變大",
"修鞋店會因此賺大錢",
"舊鞋修好可以賣更高價",
"省錢，也少製造一雙新鞋，替地球省力氣",
"修鞋可以讓鞋子變成新款式"
],
"hint": "看故事最後陳師傅的話。",
"exp": "答案：省錢，也少製造一雙新鞋，替地球省力氣。陳師傅說一雙鞋多穿一年，就少製造一雙新鞋，是替地球省力氣。",
"passage": "pass-g4-02",
"passageOrder": 5,
"diff": 3,
"text": "陳師傅說修鞋有什麼好處？"
},
{
"id": "v5q041",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（小河淨灘日）",
"q": "淨灘時，志工為什麼帶兩個袋子？",
"answer": "一個裝一般垃圾，一個裝可回收瓶罐",
"options": [
"一個裝一般垃圾，一個裝可回收瓶罐",
"一個裝食物，一個裝水",
"怕一個袋子不夠裝",
"一個給自己，一個給隊長",
"裝撿到的寶物和垃圾",
"一個裝手套，一個裝工具"
],
"hint": "想想分類的需要。",
"exp": "答案：一個裝一般垃圾，一個裝可回收瓶罐。每人領兩個袋子，一個裝一般垃圾，一個裝可回收的瓶罐。",
"passage": "pass-g4-03",
"passageOrder": 1,
"diff": 2,
"text": "淨灘時，志工為什麼帶兩個袋子？"
},
{
"id": "v5q042",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "段落關係",
"unitId": "CHI-R-G4-02",
"tag": "國語・閱讀理解（小河淨灘日）",
"q": "三組志工分別負責什麼？",
"answer": "沿步道撿、清理橋下、分類和記錄",
"options": [
"撿垃圾、煮午餐、拍照",
"沿步道撿、清理橋下、分類和記錄",
"撿寶特瓶、撿塑膠袋、撿飲料杯",
"巡邏、賣東西、指揮交通",
"種樹、澆水、除草",
"撿垃圾、種花、畫海報"
],
"hint": "回想隊長的分工。",
"exp": "答案：沿步道撿、清理橋下、分類和記錄。三組分別沿步道撿、清理橋下、負責分類和記錄。",
"passage": "pass-g4-03",
"passageOrder": 2,
"diff": 3,
"text": "三組志工分別負責什麼？"
},
{
"id": "v5q043",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（小河淨灘日）",
"q": "紀錄表顯示，撿到最多的是什麼？",
"answer": "寶特瓶，四十三個",
"options": [
"飲料杯，二十八個",
"塑膠袋，十幾個",
"寶特瓶，四十三個",
"玻璃瓶，四十三個",
"紙箱，二十八個",
"塑膠袋，四十三個"
],
"hint": "比較三個數字。",
"exp": "答案：寶特瓶，四十三個。紀錄表寫寶特瓶四十三個、飲料杯二十八個、塑膠袋十幾個，寶特瓶最多。",
"passage": "pass-g4-03",
"passageOrder": 3,
"diff": 4,
"text": "紀錄表顯示，撿到最多的是什麼？"
},
{
"id": "v5q044",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（小河淨灘日）",
"q": "垃圾最多的地方有什麼特點？",
"answer": "涼亭旁邊沒有垃圾桶",
"options": [
"河水最深的地方",
"步道入口的停車場",
"橋下的陰影處",
"涼亭旁邊沒有垃圾桶",
"志工集合的地方",
"里長辦公室門口"
],
"hint": "想想大家發現的規律。",
"exp": "答案：涼亭旁邊沒有垃圾桶。垃圾最多的地方，正好是沒有垃圾桶的涼亭旁邊。",
"passage": "pass-g4-03",
"passageOrder": 4,
"diff": 3,
"text": "垃圾最多的地方有什麼特點？"
},
{
"id": "v5q045",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（小河淨灘日）",
"q": "一個月後再淨灘，結果有什麼改變？",
"answer": "寶特瓶只撿到十二個，比上次少很多",
"options": [
"垃圾比上次還多",
"完全沒有垃圾了",
"寶特瓶變成四十三個",
"涼亭被拆掉了",
"寶特瓶只撿到十二個，比上次少很多",
"寶特瓶增加到五十個"
],
"hint": "比較兩次的數字。",
"exp": "答案：寶特瓶只撿到十二個，比上次少很多。加了垃圾桶和提醒牌後，一個月後寶特瓶只撿到十二個。",
"passage": "pass-g4-03",
"passageOrder": 5,
"diff": 3,
"text": "一個月後再淨灘，結果有什麼改變？"
},
{
"id": "v5q046",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（種子銀行）",
"q": "阿哲的兩塊菜圃有什麼不同？",
"answer": "一塊葉子又大又綠，一塊又小又黃",
"options": [
"一塊葉子又大又綠，一塊又小又黃",
"一塊種青菜，一塊種番茄",
"一塊在學校，一塊在家裡",
"一塊有圍欄，一塊沒有",
"一塊澆水，一塊完全沒澆",
"一塊長滿雜草，一塊很乾淨"
],
"hint": "想想故事開頭的對比。",
"exp": "答案：一塊葉子又大又綠，一塊又小又黃。兩塊菜圃種同一種青菜，一塊葉子又大又綠，另一塊又小又黃。",
"passage": "pass-g4-04",
"passageOrder": 1,
"diff": 2,
"text": "阿哲的兩塊菜圃有什麼不同？"
},
{
"id": "v5q047",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "段落關係",
"unitId": "CHI-R-G4-02",
"tag": "國語・閱讀理解（種子銀行）",
"q": "阿哲沒有急著施肥，他先做了什麼？",
"answer": "連續一週記錄澆水量、日照和土壤濕度",
"options": [
"把黃葉子全部拔掉",
"連續一週記錄澆水量、日照和土壤濕度",
"請老師來幫忙看",
"把兩塊地的土交換",
"停止澆水一個星期",
"馬上買肥料來施肥"
],
"hint": "回想他找原因的方法。",
"exp": "答案：連續一週記錄澆水量、日照和土壤濕度。阿哲連續一週記錄澆水量和日照，還摸土壤濕度，找出問題。",
"passage": "pass-g4-04",
"passageOrder": 2,
"diff": 3,
"text": "阿哲沒有急著施肥，他先做了什麼？"
},
{
"id": "v5q048",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（種子銀行）",
"q": "青菜葉子發黃的原因是什麼？",
"answer": "那塊地積水太久，根泡在水裡",
"options": [
"日照太強把葉子曬黃",
"肥料下得太多",
"那塊地積水太久，根泡在水裡",
"蟲把葉子吃黃了",
"種子本身品質不好",
"澆水太少，土壤太乾"
],
"hint": "看看紀錄顯示的結果。",
"exp": "答案：那塊地積水太久，根泡在水裡。紀錄顯示那塊地澆水後積水很久，根泡在水裡，葉子才發黃。",
"passage": "pass-g4-04",
"passageOrder": 3,
"diff": 4,
"text": "青菜葉子發黃的原因是什麼？"
},
{
"id": "v5q049",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（種子銀行）",
"q": "阿哲怎麼改善菜圃？",
"answer": "挖小排水溝，調整澆水次數",
"options": [
"每天澆更多水",
"把菜圃移到教室裡",
"換種別的蔬菜",
"挖小排水溝，調整澆水次數",
"在菜圃上蓋塑膠布",
"噴灑殺蟲劑"
],
"hint": "想想針對積水的辦法。",
"exp": "答案：挖小排水溝，調整澆水次數。阿哲挖了小排水溝，調整澆水次數，青菜慢慢恢復。",
"passage": "pass-g4-04",
"passageOrder": 4,
"diff": 3,
"text": "阿哲怎麼改善菜圃？"
},
{
"id": "v5q050",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（種子銀行）",
"q": "「種子銀行」借種子的規則是什麼？",
"answer": "登記借種，收成後還回比借的更多一點",
"options": [
"借種子要付錢買",
"借多少就還多少，一顆不多",
"只能借不能還",
"老師才能借種子",
"登記借種，收成後還回比借的更多一點",
"借了不用還，直接送給同學"
],
"hint": "注意還種子的規定。",
"exp": "答案：登記借種，收成後還回比借的更多一點。同學登記借種子，收成後要還回比借的更多一點，讓種子一直傳下去。",
"passage": "pass-g4-04",
"passageOrder": 5,
"diff": 3,
"text": "「種子銀行」借種子的規則是什麼？"
},
{
"id": "v5q051",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（夜市的新攤位）",
"q": "第一天擺攤，為什麼沒有客人停下來？",
"answer": "招牌被旗子擋住，價錢也沒寫",
"options": [
"招牌被旗子擋住，價錢也沒寫",
"地瓜球不好吃",
"夜市那天沒有開",
"推車的燈泡壞了",
"攤位的位置太裡面",
"價錢寫得太貴"
],
"hint": "想想小芸觀察到的問題。",
"exp": "答案：招牌被旗子擋住，價錢也沒寫。小芸發現招牌被旗子擋住一半，價錢也沒寫，路人看不懂賣什麼。",
"passage": "pass-g4-05",
"passageOrder": 1,
"diff": 2,
"text": "第一天擺攤，為什麼沒有客人停下來？"
},
{
"id": "v5q052",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "段落關係",
"unitId": "CHI-R-G4-02",
"tag": "國語・閱讀理解（夜市的新攤位）",
"q": "第二天，媽媽做了哪些改變？",
"answer": "招牌移到上方、字寫大，還掛上價錢牌",
"options": [
"換賣別的食物",
"招牌移到上方、字寫大，還掛上價錢牌",
"把價錢降到一半",
"請小芸在門口跳舞招攬",
"把推車推到夜市入口",
"換了一個更亮的燈泡"
],
"hint": "回想招牌和價錢的調整。",
"exp": "答案：招牌移到上方、字寫大，還掛上價錢牌。媽媽把招牌移到推車上方，字寫大又清楚，還掛上小份三十、大份五十的牌子。",
"passage": "pass-g4-05",
"passageOrder": 2,
"diff": 3,
"text": "第二天，媽媽做了哪些改變？"
},
{
"id": "v5q053",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（夜市的新攤位）",
"q": "小芸用什麼方法吸引客人？",
"answer": "準備試吃，請路人嚐一顆",
"options": [
"發傳單到每一戶人家",
"在網路上打廣告",
"準備試吃，請路人嚐一顆",
"買一送一",
"大聲喊叫招攬客人",
"送客人小玩具"
],
"hint": "想想那盤地瓜球的用途。",
"exp": "答案：準備試吃，請路人嚐一顆。小芸準備試吃請路人嚐一顆，許多人吃完就買了一份。",
"passage": "pass-g4-05",
"passageOrder": 3,
"diff": 4,
"text": "小芸用什麼方法吸引客人？"
},
{
"id": "v5q054",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（夜市的新攤位）",
"q": "生意變好後，出現什麼新問題？怎麼解決？",
"answer": "排隊擋住隔壁攤位，把隊伍引到推車側邊",
"options": [
"地瓜球賣完了，提早收攤",
"客人太多，媽媽忙不過來就關店",
"隔壁攤位也開始賣地瓜球",
"排隊擋住隔壁攤位，把隊伍引到推車側邊",
"推車的燈泡燒壞了",
"客人嫌地瓜球太貴，就降價"
],
"hint": "注意排隊動線的處理。",
"exp": "答案：排隊擋住隔壁攤位，把隊伍引到推車側邊。排隊的人擋住隔壁攤位，媽媽把隊伍引導到推車側邊，還事先分裝加快結帳。",
"passage": "pass-g4-05",
"passageOrder": 4,
"diff": 3,
"text": "生意變好後，出現什麼新問題？怎麼解決？"
},
{
"id": "v5q055",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（夜市的新攤位）",
"q": "媽媽說擺攤和什麼一樣？",
"answer": "和考試一樣，先找出問題再一題一題改",
"options": [
"和打仗一樣，要贏過隔壁攤位",
"和種田一樣，要等很久",
"和跑步一樣，要跑得快",
"和唱歌一樣，要聲音大",
"和考試一樣，先找出問題再一題一題改",
"和釣魚一樣，要很有耐心"
],
"hint": "看故事最後媽媽的話。",
"exp": "答案：和考試一樣，先找出問題再一題一題改。媽媽說擺攤和考試一樣，要先找出問題，再一題一題改。",
"passage": "pass-g4-05",
"passageOrder": 5,
"diff": 3,
"text": "媽媽說擺攤和什麼一樣？"
},
{
"id": "v5q056",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（橋下的燕子窩）",
"q": "小翔發現燕子窩裂了，為什麼不自己伸手扶好？",
"answer": "老師說燕子窩不能隨便碰，親鳥可能不敢回來",
"options": [
"老師說燕子窩不能隨便碰，親鳥可能不敢回來",
"窩太高，他搆不到",
"他怕小燕子咬他",
"燕子媽媽正在窩裡",
"他趕著回家寫功課",
"他不喜歡燕子"
],
"hint": "想想老師教過的知識。",
"exp": "答案：老師說燕子窩不能隨便碰，親鳥可能不敢回來。老師說燕子窩不能隨便碰，親鳥聞到人的氣味可能就不敢回來。",
"passage": "pass-g4-06",
"passageOrder": 1,
"diff": 2,
"text": "小翔發現燕子窩裂了，為什麼不自己伸手扶好？"
},
{
"id": "v5q057",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "段落關係",
"unitId": "CHI-R-G4-02",
"tag": "國語・閱讀理解（橋下的燕子窩）",
"q": "小翔先觀察了什麼，才去找大人？",
"answer": "確定燕子媽媽還會飛回來餵食",
"options": [
"小燕子有幾隻",
"確定燕子媽媽還會飛回來餵食",
"窩是用什麼材料做的",
"橋下有沒有其他鳥窩",
"燕子媽媽飛去哪裡",
"窩裡有沒有蛇"
],
"hint": "回想他站在遠處的目的。",
"exp": "答案：確定燕子媽媽還會飛回來餵食。小翔先站在遠處觀察，確定燕子媽媽還會回來餵食，才去告訴老師和里長。",
"passage": "pass-g4-06",
"passageOrder": 2,
"diff": 3,
"text": "小翔先觀察了什麼，才去找大人？"
},
{
"id": "v5q058",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（橋下的燕子窩）",
"q": "志工怎麼幫助燕子窩？",
"answer": "在窩下方加木板支撐，沒有碰到窩本身",
"options": [
"把窩拆下來換新的",
"把小燕子帶回家養",
"在窩下方加木板支撐，沒有碰到窩本身",
"用膠帶把窩黏好",
"在窩旁邊放食物",
"把燕子窩搬到樹上"
],
"hint": "注意木板的位置。",
"exp": "答案：在窩下方加木板支撐，沒有碰到窩本身。志工在窩的下方加木板支撐，全程沒有碰到窩本身。",
"passage": "pass-g4-06",
"passageOrder": 3,
"diff": 4,
"text": "志工怎麼幫助燕子窩？"
},
{
"id": "v5q059",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（橋下的燕子窩）",
"q": "小翔的觀察本記錄了什麼？",
"answer": "小燕子眼睛睜開、羽毛長齊的過程",
"options": [
"每天的天氣",
"橋下河水的高度",
"燕子媽媽飛行的路線",
"小燕子眼睛睜開、羽毛長齊的過程",
"里長說的話",
"橋上車子的數量"
],
"hint": "想想第三天和第十天的紀錄。",
"exp": "答案：小燕子眼睛睜開、羽毛長齊的過程。觀察本寫第三天眼睛睜開、第十天羽毛長齊，記錄小燕子長大。",
"passage": "pass-g4-06",
"passageOrder": 4,
"diff": 3,
"text": "小翔的觀察本記錄了什麼？"
},
{
"id": "v5q060",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（橋下的燕子窩）",
"q": "小翔在觀察本最後寫下什麼想法？",
"answer": "幫助動物要找對的人、用對的方法",
"options": [
"以後不要再看燕子了",
"自己動手最快最好",
"燕子窩壞了就不要管",
"要把燕子養在家裡",
"幫助動物要找對的人、用對的方法",
"動物不需要人類幫忙"
],
"hint": "看故事最後一句。",
"exp": "答案：幫助動物要找對的人、用對的方法。小翔寫道：幫助動物有時候不是自己動手，而是找對的人，用對的方法。",
"passage": "pass-g4-06",
"passageOrder": 5,
"diff": 3,
"text": "小翔在觀察本最後寫下什麼想法？"
},
{
"id": "v5q061",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（阿嬤的菜市場地圖）",
"q": "阿嬤為什麼在市場找不到魚攤？",
"answer": "市場重新整理，攤位全換了位置",
"options": [
"市場重新整理，攤位全換了位置",
"魚攤老闆退休了",
"阿嬤忘記魚攤的名字",
"市場那天休息",
"小琪帶錯路",
"阿嬤的眼睛看不清楚"
],
"hint": "想想市場發生了什麼改變。",
"exp": "答案：市場重新整理，攤位全換了位置。市場重新整理後攤位全換位置，阿嬤兩次找不到常買的魚攤。",
"passage": "pass-g4-07",
"passageOrder": 1,
"diff": 2,
"text": "阿嬤為什麼在市場找不到魚攤？"
},
{
"id": "v5q062",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "段落關係",
"unitId": "CHI-R-G4-02",
"tag": "國語・閱讀理解（阿嬤的菜市場地圖）",
"q": "小琪發現阿嬤記得住的是什麼？",
"answer": "地標，如入口的花攤、土地公廟、出口的冰攤",
"options": [
"攤位編號",
"地標，如入口的花攤、土地公廟、出口的冰攤",
"每攤的電話號碼",
"攤販的名字",
"市場的地圖方向",
"每攤的價錢"
],
"hint": "回想阿嬤記東西的方式。",
"exp": "答案：地標，如入口的花攤、土地公廟、出口的冰攤。阿嬤記不住編號，卻記得地標：花攤在入口、土地公廟在中間、冰攤在出口。",
"passage": "pass-g4-07",
"passageOrder": 2,
"diff": 3,
"text": "小琪發現阿嬤記得住的是什麼？"
},
{
"id": "v5q063",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（阿嬤的菜市場地圖）",
"q": "小琪畫的地圖有什麼特別？",
"answer": "大字、用圖案代替文字，還有紅線標路線",
"options": [
"畫得很小可以放進口袋",
"用英文寫攤位名稱",
"大字、用圖案代替文字，還有紅線標路線",
"只畫魚攤的位置",
"貼滿阿嬤的照片",
"用電腦印出彩色照片"
],
"hint": "想想魚和青菜的圖案。",
"exp": "答案：大字、用圖案代替文字，還有紅線標路線。地圖用大字和圖案，魚攤畫魚、菜攤畫青菜，紅線標出到魚攤的路線。",
"passage": "pass-g4-07",
"passageOrder": 3,
"diff": 4,
"text": "小琪畫的地圖有什麼特別？"
},
{
"id": "v5q064",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（阿嬤的菜市場地圖）",
"q": "第一次試走失敗後，小琪怎麼改地圖？",
"answer": "加畫一棵大榕樹當轉角提醒",
"options": [
"把地圖丟掉重畫",
"請魚攤老闆來帶路",
"在地圖上寫更多字",
"加畫一棵大榕樹當轉角提醒",
"叫阿嬤不要自己去市場",
"把地圖畫得更小一點"
],
"hint": "注意阿嬤走錯的地方。",
"exp": "答案：加畫一棵大榕樹當轉角提醒。阿嬤在轉角走錯方向，小琪就在地圖上加畫大榕樹當提醒。",
"passage": "pass-g4-07",
"passageOrder": 4,
"diff": 3,
"text": "第一次試走失敗後，小琪怎麼改地圖？"
},
{
"id": "v5q065",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（阿嬤的菜市場地圖）",
"q": "第二次試走的結果如何？",
"answer": "阿嬤自己照地圖，順利買齊了菜",
"options": [
"阿嬤還是走錯路",
"小琪全程牽著阿嬤走",
"魚攤那天沒開",
"地圖被雨淋濕了",
"阿嬤自己照地圖，順利買齊了菜",
"阿嬤又迷路，只好回家"
],
"hint": "看故事結尾。",
"exp": "答案：阿嬤自己照地圖，順利買齊了菜。第二次阿嬤自己照著地圖，順利買齊了菜。",
"passage": "pass-g4-07",
"passageOrder": 5,
"diff": 3,
"text": "第二次試走的結果如何？"
},
{
"id": "v5q066",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（風箏比賽）",
"q": "小宇的風箏第一次升空為什麼打轉掉下來？",
"answer": "尾巴布條太短，左右也不一樣長",
"options": [
"尾巴布條太短，左右也不一樣長",
"風太大了",
"線斷掉了",
"風箏骨架斷了",
"爸爸沒有幫他放",
"風箏的線太短"
],
"hint": "想想爸爸提醒他檢查什麼。",
"exp": "答案：尾巴布條太短，左右也不一樣長。小宇檢查發現尾巴布條太短、左右不一樣長，風箏才會打轉。",
"passage": "pass-g4-08",
"passageOrder": 1,
"diff": 2,
"text": "小宇的風箏第一次升空為什麼打轉掉下來？"
},
{
"id": "v5q067",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "段落關係",
"unitId": "CHI-R-G4-02",
"tag": "國語・閱讀理解（風箏比賽）",
"q": "修好風箏後，小宇怎麼判斷風向？",
"answer": "看草地上的旗子",
"options": [
"看天上的雲",
"看草地上的旗子",
"問旁邊的選手",
"把手指沾口水舉高",
"看老鷹飛的方向",
"看樹葉搖動的方向"
],
"hint": "回想第二次試飛前的做法。",
"exp": "答案：看草地上的旗子。小宇先看草地的旗子判斷風向，逆著風小跑，邊跑邊慢慢放線。",
"passage": "pass-g4-08",
"passageOrder": 2,
"diff": 3,
"text": "修好風箏後，小宇怎麼判斷風向？"
},
{
"id": "v5q068",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（風箏比賽）",
"q": "第二次放風箏時，小宇怎麼做？",
"answer": "逆風小跑，邊跑邊慢慢放線",
"options": [
"站著不動，把線全放完",
"順著風跑，用力拉線",
"逆風小跑，邊跑邊慢慢放線",
"請爸爸幫他放",
"爬到高處往下丟",
"坐在草地上慢慢拉線"
],
"hint": "注意放線的速度。",
"exp": "答案：逆風小跑，邊跑邊慢慢放線。他逆著風小跑幾步，邊跑邊慢慢放線，風箏穩穩升起。",
"passage": "pass-g4-08",
"passageOrder": 3,
"diff": 4,
"text": "第二次放風箏時，小宇怎麼做？"
},
{
"id": "v5q069",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（風箏比賽）",
"q": "這場比賽的評分標準是什麼？",
"answer": "不只比高度，也比穩定和造型",
"options": [
"只比誰飛得最高",
"只比誰的風箏最大",
"只比誰先飛起來",
"不只比高度，也比穩定和造型",
"只比風箏的顏色",
"只比誰的線最長"
],
"hint": "想想小宇拿到獎的原因。",
"exp": "答案：不只比高度，也比穩定和造型。評分不只比高度，也比穩定和造型，小宇拿到最佳穩定獎。",
"passage": "pass-g4-08",
"passageOrder": 4,
"diff": 3,
"text": "這場比賽的評分標準是什麼？"
},
{
"id": "v5q070",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（風箏比賽）",
"q": "比賽中，小宇還做了什麼好事？",
"answer": "幫小妹妹撿回斷線的風箏",
"options": [
"把自己的風箏送給別人",
"教所有人綁尾巴",
"幫裁判記錄成績",
"借線給旁邊的選手",
"幫小妹妹撿回斷線的風箏",
"幫爸爸收拾野餐墊"
],
"hint": "回想他和旁邊小妹妹的事。",
"exp": "答案：幫小妹妹撿回斷線的風箏。小宇幫旁邊的小妹妹撿回她斷線的風箏。",
"passage": "pass-g4-08",
"passageOrder": 5,
"diff": 3,
"text": "比賽中，小宇還做了什麼好事？"
},
{
"id": "v5q071",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（教室的植物角）",
"q": "放完連假，植物角發生什麼事？",
"answer": "薄荷垂頭喪氣，番茄的土乾得裂開",
"options": [
"薄荷垂頭喪氣，番茄的土乾得裂開",
"植物全部被蟲吃光",
"黃金葛枯死了",
"有人把植物搬走了",
"番茄已經結果了",
"番茄的盆底積滿了水"
],
"hint": "想想三盆植物的狀況。",
"exp": "答案：薄荷垂頭喪氣，番茄的土乾得裂開。薄荷葉子垂頭喪氣，番茄土乾裂，只有黃金葛還好好的。",
"passage": "pass-g4-09",
"passageOrder": 1,
"diff": 2,
"text": "放完連假，植物角發生什麼事？"
},
{
"id": "v5q072",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "段落關係",
"unitId": "CHI-R-G4-02",
"tag": "國語・閱讀理解（教室的植物角）",
"q": "全班討論後，決定用什麼方法照顧植物？",
"answer": "做澆水輪值表，每天兩人負責",
"options": [
"只讓小珊一個人照顧",
"做澆水輪值表，每天兩人負責",
"把植物搬到老師辦公室",
"假日請警衛澆水",
"不再種植物了",
"買一台自動澆水器"
],
"hint": "回想分工的安排。",
"exp": "答案：做澆水輪值表，每天兩人負責。全班做澆水輪值表，每天兩個人負責，假日前一天特別澆足水。",
"passage": "pass-g4-09",
"passageOrder": 2,
"diff": 3,
"text": "全班討論後，決定用什麼方法照顧植物？"
},
{
"id": "v5q073",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（教室的植物角）",
"q": "輪值之後，又出現什麼問題？",
"answer": "有人澆太多積水，有人只噴葉子根喝不到水",
"options": [
"輪值的人忘記來學校",
"植物長得太高擋住黑板",
"有人澆太多積水，有人只噴葉子根喝不到水",
"澆水壺不見了",
"同學為了澆水吵架",
"植物被同學摘走了"
],
"hint": "想想澆水方法的差別。",
"exp": "答案：有人澆太多積水，有人只噴葉子根喝不到水。有人澆太多薄荷積水，有人只噴葉子，番茄的根喝不到水。",
"passage": "pass-g4-09",
"passageOrder": 3,
"diff": 4,
"text": "輪值之後，又出現什麼問題？"
},
{
"id": "v5q074",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（教室的植物角）",
"q": "小珊怎麼解決澆水方法不同的問題？",
"answer": "查資料，在每盆旁插小牌子寫明澆法",
"options": [
"規定每盆都澆一樣多",
"只澆薄荷，其他不管",
"請老師每天來澆",
"查資料，在每盆旁插小牌子寫明澆法",
"把三盆種在一起",
"把植物全部換成黃金葛"
],
"hint": "注意小牌子上的內容。",
"exp": "答案：查資料，在每盆旁插小牌子寫明澆法。小珊在每盆旁插小牌子：薄荷保持濕潤、番茄澆到盆底出水、黃金葛土乾再澆。",
"passage": "pass-g4-09",
"passageOrder": 4,
"diff": 3,
"text": "小珊怎麼解決澆水方法不同的問題？"
},
{
"id": "v5q075",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（教室的植物角）",
"q": "一個月後，植物角有什麼變化？",
"answer": "薄荷長新芽，番茄開小黃花",
"options": [
"植物全部枯死了",
"番茄長得比人高",
"黃金葛開花了",
"植物被移到操場",
"薄荷長新芽，番茄開小黃花",
"番茄結了很多紅果子"
],
"hint": "看故事後半段的成果。",
"exp": "答案：薄荷長新芽，番茄開小黃花。一個月後薄荷長出新芽，番茄開了小黃花。",
"passage": "pass-g4-09",
"passageOrder": 5,
"diff": 3,
"text": "一個月後，植物角有什麼變化？"
},
{
"id": "v5q076",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（山路上的路燈）",
"q": "里長伯為什麼決定申請路燈？",
"answer": "小路太暗，陳奶奶曾經跌倒",
"options": [
"小路太暗，陳奶奶曾經跌倒",
"居民要求辦夜市",
"公所主動要裝路燈",
"小路要拓寬成馬路",
"里長伯自己怕黑",
"路上常有野狗"
],
"hint": "想想散步老人的經驗。",
"exp": "答案：小路太暗，陳奶奶曾經跌倒。有一段路沒有路燈，天黑伸手不見五指，陳奶奶曾在那裡跌倒。",
"passage": "pass-g4-10",
"passageOrder": 1,
"diff": 2,
"text": "里長伯為什麼決定申請路燈？"
},
{
"id": "v5q077",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "段落關係",
"unitId": "CHI-R-G4-02",
"tag": "國語・閱讀理解（山路上的路燈）",
"q": "居民對裝路燈有什麼擔心？",
"answer": "燈光太亮影響睡眠，電費太貴",
"options": [
"路燈會引來蚊子",
"燈光太亮影響睡眠，電費太貴",
"施工會擋住家門",
"路燈太高不好看",
"裝了路燈小偷會來",
"施工會很吵"
],
"hint": "回想里長伯挨家挨戶問的結果。",
"exp": "答案：燈光太亮影響睡眠，電費太貴。有人擔心燈光太亮影響睡眠，有人怕電費太貴。",
"passage": "pass-g4-10",
"passageOrder": 2,
"diff": 3,
"text": "居民對裝路燈有什麼擔心？"
},
{
"id": "v5q078",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（山路上的路燈）",
"q": "申請時，里長伯特別註明什麼？",
"answer": "路燈裝在轉彎和階梯旁，燈罩朝下不直射窗戶",
"options": [
"路燈要越亮越好",
"每戶門口都要裝一盞",
"路燈裝在轉彎和階梯旁，燈罩朝下不直射窗戶",
"路燈整夜不能關",
"要用彩色的燈泡",
"路燈要裝在每棵樹上"
],
"hint": "想想怎麼回應居民的擔心。",
"exp": "答案：路燈裝在轉彎和階梯旁，燈罩朝下不直射窗戶。里長伯註明路燈裝在轉彎處和階梯旁，燈罩朝下，不直射住家窗戶。",
"passage": "pass-g4-10",
"passageOrder": 3,
"diff": 4,
"text": "申請時，里長伯特別註明什麼？"
},
{
"id": "v5q079",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（山路上的路燈）",
"q": "施工那天，居民一起做了什麼？",
"answer": "清理路旁雜草，讓工程車能開進來",
"options": [
"幫忙挖路燈的地基",
"煮飯請工人吃",
"把路燈搬上山",
"清理路旁雜草，讓工程車能開進來",
"在路邊種花",
"幫忙油漆路燈桿"
],
"hint": "注意居民合作的事。",
"exp": "答案：清理路旁雜草，讓工程車能開進來。居民一起清理路旁雜草，讓工程車能開進來施工。",
"passage": "pass-g4-10",
"passageOrder": 4,
"diff": 3,
"text": "施工那天，居民一起做了什麼？"
},
{
"id": "v5q080",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（山路上的路燈）",
"q": "路燈桿上貼了什麼？為什麼？",
"answer": "報修電話，燈不亮時可以通報",
"options": [
"里長伯的照片",
"散步路線圖",
"禁止停車的標誌",
"陳奶奶的感謝信",
"報修電話，燈不亮時可以通報",
"活動海報"
],
"hint": "看故事結尾的安排。",
"exp": "答案：報修電話，燈不亮時可以通報。里長伯貼了報修電話，請大家發現燈不亮就打電話通報。",
"passage": "pass-g4-10",
"passageOrder": 5,
"diff": 3,
"text": "路燈桿上貼了什麼？為什麼？"
},
{
"id": "v5q191",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「一目十行」的意思是什麼？",
"answer": "看書速度很快",
"options": [
"看書速度很快",
"眼睛很大",
"排隊很整齊",
"走路很慢",
"記性很好",
"寫字很漂亮"
],
"hint": "想成語背後的故事。",
"exp": "答案：看書速度很快。「一目十行」是看書速度很快。",
"diff": 1,
"text": "成語「一目十行」的意思是什麼？"
},
{
"id": "v5q192",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「亡羊補牢」的意思是什麼？",
"answer": "出錯後及時補救",
"options": [
"把羊關好",
"出錯後及時補救",
"丟了東西很傷心",
"修理房子",
"養羊的方法",
"羊跑得很快"
],
"hint": "想成語背後的故事。",
"exp": "答案：出錯後及時補救。「亡羊補牢」是出錯後及時補救。",
"diff": 2,
"text": "成語「亡羊補牢」的意思是什麼？"
},
{
"id": "v5q193",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「守株待兔」的意思是什麼？",
"answer": "不努力，只想等好運",
"options": [
"守護大樹",
"抓兔子的方法",
"不努力，只想等好運",
"耐心等待朋友",
"在樹下休息",
"跑得像兔子一樣快"
],
"hint": "想成語背後的故事。",
"exp": "答案：不努力，只想等好運。「守株待兔」是不努力，只想等好運。",
"diff": 1,
"text": "成語「守株待兔」的意思是什麼？"
},
{
"id": "v5q194",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「畫蛇添足」的意思是什麼？",
"answer": "多做沒必要的事，反而壞事",
"options": [
"畫畫很厲害",
"蛇有腳",
"仔細檢查",
"多做沒必要的事，反而壞事",
"動作很快",
"畫得很像真的"
],
"hint": "想成語背後的故事。",
"exp": "答案：多做沒必要的事，反而壞事。「畫蛇添足」是多做沒必要的事，反而壞事。",
"diff": 2,
"text": "成語「畫蛇添足」的意思是什麼？"
},
{
"id": "v5q195",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「井底之蛙」的意思是什麼？",
"answer": "見識很少的人",
"options": [
"住在井裡的青蛙",
"很會跳的人",
"喜歡水的動物",
"眼睛很大",
"見識很少的人",
"很會游泳的人"
],
"hint": "想成語背後的故事。",
"exp": "答案：見識很少的人。「井底之蛙」是見識很少的人。",
"diff": 1,
"text": "成語「井底之蛙」的意思是什麼？"
},
{
"id": "v5q196",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「對牛彈琴」的意思是什麼？",
"answer": "對不懂的人講道理，白費力氣",
"options": [
"對不懂的人講道理，白費力氣",
"音樂很好聽",
"喜歡動物",
"彈琴的方法",
"牛很聰明",
"牛喜歡聽音樂"
],
"hint": "想成語背後的故事。",
"exp": "答案：對不懂的人講道理，白費力氣。「對牛彈琴」是對不懂的人講道理，白費力氣。",
"diff": 2,
"text": "成語「對牛彈琴」的意思是什麼？"
},
{
"id": "v5q197",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「狐假虎威」的意思是什麼？",
"answer": "借別人的威勢嚇人",
"options": [
"狐狸很勇敢",
"借別人的威勢嚇人",
"老虎很溫柔",
"動物做朋友",
"跑得很快",
"狐狸跟老虎賽跑"
],
"hint": "想成語背後的故事。",
"exp": "答案：借別人的威勢嚇人。「狐假虎威」是借別人的威勢嚇人。",
"diff": 1,
"text": "成語「狐假虎威」的意思是什麼？"
},
{
"id": "v5q198",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「半途而廢」的意思是什麼？",
"answer": "事情做一半就放棄",
"options": [
"走路走到一半",
"事情做得很好",
"事情做一半就放棄",
"休息一下再做",
"速度很慢",
"一直做到完成"
],
"hint": "想成語背後的故事。",
"exp": "答案：事情做一半就放棄。「半途而廢」是事情做一半就放棄。",
"diff": 2,
"text": "成語「半途而廢」的意思是什麼？"
},
{
"id": "v5q199",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「專心致志」的意思是什麼？",
"answer": "非常專心",
"options": [
"心裡想很多事",
"動作很快",
"記性很好",
"非常專心",
"很有禮貌",
"很容易分心"
],
"hint": "想成語背後的故事。",
"exp": "答案：非常專心。「專心致志」是非常專心。",
"diff": 3,
"text": "成語「專心致志」的意思是什麼？"
},
{
"id": "v5q200",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「三心二意」的意思是什麼？",
"answer": "拿不定主意",
"options": [
"有三顆心",
"想法很多變專心",
"做事很快",
"朋友很多",
"拿不定主意",
"心地很善良"
],
"hint": "想成語背後的故事。",
"exp": "答案：拿不定主意。「三心二意」是拿不定主意。",
"diff": 3,
"text": "成語「三心二意」的意思是什麼？"
},
{
"id": "v5q201",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「自相矛盾」的意思是什麼？",
"answer": "說的話前後衝突",
"options": [
"說的話前後衝突",
"自己跟自己打架",
"賣武器的人",
"很勇敢",
"想法很多",
"很會做生意"
],
"hint": "想成語背後的故事。",
"exp": "答案：說的話前後衝突。「自相矛盾」是說的話前後衝突。",
"diff": 3,
"text": "成語「自相矛盾」的意思是什麼？"
},
{
"id": "v5q202",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「掩耳盜鈴」的意思是什麼？",
"answer": "自己騙自己",
"options": [
"偷鈴鐺的方法",
"自己騙自己",
"聽力不好",
"動作很輕",
"怕吵的人",
"鈴鐺很好聽"
],
"hint": "想成語背後的故事。",
"exp": "答案：自己騙自己。「掩耳盜鈴」是自己騙自己。",
"diff": 3,
"text": "成語「掩耳盜鈴」的意思是什麼？"
},
{
"id": "v5q203",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「杯弓蛇影」的意思是什麼？",
"answer": "疑神疑鬼，自己嚇自己",
"options": [
"杯子裡有蛇",
"弓箭很厲害",
"疑神疑鬼，自己嚇自己",
"喜歡喝水",
"眼睛不好",
"杯子裡有弓"
],
"hint": "想成語背後的故事。",
"exp": "答案：疑神疑鬼，自己嚇自己。「杯弓蛇影」是疑神疑鬼，自己嚇自己。",
"diff": 3,
"text": "成語「杯弓蛇影」的意思是什麼？"
},
{
"id": "v5q204",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「胸有成竹」的意思是什麼？",
"answer": "做事前已有把握",
"options": [
"胸口有竹子",
"畫竹子很厲害",
"身體很好",
"做事前已有把握",
"想法很多",
"喜歡吃竹筍"
],
"hint": "想成語背後的故事。",
"exp": "答案：做事前已有把握。「胸有成竹」是做事前已有把握。",
"diff": 3,
"text": "成語「胸有成竹」的意思是什麼？"
},
{
"id": "v5q205",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「聞雞起舞」的意思是什麼？",
"answer": "勤奮努力練習",
"options": [
"聽到雞叫跳舞",
"喜歡音樂",
"早起散步",
"動作很快",
"勤奮努力練習",
"喜歡養雞"
],
"hint": "想成語背後的故事。",
"exp": "答案：勤奮努力練習。「聞雞起舞」是勤奮努力練習。",
"diff": 3,
"text": "成語「聞雞起舞」的意思是什麼？"
},
{
"id": "v5q206",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「破釜沉舟」的意思是什麼？",
"answer": "下定決心，不留退路",
"options": [
"下定決心，不留退路",
"打破鍋子",
"坐船旅行",
"做事小心",
"力氣很大",
"船開得很快"
],
"hint": "想成語背後的故事。",
"exp": "答案：下定決心，不留退路。「破釜沉舟」是下定決心，不留退路。",
"diff": 3,
"text": "成語「破釜沉舟」的意思是什麼？"
},
{
"id": "v5q207",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「臥薪嘗膽」的意思是什麼？",
"answer": "忍受辛苦，努力報仇雪恨",
"options": [
"睡在柴上",
"忍受辛苦，努力報仇雪恨",
"吃苦瓜",
"身體不好",
"喜歡睡覺",
"嘗試新食物"
],
"hint": "想成語背後的故事。",
"exp": "答案：忍受辛苦，努力報仇雪恨。「臥薪嘗膽」是忍受辛苦，努力報仇雪恨。",
"diff": 4,
"text": "成語「臥薪嘗膽」的意思是什麼？"
},
{
"id": "v5q208",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「紙上談兵」的意思是什麼？",
"answer": "只會空談，不會實做",
"options": [
"在紙上寫字",
"兵法很厲害",
"只會空談，不會實做",
"喜歡讀書",
"說話很多",
"很會打仗"
],
"hint": "想成語背後的故事。",
"exp": "答案：只會空談，不會實做。「紙上談兵」是只會空談，不會實做。",
"diff": 5,
"text": "成語「紙上談兵」的意思是什麼？"
},
{
"id": "v5q209",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「刻舟求劍」的意思是什麼？",
"answer": "不懂變通，死守舊方法",
"options": [
"在船上刻字",
"找寶劍的方法",
"游泳很厲害",
"不懂變通，死守舊方法",
"記性很好",
"很會雕刻"
],
"hint": "想成語背後的故事。",
"exp": "答案：不懂變通，死守舊方法。「刻舟求劍」是不懂變通，死守舊方法。",
"diff": 4,
"text": "成語「刻舟求劍」的意思是什麼？"
},
{
"id": "v5q210",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「買櫝還珠」的意思是什麼？",
"answer": "只看外表，不識真正的價值",
"options": [
"買盒子送珍珠",
"很有錢",
"喜歡珠寶",
"做生意的方法",
"只看外表，不識真正的價值",
"珍珠很便宜"
],
"hint": "想成語背後的故事。",
"exp": "答案：只看外表，不識真正的價值。「買櫝還珠」是只看外表，不識真正的價值。",
"diff": 5,
"text": "成語「買櫝還珠」的意思是什麼？"
},
{
"id": "v5q211",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「朝三暮四」的意思是什麼？",
"answer": "反覆無常，常常改變",
"options": [
"反覆無常，常常改變",
"早上三個晚上四個",
"數字很多",
"每天都很忙",
"起得很早",
"每天早睡早起"
],
"hint": "想成語背後的故事。",
"exp": "答案：反覆無常，常常改變。「朝三暮四」是反覆無常，常常改變。",
"diff": 4,
"text": "成語「朝三暮四」的意思是什麼？"
},
{
"id": "v5q212",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「望梅止渴」的意思是什麼？",
"answer": "用想像安慰自己",
"options": [
"看梅子不渴",
"用想像安慰自己",
"喜歡吃梅子",
"走路很累",
"眼睛很好",
"梅子很酸"
],
"hint": "想成語背後的故事。",
"exp": "答案：用想像安慰自己。「望梅止渴」是用想像安慰自己。",
"diff": 5,
"text": "成語「望梅止渴」的意思是什麼？"
},
{
"id": "v5q213",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「滴水穿石」的意思是什麼？",
"answer": "堅持努力，終能成功",
"options": [
"水滴很大",
"石頭很軟",
"堅持努力，終能成功",
"下雨很多",
"力氣很大",
"石頭會漏水"
],
"hint": "想成語背後的故事。",
"exp": "答案：堅持努力，終能成功。「滴水穿石」是堅持努力，終能成功。",
"diff": 4,
"text": "成語「滴水穿石」的意思是什麼？"
},
{
"id": "v5q214",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「他大約三十歲左右。」的毛病是什麼？",
"answer": "意思重複",
"options": [
"詞序錯誤",
"搭配不當",
"成分殘缺",
"意思重複",
"前後矛盾",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：意思重複。毛病是意思重複，應改為「他大約三十歲。」。",
"diff": 1,
"text": "句子「他大約三十歲左右。」的毛病是什麼？"
},
{
"id": "v5q215",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「我把功課寫完了作業。」的毛病是什麼？",
"answer": "意思重複",
"options": [
"詞序錯誤",
"搭配不當",
"成分殘缺",
"前後矛盾",
"意思重複",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：意思重複。毛病是意思重複，應改為「我把功課寫完了。」。",
"diff": 2,
"text": "句子「我把功課寫完了作業。」的毛病是什麼？"
},
{
"id": "v5q216",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「這本書的內容很豐富多彩的內容。」的毛病是什麼？",
"answer": "意思重複",
"options": [
"意思重複",
"詞序錯誤",
"搭配不當",
"成分殘缺",
"前後矛盾",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：意思重複。毛病是意思重複，應改為「這本書的內容很豐富。」。",
"diff": 1,
"text": "句子「這本書的內容很豐富多彩的內容。」的毛病是什麼？"
},
{
"id": "v5q217",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「他不但會游泳，而且還會游泳。」的毛病是什麼？",
"answer": "意思重複",
"options": [
"詞序錯誤",
"意思重複",
"搭配不當",
"成分殘缺",
"前後矛盾",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：意思重複。毛病是意思重複，應改為「他不但會游泳，而且會潛水。」。",
"diff": 2,
"text": "句子「他不但會游泳，而且還會游泳。」的毛病是什麼？"
},
{
"id": "v5q218",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「我們要愛護保護環境。」的毛病是什麼？",
"answer": "意思重複",
"options": [
"詞序錯誤",
"搭配不當",
"意思重複",
"成分殘缺",
"前後矛盾",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：意思重複。毛病是意思重複，應改為「我們要保護環境。」。",
"diff": 1,
"text": "句子「我們要愛護保護環境。」的毛病是什麼？"
},
{
"id": "v5q219",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「被老師批評了小明。」的毛病是什麼？",
"answer": "詞序錯誤",
"options": [
"意思重複",
"搭配不當",
"成分殘缺",
"詞序錯誤",
"前後矛盾",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：詞序錯誤。毛病是詞序錯誤，應改為「小明被老師批評了。」。",
"diff": 2,
"text": "句子「被老師批評了小明。」的毛病是什麼？"
},
{
"id": "v5q220",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「我昨天去看了電影和朋友。」的毛病是什麼？",
"answer": "詞序錯誤",
"options": [
"意思重複",
"搭配不當",
"成分殘缺",
"前後矛盾",
"詞序錯誤",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：詞序錯誤。毛病是詞序錯誤，應改為「我昨天和朋友去看了電影。」。",
"diff": 1,
"text": "句子「我昨天去看了電影和朋友。」的毛病是什麼？"
},
{
"id": "v5q221",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「他把書放在桌子上小心地。」的毛病是什麼？",
"answer": "詞序錯誤",
"options": [
"詞序錯誤",
"意思重複",
"搭配不當",
"成分殘缺",
"前後矛盾",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：詞序錯誤。毛病是詞序錯誤，應改為「他小心地把書放在桌子上。」。",
"diff": 2,
"text": "句子「他把書放在桌子上小心地。」的毛病是什麼？"
},
{
"id": "v5q222",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「媽媽買了水果給我很多。」的毛病是什麼？",
"answer": "詞序錯誤",
"options": [
"意思重複",
"詞序錯誤",
"搭配不當",
"成分殘缺",
"前後矛盾",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：詞序錯誤。毛病是詞序錯誤，應改為「媽媽買了很多水果給我。」。",
"diff": 3,
"text": "句子「媽媽買了水果給我很多。」的毛病是什麼？"
},
{
"id": "v5q223",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「這件衣服的顏色很好看極了。」的毛病是什麼？",
"answer": "詞序錯誤",
"options": [
"意思重複",
"搭配不當",
"詞序錯誤",
"成分殘缺",
"前後矛盾",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：詞序錯誤。毛病是詞序錯誤，應改為「這件衣服的顏色好看極了。」。",
"diff": 3,
"text": "句子「這件衣服的顏色很好看極了。」的毛病是什麼？"
},
{
"id": "v5q224",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「他的成績提高了學習方法。」的毛病是什麼？",
"answer": "搭配不當",
"options": [
"意思重複",
"詞序錯誤",
"成分殘缺",
"搭配不當",
"前後矛盾",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：搭配不當。毛病是搭配不當，應改為「他改進了學習方法，成績提高了。」。",
"diff": 3,
"text": "句子「他的成績提高了學習方法。」的毛病是什麼？"
},
{
"id": "v5q225",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「我們要培養良好的習慣和態度認真。」的毛病是什麼？",
"answer": "搭配不當",
"options": [
"意思重複",
"詞序錯誤",
"成分殘缺",
"前後矛盾",
"搭配不當",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：搭配不當。毛病是搭配不當，應改為「我們要培養良好的習慣和認真的態度。」。",
"diff": 3,
"text": "句子「我們要培養良好的習慣和態度認真。」的毛病是什麼？"
},
{
"id": "v5q226",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「這首歌的旋律很優美動聽的聲音。」的毛病是什麼？",
"answer": "搭配不當",
"options": [
"搭配不當",
"意思重複",
"詞序錯誤",
"成分殘缺",
"前後矛盾",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：搭配不當。毛病是搭配不當，應改為「這首歌的旋律很優美動聽。」。",
"diff": 3,
"text": "句子「這首歌的旋律很優美動聽的聲音。」的毛病是什麼？"
},
{
"id": "v5q227",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「他做事的態度很認真負責的。」的毛病是什麼？",
"answer": "搭配不當",
"options": [
"意思重複",
"搭配不當",
"詞序錯誤",
"成分殘缺",
"前後矛盾",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：搭配不當。毛病是搭配不當，應改為「他做事的態度很認真負責。」。",
"diff": 3,
"text": "句子「他做事的態度很認真負責的。」的毛病是什麼？"
},
{
"id": "v5q228",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「春天來了，花兒開了笑臉。」的毛病是什麼？",
"answer": "搭配不當",
"options": [
"意思重複",
"詞序錯誤",
"搭配不當",
"成分殘缺",
"前後矛盾",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：搭配不當。毛病是搭配不當，應改為「春天來了，花兒綻開笑臉。」。",
"diff": 3,
"text": "句子「春天來了，花兒開了笑臉。」的毛病是什麼？"
},
{
"id": "v5q229",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「經過努力，使他的成績進步了。」的毛病是什麼？",
"answer": "成分殘缺",
"options": [
"意思重複",
"詞序錯誤",
"搭配不當",
"成分殘缺",
"前後矛盾",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：成分殘缺。毛病是成分殘缺，應改為「經過努力，他的成績進步了。」。",
"diff": 3,
"text": "句子「經過努力，使他的成績進步了。」的毛病是什麼？"
},
{
"id": "v5q230",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「看了這本書，讓我學到很多。」的毛病是什麼？",
"answer": "成分殘缺",
"options": [
"意思重複",
"詞序錯誤",
"搭配不當",
"前後矛盾",
"成分殘缺",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：成分殘缺。毛病是成分殘缺，應改為「看了這本書，我學到很多。」。",
"diff": 4,
"text": "句子「看了這本書，讓我學到很多。」的毛病是什麼？"
},
{
"id": "v5q231",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「因為下雨，所以比賽取消的原因。」的毛病是什麼？",
"answer": "成分殘缺",
"options": [
"成分殘缺",
"意思重複",
"詞序錯誤",
"搭配不當",
"前後矛盾",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：成分殘缺。毛病是成分殘缺，應改為「因為下雨，所以比賽取消了。」。",
"diff": 5,
"text": "句子「因為下雨，所以比賽取消的原因。」的毛病是什麼？"
},
{
"id": "v5q232",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「在老師的幫助下，解決了問題。」的毛病是什麼？",
"answer": "成分殘缺",
"options": [
"意思重複",
"成分殘缺",
"詞序錯誤",
"搭配不當",
"前後矛盾",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：成分殘缺。毛病是成分殘缺，應改為「在老師的幫助下，我們解決了問題。」。",
"diff": 4,
"text": "句子「在老師的幫助下，解決了問題。」的毛病是什麼？"
},
{
"id": "v5q233",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「通過這次活動，增強了團隊精神。」的毛病是什麼？",
"answer": "成分殘缺",
"options": [
"意思重複",
"詞序錯誤",
"成分殘缺",
"搭配不當",
"前後矛盾",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：成分殘缺。毛病是成分殘缺，應改為「通過這次活動，我們增強了團隊精神。」。",
"diff": 5,
"text": "句子「通過這次活動，增強了團隊精神。」的毛病是什麼？"
},
{
"id": "v5q234",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「他雖然很努力，但是成績很好。」的毛病是什麼？",
"answer": "前後矛盾",
"options": [
"意思重複",
"詞序錯誤",
"搭配不當",
"前後矛盾",
"成分殘缺",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：前後矛盾。毛病是前後矛盾，應改為「他很努力，所以成績很好。」。",
"diff": 4,
"text": "句子「他雖然很努力，但是成績很好。」的毛病是什麼？"
},
{
"id": "v5q235",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「這件衣服又便宜又貴。」的毛病是什麼？",
"answer": "前後矛盾",
"options": [
"意思重複",
"詞序錯誤",
"搭配不當",
"成分殘缺",
"前後矛盾",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：前後矛盾。毛病是前後矛盾，應改為「這件衣服很便宜。」。",
"diff": 5,
"text": "句子「這件衣服又便宜又貴。」的毛病是什麼？"
},
{
"id": "v5q236",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "句子「他差不多全部都做完了所有題目。」的毛病是什麼？",
"answer": "意思重複",
"options": [
"意思重複",
"詞序錯誤",
"搭配不當",
"成分殘缺",
"前後矛盾",
"標點錯誤"
],
"hint": "讀一遍，找不通順處。",
"exp": "答案：意思重複。毛病是意思重複，應改為「他差不多把題目都做完了。」。",
"diff": 4,
"text": "句子「他差不多全部都做完了所有題目。」的毛病是什麼？"
},
{
"id": "v5q237",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「月亮像一面明亮的鏡子，掛在夜空。」把什麼比作什麼？",
"answer": "把月亮比作鏡子",
"options": [
"把月亮比作盤子",
"把月亮比作鏡子",
"把月亮比作燈籠",
"把月亮比作船",
"把月亮比作眼睛",
"把鏡子比作月亮"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把月亮比作鏡子。本體是月亮，喻體是鏡子。",
"diff": 1,
"text": "句子「月亮像一面明亮的鏡子，掛在夜空。」把什麼比作什麼？"
},
{
"id": "v5q238",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「她的笑容像春天的花一樣燦爛。」把什麼比作什麼？",
"answer": "把笑容比作春天的花",
"options": [
"把笑容比作太陽",
"把笑容比作星星",
"把笑容比作春天的花",
"把笑容比作微風",
"把笑容比作彩虹",
"把春天的花比作笑容"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把笑容比作春天的花。本體是笑容，喻體是春天的花。",
"diff": 2,
"text": "句子「她的笑容像春天的花一樣燦爛。」把什麼比作什麼？"
},
{
"id": "v5q239",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「時間像流水，一去不回頭。」把什麼比作什麼？",
"answer": "把時間比作流水",
"options": [
"把時間比作飛鳥",
"把時間比作雲朵",
"把時間比作沙子",
"把時間比作流水",
"把時間比作風",
"把流水比作時間"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把時間比作流水。本體是時間，喻體是流水。",
"diff": 1,
"text": "句子「時間像流水，一去不回頭。」把什麼比作什麼？"
},
{
"id": "v5q240",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「老師像園丁，細心照顧我們。」把什麼比作什麼？",
"answer": "把老師比作園丁",
"options": [
"把老師比作船長",
"把老師比作醫生",
"把老師比作農夫",
"把老師比作工匠",
"把老師比作園丁",
"把園丁比作老師"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把老師比作園丁。本體是老師，喻體是園丁。",
"diff": 2,
"text": "句子「老師像園丁，細心照顧我們。」把什麼比作什麼？"
},
{
"id": "v5q241",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「書本像鑰匙，開啟知識的大門。」把什麼比作什麼？",
"answer": "把書本比作鑰匙",
"options": [
"把書本比作鑰匙",
"把書本比作地圖",
"把書本比作燈塔",
"把書本比作梯子",
"把書本比作窗戶",
"把鑰匙比作書本"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把書本比作鑰匙。本體是書本，喻體是鑰匙。",
"diff": 1,
"text": "句子「書本像鑰匙，開啟知識的大門。」把什麼比作什麼？"
},
{
"id": "v5q242",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「星星像鑽石，在夜空閃閃發光。」把什麼比作什麼？",
"answer": "把星星比作鑽石",
"options": [
"把星星比作珍珠",
"把星星比作鑽石",
"把星星比作燈火",
"把星星比作螢火蟲",
"把星星比作眼睛",
"把鑽石比作星星"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把星星比作鑽石。本體是星星，喻體是鑽石。",
"diff": 2,
"text": "句子「星星像鑽石，在夜空閃閃發光。」把什麼比作什麼？"
},
{
"id": "v5q243",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「他的聲音像洪鐘一樣響亮。」把什麼比作什麼？",
"answer": "把聲音比作洪鐘",
"options": [
"把聲音比作雷聲",
"把聲音比作鼓聲",
"把聲音比作洪鐘",
"把聲音比作喇叭",
"把聲音比作瀑布",
"把洪鐘比作聲音"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把聲音比作洪鐘。本體是聲音，喻體是洪鐘。",
"diff": 1,
"text": "句子「他的聲音像洪鐘一樣響亮。」把什麼比作什麼？"
},
{
"id": "v5q244",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「雲朵像棉花糖，軟軟地飄著。」把什麼比作什麼？",
"answer": "把雲朵比作棉花糖",
"options": [
"把雲朵比作羊毛",
"把雲朵比作雪花",
"把雲朵比作羽毛",
"把雲朵比作棉花糖",
"把雲朵比作泡沫",
"把棉花糖比作雲朵"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把雲朵比作棉花糖。本體是雲朵，喻體是棉花糖。",
"diff": 2,
"text": "句子「雲朵像棉花糖，軟軟地飄著。」把什麼比作什麼？"
},
{
"id": "v5q245",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「母愛像溫暖的陽光，照亮我的心。」把什麼比作什麼？",
"answer": "把母愛比作陽光",
"options": [
"把母愛比作微風",
"把母愛比作燈光",
"把母愛比作火爐",
"把母愛比作春雨",
"把母愛比作陽光",
"把陽光比作母愛"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把母愛比作陽光。本體是母愛，喻體是陽光。",
"diff": 3,
"text": "句子「母愛像溫暖的陽光，照亮我的心。」把什麼比作什麼？"
},
{
"id": "v5q246",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「他的眼睛像星星一樣明亮。」把什麼比作什麼？",
"answer": "把眼睛比作星星",
"options": [
"把眼睛比作星星",
"把眼睛比作寶石",
"把眼睛比作燈火",
"把眼睛比作月亮",
"把眼睛比作珍珠",
"把星星比作眼睛"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把眼睛比作星星。本體是眼睛，喻體是星星。",
"diff": 3,
"text": "句子「他的眼睛像星星一樣明亮。」把什麼比作什麼？"
},
{
"id": "v5q247",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「瀑布像一條白色的緞帶，從山上垂下。」把什麼比作什麼？",
"answer": "把瀑布比作緞帶",
"options": [
"把瀑布比作長髮",
"把瀑布比作緞帶",
"把瀑布比作彩虹",
"把瀑布比作河流",
"把瀑布比作簾子",
"把緞帶比作瀑布"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把瀑布比作緞帶。本體是瀑布，喻體是緞帶。",
"diff": 3,
"text": "句子「瀑布像一條白色的緞帶，從山上垂下。」把什麼比作什麼？"
},
{
"id": "v5q248",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「童年像一首歌，充滿歡笑。」把什麼比作什麼？",
"answer": "把童年比作一首歌",
"options": [
"把童年比作一幅畫",
"把童年比作一場夢",
"把童年比作一首歌",
"把童年比作一本書",
"把童年比作一條河",
"把一首歌比作童年"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把童年比作一首歌。本體是童年，喻體是一首歌。",
"diff": 3,
"text": "句子「童年像一首歌，充滿歡笑。」把什麼比作什麼？"
},
{
"id": "v5q249",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「他的心像冰一樣冷漠。」把什麼比作什麼？",
"answer": "把心比作冰",
"options": [
"把心比作石頭",
"把心比作鐵",
"把心比作雪",
"把心比作冰",
"把心比作玻璃",
"把冰比作心"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把心比作冰。本體是心，喻體是冰。",
"diff": 3,
"text": "句子「他的心像冰一樣冷漠。」把什麼比作什麼？"
},
{
"id": "v5q250",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「知識像海洋，廣闊無邊。」把什麼比作什麼？",
"answer": "把知識比作海洋",
"options": [
"把知識比作天空",
"把知識比作森林",
"把知識比作沙漠",
"把知識比作高山",
"把知識比作海洋",
"把海洋比作知識"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把知識比作海洋。本體是知識，喻體是海洋。",
"diff": 3,
"text": "句子「知識像海洋，廣闊無邊。」把什麼比作什麼？"
},
{
"id": "v5q251",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「她的頭髮像瀑布一樣垂下來。」把什麼比作什麼？",
"answer": "把頭髮比作瀑布",
"options": [
"把頭髮比作瀑布",
"把頭髮比作緞帶",
"把頭髮比作長河",
"把頭髮比作簾子",
"把頭髮比作柳條",
"把瀑布比作頭髮"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把頭髮比作瀑布。本體是頭髮，喻體是瀑布。",
"diff": 3,
"text": "句子「她的頭髮像瀑布一樣垂下來。」把什麼比作什麼？"
},
{
"id": "v5q252",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「友誼像橋梁，連接彼此的心。」把什麼比作什麼？",
"answer": "把友誼比作橋梁",
"options": [
"把友誼比作道路",
"把友誼比作橋梁",
"把友誼比作燈塔",
"把友誼比作繩子",
"把友誼比作窗戶",
"把橋梁比作友誼"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把友誼比作橋梁。本體是友誼，喻體是橋梁。",
"diff": 3,
"text": "句子「友誼像橋梁，連接彼此的心。」把什麼比作什麼？"
},
{
"id": "v5q253",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「他的笑聲像銀鈴一樣清脆。」把什麼比作什麼？",
"answer": "把笑聲比作銀鈴",
"options": [
"把笑聲比作鳥鳴",
"把笑聲比作泉水",
"把笑聲比作銀鈴",
"把笑聲比作風鈴",
"把笑聲比作歌聲",
"把銀鈴比作笑聲"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把笑聲比作銀鈴。本體是笑聲，喻體是銀鈴。",
"diff": 4,
"text": "句子「他的笑聲像銀鈴一樣清脆。」把什麼比作什麼？"
},
{
"id": "v5q254",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「大地像母親，養育萬物。」把什麼比作什麼？",
"answer": "把大地比作母親",
"options": [
"把大地比作搖籃",
"把大地比作懷抱",
"把大地比作花園",
"把大地比作母親",
"把大地比作港灣",
"把母親比作大地"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把大地比作母親。本體是大地，喻體是母親。",
"diff": 5,
"text": "句子「大地像母親，養育萬物。」把什麼比作什麼？"
},
{
"id": "v5q255",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「她的臉像蘋果一樣紅潤。」把什麼比作什麼？",
"answer": "把臉比作蘋果",
"options": [
"把臉比作桃花",
"把臉比作晚霞",
"把臉比作燈籠",
"把臉比作草莓",
"把臉比作蘋果",
"把蘋果比作臉"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把臉比作蘋果。本體是臉，喻體是蘋果。",
"diff": 4,
"text": "句子「她的臉像蘋果一樣紅潤。」把什麼比作什麼？"
},
{
"id": "v5q256",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「學習像爬山，要一步一步往上。」把什麼比作什麼？",
"answer": "把學習比作爬山",
"options": [
"把學習比作爬山",
"把學習比作游泳",
"把學習比作跑步",
"把學習比作划船",
"把學習比作耕田",
"把爬山比作學習"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把學習比作爬山。本體是學習，喻體是爬山。",
"diff": 5,
"text": "句子「學習像爬山，要一步一步往上。」把什麼比作什麼？"
},
{
"id": "v5q257",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「他的意志像鋼鐵一樣堅強。」把什麼比作什麼？",
"answer": "把意志比作鋼鐵",
"options": [
"把意志比作岩石",
"把意志比作鋼鐵",
"把意志比作大樹",
"把意志比作城牆",
"把意志比作冰山",
"把鋼鐵比作意志"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把意志比作鋼鐵。本體是意志，喻體是鋼鐵。",
"diff": 4,
"text": "句子「他的意志像鋼鐵一樣堅強。」把什麼比作什麼？"
},
{
"id": "v5q258",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「春雨像牛毛一樣細密。」把什麼比作什麼？",
"answer": "把春雨比作牛毛",
"options": [
"把春雨比作絲線",
"把春雨比作霧氣",
"把春雨比作牛毛",
"把春雨比作花瓣",
"把春雨比作雪花",
"把牛毛比作春雨"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把春雨比作牛毛。本體是春雨，喻體是牛毛。",
"diff": 5,
"text": "句子「春雨像牛毛一樣細密。」把什麼比作什麼？"
},
{
"id": "v5q259",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "句子「她的歌聲像黃鶯一樣動聽。」把什麼比作什麼？",
"answer": "把歌聲比作黃鶯",
"options": [
"把歌聲比作泉水",
"把歌聲比作微風",
"把歌聲比作銀鈴",
"把歌聲比作黃鶯",
"把歌聲比作琴聲",
"把黃鶯比作歌聲"
],
"hint": "找「像」前後的詞。",
"exp": "答案：把歌聲比作黃鶯。本體是歌聲，喻體是黃鶯。",
"diff": 4,
"text": "句子「她的歌聲像黃鶯一樣動聽。」把什麼比作什麼？"
},
{
"id": "v5q260",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把小草當作人來寫（擬人）？",
"answer": "小草探出頭來向春天打招呼。",
"options": [
"小草在那裡，看起來很安靜。",
"小草的樣子很特別，顏色也很漂亮。",
"風兒比小草還要大很多。",
"小草像一幅畫一樣美麗。",
"小草探出頭來向春天打招呼。",
"我在書上讀到關於小草的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：小草探出頭來向春天打招呼。。「小草探出頭來向春天打招呼。」把小草當作人來寫，是擬人。",
"diff": 1,
"text": "下列哪一句把小草當作人來寫（擬人）？"
},
{
"id": "v5q261",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把風兒當作人來寫（擬人）？",
"answer": "風兒輕輕撫摸我的臉頰。",
"options": [
"風兒輕輕撫摸我的臉頰。",
"風兒在那裡，看起來很安靜。",
"風兒的樣子很特別，顏色也很漂亮。",
"太陽比風兒還要大很多。",
"風兒像一幅畫一樣美麗。",
"我在書上讀到關於風兒的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：風兒輕輕撫摸我的臉頰。。「風兒輕輕撫摸我的臉頰。」把風兒當作人來寫，是擬人。",
"diff": 2,
"text": "下列哪一句把風兒當作人來寫（擬人）？"
},
{
"id": "v5q262",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把太陽當作人來寫（擬人）？",
"answer": "太陽笑著從山後升起。",
"options": [
"太陽在那裡，看起來很安靜。",
"太陽笑著從山後升起。",
"太陽的樣子很特別，顏色也很漂亮。",
"月亮比太陽還要大很多。",
"太陽像一幅畫一樣美麗。",
"我在書上讀到關於太陽的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：太陽笑著從山後升起。。「太陽笑著從山後升起。」把太陽當作人來寫，是擬人。",
"diff": 1,
"text": "下列哪一句把太陽當作人來寫（擬人）？"
},
{
"id": "v5q263",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把月亮當作人來寫（擬人）？",
"answer": "月亮躲進雲朵的懷抱裡。",
"options": [
"月亮在那裡，看起來很安靜。",
"月亮的樣子很特別，顏色也很漂亮。",
"月亮躲進雲朵的懷抱裡。",
"小溪比月亮還要大很多。",
"月亮像一幅畫一樣美麗。",
"我在書上讀到關於月亮的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：月亮躲進雲朵的懷抱裡。。「月亮躲進雲朵的懷抱裡。」把月亮當作人來寫，是擬人。",
"diff": 2,
"text": "下列哪一句把月亮當作人來寫（擬人）？"
},
{
"id": "v5q264",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把小溪當作人來寫（擬人）？",
"answer": "小溪唱著歌流向遠方。",
"options": [
"小溪在那裡，看起來很安靜。",
"小溪的樣子很特別，顏色也很漂亮。",
"大樹比小溪還要大很多。",
"小溪唱著歌流向遠方。",
"小溪像一幅畫一樣美麗。",
"我在書上讀到關於小溪的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：小溪唱著歌流向遠方。。「小溪唱著歌流向遠方。」把小溪當作人來寫，是擬人。",
"diff": 1,
"text": "下列哪一句把小溪當作人來寫（擬人）？"
},
{
"id": "v5q265",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把大樹當作人來寫（擬人）？",
"answer": "大樹張開手臂擁抱天空。",
"options": [
"大樹在那裡，看起來很安靜。",
"大樹的樣子很特別，顏色也很漂亮。",
"花兒比大樹還要大很多。",
"大樹像一幅畫一樣美麗。",
"大樹張開手臂擁抱天空。",
"我在書上讀到關於大樹的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：大樹張開手臂擁抱天空。。「大樹張開手臂擁抱天空。」把大樹當作人來寫，是擬人。",
"diff": 2,
"text": "下列哪一句把大樹當作人來寫（擬人）？"
},
{
"id": "v5q266",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把花兒當作人來寫（擬人）？",
"answer": "花兒害羞地低下頭。",
"options": [
"花兒害羞地低下頭。",
"花兒在那裡，看起來很安靜。",
"花兒的樣子很特別，顏色也很漂亮。",
"雲朵比花兒還要大很多。",
"花兒像一幅畫一樣美麗。",
"我在書上讀到關於花兒的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：花兒害羞地低下頭。。「花兒害羞地低下頭。」把花兒當作人來寫，是擬人。",
"diff": 1,
"text": "下列哪一句把花兒當作人來寫（擬人）？"
},
{
"id": "v5q267",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把雲朵當作人來寫（擬人）？",
"answer": "雲朵在天空悠閒地散步。",
"options": [
"雲朵在那裡，看起來很安靜。",
"雲朵在天空悠閒地散步。",
"雲朵的樣子很特別，顏色也很漂亮。",
"雨滴比雲朵還要大很多。",
"雲朵像一幅畫一樣美麗。",
"我在書上讀到關於雲朵的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：雲朵在天空悠閒地散步。。「雲朵在天空悠閒地散步。」把雲朵當作人來寫，是擬人。",
"diff": 2,
"text": "下列哪一句把雲朵當作人來寫（擬人）？"
},
{
"id": "v5q268",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把雨滴當作人來寫（擬人）？",
"answer": "雨滴敲著窗戶說悄悄話。",
"options": [
"雨滴在那裡，看起來很安靜。",
"雨滴的樣子很特別，顏色也很漂亮。",
"雨滴敲著窗戶說悄悄話。",
"星星比雨滴還要大很多。",
"雨滴像一幅畫一樣美麗。",
"我在書上讀到關於雨滴的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：雨滴敲著窗戶說悄悄話。。「雨滴敲著窗戶說悄悄話。」把雨滴當作人來寫，是擬人。",
"diff": 3,
"text": "下列哪一句把雨滴當作人來寫（擬人）？"
},
{
"id": "v5q269",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把星星當作人來寫（擬人）？",
"answer": "星星眨著眼睛看著大地。",
"options": [
"星星在那裡，看起來很安靜。",
"星星的樣子很特別，顏色也很漂亮。",
"海浪比星星還要大很多。",
"星星眨著眼睛看著大地。",
"星星像一幅畫一樣美麗。",
"我在書上讀到關於星星的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：星星眨著眼睛看著大地。。「星星眨著眼睛看著大地。」把星星當作人來寫，是擬人。",
"diff": 3,
"text": "下列哪一句把星星當作人來寫（擬人）？"
},
{
"id": "v5q270",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把海浪當作人來寫（擬人）？",
"answer": "海浪拍打著沙灘的肩膀。",
"options": [
"海浪在那裡，看起來很安靜。",
"海浪的樣子很特別，顏色也很漂亮。",
"小鳥比海浪還要大很多。",
"海浪像一幅畫一樣美麗。",
"海浪拍打著沙灘的肩膀。",
"我在書上讀到關於海浪的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：海浪拍打著沙灘的肩膀。。「海浪拍打著沙灘的肩膀。」把海浪當作人來寫，是擬人。",
"diff": 3,
"text": "下列哪一句把海浪當作人來寫（擬人）？"
},
{
"id": "v5q271",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把小鳥當作人來寫（擬人）？",
"answer": "小鳥站在枝頭唱歌給清晨聽。",
"options": [
"小鳥站在枝頭唱歌給清晨聽。",
"小鳥在那裡，看起來很安靜。",
"小鳥的樣子很特別，顏色也很漂亮。",
"雪花比小鳥還要大很多。",
"小鳥像一幅畫一樣美麗。",
"我在書上讀到關於小鳥的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：小鳥站在枝頭唱歌給清晨聽。。「小鳥站在枝頭唱歌給清晨聽。」把小鳥當作人來寫，是擬人。",
"diff": 3,
"text": "下列哪一句把小鳥當作人來寫（擬人）？"
},
{
"id": "v5q272",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把雪花當作人來寫（擬人）？",
"answer": "雪花跳著舞從天空落下。",
"options": [
"雪花在那裡，看起來很安靜。",
"雪花跳著舞從天空落下。",
"雪花的樣子很特別，顏色也很漂亮。",
"秋葉比雪花還要大很多。",
"雪花像一幅畫一樣美麗。",
"我在書上讀到關於雪花的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：雪花跳著舞從天空落下。。「雪花跳著舞從天空落下。」把雪花當作人來寫，是擬人。",
"diff": 3,
"text": "下列哪一句把雪花當作人來寫（擬人）？"
},
{
"id": "v5q273",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把秋葉當作人來寫（擬人）？",
"answer": "秋葉依依不捨地離開大樹。",
"options": [
"秋葉在那裡，看起來很安靜。",
"秋葉的樣子很特別，顏色也很漂亮。",
"秋葉依依不捨地離開大樹。",
"春風比秋葉還要大很多。",
"秋葉像一幅畫一樣美麗。",
"我在書上讀到關於秋葉的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：秋葉依依不捨地離開大樹。。「秋葉依依不捨地離開大樹。」把秋葉當作人來寫，是擬人。",
"diff": 3,
"text": "下列哪一句把秋葉當作人來寫（擬人）？"
},
{
"id": "v5q274",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把春風當作人來寫（擬人）？",
"answer": "春風喚醒了沉睡的大地。",
"options": [
"春風在那裡，看起來很安靜。",
"春風的樣子很特別，顏色也很漂亮。",
"螢火蟲比春風還要大很多。",
"春風喚醒了沉睡的大地。",
"春風像一幅畫一樣美麗。",
"我在書上讀到關於春風的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：春風喚醒了沉睡的大地。。「春風喚醒了沉睡的大地。」把春風當作人來寫，是擬人。",
"diff": 3,
"text": "下列哪一句把春風當作人來寫（擬人）？"
},
{
"id": "v5q275",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把螢火蟲當作人來寫（擬人）？",
"answer": "螢火蟲提著小燈籠巡邏。",
"options": [
"螢火蟲在那裡，看起來很安靜。",
"螢火蟲的樣子很特別，顏色也很漂亮。",
"老房子比螢火蟲還要大很多。",
"螢火蟲像一幅畫一樣美麗。",
"螢火蟲提著小燈籠巡邏。",
"我在書上讀到關於螢火蟲的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：螢火蟲提著小燈籠巡邏。。「螢火蟲提著小燈籠巡邏。」把螢火蟲當作人來寫，是擬人。",
"diff": 3,
"text": "下列哪一句把螢火蟲當作人來寫（擬人）？"
},
{
"id": "v5q276",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把老房子當作人來寫（擬人）？",
"answer": "老房子靜靜地訴說著往事。",
"options": [
"老房子靜靜地訴說著往事。",
"老房子在那裡，看起來很安靜。",
"老房子的樣子很特別，顏色也很漂亮。",
"書本比老房子還要大很多。",
"老房子像一幅畫一樣美麗。",
"我在書上讀到關於老房子的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：老房子靜靜地訴說著往事。。「老房子靜靜地訴說著往事。」把老房子當作人來寫，是擬人。",
"diff": 4,
"text": "下列哪一句把老房子當作人來寫（擬人）？"
},
{
"id": "v5q277",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把書本當作人來寫（擬人）？",
"answer": "書本張開懷抱等我閱讀。",
"options": [
"書本在那裡，看起來很安靜。",
"書本張開懷抱等我閱讀。",
"書本的樣子很特別，顏色也很漂亮。",
"時鐘比書本還要大很多。",
"書本像一幅畫一樣美麗。",
"我在書上讀到關於書本的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：書本張開懷抱等我閱讀。。「書本張開懷抱等我閱讀。」把書本當作人來寫，是擬人。",
"diff": 5,
"text": "下列哪一句把書本當作人來寫（擬人）？"
},
{
"id": "v5q278",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把時鐘當作人來寫（擬人）？",
"answer": "時鐘滴答滴答地催促著我。",
"options": [
"時鐘在那裡，看起來很安靜。",
"時鐘的樣子很特別，顏色也很漂亮。",
"時鐘滴答滴答地催促著我。",
"山巒比時鐘還要大很多。",
"時鐘像一幅畫一樣美麗。",
"我在書上讀到關於時鐘的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：時鐘滴答滴答地催促著我。。「時鐘滴答滴答地催促著我。」把時鐘當作人來寫，是擬人。",
"diff": 4,
"text": "下列哪一句把時鐘當作人來寫（擬人）？"
},
{
"id": "v5q279",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把山巒當作人來寫（擬人）？",
"answer": "山巒披上綠色的外衣。",
"options": [
"山巒在那裡，看起來很安靜。",
"山巒的樣子很特別，顏色也很漂亮。",
"河流比山巒還要大很多。",
"山巒披上綠色的外衣。",
"山巒像一幅畫一樣美麗。",
"我在書上讀到關於山巒的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：山巒披上綠色的外衣。。「山巒披上綠色的外衣。」把山巒當作人來寫，是擬人。",
"diff": 5,
"text": "下列哪一句把山巒當作人來寫（擬人）？"
},
{
"id": "v5q280",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把河流當作人來寫（擬人）？",
"answer": "河流彎著腰繞過大石頭。",
"options": [
"河流在那裡，看起來很安靜。",
"河流的樣子很特別，顏色也很漂亮。",
"露珠比河流還要大很多。",
"河流像一幅畫一樣美麗。",
"河流彎著腰繞過大石頭。",
"我在書上讀到關於河流的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：河流彎著腰繞過大石頭。。「河流彎著腰繞過大石頭。」把河流當作人來寫，是擬人。",
"diff": 4,
"text": "下列哪一句把河流當作人來寫（擬人）？"
},
{
"id": "v5q281",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把露珠當作人來寫（擬人）？",
"answer": "露珠在葉子上滾來滾去玩耍。",
"options": [
"露珠在葉子上滾來滾去玩耍。",
"露珠在那裡，看起來很安靜。",
"露珠的樣子很特別，顏色也很漂亮。",
"夕陽比露珠還要大很多。",
"露珠像一幅畫一樣美麗。",
"我在書上讀到關於露珠的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：露珠在葉子上滾來滾去玩耍。。「露珠在葉子上滾來滾去玩耍。」把露珠當作人來寫，是擬人。",
"diff": 5,
"text": "下列哪一句把露珠當作人來寫（擬人）？"
},
{
"id": "v5q282",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句把夕陽當作人來寫（擬人）？",
"answer": "夕陽依依不捨地告別大地。",
"options": [
"夕陽在那裡，看起來很安靜。",
"夕陽依依不捨地告別大地。",
"夕陽的樣子很特別，顏色也很漂亮。",
"小草比夕陽還要大很多。",
"夕陽像一幅畫一樣美麗。",
"我在書上讀到關於夕陽的介紹。"
],
"hint": "找把事物當人寫的句子。",
"exp": "答案：夕陽依依不捨地告別大地。。「夕陽依依不捨地告別大地。」把夕陽當作人來寫，是擬人。",
"diff": 4,
"text": "下列哪一句把夕陽當作人來寫（擬人）？"
},
{
"id": "v5q283",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「他的聲音大得能震碎玻璃。」誇大了什麼？",
"answer": "聲音的大小",
"options": [
"飢餓的程度",
"山的高度",
"聲音的大小",
"力氣的大小",
"安靜的程度",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：聲音的大小。這句誇大了聲音的大小，是誇飾。",
"diff": 1,
"text": "句子「他的聲音大得能震碎玻璃。」誇大了什麼？"
},
{
"id": "v5q284",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「我餓得可以吃下一頭牛。」誇大了什麼？",
"answer": "飢餓的程度",
"options": [
"山的高度",
"力氣的大小",
"安靜的程度",
"飢餓的程度",
"跑步的速度",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：飢餓的程度。這句誇大了飢餓的程度，是誇飾。",
"diff": 2,
"text": "句子「我餓得可以吃下一頭牛。」誇大了什麼？"
},
{
"id": "v5q285",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「這座山高得快要碰到天了。」誇大了什麼？",
"answer": "山的高度",
"options": [
"力氣的大小",
"安靜的程度",
"跑步的速度",
"書的厚度",
"山的高度",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：山的高度。這句誇大了山的高度，是誇飾。",
"diff": 1,
"text": "句子「這座山高得快要碰到天了。」誇大了什麼？"
},
{
"id": "v5q286",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「他的力氣大得能舉起一座山。」誇大了什麼？",
"answer": "力氣的大小",
"options": [
"力氣的大小",
"安靜的程度",
"跑步的速度",
"書的厚度",
"天氣的炎熱",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：力氣的大小。這句誇大了力氣的大小，是誇飾。",
"diff": 2,
"text": "句子「他的力氣大得能舉起一座山。」誇大了什麼？"
},
{
"id": "v5q287",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「教室裡安靜得連針掉下來都聽得見。」誇大了什麼？",
"answer": "安靜的程度",
"options": [
"跑步的速度",
"安靜的程度",
"書的厚度",
"天氣的炎熱",
"心跳的速度",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：安靜的程度。這句誇大了安靜的程度，是誇飾。",
"diff": 1,
"text": "句子「教室裡安靜得連針掉下來都聽得見。」誇大了什麼？"
},
{
"id": "v5q288",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「她跑得比風還快。」誇大了什麼？",
"answer": "跑步的速度",
"options": [
"書的厚度",
"天氣的炎熱",
"跑步的速度",
"心跳的速度",
"雨勢的大小",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：跑步的速度。這句誇大了跑步的速度，是誇飾。",
"diff": 2,
"text": "句子「她跑得比風還快。」誇大了什麼？"
},
{
"id": "v5q289",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「這本書厚得像一塊磚頭。」誇大了什麼？",
"answer": "書的厚度",
"options": [
"天氣的炎熱",
"心跳的速度",
"雨勢的大小",
"書的厚度",
"笑容的甜美",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：書的厚度。這句誇大了書的厚度，是誇飾。",
"diff": 1,
"text": "句子「這本書厚得像一塊磚頭。」誇大了什麼？"
},
{
"id": "v5q290",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「太陽熱得快把大地烤焦了。」誇大了什麼？",
"answer": "天氣的炎熱",
"options": [
"心跳的速度",
"雨勢的大小",
"笑容的甜美",
"河流的長度",
"天氣的炎熱",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：天氣的炎熱。這句誇大了天氣的炎熱，是誇飾。",
"diff": 2,
"text": "句子「太陽熱得快把大地烤焦了。」誇大了什麼？"
},
{
"id": "v5q291",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「他的心跳快得像打鼓一樣。」誇大了什麼？",
"answer": "心跳的速度",
"options": [
"心跳的速度",
"雨勢的大小",
"笑容的甜美",
"河流的長度",
"疲累的程度",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：心跳的速度。這句誇大了心跳的速度，是誇飾。",
"diff": 3,
"text": "句子「他的心跳快得像打鼓一樣。」誇大了什麼？"
},
{
"id": "v5q292",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「雨下得像天破了一個洞。」誇大了什麼？",
"answer": "雨勢的大小",
"options": [
"笑容的甜美",
"雨勢的大小",
"河流的長度",
"疲累的程度",
"擁擠的程度",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：雨勢的大小。這句誇大了雨勢的大小，是誇飾。",
"diff": 3,
"text": "句子「雨下得像天破了一個洞。」誇大了什麼？"
},
{
"id": "v5q293",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「她的笑容甜得能融化冰雪。」誇大了什麼？",
"answer": "笑容的甜美",
"options": [
"河流的長度",
"疲累的程度",
"笑容的甜美",
"擁擠的程度",
"歌聲的美妙",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：笑容的甜美。這句誇大了笑容的甜美，是誇飾。",
"diff": 3,
"text": "句子「她的笑容甜得能融化冰雪。」誇大了什麼？"
},
{
"id": "v5q294",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「這條河長得看不到盡頭。」誇大了什麼？",
"answer": "河流的長度",
"options": [
"疲累的程度",
"擁擠的程度",
"歌聲的美妙",
"河流的長度",
"西瓜的大小",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：河流的長度。這句誇大了河流的長度，是誇飾。",
"diff": 3,
"text": "句子「這條河長得看不到盡頭。」誇大了什麼？"
},
{
"id": "v5q295",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「他累得連眼睛都睜不開了。」誇大了什麼？",
"answer": "疲累的程度",
"options": [
"擁擠的程度",
"歌聲的美妙",
"西瓜的大小",
"風力的強勁",
"疲累的程度",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：疲累的程度。這句誇大了疲累的程度，是誇飾。",
"diff": 3,
"text": "句子「他累得連眼睛都睜不開了。」誇大了什麼？"
},
{
"id": "v5q296",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「教室裡擠得連一根針都插不進去。」誇大了什麼？",
"answer": "擁擠的程度",
"options": [
"擁擠的程度",
"歌聲的美妙",
"西瓜的大小",
"風力的強勁",
"哭泣的程度",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：擁擠的程度。這句誇大了擁擠的程度，是誇飾。",
"diff": 3,
"text": "句子「教室裡擠得連一根針都插不進去。」誇大了什麼？"
},
{
"id": "v5q297",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「他的歌聲美得讓鳥兒都停下來聽。」誇大了什麼？",
"answer": "歌聲的美妙",
"options": [
"西瓜的大小",
"歌聲的美妙",
"風力的強勁",
"哭泣的程度",
"衣服的輕盈",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：歌聲的美妙。這句誇大了歌聲的美妙，是誇飾。",
"diff": 3,
"text": "句子「他的歌聲美得讓鳥兒都停下來聽。」誇大了什麼？"
},
{
"id": "v5q298",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「這顆西瓜大得像一座小山。」誇大了什麼？",
"answer": "西瓜的大小",
"options": [
"風力的強勁",
"哭泣的程度",
"西瓜的大小",
"衣服的輕盈",
"記憶力的好",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：西瓜的大小。這句誇大了西瓜的大小，是誇飾。",
"diff": 3,
"text": "句子「這顆西瓜大得像一座小山。」誇大了什麼？"
},
{
"id": "v5q299",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「風大得快把屋頂掀翻了。」誇大了什麼？",
"answer": "風力的強勁",
"options": [
"哭泣的程度",
"衣服的輕盈",
"記憶力的好",
"風力的強勁",
"雪的潔白",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：風力的強勁。這句誇大了風力的強勁，是誇飾。",
"diff": 4,
"text": "句子「風大得快把屋頂掀翻了。」誇大了什麼？"
},
{
"id": "v5q300",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「她哭得眼淚像河水一樣流。」誇大了什麼？",
"answer": "哭泣的程度",
"options": [
"衣服的輕盈",
"記憶力的好",
"雪的潔白",
"笑的程度",
"哭泣的程度",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：哭泣的程度。這句誇大了哭泣的程度，是誇飾。",
"diff": 5,
"text": "句子「她哭得眼淚像河水一樣流。」誇大了什麼？"
},
{
"id": "v5q301",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「這件衣服輕得像一片羽毛。」誇大了什麼？",
"answer": "衣服的輕盈",
"options": [
"衣服的輕盈",
"記憶力的好",
"雪的潔白",
"笑的程度",
"道路的彎曲",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：衣服的輕盈。這句誇大了衣服的輕盈，是誇飾。",
"diff": 4,
"text": "句子「這件衣服輕得像一片羽毛。」誇大了什麼？"
},
{
"id": "v5q302",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「他的記憶力好得過目不忘。」誇大了什麼？",
"answer": "記憶力的好",
"options": [
"雪的潔白",
"記憶力的好",
"笑的程度",
"道路的彎曲",
"聲音的大小",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：記憶力的好。這句誇大了記憶力的好，是誇飾。",
"diff": 5,
"text": "句子「他的記憶力好得過目不忘。」誇大了什麼？"
},
{
"id": "v5q303",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「雪白得刺眼，整個世界都亮了。」誇大了什麼？",
"answer": "雪的潔白",
"options": [
"笑的程度",
"道路的彎曲",
"雪的潔白",
"聲音的大小",
"飢餓的程度",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：雪的潔白。這句誇大了雪的潔白，是誇飾。",
"diff": 4,
"text": "句子「雪白得刺眼，整個世界都亮了。」誇大了什麼？"
},
{
"id": "v5q304",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「他笑得肚子都快破了。」誇大了什麼？",
"answer": "笑的程度",
"options": [
"道路的彎曲",
"聲音的大小",
"飢餓的程度",
"笑的程度",
"山的高度",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：笑的程度。這句誇大了笑的程度，是誇飾。",
"diff": 5,
"text": "句子「他笑得肚子都快破了。」誇大了什麼？"
},
{
"id": "v5q305",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "句子「這條路彎得像一條蛇。」誇大了什麼？",
"answer": "道路的彎曲",
"options": [
"聲音的大小",
"飢餓的程度",
"山的高度",
"力氣的大小",
"道路的彎曲",
"花朵的香味"
],
"hint": "想想哪裡說得太誇張。",
"exp": "答案：道路的彎曲。這句誇大了道路的彎曲，是誇飾。",
"diff": 4,
"text": "句子「這條路彎得像一條蛇。」誇大了什麼？"
},
{
"id": "v5q396",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘除法",
"q": "61×6＝？",
"answer": "366",
"options": [
"366",
"427",
"305",
"426",
"306",
"376"
],
"hint": "乘除互查，順序先想。",
"exp": "答案：366。拆開乘再相加：61×6＝366。",
"diff": 1,
"text": "61×6＝？"
},
{
"id": "v5q397",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘除法",
"q": "366 顆書籤平分給 6 人，每人幾顆？",
"answer": "61",
"options": [
"62",
"61",
"60",
"71",
"51",
"63"
],
"hint": "乘除互查，順序先想。",
"exp": "答案：61。平分用除法：366÷6＝61。",
"diff": 2,
"text": "366 顆書籤平分給 6 人，每人幾顆？"
},
{
"id": "v5q398",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘除法",
"q": "163÷8 的商和餘數是多少？",
"answer": "商 20，餘數 3",
"options": [
"商 21，餘數 3",
"商 20，餘數 4",
"商 20，餘數 3",
"商 19，餘數 3",
"商 20，餘數 0",
"商 20，餘數 5"
],
"hint": "乘除互查，順序先想。",
"exp": "答案：商 20，餘數 3。8×20＝160，163－160＝3，商 20 餘 3。",
"diff": 1,
"text": "163÷8 的商和餘數是多少？"
},
{
"id": "v5q399",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘除法",
"q": "小珊買 4 包彈珠，每包 24 元，又買一本 78 元的書，共花多少元？",
"answer": "174",
"options": [
"198",
"150",
"184",
"174",
"408",
"164"
],
"hint": "乘除互查，順序先想。",
"exp": "答案：174。先乘後加：24×4＋78＝174。",
"diff": 2,
"text": "小珊買 4 包彈珠，每包 24 元，又買一本 78 元的書，共花多少元？"
},
{
"id": "v5q400",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘除法",
"q": "四次測驗分數是 71、95、84、82，平均幾分？",
"answer": "83",
"options": [
"85",
"81",
"88",
"95",
"83",
"84"
],
"hint": "乘除互查，順序先想。",
"exp": "答案：83。總和除以次數：332÷4＝83。",
"diff": 1,
"text": "四次測驗分數是 71、95、84、82，平均幾分？"
},
{
"id": "v5q401",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘除法",
"q": "36 和 48 的最大公因數是多少？",
"answer": "12",
"options": [
"12",
"24",
"6",
"3",
"4",
"8"
],
"hint": "乘除互查，順序先想。",
"exp": "答案：12。列出公因數，最大的是 12。",
"diff": 2,
"active": false,
"text": "36 和 48 的最大公因數是多少？"
},
{
"id": "v5q402",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘除法",
"q": "61×8＝？",
"answer": "488",
"options": [
"549",
"488",
"427",
"568",
"408",
"498"
],
"hint": "乘除互查，順序先想。",
"exp": "答案：488。拆開乘再相加：61×8＝488。",
"diff": 1,
"text": "61×8＝？"
},
{
"id": "v5q403",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘除法",
"q": "295 顆積木平分給 5 人，每人幾顆？",
"answer": "59",
"options": [
"60",
"58",
"59",
"69",
"49",
"57"
],
"hint": "乘除互查，順序先想。",
"exp": "答案：59。平分用除法：295÷5＝59。",
"diff": 2,
"text": "295 顆積木平分給 5 人，每人幾顆？"
},
{
"id": "v5q404",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘除法",
"q": "471÷9 的商和餘數是多少？",
"answer": "商 52，餘數 3",
"options": [
"商 53，餘數 3",
"商 52，餘數 4",
"商 51，餘數 3",
"商 52，餘數 3",
"商 52，餘數 0",
"商 52，餘數 5"
],
"hint": "乘除互查，順序先想。",
"exp": "答案：商 52，餘數 3。9×52＝468，471－468＝3，商 52 餘 3。",
"diff": 3,
"text": "471÷9 的商和餘數是多少？"
},
{
"id": "v5q405",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘除法",
"q": "小庭買 3 包書籤，每包 20 元，又買一本 26 元的書，共花多少元？",
"answer": "86",
"options": [
"106",
"66",
"96",
"138",
"86",
"76"
],
"hint": "乘除互查，順序先想。",
"exp": "答案：86。先乘後加：20×3＋26＝86。",
"diff": 3,
"text": "小庭買 3 包書籤，每包 20 元，又買一本 26 元的書，共花多少元？"
},
{
"id": "v5q406",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘除法",
"q": "四次測驗分數是 63、83、61、65，平均幾分？",
"answer": "68",
"options": [
"68",
"70",
"66",
"73",
"83",
"67"
],
"hint": "乘除互查，順序先想。",
"exp": "答案：68。總和除以次數：272÷4＝68。",
"diff": 3,
"text": "四次測驗分數是 63、83、61、65，平均幾分？"
},
{
"id": "v5q407",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘除法",
"q": "24 和 36 的最大公因數是多少？",
"answer": "12",
"options": [
"24",
"12",
"6",
"2",
"3",
"4"
],
"hint": "乘除互查，順序先想。",
"exp": "答案：12。列出公因數，最大的是 12。",
"diff": 3,
"text": "24 和 36 的最大公因數是多少？"
},
{
"id": "v5q408",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘除法",
"q": "75×6＝？",
"answer": "450",
"options": [
"525",
"375",
"450",
"510",
"390",
"420"
],
"hint": "乘除互查，順序先想。",
"exp": "答案：450。拆開乘再相加：75×6＝450。",
"diff": 3,
"text": "75×6＝？"
},
{
"id": "v5q409",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘除法",
"q": "280 顆鉛筆平分給 5 人，每人幾顆？",
"answer": "56",
"options": [
"57",
"55",
"66",
"56",
"46",
"54"
],
"hint": "乘除互查，順序先想。",
"exp": "答案：56。平分用除法：280÷5＝56。",
"diff": 3,
"text": "280 顆鉛筆平分給 5 人，每人幾顆？"
},
{
"id": "v5q410",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘除法",
"q": "93÷6 的商和餘數是多少？",
"answer": "商 15，餘數 3",
"options": [
"商 16，餘數 3",
"商 15，餘數 4",
"商 14，餘數 3",
"商 15，餘數 0",
"商 15，餘數 3",
"商 15，餘數 5"
],
"hint": "乘除互查，順序先想。",
"exp": "答案：商 15，餘數 3。6×15＝90，93－90＝3，商 15 餘 3。",
"diff": 3,
"text": "93÷6 的商和餘數是多少？"
},
{
"id": "v5q411",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘除法",
"q": "小美買 7 包積木，每包 28 元，又買一本 40 元的書，共花多少元？",
"answer": "236",
"options": [
"236",
"264",
"208",
"246",
"476",
"226"
],
"hint": "乘除互查，順序先想。",
"exp": "答案：236。先乘後加：28×7＋40＝236。",
"diff": 5,
"text": "小美買 7 包積木，每包 28 元，又買一本 40 元的書，共花多少元？"
},
{
"id": "v5q412",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘除法",
"q": "四次測驗分數是 86、68、87、83，平均幾分？",
"answer": "81",
"options": [
"83",
"81",
"79",
"86",
"87",
"82"
],
"hint": "乘除互查，順序先想。",
"exp": "答案：81。總和除以次數：324÷4＝81。",
"diff": 4,
"text": "四次測驗分數是 86、68、87、83，平均幾分？"
},
{
"id": "v5q413",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘除法",
"q": "18 和 27 的最大公因數是多少？",
"answer": "9",
"options": [
"18",
"4",
"9",
"2",
"3",
"6"
],
"hint": "乘除互查，順序先想。",
"exp": "答案：9。列出公因數，最大的是 9。",
"diff": 5,
"text": "18 和 27 的最大公因數是多少？"
},
{
"id": "v5q414",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘除法",
"q": "289×21＝？",
"answer": "6069",
"options": [
"6358",
"5780",
"6279",
"6069",
"5859",
"6169"
],
"hint": "乘除互查，順序先想。",
"exp": "答案：6069。拆開乘再相加：289×21＝6069。",
"diff": 4,
"text": "289×21＝？"
},
{
"id": "v5q415",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "4/10＋4/10＝？",
"answer": "4/5",
"options": [
"2/5",
"1/10",
"9/10",
"8/5",
"4/5",
"7/10"
],
"hint": "先通分或畫等份。",
"exp": "答案：4/5。同分母分子相加：4/5。",
"diff": 1,
"text": "4/10＋4/10＝？"
},
{
"id": "v5q417",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "一條緞帶用掉 1/3，還剩多少？",
"answer": "2/3",
"options": [
"1/3",
"2/3",
"1/2",
"1/4",
"1/5",
"1/6"
],
"hint": "先通分或畫等份。",
"exp": "答案：2/3。1－1/3＝2/3。",
"diff": 1,
"text": "一條緞帶用掉 1/3，還剩多少？"
},
{
"id": "v5q418",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "和 1/4 相等的分數是哪一個？",
"answer": "1/4",
"options": [
"2/5",
"1/5",
"1/4",
"3/4",
"4",
"1/3"
],
"hint": "先通分或畫等份。",
"exp": "答案：1/4。分子分母同乘 2，值不變。",
"diff": 2,
"text": "和 1/4 相等的分數是哪一個？"
},
{
"id": "v5q419",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "60 顆糖的 2/6 是幾顆？",
"answer": "20 顆",
"options": [
"10 顆",
"30 顆",
"40 顆",
"20 顆",
"22 顆",
"15 顆"
],
"hint": "先平分，再取幾份。",
"exp": "答案：20 顆。先平分再取份數：60÷6×2＝20。",
"diff": 1,
"text": "60 顆糖的 2/6 是幾顆？"
},
{
"id": "v5q420",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "2/3 和 3/4，哪一個比較大？",
"answer": "3/4",
"options": [
"2/3",
"1/2",
"1",
"1/3",
"3/4",
"1/4"
],
"hint": "先通分或畫等份。",
"exp": "答案：3/4。通分比較，3/4 比較大。",
"diff": 2,
"text": "2/3 和 3/4，哪一個比較大？"
},
{
"id": "v5q421",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "2/8＋2/8＝？",
"answer": "1/2",
"options": [
"1/2",
"1/4",
"1/8",
"5/8",
"1/3",
"3/8"
],
"hint": "先通分或畫等份。",
"exp": "答案：1/2。同分母分子相加：1/2。",
"diff": 1,
"text": "2/8＋2/8＝？"
},
{
"id": "v5q423",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "一條緞帶用掉 2/4，還剩多少？",
"answer": "1/2",
"options": [
"2/5",
"1/4",
"1/2",
"1/3",
"1/5",
"3/4"
],
"hint": "先通分或畫等份。",
"exp": "答案：1/2。1－2/4＝1/2。",
"diff": 3,
"text": "一條緞帶用掉 2/4，還剩多少？"
},
{
"id": "v5q424",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "和 4/6 相等的分數是哪一個？",
"answer": "2/3",
"options": [
"5/7",
"4/7",
"7/6",
"2/3",
"3/2",
"3/5"
],
"hint": "先通分或畫等份。",
"exp": "答案：2/3。分子分母同乘 3，值不變。",
"diff": 3,
"text": "和 4/6 相等的分數是哪一個？"
},
{
"id": "v5q425",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "60 顆糖的 4/6 是幾顆？",
"answer": "40 顆",
"options": [
"10 顆",
"50 顆",
"20 顆",
"42 顆",
"40 顆",
"36 顆"
],
"hint": "先平分，再取幾份。",
"exp": "答案：40 顆。先平分再取份數：60÷6×4＝40。",
"diff": 3,
"text": "60 顆糖的 4/6 是幾顆？"
},
{
"id": "v5q426",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "4/5 和 5/6，哪一個比較大？",
"answer": "5/6",
"options": [
"5/6",
"4/5",
"1/2",
"1",
"1/3",
"1/4"
],
"hint": "先通分或畫等份。",
"exp": "答案：5/6。通分比較，5/6 比較大。",
"diff": 3,
"text": "4/5 和 5/6，哪一個比較大？"
},
{
"id": "v5q427",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "2/4＋1/4＝？",
"answer": "3/4",
"options": [
"3/8",
"3/4",
"1/4",
"1",
"1/2",
"3/16"
],
"hint": "先通分或畫等份。",
"exp": "答案：3/4。同分母分子相加：3/4。",
"diff": 3,
"text": "2/4＋1/4＝？"
},
{
"id": "v5q428",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "小美吃掉蛋糕的 3/4，妹妹吃掉 1/6，兩人共吃掉多少？",
"answer": "11/12",
"options": [
"2/5",
"3/4",
"11/12",
"1/6",
"1",
"1/4"
],
"hint": "先通分或畫等份。",
"exp": "答案：11/12。先通分再相加，答案 11/12。",
"diff": 3,
"text": "小美吃掉蛋糕的 3/4，妹妹吃掉 1/6，兩人共吃掉多少？"
},
{
"id": "v5q429",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "一條緞帶用掉 3/5，還剩多少？",
"answer": "2/5",
"options": [
"3/5",
"1/3",
"1/5",
"2/5",
"1/2",
"4/5"
],
"hint": "先通分或畫等份。",
"exp": "答案：2/5。1－3/5＝2/5。",
"diff": 3,
"text": "一條緞帶用掉 3/5，還剩多少？"
},
{
"id": "v5q430",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "和 3/8 相等的分數是哪一個？",
"answer": "3/8",
"options": [
"4/9",
"1/3",
"5/8",
"8/3",
"3/8",
"3/5"
],
"hint": "先通分或畫等份。",
"exp": "答案：3/8。分子分母同乘 2，值不變。",
"diff": 5,
"text": "和 3/8 相等的分數是哪一個？"
},
{
"id": "v5q431",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "36 顆糖的 2/3 是幾顆？",
"answer": "24 顆",
"options": [
"24 顆",
"12 顆",
"36 顆",
"26 顆",
"25 顆",
"18 顆"
],
"hint": "先平分，再取幾份。",
"exp": "答案：24 顆。先平分再取份數：36÷3×2＝24。",
"diff": 4,
"text": "36 顆糖的 2/3 是幾顆？"
},
{
"id": "v5q432",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "6/7 和 7/8，哪一個比較大？",
"answer": "7/8",
"options": [
"6/7",
"7/8",
"1/2",
"1",
"1/3",
"1/4"
],
"hint": "先通分或畫等份。",
"exp": "答案：7/8。通分比較，7/8 比較大。",
"diff": 5,
"text": "6/7 和 7/8，哪一個比較大？"
},
{
"id": "v5q433",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "1/4＋1/4＝？",
"answer": "1/2",
"options": [
"1/4",
"3/4",
"1/2",
"1/3",
"1/5",
"1/8"
],
"hint": "先通分或畫等份。",
"exp": "答案：1/2。同分母分子相加：1/2。",
"diff": 4,
"text": "1/4＋1/4＝？"
},
{
"id": "v5q434",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "40.8＋19.39＝？",
"answer": "60.19",
"options": [
"61.19",
"59.19",
"60.29",
"60.19",
"601.9",
"60.09"
],
"hint": "小數點先對齊。",
"exp": "答案：60.19。小數點對齊相加，答案 60.19。",
"diff": 1,
"text": "40.8＋19.39＝？"
},
{
"id": "v5q435",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "一條繩子長 53.6 公尺，剪掉 13.13 公尺，還剩多少公尺？",
"answer": "40.47",
"options": [
"41.47",
"39.47",
"40.57",
"404.7",
"40.47",
"40.37"
],
"hint": "小數點先對齊。",
"exp": "答案：40.47。小數點對齊相減，答案 40.47 公尺。",
"diff": 2,
"text": "一條繩子長 53.6 公尺，剪掉 13.13 公尺，還剩多少公尺？"
},
{
"id": "v5q436",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "32×7＝？",
"answer": "224",
"options": [
"224",
"225",
"223",
"224.1",
"2240",
"214"
],
"hint": "小數點先對齊。",
"exp": "答案：224。先當整數乘，再點小數點，答案 224。",
"diff": 1,
"text": "32×7＝？"
},
{
"id": "v5q437",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "6.6 公升果汁平分給 2 人，每人幾公升？",
"answer": "3.3",
"options": [
"4.3",
"3.3",
"2.3",
"3.4",
"33",
"3.2"
],
"hint": "小數點先對齊。",
"exp": "答案：3.3。平分用除法：6.6÷2＝3.3。",
"diff": 2,
"text": "6.6 公升果汁平分給 2 人，每人幾公升？"
},
{
"id": "v5q438",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "60.7 和 61.69，哪一個比較大？",
"answer": "61.69",
"options": [
"62.69",
"60.69",
"61.69",
"61.79",
"616.9",
"60.7"
],
"hint": "小數點先對齊。",
"exp": "答案：61.69。先比整數部分，再比小數部分，61.69 比較大。",
"diff": 1,
"text": "60.7 和 61.69，哪一個比較大？"
},
{
"id": "v5q439",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "17.4 的 10 倍是多少？",
"answer": "174",
"options": [
"175",
"173",
"174.1",
"174",
"1740",
"1.74"
],
"hint": "小數點先對齊。",
"exp": "答案：174。乘以 10，小數點向右移一位，答案 174。",
"diff": 2,
"text": "17.4 的 10 倍是多少？"
},
{
"id": "v5q440",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "4.9＋18.03＝？",
"answer": "22.93",
"options": [
"23.93",
"21.93",
"23.03",
"229.3",
"22.93",
"22.83"
],
"hint": "小數點先對齊。",
"exp": "答案：22.93。小數點對齊相加，答案 22.93。",
"diff": 1,
"text": "4.9＋18.03＝？"
},
{
"id": "v5q441",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "一條繩子長 7.3 公尺，剪掉 4.13 公尺，還剩多少公尺？",
"answer": "3.17",
"options": [
"3.17",
"4.17",
"2.17",
"3.27",
"31.7",
"3.07"
],
"hint": "小數點先對齊。",
"exp": "答案：3.17。小數點對齊相減，答案 3.17 公尺。",
"diff": 3,
"text": "一條繩子長 7.3 公尺，剪掉 4.13 公尺，還剩多少公尺？"
},
{
"id": "v5q442",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "74.23×6＝？",
"answer": "445.38",
"options": [
"446.38",
"445.38",
"444.38",
"445.48",
"4453.8",
"445.28"
],
"hint": "小數點先對齊。",
"exp": "答案：445.38。先當整數乘，再點小數點，答案 445.38。",
"diff": 3,
"text": "74.23×6＝？"
},
{
"id": "v5q443",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "29.7 公升果汁平分給 3 人，每人幾公升？",
"answer": "9.9",
"options": [
"10.9",
"8.9",
"9.9",
"10",
"99",
"9.8"
],
"hint": "小數點先對齊。",
"exp": "答案：9.9。平分用除法：29.7÷3＝9.9。",
"diff": 3,
"text": "29.7 公升果汁平分給 3 人，每人幾公升？"
},
{
"id": "v5q444",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "63.1 和 64.1，哪一個比較大？",
"answer": "64.1",
"options": [
"65.1",
"63.1",
"64.2",
"64.1",
"641",
"6.41"
],
"hint": "小數點先對齊。",
"exp": "答案：64.1。先比整數部分，再比小數部分，64.1 比較大。",
"diff": 3,
"text": "63.1 和 64.1，哪一個比較大？"
},
{
"id": "v5q445",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "51.6 的 10 倍是多少？",
"answer": "516",
"options": [
"517",
"515",
"516.1",
"5160",
"516",
"5.16"
],
"hint": "小數點先對齊。",
"exp": "答案：516。乘以 10，小數點向右移一位，答案 516。",
"diff": 3,
"text": "51.6 的 10 倍是多少？"
},
{
"id": "v5q446",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "13.2＋19.83＝？",
"answer": "33.03",
"options": [
"33.03",
"34.03",
"32.03",
"33.13",
"330.3",
"32.93"
],
"hint": "小數點先對齊。",
"exp": "答案：33.03。小數點對齊相加，答案 33.03。",
"diff": 3,
"text": "13.2＋19.83＝？"
},
{
"id": "v5q447",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "一條繩子長 83.9 公尺，剪掉 6.9 公尺，還剩多少公尺？",
"answer": "77",
"options": [
"78",
"77",
"76",
"77.1",
"770",
"76.9"
],
"hint": "小數點先對齊。",
"exp": "答案：77。小數點對齊相減，答案 77 公尺。",
"diff": 3,
"text": "一條繩子長 83.9 公尺，剪掉 6.9 公尺，還剩多少公尺？"
},
{
"id": "v5q448",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "24.93×9＝？",
"answer": "224.37",
"options": [
"225.37",
"223.37",
"224.37",
"224.47",
"2243.7",
"224.27"
],
"hint": "小數點先對齊。",
"exp": "答案：224.37。先當整數乘，再點小數點，答案 224.37。",
"diff": 4,
"text": "24.93×9＝？"
},
{
"id": "v5q449",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "71.4 公升果汁平分給 6 人，每人幾公升？",
"answer": "11.9",
"options": [
"12.9",
"10.9",
"12",
"11.9",
"119",
"11.8"
],
"hint": "小數點先對齊。",
"exp": "答案：11.9。平分用除法：71.4÷6＝11.9。",
"diff": 5,
"text": "71.4 公升果汁平分給 6 人，每人幾公升？"
},
{
"id": "v5q450",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "22.8 和 23.3，哪一個比較大？",
"answer": "23.3",
"options": [
"24.3",
"22.3",
"23.4",
"233",
"23.3",
"22.8"
],
"hint": "小數點先對齊。",
"exp": "答案：23.3。先比整數部分，再比小數部分，23.3 比較大。",
"diff": 4,
"text": "22.8 和 23.3，哪一個比較大？"
},
{
"id": "v5q451",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "52.5 的 10 倍是多少？",
"answer": "525",
"options": [
"525",
"526",
"524",
"525.1",
"5250",
"5.25"
],
"hint": "小數點先對齊。",
"exp": "答案：525。乘以 10，小數點向右移一位，答案 525。",
"diff": 5,
"text": "52.5 的 10 倍是多少？"
},
{
"id": "v5q452",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長面積體積",
"q": "長方形長 12 公分、寬 12 公分，周長是多少？",
"answer": "48 公分",
"options": [
"144 公分",
"48 公分",
"24 公分",
"50 公分",
"46 公分",
"36 公分"
],
"hint": "先分邊、面、體。",
"exp": "答案：48 公分。周長＝(長＋寬)×2＝48 公分。",
"diff": 1,
"text": "長方形長 12 公分、寬 12 公分，周長是多少？"
},
{
"id": "v5q453",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長面積體積",
"q": "長方形花圃長 12 公尺、寬 3 公尺，面積是多少？",
"answer": "36 平方公尺",
"options": [
"30 平方公尺",
"48 平方公尺",
"36 平方公尺",
"24 平方公尺",
"15 平方公尺",
"33 平方公尺"
],
"hint": "先分邊、面、體。",
"exp": "答案：36 平方公尺。面積＝長×寬＝36 平方公尺。",
"diff": 2,
"text": "長方形花圃長 12 公尺、寬 3 公尺，面積是多少？"
},
{
"id": "v5q454",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長面積體積",
"q": "正方形邊長 6 公分，面積是多少？",
"answer": "36 平方公分",
"options": [
"24 平方公分",
"42 平方公分",
"30 平方公分",
"36 平方公分",
"12 平方公分",
"18 平方公分"
],
"hint": "先分邊、面、體。",
"exp": "答案：36 平方公分。邊長乘邊長：6×6＝36 平方公分。",
"diff": 1,
"text": "正方形邊長 6 公分，面積是多少？"
},
{
"id": "v5q455",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長面積體積",
"q": "長方體長 10、寬 3、高 3 公分，體積是多少？",
"answer": "90 立方公分",
"options": [
"30 立方公分",
"45 立方公分",
"100 立方公分",
"39 立方公分",
"90 立方公分",
"60 立方公分"
],
"hint": "先分邊、面、體。",
"exp": "答案：90 立方公分。體積＝長×寬×高＝90 立方公分。",
"diff": 2,
"text": "長方體長 10、寬 3、高 3 公分，體積是多少？"
},
{
"id": "v5q456",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長面積體積",
"q": "長方形周長 26 公分，長 9 公分，寬是多少？",
"answer": "4 公分",
"options": [
"4 公分",
"5 公分",
"3 公分",
"9 公分",
"13 公分",
"17 公分"
],
"hint": "先分邊、面、體。",
"exp": "答案：4 公分。周長÷2－長＝寬，26÷2－9＝4。",
"diff": 1,
"text": "長方形周長 26 公分，長 9 公分，寬是多少？"
},
{
"id": "v5q457",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長面積體積",
"q": "三角形底 10 公分、高 6 公分，面積是多少？",
"answer": "30 平方公分",
"options": [
"60 平方公分",
"30 平方公分",
"40 平方公分",
"24 平方公分",
"16 平方公分",
"20 平方公分"
],
"hint": "先分邊、面、體。",
"exp": "答案：30 平方公分。底×高÷2＝30 平方公分。",
"diff": 2,
"text": "三角形底 10 公分、高 6 公分，面積是多少？"
},
{
"id": "v5q458",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長面積體積",
"q": "長方形長 9 公分、寬 3 公分，周長是多少？",
"answer": "24 公分",
"options": [
"27 公分",
"12 公分",
"24 公分",
"26 公分",
"22 公分",
"18 公分"
],
"hint": "先分邊、面、體。",
"exp": "答案：24 公分。周長＝(長＋寬)×2＝24 公分。",
"diff": 1,
"text": "長方形長 9 公分、寬 3 公分，周長是多少？"
},
{
"id": "v5q459",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長面積體積",
"q": "長方形花圃長 9 公尺、寬 7 公尺，面積是多少？",
"answer": "63 平方公尺",
"options": [
"32 平方公尺",
"72 平方公尺",
"54 平方公尺",
"63 平方公尺",
"16 平方公尺",
"56 平方公尺"
],
"hint": "先分邊、面、體。",
"exp": "答案：63 平方公尺。面積＝長×寬＝63 平方公尺。",
"diff": 3,
"text": "長方形花圃長 9 公尺、寬 7 公尺，面積是多少？"
},
{
"id": "v5q460",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長面積體積",
"q": "正方形邊長 9 公分，面積是多少？",
"answer": "81 平方公分",
"options": [
"36 平方公分",
"90 平方公分",
"72 平方公分",
"18 平方公分",
"81 平方公分",
"27 平方公分"
],
"hint": "先分邊、面、體。",
"exp": "答案：81 平方公分。邊長乘邊長：9×9＝81 平方公分。",
"diff": 3,
"text": "正方形邊長 9 公分，面積是多少？"
},
{
"id": "v5q461",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長面積體積",
"q": "長方體長 8、寬 5、高 5 公分，體積是多少？",
"answer": "200 立方公分",
"options": [
"200 立方公分",
"40 立方公分",
"100 立方公分",
"208 立方公分",
"65 立方公分",
"180 立方公分"
],
"hint": "先分邊、面、體。",
"exp": "答案：200 立方公分。體積＝長×寬×高＝200 立方公分。",
"diff": 3,
"text": "長方體長 8、寬 5、高 5 公分，體積是多少？"
},
{
"id": "v5q462",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長面積體積",
"q": "長方形周長 48 公分，長 12 公分，寬是多少？",
"answer": "12 公分",
"options": [
"13 公分",
"12 公分",
"11 公分",
"24 公分",
"22 公分",
"36 公分"
],
"hint": "先分邊、面、體。",
"exp": "答案：12 公分。周長÷2－長＝寬，48÷2－12＝12。",
"diff": 3,
"text": "長方形周長 48 公分，長 12 公分，寬是多少？"
},
{
"id": "v5q463",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長面積體積",
"q": "三角形底 12 公分、高 5 公分，面積是多少？",
"answer": "30 平方公分",
"options": [
"60 平方公分",
"42 平方公分",
"30 平方公分",
"25 平方公分",
"17 平方公分",
"34 平方公分"
],
"hint": "先分邊、面、體。",
"exp": "答案：30 平方公分。底×高÷2＝30 平方公分。",
"diff": 3,
"text": "三角形底 12 公分、高 5 公分，面積是多少？"
},
{
"id": "v5q464",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長面積體積",
"q": "長方形長 7 公分、寬 12 公分，周長是多少？",
"answer": "38 公分",
"options": [
"84 公分",
"19 公分",
"40 公分",
"38 公分",
"36 公分",
"26 公分"
],
"hint": "先分邊、面、體。",
"exp": "答案：38 公分。周長＝(長＋寬)×2＝38 公分。",
"diff": 3,
"text": "長方形長 7 公分、寬 12 公分，周長是多少？"
},
{
"id": "v5q465",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長面積體積",
"q": "長方形花圃長 5 公尺、寬 4 公尺，面積是多少？",
"answer": "20 平方公尺",
"options": [
"18 平方公尺",
"25 平方公尺",
"15 平方公尺",
"9 平方公尺",
"20 平方公尺",
"10 平方公尺"
],
"hint": "先分邊、面、體。",
"exp": "答案：20 平方公尺。面積＝長×寬＝20 平方公尺。",
"diff": 3,
"text": "長方形花圃長 5 公尺、寬 4 公尺，面積是多少？"
},
{
"id": "v5q466",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長面積體積",
"q": "正方形邊長 12 公分，面積是多少？",
"answer": "144 平方公分",
"options": [
"144 平方公分",
"48 平方公分",
"156 平方公分",
"132 平方公分",
"24 平方公分",
"124 平方公分"
],
"hint": "先分邊、面、體。",
"exp": "答案：144 平方公分。邊長乘邊長：12×12＝144 平方公分。",
"diff": 4,
"text": "正方形邊長 12 公分，面積是多少？"
},
{
"id": "v5q467",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長面積體積",
"q": "長方體長 18、寬 12、高 5 公分，體積是多少？",
"answer": "1080 立方公分",
"options": [
"216 立方公分",
"1080 立方公分",
"540 立方公分",
"1098 立方公分",
"150 立方公分",
"980 立方公分"
],
"hint": "先分邊、面、體。",
"exp": "答案：1080 立方公分。體積＝長×寬×高＝1080 立方公分。",
"diff": 5,
"text": "長方體長 18、寬 12、高 5 公分，體積是多少？"
},
{
"id": "v5q468",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長面積體積",
"q": "長方形周長 54 公分，長 18 公分，寬是多少？",
"answer": "9 公分",
"options": [
"10 公分",
"8 公分",
"9 公分",
"18 公分",
"27 公分",
"36 公分"
],
"hint": "先分邊、面、體。",
"exp": "答案：9 公分。周長÷2－長＝寬，54÷2－18＝9。",
"diff": 4,
"text": "長方形周長 54 公分，長 18 公分，寬是多少？"
},
{
"id": "v5q469",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長面積體積",
"q": "三角形底 8 公分、高 7 公分，面積是多少？",
"answer": "28 平方公分",
"options": [
"56 平方公分",
"36 平方公分",
"21 平方公分",
"28 平方公分",
"15 平方公分",
"30 平方公分"
],
"hint": "先分邊、面、體。",
"exp": "答案：28 平方公分。底×高÷2＝28 平方公分。",
"diff": 5,
"text": "三角形底 8 公分、高 7 公分，面積是多少？"
},
{
"id": "v5q470",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "2 公尺是幾公分？",
"answer": "200 公分",
"options": [
"20 公分",
"2000 公分",
"300 公分",
"2 公分",
"200 公分",
"100 公分"
],
"hint": "先想單位關係。",
"exp": "答案：200 公分。1 公尺＝100 公分，2 公尺＝200 公分。",
"diff": 1,
"text": "2 公尺是幾公分？"
},
{
"id": "v5q471",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "一袋米重 3 公斤，是幾公克？",
"answer": "3000 公克",
"options": [
"3000 公克",
"300 公克",
"30 公克",
"4000 公克",
"3 公克",
"2000 公克"
],
"hint": "先想單位關係。",
"exp": "答案：3000 公克。1 公斤＝1000 公克，3 公斤＝3000 公克。",
"diff": 2,
"text": "一袋米重 3 公斤，是幾公克？"
},
{
"id": "v5q472",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "2 公升是幾毫升？",
"answer": "2000 毫升",
"options": [
"200 毫升",
"2000 毫升",
"20 毫升",
"1000 毫升",
"2 毫升",
"3000 毫升"
],
"hint": "先想單位關係。",
"exp": "答案：2000 毫升。1 公升＝1000 毫升，2 公升＝2000 毫升。",
"diff": 1,
"text": "2 公升是幾毫升？"
},
{
"id": "v5q473",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "學校到公園 1 公里 200 公尺，共幾公尺？",
"answer": "1200 公尺",
"options": [
"300 公尺",
"2200 公尺",
"1200 公尺",
"1100 公尺",
"201 公尺",
"1020 公尺"
],
"hint": "先想單位關係。",
"exp": "答案：1200 公尺。1 公里＝1000 公尺，再加 200 公尺，共 1200 公尺。",
"diff": 2,
"text": "學校到公園 1 公里 200 公尺，共幾公尺？"
},
{
"id": "v5q474",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "150 公分是幾公尺幾公分？",
"answer": "1 公尺 50 公分",
"options": [
"2 公尺 50 公分",
"1 公尺 60 公分",
"150 公分",
"1 公尺 50 公分",
"1 公尺",
"1 公尺 5 公分"
],
"hint": "大換小變多。",
"exp": "答案：1 公尺 50 公分。100 公分＝1 公尺，150 公分＝1 公尺 50 公分。",
"diff": 1,
"text": "150 公分是幾公尺幾公分？"
},
{
"id": "v5q475",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "電影長 2 小時，是幾分鐘？",
"answer": "120 分鐘",
"options": [
"200 分鐘",
"180 分鐘",
"60 分鐘",
"121 分鐘",
"120 分鐘",
"100 分鐘"
],
"hint": "先想單位關係。",
"exp": "答案：120 分鐘。1 小時＝60 分鐘，2 小時＝120 分鐘。",
"diff": 2,
"text": "電影長 2 小時，是幾分鐘？"
},
{
"id": "v5q476",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "3 公尺是幾公分？",
"answer": "300 公分",
"options": [
"300 公分",
"30 公分",
"3000 公分",
"400 公分",
"3 公分",
"200 公分"
],
"hint": "先想單位關係。",
"exp": "答案：300 公分。1 公尺＝100 公分，3 公尺＝300 公分。",
"diff": 1,
"text": "3 公尺是幾公分？"
},
{
"id": "v5q477",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "一袋米重 4 公斤，是幾公克？",
"answer": "4000 公克",
"options": [
"400 公克",
"4000 公克",
"40 公克",
"5000 公克",
"4 公克",
"3000 公克"
],
"hint": "先想單位關係。",
"exp": "答案：4000 公克。1 公斤＝1000 公克，4 公斤＝4000 公克。",
"diff": 3,
"text": "一袋米重 4 公斤，是幾公克？"
},
{
"id": "v5q478",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "3 公升是幾毫升？",
"answer": "3000 毫升",
"options": [
"300 毫升",
"30 毫升",
"3000 毫升",
"2000 毫升",
"3 毫升",
"4000 毫升"
],
"hint": "先想單位關係。",
"exp": "答案：3000 毫升。1 公升＝1000 毫升，3 公升＝3000 毫升。",
"diff": 3,
"text": "3 公升是幾毫升？"
},
{
"id": "v5q479",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "學校到公園 2 公里 350 公尺，共幾公尺？",
"answer": "2350 公尺",
"options": [
"550 公尺",
"3350 公尺",
"2250 公尺",
"2350 公尺",
"352 公尺",
"2035 公尺"
],
"hint": "先想單位關係。",
"exp": "答案：2350 公尺。2 公里＝2000 公尺，再加 350 公尺，共 2350 公尺。",
"diff": 3,
"text": "學校到公園 2 公里 350 公尺，共幾公尺？"
},
{
"id": "v5q480",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "230 公分是幾公尺幾公分？",
"answer": "2 公尺 30 公分",
"options": [
"3 公尺 30 公分",
"2 公尺 40 公分",
"230 公分",
"2 公尺",
"2 公尺 30 公分",
"2 公尺 3 公分"
],
"hint": "大換小變多。",
"exp": "答案：2 公尺 30 公分。100 公分＝1 公尺，230 公分＝2 公尺 30 公分。",
"diff": 3,
"text": "230 公分是幾公尺幾公分？"
},
{
"id": "v5q481",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "電影長 3 小時，是幾分鐘？",
"answer": "180 分鐘",
"options": [
"180 分鐘",
"300 分鐘",
"240 分鐘",
"120 分鐘",
"90 分鐘",
"150 分鐘"
],
"hint": "先想單位關係。",
"exp": "答案：180 分鐘。1 小時＝60 分鐘，3 小時＝180 分鐘。",
"diff": 3,
"text": "電影長 3 小時，是幾分鐘？"
},
{
"id": "v5q482",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "4 公尺是幾公分？",
"answer": "400 公分",
"options": [
"40 公分",
"400 公分",
"4000 公分",
"500 公分",
"4 公分",
"300 公分"
],
"hint": "先想單位關係。",
"exp": "答案：400 公分。1 公尺＝100 公分，4 公尺＝400 公分。",
"diff": 3,
"text": "4 公尺是幾公分？"
},
{
"id": "v5q483",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "一袋米重 5 公斤，是幾公克？",
"answer": "5000 公克",
"options": [
"500 公克",
"50 公克",
"5000 公克",
"6000 公克",
"5 公克",
"4000 公克"
],
"hint": "先想單位關係。",
"exp": "答案：5000 公克。1 公斤＝1000 公克，5 公斤＝5000 公克。",
"diff": 3,
"text": "一袋米重 5 公斤，是幾公克？"
},
{
"id": "v5q484",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "4 公升是幾毫升？",
"answer": "4000 毫升",
"options": [
"400 毫升",
"40 毫升",
"3000 毫升",
"4000 毫升",
"4 毫升",
"5000 毫升"
],
"hint": "先想單位關係。",
"exp": "答案：4000 毫升。1 公升＝1000 毫升，4 公升＝4000 毫升。",
"diff": 4,
"text": "4 公升是幾毫升？"
},
{
"id": "v5q485",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "學校到公園 3 公里 500 公尺，共幾公尺？",
"answer": "3500 公尺",
"options": [
"800 公尺",
"4500 公尺",
"3400 公尺",
"503 公尺",
"3500 公尺",
"3050 公尺"
],
"hint": "先想單位關係。",
"exp": "答案：3500 公尺。3 公里＝3000 公尺，再加 500 公尺，共 3500 公尺。",
"diff": 5,
"text": "學校到公園 3 公里 500 公尺，共幾公尺？"
},
{
"id": "v5q486",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "360 公分是幾公尺幾公分？",
"answer": "3 公尺 60 公分",
"options": [
"3 公尺 60 公分",
"4 公尺 60 公分",
"3 公尺 70 公分",
"360 公分",
"3 公尺",
"3 公尺 6 公分"
],
"hint": "大換小變多。",
"exp": "答案：3 公尺 60 公分。100 公分＝1 公尺，360 公分＝3 公尺 60 公分。",
"diff": 4,
"text": "360 公分是幾公尺幾公分？"
},
{
"id": "v5q487",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "電影長 4 小時，是幾分鐘？",
"answer": "240 分鐘",
"options": [
"400 分鐘",
"240 分鐘",
"300 分鐘",
"180 分鐘",
"120 分鐘",
"200 分鐘"
],
"hint": "先想單位關係。",
"exp": "答案：240 分鐘。1 小時＝60 分鐘，4 小時＝240 分鐘。",
"diff": 5,
"text": "電影長 4 小時，是幾分鐘？"
},
{
"id": "v5q488",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何",
"q": "三角形兩個角是 50 度、60 度，第三個角是幾度？",
"answer": "70 度",
"options": [
"80 度",
"60 度",
"70 度",
"90 度",
"50 度",
"110 度"
],
"hint": "標條件，看邊角。",
"exp": "答案：70 度。內角和 180 度：180－50－60＝70 度。",
"diff": 1,
"text": "三角形兩個角是 50 度、60 度，第三個角是幾度？"
},
{
"id": "v5q490",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何",
"q": "35 度的角是什麼角？",
"answer": "銳角",
"options": [
"直角",
"鈍角",
"平角",
"周角",
"銳角",
"優角"
],
"hint": "和直角比大小。",
"exp": "答案：銳角。35 度是銳角。",
"diff": 1,
"text": "35 度的角是什麼角？"
},
{
"id": "v5q491",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何",
"q": "方格紙上有 3 排小正方形，每排 3 個，共有幾個？",
"answer": "9 個",
"options": [
"9 個",
"12 個",
"6 個",
"10 個",
"8 個",
"7 個"
],
"hint": "標條件，看邊角。",
"exp": "答案：9 個。3×3＝9 個。",
"diff": 2,
"text": "方格紙上有 3 排小正方形，每排 3 個，共有幾個？"
},
{
"id": "v5q492",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何",
"q": "正方形有幾條對稱軸？",
"answer": "4 條",
"options": [
"2 條",
"4 條",
"1 條",
"8 條",
"0 條",
"3 條"
],
"hint": "標條件，看邊角。",
"exp": "答案：4 條。正方形有 4 條對稱軸。",
"diff": 1,
"text": "正方形有幾條對稱軸？"
},
{
"id": "v5q493",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何",
"q": "下列哪個圖形四邊都等長、四個角都是直角？",
"answer": "正方形",
"options": [
"長方形",
"菱形",
"正方形",
"梯形",
"平行四邊形",
"三角形"
],
"hint": "想邊和角的條件。",
"exp": "答案：正方形。四邊都等長、四個角都是直角的是正方形。",
"diff": 2,
"text": "下列哪個圖形四邊都等長、四個角都是直角？"
},
{
"id": "v5q494",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何",
"q": "三角形兩個角是 70 度、40 度，第三個角是幾度？",
"answer": "70 度",
"options": [
"80 度",
"60 度",
"90 度",
"70 度",
"71 度",
"110 度"
],
"hint": "標條件，看邊角。",
"exp": "答案：70 度。內角和 180 度：180－70－40＝70 度。",
"diff": 1,
"text": "三角形兩個角是 70 度、40 度，第三個角是幾度？"
},
{
"id": "v5q496",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何",
"q": "90 度的角是什麼角？",
"answer": "直角",
"options": [
"直角",
"銳角",
"鈍角",
"平角",
"周角",
"優角"
],
"hint": "和直角比大小。",
"exp": "答案：直角。90 度是直角。",
"diff": 3,
"text": "90 度的角是什麼角？"
},
{
"id": "v5q497",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何",
"q": "方格紙上有 4 排小正方形，每排 5 個，共有幾個？",
"answer": "20 個",
"options": [
"24 個",
"20 個",
"16 個",
"9 個",
"21 個",
"25 個"
],
"hint": "標條件，看邊角。",
"exp": "答案：20 個。4×5＝20 個。",
"diff": 3,
"text": "方格紙上有 4 排小正方形，每排 5 個，共有幾個？"
},
{
"id": "v5q498",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何",
"q": "長方形有幾條對稱軸？",
"answer": "2 條",
"options": [
"1 條",
"8 條",
"2 條",
"0 條",
"3 條",
"4 條"
],
"hint": "標條件，看邊角。",
"exp": "答案：2 條。長方形有 2 條對稱軸。",
"diff": 3,
"text": "長方形有幾條對稱軸？"
},
{
"id": "v5q499",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何",
"q": "下列哪個圖形只有一組對邊平行？",
"answer": "梯形",
"options": [
"正方形",
"長方形",
"菱形",
"梯形",
"平行四邊形",
"三角形"
],
"hint": "想邊和角的條件。",
"exp": "答案：梯形。只有一組對邊平行的是梯形。",
"diff": 3,
"text": "下列哪個圖形只有一組對邊平行？"
},
{
"id": "v5q500",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何",
"q": "三角形兩個角是 80 度、50 度，第三個角是幾度？",
"answer": "50 度",
"options": [
"60 度",
"40 度",
"90 度",
"80 度",
"50 度",
"130 度"
],
"hint": "標條件，看邊角。",
"exp": "答案：50 度。內角和 180 度：180－80－50＝50 度。",
"diff": 3,
"text": "三角形兩個角是 80 度、50 度，第三個角是幾度？"
},
{
"id": "v5q501",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何",
"q": "三角形三邊長是 4、6、7 公分，它是什麼三角形？",
"answer": "不等邊三角形",
"options": [
"不等邊三角形",
"正三角形",
"等腰三角形",
"直角三角形",
"鈍角三角形",
"等腰直角三角形"
],
"hint": "看邊長是否相等。",
"exp": "答案：不等邊三角形。看三邊是否相等，是不等邊三角形。",
"diff": 3,
"text": "三角形三邊長是 4、6、7 公分，它是什麼三角形？"
},
{
"id": "v5q502",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何",
"q": "120 度的角是什麼角？",
"answer": "鈍角",
"options": [
"銳角",
"鈍角",
"直角",
"平角",
"周角",
"優角"
],
"hint": "和直角比大小。",
"exp": "答案：鈍角。120 度是鈍角。",
"diff": 4,
"text": "120 度的角是什麼角？"
},
{
"id": "v5q503",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何",
"q": "方格紙上有 5 排小正方形，每排 3 個，共有幾個？",
"answer": "15 個",
"options": [
"20 個",
"10 個",
"15 個",
"8 個",
"16 個",
"18 個"
],
"hint": "標條件，看邊角。",
"exp": "答案：15 個。5×3＝15 個。",
"diff": 5,
"text": "方格紙上有 5 排小正方形，每排 3 個，共有幾個？"
},
{
"id": "v5q504",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何",
"q": "正三角形有幾條對稱軸？",
"answer": "3 條",
"options": [
"2 條",
"1 條",
"8 條",
"3 條",
"0 條",
"4 條"
],
"hint": "標條件，看邊角。",
"exp": "答案：3 條。正三角形有 3 條對稱軸。",
"diff": 4,
"text": "正三角形有幾條對稱軸？"
},
{
"id": "v5q505",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何",
"q": "下列哪個圖形兩組對邊分別平行且等長？",
"answer": "平行四邊形",
"options": [
"梯形",
"三角形",
"圓形",
"五邊形",
"平行四邊形",
"等腰三角形"
],
"hint": "想邊和角的條件。",
"exp": "答案：平行四邊形。兩組對邊分別平行且等長的是平行四邊形。",
"diff": 5,
"text": "下列哪個圖形兩組對邊分別平行且等長？"
},
{
"id": "v5q521",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・學校與家庭",
"q": "My sister ___ to school by bus every day.",
"answer": "goes",
"options": [
"goes",
"go",
"going",
"gone",
"went",
"goed"
],
"hint": "想想單字的意思。",
"exp": "答案：goes。主詞是一個人，動詞加 -es。",
"diff": 1,
"text": "My sister ___ to school by bus every day."
},
{
"id": "v5q522",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・學校與家庭",
"q": "There ___ three books on the desk.",
"answer": "are",
"options": [
"is",
"are",
"am",
"be",
"was",
"being"
],
"hint": "想想單字的意思。",
"exp": "答案：are。三本書是複數，用 are。",
"diff": 2,
"text": "There ___ three books on the desk."
},
{
"id": "v5q523",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "疑問句",
"unitId": "en-g4-question",
"tag": "英文・學校與家庭",
"q": "___ book is this? It's mine.",
"answer": "Whose",
"options": [
"Who",
"What",
"Whose",
"Where",
"When",
"Why"
],
"hint": "想想單字的意思。",
"exp": "答案：Whose。問「誰的」用 Whose。",
"diff": 1,
"text": "___ book is this? It's mine."
},
{
"id": "v5q524",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・學校與家庭",
"q": "My mother cooks dinner ___ the kitchen.",
"answer": "in",
"options": [
"on",
"at",
"under",
"in",
"between",
"of"
],
"hint": "想想單字的意思。",
"exp": "答案：in。在廚房裡用 in。",
"diff": 2,
"text": "My mother cooks dinner ___ the kitchen."
},
{
"id": "v5q525",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・學校與家庭",
"q": "He ___ his homework after dinner.",
"answer": "does",
"options": [
"do",
"doing",
"done",
"did",
"does",
"doed"
],
"hint": "想想單字的意思。",
"exp": "答案：does。主詞是一個人，do 變 does。",
"diff": 1,
"text": "He ___ his homework after dinner."
},
{
"id": "v5q526",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・學校與家庭",
"q": "Our classroom is ___ than theirs.",
"answer": "bigger",
"options": [
"bigger",
"big",
"biggest",
"more big",
"most big",
"biger"
],
"hint": "想想單字的意思。",
"exp": "答案：bigger。比較兩者用比較級 bigger。",
"diff": 2,
"text": "Our classroom is ___ than theirs."
},
{
"id": "v5q527",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "疑問句",
"unitId": "en-g4-question",
"tag": "英文・學校與家庭",
"q": "___ does your father do? He is a farmer.",
"answer": "What",
"options": [
"Who",
"What",
"Where",
"When",
"Why",
"Whose"
],
"hint": "想想單字的意思。",
"exp": "答案：What。問職業用 What。",
"diff": 3,
"text": "___ does your father do? He is a farmer."
},
{
"id": "v5q528",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・學校與家庭",
"q": "She has two ___.（她有兩個哥哥）",
"answer": "brothers",
"options": [
"brother",
"brothers'",
"brothers",
"brotheres",
"cousin",
"brother's"
],
"hint": "想想單字的意思。",
"exp": "答案：brothers。兩個以上加 -s。",
"diff": 3,
"text": "She has two ___.（她有兩個哥哥）"
},
{
"id": "v5q529",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・學校與家庭",
"q": "We ___ English on Mondays.",
"answer": "have",
"options": [
"has",
"having",
"haves",
"have",
"had",
"haved"
],
"hint": "想想單字的意思。",
"exp": "答案：have。We 用原形 have。",
"diff": 3,
"text": "We ___ English on Mondays."
},
{
"id": "v5q530",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・學校與家庭",
"q": "The library is ___ the classroom.（圖書館在教室旁邊）",
"answer": "next to",
"options": [
"between",
"under",
"behind of",
"in front",
"next to",
"on"
],
"hint": "想想單字的意思。",
"exp": "答案：next to。旁邊是 next to。",
"diff": 3,
"text": "The library is ___ the classroom.（圖書館在教室旁邊）"
},
{
"id": "v5q531",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "疑問句",
"unitId": "en-g4-question",
"tag": "英文・學校與家庭",
"q": "___ is your school? It's near my home.",
"answer": "Where",
"options": [
"Where",
"What",
"Who",
"Whose",
"When",
"Why"
],
"hint": "想想單字的意思。",
"exp": "答案：Where。問地點用 Where。",
"diff": 3,
"text": "___ is your school? It's near my home."
},
{
"id": "v5q532",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・學校與家庭",
"q": "My grandparents ___ in the countryside.",
"answer": "live",
"options": [
"lives",
"live",
"living",
"liveds",
"lived",
"to live"
],
"hint": "想想單字的意思。",
"exp": "答案：live。複數主詞用原形 live。",
"diff": 3,
"text": "My grandparents ___ in the countryside."
},
{
"id": "v5q533",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・學校與家庭",
"q": "This is ___ umbrella.（這是我的雨傘）",
"answer": "my",
"options": [
"I",
"me",
"my",
"mine",
"myself",
"mines"
],
"hint": "想想單字的意思。",
"exp": "答案：my。名詞前用所有格 my。",
"diff": 4,
"text": "This is ___ umbrella.（這是我的雨傘）"
},
{
"id": "v5q534",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・學校與家庭",
"q": "She is the ___ student in our class.",
"answer": "tallest",
"options": [
"taller",
"tall",
"more tall",
"tallest",
"most tall",
"tallist"
],
"hint": "想想單字的意思。",
"exp": "答案：tallest。全班最高用最高級 tallest。",
"diff": 5,
"text": "She is the ___ student in our class."
},
{
"id": "v5q535",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "疑問句",
"unitId": "en-g4-question",
"tag": "英文・學校與家庭",
"q": "___ you help your mother at home?",
"answer": "Do",
"options": [
"Does",
"Is",
"Are",
"Did",
"Do",
"Am"
],
"hint": "想想單字的意思。",
"exp": "答案：Do。you 開頭的問句用 Do。",
"diff": 4,
"text": "___ you help your mother at home?"
},
{
"id": "r12g4001",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（河邊的舊橋）",
"q": "舊木橋扶手上的記號是什麼？",
"answer": "孩子們量身高刻下的記號",
"options": [
"修橋工人留下的記號",
"遊客亂刻的字",
"孩子們量身高刻下的記號",
"村長刻的村名",
"洪水沖出的痕跡",
"小鳥啄出來的痕跡"
],
"hint": "想想爺爺說的話。",
"exp": "答案：孩子們量身高刻下的記號。每年生日刻一刀，看自己長高多少。",
"passage": "pass-g4-11",
"passageOrder": 1,
"diff": 2,
"text": "舊木橋扶手上的記號是什麼？"
},
{
"id": "r12g4002",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（河邊的舊橋）",
"q": "年輕人為什麼希望蓋新橋？",
"answer": "讓救護車和貨車順利通過",
"options": [
"讓救護車和貨車順利通過",
"水泥橋比較便宜",
"舊橋太窄不能散步",
"新橋比較漂亮",
"想拆掉扶手記號",
"想在橋上開商店"
],
"hint": "想想年輕人擔心的事。",
"exp": "答案：讓救護車和貨車順利通過。年輕人擔心舊橋的安全與通行。",
"passage": "pass-g4-11",
"passageOrder": 2,
"diff": 2,
"text": "年輕人為什麼希望蓋新橋？"
},
{
"id": "r12g4003",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（河邊的舊橋）",
"q": "最後大家決定怎麼做？",
"answer": "新橋蓋在旁邊，舊橋修好給行人散步",
"options": [
"不蓋新橋只修舊橋",
"新橋蓋在旁邊，舊橋修好給行人散步",
"封閉舊橋不讓人走",
"拆掉舊橋只蓋新橋",
"把舊橋搬到別的村子",
"請別的村子來修橋"
],
"hint": "想想三次會議的結果。",
"exp": "答案：新橋蓋在旁邊，舊橋修好給行人散步，記號也完整保留。",
"passage": "pass-g4-11",
"passageOrder": 3,
"diff": 4,
"text": "最後大家決定怎麼做？"
},
{
"id": "r12g4004",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（河邊的舊橋）",
"q": "「橋板被歲月磨得發亮」這句話表示什麼？",
"answer": "橋用了很久，很多人走過",
"options": [
"有人天天擦橋",
"橋用了很久，很多人走過",
"橋板被太陽曬亮",
"橋板是金子做的",
"橋是新蓋的",
"橋板上塗了亮光漆"
],
"hint": "想想歲月的意思。",
"exp": "答案：橋用了很久，很多人走過，所以橋板被磨得發亮。",
"passage": "pass-g4-11",
"passageOrder": 4,
"diff": 3,
"text": "「橋板被歲月磨得發亮」這句話表示什麼？"
},
{
"id": "r12g4005",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（河邊的舊橋）",
"q": "這篇文章主要在寫什麼？",
"answer": "新舊橋並存，保留回憶也顧安全",
"options": [
"爺爺和孫子的感情",
"量身高的方法",
"蓋水泥橋的過程",
"颱風的可怕",
"新舊橋並存，保留回憶也顧安全",
"村長的工作很辛苦"
],
"hint": "想想大家的決定。",
"exp": "答案：新舊橋並存，保留回憶也顧安全。這是全篇的核心。",
"passage": "pass-g4-11",
"passageOrder": 5,
"diff": 4,
"text": "這篇文章主要在寫什麼？"
},
{
"id": "r12g4006",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（圖書館的志工）",
"q": "小妍在圖書館負責什麼工作？",
"answer": "把還回來的書放回書架",
"options": [
"教同學寫功課",
"借書給同學",
"修理破掉的書",
"打掃圖書館地板",
"把還回來的書放回書架",
"幫同學包書套"
],
"hint": "想想她報名志工後的事。",
"exp": "答案：把還回來的書放回書架。",
"passage": "pass-g4-12",
"passageOrder": 1,
"diff": 2,
"text": "小妍在圖書館負責什麼工作？"
},
{
"id": "r12g4007",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（圖書館的志工）",
"q": "小妍一開始常把書放錯位置，後來怎麼改進？",
"answer": "先看書背編號再對照書架標籤",
"options": [
"把書全部堆在桌上",
"把書架標籤撕掉",
"請同學自己找",
"先看書背編號再對照書架標籤",
"只放自己喜歡的書",
"請林老師幫她放"
],
"hint": "想想林老師教的方法。",
"exp": "答案：先看書背編號再對照書架標籤，一本一本慢慢來。",
"passage": "pass-g4-12",
"passageOrder": 2,
"diff": 2,
"text": "小妍一開始常把書放錯位置，後來怎麼改進？"
},
{
"id": "r12g4008",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（圖書館的志工）",
"q": "小妍為什麼做「推薦書單」？",
"answer": "低年級同學不知道要借什麼書",
"options": [
"書架太空了",
"林老師要求的作業",
"低年級同學不知道要借什麼書",
"想參加比賽",
"要賣書賺錢",
"她想當上班長"
],
"hint": "想想她發現的問題。",
"exp": "答案：低年級同學不知道要借什麼書，她把喜歡的故事書做成小卡片推薦。",
"passage": "pass-g4-12",
"passageOrder": 3,
"diff": 3,
"text": "小妍為什麼做「推薦書單」？"
},
{
"id": "r12g4009",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（圖書館的志工）",
"q": "林老師表揚小妍的原因是什麼？",
"answer": "她讓更多人愛上閱讀",
"options": [
"她讓更多人愛上閱讀",
"她每天最早到校",
"她把圖書館打掃乾淨",
"她成績進步很多",
"她借了很多書",
"她修好了很多破書"
],
"hint": "想想晨會上說的話。",
"exp": "答案：她讓更多人愛上閱讀，不只整理書而已。",
"passage": "pass-g4-12",
"passageOrder": 4,
"diff": 4,
"text": "林老師表揚小妍的原因是什麼？"
},
{
"id": "r12g4010",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（圖書館的志工）",
"q": "從小妍身上可以學到什麼？",
"answer": "主動幫忙並用心觀察別人的需要",
"options": [
"做事要快不要慢",
"主動幫忙並用心觀察別人的需要",
"志工可以不用寫功課",
"推薦書單要畫得漂亮",
"圖書館要安靜",
"做志工可以得到獎品"
],
"hint": "想想她做的兩件事。",
"exp": "答案：主動幫忙並用心觀察別人的需要。她整理書，也為低年級做推薦書單。",
"passage": "pass-g4-12",
"passageOrder": 5,
"diff": 4,
"text": "從小妍身上可以學到什麼？"
},
{
"id": "r12g4011",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（山裡的氣象站）",
"q": "陳叔叔每天清晨六點要做什麼？",
"answer": "記錄溫度、濕度和風速",
"options": [
"修理氣象站的屋頂",
"記錄溫度、濕度和風速",
"去山下買早餐",
"帶遊客爬山",
"餵山上的小鳥",
"打掃氣象站的院子"
],
"hint": "想想他的工作。",
"exp": "答案：記錄溫度、濕度和風速，再傳回山下的氣象局。",
"passage": "pass-g4-13",
"passageOrder": 1,
"diff": 2,
"text": "陳叔叔每天清晨六點要做什麼？"
},
{
"id": "r12g4012",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（山裡的氣象站）",
"q": "陳叔叔為什麼不全用自動儀器？",
"answer": "機器看不出雲的變化，經驗加儀器才準",
"options": [
"機器看不出雲的變化，經驗加儀器才準",
"自動儀器太貴",
"儀器太重搬不上山",
"山上沒有電",
"他不會用機器",
"山上的風太大會吹壞機器"
],
"hint": "想想他說的話。",
"exp": "答案：機器看不出雲的變化，經驗加儀器才準。",
"passage": "pass-g4-13",
"passageOrder": 2,
"diff": 2,
"text": "陳叔叔為什麼不全用自動儀器？"
},
{
"id": "r12g4013",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（山裡的氣象站）",
"q": "颱風來臨前，陳叔叔幫了村莊什麼忙？",
"answer": "提前發現風向改變，通知撤離",
"options": [
"送食物到村莊",
"修好被吹壞的屋頂",
"幫大家搬家具",
"開車載大家下山",
"提前發現風向改變，通知撤離",
"幫村莊蓋新的房子"
],
"hint": "想想去年夏天的事。",
"exp": "答案：提前發現風向改變，通知撤離，讓大家平安度過。",
"passage": "pass-g4-13",
"passageOrder": 3,
"diff": 4,
"text": "颱風來臨前，陳叔叔幫了村莊什麼忙？"
},
{
"id": "r12g4014",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（山裡的氣象站）",
"q": "孩子送的卡片為什麼讓陳叔叔覺得溫暖？",
"answer": "代表大家感謝他的辛苦",
"options": [
"卡片畫得很漂亮",
"卡片是買來的",
"卡片很大張",
"上面有太陽和彩虹",
"代表大家感謝他的辛苦",
"卡片裡夾著錢"
],
"hint": "想想卡片背後的心意。",
"exp": "答案：代表大家感謝他的辛苦，所以他說是最溫暖的禮物。",
"passage": "pass-g4-13",
"passageOrder": 4,
"diff": 3,
"text": "孩子送的卡片為什麼讓陳叔叔覺得溫暖？"
},
{
"id": "r12g4015",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（山裡的氣象站）",
"q": "這篇文章主要介紹什麼？",
"answer": "山上氣象站觀測員的工作與付出",
"options": [
"如何預測颱風",
"山上冬天的景色",
"自動儀器的用法",
"山上氣象站觀測員的工作與付出",
"爬山要注意的事",
"颱風形成的原因"
],
"hint": "想想全篇的重點。",
"exp": "答案：山上氣象站觀測員的工作與付出。",
"passage": "pass-g4-13",
"passageOrder": 5,
"diff": 4,
"text": "這篇文章主要介紹什麼？"
},
{
"id": "r12g4016",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（夜市減塑行動）",
"q": "阿凱為什麼組成「減塑小隊」？",
"answer": "夜市垃圾桶塞滿塑膠袋和餐具",
"options": [
"想參加學校比賽",
"老師規定的作業",
"攤商請他幫忙",
"夜市垃圾桶塞滿塑膠袋和餐具",
"想賺零用錢",
"想上電視出名"
],
"hint": "想想他看到的景象。",
"exp": "答案：夜市垃圾桶塞滿塑膠袋和餐具，他看不下去。",
"passage": "pass-g4-14",
"passageOrder": 1,
"diff": 2,
"text": "阿凱為什麼組成「減塑小隊」？"
},
{
"id": "r12g4017",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（夜市減塑行動）",
"q": "攤商一開始為什麼不敢減塑？",
"answer": "怕客人嫌麻煩",
"options": [
"怕客人嫌麻煩",
"不知道怎麼做",
"客人要求用塑膠袋",
"塑膠袋比較便宜",
"政府不准",
"怕被警察罰錢"
],
"hint": "想想訪問的結果。",
"exp": "答案：怕客人嫌麻煩。許多老闆也想減塑，卻有顧慮。",
"passage": "pass-g4-14",
"passageOrder": 2,
"diff": 2,
"text": "攤商一開始為什麼不敢減塑？"
},
{
"id": "r12g4018",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（夜市減塑行動）",
"q": "集點卡的規則是什麼？",
"answer": "自備餐具蓋章，集滿十個換飲料",
"options": [
"自備餐具蓋章，集滿十個換飲料",
"自備袋子打五折",
"蓋章可以抽獎",
"買十次送一次",
"集滿十個章換餐具",
"自備餐具就送一份點心"
],
"hint": "想想小隊的設計。",
"exp": "答案：自備餐具蓋章，集滿十個換飲料。",
"passage": "pass-g4-14",
"passageOrder": 3,
"diff": 2,
"text": "集點卡的規則是什麼？"
},
{
"id": "r12g4019",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（夜市減塑行動）",
"q": "兩個月後，夜市有什麼改變？",
"answer": "更多人自備餐盒，垃圾少了一半",
"options": [
"垃圾變更多了",
"夜市關門了",
"攤商變少了",
"更多人自備餐盒，垃圾少了一半",
"客人變少了",
"夜市開始禁止賣飲料"
],
"hint": "想想阿姨說的話。",
"exp": "答案：更多人自備餐盒，垃圾少了一半，打烊也輕鬆。",
"passage": "pass-g4-14",
"passageOrder": 4,
"diff": 4,
"text": "兩個月後，夜市有什麼改變？"
},
{
"id": "r12g4020",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（夜市減塑行動）",
"q": "「改變，不一定要很大聲」是什麼意思？",
"answer": "小行動累積也能帶來大改變",
"options": [
"海報標題要小字",
"改變要慢慢來不要急",
"說話要小聲",
"不要告訴別人",
"小行動累積也能帶來大改變",
"改變要靠大聲喊口號"
],
"hint": "想想阿凱的信念。",
"exp": "答案：小行動累積也能帶來大改變，一點一點就能讓夜市更乾淨。",
"passage": "pass-g4-14",
"passageOrder": 5,
"diff": 4,
"text": "「改變，不一定要很大聲」是什麼意思？"
},
{
"id": "r12g4021",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（爺爺的修車店）",
"q": "爺爺的修車店開了多久？",
"answer": "四十年",
"options": [
"五年",
"十年",
"四十年",
"一百年",
"二十年",
"三十年"
],
"hint": "想想文章開頭。",
"exp": "答案：四十年。爺爺在巷口修了四十年的腳踏車。",
"passage": "pass-g4-15",
"passageOrder": 1,
"diff": 2,
"text": "爺爺的修車店開了多久？"
},
{
"id": "r12g4022",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（爺爺的修車店）",
"q": "爺爺為什麼不退休？",
"answer": "覺得車子壞了就丟太可惜",
"options": [
"客人一直拜託他",
"店租還沒到期",
"孫子不讓他退休",
"想賺更多錢",
"覺得車子壞了就丟太可惜",
"店裡的工具捨不得丟"
],
"hint": "想想爺爺說的話。",
"exp": "答案：覺得車子壞了就丟太可惜，修好還能再騎很多年。",
"passage": "pass-g4-15",
"passageOrder": 2,
"diff": 2,
"text": "爺爺為什麼不退休？"
},
{
"id": "r12g4023",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（爺爺的修車店）",
"q": "小宇暑假在店裡學了什麼？",
"answer": "補輪胎和調煞車",
"options": [
"賣腳踏車",
"騎腳踏車",
"補輪胎和調煞車",
"畫感謝卡",
"擦工具",
"做腳踏車的骨架"
],
"hint": "想想他幫忙做的事。",
"exp": "答案：補輪胎和調煞車。",
"passage": "pass-g4-15",
"passageOrder": 3,
"diff": 2,
"text": "小宇暑假在店裡學了什麼？"
},
{
"id": "r12g4024",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（爺爺的修車店）",
"q": "小宇修好粉紅色腳踏車後，懂了什麼？",
"answer": "爺爺修的不只是車，還有回憶",
"options": [
"粉紅色車最難修",
"修車可以賺糖果",
"妹妹很開心",
"爺爺修的不只是車，還有回憶",
"補輪胎很簡單",
"修車是很輕鬆的工作"
],
"hint": "想想他最後的決定。",
"exp": "答案：爺爺修的不只是車，還有回憶，所以他決定學手藝讓小店繼續開。",
"passage": "pass-g4-15",
"passageOrder": 4,
"diff": 3,
"text": "小宇修好粉紅色腳踏車後，懂了什麼？"
},
{
"id": "r12g4025",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "主旨",
"unitId": "CHI-R-G4-01",
"tag": "國語・閱讀理解（爺爺的修車店）",
"q": "這篇文章主要想表達什麼？",
"answer": "珍惜舊物與手藝的傳承",
"options": [
"暑假要幫忙做家事",
"開店要擦工具",
"珍惜舊物與手藝的傳承",
"腳踏車的種類",
"鄰居妹妹的故事",
"修車可以賺很多錢"
],
"hint": "想想爺爺和小宇的想法。",
"exp": "答案：珍惜舊物與手藝的傳承。",
"passage": "pass-g4-15",
"passageOrder": 5,
"diff": 4,
"text": "這篇文章主要想表達什麼？"
},
{
"id": "r12g4026",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「雪中送炭」的意思是什麼？",
"answer": "在別人困難時給予幫助",
"options": [
"冬天送炭取暖",
"在雪地裡生火",
"送禮物給朋友",
"下雪天很冷",
"在別人困難時給予幫助",
"在雪地裡堆雪人"
],
"hint": "想想困難時伸出援手。",
"exp": "答案：在別人困難時給予幫助。「雪中送炭」比喻在別人困難時給予幫助。",
"diff": 2,
"text": "成語「雪中送炭」的意思是什麼？"
},
{
"id": "r12g4028",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「一舉兩得」的意思是什麼？",
"answer": "做一件事得到兩種好處",
"options": [
"做一件事得到兩種好處",
"舉起兩樣東西",
"得到兩份禮物",
"兩個人一起做事",
"一次拿兩個",
"兩個人都得獎"
],
"hint": "想想一件事兩好處。",
"exp": "答案：做一件事得到兩種好處。「一舉兩得」指做一件事得到兩種好處。",
"diff": 2,
"text": "成語「一舉兩得」的意思是什麼？"
},
{
"id": "r12g4030",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「不恥下問」的意思是什麼？",
"answer": "不以向地位低的人請教為羞恥",
"options": [
"不以向地位低的人請教為羞恥",
"只問老師",
"低頭問問題",
"不喜歡問問題",
"問問題很丟臉",
"不喜歡向別人學習"
],
"hint": "想想謙虛請教。",
"exp": "答案：不以向地位低的人請教為羞恥。「不恥下問」指不以向不如自己的人請教為羞恥。",
"diff": 2,
"text": "成語「不恥下問」的意思是什麼？"
},
{
"id": "r12g4032",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「熟能生巧」的意思是什麼？",
"answer": "熟練了就能找到竅門",
"options": [
"熟悉的人很巧",
"熟了就好吃",
"生巧克力",
"巧克力很熟",
"熟練了就能找到竅門",
"做菜要煮熟"
],
"hint": "想想練習的結果。",
"exp": "答案：熟練了就能找到竅門。「熟能生巧」指熟練了就能找到竅門。",
"diff": 2,
"text": "成語「熟能生巧」的意思是什麼？"
},
{
"id": "r12g4034",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「異想天開」的意思是什麼？",
"answer": "想法奇特不切實際",
"options": [
"想飛上天",
"做白日夢",
"想法奇特不切實際",
"想像力豐富",
"天開了",
"天空突然放晴"
],
"hint": "想想不切實際的想法。",
"exp": "答案：想法奇特不切實際。「異想天開」指想法奇特、不切實際。",
"diff": 2,
"text": "成語「異想天開」的意思是什麼？"
},
{
"id": "r12g4036",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「眉開眼笑」的意思是什麼？",
"answer": "非常高興的樣子",
"options": [
"非常高興的樣子",
"笑得很小聲",
"眼睛在笑",
"眉毛打開",
"眉毛和眼睛",
"眉毛很濃"
],
"hint": "想想高興的表情。",
"exp": "答案：非常高興的樣子。「眉開眼笑」形容非常高興。",
"diff": 2,
"text": "成語「眉開眼笑」的意思是什麼？"
},
{
"id": "r12g4038",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「興高采烈」的意思是什麼？",
"answer": "興致高昂、非常高興",
"options": [
"高聲唱歌",
"興致高昂、非常高興",
"採花很高興",
"采烈是人名",
"興奮地跑",
"很生氣的樣子"
],
"hint": "想想高興熱烈的樣子。",
"exp": "答案：興致高昂、非常高興。「興高采烈」形容興致高昂、非常高興。",
"diff": 2,
"text": "成語「興高采烈」的意思是什麼？"
},
{
"id": "r12g4040",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「大公無私」的意思是什麼？",
"answer": "公正不偏私",
"options": [
"大家都無私",
"沒有私心藏東西",
"公開的秘密",
"公正不偏私",
"公公很大",
"公事很多"
],
"hint": "想想公正的意思。",
"exp": "答案：公正不偏私。「大公無私」指公正不偏私。",
"diff": 2,
"text": "成語「大公無私」的意思是什麼？"
},
{
"id": "r12g4043",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「見義勇為」的意思是什麼？",
"answer": "看到正義的事就勇敢去做",
"options": [
"看見就勇敢",
"勇敢的人",
"義氣很重",
"見面就做事",
"看到正義的事就勇敢去做",
"看到東西就想要"
],
"hint": "想想正義與勇敢。",
"exp": "答案：看到正義的事就勇敢去做。「見義勇為」指看到正義的事就勇敢去做。",
"diff": 4,
"text": "成語「見義勇為」的意思是什麼？"
},
{
"id": "r12g4045",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「眾志成城」的意思是什麼？",
"answer": "大家團結力量大",
"options": [
"眾人志向",
"大家團結力量大",
"城市很堅固",
"很多人蓋城牆",
"志氣很高",
"很多人住在城裡"
],
"hint": "想想團結的力量。",
"exp": "答案：大家團結力量大。「眾志成城」比喻大家團結力量大。",
"diff": 4,
"text": "成語「眾志成城」的意思是什麼？"
},
{
"id": "r12g4047",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「循序漸進」的意思是什麼？",
"answer": "按順序逐步前進",
"options": [
"順序很亂",
"循序是人名",
"進步很快",
"慢慢走路",
"按順序逐步前進",
"跳著前進"
],
"hint": "想想一步一步來。",
"exp": "答案：按順序逐步前進。「循序漸進」指按順序逐步前進。",
"diff": 4,
"text": "成語「循序漸進」的意思是什麼？"
},
{
"id": "r12g4049",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「鍥而不捨」的意思是什麼？",
"answer": "堅持不放棄",
"options": [
"堅持不放棄",
"捨不得東西",
"雕刻很努力",
"不捨得放手",
"刻東西不捨得",
"喜歡收集東西"
],
"hint": "想想堅持到底。",
"exp": "答案：堅持不放棄。「鍥而不捨」指堅持不放棄。",
"diff": 4,
"text": "成語「鍥而不捨」的意思是什麼？"
},
{
"id": "r12g4051",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「孜孜不倦」的意思是什麼？",
"answer": "勤奮努力不疲倦",
"options": [
"努力睡覺",
"勤奮努力不疲倦",
"疲倦不堪",
"不倦是鳥",
"孜孜是人名",
"做事很快就累了"
],
"hint": "想想勤奮的樣子。",
"exp": "答案：勤奮努力不疲倦。「孜孜不倦」形容勤奮努力不疲倦。",
"diff": 4,
"text": "成語「孜孜不倦」的意思是什麼？"
},
{
"id": "r12g4053",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「才華洋溢」的意思是什麼？",
"answer": "才華非常出眾",
"options": [
"溢出來了",
"才華很多水",
"才華流出來",
"才華非常出眾",
"洋溢是海",
"很會游泳"
],
"hint": "想想才華出眾。",
"exp": "答案：才華非常出眾。「才華洋溢」形容才華非常出眾。",
"diff": 4,
"text": "成語「才華洋溢」的意思是什麼？"
},
{
"id": "r12g4055",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "成語",
"unitId": "CHI-W-G4-01",
"tag": "國語・成語",
"q": "成語「活靈活現」的意思是什麼？",
"answer": "生動逼真",
"options": [
"靈活地出現",
"現身說法",
"活潑好動",
"活著的靈魂",
"生動逼真",
"活著回來"
],
"hint": "想想生動的描寫。",
"exp": "答案：生動逼真。「活靈活現」形容生動逼真。",
"diff": 4,
"text": "成語「活靈活現」的意思是什麼？"
},
{
"id": "r12g4056",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "哪一句沒有語病？",
"answer": "他不但聰明，而且很努力。",
"options": [
"他因為聰明，而且很努力。",
"他雖然聰明，而且很努力。",
"他不但聰明，所以很努力。",
"他不但聰明，但是很努力。",
"他不但聰明，而且很努力。",
"他不但聰明，因為很努力。"
],
"hint": "想想關聯詞的搭配。",
"exp": "答案：他不但聰明，而且很努力。。「不但……而且」搭配正確。",
"diff": 3,
"text": "哪一句沒有語病？"
},
{
"id": "r12g4058",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "選出沒有語病的句子：",
"answer": "他把功課寫完了。",
"options": [
"他被功課寫完了。",
"他把功課寫完的。",
"他把功課寫完了嗎的。",
"他把功課寫完了。",
"功課把他寫完了。",
"他功課把寫完了。"
],
"hint": "想想把字句的用法。",
"exp": "答案：他把功課寫完了。。「他把功課寫完了」語意完整正確。",
"diff": 3,
"text": "選出沒有語病的句子："
},
{
"id": "r12g4060",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "哪一句有語病？",
"answer": "他大約跑了十公里左右。",
"options": [
"他跑了十公里。",
"他跑得很遠。",
"他跑了十公里左右。",
"他大約跑了十公里左右。",
"他大約跑了十公里。",
"他大約跑了十圈。"
],
"hint": "想想重複的詞語。",
"exp": "答案：他大約跑了十公里左右。。「大約」和「左右」重複，是語病。",
"diff": 3,
"text": "哪一句有語病？"
},
{
"id": "r12g4062",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "表達正確的是哪一句？",
"answer": "雖然很累，但是他還是堅持跑完。",
"options": [
"如果很累，但是他還是堅持跑完。",
"雖然很累，但是他還是堅持跑完。",
"因為很累，但是他還是堅持跑完。",
"不但很累，但是他還是堅持跑完。",
"雖然很累，所以他還是堅持跑完。",
"只要很累，但是他還是堅持跑完。"
],
"hint": "想想轉折關係。",
"exp": "答案：雖然很累，但是他還是堅持跑完。。「雖然……但是」表示轉折，搭配正確。",
"diff": 3,
"text": "表達正確的是哪一句？"
},
{
"id": "r12g4065",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "下列句子哪一句正確？",
"answer": "老師的話深深地感動了我。",
"options": [
"老師的話深深地感動了我。",
"老師的話深深地感動了我的。",
"深深地老師的話感動我。",
"我深深地被老師的話感動了的。",
"老師的話感動深深地我。",
"老師的話深深地感動我了的。"
],
"hint": "想想語序是否通順。",
"exp": "答案：老師的話深深地感動了我。。「老師的話深深地感動了我」正確。",
"diff": 4,
"text": "下列句子哪一句正確？"
},
{
"id": "r12g4067",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "選出通順正確的句子：",
"answer": "他是我們班最高的學生。",
"options": [
"他是我們班最高的學生。",
"他是我們班最最高的學生。",
"他是我們班最高的學生之一的。",
"他是我們班最高的一個學生之一。",
"他是我們班比較最高的學生。",
"他是我們班非常最高的學生。"
],
"hint": "想想最高級的用法。",
"exp": "答案：他是我們班最高的學生。。「最高的學生」正確，「之一」與最高矛盾。",
"diff": 4,
"text": "選出通順正確的句子："
},
{
"id": "r12g4069",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "病句",
"unitId": "CHI-S-G4-01",
"tag": "國語・病句",
"q": "哪一句的說法正確？",
"answer": "他一邊走路，一邊唱歌。",
"options": [
"他一邊走路，而且唱歌。",
"他一邊走路，如果唱歌。",
"他一邊走路，一邊唱歌。",
"他一邊走路，所以唱歌。",
"他一邊走路，但是唱歌。",
"他一邊走路，因為唱歌。"
],
"hint": "想想同時進行。",
"exp": "答案：他一邊走路，一邊唱歌。。「一邊……一邊」表示同時進行。",
"diff": 4,
"text": "哪一句的說法正確？"
},
{
"id": "r12g4070",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "「月亮像一面鏡子」用了什麼修辭？",
"answer": "譬喻",
"options": [
"譬喻",
"誇飾",
"擬人",
"排比",
"反問",
"設問"
],
"hint": "想想用像來比喻。",
"exp": "答案：譬喻。用「像」把月亮比作鏡子，是譬喻。",
"diff": 3,
"text": "「月亮像一面鏡子」用了什麼修辭？"
},
{
"id": "r12g4072",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "哪一句用了譬喻？",
"answer": "星星像鑽石一樣閃亮。",
"options": [
"星星出來了。",
"星星多得數不清。",
"星星在天上眨眼睛。",
"星星像鑽石一樣閃亮。",
"我喜歡看星星。",
"星星一閃一閃的。"
],
"hint": "想想哪句有比喻。",
"exp": "答案：星星像鑽石一樣閃亮。。「星星像鑽石」是譬喻。",
"diff": 3,
"text": "哪一句用了譬喻？"
},
{
"id": "r12g4074",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "譬喻句通常會出現哪個詞？",
"answer": "像",
"options": [
"嗎",
"的",
"像",
"呢",
"了",
"吧"
],
"hint": "想想比喻的標誌。",
"exp": "答案：像。譬喻常用「像、如、彷彿」等詞。",
"diff": 3,
"text": "譬喻句通常會出現哪個詞？"
},
{
"id": "r12g4077",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "「書是知識的鑰匙」把書比作什麼？",
"answer": "鑰匙",
"options": [
"鑰匙",
"寶藏",
"知識",
"大門",
"老師",
"門鎖"
],
"hint": "想想書的作用。",
"exp": "答案：鑰匙。把書比作鑰匙，能打開知識的大門。",
"diff": 4,
"text": "「書是知識的鑰匙」把書比作什麼？"
},
{
"id": "r12g4079",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "哪一句不是譬喻？",
"answer": "小鳥在樹上唱歌。",
"options": [
"月亮像盤子一樣圓。",
"樹葉像小船一樣漂。",
"雪花像羽毛一樣輕。",
"小鳥在樹上唱歌。",
"小鳥像歌手一樣唱歌。",
"雲朵像棉花一樣白。"
],
"hint": "想想哪句沒有比喻。",
"exp": "答案：小鳥在樹上唱歌。。「小鳥在樹上唱歌」沒有比喻。",
"diff": 4,
"text": "哪一句不是譬喻？"
},
{
"id": "r12g4081",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "譬喻",
"unitId": "CHI-S-G4-02",
"tag": "國語・譬喻",
"q": "譬喻的作用是什麼？",
"answer": "讓描寫更生動形象",
"options": [
"讓描寫更生動形象",
"讓文章更難懂",
"表示疑問",
"讓句子更長",
"增加字數",
"表示命令"
],
"hint": "想想比喻的效果。",
"exp": "答案：讓描寫更生動形象。譬喻能讓描寫更生動形象。",
"diff": 4,
"text": "譬喻的作用是什麼？"
},
{
"id": "r12g4082",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "「小草探出頭來，好奇地看著世界」用了什麼修辭？",
"answer": "擬人",
"options": [
"譬喻",
"擬人",
"誇飾",
"排比",
"對偶",
"設問"
],
"hint": "想想小草像人一樣。",
"exp": "答案：擬人。把小草寫得像人一樣好奇，是擬人。",
"diff": 3,
"text": "「小草探出頭來，好奇地看著世界」用了什麼修辭？"
},
{
"id": "r12g4084",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "「太陽公公露出了笑臉」把太陽寫成什麼？",
"answer": "人",
"options": [
"鏡子",
"人",
"盤子",
"燈籠",
"火球",
"氣球"
],
"hint": "想想公公和笑臉。",
"exp": "答案：人。把太陽寫成人（公公、笑臉），是擬人。",
"diff": 3,
"text": "「太陽公公露出了笑臉」把太陽寫成什麼？"
},
{
"id": "r12g4086",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "下列哪一句用了擬人？",
"answer": "小溪歡快地奔跑著。",
"options": [
"小溪流向大海。",
"我去小溪玩水。",
"小溪像帶子一樣長。",
"小溪歡快地奔跑著。",
"小溪的水很清。",
"小溪裡有很多魚。"
],
"hint": "想想哪句把小溪當人。",
"exp": "答案：小溪歡快地奔跑著。。「小溪奔跑」把小溪當人，是擬人。",
"diff": 3,
"text": "下列哪一句用了擬人？"
},
{
"id": "r12g4089",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "哪一句不是擬人？",
"answer": "月亮像盤子一樣圓。",
"options": [
"月亮躲進雲裡睡覺。",
"月亮像盤子一樣圓。",
"風兒敲著窗戶。",
"花兒對我微笑。",
"小鳥在枝頭唱歌。",
"星星對我眨眼睛。"
],
"hint": "想想哪句是比喻。",
"exp": "答案：月亮像盤子一樣圓。。「月亮像盤子」是譬喻，不是擬人。",
"diff": 4,
"text": "哪一句不是擬人？"
},
{
"id": "r12g4091",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "擬人的作用是什麼？",
"answer": "讓事物更生動親切",
"options": [
"強調數量",
"讓事物更生動親切",
"表示疑問",
"讓句子更長",
"增加字數",
"表示命令"
],
"hint": "想想擬人的效果。",
"exp": "答案：讓事物更生動親切。擬人讓事物更生動親切。",
"diff": 4,
"text": "擬人的作用是什麼？"
},
{
"id": "r12g4093",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "擬人",
"unitId": "CHI-S-G4-03",
"tag": "國語・擬人",
"q": "「冬天悄悄地走來了」用了什麼修辭？",
"answer": "擬人",
"options": [
"譬喻",
"設問",
"誇飾",
"反問",
"擬人",
"排比"
],
"hint": "想想冬天像人走來。",
"exp": "答案：擬人。冬天走來是把季節當人，擬人。",
"diff": 4,
"text": "「冬天悄悄地走來了」用了什麼修辭？"
},
{
"id": "r12g4094",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "「他的聲音大得可以震破屋頂」用了什麼修辭？",
"answer": "誇飾",
"options": [
"對偶",
"誇飾",
"排比",
"譬喻",
"擬人",
"設問"
],
"hint": "想想誇大的說法。",
"exp": "答案：誇飾。聲音震破屋頂是誇大，誇飾。",
"diff": 4,
"text": "「他的聲音大得可以震破屋頂」用了什麼修辭？"
},
{
"id": "r12g4096",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "「飛流直下三千尺」用了什麼修辭？",
"answer": "誇飾",
"options": [
"擬人",
"譬喻",
"誇飾",
"設問",
"反問",
"排比"
],
"hint": "想想瀑布真的三千尺嗎。",
"exp": "答案：誇飾。瀑布三千尺是誇大，誇飾。",
"diff": 4,
"text": "「飛流直下三千尺」用了什麼修辭？"
},
{
"id": "r12g4098",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "下列哪一句用了誇飾？",
"answer": "教室裡安靜得連針掉下都聽得見。",
"options": [
"教室裡很安靜。",
"老師在講課。",
"我坐在教室裡。",
"大家在寫功課。",
"教室裡安靜得連針掉下都聽得見。",
"教室的窗戶是開著的。"
],
"hint": "想想哪句誇大了。",
"exp": "答案：教室裡安靜得連針掉下都聽得見。。針掉下都聽得見是誇飾安靜。",
"diff": 4,
"text": "下列哪一句用了誇飾？"
},
{
"id": "r12g4101",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "哪一句不是誇飾？",
"answer": "他跑得很快。",
"options": [
"他一步跨過一條河。",
"他跑得很快。",
"他跑得鞋子都冒煙了。",
"他的速度快得可以追上火車。",
"他跑得像風一樣快，眨眼就不見了。",
"他跑得比火箭還快。"
],
"hint": "想想哪句沒有誇大。",
"exp": "答案：他跑得很快。。「他跑得很快」是平實敘述，不是誇飾。",
"diff": 4,
"text": "哪一句不是誇飾？"
},
{
"id": "r12g4103",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "誇飾",
"unitId": "CHI-S-G4-04",
"tag": "國語・誇飾",
"q": "「他的眼淚流成了一條河」用了什麼修辭？",
"answer": "誇飾",
"options": [
"譬喻",
"誇飾",
"反問",
"排比",
"擬人",
"設問"
],
"hint": "想想眼淚的誇大。",
"exp": "答案：誇飾。眼淚流成河是誇飾悲傷。",
"diff": 4,
"text": "「他的眼淚流成了一條河」用了什麼修辭？"
},
{
"id": "r12g4104",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "圖表判讀",
"unitId": "CHI-C-G4-01",
"tag": "國語・圖表判讀",
"q": "看長條圖時，長條越長表示什麼？",
"answer": "數量越多",
"options": [
"沒有意義",
"時間越久",
"顏色越深",
"數量越少",
"數量越多",
"價錢越便宜"
],
"hint": "想想長條的長短。",
"exp": "答案：數量越多。長條越長，代表數量越多。",
"diff": 3,
"text": "看長條圖時，長條越長表示什麼？"
},
{
"id": "r12g4106",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "圖表判讀",
"unitId": "CHI-C-G4-01",
"tag": "國語・圖表判讀",
"q": "看圖表時，第一步應該先看什麼？",
"answer": "標題和單位",
"options": [
"圖案",
"頁數",
"顏色",
"標題和單位",
"作者",
"出版日期"
],
"hint": "想想圖表的說明。",
"exp": "答案：標題和單位。先看標題和單位，才知道圖表在說什麼。",
"diff": 3,
"text": "看圖表時，第一步應該先看什麼？"
},
{
"id": "r12g4108",
"grade": 4,
"level": 4,
"subj": "chinese",
"unit": "圖表判讀",
"unitId": "CHI-C-G4-01",
"tag": "國語・圖表判讀",
"q": "圖表中「人數（人）」的「人」是什麼？",
"answer": "單位",
"options": [
"標題",
"圖例",
"單位",
"種類",
"數量",
"作者"
],
"hint": "想想括號裡的字。",
"exp": "答案：單位。括號裡的「人」是單位。",
"diff": 3,
"text": "圖表中「人數（人）」的「人」是什麼？"
},
{
"id": "r12g4109",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘法",
"q": "計算 248×16＝？",
"answer": "3968",
"options": [
"3984",
"3720",
"4068",
"3868",
"3968",
"3958"
],
"hint": "拆成整十和個位分別乘。",
"exp": "答案：3968。248×16＝3968。",
"diff": 4,
"text": "計算 248×16＝？"
},
{
"id": "r12g4111",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘法",
"q": "計算 486×15＝？",
"answer": "7290",
"options": [
"7290",
"7390",
"6804",
"7305",
"7190",
"7280"
],
"hint": "拆成整十和個位分別乘。",
"exp": "答案：7290。486×15＝7290。",
"diff": 4,
"text": "計算 486×15＝？"
},
{
"id": "r12g4112",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・除法",
"q": "計算 96÷32＝？",
"answer": "3",
"options": [
"5",
"1",
"8",
"2",
"3",
"4"
],
"hint": "用乘法反推商。",
"exp": "答案：3。96÷32＝3。",
"diff": 3,
"text": "計算 96÷32＝？"
},
{
"id": "r12g4113",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘法",
"q": "計算 648×12＝？",
"answer": "7776",
"options": [
"7788",
"7876",
"7776",
"7128",
"7676",
"7766"
],
"hint": "拆成整十和個位分別乘。",
"exp": "答案：7776。648×12＝7776。",
"diff": 4,
"text": "計算 648×12＝？"
},
{
"id": "r12g4115",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘法",
"q": "計算 864×16＝？",
"answer": "13824",
"options": [
"13924",
"13724",
"12960",
"13840",
"13824",
"13814"
],
"hint": "拆成整十和個位分別乘。",
"exp": "答案：13824。864×16＝13824。",
"diff": 4,
"text": "計算 864×16＝？"
},
{
"id": "r12g4117",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘法",
"q": "計算 392×14＝？",
"answer": "5488",
"options": [
"5488",
"5502",
"5096",
"5388",
"5588",
"5478"
],
"hint": "拆成整十和個位分別乘。",
"exp": "答案：5488。392×14＝5488。",
"diff": 4,
"text": "計算 392×14＝？"
},
{
"id": "r12g4118",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・除法",
"q": "計算 560÷16＝？",
"answer": "35",
"options": [
"33",
"40",
"37",
"35",
"34",
"36"
],
"hint": "用乘法反推商。",
"exp": "答案：35。560÷16＝35。",
"diff": 3,
"text": "計算 560÷16＝？"
},
{
"id": "r12g4119",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘法",
"q": "計算 684×19＝？",
"answer": "12996",
"options": [
"12896",
"13096",
"13015",
"12312",
"12996",
"12986"
],
"hint": "拆成整十和個位分別乘。",
"exp": "答案：12996。684×19＝12996。",
"diff": 4,
"text": "計算 684×19＝？"
},
{
"id": "r12g4121",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘法",
"q": "計算 945×15＝？",
"answer": "14175",
"options": [
"14175",
"14190",
"14075",
"14275",
"13230",
"14165"
],
"hint": "拆成整十和個位分別乘。",
"exp": "答案：14175。945×15＝14175。",
"diff": 4,
"text": "計算 945×15＝？"
},
{
"id": "r12g4123",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・乘法",
"q": "計算 764×13＝？",
"answer": "9932",
"options": [
"10032",
"9945",
"9932",
"9168",
"9832",
"9922"
],
"hint": "拆成整十和個位分別乘。",
"exp": "答案：9932。764×13＝9932。",
"diff": 4,
"text": "計算 764×13＝？"
},
{
"id": "r12g4124",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "乘除法",
"unitId": "ma-g4-muldiv",
"tag": "數學・除法",
"q": "計算 936÷18＝？",
"answer": "52",
"options": [
"57",
"51",
"54",
"50",
"52",
"53"
],
"hint": "用乘法反推商。",
"exp": "答案：52。936÷18＝52。",
"diff": 3,
"text": "計算 936÷18＝？"
},
{
"id": "r12g4125",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "3/4＋1/6＝？",
"answer": "11/12",
"options": [
"4/10",
"11/12",
"1/2",
"5/12",
"2/3",
"7/12"
],
"hint": "通分成分母12。",
"exp": "答案：11/12。3/4＝9/12，1/6＝2/12，合計11/12。",
"diff": 4,
"text": "3/4＋1/6＝？"
},
{
"id": "r12g4126",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "5/6－1/4＝？",
"answer": "7/12",
"options": [
"4/2",
"1/3",
"7/12",
"11/12",
"2/12",
"5/12"
],
"hint": "通分成分母12。",
"exp": "答案：7/12。5/6＝10/12，1/4＝3/12，相減7/12。",
"diff": 3,
"text": "5/6－1/4＝？"
},
{
"id": "r12g4128",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "一本書看了2/3，還剩幾分之幾沒看？",
"answer": "1/3",
"options": [
"1/6",
"1/2",
"3/3",
"1/3",
"2/3",
"1/4"
],
"hint": "用1減去看過的。",
"exp": "答案：1/3。1－2/3＝1/3。",
"diff": 4,
"text": "一本書看了2/3，還剩幾分之幾沒看？"
},
{
"id": "r12g4129",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "哪一個分數最大？",
"answer": "7/8",
"options": [
"7/8",
"5/6",
"2/3",
"4/5",
"3/4",
"1/2"
],
"hint": "換成小數或通分比較。",
"exp": "答案：7/8。7/8＝0.875，最大。",
"diff": 4,
"text": "哪一個分數最大？"
},
{
"id": "r12g4130",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "2又1/3化成假分數是多少？",
"answer": "7/3",
"options": [
"5/3",
"7/3",
"7/2",
"3/7",
"6/3",
"8/3"
],
"hint": "整數乘分母加分子。",
"exp": "答案：7/3。2×3＋1＝7，所以是7/3。",
"diff": 3,
"text": "2又1/3化成假分數是多少？"
},
{
"id": "r12g4132",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "一盒巧克力有24顆，吃了3/8，吃了幾顆？",
"answer": "9顆",
"options": [
"6顆",
"8顆",
"12顆",
"9顆",
"3顆",
"15顆"
],
"hint": "先求1/8是幾顆。",
"exp": "答案：9顆。24÷8＝3，3×3＝9顆。",
"diff": 3,
"text": "一盒巧克力有24顆，吃了3/8，吃了幾顆？"
},
{
"id": "r12g4133",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "小安跑了全程的5/12，小月跑了全程的1/4，誰跑得比較多？",
"answer": "小安",
"options": [
"小月",
"都沒跑完",
"無法比較",
"小安",
"一樣多",
"兩人合起來跑完全程"
],
"hint": "通分成分母12比較。",
"exp": "答案：小安。1/4＝3/12，5/12大於3/12，小安跑得比較多。",
"diff": 4,
"text": "小安跑了全程的5/12，小月跑了全程的1/4，誰跑得比較多？"
},
{
"id": "r12g4135",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "一塊披薩平分成12片，爸爸吃4片，媽媽吃3片，剩下幾分之幾？",
"answer": "5/12",
"options": [
"5/7",
"1/12",
"5/12",
"7/12",
"4/12",
"3/12"
],
"hint": "先算共吃幾片。",
"exp": "答案：5/12。共吃7片，剩5片，是5/12。",
"diff": 4,
"text": "一塊披薩平分成12片，爸爸吃4片，媽媽吃3片，剩下幾分之幾？"
},
{
"id": "r12g4136",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "哪一個分數和1/2相等？",
"answer": "3/6",
"options": [
"4/6",
"2/3",
"1/4",
"3/6",
"2/6",
"2/5"
],
"hint": "分子分母同乘3。",
"exp": "答案：3/6。1/2的分子分母同乘3得3/6。",
"diff": 3,
"text": "哪一個分數和1/2相等？"
},
{
"id": "r12g4137",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "7/10－3/10＋2/10＝？",
"answer": "6/10",
"options": [
"12/10",
"6/30",
"6/10",
"4/10",
"2/10",
"8/10"
],
"hint": "由左到右計算。",
"exp": "答案：6/10。7－3＋2＝6，所以是6/10。",
"diff": 4,
"text": "7/10－3/10＋2/10＝？"
},
{
"id": "r12g4139",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "小宇有60元，花了2/5買文具，花了幾元？",
"answer": "24元",
"options": [
"30元",
"12元",
"24元",
"20元",
"36元",
"25元"
],
"hint": "先求1/5是幾元。",
"exp": "答案：24元。60÷5＝12，12×2＝24元。",
"diff": 4,
"text": "小宇有60元，花了2/5買文具，花了幾元？"
},
{
"id": "r12g4140",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "分數",
"unitId": "ma-g4-frac",
"tag": "數學・分數",
"q": "3/7和3/9哪一個比較大？",
"answer": "3/7",
"options": [
"3/9",
"一樣大",
"無法比較",
"3/7",
"都小於0",
"都大於1"
],
"hint": "分子相同分母小者大。",
"exp": "答案：3/7。分子相同時，分母越小分數越大，3/7大於3/9。",
"diff": 4,
"text": "3/7和3/9哪一個比較大？"
},
{
"id": "r12g4141",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "3.5＋2.7＝？",
"answer": "6.2",
"options": [
"6.2",
"6.12",
"5.2",
"7.2",
"6.0",
"6.3"
],
"hint": "小數點對齊相加。",
"exp": "答案：6.2。3.5＋2.7＝6.2。",
"diff": 4,
"text": "3.5＋2.7＝？"
},
{
"id": "r12g4142",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "8.4－3.9＝？",
"answer": "4.5",
"options": [
"4.5",
"4.4",
"3.5",
"5.5",
"4.6",
"4.3"
],
"hint": "小數點對齊相減。",
"exp": "答案：4.5。8.4－3.9＝4.5。",
"diff": 3,
"text": "8.4－3.9＝？"
},
{
"id": "r12g4144",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "一瓶果汁1.5公升，喝掉0.8公升，還剩幾公升？",
"answer": "0.7公升",
"options": [
"0.8公升",
"0.7公升",
"1.3公升",
"0.6公升",
"2.3公升",
"0.9公升"
],
"hint": "1.5減0.8。",
"exp": "答案：0.7公升。1.5－0.8＝0.7公升。",
"diff": 3,
"text": "一瓶果汁1.5公升，喝掉0.8公升，還剩幾公升？"
},
{
"id": "r12g4145",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "哪一個小數最大？",
"answer": "3.9",
"options": [
"3.19",
"3.009",
"3.9",
"3.09",
"3.099",
"3.89"
],
"hint": "先比整數再比十分位。",
"exp": "答案：3.9。3.9的十分位是9，最大。",
"diff": 4,
"text": "哪一個小數最大？"
},
{
"id": "r12g4147",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "把7/10寫成小數是多少？",
"answer": "0.7",
"options": [
"7.0",
"0.17",
"0.7",
"0.07",
"1.7",
"70"
],
"hint": "十分之七。",
"exp": "答案：0.7。7/10＝0.7。",
"diff": 4,
"text": "把7/10寫成小數是多少？"
},
{
"id": "r12g4148",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "把0.25寫成分數是多少？",
"answer": "25/100",
"options": [
"2/5",
"1/25",
"25/10",
"25/1000",
"25/100",
"52/100"
],
"hint": "百分之二十五。",
"exp": "答案：25/100。0.25＝25/100。",
"diff": 3,
"text": "把0.25寫成分數是多少？"
},
{
"id": "r12g4150",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "5.6＋4.4＝？",
"answer": "10",
"options": [
"10",
"11",
"9.9",
"10.0以下",
"9.10",
"10.1"
],
"hint": "小數點對齊相加。",
"exp": "答案：10。5.6＋4.4＝10。",
"diff": 3,
"text": "5.6＋4.4＝？"
},
{
"id": "r12g4151",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "9.03－2.7＝？",
"answer": "6.33",
"options": [
"5.33",
"6.3",
"6.33",
"6.43",
"7.33",
"6.23"
],
"hint": "位值對齊再減。",
"exp": "答案：6.33。9.03－2.70＝6.33。",
"diff": 4,
"text": "9.03－2.7＝？"
},
{
"id": "r12g4153",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "0.1裡面有幾個0.01？",
"answer": "10個",
"options": [
"20個",
"10個",
"100個",
"5個",
"1個",
"1000個"
],
"hint": "十分位和百分位。",
"exp": "答案：10個。0.1＝0.10，裡面有10個0.01。",
"diff": 4,
"text": "0.1裡面有幾個0.01？"
},
{
"id": "r12g4154",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "小數",
"unitId": "ma-g4-decimal",
"tag": "數學・小數",
"q": "哪一個小數最接近1？",
"answer": "0.98",
"options": [
"0.95",
"0.9",
"0.89",
"0.85",
"0.98",
"0.8"
],
"hint": "比較和1的距離。",
"exp": "答案：0.98。0.98只差0.02，最接近1。",
"diff": 3,
"text": "哪一個小數最接近1？"
},
{
"id": "r12g4155",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長",
"q": "長方形操場長24公尺、寬15公尺，周長是幾公尺？",
"answer": "78公尺",
"options": [
"78公尺",
"39公尺",
"74公尺",
"360公尺",
"88公尺",
"68公尺"
],
"hint": "長加寬再乘2。",
"exp": "答案：78公尺。（24＋15）×2＝78公尺。",
"diff": 4,
"text": "長方形操場長24公尺、寬15公尺，周長是幾公尺？"
},
{
"id": "r12g4156",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・面積",
"q": "長方形菜園長36公尺、寬20公尺，面積是幾平方公尺？",
"answer": "720平方公尺",
"options": [
"720平方公尺",
"756平方公尺",
"112平方公尺",
"740平方公尺",
"700平方公尺",
"620平方公尺"
],
"hint": "長乘寬。",
"exp": "答案：720平方公尺。36×20＝720平方公尺。",
"diff": 3,
"text": "長方形菜園長36公尺、寬20公尺，面積是幾平方公尺？"
},
{
"id": "r12g4158",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長",
"q": "長方形操場長45公尺、寬12公尺，周長是幾公尺？",
"answer": "114公尺",
"options": [
"114公尺",
"110公尺",
"124公尺",
"540公尺",
"57公尺",
"104公尺"
],
"hint": "長加寬再乘2。",
"exp": "答案：114公尺。（45＋12）×2＝114公尺。",
"diff": 3,
"text": "長方形操場長45公尺、寬12公尺，周長是幾公尺？"
},
{
"id": "r12g4159",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・面積",
"q": "長方形菜園長30公尺、寬25公尺，面積是幾平方公尺？",
"answer": "750平方公尺",
"options": [
"770平方公尺",
"725平方公尺",
"750平方公尺",
"110平方公尺",
"780平方公尺",
"55平方公尺"
],
"hint": "長乘寬。",
"exp": "答案：750平方公尺。30×25＝750平方公尺。",
"diff": 4,
"text": "長方形菜園長30公尺、寬25公尺，面積是幾平方公尺？"
},
{
"id": "r12g4161",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長",
"q": "長方形操場長28公尺、寬21公尺，周長是幾公尺？",
"answer": "98公尺",
"options": [
"94公尺",
"49公尺",
"108公尺",
"588公尺",
"98公尺",
"88公尺"
],
"hint": "長加寬再乘2。",
"exp": "答案：98公尺。（28＋21）×2＝98公尺。",
"diff": 4,
"text": "長方形操場長28公尺、寬21公尺，周長是幾公尺？"
},
{
"id": "r12g4162",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・面積",
"q": "長方形菜園長60公尺、寬35公尺，面積是幾平方公尺？",
"answer": "2100平方公尺",
"options": [
"2160平方公尺",
"190平方公尺",
"2065平方公尺",
"2100平方公尺",
"2120平方公尺",
"2000平方公尺"
],
"hint": "長乘寬。",
"exp": "答案：2100平方公尺。60×35＝2100平方公尺。",
"diff": 3,
"text": "長方形菜園長60公尺、寬35公尺，面積是幾平方公尺？"
},
{
"id": "r12g4164",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長",
"q": "長方形操場長75公尺、寬24公尺，周長是幾公尺？",
"answer": "198公尺",
"options": [
"99公尺",
"198公尺",
"194公尺",
"1800公尺",
"208公尺",
"188公尺"
],
"hint": "長加寬再乘2。",
"exp": "答案：198公尺。（75＋24）×2＝198公尺。",
"diff": 3,
"text": "長方形操場長75公尺、寬24公尺，周長是幾公尺？"
},
{
"id": "r12g4165",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・面積",
"q": "長方形菜園長33公尺、寬27公尺，面積是幾平方公尺？",
"answer": "891平方公尺",
"options": [
"911平方公尺",
"120平方公尺",
"864平方公尺",
"891平方公尺",
"924平方公尺",
"881平方公尺"
],
"hint": "長乘寬。",
"exp": "答案：891平方公尺。33×27＝891平方公尺。",
"diff": 4,
"text": "長方形菜園長33公尺、寬27公尺，面積是幾平方公尺？"
},
{
"id": "r12g4167",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・周長",
"q": "長方形操場長48公尺、寬32公尺，周長是幾公尺？",
"answer": "160公尺",
"options": [
"80公尺",
"160公尺",
"170公尺",
"1536公尺",
"156公尺",
"150公尺"
],
"hint": "長加寬再乘2。",
"exp": "答案：160公尺。（48＋32）×2＝160公尺。",
"diff": 4,
"text": "長方形操場長48公尺、寬32公尺，周長是幾公尺？"
},
{
"id": "r12g4168",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "周長、面積與體積",
"unitId": "ma-g4-measure",
"tag": "數學・面積",
"q": "長方形菜園長64公尺、寬28公尺，面積是幾平方公尺？",
"answer": "1792平方公尺",
"options": [
"1792平方公尺",
"1812平方公尺",
"1856平方公尺",
"1764平方公尺",
"184平方公尺",
"1692平方公尺"
],
"hint": "長乘寬。",
"exp": "答案：1792平方公尺。64×28＝1792平方公尺。",
"diff": 3,
"text": "長方形菜園長64公尺、寬28公尺，面積是幾平方公尺？"
},
{
"id": "r12g4169",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "3公里等於幾公尺？",
"answer": "3000公尺",
"options": [
"300公尺",
"30公尺",
"2500公尺",
"30000公尺",
"3000公尺",
"3500公尺"
],
"hint": "1公里是1000公尺。",
"exp": "答案：3000公尺。3×1000＝3000公尺。",
"diff": 4,
"text": "3公里等於幾公尺？"
},
{
"id": "r12g4171",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "5公斤等於幾公克？",
"answer": "5000公克",
"options": [
"500公克",
"50000公克",
"50公克",
"5000公克",
"4500公克",
"5500公克"
],
"hint": "1公斤是1000公克。",
"exp": "答案：5000公克。5×1000＝5000公克。",
"diff": 4,
"text": "5公斤等於幾公克？"
},
{
"id": "r12g4172",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "3200公克等於幾公斤幾公克？",
"answer": "3公斤200公克",
"options": [
"320公斤",
"3公斤200公克",
"3公斤20公克",
"2公斤1200公克",
"32公斤",
"3公斤2公克"
],
"hint": "1000公克是1公斤。",
"exp": "答案：3公斤200公克。3200＝3000＋200，所以是3公斤200公克。",
"diff": 3,
"text": "3200公克等於幾公斤幾公克？"
},
{
"id": "r12g4173",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "2公升等於幾毫公升？",
"answer": "2000毫公升",
"options": [
"20000毫公升",
"2000毫公升",
"20毫公升",
"200毫公升",
"1500毫公升",
"2500毫公升"
],
"hint": "1公升是1000毫公升。",
"exp": "答案：2000毫公升。2×1000＝2000毫公升。",
"diff": 4,
"text": "2公升等於幾毫公升？"
},
{
"id": "r12g4175",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "1小時20分鐘等於幾分鐘？",
"answer": "80分鐘",
"options": [
"60分鐘",
"90分鐘",
"120分鐘",
"70分鐘",
"80分鐘",
"100分鐘"
],
"hint": "1小時是60分鐘。",
"exp": "答案：80分鐘。60＋20＝80分鐘。",
"diff": 4,
"text": "1小時20分鐘等於幾分鐘？"
},
{
"id": "r12g4177",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "一張桌子長120公分，等於幾公尺幾公分？",
"answer": "1公尺20公分",
"options": [
"12公尺",
"1公尺20公分",
"120公尺",
"2公尺20公分",
"1公尺2公分",
"1公尺12公分"
],
"hint": "100公分是1公尺。",
"exp": "答案：1公尺20公分。120＝100＋20，所以是1公尺20公分。",
"diff": 4,
"text": "一張桌子長120公分，等於幾公尺幾公分？"
},
{
"id": "r12g4178",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "單位換算",
"unitId": "ma-g4-unit",
"tag": "數學・單位換算",
"q": "3公尺50公分等於幾公分？",
"answer": "350公分",
"options": [
"300公分",
"35公分",
"350公分",
"305公分",
"3500公分",
"3050公分"
],
"hint": "1公尺是100公分。",
"exp": "答案：350公分。300＋50＝350公分。",
"diff": 3,
"text": "3公尺50公分等於幾公分？"
},
{
"id": "r12g4179",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何與空間",
"q": "三角形三個角的和是幾度？",
"answer": "180度",
"options": [
"90度",
"120度",
"180度",
"360度",
"270度",
"100度"
],
"hint": "想想平角。",
"exp": "答案：180度。三角形內角和是180度。",
"diff": 4,
"text": "三角形三個角的和是幾度？"
},
{
"id": "r12g4180",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何與空間",
"q": "一個直角是幾度？",
"answer": "90度",
"options": [
"60度",
"90度",
"100度",
"180度",
"45度",
"120度"
],
"hint": "想想正方形的角。",
"exp": "答案：90度。直角是90度。",
"diff": 3,
"text": "一個直角是幾度？"
},
{
"id": "r12g4182",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何與空間",
"q": "長方形有幾條對稱軸？（非正方形）",
"answer": "2條",
"options": [
"8條",
"1條",
"0條",
"2條",
"4條",
"3條"
],
"hint": "沿長寬中線摺。",
"exp": "答案：2條。長方形有2條對稱軸。",
"diff": 3,
"text": "長方形有幾條對稱軸？（非正方形）"
},
{
"id": "r12g4183",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何與空間",
"q": "圓有幾條對稱軸？",
"answer": "無限多條",
"options": [
"無限多條",
"0條",
"4條",
"2條",
"1條",
"8條"
],
"hint": "通過圓心的直線都是。",
"exp": "答案：無限多條。通過圓心的每條直線都是對稱軸，無限多條。",
"diff": 4,
"text": "圓有幾條對稱軸？"
},
{
"id": "r12g4185",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何與空間",
"q": "一個三角形有兩個角分別是50度和60度，第三個角是幾度？",
"answer": "70度",
"options": [
"60度",
"90度",
"70度",
"80度",
"50度",
"110度"
],
"hint": "內角和180度。",
"exp": "答案：70度。180－50－60＝70度。",
"diff": 4,
"text": "一個三角形有兩個角分別是50度和60度，第三個角是幾度？"
},
{
"id": "r12g4186",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何與空間",
"q": "正方形的邊長是9公分，周長是幾公分？",
"answer": "36公分",
"options": [
"27公分",
"45公分",
"18公分",
"36公分",
"81公分",
"32公分"
],
"hint": "四邊等長。",
"exp": "答案：36公分。9×4＝36公分。",
"diff": 3,
"text": "正方形的邊長是9公分，周長是幾公分？"
},
{
"id": "r12g4187",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何與空間",
"q": "正方形的邊長是12公分，面積是幾平方公分？",
"answer": "144平方公分",
"options": [
"124平方公分",
"144平方公分",
"36平方公分",
"24平方公分",
"48平方公分",
"132平方公分"
],
"hint": "邊長乘邊長。",
"exp": "答案：144平方公分。12×12＝144平方公分。",
"diff": 4,
"text": "正方形的邊長是12公分，面積是幾平方公分？"
},
{
"id": "r12g4189",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何與空間",
"q": "梯形有幾組對邊平行？",
"answer": "1組",
"options": [
"1組",
"2組",
"4組",
"3組",
"0組",
"5組"
],
"hint": "梯形的定義。",
"exp": "答案：1組。梯形只有一組對邊平行。",
"diff": 4,
"text": "梯形有幾組對邊平行？"
},
{
"id": "r12g4190",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "幾何與空間",
"unitId": "ma-g4-geo",
"tag": "數學・幾何與空間",
"q": "一個角是120度，這是什麼角？",
"answer": "鈍角",
"options": [
"平角",
"鈍角",
"周角",
"直角",
"銳角",
"優角"
],
"hint": "大於90小於180。",
"exp": "答案：鈍角。120度大於90度小於180度，是鈍角。",
"diff": 4,
"text": "一個角是120度，這是什麼角？"
},
{
"id": "r12g4191",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "找規律：4、9、14、19、__，空格是多少？",
"answer": "24",
"options": [
"25",
"24",
"29",
"22",
"23",
"26"
],
"hint": "每次加5。",
"exp": "答案：24。每次加5，19＋5＝24。",
"diff": 5,
"text": "找規律：4、9、14、19、__，空格是多少？"
},
{
"id": "r12g4192",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "找規律：2、6、18、54、__，空格是多少？",
"answer": "162",
"options": [
"162",
"72",
"216",
"108",
"90",
"144"
],
"hint": "每次乘3。",
"exp": "答案：162。每次乘3，54×3＝162。",
"diff": 4,
"text": "找規律：2、6、18、54、__，空格是多少？"
},
{
"id": "r12g4194",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "小安今年11歲，爸爸今年39歲，幾年後爸爸的年齡是小安的2倍？",
"answer": "17",
"options": [
"20",
"17",
"18",
"15",
"14",
"28"
],
"hint": "設x年後列式。",
"exp": "答案：17。39＋x＝2（11＋x），解得x＝17年。",
"diff": 4,
"text": "小安今年11歲，爸爸今年39歲，幾年後爸爸的年齡是小安的2倍？"
},
{
"id": "r12g4195",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "一根木頭鋸成6段，每鋸一次要3分鐘，共要幾分鐘？",
"answer": "15",
"options": [
"15",
"21",
"9",
"18",
"12",
"24"
],
"hint": "鋸的次數比段數少1。",
"exp": "答案：15。鋸5次，5×3＝15分鐘。",
"diff": 5,
"text": "一根木頭鋸成6段，每鋸一次要3分鐘，共要幾分鐘？"
},
{
"id": "r12g4197",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "五個小朋友握手，每兩人握一次，共握幾次？",
"answer": "10",
"options": [
"10",
"15",
"8",
"12",
"5",
"20"
],
"hint": "逐一配對數。",
"exp": "答案：10。4＋3＋2＋1＝10次。",
"diff": 5,
"text": "五個小朋友握手，每兩人握一次，共握幾次？"
},
{
"id": "r12g4198",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "一個數除以7餘3，除以5也餘3，這個數最小是多少？（大於3）",
"answer": "38",
"options": [
"33",
"28",
"43",
"48",
"38",
"35"
],
"hint": "想想7和5的公倍數加3。",
"exp": "答案：38。7和5的最小公倍數35，35＋3＝38。",
"diff": 4,
"text": "一個數除以7餘3，除以5也餘3，這個數最小是多少？（大於3）"
},
{
"id": "r12g4199",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "小月買3枝筆和2本筆記本共110元，筆每枝10元，筆記本每本幾元？",
"answer": "40",
"options": [
"40",
"30",
"35",
"50",
"45",
"80"
],
"hint": "先算筆的錢。",
"exp": "答案：40。筆共30元，剩80元，80÷2＝40元。",
"diff": 5,
"text": "小月買3枝筆和2本筆記本共110元，筆每枝10元，筆記本每本幾元？"
},
{
"id": "r12g4201",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "把一張紙對摺3次，展開後有幾格？",
"answer": "8",
"options": [
"6",
"9",
"12",
"4",
"8",
"16"
],
"hint": "每次對摺格數乘2。",
"exp": "答案：8。2×2×2＝8格。",
"diff": 5,
"text": "把一張紙對摺3次，展開後有幾格？"
},
{
"id": "r12g4202",
"grade": 4,
"level": 4,
"subj": "math",
"unit": "規律與推理（挑戰綜合）（小四）",
"unitId": "ma-g4-reason",
"tag": "數學・挑戰（規律與推理）",
"q": "小宇從1樓走到3樓要40秒，照這樣速度，從1樓走到6樓要幾秒？",
"answer": "100",
"options": [
"80",
"120",
"100",
"90",
"60",
"110"
],
"hint": "樓層間隔數。",
"exp": "答案：100。1到3樓是2層間隔，每層20秒；1到6樓5層間隔，5×20＝100秒。",
"diff": 4,
"text": "小宇從1樓走到3樓要40秒，照這樣速度，從1樓走到6樓要幾秒？"
},
{
"id": "r12g4203",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "This classroom is ___.（這間教室是我們的）",
"answer": "ours",
"options": [
"our",
"us",
"ourselves",
"ours",
"we",
"our's"
],
"hint": "句尾「我們的」用 ours。",
"exp": "答案：ours。This classroom is ours.",
"diff": 3,
"text": "This classroom is ___.（這間教室是我們的）"
},
{
"id": "r12g4204",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "Those books are ___.（那些書是他們的）",
"answer": "theirs",
"options": [
"their",
"theirs",
"they",
"them",
"their books are",
"their's"
],
"hint": "句尾「他們的」用 theirs。",
"exp": "答案：theirs。Those books are theirs.",
"diff": 4,
"text": "Those books are ___.（那些書是他們的）"
},
{
"id": "r12g4205",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "___ umbrella is this? It is his.（這是誰的雨傘？是他的）",
"answer": "Whose",
"options": [
"Whom",
"What",
"Whose",
"Who",
"Which",
"Where"
],
"hint": "問誰的用 Whose。",
"exp": "答案：Whose。Whose umbrella is this?",
"diff": 3,
"text": "___ umbrella is this? It is his.（這是誰的雨傘？是他的）"
},
{
"id": "r12g4206",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "She put ___ bag on the chair.（她把她的書包放在椅子上）",
"answer": "her",
"options": [
"hers",
"him",
"his",
"her",
"she",
"herself"
],
"hint": "「她的」用 her。",
"exp": "答案：her。put her bag，放她的書包。",
"diff": 4,
"text": "She put ___ bag on the chair.（她把她的書包放在椅子上）"
},
{
"id": "r12g4207",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "He lost ___ key yesterday.（他昨天弄丟他的鑰匙）",
"answer": "his",
"options": [
"he",
"him",
"her",
"he is",
"his",
"himself"
],
"hint": "「他的」用 his。",
"exp": "答案：his。lost his key，弄丟他的鑰匙。",
"diff": 3,
"text": "He lost ___ key yesterday.（他昨天弄丟他的鑰匙）"
},
{
"id": "r12g4208",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "We finished ___ homework early.（我們提早寫完我們的功課）",
"answer": "our",
"options": [
"ours",
"us",
"our",
"we're",
"we",
"ourselves"
],
"hint": "「我們的」用 our。",
"exp": "答案：our。finished our homework。",
"diff": 4,
"text": "We finished ___ homework early.（我們提早寫完我們的功課）"
},
{
"id": "r12g4209",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "The dog wagged ___ tail.（狗搖牠的尾巴）",
"answer": "its",
"options": [
"it's",
"their",
"it is",
"it",
"its",
"itself"
],
"hint": "「牠的」用 its。",
"exp": "答案：its。wagged its tail。",
"diff": 3,
"text": "The dog wagged ___ tail.（狗搖牠的尾巴）"
},
{
"id": "r12g4210",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "Is this pen ___?（這枝筆是你的嗎？）",
"answer": "yours",
"options": [
"your",
"yourself",
"you",
"yours",
"mine",
"your's"
],
"hint": "句尾「你的」用 yours。",
"exp": "答案：yours。Is this pen yours?",
"diff": 4,
"text": "Is this pen ___?（這枝筆是你的嗎？）"
},
{
"id": "r12g4211",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "My house is near the park. ___ house is near the school.（我家在公園旁，她家在學校旁）",
"answer": "Her",
"options": [
"She",
"Him",
"His",
"Her",
"Hers",
"Herself"
],
"hint": "句首「她的」用 Her。",
"exp": "答案：Her。Her house is near the school.",
"diff": 3,
"text": "My house is near the park. ___ house is near the school.（我家在公園旁，她家在學校旁）"
},
{
"id": "r12g4212",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "___ brother is taller than mine.（他的哥哥比我的高）",
"answer": "His",
"options": [
"Him",
"He",
"He is",
"His",
"Her",
"Himself"
],
"hint": "句首「他的」用 His。",
"exp": "答案：His。His brother is taller than mine.",
"diff": 4,
"text": "___ brother is taller than mine.（他的哥哥比我的高）"
},
{
"id": "r12g4213",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "The blue bike is ___, not mine.（藍色腳踏車是他的，不是我的）",
"answer": "his",
"options": [
"himself",
"her",
"his",
"him",
"he",
"hims"
],
"hint": "句尾「他的」用 his。",
"exp": "答案：his。The blue bike is his.",
"diff": 3,
"text": "The blue bike is ___, not mine.（藍色腳踏車是他的，不是我的）"
},
{
"id": "r12g4214",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "___ shoes are under the desk? They are mine.（誰的鞋子在桌下？是我的）",
"answer": "Whose",
"options": [
"Whose",
"Where",
"What",
"Who",
"Which",
"When"
],
"hint": "問誰的用 Whose。",
"exp": "答案：Whose。Whose shoes are under the desk?",
"diff": 4,
"text": "___ shoes are under the desk? They are mine.（誰的鞋子在桌下？是我的）"
},
{
"id": "r12g4215",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "They brought ___ lunch boxes.（他們帶了他們的便當盒）",
"answer": "their",
"options": [
"their",
"they",
"them",
"they're",
"theirs",
"themselves"
],
"hint": "「他們的」用 their。",
"exp": "答案：their。brought their lunch boxes。",
"diff": 3,
"text": "They brought ___ lunch boxes.（他們帶了他們的便當盒）"
},
{
"id": "r12g4216",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "I like ___ new dress.（我喜歡我的新洋裝）",
"answer": "my",
"options": [
"mine",
"my",
"I",
"me",
"I'm",
"myself"
],
"hint": "「我的」用 my。",
"exp": "答案：my。my new dress，我的新洋裝。",
"diff": 4,
"text": "I like ___ new dress.（我喜歡我的新洋裝）"
},
{
"id": "r12g4217",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "This movie is ___ than that one.（這部電影比那部有趣）",
"answer": "more interesting",
"options": [
"more interesting",
"interestinger",
"interesting",
"interesting than",
"most interesting",
"much interesting"
],
"hint": "長形容詞用 more。",
"exp": "答案：more interesting。more interesting than。",
"diff": 3,
"text": "This movie is ___ than that one.（這部電影比那部有趣）"
},
{
"id": "r12g4218",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "She speaks English ___ than me.（她英文說得比我好）",
"answer": "better",
"options": [
"better",
"more good",
"well than",
"best",
"good",
"gooder"
],
"hint": "比較級用 better。",
"exp": "答案：better。better than，比……好。",
"diff": 4,
"text": "She speaks English ___ than me.（她英文說得比我好）"
},
{
"id": "r12g4219",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "Today is ___ than yesterday.（今天比昨天冷）",
"answer": "colder",
"options": [
"colder",
"cold",
"more cold",
"coldest",
"cold than",
"more colder"
],
"hint": "比較級加 er。",
"exp": "答案：colder。colder than。",
"diff": 3,
"text": "Today is ___ than yesterday.（今天比昨天冷）"
},
{
"id": "r12g4220",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "This box is ___ than that box.（這個箱子比那個小）",
"answer": "smaller",
"options": [
"more small",
"smaller",
"small than",
"small",
"smallest",
"more smaller"
],
"hint": "比較級加 er。",
"exp": "答案：smaller。smaller than。",
"diff": 4,
"text": "This box is ___ than that box.（這個箱子比那個小）"
},
{
"id": "r12g4221",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "He is ___ than his father now.（他現在比他爸爸高了）",
"answer": "taller",
"options": [
"tall",
"tallest",
"taller",
"more tall",
"tall than",
"tallar"
],
"hint": "比較級加 er。",
"exp": "答案：taller。taller than。",
"diff": 3,
"text": "He is ___ than his father now.（他現在比他爸爸高了）"
},
{
"id": "r12g4222",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "Math is ___ than English for me.（對我來說數學比英文難）",
"answer": "harder",
"options": [
"hard",
"hard than",
"harder",
"more hard",
"hardest",
"more harder"
],
"hint": "比較級加 er。",
"exp": "答案：harder。harder than。",
"diff": 4,
"text": "Math is ___ than English for me.（對我來說數學比英文難）"
},
{
"id": "r12g4223",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "This dress is ___ than that one.（這件洋裝比那件貴）",
"answer": "more expensive",
"options": [
"expensive than",
"more expensive",
"expensiver",
"most expensive",
"expensive",
"much expensive"
],
"hint": "長形容詞用 more。",
"exp": "答案：more expensive。more expensive than。",
"diff": 3,
"text": "This dress is ___ than that one.（這件洋裝比那件貴）"
},
{
"id": "r12g4224",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "She runs ___ than her sister.（她跑得比她姐姐慢）",
"answer": "slower",
"options": [
"slowest",
"slow",
"slower",
"slow than",
"more slow",
"more slower"
],
"hint": "比較級加 er。",
"exp": "答案：slower。slower than。",
"diff": 4,
"text": "She runs ___ than her sister.（她跑得比她姐姐慢）"
},
{
"id": "r12g4225",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "The river is ___ than the lake.（河比湖長）",
"answer": "longer",
"options": [
"longer",
"long than",
"long",
"longest",
"more long",
"more longer"
],
"hint": "比較級加 er。",
"exp": "答案：longer。longer than。",
"diff": 3,
"text": "The river is ___ than the lake.（河比湖長）"
},
{
"id": "r12g4226",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "This cake is ___ than that cake.（這個蛋糕比那個好吃）",
"answer": "better",
"options": [
"better",
"best",
"good",
"more good",
"gooder",
"more better"
],
"hint": "good 的比較級 better。",
"exp": "答案：better。better than。",
"diff": 4,
"text": "This cake is ___ than that cake.（這個蛋糕比那個好吃）"
},
{
"id": "r12g4227",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "My room is ___ than yours.（我的房間比你的乾淨）",
"answer": "cleaner",
"options": [
"clean",
"cleanest",
"more clean",
"cleaner",
"clean than",
"more cleaner"
],
"hint": "比較級加 er。",
"exp": "答案：cleaner。cleaner than。",
"diff": 3,
"text": "My room is ___ than yours.（我的房間比你的乾淨）"
},
{
"id": "r12g4228",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "He is ___ than me at swimming.（他游泳比我差）",
"answer": "worse",
"options": [
"badder",
"bad",
"worse",
"more bad",
"worst",
"worser"
],
"hint": "bad 的比較級 worse。",
"exp": "答案：worse。worse than，比……差。",
"diff": 4,
"text": "He is ___ than me at swimming.（他游泳比我差）"
},
{
"id": "r12g4229",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "This bag is ___ than that one.（這個包包比那個便宜）",
"answer": "cheaper",
"options": [
"more cheap",
"cheap",
"cheapest",
"cheap than",
"cheaper",
"more cheaper"
],
"hint": "比較級加 er。",
"exp": "答案：cheaper。cheaper than。",
"diff": 3,
"text": "This bag is ___ than that one.（這個包包比那個便宜）"
},
{
"id": "r12g4230",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "She is ___ than before.（她比以前開心）",
"answer": "happier",
"options": [
"happiest",
"happy",
"more happy",
"happier",
"happyer",
"more happier"
],
"hint": "y 改 i 加 er。",
"exp": "答案：happier。happier than。",
"diff": 4,
"text": "She is ___ than before.（她比以前開心）"
},
{
"id": "r12g4231",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "This is the ___ movie I have seen.（這是我看過最有趣的電影）",
"answer": "most interesting",
"options": [
"most interesting",
"more interesting",
"interestingest",
"interesting",
"interesting than",
"much interesting"
],
"hint": "長形容詞用 most。",
"exp": "答案：most interesting。the most interesting。",
"diff": 3,
"text": "This is the ___ movie I have seen.（這是我看過最有趣的電影）"
},
{
"id": "r12g4232",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "She is the ___ singer in school.（她是學校最好的歌手）",
"answer": "best",
"options": [
"most good",
"better",
"goodest",
"good",
"best",
"most best"
],
"hint": "good 的最高級 best。",
"exp": "答案：best。the best。",
"diff": 4,
"text": "She is the ___ singer in school.（她是學校最好的歌手）"
},
{
"id": "r12g4233",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "Mount Everest is the ___ mountain in the world.（聖母峰是世界最高的山）",
"answer": "highest",
"options": [
"more high",
"high",
"high than",
"higher",
"highest",
"most highest"
],
"hint": "最高級加 est。",
"exp": "答案：highest。the highest，最高的。",
"diff": 3,
"text": "Mount Everest is the ___ mountain in the world.（聖母峰是世界最高的山）"
},
{
"id": "r12g4234",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "This is the ___ dress in the shop.（這是店裡最貴的洋裝）",
"answer": "most expensive",
"options": [
"more expensive",
"expensivest",
"expensive than",
"most expensive",
"expensive",
"much expensive"
],
"hint": "長形容詞用 most。",
"exp": "答案：most expensive。the most expensive。",
"diff": 4,
"text": "This is the ___ dress in the shop.（這是店裡最貴的洋裝）"
},
{
"id": "r12g4235",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "He is the ___ boy in the team.（他是隊裡最強壯的男孩）",
"answer": "strongest",
"options": [
"strong than",
"strongest",
"more strong",
"strong",
"stronger",
"most strongest"
],
"hint": "最高級加 est。",
"exp": "答案：strongest。the strongest。",
"diff": 3,
"text": "He is the ___ boy in the team.（他是隊裡最強壯的男孩）"
},
{
"id": "r12g4236",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "Today is the ___ day this week.（今天是這週最冷的一天）",
"answer": "coldest",
"options": [
"colder",
"cold than",
"more cold",
"cold",
"coldest",
"most coldest"
],
"hint": "最高級加 est。",
"exp": "答案：coldest。the coldest。",
"diff": 4,
"text": "Today is the ___ day this week.（今天是這週最冷的一天）"
},
{
"id": "r12g4237",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "She has the ___ hair in class.（她是班上頭髮最長的）",
"answer": "longest",
"options": [
"long",
"long than",
"more long",
"longer",
"longest",
"most longest"
],
"hint": "最高級加 est。",
"exp": "答案：longest。the longest。",
"diff": 3,
"text": "She has the ___ hair in class.（她是班上頭髮最長的）"
},
{
"id": "r12g4238",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "This is the ___ cake in the bakery.（這是麵包店最好吃的蛋糕）",
"answer": "best",
"options": [
"goodest",
"most good",
"best",
"better",
"good",
"most best"
],
"hint": "good 的最高級 best。",
"exp": "答案：best。the best。",
"diff": 4,
"text": "This is the ___ cake in the bakery.（這是麵包店最好吃的蛋糕）"
},
{
"id": "r12g4239",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "He runs the ___ in our class.（他是我們班跑最快的）",
"answer": "fastest",
"options": [
"more fast",
"fastest",
"fast than",
"faster",
"fast",
"most fastest"
],
"hint": "最高級加 est。",
"exp": "答案：fastest。the fastest。",
"diff": 3,
"text": "He runs the ___ in our class.（他是我們班跑最快的）"
},
{
"id": "r12g4240",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "This river is the ___ in Taiwan.（這條河是台灣最長的）",
"answer": "longest",
"options": [
"more long",
"long",
"long than",
"longer",
"longest",
"most longest"
],
"hint": "最高級加 est。",
"exp": "答案：longest。the longest。",
"diff": 4,
"text": "This river is the ___ in Taiwan.（這條河是台灣最長的）"
},
{
"id": "r12g4241",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "She ___ to the library yesterday.（她昨天去圖書館）",
"answer": "went",
"options": [
"gone",
"goes",
"going",
"went",
"go",
"goed"
],
"hint": "go 的過去式 went。",
"exp": "答案：went。went to the library。",
"diff": 3,
"text": "She ___ to the library yesterday.（她昨天去圖書館）"
},
{
"id": "r12g4242",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "We ___ a movie last night.（我們昨晚看了一部電影）",
"answer": "watched",
"options": [
"watched",
"watches",
"watch yesterday",
"watching",
"watch",
"watchd"
],
"hint": "規則動詞加 ed。",
"exp": "答案：watched。watched a movie。",
"diff": 4,
"text": "We ___ a movie last night.（我們昨晚看了一部電影）"
},
{
"id": "r12g4243",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "He ___ his keys yesterday.（他昨天弄丟鑰匙）",
"answer": "lost",
"options": [
"losed",
"lose",
"loses",
"lost",
"losing",
"losted"
],
"hint": "lose 的過去式 lost。",
"exp": "答案：lost。lost his keys。",
"diff": 3,
"text": "He ___ his keys yesterday.（他昨天弄丟鑰匙）"
},
{
"id": "r12g4244",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "They ___ a picnic last Sunday.（他們上星期天野餐）",
"answer": "had",
"options": [
"having",
"have had",
"has",
"have",
"had",
"haved"
],
"hint": "have 的過去式 had。",
"exp": "答案：had。had a picnic。",
"diff": 4,
"text": "They ___ a picnic last Sunday.（他們上星期天野餐）"
},
{
"id": "r12g4245",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "I ___ a new friend yesterday.（我昨天交了一個新朋友）",
"answer": "made",
"options": [
"makes",
"make",
"made",
"making",
"maked",
"maded"
],
"hint": "make 的過去式 made。",
"exp": "答案：made。made a new friend。",
"diff": 3,
"text": "I ___ a new friend yesterday.（我昨天交了一個新朋友）"
},
{
"id": "r12g4246",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "She ___ English very well yesterday.（她昨天英文說得很好）",
"answer": "spoke",
"options": [
"speaks",
"speaking",
"spoke",
"speaked",
"speak",
"spoken"
],
"hint": "speak 的過去式 spoke。",
"exp": "答案：spoke。spoke English。",
"diff": 4,
"text": "She ___ English very well yesterday.（她昨天英文說得很好）"
},
{
"id": "r12g4247",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "He ___ home late last night.（他昨晚很晚回家）",
"answer": "came",
"options": [
"comes",
"coming",
"comed",
"came",
"come",
"camed"
],
"hint": "come 的過去式 came。",
"exp": "答案：came。came home late。",
"diff": 3,
"text": "He ___ home late last night.（他昨晚很晚回家）"
},
{
"id": "r12g4248",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "We ___ our classroom yesterday.（我們昨天打掃教室）",
"answer": "cleaned",
"options": [
"cleaning",
"cleaned",
"clean",
"cleans",
"clean yesterday",
"cleand"
],
"hint": "規則動詞加 ed。",
"exp": "答案：cleaned。cleaned our classroom。",
"diff": 4,
"text": "We ___ our classroom yesterday.（我們昨天打掃教室）"
},
{
"id": "r12g4249",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "She ___ a cake for her mother yesterday.（昨天她為媽媽做了一個蛋糕）",
"answer": "made",
"options": [
"make",
"making",
"makes",
"maked",
"made",
"maded"
],
"hint": "make 的過去式 made。",
"exp": "答案：made。made a cake。",
"diff": 3,
"text": "She ___ a cake for her mother yesterday.（昨天她為媽媽做了一個蛋糕）"
},
{
"id": "r12g4250",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "He ___ a letter to his friend yesterday.（他昨天寫信給朋友）",
"answer": "wrote",
"options": [
"write",
"writes",
"writed",
"wrote",
"writing",
"written"
],
"hint": "write 的過去式 wrote。",
"exp": "答案：wrote。wrote a letter。",
"diff": 4,
"text": "He ___ a letter to his friend yesterday.（他昨天寫信給朋友）"
},
{
"id": "r12g4251",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "They ___ very tired yesterday.（他們昨天很累）",
"answer": "were",
"options": [
"is",
"were",
"was",
"am",
"are",
"be"
],
"hint": "they 過去式 were。",
"exp": "答案：were。They were very tired。",
"diff": 3,
"text": "They ___ very tired yesterday.（他們昨天很累）"
},
{
"id": "r12g4252",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "I ___ sick last week.（我上週生病）",
"answer": "was",
"options": [
"was",
"is",
"are",
"am",
"were",
"be"
],
"hint": "I 過去式 was。",
"exp": "答案：was。I was sick last week。",
"diff": 4,
"text": "I ___ sick last week.（我上週生病）"
},
{
"id": "r12g4253",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "She ___ a song beautifully yesterday.（她昨天歌唱得很美）",
"answer": "sang",
"options": [
"singed",
"singing",
"sang",
"sing",
"sings",
"sanged"
],
"hint": "sing 的過去式 sang。",
"exp": "答案：sang。sang a song。",
"diff": 3,
"text": "She ___ a song beautifully yesterday.（她昨天歌唱得很美）"
},
{
"id": "r12g4254",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "He ___ a tall tree yesterday.（他昨天爬了一棵高樹）",
"answer": "climbed",
"options": [
"climb yesterday",
"climbed",
"climbs",
"climbing",
"climb",
"climed"
],
"hint": "規則動詞加 ed。",
"exp": "答案：climbed。climbed a tree。",
"diff": 4,
"text": "He ___ a tall tree yesterday.（他昨天爬了一棵高樹）"
},
{
"id": "r12g4255",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "We ___ many stars last night.（我們昨晚看見很多星星）",
"answer": "saw",
"options": [
"seed",
"sees",
"see",
"seeing",
"saw",
"will see"
],
"hint": "see 的過去式 saw。",
"exp": "答案：saw。saw many stars。",
"diff": 3,
"text": "We ___ many stars last night.（我們昨晚看見很多星星）"
},
{
"id": "r12g4256",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "She ___ her homework before dinner yesterday.（她昨天晚餐前寫完功課）",
"answer": "finished",
"options": [
"finish",
"finishes",
"finish yesterday",
"finishing",
"finished",
"finishd"
],
"hint": "規則動詞加 ed。",
"exp": "答案：finished。finished her homework。",
"diff": 4,
"text": "She ___ her homework before dinner yesterday.（她昨天晚餐前寫完功課）"
},
{
"id": "r12g4257",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "He ___ a new bike last month.（他上個月買了一輛新腳踏車）",
"answer": "bought",
"options": [
"buy",
"buying",
"buyed",
"bought",
"buys",
"boughted"
],
"hint": "buy 的過去式 bought。",
"exp": "答案：bought。bought a new bike。",
"diff": 3,
"text": "He ___ a new bike last month.（他上個月買了一輛新腳踏車）"
},
{
"id": "r12g4258",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "They ___ in the river last summer.（他們去年夏天在河裡游泳）",
"answer": "swam",
"options": [
"swimming",
"swims",
"swam",
"swimed",
"swim",
"swammed"
],
"hint": "swim 的過去式 swam。",
"exp": "答案：swam。swam in the river。",
"diff": 4,
"text": "They ___ in the river last summer.（他們去年夏天在河裡游泳）"
},
{
"id": "r12g4259",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 speak 的過去式是哪一個？",
"answer": "spoke",
"options": [
"spoke",
"speaked",
"speaks",
"spoken",
"speaking",
"spoked"
],
"hint": "想想不規則變化。",
"exp": "答案：spoke。speak 的過去式是 spoke。",
"diff": 3,
"text": "動詞 speak 的過去式是哪一個？"
},
{
"id": "r12g4260",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 make 的過去式是哪一個？",
"answer": "made",
"options": [
"making",
"made",
"makes",
"made up",
"maked",
"maded"
],
"hint": "想想不規則變化。",
"exp": "答案：made。make 的過去式是 made。",
"diff": 4,
"text": "動詞 make 的過去式是哪一個？"
},
{
"id": "r12g4261",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 lose 的過去式是哪一個？",
"answer": "lost",
"options": [
"losed",
"losted",
"losing",
"loses",
"lost",
"lose"
],
"hint": "想想不規則變化。",
"exp": "答案：lost。lose 的過去式是 lost。",
"diff": 3,
"text": "動詞 lose 的過去式是哪一個？"
},
{
"id": "r12g4262",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 find 的過去式是哪一個？",
"answer": "found",
"options": [
"finding",
"finded",
"finds",
"found",
"founded",
"find"
],
"hint": "想想不規則變化。",
"exp": "答案：found。find 的過去式是 found。",
"diff": 4,
"text": "動詞 find 的過去式是哪一個？"
},
{
"id": "r12g4263",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 leave 的過去式是哪一個？",
"answer": "left",
"options": [
"lefted",
"leaves",
"left",
"leaved",
"leaving",
"leave"
],
"hint": "想想不規則變化。",
"exp": "答案：left。leave 的過去式是 left。",
"diff": 3,
"text": "動詞 leave 的過去式是哪一個？"
},
{
"id": "r12g4264",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 bring 的過去式是哪一個？",
"answer": "brought",
"options": [
"brings",
"bringed",
"brought",
"bringing",
"broughten",
"bring"
],
"hint": "想想不規則變化。",
"exp": "答案：brought。bring 的過去式是 brought。",
"diff": 4,
"text": "動詞 bring 的過去式是哪一個？"
},
{
"id": "r12g4265",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 feel 的過去式是哪一個？",
"answer": "felt",
"options": [
"felted",
"felt",
"feels",
"feeling",
"feeled",
"fell"
],
"hint": "想想不規則變化。",
"exp": "答案：felt。feel 的過去式是 felt。",
"diff": 3,
"text": "動詞 feel 的過去式是哪一個？"
},
{
"id": "r12g4266",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 keep 的過去式是哪一個？",
"answer": "kept",
"options": [
"kept",
"keeping",
"keeps",
"keeped",
"kepted",
"keep"
],
"hint": "想想不規則變化。",
"exp": "答案：kept。keep 的過去式是 kept。",
"diff": 4,
"text": "動詞 keep 的過去式是哪一個？"
},
{
"id": "r12g4267",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 sleep 的過去式是哪一個？",
"answer": "slept",
"options": [
"sleeps",
"sleeping",
"sleeped",
"slepted",
"slept",
"sleep"
],
"hint": "想想不規則變化。",
"exp": "答案：slept。sleep 的過去式是 slept。",
"diff": 3,
"text": "動詞 sleep 的過去式是哪一個？"
},
{
"id": "r12g4268",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 meet 的過去式是哪一個？",
"answer": "met",
"options": [
"meets",
"meted",
"meeting",
"met",
"meeted",
"meet"
],
"hint": "想想不規則變化。",
"exp": "答案：met。meet 的過去式是 met。",
"diff": 4,
"text": "動詞 meet 的過去式是哪一個？"
},
{
"id": "r12g4269",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 sit 的過去式是哪一個？",
"answer": "sat",
"options": [
"sits",
"sited",
"satted",
"sat",
"sitting",
"sit"
],
"hint": "想想不規則變化。",
"exp": "答案：sat。sit 的過去式是 sat。",
"diff": 3,
"text": "動詞 sit 的過去式是哪一個？"
},
{
"id": "r12g4270",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 stand 的過去式是哪一個？",
"answer": "stood",
"options": [
"standing",
"stooded",
"stood",
"standed",
"stands",
"stand"
],
"hint": "想想不規則變化。",
"exp": "答案：stood。stand 的過去式是 stood。",
"diff": 4,
"text": "動詞 stand 的過去式是哪一個？"
},
{
"id": "r12e4001",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "The students wrote ___ names on the paper.（學生把他們的名字寫在紙上）",
"answer": "their",
"options": [
"they",
"their",
"theirs",
"them",
"our",
"themselves"
],
"hint": "「他們的」用 their。",
"exp": "答案：their。「他們的」用 their。",
"diff": 3,
"text": "The students wrote ___ names on the paper.（學生把他們的名字寫在紙上）"
},
{
"id": "r12e4002",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "This seat is ___, please sit there.（這個座位是我的，請坐那裡）",
"answer": "mine",
"options": [
"me",
"I",
"myself",
"mine",
"my",
"mines"
],
"hint": "句尾「我的」用 mine。",
"exp": "答案：mine。句尾「我的」用 mine。",
"diff": 4,
"text": "This seat is ___, please sit there.（這個座位是我的，請坐那裡）"
},
{
"id": "r12e4003",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "He showed ___ photos to the class.（他把他的照片給全班看）",
"answer": "his",
"options": [
"he is",
"he",
"his",
"her",
"him",
"himself"
],
"hint": "「他的」用 his。",
"exp": "答案：his。「他的」用 his。",
"diff": 3,
"text": "He showed ___ photos to the class.（他把他的照片給全班看）"
},
{
"id": "r12e4004",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "The garden is beautiful. ___ flowers smell sweet.（花園很美，它的花很香）",
"answer": "Its",
"options": [
"Our",
"Its",
"Their",
"It",
"It's",
"Its'"
],
"hint": "花園的花用 Its。",
"exp": "答案：Its。花園的花用 Its。",
"diff": 4,
"text": "The garden is beautiful. ___ flowers smell sweet.（花園很美，它的花很香）"
},
{
"id": "r12e4005",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "___ team won the game yesterday.（他們的隊伍昨天贏了）",
"answer": "Their",
"options": [
"Them",
"Theirs",
"Their",
"They",
"Our",
"Themselves"
],
"hint": "「他們的」用 Their。",
"exp": "答案：Their。「他們的」用 Their。",
"diff": 3,
"text": "___ team won the game yesterday.（他們的隊伍昨天贏了）"
},
{
"id": "r12e4006",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "Are these gloves ___?（這些手套是你的嗎？）",
"answer": "yours",
"options": [
"you",
"yours",
"yourself",
"mine",
"your",
"your's"
],
"hint": "句尾「你的」用 yours。",
"exp": "答案：yours。句尾「你的」用 yours。",
"diff": 4,
"text": "Are these gloves ___?（這些手套是你的嗎？）"
},
{
"id": "r12e4007",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "She forgot ___ umbrella on the bus.（她把她的雨傘忘在公車上）",
"answer": "her",
"options": [
"her",
"his",
"him",
"she",
"hers",
"herself"
],
"hint": "「她的」用 her。",
"exp": "答案：her。「她的」用 her。",
"diff": 3,
"text": "She forgot ___ umbrella on the bus.（她把她的雨傘忘在公車上）"
},
{
"id": "r12e4008",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "We took ___ dog for a walk.（我們帶我們的狗散步）",
"answer": "our",
"options": [
"their",
"ours",
"our",
"we",
"us",
"ourselves"
],
"hint": "「我們的」用 our。",
"exp": "答案：our。「我們的」用 our。",
"diff": 4,
"text": "We took ___ dog for a walk.（我們帶我們的狗散步）"
},
{
"id": "r12e4009",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "___ notebook is on my desk? It is hers.（誰的筆記本在我桌上？是她的）",
"answer": "Whose",
"options": [
"Who",
"Whose",
"Where",
"What",
"Whom",
"When"
],
"hint": "問誰的用 Whose。",
"exp": "答案：Whose。問誰的用 Whose。",
"diff": 3,
"text": "___ notebook is on my desk? It is hers.（誰的筆記本在我桌上？是她的）"
},
{
"id": "r12e4010",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "The green bike is ___, not hers.（綠色腳踏車是他的，不是她的）",
"answer": "his",
"options": [
"his",
"he",
"him",
"himself",
"her",
"hims"
],
"hint": "句尾「他的」用 his。",
"exp": "答案：his。句尾「他的」用 his。",
"diff": 4,
"text": "The green bike is ___, not hers.（綠色腳踏車是他的，不是她的）"
},
{
"id": "r12e4011",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "I will bring ___ camera tomorrow.（我明天會帶我的相機）",
"answer": "my",
"options": [
"I",
"your",
"my",
"me",
"mine",
"myself"
],
"hint": "「我的」用 my。",
"exp": "答案：my。「我的」用 my。",
"diff": 3,
"text": "I will bring ___ camera tomorrow.（我明天會帶我的相機）"
},
{
"id": "r12e4012",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "Those seats are ___.（那些座位是我們的）",
"answer": "ours",
"options": [
"us",
"our",
"we",
"ourselves",
"ours",
"our's"
],
"hint": "句尾「我們的」用 ours。",
"exp": "答案：ours。句尾「我們的」用 ours。",
"diff": 4,
"text": "Those seats are ___.（那些座位是我們的）"
},
{
"id": "r12e4013",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "The cat hid under ___ chair.（貓躲在牠的椅子下）",
"answer": "its",
"options": [
"it",
"it is",
"it's",
"their",
"its",
"itself"
],
"hint": "「牠的」用 its。",
"exp": "答案：its。「牠的」用 its。",
"diff": 3,
"text": "The cat hid under ___ chair.（貓躲在牠的椅子下）"
},
{
"id": "r12e4014",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "___ sister plays the piano well.（她的姐姐鋼琴彈得很好）",
"answer": "Her",
"options": [
"Hers",
"His",
"Him",
"She",
"Her",
"Herself"
],
"hint": "句首「她的」用 Her。",
"exp": "答案：Her。句首「她的」用 Her。",
"diff": 4,
"text": "___ sister plays the piano well.（她的姐姐鋼琴彈得很好）"
},
{
"id": "r12e4015",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "This phone is ___ than that one.（這支手機比那支貴）",
"answer": "more expensive",
"options": [
"expensiver",
"more expensive",
"more expense",
"most expensive",
"expensive",
"much expensive"
],
"hint": "長字用 more。",
"exp": "答案：more expensive。長字用 more。",
"diff": 3,
"text": "This phone is ___ than that one.（這支手機比那支貴）"
},
{
"id": "r12e4016",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "English is ___ than I thought.（英文比我想的容易）",
"answer": "easier",
"options": [
"easier",
"easy",
"more easy",
"easyer",
"easiest",
"more easier"
],
"hint": "y 改 i 加 er。",
"exp": "答案：easier。y 改 i 加 er。",
"diff": 4,
"text": "English is ___ than I thought.（英文比我想的容易）"
},
{
"id": "r12e4017",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "The blue whale is ___ than an elephant.（藍鯨比大象大）",
"answer": "bigger",
"options": [
"bigger",
"more big",
"biger",
"biggest",
"big",
"more bigger"
],
"hint": "重複 g 加 er。",
"exp": "答案：bigger。重複 g 加 er。",
"diff": 3,
"text": "The blue whale is ___ than an elephant.（藍鯨比大象大）"
},
{
"id": "r12e4018",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "This question is ___ than the last one.（這題比上一題難）",
"answer": "more difficult",
"options": [
"difficulter",
"more difficult",
"more difficulty",
"most difficult",
"difficult",
"much difficult"
],
"hint": "長字用 more。",
"exp": "答案：more difficult。長字用 more。",
"diff": 4,
"text": "This question is ___ than the last one.（這題比上一題難）"
},
{
"id": "r12e4019",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "She sings ___ than her brother.（她唱得比她哥哥好）",
"answer": "better",
"options": [
"gooder",
"best",
"good",
"more good",
"better",
"more better"
],
"hint": "good 的比較級 better。",
"exp": "答案：better。good 的比較級 better。",
"diff": 3,
"text": "She sings ___ than her brother.（她唱得比她哥哥好）"
},
{
"id": "r12e4020",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "Today I feel ___ than yesterday.（我今天比昨天好）",
"answer": "better",
"options": [
"better",
"weller",
"well",
"best",
"more well",
"more better"
],
"hint": "well 的比較級 better。",
"exp": "答案：better。well 的比較級 better。",
"diff": 4,
"text": "Today I feel ___ than yesterday.（我今天比昨天好）"
},
{
"id": "r12e4021",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "This road is ___ than the other road.（這條路比另一條安全）",
"answer": "safer",
"options": [
"safe",
"safer",
"more safe",
"safe than",
"safest",
"more safer"
],
"hint": "safe 去 e 加 r。",
"exp": "答案：safer。safe 去 e 加 r。",
"diff": 3,
"text": "This road is ___ than the other road.（這條路比另一條安全）"
},
{
"id": "r12e4022",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "A train is ___ than a bike.（火車比腳踏車快）",
"answer": "faster",
"options": [
"fast than",
"fast",
"fastest",
"faster",
"more fast",
"more faster"
],
"hint": "比較級加 er。",
"exp": "答案：faster。比較級加 er。",
"diff": 4,
"text": "A train is ___ than a bike.（火車比腳踏車快）"
},
{
"id": "r12e4023",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "This winter is ___ than last winter.（今年冬天比去年冷）",
"answer": "colder",
"options": [
"colder",
"cold",
"more cold",
"coldest",
"cold than",
"more colder"
],
"hint": "比較級加 er。",
"exp": "答案：colder。比較級加 er。",
"diff": 3,
"text": "This winter is ___ than last winter.（今年冬天比去年冷）"
},
{
"id": "r12e4024",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "He is ___ than his father now.（他現在比他爸爸高）",
"answer": "taller",
"options": [
"taller",
"tall",
"tall than",
"more tall",
"tallest",
"tallar"
],
"hint": "比較級加 er。",
"exp": "答案：taller。比較級加 er。",
"diff": 4,
"text": "He is ___ than his father now.（他現在比他爸爸高）"
},
{
"id": "r12e4025",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "This book is ___ than that book.（這本書比那本有趣）",
"answer": "more interesting",
"options": [
"interesting",
"most interesting",
"interestinger",
"more interest",
"more interesting",
"much interesting"
],
"hint": "長字用 more。",
"exp": "答案：more interesting。長字用 more。",
"diff": 3,
"text": "This book is ___ than that book.（這本書比那本有趣）"
},
{
"id": "r12e4026",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "Her desk is ___ than his desk.（她的桌子比他的乾淨）",
"answer": "cleaner",
"options": [
"clean",
"more clean",
"clean than",
"cleaner",
"cleanest",
"more cleaner"
],
"hint": "比較級加 er。",
"exp": "答案：cleaner。比較級加 er。",
"diff": 4,
"text": "Her desk is ___ than his desk.（她的桌子比他的乾淨）"
},
{
"id": "r12e4027",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "A cat is ___ than a mouse.（貓比老鼠大）",
"answer": "bigger",
"options": [
"biggest",
"bigger",
"biger",
"more big",
"big",
"more bigger"
],
"hint": "重複 g 加 er。",
"exp": "答案：bigger。重複 g 加 er。",
"diff": 3,
"text": "A cat is ___ than a mouse.（貓比老鼠大）"
},
{
"id": "r12e4028",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "This test is ___ than the last test.（這次測驗比上次簡單）",
"answer": "easier",
"options": [
"more easy",
"easyer",
"easier",
"easy",
"easiest",
"more easier"
],
"hint": "y 改 i 加 er。",
"exp": "答案：easier。y 改 i 加 er。",
"diff": 4,
"text": "This test is ___ than the last test.（這次測驗比上次簡單）"
},
{
"id": "r12e4029",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "This is the ___ question on the test.（這是測驗中最難的一題）",
"answer": "most difficult",
"options": [
"difficulter",
"more difficult",
"difficult",
"difficultest",
"most difficult",
"much difficult"
],
"hint": "長字用 most。",
"exp": "答案：most difficult。長字用 most。",
"diff": 3,
"text": "This is the ___ question on the test.（這是測驗中最難的一題）"
},
{
"id": "r12e4030",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "She is the ___ singer in the school.（她是學校唱得最好的歌手）",
"answer": "best",
"options": [
"best",
"good",
"most good",
"better",
"goodest",
"most best"
],
"hint": "good 的最高級 best。",
"exp": "答案：best。good 的最高級 best。",
"diff": 4,
"text": "She is the ___ singer in the school.（她是學校唱得最好的歌手）"
},
{
"id": "r12e4031",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "This phone is the ___ in the store.（這支手機是店裡最貴的）",
"answer": "most expensive",
"options": [
"expensiver",
"more expensive",
"expensivest",
"most expensive",
"expensive",
"much expensive"
],
"hint": "長字用 most。",
"exp": "答案：most expensive。長字用 most。",
"diff": 3,
"text": "This phone is the ___ in the store.（這支手機是店裡最貴的）"
},
{
"id": "r12e4032",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "He is the ___ runner on the team.（他是隊上跑最快的）",
"answer": "fastest",
"options": [
"fastest",
"fast than",
"fast",
"most fast",
"faster",
"most fastest"
],
"hint": "最高級加 est。",
"exp": "答案：fastest。最高級加 est。",
"diff": 4,
"text": "He is the ___ runner on the team.（他是隊上跑最快的）"
},
{
"id": "r12e4033",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "This is the ___ room in the house.（這是房子裡最大的房間）",
"answer": "biggest",
"options": [
"most big",
"bigest",
"biggest",
"bigger",
"big",
"most biggest"
],
"hint": "重複 g 加 est。",
"exp": "答案：biggest。重複 g 加 est。",
"diff": 3,
"text": "This is the ___ room in the house.（這是房子裡最大的房間）"
},
{
"id": "r12e4034",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "Math is the ___ subject for me.（數學是我最喜歡的科目）",
"answer": "best",
"options": [
"most good",
"better",
"goodest",
"good",
"best",
"most best"
],
"hint": "最喜歡用 best。",
"exp": "答案：best。最喜歡用 best。",
"diff": 4,
"text": "Math is the ___ subject for me.（數學是我最喜歡的科目）"
},
{
"id": "r12e4035",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "That was the ___ day of my life.（那是我一生中最快樂的一天）",
"answer": "happiest",
"options": [
"happiest",
"happy",
"happier",
"happyer",
"most happy",
"most happiest"
],
"hint": "y 改 i 加 est。",
"exp": "答案：happiest。y 改 i 加 est。",
"diff": 3,
"text": "That was the ___ day of my life.（那是我一生中最快樂的一天）"
},
{
"id": "r12e4036",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "This road is the ___ way to school.（這是去學校最安全的路）",
"answer": "safest",
"options": [
"safer",
"safe than",
"safest",
"most safe",
"safe",
"most safest"
],
"hint": "safe 去 e 加 st。",
"exp": "答案：safest。safe 去 e 加 st。",
"diff": 4,
"text": "This road is the ___ way to school.（這是去學校最安全的路）"
},
{
"id": "r12e4037",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "She wrote the ___ story in class.（她寫了班上最有趣的故事）",
"answer": "most interesting",
"options": [
"most interesting",
"more interesting",
"interestingest",
"interesting",
"interestinger",
"much interesting"
],
"hint": "長字用 most。",
"exp": "答案：most interesting。長字用 most。",
"diff": 3,
"text": "She wrote the ___ story in class.（她寫了班上最有趣的故事）"
},
{
"id": "r12e4038",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "This is the ___ test this year.（這是今年最簡單的測驗）",
"answer": "easiest",
"options": [
"easyest",
"easy",
"easiest",
"easier",
"most easy",
"most easiest"
],
"hint": "y 改 i 加 est。",
"exp": "答案：easiest。y 改 i 加 est。",
"diff": 4,
"text": "This is the ___ test this year.（這是今年最簡單的測驗）"
},
{
"id": "r12e4039",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "He ___ his homework before dinner yesterday.（他昨天晚餐前寫完功課）",
"answer": "finished",
"options": [
"finished",
"finishing",
"finishd",
"finishes",
"finish",
"will finish"
],
"hint": "finish 加 ed。",
"exp": "答案：finished。finish 加 ed。",
"diff": 3,
"text": "He ___ his homework before dinner yesterday.（他昨天晚餐前寫完功課）"
},
{
"id": "r12e4040",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "They ___ the museum last week.（他們上週參觀博物館）",
"answer": "visited",
"options": [
"visiting",
"visits",
"visited",
"visit",
"visitd",
"visitted"
],
"hint": "visit 加 ed。",
"exp": "答案：visited。visit 加 ed。",
"diff": 4,
"text": "They ___ the museum last week.（他們上週參觀博物館）"
},
{
"id": "r12e4041",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "She ___ a story to her little brother yesterday.（昨天她說故事給弟弟聽）",
"answer": "told",
"options": [
"told",
"telling",
"telled",
"tells",
"tell",
"tolded"
],
"hint": "tell 的過去式 told。",
"exp": "答案：told。tell 的過去式 told。",
"diff": 3,
"text": "She ___ a story to her little brother yesterday.（昨天她說故事給弟弟聽）"
},
{
"id": "r12e4042",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "We ___ a lot of photos on the trip yesterday.（昨天我們旅行拍了很多照片）",
"answer": "took",
"options": [
"takes",
"taking",
"took",
"take",
"taked",
"tooked"
],
"hint": "take 的過去式 took。",
"exp": "答案：took。take 的過去式 took。",
"diff": 4,
"text": "We ___ a lot of photos on the trip yesterday.（昨天我們旅行拍了很多照片）"
},
{
"id": "r12e4043",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "He ___ English very well at the meeting yesterday.（昨天他在會議英文說得很好）",
"answer": "spoke",
"options": [
"spoke",
"speaking",
"speak",
"speaked",
"speaks",
"spoken"
],
"hint": "speak 的過去式 spoke。",
"exp": "答案：spoke。speak 的過去式 spoke。",
"diff": 3,
"text": "He ___ English very well at the meeting yesterday.（昨天他在會議英文說得很好）"
},
{
"id": "r12e4044",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "I ___ my friend at the station yesterday.（我昨天在車站遇見朋友）",
"answer": "met",
"options": [
"meeted",
"meet",
"met",
"meeting",
"meets",
"metted"
],
"hint": "meet 的過去式 met。",
"exp": "答案：met。meet 的過去式 met。",
"diff": 4,
"text": "I ___ my friend at the station yesterday.（我昨天在車站遇見朋友）"
},
{
"id": "r12e4045",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "They ___ a house near the river yesterday.（昨天他們在河邊蓋房子）",
"answer": "built",
"options": [
"builds",
"builded",
"build",
"building",
"built",
"builted"
],
"hint": "build 的過去式 built。",
"exp": "答案：built。build 的過去式 built。",
"diff": 3,
"text": "They ___ a house near the river yesterday.（昨天他們在河邊蓋房子）"
},
{
"id": "r12e4046",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "She ___ the game and smiled.（她贏了比賽，笑了）",
"answer": "won",
"options": [
"wined",
"won",
"wins",
"winning",
"win",
"winned"
],
"hint": "win 的過去式 won。",
"exp": "答案：won。win 的過去式 won。",
"diff": 4,
"text": "She ___ the game and smiled.（她贏了比賽，笑了）"
},
{
"id": "r12e4047",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "We ___ early this morning.（我們今早很早起床）",
"answer": "got up",
"options": [
"get up",
"getted up",
"getting up",
"gets up",
"got up",
"gotted up"
],
"hint": "get 的過去式 got。",
"exp": "答案：got up。get 的過去式 got。",
"diff": 3,
"text": "We ___ early this morning.（我們今早很早起床）"
},
{
"id": "r12e4048",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "He ___ a letter from his friend yesterday.（昨天他收到朋友的信）",
"answer": "got",
"options": [
"getting",
"getted",
"gets",
"got",
"get",
"gotted"
],
"hint": "get 的過去式 got。",
"exp": "答案：got。get 的過去式 got。",
"diff": 4,
"text": "He ___ a letter from his friend yesterday.（昨天他收到朋友的信）"
},
{
"id": "r12e4049",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "They ___ home late last night.（他們昨晚很晚回家）",
"answer": "came",
"options": [
"come",
"comed",
"coming",
"came",
"comes",
"camed"
],
"hint": "come 的過去式 came。",
"exp": "答案：came。come 的過去式 came。",
"diff": 3,
"text": "They ___ home late last night.（他們昨晚很晚回家）"
},
{
"id": "r12e4050",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "She ___ a beautiful dress yesterday.（她昨天穿漂亮洋裝）",
"answer": "wore",
"options": [
"wearing",
"wear",
"weared",
"wears",
"wore",
"worn"
],
"hint": "wear 的過去式 wore。",
"exp": "答案：wore。wear 的過去式 wore。",
"diff": 4,
"text": "She ___ a beautiful dress yesterday.（她昨天穿漂亮洋裝）"
},
{
"id": "r12e4051",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "I ___ the answer after thinking yesterday.（昨天我想了之後知道答案）",
"answer": "knew",
"options": [
"knew",
"knowing",
"knows",
"knowed",
"know",
"known"
],
"hint": "know 的過去式 knew。",
"exp": "答案：knew。know 的過去式 knew。",
"diff": 3,
"text": "I ___ the answer after thinking yesterday.（昨天我想了之後知道答案）"
},
{
"id": "r12e4052",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "We ___ for the bus for ten minutes yesterday.（昨天我們等公車十分鐘）",
"answer": "waited",
"options": [
"waitd",
"waits",
"wait",
"waiting",
"waited",
"waitted"
],
"hint": "wait 加 ed。",
"exp": "答案：waited。wait 加 ed。",
"diff": 4,
"text": "We ___ for the bus for ten minutes yesterday.（昨天我們等公車十分鐘）"
},
{
"id": "r12e4053",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "He ___ his bag on the chair yesterday.（昨天他把書包放在椅子上）",
"answer": "put",
"options": [
"puts",
"put",
"putes",
"putting",
"putted",
"will put"
],
"hint": "put 過去式不變。",
"exp": "答案：put。put 過去式不變。",
"diff": 3,
"text": "He ___ his bag on the chair yesterday.（昨天他把書包放在椅子上）"
},
{
"id": "r12e4054",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "They ___ a lot of money on books yesterday.（昨天他們花很多錢買書）",
"answer": "spent",
"options": [
"spends",
"spending",
"spend",
"spent",
"spended",
"spented"
],
"hint": "spend 的過去式 spent。",
"exp": "答案：spent。spend 的過去式 spent。",
"diff": 4,
"text": "They ___ a lot of money on books yesterday.（昨天他們花很多錢買書）"
},
{
"id": "r12e4055",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "She ___ me how to swim yesterday.（昨天她教我游泳）",
"answer": "taught",
"options": [
"taught",
"teached",
"teaches",
"teach",
"teaching",
"taughted"
],
"hint": "teach 的過去式 taught。",
"exp": "答案：taught。teach 的過去式 taught。",
"diff": 3,
"text": "She ___ me how to swim yesterday.（昨天她教我游泳）"
},
{
"id": "r12e4056",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "We ___ a good time at the park yesterday.（昨天我們在公園玩得很開心）",
"answer": "had",
"options": [
"having",
"have",
"has",
"haved",
"had",
"hads"
],
"hint": "have 的過去式 had。",
"exp": "答案：had。have 的過去式 had。",
"diff": 4,
"text": "We ___ a good time at the park yesterday.（昨天我們在公園玩得很開心）"
},
{
"id": "r12e4057",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "「shut → ___」空格應該填哪一個？",
"answer": "shut",
"options": [
"shutting",
"shut",
"shuts",
"shutted",
"to shut",
"shot"
],
"hint": "想想動詞表。",
"exp": "答案：shut。shut 的過去式是 shut。",
"diff": 4,
"text": "「shut → ___」空格應該填哪一個？"
},
{
"id": "r12e4058",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "spend 的過去式，選正確的一個：",
"answer": "spent",
"options": [
"spends",
"to spend",
"spent",
"spending",
"spended",
"spend"
],
"hint": "想想動詞表。",
"exp": "答案：spent。spend 的過去式是 spent。",
"diff": 3,
"text": "spend 的過去式，選正確的一個："
},
{
"id": "r12e4059",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "把 steal 變成過去式是哪一個？",
"answer": "stole",
"options": [
"stole",
"to steal",
"stealing",
"stealed",
"steals",
"stolen"
],
"hint": "想想動詞表。",
"exp": "答案：stole。steal 的過去式是 stole。",
"diff": 4,
"text": "把 steal 變成過去式是哪一個？"
},
{
"id": "r12e4060",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 tell 的過去式是哪一個？",
"answer": "told",
"options": [
"telling",
"telled",
"tells",
"to tell",
"told",
"tolded"
],
"hint": "想想動詞表。",
"exp": "答案：told。tell 的過去式是 told。",
"diff": 3,
"text": "動詞 tell 的過去式是哪一個？"
},
{
"id": "r12e4061",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "「understand → ___」空格應該填哪一個？",
"answer": "understood",
"options": [
"understanded",
"understood",
"understanding",
"understands",
"to understand",
"understooded"
],
"hint": "想想動詞表。",
"exp": "答案：understood。understand 的過去式是 understood。",
"diff": 4,
"text": "「understand → ___」空格應該填哪一個？"
},
{
"id": "r12e4062",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "wear 的過去式，選正確的一個：",
"answer": "wore",
"options": [
"weared",
"wearing",
"to wear",
"wears",
"wore",
"worn"
],
"hint": "想想動詞表。",
"exp": "答案：wore。wear 的過去式是 wore。",
"diff": 3,
"text": "wear 的過去式，選正確的一個："
},
{
"id": "r12e4063",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "把 win 變成過去式是哪一個？",
"answer": "won",
"options": [
"to win",
"winning",
"wined",
"won",
"wins",
"winned"
],
"hint": "想想動詞表。",
"exp": "答案：won。win 的過去式是 won。",
"diff": 4,
"text": "把 win 變成過去式是哪一個？"
},
{
"id": "r12e4064",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 build 的過去式是哪一個？",
"answer": "built",
"options": [
"building",
"to build",
"builds",
"builded",
"built",
"builted"
],
"hint": "想想動詞表。",
"exp": "答案：built。build 的過去式是 built。",
"diff": 3,
"text": "動詞 build 的過去式是哪一個？"
},
{
"id": "r12e4065",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "「cut → ___」空格應該填哪一個？",
"answer": "cut",
"options": [
"cut",
"cutting",
"cuts",
"to cut",
"cutted",
"cutten"
],
"hint": "想想動詞表。",
"exp": "答案：cut。cut 的過去式是 cut。",
"diff": 4,
"text": "「cut → ___」空格應該填哪一個？"
},
{
"id": "r12e4066",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "read 的過去式，選正確的一個：",
"answer": "read",
"options": [
"read",
"reads",
"readed",
"reading",
"to read",
"readen"
],
"hint": "想想動詞表。",
"exp": "答案：read。read 的過去式是 read。",
"diff": 3,
"text": "read 的過去式，選正確的一個："
},
{
"id": "r12e4067",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "把 shine 變成過去式是哪一個？",
"answer": "shone",
"options": [
"to shine",
"shines",
"shining",
"shoned",
"shone",
"shinen"
],
"hint": "想想動詞表。",
"exp": "答案：shone。shine 的過去式是 shone。",
"diff": 4,
"text": "把 shine 變成過去式是哪一個？"
},
{
"id": "r13g4001",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "___ toys are everywhere.（寶寶們的玩具到處都是）",
"answer": "The babies'",
"options": [
"The baby's",
"The babies",
"Babys'",
"The babies'",
"The babys",
"The babie's"
],
"hint": "寶寶們，ies 後加 '。",
"exp": "答案：The babies'。複數 babies 以 s 結尾，只加 '。",
"diff": 3,
"text": "___ toys are everywhere.（寶寶們的玩具到處都是）"
},
{
"id": "r13g4002",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "___ house is near the lake.（我叔叔的房子在湖邊）",
"answer": "My uncle's",
"options": [
"My uncles",
"My uncle",
"My uncle's",
"Uncles",
"My uncle is",
"My uncles's"
],
"hint": "叔叔的，加 's。",
"exp": "答案：My uncle's。my uncle 加 's 表示叔叔的。",
"diff": 4,
"text": "___ house is near the lake.（我叔叔的房子在湖邊）"
},
{
"id": "r13g4003",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "___ shoes are by the door.（男人們的鞋子在門邊）",
"answer": "The men's",
"options": [
"The mens'",
"The men",
"The men's",
"Mens",
"The man",
"The mans'"
],
"hint": "men 不以 s 結尾，加 's。",
"exp": "答案：The men's。men 加 's 表示男人們的。",
"diff": 3,
"text": "___ shoes are by the door.（男人們的鞋子在門邊）"
},
{
"id": "r13g4004",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "___ nest is in the tall tree.（那隻鳥的巢在高樹上）",
"answer": "The bird's",
"options": [
"The birds'",
"The bird",
"Birds",
"The bird's",
"The bird is",
"The birds's"
],
"hint": "一隻鳥的，加 's。",
"exp": "答案：The bird's。一隻鳥加 's。",
"diff": 4,
"text": "___ nest is in the tall tree.（那隻鳥的巢在高樹上）"
},
{
"id": "r13g4005",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "___ bikes are new.（女孩們的腳踏車是新的）",
"answer": "The girls'",
"options": [
"The girl's",
"The girls",
"Girls",
"The girls'",
"The girl",
"The girls's"
],
"hint": "女孩們，s 後加 '。",
"exp": "答案：The girls'。複數 girls 以 s 結尾，只加 '。",
"diff": 3,
"text": "___ bikes are new.（女孩們的腳踏車是新的）"
},
{
"id": "r13g4006",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "___ office is on the second floor.（李老師的辦公室在二樓）",
"answer": "Mr. Lee's",
"options": [
"Mr. Lees",
"Mr. Lee",
"Lees",
"Mr. Lee's",
"Mr. Lee is",
"Mr. Lees'"
],
"hint": "李老師的，加 's。",
"exp": "答案：Mr. Lee's。Mr. Lee 加 's 表示李老師的。",
"diff": 4,
"text": "___ office is on the second floor.（李老師的辦公室在二樓）"
},
{
"id": "r13g4007",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "That dictionary is ___.（那本字典是他的）",
"answer": "his",
"options": [
"him",
"he",
"he is",
"his",
"himself",
"hims"
],
"hint": "句尾「他的」用 his。",
"exp": "答案：his。That dictionary is his。",
"diff": 3,
"text": "That dictionary is ___.（那本字典是他的）"
},
{
"id": "r13g4008",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "be 動詞與代名詞（小四）",
"unitId": "en-g4-be",
"tag": "英文・所有格",
"q": "___ classroom is on the third floor.（我們班的教室在三樓）",
"answer": "Our",
"options": [
"Ours",
"We",
"Us",
"We're",
"Our",
"Ourselves"
],
"hint": "句首「我們的」用 Our。",
"exp": "答案：Our。Our classroom is on the third floor。",
"diff": 4,
"text": "___ classroom is on the third floor.（我們班的教室在三樓）"
},
{
"id": "r13g4009",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "The last question is ___ than the first one.（最後一題比第一題難）",
"answer": "more difficult",
"options": [
"difficulter",
"difficult",
"most difficult",
"more difficult",
"difficult than",
"much difficult"
],
"hint": "長形容詞用 more。",
"exp": "答案：more difficult。more difficult than。",
"diff": 3,
"text": "The last question is ___ than the first one.（最後一題比第一題難）"
},
{
"id": "r13g4010",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "Gold is ___ than silver.（黃金比白銀貴）",
"answer": "more expensive",
"options": [
"expensiver",
"expensive",
"most expensive",
"expensive than",
"more expensive",
"much expensive"
],
"hint": "長形容詞用 more。",
"exp": "答案：more expensive。more expensive than。",
"diff": 4,
"text": "Gold is ___ than silver.（黃金比白銀貴）"
},
{
"id": "r13g4011",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "He speaks English ___ than I do.（他英文說得比我好）",
"answer": "better",
"options": [
"good",
"more good",
"best",
"better",
"gooder",
"more better"
],
"hint": "good 的比較級不規則。",
"exp": "答案：better。good 的比較級是 better。",
"diff": 3,
"text": "He speaks English ___ than I do.（他英文說得比我好）"
},
{
"id": "r13g4012",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "Today the wind is ___ than yesterday.（今天的風比昨天強）",
"answer": "stronger",
"options": [
"strongest",
"more strong",
"strong than",
"stronger",
"strong",
"more stronger"
],
"hint": "比較級加 er。",
"exp": "答案：stronger。stronger than，比……強。",
"diff": 4,
"text": "Today the wind is ___ than yesterday.（今天的風比昨天強）"
},
{
"id": "r13g4013",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "This bag is ___ than that one.（這個包比那個輕）",
"answer": "lighter",
"options": [
"lightest",
"more light",
"light than",
"light",
"lighter",
"more lighter"
],
"hint": "比較級加 er。",
"exp": "答案：lighter。lighter than，比……輕。",
"diff": 3,
"text": "This bag is ___ than that one.（這個包比那個輕）"
},
{
"id": "r13g4014",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "My new shoes are ___ than my old ones.（我的新鞋比舊鞋舒服）",
"answer": "more comfortable",
"options": [
"comfortabler",
"comfortable",
"most comfortable",
"more comfortable",
"comfortable than",
"much comfortable"
],
"hint": "長形容詞用 more。",
"exp": "答案：more comfortable。more comfortable than。",
"diff": 4,
"text": "My new shoes are ___ than my old ones.（我的新鞋比舊鞋舒服）"
},
{
"id": "r13g4015",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "The river is ___ here than there.（這裡的河比那裡寬）",
"answer": "wider",
"options": [
"widest",
"more wide",
"wide than",
"wider",
"wide",
"more wider"
],
"hint": "去 e 再加 er。",
"exp": "答案：wider。wide 改 wider。",
"diff": 3,
"text": "The river is ___ here than there.（這裡的河比那裡寬）"
},
{
"id": "r13g4016",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・比較級",
"q": "The weather today is ___ than yesterday.（今天的天氣比昨天差）",
"answer": "worse",
"options": [
"bad",
"more bad",
"worst",
"badly",
"worse",
"worser"
],
"hint": "bad 的比較級不規則。",
"exp": "答案：worse。bad 的比較級是 worse。",
"diff": 4,
"text": "The weather today is ___ than yesterday.（今天的天氣比昨天差）"
},
{
"id": "r13g4017",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "This is the ___ building in the city.（這是城市裡最高的建築）",
"answer": "tallest",
"options": [
"taller",
"more tall",
"tall than",
"tallest",
"tall",
"most tallest"
],
"hint": "最高級加 est。",
"exp": "答案：tallest。the tallest，最高的。",
"diff": 3,
"text": "This is the ___ building in the city.（這是城市裡最高的建築）"
},
{
"id": "r13g4018",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "He is the ___ player on the team.（他是隊上最好的球員）",
"answer": "best",
"options": [
"better",
"more good",
"good than",
"best",
"goodest",
"most best"
],
"hint": "good 的最高級不規則。",
"exp": "答案：best。good 的最高級是 best。",
"diff": 4,
"text": "He is the ___ player on the team.（他是隊上最好的球員）"
},
{
"id": "r13g4019",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "That was the ___ day of my life.（那是我人生最糟的一天）",
"answer": "worst",
"options": [
"worse",
"more bad",
"bad than",
"baddest",
"worst",
"worsest"
],
"hint": "bad 的最高級不規則。",
"exp": "答案：worst。bad 的最高級是 worst。",
"diff": 3,
"text": "That was the ___ day of my life.（那是我人生最糟的一天）"
},
{
"id": "r13g4020",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "This is the ___ museum in Taiwan.（這是台灣最有名的博物館）",
"answer": "most famous",
"options": [
"famouser",
"more famous",
"famous than",
"famous",
"most famous",
"much famous"
],
"hint": "長形容詞用 most。",
"exp": "答案：most famous。the most famous。",
"diff": 4,
"text": "This is the ___ museum in Taiwan.（這是台灣最有名的博物館）"
},
{
"id": "r13g4021",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "She is the ___ driver in our family.（她是家裡開車最小心的人）",
"answer": "most careful",
"options": [
"carefuller",
"more careful",
"careful than",
"careful",
"most careful",
"much careful"
],
"hint": "長形容詞用 most。",
"exp": "答案：most careful。the most careful。",
"diff": 3,
"text": "She is the ___ driver in our family.（她是家裡開車最小心的人）"
},
{
"id": "r13g4022",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "單字與詞類",
"unitId": "en-g4-vocab",
"tag": "英文・最高級",
"q": "Winter is the ___ season for farmers.（冬天對農夫來說是最忙的季節）",
"answer": "busiest",
"options": [
"busier",
"more busy",
"busy than",
"busiest",
"busy",
"busyest"
],
"hint": "y 改 i 再加 est。",
"exp": "答案：busiest。busy 改 busiest。",
"diff": 4,
"text": "Winter is the ___ season for farmers.（冬天對農夫來說是最忙的季節）"
},
{
"id": "r13g4023",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "Last night she ___ a glass of milk before bed.（她昨晚睡前喝了一杯牛奶）",
"answer": "drank",
"options": [
"drink",
"drinks",
"drinking",
"drunken",
"drank",
"drinked"
],
"hint": "drink 的過去式不規則。",
"exp": "答案：drank。drink 的過去式是 drank。",
"diff": 3,
"text": "Last night she ___ a glass of milk before bed.（她昨晚睡前喝了一杯牛奶）"
},
{
"id": "r13g4024",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "They ___ a house near the river last year.（他們去年在河邊蓋了房子）",
"answer": "built",
"options": [
"build",
"builds",
"building",
"builded",
"built",
"builted"
],
"hint": "build 的過去式不規則。",
"exp": "答案：built。build 的過去式是 built。",
"diff": 4,
"text": "They ___ a house near the river last year.（他們去年在河邊蓋了房子）"
},
{
"id": "r13g4025",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "We ___ our teacher at the market yesterday.（我們昨天在市場遇見老師）",
"answer": "met",
"options": [
"meet",
"meets",
"meeting",
"meeted",
"met",
"metted"
],
"hint": "meet 的過去式不規則。",
"exp": "答案：met。meet 的過去式是 met。",
"diff": 3,
"text": "We ___ our teacher at the market yesterday.（我們昨天在市場遇見老師）"
},
{
"id": "r13g4026",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "The wind ___ the leaves off the tree last night.（風昨晚把樹葉吹落了）",
"answer": "blew",
"options": [
"blow",
"blows",
"blowing",
"blowed",
"blew",
"blown"
],
"hint": "blow 的過去式不規則。",
"exp": "答案：blew。blow 的過去式是 blew。",
"diff": 4,
"text": "The wind ___ the leaves off the tree last night.（風昨晚把樹葉吹落了）"
},
{
"id": "r13g4027",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "He ___ the ball into the basket and scored.（他把球投進籃框得分了）",
"answer": "threw",
"options": [
"throw",
"throws",
"throwing",
"throwed",
"threw",
"thrown"
],
"hint": "throw 的過去式不規則。",
"exp": "答案：threw。throw 的過去式是 threw。",
"diff": 3,
"text": "He ___ the ball into the basket and scored.（他把球投進籃框得分了）"
},
{
"id": "r13g4028",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "He ___ at six this morning.（他今早六點起床）",
"answer": "got up",
"options": [
"get up",
"gets up",
"getting up",
"got ups",
"got up",
"gotted up"
],
"hint": "get 的過去式是 got。",
"exp": "答案：got up。get up 的過去式是 got up。",
"diff": 4,
"text": "He ___ at six this morning.（他今早六點起床）"
},
{
"id": "r13g4029",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "She ___ her umbrella on the bus yesterday.（她昨天把雨傘留在公車上）",
"answer": "left",
"options": [
"leave",
"leaves",
"leaving",
"lefted",
"left",
"leaved"
],
"hint": "leave 的過去式不規則。",
"exp": "答案：left。leave 的過去式是 left。",
"diff": 3,
"text": "She ___ her umbrella on the bus yesterday.（她昨天把雨傘留在公車上）"
},
{
"id": "r13g4030",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・過去式句子",
"q": "The dog ___ a hole in the garden yesterday.（狗昨天在花園挖了一個洞）",
"answer": "dug",
"options": [
"dig",
"digs",
"digging",
"digged",
"dug",
"dugged"
],
"hint": "dig 的過去式不規則。",
"exp": "答案：dug。dig 的過去式是 dug。",
"diff": 4,
"text": "The dog ___ a hole in the garden yesterday.（狗昨天在花園挖了一個洞）"
},
{
"id": "r13g4031",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 choose 的過去式是哪一個？",
"answer": "chose",
"options": [
"choosed",
"chooses",
"choosing",
"chosen",
"chose",
"chosed"
],
"hint": "想想不規則變化。",
"exp": "答案：chose。choose 的過去式是 chose。",
"diff": 3,
"text": "動詞 choose 的過去式是哪一個？"
},
{
"id": "r13g4032",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 freeze 的過去式是哪一個？",
"answer": "froze",
"options": [
"freezed",
"freezes",
"freezing",
"frozen",
"froze",
"frozed"
],
"hint": "想想不規則變化。",
"exp": "答案：froze。freeze 的過去式是 froze。",
"diff": 4,
"text": "動詞 freeze 的過去式是哪一個？"
},
{
"id": "r13g4033",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 hide 的過去式是哪一個？",
"answer": "hid",
"options": [
"hided",
"hides",
"hiding",
"hidden",
"hid",
"hidded"
],
"hint": "想想不規則變化。",
"exp": "答案：hid。hide 的過去式是 hid。",
"diff": 3,
"text": "動詞 hide 的過去式是哪一個？"
},
{
"id": "r13g4034",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 lay 的過去式是哪一個？",
"answer": "laid",
"options": [
"layed",
"lays",
"laying",
"lain",
"laid",
"laided"
],
"hint": "想想不規則變化。",
"exp": "答案：laid。lay 的過去式是 laid。",
"diff": 4,
"text": "動詞 lay 的過去式是哪一個？"
},
{
"id": "r13g4035",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 rise 的過去式是哪一個？",
"answer": "rose",
"options": [
"rised",
"rises",
"rising",
"risen",
"rose",
"raised"
],
"hint": "想想不規則變化。",
"exp": "答案：rose。rise 的過去式是 rose。",
"diff": 3,
"text": "動詞 rise 的過去式是哪一個？"
},
{
"id": "r13g4036",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 shake 的過去式是哪一個？",
"answer": "shook",
"options": [
"shaked",
"shakes",
"shaking",
"shaken",
"shook",
"shooked"
],
"hint": "想想不規則變化。",
"exp": "答案：shook。shake 的過去式是 shook。",
"diff": 4,
"text": "動詞 shake 的過去式是哪一個？"
},
{
"id": "r13g4037",
"grade": 4,
"level": 4,
"subj": "english",
"unit": "基本句型與動詞變化",
"unitId": "en-g4-verb",
"tag": "英文・動詞表（過去式）",
"q": "動詞 forget 的過去式是哪一個？",
"answer": "forgot",
"options": [
"forgetted",
"forgets",
"forgetting",
"forgotten",
"forgot",
"forgeted"
],
"hint": "想想不規則變化。",
"exp": "答案：forgot。forget 的過去式是 forgot。",
"diff": 3,
"text": "動詞 forget 的過去式是哪一個？"
}
];
