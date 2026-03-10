# Инструкция по кастомизации шаблона

Данный документ описывает, как адаптировать шаблон сайта стоматологической клиники под конкретную клинику. Время адаптации — **4–8 часов** для junior-разработчика.

---

## 1. Быстрый старт (30 минут)

Чтобы минимально адаптировать шаблон:

1. **Откройте `clinic.config.ts`** в корне проекта.
2. Заполните секции:
   - `name` — название клиники
   - `tagline` — слоган
   - `phone`, `phoneDisplay` — телефон
   - `address`, `city`, `metro`, `workingHours`
   - `email`
   - `facts` — ключевые цифры (лет работы, врачей, пациентов, гарантия)
   - `seoCity` — город для SEO
   - `legalName`, `inn`, `ogrn`, `licenseNumber`
3. Добавьте логотип в `/public/images/logo.svg`
4. Добавьте главное фото в Hero (слот в `HeroSection.tsx`)

---

## 2. Смена цветовой схемы (3 минуты)

Все цвета задаются в `src/app/globals.css` через CSS-переменные:

```css
:root {
  --color-primary: 26 107 138;    /* RGB сине-зелёный */
  --color-primary-light: #E8F4F8;
  --color-primary-dark: #134D63;
  --color-accent: 244 163 0;     /* RGB золотистый */
  --color-accent-light: #FFF4E0;
}
```

Альтернативно можно переопределить цвета через `clinic.config.ts` → `colors` и применить их в layout (требует дополнительной настройки).

---

## 3. Добавление врачей

Откройте `src/data/doctors.ts` и добавьте объект в массив `doctors`:

```typescript
{
  slug: "ivanova-maria",           // латиница, дефисы
  name: "Иванова Мария Петровна",
  position: "Стоматолог-терапевт",
  specialization: ["Терапия", "Эндодонтия"],
  experience: 10,
  education: ["МГМСУ, 2014"],
  services: ["lechenie-kariesa"],  // slug услуги из services.ts
  schedule: [
    { day: "Пн-Пт", time: "9:00 — 18:00" },
  ],
  image: "/images/doctors/ivanova.jpg",  // опционально
}
```

Фото разместите в `/public/images/doctors/`.

---

## 4. Добавление услуг

Откройте `src/data/services.ts` и добавьте объект:

```typescript
{
  slug: "nazvanie-uslugi",
  name: "Название услуги",
  category: "Категория",
  categorySlug: "kategoriya",
  description: "Полное описание",
  shortDescription: "Краткое описание",
  priceFrom: 5000,
  features: ["Пункт 1", "Пункт 2"],
  indications: ["Показание 1"],
  steps: [
    { title: "Шаг 1", description: "Описание" },
  ],
}
```

Страница услуги создастся автоматически по URL `/uslugi/nazvanie-uslugi`.

---

## 5. Добавление кейсов

В `src/data/cases.ts` добавьте:

```typescript
{
  slug: "nazvanie-keysa",
  title: "Заголовок",
  diagnosis: "Диагноз",
  solution: "Решение",
  result: "Результат",
  duration: "4 месяца",
  doctor: "ФИО врача",
  service: "Услуга",
  beforeImage: "/images/cases/before.jpg",
  afterImage: "/images/cases/after.jpg",
}
```

---

## 6. Добавление акций

В `src/data/promotions.ts` добавьте объект в массив `promotions`:

```typescript
{
  slug: "akciya-1",
  title: "Заголовок акции",
  description: "Описание",
  condition: "Условие",
  validUntil: "2024-12-31",
  badge: "Горячее предложение",
  ctaText: "Записаться",
  link: "/zapis",
}
```

---

## 7. Подключение аналитики

### Яндекс.Метрика

В `clinic.config.ts` задайте `yandexMetrikaId`. Затем создайте компонент в `src/components/Analytics.tsx`:

```tsx
'use client';
import Script from 'next/script';

export function Analytics() {
  const id = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID;
  if (!id) return null;
  return (
    <>
      <Script
        src={`https://mc.yandex.ru/metrika/tag.js`}
        strategy="afterInteractive"
      />
      <Script id="ym" strategy="afterInteractive">
        {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};...
        ym(${id}, "init", {clickmap:true,trackLinks:true});`}
      </Script>
    </>
  );
}
```

Добавьте `<Analytics />` в `layout.tsx`.

---

## 8. Карта Яндекс

В `clinic.config.ts` заполните `yandexMapsEmbed` — вставьте HTML-код embed-карты с Яндекс.Карт.  
Или `yandexMapsUrl` — ссылку на организацию в Яндекс.Картах.

---

## 9. Деплой

1. Установите переменную окружения `NEXT_PUBLIC_SITE_URL` для корректной генерации sitemap.
2. Деплой на Vercel: подключите репозиторий, добавьте env, запустите сборку.
3. Или: `npm run build && npm start` для самостоятельного хостинга.

---

## 10. Что не нужно менять

- **Компоненты** в `src/components/` — только если нужна серьёзная доработка логики.
- **Структуру роутов** в `src/app/`.
- **Tailwind-конфиг** — при смене цветов достаточно `globals.css`.
- **Конфиг Next.js** — если не требуется изменение домена/редиректов.

---

## Чеклист перед запуском

- [ ] Заполнен `clinic.config.ts`
- [ ] Добавлен логотип
- [ ] Добавлено главное фото Hero
- [ ] Заменены врачи в `doctors.ts`
- [ ] Заменены услуги и цены в `services.ts`
- [ ] Обновлены акции в `promotions.ts`
- [ ] Обновлены отзывы в `reviews.ts` или подключена интеграция
- [ ] Заполнена карта в `yandexMapsEmbed`
- [ ] Подключена Яндекс.Метрика
- [ ] Создана страница политики (`/politika`)
- [ ] Заполнены лицензии на странице `/licenzii`
