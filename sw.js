// 星塵勇者 3D：離線快取（2026-12-23 v258 起放在最上層，管到星落鎮、草原、森林全部畫面）
// 兩個櫃子：
//   VER   ＝ 程式（網頁、.js）：每次發布換新版號，舊的刪掉
//   ASSET ＝ 模型、貼圖、音樂、音效：發布新版也「不刪」（yi：保留模型存檔，iPad 不用每次重抓）
//            檔案真的換了（大小不同）才重新下載那一個
const VER = 'starfall-202612281255';
const ASSET = 'stardust-assets-v1';
const CORE = ['./星落鎮格局/', './星落鎮格局/index.html', './星落鎮格局/manifest.webmanifest', './星落鎮格局/icons/icon-192.png', './星落鎮格局/icons/icon-512.png',
  './模型/three/build/three.module.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VER).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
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
