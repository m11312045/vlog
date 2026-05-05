self.addEventListener('install', (e) => {
    console.log('Service Worker 已安裝');
});

// 監聽推播訊息 (未來測試遠端通知用)
self.addEventListener('push', (event) => {
    const data = event.data ? event.data.text() : '預設推播內容';
    event.waitUntil(
        self.registration.showNotification('新訊息', {
            body: data,
            icon: 'icon-192.png'
        })
    );
});