# Инструкция по развертыванию PUZZL.PRO

## Шаги для размещения на puzzl.pro/game/

### 1. Подготовка файлов

Убедитесь, что все файлы на месте:
- `index.html`
- `style.css`
- `game.js`
- `service-worker.js`
- `assets/images/puzzle.jpg`

### 2. Загрузка на сервер

Загрузите все файлы в директорию `/game/` на сервере puzzl.pro:

```
/game/
 ├─ index.html
 ├─ style.css
 ├─ game.js
 ├─ service-worker.js
 └─ assets/
    └─ images/
       └─ puzzle.jpg
```

### 3. Настройка сервера

#### Apache (.htaccess):
```apache
# HTTPS редирект
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Заголовки безопасности
<IfModule mod_headers.c>
    Header set Strict-Transport-Security "max-age=31536000; includeSubDomains"
    Header set X-Content-Type-Options "nosniff"
    Header set Referrer-Policy "no-referrer"
    Header set Content-Security-Policy "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self';"
</IfModule>

# Кэширование
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
</IfModule>
```

#### Nginx:
```nginx
location /game/ {
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer" always;
    add_header Content-Security-Policy "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self';" always;
    
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### 4. Проверка

1. Откройте `https://puzzl.pro/game/` в браузере
2. Откройте DevTools → Network:
   - Убедитесь, что все запросы идут на `puzzl.pro`
   - Нет запросов на сторонние домены
3. Откройте DevTools → Application → Service Workers:
   - Убедитесь, что Service Worker зарегистрирован
4. Отключите интернет и перезагрузите страницу:
   - Игра должна работать офлайн

### 5. Android WebView приложение

В вашем Android приложении:

```java
// MainActivity.java
WebView webView = findViewById(R.id.webView);
WebSettings settings = webView.getSettings();
settings.setJavaScriptEnabled(true);
settings.setDomStorageEnabled(true);
settings.setCacheMode(WebSettings.LOAD_CACHE_ELSE_NETWORK);

webView.setWebViewClient(new WebViewClient() {
    @Override
    public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
        String url = request.getUrl().toString();
        if (url.startsWith("https://puzzl.pro/game/")) {
            return false; // Загружаем в WebView
        }
        return true; // Блокируем внешние ссылки
    }
});

webView.loadUrl("https://puzzl.pro/game/");
```

### 6. Google Play Store Listing

**Data Safety:**
- Data collected: None
- Data shared: None
- Data security: No data collected

**Privacy Policy:**
Добавьте в Privacy Policy:
> "This app does not collect, store, or share any user data. The game runs entirely in the browser using local storage only for game preferences (difficulty level). No analytics, advertising, or tracking services are used."

### 7. Тестирование перед релизом

- [ ] Игра работает на Android телефоне (Chrome)
- [ ] Игра работает в Android WebView
- [ ] Офлайн режим работает после первой загрузки
- [ ] Нет внешних запросов (проверка Network tab)
- [ ] Нет ошибок в Console
- [ ] Portrait и Landscape ориентации работают
- [ ] Touch события работают корректно
- [ ] Кнопки кликабельны (48dp)
- [ ] Service Worker зарегистрирован

## Готово к релизу! 🚀

