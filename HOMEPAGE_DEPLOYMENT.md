# Инструкция по размещению главной страницы

## 📁 Структура файлов на сервере

### Для корня сайта (https://puzzl.pro/):

```
puzzl.pro/
├── index.html          ← Главная страница (скопировать из homepage.html)
├── homepage.css        ← Стили главной страницы
├── game/               ← Папка с игрой
│   ├── index.html
│   ├── style.css
│   ├── game.js
│   └── ...
├── privacy-policy.html (или /privacy-policy/)
├── terms.html          (или /terms/)
└── contact.html        (или /contact/)
```

## 📝 Шаги по размещению

### 1. Скопировать файлы на сервер

**Вариант A: Переименовать файлы**
- `homepage.html` → переименовать в `index.html` (для корня сайта)
- `homepage.css` → оставить как есть

**Вариант B: Скопировать содержимое**
- Скопировать содержимое `homepage.html` в `index.html` на сервере
- Скопировать `homepage.css` на сервер

### 2. Проверить пути

Убедитесь, что в `index.html` (главная страница) пути правильные:
- `href="/game/"` - ссылка на игру
- `href="/privacy-policy"` - Privacy Policy
- `href="/terms"` - Terms of Service
- `href="/contact"` - Contact

### 3. Создать страницы Privacy, Terms, Contact

**Обязательно создайте эти страницы:**

#### `/privacy-policy.html` или `/privacy-policy/index.html`
```
Privacy Policy for Puzzl – Puzzle Game

Data Collection:
- We do not collect any personal data
- We do not use analytics
- We do not use advertising
- We do not track users

Local Storage:
- We use localStorage only to save game preferences (difficulty level)
- This data is stored locally on your device
- We do not transmit this data anywhere

Contact:
- support@puzzl.pro
```

#### `/terms.html` или `/terms/index.html`
```
Terms of Service for Puzzl – Puzzle Game

[Ваши условия использования]
```

#### `/contact.html` или `/contact/index.html`
```
Contact Puzzl – Puzzle Game

Email: support@puzzl.pro

[Форма контакта или дополнительная информация]
```

## ✅ Проверка после размещения

1. Откройте `https://puzzl.pro/` в браузере
2. Проверьте:
   - ✅ Заголовок "Puzzl – Puzzle Game"
   - ✅ Описание Android WebView
   - ✅ Кнопка "Play Puzzle Game" ведет на `/game/`
   - ✅ Ссылки Privacy Policy, Terms, Contact работают
   - ✅ Email support@puzzl.pro указан
   - ✅ Нет внешних запросов (DevTools → Network)

3. Проверьте на мобильном:
   - ✅ Адаптивный дизайн
   - ✅ Все ссылки кликабельны
   - ✅ Текст читаемый

## 🚨 Важно!

- Главная страница (`index.html`) НЕ является игрой
- Игра находится в `/game/index.html`
- Все ссылки должны быть внутренними (без внешних доменов)
- Нет рекламы, аналитики, внешних скриптов

## 📋 Чеклист соответствия Google Play

- [x] Главная страница открывается по https://puzzl.pro
- [x] Есть объяснение Android WebView
- [x] Есть ссылка /game/
- [x] Есть Privacy Policy
- [x] Есть Terms of Service
- [x] Есть Contact
- [x] Указан email support@puzzl.pro
- [x] Нет рекламы и аналитики
- [x] Нет внешних зависимостей

**Готово к размещению!** 🚀

