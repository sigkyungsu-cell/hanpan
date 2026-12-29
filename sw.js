/* 한판 — 화면 파일만 기기에 보관 (시세 데이터는 시트에서, 화면 안 localStorage에 따로 캐시)
   열 때는 기기에 보관한 화면을 바로 보여 주고(빠름), 새 버전은 이 파일 이름(C)이 바뀌면 뒤에서 받아 둠 → 화면이 알아서 다시 열림 */
const C = 'hanpan-v144';
const SHELL = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-maskable.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;     // 시트 요청은 건드리지 않음
  const net = () => fetch(e.request.url, { cache: 'no-cache' }).then(r => { if (r.ok){ const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; });
  e.respondWith(caches.open(C).then(c => c.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? c.match('index.html') : null)))
    .then(r => r || net()).catch(() => net()));
});
