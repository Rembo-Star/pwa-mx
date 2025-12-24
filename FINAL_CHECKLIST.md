# Финальный чеклист перед отправкой в Google Play

## ✅ ЧАСТЬ 1: ИГРА (/game/)

### Ссылки в top bar игры:
- [x] Privacy Policy → https://sites.google.com/view/puzzl-puzzle-game/privacy-policy
- [x] Terms of Service → https://sites.google.com/view/puzzl-puzzle-game/terms-of-service
- [x] Contact → https://sites.google.com/view/puzzl-puzzle-game/contact
- [x] НЕТ target="_blank" (открываются в том же WebView)
- [x] НЕТ редиректов

### Footer игры:
- [x] Contact ссылка ведет на Google Sites

### Технические требования:
- [x] Ссылки открываются в том же WebView
- [x] Нет внешних доменов кроме sites.google.com
- [x] Игра запускается сразу
- [x] Есть геймплей
- [x] Нет рекламы
- [x] Нет аналитики

## ✅ ЧАСТЬ 2: ГЛАВНАЯ СТРАНИЦА

### Содержимое:
- [x] Название: "Puzzl – Puzzle Game"
- [x] Описание: "Puzzl is a simple puzzle game for Android."
- [x] Ссылки на Privacy Policy, Terms, Contact (Google Sites)
- [x] Ссылка на игру: /game/

### Что НЕ содержит:
- [x] Нет кнопки "Download"
- [x] Нет маркетинга
- [x] Нет скриншотов
- [x] Нет анимаций

## ✅ ЧАСТЬ 3: GOOGLE PLAY CONSOLE

### Website:
```
https://sites.google.com/view/puzzl-puzzle-game/home
```

### Privacy Policy URL:
```
https://sites.google.com/view/puzzl-puzzle-game/privacy-policy
```

### Data Safety:
- [x] Data collected: ❌ No
- [x] Data shared: ❌ No
- [x] Ads: ❌ No
- [x] Analytics: ❌ No

### Review Notes (скопировать 1 в 1):
```
This application is a simple puzzle game.

The app displays interactive puzzle gameplay using a secure WebView.
Privacy Policy, Terms of Service, and Contact information are accessible from within the app via in-game links.
The app does not collect or share any personal data and does not include ads or analytics.
```

## ✅ ЧАСТЬ 4: ФИНАЛЬНАЯ ПРОВЕРКА

### В игре:
- [ ] Кликаются Privacy / Terms / Contact
- [ ] Они открываются внутри WebView
- [ ] Страницы реально загружаются
- [ ] Нет внешних редиректов
- [ ] Игра запускается сразу
- [ ] Есть геймплей
- [ ] Нет рекламы

### На главной странице:
- [ ] Открывается по https://puzzl.pro/ (или на Google Sites)
- [ ] Есть ссылка на игру /game/
- [ ] Есть ссылки на Privacy/Terms/Contact

### Технические проверки:
- [ ] DevTools → Network: только puzzl.pro и sites.google.com
- [ ] Нет ошибок в Console
- [ ] Работает на Android устройстве
- [ ] Работает в WebView

## 🚀 ГОТОВО К ОТПРАВКЕ!

Если все пункты отмечены ✅ → можно отправлять в Google Play!

