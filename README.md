# PUZZL.PRO - HTML5 Puzzle Game

Игра-пазл на HTML5 Canvas для браузера и Android WebView. Готова к размещению на Google Play.

## Структура проекта

```
/puzzle-game
 ├─ index.html          # Главная страница
 ├─ style.css           # Адаптивные стили
 ├─ game.js             # Логика игры
 ├─ service-worker.js   # Service Worker для офлайн работы
 └─ assets/
    └─ images/
       └─ puzzle.jpg    # Изображение для пазла
```

## Установка

1. Поместите изображение в `assets/images/puzzle.jpg`
2. Откройте `index.html` в браузере

## Размещение на сервере

### Рекомендуемая структура URL:
```
https://puzzl.pro/game/
```

### Необходимые заголовки сервера (желательно):
```
Strict-Transport-Security: max-age=31536000
X-Content-Type-Options: nosniff
Referrer-Policy: no-referrer
Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self';
```

## Как заменить картинку

1. Замените файл `assets/images/puzzle.jpg` на ваше изображение
2. Убедитесь, что файл называется `puzzle.jpg`
3. Перезагрузите страницу (Service Worker обновит кэш)

## Как изменить размер пазла

В файле `index.html` в элементе `<select id="difficultySelect">` добавьте новые опции:

```html
<option value="5">5×5</option>
<option value="6">6×6</option>
```

В файле `game.js` можно изменить значение по умолчанию:

```javascript
this.gridSize = 3; // Измените на нужное значение
```

## Технические особенности

- **Vanilla JavaScript (ES6)** - без фреймворков
- **Pointer Events API** - единый ввод для touch и mouse
- **Canvas API** - для отрисовки
- **Service Worker** - офлайн работа после первой загрузки
- **Адаптивный дизайн** - автоматическая адаптация под размер экрана
- **Snap-to-grid** - автоматическая подстановка частей (18-28px порог)
- **localStorage** - сохранение выбранной сложности
- **CSP** - Content Security Policy для безопасности
- **48dp UI элементы** - соответствие Google Play требованиям

## Соответствие Google Play

✅ Нет внешних запросов  
✅ Нет аналитики/рекламы  
✅ Нет сбора данных  
✅ Офлайн работа  
✅ Адаптивный дизайн  
✅ Touch-friendly интерфейс (48dp)  
✅ CSP защита  

## Совместимость

- ✅ Chrome (desktop и mobile)
- ✅ Android WebView
- ✅ Safari (iOS)
- ✅ Firefox
- ✅ Edge

## Тестирование

### Перед релизом проверьте:

1. **Офлайн работа**: Откройте игру, затем отключите интернет и перезагрузите страницу
2. **Touch события**: Протестируйте на реальном Android устройстве
3. **Network tab**: Убедитесь, что нет внешних запросов
4. **Console**: Проверьте отсутствие ошибок
5. **Ориентация**: Протестируйте portrait и landscape

## Требования

- Современный браузер с поддержкой ES6, Canvas API и Service Workers
- JavaScript включен
- HTTPS для Service Worker (обязательно в production)

## Лицензия

Готово к размещению на puzzl.pro и публикации в Google Play

