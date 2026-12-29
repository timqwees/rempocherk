# rempocherk

React/TanStack Start SSR site for «Почерк ремонта» (rempocherk.ru). The public site — pages, content and design — stays React. A PHP/QweesCore backend handles lead submissions and machine-readable SEO endpoints. The app is self-hosted on Node and does not use Base44 or Cloudflare Workers at runtime.

## Architecture

| Layer | Role |
| --- | --- |
| React (TanStack Start SSR) | All public pages, server-rendered HTML, JSON-LD, client app. |
| Node adapter (`scripts/node-server.mjs`) | Serves `dist/client`, runs the SSR handler, proxies `/send/email` and the SEO endpoints to PHP. |
| PHP/QweesCore (`rempocherk-php`) | `/send/email` (email + optional CRM), anti-bot/rate limiting, `/robots.txt`, sitemaps, `/llms*.txt`. |

The full PHP site inside `rempocherk-php` is a fallback/starter. For this hybrid setup only its `/send/email` and SEO endpoints should be live; do not serve its pages as the main public site.

## Requirements

- Node 22+ (verified on 22.24) and npm
- PHP 8.2+ with the extensions QweesCore needs (pdo/sqlite or mysql, curl, mail/SMTP), and writable `storage/`
- nginx/Caddy or an ISPmanager Node app in front of Node

## Routes

- `/` — landing page
- `/uslugi` and `/uslugi/*` — services and their detail pages
- `/proekty` and `/proekty/*` — portfolio and project pages
- `/stati` and `/stati/*` — blog index and articles
- `/ceny` — prices
- `/o-studii` — about the studio
- `/kontakty` — contacts
- `/privacy` — privacy policy

Machine-readable endpoints served by PHP and proxied by Node:

- `/robots.txt`
- `/sitemap.xml`, `/sitemap-pages.xml`, `/sitemap-services.xml`, `/sitemap-blog.xml`
- `/llms.txt`, `/llms-full.txt`

## Local run

```bash
npm ci

# Start the PHP/QweesCore backend separately (example: its own HTTP port).
# Then build and run the Node SSR app:
npm run build
PORT=3000 HOST=127.0.0.1 PHP_ENDPOINT=http://127.0.0.1:8080 npm start
# open http://localhost:3000
```

`npm run dev` runs the Vite dev server. It proxies `/send/email` and the SEO endpoints to `PHP_PROXY_TARGET` (default `http://127.0.0.1:8080`) and sends the `SITE_HOST` header (default `rempocherk.ru`) so generated URLs stay correct. Pages render even if PHP is down; form and SEO requests return 502 until it is running.

If PHP is not running locally, `npm run build` and the pages still work — only `/send/email` and the SEO endpoints depend on it.

## Forms and SEO endpoints

- `LeadForm.jsx` and `RenovationQuiz.jsx` submit through `src/lib/phpLead.js`.
- Request: `POST /send/email`, form-encoded, with `Accept: application/json` and `X-PHP-AJAX: 1`.
- Success: JSON `{"success":true,...}` → the form shows its success state.
- Validation failure: HTTP 422 JSON `{"success":false,"message":"..."}` → the form shows the error.
- Honeypot/anti-bot responses are success-shaped but do not send mail.
- A classic POST without JSON headers gets a `302` to `/?message_status=success...` (non-fetch forms).
- PHP enforces 20 leads/hour/IP and 10/hour/session, plus honeypot, JS token, timestamp and phone checks. By default it uses the direct connection IP; set `TRUST_PROXY_IP=1` only when PHP is reachable exclusively through a trusted proxy.
- The Node proxy resolves the client IP (socket address, or `CF-Connecting-IP`/rightmost `X-Forwarded-For` when Node has `TRUST_PROXY_IP=1`) and overwrites `X-Forwarded-For`/`X-Real-IP` before calling PHP. Set `TRUST_PROXY_IP=1` on Node when it sits behind nginx/Cloudflare; otherwise leave it off so it uses the direct socket address. Never enable PHP's trust flag if clients can reach PHP directly, or they can spoof the header.
- SEO endpoints are served by PHP so sitemaps/`llms` stay in one place. Node proxies them to `PHP_ENDPOINT` while preserving the original `Host`. A web server can also route them directly to PHP instead.

Same-origin is the default and recommended: no build-time env is needed. Only set `VITE_PHP_ENDPOINT` (build-time) when the browser must post directly to a different origin; that requires CORS on the PHP side.

## Environment

See `.env.example`. Key values:

