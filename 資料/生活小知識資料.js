// ════════ 💡 生活小知識：文字資料（2026-12-25 v339）。冒險手冊和小遊戲共用 ════════
// 每一則：rule 怎麼算、use 真實生活怎麼用、care 要注意的事、src 查證來源（給大人看，不顯示在遊戲裡）
// 上線的才放進 TIPS；內容都先查可靠來源，再給 Codex 交叉檢查過
export const TIP_KEY = 'stardust3d-lifetips';
export const TIPS = [
  { k: 'cricket', ic: '🦗', n: '聽蟋蟀猜氣溫', place: '晨星草原', hint: '草原的大路旁，有誰在小籠子裡「唧唧唧」地叫？', model: '蟋蟀籠', h: 1.7,
    rule: '數一數蟋蟀 <b>8 秒</b>叫幾聲，再<b>加 5</b>，大約就是攝氏幾度。',
    use: '夏天和秋天的晚上，安靜地聽一隻蟋蟀叫。數 8 秒、加 5，再看看溫度計，差多少？',
    care: '這是「大約」的猜法。蟋蟀有很多種，不是每一種都準；天氣太冷時，牠們通常會少叫，或是不叫。',
    src: 'NOAA 教育頁（多爾貝爾定律：15 秒次數＋40＝華氏、不同種類要用不同算式）；維基百科 Dolbear\'s law（8 秒＋5＝攝氏，約 5～30 度適用）' },
  { k: 'rings', ic: '🪵', n: '數樹的年輪', place: '迷霧森林', hint: '森林的小路旁，立著一片好大好大的木頭。', model: '年輪木片', h: 2.1,
    rule: '一圈<b>淺色</b>加一圈<b>深色</b>，大約是<b>一年</b>。圈圈比較寬，表示樹幹那年長得比較粗。',
    use: '看到樹樁或圓圓的木頭切片，找找看有沒有年輪。從中間往外數，就知道樹大約活了幾年。',
    care: '有些熱帶地方四季變化不明顯，樹的年輪會比較難看清楚。看樹樁就好，不要為了數年輪去傷害樹喔！',
    src: 'UCAR 科學教育中心 Tree Rings；NASA Climate Kids Tree Rings' },
  { k: 'thunder', ic: '🥁', n: '數雷聲算公里', place: '雷光高原', hint: '雲海觀景台的大鼓旁邊，氣象員雲晴在記錄天氣。',
    rule: '看到閃光開始數秒，聽到雷聲就停。<b>每 3 秒</b>大約是 <b>1 公里</b>。',
    use: '在屋子裡看到閃電時，數一數就知道雷離我們多遠。秒數越來越少，表示雷越來越近。',
    care: '只要聽得到雷聲，就要趕快進到屋子裡。數不到 30 秒，表示雷已經很近了！',
    src: 'NOAA JetStream 雷電安全（秒數 ÷ 3 ＝ 公里、30 秒原則、聽到雷聲就進室內）' },
];
export const tipState = () => { try { return JSON.parse(localStorage.getItem(TIP_KEY)) || {}; } catch { return {}; } };
export const tipDone = k => { if (k === 'thunder') { try { return (JSON.parse(localStorage.getItem('stardust3d-thunder')) || {}).q?.cloud === 'done'; } catch { return false; } } return !!tipState()[k]?.n; };
