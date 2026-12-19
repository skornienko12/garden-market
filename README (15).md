# Greenhouse — интернет-магазин садовых принадлежностей

Учебный проект React для дисциплины «Учебная практика Front».

## Запуск

Нужен Node.js (рекомендуется актуальная LTS-версия).

1. Скачайте оригинальный backend: https://github.com/Ray3en/telran-backend
   Через Code → Download ZIP или git clone. Исходный код backend не менять.
2. Откройте папку скачанного backend в терминале и выполните:
   
   ```powershell
   npm.cmd install
   npm.cmd run dev
   ```
   
   Ожидается сообщение Server started on 3333 port.
3. Откройте папку garden-market в **другом** терминале:
   
   ```powershell
   npm.cmd install
   npm.cmd run dev
   ```
   
   Откройте http://localhost:5173.

Для другого адреса API создайте .env.local на основании .env.example.
Продукты, категории и изображения загружаются из оригинального backend,
данные в интерфейсе не подменяются моками.

## Технологии и архитектура

React, Vite, Redux Toolkit (react-redux), react-router-dom, react-hook-form.
Для HTTP используется встроенный fetch; дополнительных библиотек интерфейса нет.

```
src/
  api/               запросы к API
  assets/            описание источников медиа
  components/        переиспользуемые компоненты; index.jsx + CSS Modules
  pages/             страницы; index.jsx + CSS Modules
  store/             Redux Toolkit: catalog и cart
  App.jsx            маршруты
  main.jsx           подключение Redux и Router
  index.css          общие стили
tests/               тесты корзины и оригинального API
```

## Реализовано

- Главная (баннер, категории, скидочная форма, акционные товары).
- Категории, список товаров, отдельная категория, все акции.
- Карточка товара: фото, описание, цена, скидка, выбор количества.
- Фильтры: поиск по названию, диапазон цен, только скидки, сортировка.
- Корзина: добавление, изменение количества, удаление, итоговая сумма, сохранение в localStorage.
- Оформление демонстрационного заказа и запрос скидки через React Hook Form,
  валидация, loading/error/success, POST /order/send и /sale/send.
- Адаптивная сетка, мобильное меню, страница 404.
- Маршруты /, /categories, /categories/:id, /products, /products/:id, /sales, /cart, *.
  HashRouter позволяет размещать статическую сборку в подкаталоге GitHub Pages.

## API

GET /categories/all, GET /categories/:id, GET /products/all,
GET /products/:id, POST /sale/send, POST /order/send.
В API цена со скидкой называется discont_price, категория — categoryId.
Оригинальный сервер отвечает на формы статусом OK; реального расчёта оплаты,
выдачи купона или сохранения заказа он не выполняет. В интерфейсе явно указано, что заказ учебный.

## Проверка

```powershell
npm.cmd run build
npm.cmd test
node tests/api-check.mjs
```

Последняя команда требует работающего оригинального backend на localhost:3333
и выполняет демонстрационный POST-запрос с вымышленными данными.

Фактически проверено: production-сборка, два теста Redux-корзины,
запросы к оригинальному серверу (5 категорий, 35 товаров, конкретная категория
и товар, изображения, ответы форм). Исходный сервер не редактировался.

## Макет

Заданная ссылка: https://www.figma.com/design/GjdhfxXIfFrglI3XO1fkwf/Итоговый-проект--2024-?node-id=1-122
Макет не удалось просмотреть из-за ошибки WebGL. Реализована самостоятельная
адаптивная визуальная концепция садового магазина; точное соответствие макету
требует сверки с доступным экспортом Figma.

## Сдача через GitHub

Создайте новый публичный репозиторий garden-market и загрузите содержимое
этой папки (src, tests, index.html, package.json, package-lock.json,
vite.config.js, README.md, .gitignore, .env.example).
Не загружайте node_modules и dist. Скопируйте ссылку на репозиторий в задание.
