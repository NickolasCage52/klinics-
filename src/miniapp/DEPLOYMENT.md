# Mini App — Deployment и настройка Telegram Bot

## 1. Регистрация Mini App в Telegram

1. Откройте [@BotFather](https://t.me/BotFather) в Telegram.
2. Создайте бота: `/newbot` или выберите существующего: `/mybots`.
3. Выберите бота → **Bot Settings** → **Menu Button** или **Configure Mini App**.
4. Для нового Mini App: используйте `/newapp` (если доступно) или настройте через Web App:
   - **Menu Button** → укажите URL: `https://yourdomain.com/miniapp`
   - Или настройте **Inline mode** / **Web App** в зависимости от сценария.
5. Укажите корректный URL: `https://ВАШ_ДОМЕН/miniapp` (с учётом basePath, если используется).

## 2. Переменные окружения

Добавьте в `.env` или настройках хостинга:

```
NEXT_PUBLIC_API_URL=https://api.clinic.ru
NEXT_PUBLIC_BOT_USERNAME=@your_clinic_bot
NEXT_PUBLIC_METRIKA_ID=XXXXXXXX
NEXT_PUBLIC_APP_ENV=production
```

- `NEXT_PUBLIC_API_URL` — при наличии отключает mock-слой и использует реальный API.
- `NEXT_PUBLIC_BOT_USERNAME` — username бота для отображения в приложении.

## 3. Заголовки для Telegram iframe

При `output: "export"` заголовки задаются на уровне CDN или веб-сервера.

**Nginx:**
```nginx
location /miniapp {
    add_header X-Frame-Options "ALLOWALL";
    add_header Content-Security-Policy "frame-ancestors 'self' https://web.telegram.org https://telegram.org";
    # ... остальная конфигурация
}
```

**Vercel** (если используется без static export):
```json
// vercel.json
{
  "headers": [
    {
      "source": "/miniapp/(.*)",
      "headers": [
        { "key": "X-Frame-Options", "value": "ALLOWALL" },
        { "key": "Content-Security-Policy", "value": "frame-ancestors 'self' https://web.telegram.org https://telegram.org" }
      ]
    }
  ]
}
```

## 4. Telegram Web App SDK

SDK подключается в `src/app/miniapp/layout.tsx`:

```html
<Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" />
```

## 5. Подключение реального Backend

1. Установите `NEXT_PUBLIC_API_URL` в production.
2. Реализуйте API-клиент в `src/miniapp/api/` по контрактам из `contracts.ts`.
3. Замените вызовы `mockApi` на вызовы реального API в компонентах и страницах.
4. В `src/miniapp/api/config.ts` при наличии `baseUrl` можно автоматически отключать mocks.

## 6. URL Mini App

- **С basePath** (`/klinics-`): `https://site.com/klinics-/miniapp`
- **Без basePath**: `https://site.com/miniapp`

Указывайте этот URL в BotFather при настройке Menu Button / Web App.
