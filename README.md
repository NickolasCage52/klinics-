# Шаблон сайта стоматологической клиники

Production-ready шаблон сайта для стоматологических клиник на рынке РФ.

## Технологии

- **Next.js 14** (App Router) — SSR/SSG, SEO, Image optimization
- **TypeScript** — типобезопасность
- **Tailwind CSS** — стили, дизайн-токены
- **Framer Motion** — анимации (опционально)
- **react-hook-form + zod** — формы и валидация
- **Radix UI** — аккордеон, диалоги
- **Lucide Icons** — иконки

## Быстрый старт

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Адаптация под клинику

1. Отредактируйте `clinic.config.ts` — контакты, название, факты
2. Добавьте контент в `src/data/` — врачи, услуги, отзывы, акции
3. Замените изображения в `public/images/`
4. Подробнее: см. [CUSTOMIZATION.md](./CUSTOMIZATION.md)

## Деплой

### Vercel (рекомендуется)

1. Подключите репозиторий к Vercel
2. Добавьте переменную `NEXT_PUBLIC_SITE_URL` (URL сайта)
3. Deploy

### Собственный сервер

```bash
npm run build
npm start
```

## Структура проекта

```
├── clinic.config.ts      # Конфигурация клиники
├── src/
│   ├── app/              # Страницы (App Router)
│   ├── components/
│   │   ├── composites/   # DoctorCard, ServiceCard, ReviewCard
│   │   ├── layout/       # Header, Footer, FloatingCta
│   │   ├── sections/     # Hero, Services, CTA и т.д.
│   │   └── ui/          # Button, Input, Card, Badge
│   ├── data/            # Услуги, врачи, отзывы, FAQ
│   └── lib/             # theme, утилиты
└── public/images/       # Логотип, фото
```

## Лицензия

Шаблон для коммерческого использования.
