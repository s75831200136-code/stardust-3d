// 舊版的離線快取（只管星落鎮）已搬到最上層 ../sw.js（v258）。
// 這個檔留著只為了讓還裝著舊版的 iPad 自動退休：清掉舊櫃子、取消自己的註冊。
const VER = 'starfall-retired';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('starfall-') && k !== VER).map(k => caches.delete(k))))
    .then(() => self.registration.unregister()));
});
