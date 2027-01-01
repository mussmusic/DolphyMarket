# Dolphy Market — GitHub Pages

Статический сайт-каталог плагинов для Dolphy. Работает на GitHub Pages без сервера.

## Публикация
1. Создай публичный репозиторий GitHub, например `dolphy-market`.
2. Загрузи **всё содержимое** этого архива в корень репозитория (включая скрытую папку `.github`).
3. Открой `Settings → Pages`.
4. В `Build and deployment` выбери `GitHub Actions`.
5. Workflow `Deploy Dolphy Market to GitHub Pages` опубликует сайт автоматически после push в `main`.
6. Адрес будет примерно таким: `https://ТВОЙ-ЛОГИН.github.io/dolphy-market/`.

## Добавление плагина
1. Положи файл `.dolphyplugin` в папку `plugins/`.
2. Открой `plugins.js`.
3. Добавь объект в массив `PLUGINS` и укажи `name`, `version`, `author`, `category`, `icon`, `description` и путь `file`.
4. Закоммить изменения — GitHub Pages обновит сайт автоматически.

## Важно
- GitHub Pages — статический хостинг. Здесь нет Python/PHP/Node backend и базы данных.
- Material Symbols загружаются из Google Fonts, поэтому для иконок нужен интернет.
- Перед публикацией проверь каждый `.dolphyplugin`. Плагины могут выполнять код внутри Dolphy; не публикуй неизвестный или непроверенный код.
- Демо-карточки без файла помечены в коде как `demo`; замени их или удали перед публичным запуском.
