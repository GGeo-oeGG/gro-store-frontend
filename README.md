# GRO Store — Frontend
###### Grocery store

SPA-фронтенд для интернет-магазина (бэк часть [GRO_Store](https://github.com/GGeo-oeGG/GRO_Store))

## Стек

- React 19
- Vite
- React Router v7
- Zustand (state management)
- Axios (HTTP + JWT-интерцепторы)
- Tailwind CSS v4

## Запуск

```bash
npm install
npm run dev
```

По умолчанию dev-сервер запускается на `http://localhost:5173`.

Бэкенд должен быть запущен на `http://127.0.0.1:8000` (указан в `.env` как `VITE_API_URL`).

## Переменные окружения

Создайте файл `.env` из примера:

```bash
VITE_API_URL=http://127.0.0.1:8000
```

## Команды

| Команда           | Описание                    |
|-------------------|-----------------------------|
| `npm run dev`     | Dev-сервер                  |
| `npm run build`   | Production-сборка во `dist` |
| `npm run preview` | Просмотр production-сборки  |
| `npm run lint`    | Линтинг (oxlint)            |

## Структура

```
src/
├── api/          # axios + слои API (auth, catalog, cart)
├── components/   # UI-компоненты (Layout, ProductCard, ImageGallery...)
├── pages/        # Страницы (каталог, категория, товар, корзина, профиль...)
├── router/       # Конфигурация маршрутов
├── stores/       # Zustand-сторы (auth, catalog, cart)
└── utils/        # Вспомогательные функции
```

## Взаимодействие с бэкендом

- JWT-токены хранятся в `localStorage` (`access_token`, `refresh_token`).
- Axios-интерцептор добавляет `Authorization: Bearer <access>` к запросам.
- При `401` выполняется авторефреш через `/api/token/refresh/`, очередь запросов ожидает новый токен.
- При неудачном рефреше пользователь перенаправляется на `/login`.

## Лицензия

Проект распространяется под лицензией **MIT**. Она разрешает использовать, копировать, изменять, распространять и продавать копии ПО, в том числе в коммерческих целях, при условии сохранения текста лицензии и указания авторства. ПО предоставляется «как есть», без каких-либо гарантий.

Полный текст лицензии — в файле [LICENSE](LICENSE).