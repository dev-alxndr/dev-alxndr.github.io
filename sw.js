// 예전 테마(Chirpy 5)가 등록한 서비스 워커를 정리한다.
// 이 파일이 없으면 예전 방문자의 브라우저가 캐시된 옛 화면을 계속 보여준다.
// 지금 테마는 /sw.min.js를 쓰므로 새 방문자는 이 파일을 받지 않는다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) await caches.delete(key);
      await self.registration.unregister();
      for (const client of await self.clients.matchAll({ type: 'window' })) {
        client.navigate(client.url);
      }
    })()
  );
});
