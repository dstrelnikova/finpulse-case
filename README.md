# FinPulse — кейс по управлению AI-продуктом

Автономный русскоязычный сайт-портфолио на HTML, CSS и JavaScript. Для запуска не нужны сборка, backend, внешние API, AI-вызовы или установка зависимостей.

## Локальный просмотр

В терминале из этой папки выполните:

```bash
python3 -m http.server 4173
```

Откройте <http://127.0.0.1:4173/> и остановите сервер сочетанием `Ctrl+C`.

Содержание сверено с опубликованной версией FinPulse `365f6a2432e828b001ce763738d3bf0e2c2761fd`; исходные ссылки закреплены за этим commit. Сам репозиторий FinPulse не изменялся.

## GitHub Pages Project Site

Репозиторий сайта: [`dstrelnikova/finpulse-case`](https://github.com/dstrelnikova/finpulse-case). Ожидаемый адрес GitHub Pages: <https://dstrelnikova.github.io/finpulse-case/>.

Для публикации через стандартный GitHub Pages source: откройте **Settings → Pages → Build and deployment → Deploy from a branch**, выберите `main` и `/(root)`, затем нажмите **Save**. После успешного deployment проверьте сайт и прямую ссылку на раздел, например `https://dstrelnikova.github.io/finpulse-case/#evaluation`.

`index.html` и пустой `.nojekyll` находятся в корне репозитория. Все локальные ресурсы используют относительные пути и совместимы с Project Site URL.

Для простого статического сайта отдельный GitHub Actions workflow не требуется. CSS и JavaScript загружаются по относительным путям `assets/...`; якоря работают под Project Site URL. Сайт не зависит от сторонних runtime-ресурсов и остаётся доступен локально без интернета.

В репозитории находятся только материалы сайта. Не добавляйте сюда приватные заметки для подготовки к интервью.

Официальные инструкции: [GitHub Pages quickstart](https://docs.github.com/ru/pages/quickstart), [создание Pages-сайта](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site), [настройка источника публикации](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Дополнительные локальные изображения

Необязательные изображения интерфейса читаются только из `assets/screenshots/manifest.json`. Если файл или изображение не настроены, страница сохраняет текстовые карточки сценариев. Внешние изображения и API не требуются.

## Навигация и доступность

На странице есть семантические заголовки, пропуск к основному содержимому, закреплённая навигация, прямые якоря, видимый фокус клавиатуры, раскрывающиеся блоки и индикатор чтения. Для уменьшенного движения учитывается системная настройка. Макет адаптируется к узким экранам; сторонние изображения и веб-шрифты не загружаются.
