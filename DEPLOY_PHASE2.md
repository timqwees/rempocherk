# Deploy: React + PHP backend (phase 2)

Смысл: React-сайт остаётся фронтендом и SSR-источником страниц. PHP-бэкенд (QweesCore) обслуживает заявки `/send/email` и SEO-эндпоинты. Вёрстка/контент React не менялись — только отправка форм и общий клиентский хелпер.

Сайт собирается и запускается как обычный Node SSR-приложение. Base44/Cloudflare больше не нужны ни в рантайме, ни в сборке.

> Статус: локальная сборка и сквозная проверка выполнены. Live-деплой на сервер не выполнялся — не было доступа по SSH к `37.140.192.212`. Ниже — что проверить на боевом сервере после доступа.

## Что изменено

React-репозиторий (`/Users/timqwees/Desktop/myworks/works/rempocherk`):

- `src/lib/phpLead.js` — отправка заявки на `POST /send/email` (или `VITE_PHP_ENDPOINT`), генерация `_ts`/`_js_token`, JSON-ответ.
- `src/components/site/LeadForm.jsx` — заявка формы теперь идёт в PHP вместо Base44.
- `src/components/site/RenovationQuiz.jsx` — контакт квиза отправляется в PHP.
- `vite.config.js` — убраны плагины `base44()` и `cloudflare()`; добавлен dev-прокси на PHP.
- `src/start.js` — без Base44-мидлваров.
- `src/server.js` — обычный Fetch-халачтер для Node.
- `src/routes/__root.jsx` — убрано `<Base44Scripts />` и провайдер Auth из публичного корня.
- `scripts/node-server.mjs` — production-адаптер: статика из `dist/client`, SSR-обработка, прокси `/send/email` и SEO-эндпоинтов на PHP с сохранением `Host`.
- `public/assets/rempo/*` — локальные медиа (вместо `media.base44.com` / `base44.app`).
- `README.md` — standalone-настройка; `DEPLOY_PHASE2.md` — этот runbook.

PHP-бэкенд (`/Users/timqwees/Desktop/myworks/works/rempocherk-php`):

- `setting/Route/Functions/TheFunction.php` — `sendMail` отвечает JSON для AJAX (`Accept: application/json` или `X-PHP-AJAX: 1`) и делает 302 для классических форм; получатели `info@rempocherk.ru`, `zakaz@rempocherk.ru`; Bitrix24 выключен, если не задан `BITRIX24_WEBHOOK`; анти-бот (honeypot, JS-токен, rate limit, телефон).
- Rate limit и отпечатки заявок пишутся в `rempocherk-ratelimit/` и `rempocherk-lead-fingerprints/` (не `pkvartira-*`; обычно это `sys_get_temp_dir()`, на Linux — `/tmp`). IP берётся из `REMOTE_ADDR`; заголовки прокси (`CF-Connecting-IP`/`X-Forwarded-For`) доверяются только при `TRUST_PROXY_IP=1`, и только если PHP недоступен напрямую.
- `setting/Route/routes.php` — маршруты `/send/email`, `/robots.txt`, sitemap, `/llms.txt` и др.
- `setting/Route/Functions/Sitemap.php`, `public/robots.php`, `storage/llms.txt`, `storage/llms-full.txt` — содержимое для `rempocherk.ru` (28 URL: 14 page-URL, включая 6 проектов, + 9 service-detail URLs + 5 article URLs; индексы `/uslugi`, `/proekty`, `/stati` входят в page-URL).
- `public/pages/rempo/` — полный PHP-сайт-заготовка; для гибридной схемы её страницы **не** нужно раздавать как основной сайт, используются только `/send/email` и SEO-эндпоинты.

## Архитектура и маршрутизация

Вариант A (рекомендуемый, тот же домен):

- Веб-сервер/шлюз направляет `/send/email`, `/robots.txt`, `/sitemap*.xml`, `/llms*.txt` на PHP-бэкенд (PHP-FPM/внутренний прокси), остальное — на React SSR (`node scripts/node-server.mjs`).
- React по умолчанию отправляет формы на тот же `/send/email`, поэтому `VITE_PHP_ENDPOINT` не нужен.
- SEO-эндпоинты можно оставить на PHP; страницы/JSON-LD остаются на React.

Вариант B — PHP на отдельном хосте/subdomain:

- Задеплой PHP-бэкенд и получи HTTPS-URL вида `https://php.rempocherk.ru/send/email`.
- Пересобери React с `VITE_PHP_ENDPOINT=https://php.rempocherk.ru/send/email` (нужен CORS на PHP) или оставьте same-origin и проксируйте `/send/email` на PHP через Node/веб-сервер.
- Для локального/внутреннего HTTP PHP используйте `PHP_ENDPOINT` в Node; Node проксирует same-origin пути и сохраняет исходный `Host`.

Важно: если PHP доступен только через тот же Apache/ISPmanager vhost (отдельного HTTP-порта нет), настройте маршрутизация путей в веб-сервере на PHP-FPM/входной front controller, а Node пусть обслуживает остальное. Точный `SCRIPT_FILENAME`/FastCGI зависит от деплоя `rempocherk-php`.

## Деплой PHP-бэкенда

