# Структура размещения на сервере

## ✅ Правильная структура для https://puzzl.pro/game/

### На сервере puzzl.pro должна быть такая структура:

```
/var/www/puzzl.pro/          (или ваш корневой каталог сайта)
├── game/                    ← ВСЕ файлы игры здесь
│   ├── index.html
│   ├── style.css
│   ├── game.js
│   ├── service-worker.js
│   └── assets/
│       └── images/
│           └── puzzle.jpg
├── privacy-policy.html      (или /privacy-policy/)
├── terms.html               (или /terms/)
└── contact.html             (или /contact/)
```

## 📁 Детальная структура папки /game/

```
/game/
 ├─ index.html              ← Главная страница игры
 ├─ style.css               ← Стили
 ├─ game.js                 ← Логика игры
 ├─ service-worker.js       ← Service Worker для офлайн
 └─ assets/
    └─ images/
       └─ puzzle.jpg        ← Изображение пазла
```

## 🔗 Как это работает

Когда пользователь открывает `https://puzzl.pro/game/`:

1. Сервер ищет файл `/game/index.html`
2. Браузер загружает `index.html`
3. `index.html` загружает:
   - `style.css` (из `/game/style.css`)
   - `game.js` (из `/game/game.js`)
   - `puzzle.jpg` (из `/game/assets/images/puzzle.jpg`)

## 📝 Инструкция по загрузке

### Вариант 1: FTP/SFTP

1. Подключитесь к серверу puzzl.pro
2. Перейдите в корневую папку сайта
3. Создайте папку `game` (если её нет)
4. Загрузите ВСЕ файлы в папку `game/`:
   ```
   game/
   ├── index.html
   ├── style.css
   ├── game.js
   ├── service-worker.js
   └── assets/
      └── images/
         └── puzzle.jpg
   ```

### Вариант 2: Через SSH

```bash
# На вашем компьютере
cd "C:\Users\termi\Desktop\pazl games"

# Загрузить на сервер (пример для Linux сервера)
scp -r * user@puzzl.pro:/var/www/puzzl.pro/game/
```

### Вариант 3: Через Git

```bash
# На сервере
cd /var/www/puzzl.pro
git clone <your-repo> game
# или
mkdir game
cd game
# скопировать файлы
```

## ⚠️ Важно!

### Правильные пути в коде:

В `index.html` и `game.js` используются **относительные пути**:
- `style.css` → загрузится из `/game/style.css`
- `game.js` → загрузится из `/game/game.js`
- `assets/images/puzzle.jpg` → загрузится из `/game/assets/images/puzzle.jpg`

### Service Worker:

В `index.html` есть код, который определяет путь:
```javascript
const swPath = window.location.pathname.includes('/game/') 
    ? '/game/service-worker.js' 
    : './service-worker.js';
```

Если игра в `/game/`, Service Worker загрузится из `/game/service-worker.js`

## 🧪 Проверка после загрузки

1. Откройте `https://puzzl.pro/game/` в браузере
2. Откройте DevTools (F12) → Network tab
3. Перезагрузите страницу
4. Проверьте что все файлы загружаются:
   - ✅ `index.html` - 200 OK
   - ✅ `style.css` - 200 OK
   - ✅ `game.js` - 200 OK
   - ✅ `puzzle.jpg` - 200 OK
   - ✅ `service-worker.js` - 200 OK

5. Проверьте Console (F12 → Console):
   - ✅ Нет ошибок 404 (файл не найден)
   - ✅ Service Worker зарегистрирован

## 🔧 Настройка сервера

### Apache (.htaccess в папке /game/)

```apache
# Разрешить доступ к файлам
Options -Indexes

# Кэширование
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
</IfModule>
```

### Nginx (конфигурация)

```nginx
location /game/ {
    try_files $uri $uri/ /game/index.html;
    
    # Кэширование
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

## 📍 Альтернатива: корневая папка

Если хотите разместить игру в корне сайта (`https://puzzl.pro/`):

1. Загрузите файлы в корневую папку сайта
2. Измените в `index.html` путь к Service Worker:
   ```javascript
   const swPath = './service-worker.js';
   ```
3. Создайте папку `game/` для других страниц или оставьте структуру как есть

Но **рекомендуется** использовать `/game/` для лучшей организации.

## ✅ Итог

**ДА, размещайте все файлы игры в папку `/game/` на сервере!**

Структура:
```
puzzl.pro/
└── game/          ← ВСЕ файлы игры здесь
    ├── index.html
    ├── style.css
    ├── game.js
    ├── service-worker.js
    └── assets/
        └── images/
            └── puzzle.jpg
```

URL будет: `https://puzzl.pro/game/`

