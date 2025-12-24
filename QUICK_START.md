# Быстрый старт - Установка на сервер

## 🚀 За 5 минут

### Шаг 1: Подготовка файлов

На вашем компьютере:
- `homepage.html` → переименовать в `index.html`
- `homepage.css`
- Папка `game/` со всеми файлами игры

### Шаг 2: Загрузка на сервер

**Через FTP/SFTP:**
1. Подключитесь к серверу `puzzl.pro`
2. Загрузите `index.html` и `homepage.css` в корень
3. Загрузите всю папку `game/` в корень

**Структура должна быть:**
```
puzzl.pro/
├── index.html
├── homepage.css
└── game/
    ├── index.html
    ├── style.css
    ├── game.js
    ├── service-worker.js
    └── assets/images/puzzle.jpg
```

### Шаг 3: Проверка

1. Откройте: `https://puzzl.pro/` → должна быть главная страница
2. Откройте: `https://puzzl.pro/game/` → должна быть игра
3. Проверьте DevTools (F12) → нет ошибок

### Шаг 4: Готово! ✅

---

## 📋 Детальная инструкция

См. файл `INSTALLATION_GUIDE.md` для подробной инструкции.