1. Скопируйте `rempocherk-php` на PHP-хост (например, `/var/www/u3476718/data/www/rempocherk-backend`) или на отдельный subdomain.
2. Проверьте PHP 8.6+ (минимум 8.2) и расширения (PDO SQLite/MySQL, mail/SMTP, curl).
3. Настройте `.env` бэкенда: `EMAIL`, `EMAIL_NICKNAME`, SMTP/пароль, БД (SQLite или MySQL). `BITRIX24_WEBHOOK` не задавайте — CRM выключена. Получатели уже `info@rempocherk.ru`, `zakaz@rempocherk.ru`.
4. Убедитесь, что `storage/` и `storage/database/` writable (SQLite/кэши).
5. IP/rate limit: если Node стоит за nginx/Cloudflare, задайте `TRUST_PROXY_IP=1` на Node — он разрешает клиентский IP (`CF-Connecting-IP` или самый правый `X-Forwarded-For`) и перезаписывает `X-Forwarded-For`/`X-Real-IP` перед запросом в PHP. На PHP включайте `TRUST_PROXY_IP=1` только если PHP доступен исключительно через этот доверенный прокси (не напрямую); иначе оставьте выключенным, и PHP будет использовать `REMOTE_ADDR`. Без этого клиент может подделать заголовки и обойти лимит.
6. Проверьте напрямую на PHP:
   - `POST /send/email` form-encoded + `Accept: application/json` + `X-PHP-AJAX: 1` → JSON `{"success":true,...}`;
   - невалидный телефон → HTTP 422 JSON с ошибкой;
   - классический POST без JSON → 302 на `/?message_status=success...`;
   - `/robots.txt`, `/sitemap.xml`, `/sitemap-pages.xml`, `/sitemap-services.xml`, `/sitemap-blog.xml`, `/llms.txt`, `/llms-full.txt` → 200 и адреса `https://rempocherk.ru/...`, без `pkvartira.ru`.

## Сборка и запуск React

```bash
cd /path/to/rempocherk
npm ci
npm run build
# production: dist/client + dist/server/server.js
PORT=3000 HOST=127.0.0.1 PHP_ENDPOINT=http://127.0.0.1:8080 node scripts/node-server.mjs
```

Если PHP на другом origin и браузер должен отправлять напрямую:

```bash
VITE_PHP_ENDPOINT=https://php.rempocherk.ru/send/email npm run build
```

Деплой React — на Node-хост/ISPmanager Node-приложение. Не заменяйте React на PHP-сайт `rempocherk-php`: он нужен только как бэкенд/заготовка.

Пример systemd:

```ini
[Unit]
Description=rempocherk Node SSR
After=network.target

[Service]
WorkingDirectory=/var/www/rempocherk
Environment=PORT=3000
Environment=HOST=127.0.0.1
Environment=PHP_ENDPOINT=http://127.0.0.1:8080
ExecStart=/usr/bin/node scripts/node-server.mjs
Restart=always
User=www-data

[Install]
WantedBy=multi-user.target
```

Нginx-прокси на Node (все запросы, включая `/send/email` и SEO, идут в Node, который проксирует их на PHP):

```nginx
server {
    listen 443 ssl http2;
    server_name rempocherk.ru;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Если PHP доступен только через тот же vhost, направьте в nginx пути `/send/email`, `/robots.txt`, `/sitemap*.xml`, `/llms*.txt` на PHP-FPM/front controller, а `location /` оставьте на Node.

SSL: certbot или ISPmanager. Проверьте канонический хост и HTTPS.

## Проверка после деплоя

- Главная/услуга/квиз: 200, SSR-HTML, один `<h1>`, JSON-LD присутствуют, локальные изображения `/assets/rempo/...` отдаются 200.
- Отправка тестовой заявки из браузера: успешное состояние формы и письмо на получателях. В логах PHP не должно быть `Anti-bot`/SMTP-ошибок.
- `curl -sS https://rempocherk.ru/robots.txt | grep -i '^Sitemap'` → `https://rempocherk.ru/sitemap.xml`.
- Sitemap содержит только `rempocherk.ru`, нет `pkvartira.ru`.
- Невалидный телефон → 422; отсутствие `_js_token` → «тихий» успех без письма (защита от ботов).
- Ротируйте любые пароли/токены, которые были переданы в чате; `.env` с секретами не коммить. Bitrix-вебхук оставьте пустым, если CRM не нужна.

## Траблшутинг

- **502 на `/send/email`/SEO** — `PHP_ENDPOINT` недоступен из Node или веб-сервер не маршрутизит путь на PHP.
- **422 на отправку** — телефон не прошли валидацию/лимит или запрос без JS-токена. Смотрите лог PHP.
- **Sitemap с неверным хостом** — потерян `Host` при прокси; оставьте same-origin или обновите sitemap.
- **Старые/Base44 изображения** — пересоберите после замены медиа на `public/assets/rempo/*`; в билде не должно быть `media.base44.com` в HTML.
- **`dist/server` не запускается `node`** — убедитесь, что собрано после удаления Cloudflare/Base44 плагинов, и запускайте `scripts/node-server.mjs`, а не `dist/server/index.js` (такого файла нет).