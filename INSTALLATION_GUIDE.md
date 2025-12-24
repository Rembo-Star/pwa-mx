# Инструкция по установке на сервер puzzl.pro

## 📋 Оглавление

1. [Подготовка файлов](#подготовка-файлов)
2. [Структура на сервере](#структура-на-сервере)
3. [Загрузка файлов](#загрузка-файлов)
4. [Настройка сервера](#настройка-сервера)
5. [Проверка работы](#проверка-работы)
6. [Решение проблем](#решение-проблем)

---

## 📦 Подготовка файлов

### Файлы для главной страницы (корень сайта):

- `homepage.html` → переименовать в `index.html`
- `homepage.css`

### Файлы для игры (папка /game/):

- `index.html` (игра)
- `style.css`
- `game.js`
- `service-worker.js`
- `assets/images/puzzle.jpg`

---

## 📁 Структура на сервере

### Полная структура на сервере puzzl.pro:

```
/var/www/puzzl.pro/          (или ваш корневой каталог)
│
├── index.html               ← Главная страница (из homepage.html)
├── homepage.css             ← Стили главной страницы
│
├── game/                    ← Папка с игрой
│   ├── index.html           ← Игра
│   ├── style.css
│   ├── game.js
│   ├── service-worker.js
│   └── assets/
│       └── images/
│           └── puzzle.jpg
│
└── [опционально] другие страницы
```

---

## 🚀 Загрузка файлов

### Вариант 1: Через FTP/SFTP (FileZilla, WinSCP)

1. **Подключитесь к серверу:**
   - Хост: `puzzl.pro` (или IP адрес)
   - Порт: `21` (FTP) или `22` (SFTP)
   - Логин и пароль от вашего хостинга

2. **Перейдите в корневую папку сайта:**
   - Обычно: `/var/www/puzzl.pro/` или `/public_html/` или `/www/`

3. **Загрузите главную страницу:**
   - Переименуйте `homepage.html` → `index.html`
   - Загрузите `index.html` в корень
   - Загрузите `homepage.css` в корень

4. **Создайте папку `game/`:**
   - Создайте папку `game` в корне
   - Загрузите все файлы игры в `game/`:
     - `index.html`
     - `style.css`
     - `game.js`
     - `service-worker.js`

5. **Создайте структуру assets:**
   - В папке `game/` создайте `assets/images/`
   - Загрузите `puzzle.jpg` в `game/assets/images/`

### Вариант 2: Через SSH (командная строка)

```bash
# 1. Подключитесь к серверу
ssh user@puzzl.pro

# 2. Перейдите в корневую папку сайта
cd /var/www/puzzl.pro/

# 3. Создайте структуру папок
mkdir -p game/assets/images

# 4. Загрузите файлы (с вашего компьютера)
# Используйте scp для загрузки:

# Главная страница
scp homepage.html user@puzzl.pro:/var/www/puzzl.pro/index.html
scp homepage.css user@puzzl.pro:/var/www/puzzl.pro/

# Игра
scp index.html user@puzzl.pro:/var/www/puzzl.pro/game/
scp style.css user@puzzl.pro:/var/www/puzzl.pro/game/
scp game.js user@puzzl.pro:/var/www/puzzl.pro/game/
scp service-worker.js user@puzzl.pro:/var/www/puzzl.pro/game/
scp assets/images/puzzle.jpg user@puzzl.pro:/var/www/puzzl.pro/game/assets/images/
```

### Вариант 3: Через панель управления хостингом (cPanel, Plesk)

1. **Войдите в панель управления**
2. **Откройте File Manager**
3. **Перейдите в корневую папку сайта** (`public_html` или `www`)
4. **Загрузите файлы:**
   - Используйте кнопку "Upload"
   - Загрузите все файлы по структуре выше
5. **Переименуйте:**
   - `homepage.html` → `index.html`

---

## ⚙️ Настройка сервера

### Apache (.htaccess)

Создайте файл `.htaccess` в корне сайта:

```apache
# Включить RewriteEngine
RewriteEngine On

# HTTPS редирект (если нужно)
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Заголовки безопасности
<IfModule mod_headers.c>
    Header set Strict-Transport-Security "max-age=31536000; includeSubDomains"
    Header set X-Content-Type-Options "nosniff"
    Header set Referrer-Policy "no-referrer"
    Header set Content-Security-Policy "default-src 'self'; img-src 'self' data: https://sites.google.com; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self';"
</IfModule>

# Кэширование
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
</IfModule>

# MIME типы
<IfModule mod_mime.c>
    AddType application/javascript js
    AddType text/css css
</IfModule>
```

### Nginx

Добавьте в конфигурацию сайта:

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name puzzl.pro www.puzzl.pro;
    
    # Редирект на HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name puzzl.pro www.puzzl.pro;
    
    root /var/www/puzzl.pro;
    index index.html;
    
    # SSL сертификат (настройте свой)
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    
    # Заголовки безопасности
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer" always;
    add_header Content-Security-Policy "default-src 'self'; img-src 'self' data: https://sites.google.com; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self';" always;
    
    # Кэширование
    location ~* \.(css|js|jpg|jpeg|png|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Главная страница
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Игра
    location /game/ {
        try_files $uri $uri/ /game/index.html;
    }
    
    # Service Worker
    location /game/service-worker.js {
        add_header Cache-Control "no-cache";
    }
}
```

### Права доступа к файлам

```bash
# Установите правильные права
chmod 644 *.html *.css *.js
chmod 755 game/
chmod 755 game/assets/
chmod 755 game/assets/images/
chmod 644 game/assets/images/puzzle.jpg
```

---

## ✅ Проверка работы

### 1. Проверка главной страницы

Откройте в браузере:
```
https://puzzl.pro/
```

Должно отображаться:
- ✅ Заголовок "Puzzl – Puzzle Game"
- ✅ Описание
- ✅ Кнопка "Play Puzzle Game"
- ✅ Ссылки на Privacy/Terms/Contact

### 2. Проверка игры

Откройте в браузере:
```
https://puzzl.pro/game/
```

Должно работать:
- ✅ Игра загружается
- ✅ Изображение пазла отображается
- ✅ Можно перетаскивать части
- ✅ Кнопки работают

### 3. Проверка через DevTools

1. Откройте DevTools (F12)
2. Перейдите на вкладку **Network**
3. Перезагрузите страницу
4. Проверьте:
   - ✅ Все файлы загружаются (статус 200)
   - ✅ Нет ошибок 404
   - ✅ Нет внешних запросов (кроме sites.google.com)

### 4. Проверка Console

1. Откройте DevTools → Console
2. Проверьте:
   - ✅ Нет ошибок JavaScript
   - ✅ Service Worker зарегистрирован (если есть)

### 5. Проверка на мобильном

1. Откройте на Android устройстве:
   - `https://puzzl.pro/`
   - `https://puzzl.pro/game/`
2. Проверьте:
   - ✅ Адаптивный дизайн работает
   - ✅ Touch события работают
   - ✅ Все ссылки кликабельны

---

## 🔧 Решение проблем

### Проблема: 404 Not Found

**Причина:** Файлы не загружены или неправильный путь

**Решение:**
1. Проверьте структуру папок на сервере
2. Убедитесь, что файлы в правильных местах
3. Проверьте права доступа (chmod 644 для файлов)

### Проблема: Изображение не загружается

**Причина:** Неправильный путь к `puzzle.jpg`

**Решение:**
1. Проверьте, что файл находится в `game/assets/images/puzzle.jpg`
2. Проверьте права доступа (chmod 644)
3. Проверьте размер файла (не должен быть слишком большим)

### Проблема: Service Worker не работает

**Причина:** HTTPS не настроен или неправильный путь

**Решение:**
1. Service Worker работает только на HTTPS
2. Проверьте, что сайт открывается через `https://`
3. Проверьте путь в `index.html` игры

### Проблема: Стили не применяются

**Причина:** Неправильный путь к CSS файлам

**Решение:**
1. Проверьте пути в HTML:
   - Главная: `href="homepage.css"`
   - Игра: `href="style.css"`
2. Убедитесь, что файлы загружены

### Проблема: Переход на игру не работает

**Причина:** Неправильный путь в ссылке

**Решение:**
1. В `homepage.html` (главная страница) должно быть:
   ```html
   <a href="https://puzzl.pro/game/">Play Puzzle Game</a>
   ```
2. Или относительный путь: `href="game/"`

---

## 📝 Чеклист после установки

- [ ] Главная страница открывается: `https://puzzl.pro/`
- [ ] Игра открывается: `https://puzzl.pro/game/`
- [ ] Изображение пазла загружается
- [ ] Игра работает (можно перетаскивать части)
- [ ] Кнопки работают
- [ ] Ссылки на Privacy/Terms/Contact работают
- [ ] Нет ошибок в Console
- [ ] Нет ошибок 404 в Network
- [ ] Работает на мобильном устройстве
- [ ] HTTPS настроен
- [ ] Service Worker работает (если нужен)

---

## 🎯 Итог

После выполнения всех шагов:

- ✅ Главная страница: `https://puzzl.pro/`
- ✅ Игра: `https://puzzl.pro/game/`
- ✅ Все работает корректно
- ✅ Готово к использованию в Google Play

**Успешной установки!** 🚀

