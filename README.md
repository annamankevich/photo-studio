# Photo Studio

Многостраничный адаптивный сайт для фотостудии.

## Страницы

- `index.html` — Главная страница (Hero-блок, галерея работ)
- `about.html` — О студии (описание, блок преимуществ)
- `services.html` — Услуги (тарифы, карточки залов, форма записи)
- `contacts.html` — Контакты (адрес, телефоны, почта, соцсети, форма)
- `404.html` — Страница ошибки 404 (Not Found)

## Технологии

- HTML5 (семантическая разметка, валидный код, доступность)
- SCSS (компонентная модульная структура на `@use`)
- Flexbox (адаптивная раскладка)
- БЭМ (методология именования классов)
- Swiper.js (мобильные слайдеры)
- Animate.css (плавные анимации через IntersectionObserver)

## Запуск проекта

Сайт полностью статичен. Для просмотра достаточно открыть `index.html` в любом браузере (двойной клик или Live Server в редакторе).

## Сборка стилей

Итоговый файл `css/style.css` уже скомпилирован. При необходимости редактирования SCSS:

1. Установка зависимостей:
   ```bash
   npm install
   ```

2. Сборка CSS:
   ```bash
   npm run build
   ```

3. Отслеживание изменений (watch):
   ```bash
   npm run watch
   ```

## Структура проекта

```
photo-studio/
├── index.html
├── about.html
├── services.html
├── contacts.html
├── 404.html
├── css/
│   └── style.css
├── scss/
│   ├── style.scss
│   ├── _variables.scss
│   ├── _mixins.scss
│   ├── _base.scss
│   ├── _header.scss
│   ├── _footer.scss
│   ├── _btn.scss
│   ├── _social.scss
│   ├── _price-card.scss
│   ├── _hall-card.scss
│   ├── _feature-card.scss
│   ├── _contact-card.scss
│   ├── _form.scss
│   ├── _gallery.scss
│   └── _not-found.scss
├── js/
│   └── main.js
├── img/
│   └── icons/
├── vendor/
│   ├── animate.min.css
│   ├── swiper-bundle.min.css
│   └── swiper-bundle.min.js
├── package.json
└── README.md
```