- `PORT`, `HOST` — Node listener (default `3000`, `0.0.0.0`).
- `PHP_ENDPOINT` — internal HTTP URL of the PHP backend (default `http://127.0.0.1:8080`).
- `VITE_PHP_ENDPOINT` — build-time only; use only for a separate-origin PHP endpoint.
- `PHP_PROXY_TARGET`, `SITE_HOST` — dev-server proxy target/host.
- PHP side: `EMAIL`/`EMAIL_NICKNAME`/SMTP credentials, database, and optionally `BITRIX24_WEBHOOK`. Leave `BITRIX24_WEBHOOK` unset to disable CRM. Recipients are `info@rempocherk.ru` and `zakaz@rempocherk.ru`.

## Build and deploy

```bash
# on the server or CI
npm ci
npm run build
PHP_ENDPOINT=http://127.0.0.1:8080 PORT=3000 HOST=127.0.0.1 node scripts/node-server.mjs
```

Build output: `dist/client` (static assets) and `dist/server/server.js` (Node SSR entry). Do not commit `dist/`, `.env` or `.wrangler/`.

Example systemd unit:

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

nginx in front of Node (all requests, including `/send/email` and SEO endpoints, go to Node, which proxies them to PHP):

```nginx
server {
    listen 443 ssl http2;
    server_name rempocherk.ru;

    # ssl_certificate     /path/fullchain.pem;
    # ssl_certificate_key /path/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

If the PHP backend is only reachable through the same Apache/ISPmanager vhost (no separate HTTP port), route these paths to the PHP vhost/front controller instead and let Node handle everything else:

```nginx
location = /send/email { fastcgi_pass unix:/run/php/php-fpm.sock; include fastcgi_params; fastcgi_param SCRIPT_FILENAME /path/to/php/index.php; }
location = /robots.txt { fastcgi_pass unix:/run/php/php-fpm.sock; include fastcgi_params; fastcgi_param SCRIPT_FILENAME /path/to/php/index.php; }
# ... same for /sitemap*.xml and /llms*.txt
```

The exact `SCRIPT_FILENAME`/FastCGI setup depends on how `rempocherk-php` is deployed. Keep the public URL same-origin either way.

SSL: use certbot or ISPmanager. After switching, verify HTTPS and the canonical host (`rempocherk.ru`, no `www` unless you intentionally redirect).

## Verify

```bash
curl -sS https://rempocherk.ru/ | grep -o '<title>[^<]*'
curl -sS https://rempocherk.ru/robots.txt | grep -i '^Sitemap'
curl -sS https://rempocherk.ru/sitemap.xml
curl -sS -o /dev/null -w '%{http_code}\n' https://rempocherk.ru/uslugi
```

Submit a real test lead (use a phone number you own — the email goes to the site recipients):

```bash
TS=$(( $(date +%s%3N) ))
curl -sS -X POST https://rempocherk.ru/send/email \
  -H 'Accept: application/json' \
  -H 'X-PHP-AJAX: 1' \
  -H 'Content-Type: application/x-www-form-urlencoded;charset=UTF-8' \
  --data-urlencode 'форма=lead-form' \
  --data-urlencode 'имя=Тест' \
  --data-urlencode 'телефн=+79001234567' \
  --data-urlencode 'сообщение=Проверка формы' \
  --data-urlencode 'источник_заявки=Сайт — проверка' \
  --data-urlencode 'object_type=Квартира' \
  --data-urlencode 'area=50' \
  --data-urlencode 'website=' \
  --data-urlencode "_ts=$TS" \
  --data-urlencode "_js_token=${TS}123"
```

Expected: JSON with `"success":true` and an email to the configured recipients. An invalid phone should return HTTP 422 with a Russian message such as «Укажите корректный номер телефона».

## Base44 status

The public build makes no Base44 API calls and has no Cloudflare/Worker imports: `vite.config.js` uses only `tanstackStart()` and `react()`, and `src/server.js` is a plain Fetch handler. `src/start.js` has no Base44 middleware.

Legacy auth/AI modules and the `@base44/sdk` dependency may still exist in the repo for optional future use, but they are not reachable from public routes and are not in the public bundle. Remove them (and the dependency) if you never add auth or AI features.

## Troubleshooting

- **502 on `/send/email` or SEO endpoints** — `PHP_ENDPOINT` is unreachable from the Node host, or the web server is routing those paths to a PHP vhost that is not running.
- **422 on submit** — the phone failed validation, the rate limit was hit, or the request bypassed the JS token/honeypot checks. Check the PHP error log.
- **Sitemap shows the wrong host** — the `Host` header was not preserved (`PHP_ENDPOINT` on a different origin plus a proxy that rewrites it). Keep the public URL same-origin or update the generated sitemaps.
- **Old images/Base44 URLs** — rebuild after replacing media with local files in `public/assets/rempo/`; the React build references `/assets/rempo/...`.