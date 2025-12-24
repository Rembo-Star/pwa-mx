/**
 * Service Worker для PUZZL.PRO
 * Обеспечивает офлайн работу после первой загрузки
 */

const CACHE_VERSION = 'v1.0.0';
const CACHE_NAME = `puzzl-pro-${CACHE_VERSION}`;

// Файлы для кэширования (работает для /game/ и корня)
const getCacheUrls = () => {
    const basePath = self.location.pathname.includes('/game/') ? '/game' : '';
    return [
        `${basePath}/`,
        `${basePath}/index.html`,
        `${basePath}/style.css`,
        `${basePath}/game.js`,
        `${basePath}/service-worker.js`,
        `${basePath}/assets/images/puzzle.jpg`
    ];
};

/**
 * Установка Service Worker
 */
self.addEventListener('install', (event) => {
    console.log('[Service Worker] Installing...');
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('[Service Worker] Caching files');
                const urls = getCacheUrls();
                // Кэшируем основные файлы
                return cache.addAll(urls.map(url => new Request(url, { cache: 'reload' })))
                    .catch((err) => {
                        console.log('[Service Worker] Cache addAll failed:', err);
                        // Продолжаем даже если некоторые файлы не закэшировались
                    });
            })
    );
    // Активируем новый Service Worker сразу
    self.skipWaiting();
});

/**
 * Активация Service Worker
 */
self.addEventListener('activate', (event) => {
    console.log('[Service Worker] Activating...');
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    // Удаляем старые кэши
                    if (cacheName !== CACHE_NAME) {
                        console.log('[Service Worker] Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    // Берем контроль над всеми страницами
    return self.clients.claim();
});

/**
 * Обработка запросов (Cache First стратегия)
 */
self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);
    
    // Обрабатываем только запросы к нашему домену
    if (url.origin !== location.origin) {
        return;
    }
    
    // Игнорируем запросы не-GET
    if (event.request.method !== 'GET') {
        return;
    }
    
    event.respondWith(
        caches.match(event.request)
            .then((cachedResponse) => {
                // Возвращаем из кэша если есть
                if (cachedResponse) {
                    return cachedResponse;
                }
                
                // Иначе загружаем из сети
                return fetch(event.request)
                    .then((response) => {
                        // Проверяем валидность ответа
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }
                        
                        // Клонируем ответ для кэширования
                        const responseToCache = response.clone();
                        
                        caches.open(CACHE_NAME)
                            .then((cache) => {
                                cache.put(event.request, responseToCache);
                            });
                        
                        return response;
                    })
                    .catch(() => {
                        // Если сеть недоступна и нет в кэше, возвращаем базовую страницу
                        if (event.request.destination === 'document') {
                            const basePath = self.location.pathname.includes('/game/') ? '/game' : '';
                            return caches.match(`${basePath}/index.html`);
                        }
                    });
            })
    );
});

