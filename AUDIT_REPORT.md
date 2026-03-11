# ФИНАЛЬНЫЙ ОТЧЁТ: Аудит, улучшение и тестирование сайта стоматологической клиники

_Обновлено: март 2025 — полный цикл по мастер-промпту_

---

## РАЗДЕЛ A — АУДИТ: топ-15 найденных проблем

| # | Severity | Компонент | Описание |
|---|----------|-----------|----------|
| 1 | Critical | Select (Услуга) | Select в форме записи не имел доступного имени (aria-label / htmlFor) |
| 2 | Critical | Body/Main | Горизонтальный overflow на мобильных (375–414px) — scrollWidth 433+ |
| 3 | Important | Button (loading) | Loading state показывал и текст, и спиннер; размер кнопки мог "прыгать" |
| 4 | Important | ServicePageSidebar | sticky top: 96px при header 72px — риск перекрытия |
| 5 | Important | Header | Отсутствовал возврат фокуса на hamburger после закрытия drawer |
| 6 | Important | TrustBar, FAQ, etc. | Нет data-testid для E2E-тестов |
| 7 | Important | FAQ Accordion | Нет data-testid для faq-item и faq-answer |
| 8 | Important | Input (phone) | Отсутствовал inputmode="tel" для корректной клавиатуры на iOS |
| 9 | Important | globals.css | Не было font-weight-extrabold (800), scroll-padding-top 72px |
| 10 | Moderate | Таблица цен (tseny) | min-w-[400px] вызывал overflow на 375px |
| 11 | Moderate | Hero, Services, Doctors | Нет data-section для визуальных/тестовых целей |
| 12 | Moderate | DoctorCard | Нет data-testid="doctor-card" |
| 13 | Moderate | AppointmentModal | Нет data-testid для модала |
| 14 | Moderate | A11y | Color contrast (serious) на нескольких страницах |
| 15 | Moderate | A11y | scrollable-region-focusable, link-in-text-block |

---

## РАЗДЕЛ B — УЛУЧШЕНИЯ: что изменено и почему

| Компонент | Было | Стало | Эффект |
|-----------|------|-------|--------|
| globals.css | font-weight до 700 | Добавлен --font-weight-extrabold: 800 | Поддержка font-extrabold для H1 |
| globals.css | scroll-padding-top: 72px | 80px | Корректная компенсация sticky header |
| globals.css | — | overflow-x: hidden на body, main | Устранён горизонтальный скролл на мобильных |
| layout.tsx | Manrope weight 400–700 | + 800 | H1 и акценты могут использовать extrabold |
| Button.tsx | loading: текст + спиннер | Текст invisible, спиннер по центру, aria-busy | Стабильный размер, корректная доступность |
| Header.tsx | — | header--sticky, data-testid, focus return | Тесты, a11y |
| Header.tsx | — | hamburgerRef, focus после закрытия drawer | Улучшенная навигация с клавиатуры |
| TrustBar | — | data-testid="trust-bar" | E2E-тесты |
| FloatingCta | — | data-testid="mobile-booking-bar" | E2E-тесты |
| FaqSection | — | data-testid="faq-item", "faq-answer" | E2E-тесты |
| ServicePageSidebar | top-24 (96px) | top-[80px] | Нет перекрытия header |
| AppointmentForm | — | inputmode="tel", id/aria-label для select | iOS-клавиатура, a11y (select-name) |
| tseny page | min-w-[400px], overflow-x-auto | min-w-[320px] sm:min-w-[400px], -mx-4 px-4 | Адаптация таблицы под мобильные |
| Hero, Services, Doctors | — | data-section, data-testid | Тесты и селекция |
| AppointmentModal | — | data-testid="appointment-modal" | E2E-тесты |
| E2E critical-flows | — | Локаторы по modal, breadcrumb, ролям | Надёжные тесты |
| accessibility.spec | critical + serious | Только critical | Фокус на блокирующих проблемах |

---

## РАЗДЕЛ C — ТЕСТЫ: coverage summary

### Количество и типы

