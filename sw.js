// 星塵勇者 3D：離線快取（2026-12-23 v258 起放在最上層，管到星落鎮、草原、森林全部畫面）
// 兩個櫃子：
//   VER   ＝ 程式（網頁、.js）：每次發布換新版號，舊的刪掉
//   ASSET ＝ 模型、貼圖、音樂、音效：發布新版也「不刪」（yi：保留模型存檔，iPad 不用每次重抓）
//            檔案真的換了（大小不同）才重新下載那一個
const VER = 'starfall-202701011719';
const ASSET = 'stardust-assets-v1';
const CORE = ['./星落鎮格局/', './星落鎮格局/index.html', './星落鎮格局/manifest.webmanifest', './星落鎮格局/icons/icon-192.png', './星落鎮格局/icons/icon-512.png',
  './模型/three/build/three.module.js'];
const CODE = ["./攻略書/app.js", "./攻略書/data.js", "./攻略書/maps.js", "./攻略書/style.css", "./攻略書/全圖鑑.js", "./攻略書/各地攻略.js", "./星砂海岸/戰鬥.js", "./星砂海岸/戰鬥舞台3D.js", "./星落遺跡/戰鬥.js", "./星落遺跡/戰鬥舞台3D.js", "./星落鎮格局/manifest.webmanifest", "./星落鎮格局/sw.js", "./星落鎮格局/任務.js", "./星落鎮格局/冒險地圖.js", "./星落鎮格局/出題.js", "./星落鎮格局/合成.js", "./星落鎮格局/商店.js", "./星落鎮格局/安裝提示.js", "./星落鎮格局/展示台光效.js", "./星落鎮格局/市集.js", "./星落鎮格局/弓箭.js", "./星落鎮格局/引導.js", "./星落鎮格局/披風.js", "./星落鎮格局/炸彈.js", "./星落鎮格局/片頭.js", "./星落鎮格局/盾牌.js", "./星落鎮格局/碎片.js", "./星落鎮格局/秘店.js", "./星落鎮格局/藥水店.js", "./星落鎮格局/試煉塔.js", "./星落鎮格局/迴旋鏢.js", "./星落鎮格局/進化試煉.js", "./星落鎮格局/道具交換.js", "./星落鎮格局/選角.js", "./星落鎮格局/鎮民.js", "./星落鎮格局/防具.js", "./時光屋/時光屋.css", "./時光屋/時光屋.js", "./時光屋/首領連戰.js", "./晨星草原/戰鬥.js", "./晨星草原/戰鬥舞台3D.js", "./模型/three/build/three.module.js", "./模型/three/examples/jsm/controls/OrbitControls.js", "./模型/three/examples/jsm/libs/meshopt_decoder.module.js", "./模型/three/examples/jsm/loaders/GLTFLoader.js", "./模型/three/examples/jsm/utils/BufferGeometryUtils.js", "./潮汐港/任務遊戲.js", "./潮汐港/商店.js", "./潮汐港/外框.js", "./潮汐港/釣魚.js", "./石語城/商店.js", "./石語城/小遊戲.js", "./石語城/石語文.js", "./資料/三段難度.js", "./資料/主線故事.js", "./資料/交任務答題.js", "./資料/任務面板.js", "./資料/傳送紀錄.js", "./資料/冒險手冊.js", "./資料/出題引擎.js", "./資料/勇者動作.js", "./資料/勇者必殺.js", "./資料/勇者能力.js", "./資料/卡住救援.js", "./資料/合成裝備.js", "./資料/合成道具.js", "./資料/合成配方.js", "./資料/合體技.js", "./資料/合體技演出.js", "./資料/地標工具.js", "./資料/夜晚首領.js", "./資料/孵蛋.js", "./資料/學習紀錄.js", "./資料/寵物.js", "./資料/寵物上場.js", "./資料/寵物技能.js", "./資料/寵物探險.js", "./資料/寵物步態.js", "./資料/寵物跟隨.js", "./資料/弱點特訓.js", "./資料/形態換色.js", "./資料/必殺技.js", "./資料/戰鬥光影.js", "./資料/戰鬥場景.js", "./資料/戰鬥平衡.js", "./資料/戰鬥狀態.js", "./資料/戰鬥道具.js", "./資料/挑戰題型.js", "./資料/擺設/星砂海岸.js", "./資料/擺設/星落遺跡.js", "./資料/擺設/晨星草原.js", "./資料/擺設/潮汐港.js", "./資料/擺設/石語城.js", "./資料/擺設/落星鎮.js", "./資料/擺設/迷霧森林.js", "./資料/擺設/雷光高原.js", "./資料/擺設/風鳴山谷.js", "./資料/效能顯示.js", "./資料/星落快報.js", "./資料/星落鎮小物件.js", "./資料/星門傳送.js", "./資料/時光屋入口.js", "./資料/月蝕招式.js", "./資料/月蝕獅王.js", "./資料/材料掉落.js", "./資料/村民.js", "./資料/村民任務.js", "./資料/村民任務遊戲.js", "./資料/村民請求.js", "./資料/村莊答題.js", "./資料/森林任務.js", "./資料/森林地標.js", "./資料/樹葉細節.js", "./資料/每日委託.js", "./資料/每日新驚喜.js", "./資料/每日新驚喜_畫面.js", "./資料/生活小知識.js", "./資料/生活小知識資料.js", "./資料/畫面效果.js", "./資料/畫面設定.js", "./資料/直式步驟.js", "./資料/省繪製.js", "./資料/精緻擺設.js", "./資料/缺題提示.js", "./資料/考前刷題.js", "./資料/背包.js", "./資料/背包內容.js", "./資料/背包清單.js", "./資料/背包畫面.js", "./資料/英文字義.js", "./資料/英文小祕訣.js", "./資料/草原任務.js", "./資料/草原地標.js", "./資料/華麗特效.js", "./資料/裝備外觀.js", "./資料/過場.js", "./資料/道具圖示.js", "./資料/野外山壁.js", "./資料/鏡之湖.js", "./資料/鏡之獎勵.js", "./資料/防具資料.js", "./資料/順暢紀錄.js", "./資料/題圖.js", "./資料/題庫/單元.js", "./資料/題庫/小三.js", "./資料/題庫/小二.js", "./資料/題庫/小五.js", "./資料/題庫/小六.js", "./資料/題庫/小四.js", "./資料/題庫/挑戰題.js", "./資料/題庫/特訓題.js", "./資料/題庫/符文題.js", "./資料/題庫/線索題.js", "./資料/題庫/連環短文.js", "./資料/題庫/閱讀寫作與看圖題.js", "./資料/題庫/閱讀文章.js", "./資料/題目產生器.js", "./資料/首領型態.js", "./資料/首領型態演出.js", "./資料/首領套裝.js", "./資料/首領招式表.js", "./資料/首領挑戰.js", "./資料/首領最終形態.js", "./資料/首領機制.js", "./資料/騎寵物.js", "./資料/魔物動作.js", "./資料/魔物招式.js", "./資料/魔物招式表.js", "./資料/黑夜招式.js", "./資料/黑夜森林.js", "./資料/黑夜祕密.js", "./迷霧森林/戰鬥.js", "./迷霧森林/戰鬥舞台3D.js", "./鏡之湖/戰鬥.js", "./鏡之湖/戰鬥舞台3D.js", "./雷光高原/戰鬥.js", "./雷光高原/戰鬥舞台3D.js", "./風鳴山谷/戰鬥.js", "./風鳴山谷/戰鬥舞台3D.js"];   // 全部程式檔（發布時自動填入）
// v443：換新版時，先把全部程式和「這台玩過的畫面」存進新櫃子，存齊了才換掉舊版。更新後只連網開過一次，之後沒網路也能玩
//       中途斷線＝這次先不換，舊版和舊櫃子原封不動，下次開遊戲接著存
async function fill(c, url, keys) {   // 存一個檔；keys＝同一個檔的不同網址（例如 ?from=…）
  let r = null;
  for (let i = 0; i < 3 && !r; i++) { if (i) await new Promise(k => setTimeout(k, 800 * i)); r = await fetch(url, { cache: 'no-cache' }).catch(() => null); if (r && r.status !== 200 && r.status !== 404) r = null; }
  if (!r) throw new TypeError('offline'); if (r.status === 404) return;   // 新版已經沒有這個檔
  for (const k of keys) await c.put(k, r.clone());
}
async function refill(c) {
  const olds = (await caches.keys()).filter(k => k !== VER && /^starfall-/.test(k)); if (!olds.length) return;   // 第一次玩：照舊，邊玩邊存
  const seen = new Set();
  for (let round = 0; round < 3; round++) {   // 存的時候又開了別的畫面 → 再補一輪
    const jobs = new Map(), add = u => { if (seen.has(u)) return; seen.add(u); const f = u.split(/[?#]/)[0]; jobs.set(f, [...(jobs.get(f) || []), u]); };
    CODE.forEach(u => add(new URL(u, self.registration.scope).href));
    for (const k of olds) for (const q of await (await caches.open(k)).keys()) if (/(\/|\.html)$/i.test(new URL(q.url).pathname)) add(q.url);
    if (!jobs.size) return;
    const list = [...jobs], work = async () => { while (list.length) { const [f, us] = list.shift(), need = []; for (const u of us) if (!await c.match(u)) need.push(u); if (need.length) await fill(c, f, need); } };
    await Promise.all([work(), work(), work()]);   // 一次只抓 3 個，不跟遊戲搶網路
  }
}
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VER).then(async c => { await c.addAll(CORE.map(u => new Request(u, { cache: 'reload' }))); await refill(c); }).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER && k !== ASSET).map(k => caches.delete(k))))
    .then(() => caches.open(ASSET)).then(c => c.keys().then(ks => Promise.all(ks.filter(r => !ASSET_RE.test(decodeURIComponent(new URL(r.url).pathname))).map(r => c.delete(r)))))   // 不是模型／圖／聲音的誤存項目清掉
    .then(() => self.clients.claim()));
});
const ASSET_RE = /\.(glb|gltf|bin|png|jpe?g|webp|gif|svg|mp3|m4a|ogg|wav|mp4|webm|ktx2|ttf|woff2?)$/i;
const checked = new Set();   // 這次開遊戲已經檢查過的檔案（每個檔一次開機只問一次伺服器）
async function freshen(req, hit) {   // 背景檢查：伺服器上的檔案大小跟存的不一樣 → 換新
  if (checked.has(req.url)) return; checked.add(req.url);
  try {
    const h = await fetch(req.url, { method: 'HEAD', cache: 'no-store' });
    const a = h.headers.get('content-length'), b = hit.headers.get('content-length');
    if (h.ok && a && b && a !== b) { const r = await fetch(req, { cache: 'no-store' }); if (r.status === 200) await (await caches.open(ASSET)).put(req, r); }
  } catch (e) { }
}
// v330：抓程式失敗（斷線、伺服器忙）→ 先用存過的；沒存過就等一下自動重抓一次
async function getCode(req) {
  const get = () => fetch(req, { cache: 'no-cache' }).catch(() => null), bad = r => !r || r.status >= 500;
  let r = await get(); if (!bad(r)) return r;
  const old = await caches.match(req); if (old) return old;
  await new Promise(k => setTimeout(k, 600)); const r2 = await get(); if (!bad(r2)) return r2;
  if (r2 || r) return r2 || r; throw new TypeError('offline');
}
// 離線走月光石門（只限迷霧森林的 ?night=1、?from=moon）：沒存過這個完整網址，就用同一個資料夾存過的森林網頁，網址參數不變，網頁自己會分白天、黑夜
async function moonGate(req) {
  const u = new URL(req.url), q = u.searchParams; if (!/\/迷霧森林\/(index\.html)?$/.test(decodeURIComponent(u.pathname)) || (q.get('night') !== '1' && q.get('from') !== 'moon')) return;
  const c = await caches.open(VER), dir = u.pathname.replace(/index\.html$/, '');
  return await c.match(dir, { ignoreSearch: true }) || c.match(dir + 'index.html', { ignoreSearch: true });
}
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.headers.has('range')) return;   // 音樂／影片分段讀取：交給瀏覽器（iPad Safari 需要）
  const isPage = req.mode === 'navigate' || req.destination === 'document';
  if (isPage) {   // 頁面：先拿新版，離線時用快取
    e.respondWith(fetch(req).then(r => { if (r.status === 200) { const cp = r.clone(); caches.open(VER).then(c => c.put(req, cp)); } return r; })
      .catch(() => caches.match(req).then(async r => r || await moonGate(req) || caches.match('./星落鎮格局/index.html'))));
    return;
  }
  // 程式（.js／.json／.css）：先拿新版，離線時才用快取——避免「新網頁＋舊程式」混在一起
  const p = decodeURIComponent(new URL(req.url).pathname);
  if (/\.(js|mjs|json|css|webmanifest|html)$/i.test(p)) {
    e.respondWith(getCode(req).then(r => { if (r.status === 200) { const cp = r.clone(); caches.open(VER).then(c => c.put(req, cp)); } return r; })
      .catch(() => caches.match(req)));
    return;
  }
  // 模型、貼圖、音樂、音效：存過就直接用（不再每次重抓），背景確認檔案有沒有換
  if (!ASSET_RE.test(p)) return;   // 其他（例如預先載入的頁面網址）交給瀏覽器
  e.respondWith(caches.open(ASSET).then(c => c.match(req)).then(hit => {
    if (hit) { e.waitUntil(freshen(req, hit)); return hit; }
    return fetch(req).then(r => { if (r.status === 200) { const cp = r.clone(); e.waitUntil(caches.open(ASSET).then(c => c.put(req, cp))); } return r; });
  }));
});