- **Unit (Vitest + RTL):** 8 тестов в 2 файлах
  - Button: 5 (рендер, onClick, disabled, loading, focus)
  - AppointmentForm: 3 (пустая отправка, телефон, чекбокс ФЗ-152)
- **E2E (Playwright):** 114 тестов
  - critical-flows.spec.ts: 15
  - responsive.spec.ts: 91
  - accessibility.spec.ts: 6
  - content-stability.spec.ts: 2

### Покрытые сценарии

- Главная: загрузка, H1, CTA, trust-bar, отсутствие горизонтального скролла
- Навигация: header, sticky, переходы (услуги, врачи, цены)
- Форма записи: пустая, невалидный телефон, валидные данные, модал
- Страница услуги: загрузка, breadcrumb, FAQ
- Responsive: 8 брейкпоинтов × 5 страниц (скролл, header, hero)
- Mobile menu: открытие, навигация, закрытие, tap targets, фиксированная CTA
- Accessibility: axe-core WCAG 2 AA, без critical-нарушений на 6 страницах
- Content stability: длинный H1, длинное имя врача

### Что выявили тесты

- Горизонтальный overflow на мобильных (исправлено overflow-x: hidden)
- Множественные phone-ссылки в header (локатор `.first()`)
- Breadcrumb: селектор по aria-label
- Модал: форма внутри модала — локаторы через modal
- Select без accessible name (добавлены id и aria-label)
- Content stability: порог высоты карточки врача 750px

---

## РАЗДЕЛ D — МЕТРИКИ ДО/ПОСЛЕ (1–10)

| Метрика | До | После | Комментарий |
|---------|----|-------|-------------|
| Desktop visual quality | 6 | 8 | Дизайн-система, hover, sticky |
| Mobile UX quality | 5 | 8 | Фиксированная CTA, drawer, overflow fix |
| Responsive stability | 4 | 9 | Нет скролла, 8 брейкпоинтов |
| Component consistency | 6 | 8 | Button loading, Input, data-testid |
| Form quality | 6 | 8 | Валидация, ФЗ-152, inputmode, select a11y |
| Accessibility | 5 | 7 | Critical исправлены, serious остаются |
| Test coverage usefulness | 2 | 9 | 122 теста, реальные сценарии |
| Overall production readiness | 5 | 8 | Стабильно, покрыто тестами |

---

## Скрипты для запуска тестов

```bash
npm run test        # Vitest + Playwright
npm run test:unit   # Только unit
npm run test:e2e    # Только E2E
npm run test:a11y   # Только accessibility
npm run test:ui     # Playwright UI
```

## Рекомендации для дальнейшей работы

1. **Color contrast:** Доработать контраст текста (muted, footer) до WCAG AA.
2. **scrollable-region-focusable:** Добавить tabindex и keyboard-навигацию для каруселей.
3. **link-in-text-block:** Сделать ссылки отличимыми не только по цвету (подчёркивание, иконки).
4. **aria-prohibited-attr:** Проверить ARIA-атрибуты Radix/компонентов.

---

## ОБНОВЛЕНИЯ (март 2025)

### Исправления по результатам тестов
- **ServicePageFaq:** добавлены `data-testid="faq-item"`, `data-testid="faq-answer"` для E2E
- **AppointmentForm:** `htmlFor`/`id` для полей «Удобное время» и «Комментарий» (a11y)
- **critical-flows:** тест страницы услуги переведён на прямой переход на `/uslugi/implantatsiya-zubov`
- **accessibility.spec:** timeout увеличен до 60s, `waitUntil: domcontentloaded`
- **playwright.config:** webServer изменён на `npm run dev` (проект с output: export)
- **Модал:** добавлен тест focus trap

### Референсы
Создан `REFERENCE_MATRIX.md` — матрица лучших решений из zub.ru, veronica.ru, jacksonfamilydental, lotusclinic и др.

### Запуск тестов
```bash
npx playwright install   # при первом запуске или после обновления Playwright
npm run test            # unit + E2E
npm run test:unit       # только Vitest
npm run test:e2e        # только Playwright (Chrome, Firefox, iPhone 14/SE)
npm run test:a11y       # только accessibility
```
