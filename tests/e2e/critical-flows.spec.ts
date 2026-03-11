import { test, expect } from "@playwright/test";

// ═══ СЦЕНАРИЙ 1: Главная страница загружается ═══
test.describe("Главная страница", () => {
  test("загружается без ошибок и показывает H1", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/стоматол|клиника/i);
    const h1 = page.locator("h1");
    await expect(h1).toBeVisible();
    const h1Text = await h1.textContent();
    expect(h1Text?.length ?? 0).toBeGreaterThan(10);
  });

  test("CTA кнопка «Записаться» видима и кликабельна", async ({ page }) => {
    await page.goto("/");
    const ctaButton = page
      .getByRole("button", { name: /записаться/i })
      .or(page.getByRole("link", { name: /записаться/i }))
      .first();
    await expect(ctaButton).toBeVisible();
    await expect(ctaButton).toBeEnabled();
  });

  test("нет горизонтального скролла", async ({ page }) => {
    await page.goto("/");
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    const viewportWidth = await page.evaluate(() => window.innerWidth);
    expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 1);
  });

  test("trust-блок с цифрами виден", async ({ page }) => {
    await page.goto("/");
    const trustBar = page
      .locator('[data-testid="trust-bar"]')
      .or(page.locator(".trust-bar"));
    await expect(trustBar.first()).toBeVisible();
  });
});

// ═══ СЦЕНАРИЙ 2: Навигация ═══
test.describe("Навигация", () => {
  test("header видим и содержит ключевые элементы", async ({ page }) => {
    await page.goto("/");
    const header = page.locator("header");
    await expect(header).toBeVisible();
    const phone = header.locator('a[href^="tel:"]').first();
    await expect(phone).toBeVisible();
    const ctaInHeader = header
      .getByRole("link", { name: /записаться/i })
      .or(header.getByRole("button", { name: /записаться/i }));
    await expect(ctaInHeader).toBeVisible();
  });

  test("sticky header появляется при скролле", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, 500));
    await page.waitForTimeout(300);
    const header = page.locator("header");
    await expect(header).toBeVisible();
    const hasStickyClass = await header.evaluate(
      (el) =>
        el.classList.contains("header--sticky") ||
        window.getComputedStyle(el).boxShadow !== "none"
    );
    expect(hasStickyClass).toBe(true);
  });

  test("переход к странице услуг работает", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /услуги/i }).first().click();
    await expect(page).toHaveURL(/uslugi/);
    await expect(page.locator("h1")).toBeVisible();
  });

  test("переход к врачам работает", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /врачи/i }).first().click();
    await expect(page).toHaveURL(/vrachi/);
  });

  test("переход к ценам работает", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /цены/i }).first().click();
    await expect(page).toHaveURL(/tseny/);
  });
});

// ═══ СЦЕНАРИЙ 3: Форма записи ═══
test.describe("Форма записи", () => {
  test("форма с пустыми полями показывает ошибки", async ({ page }) => {
    await page.goto("/");
    const ctaButton = page
      .getByRole("button", { name: /записаться/i })
      .first();
    await ctaButton.click();
    const modal = page.locator('[data-testid="appointment-modal"]');
    await expect(modal).toBeVisible({ timeout: 5000 });
    const form = modal.locator("form");
    const submitBtn = form.getByRole("button", {
      name: /записаться|отправить/i,
    });
    await submitBtn.click();
    const errors = modal.locator(
      '[role="alert"], .error-message, [class*="error"]'
    );
    await expect(errors.first()).toBeVisible({ timeout: 5000 });
  });

  test("форма с некорректным телефоном показывает ошибку", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /записаться/i }).first().click();
    await expect(
      page.locator('[data-testid="appointment-modal"]')
    ).toBeVisible({ timeout: 3000 });
    const phoneInput = page
      .locator('input[type="tel"], input[name="phone"]')
      .first();
    await phoneInput.fill("123");
    await phoneInput.blur();
    await expect(
      page.locator('text=/некорректн|неверн|обязательн|Введите/i').first()
    ).toBeVisible({ timeout: 3000 });
  });

  test("форма с корректными данными отправляется", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /записаться/i }).first().click();
    const modal = page.locator('[data-testid="appointment-modal"]');
    await expect(modal).toBeVisible({ timeout: 5000 });

    const nameInput = modal.locator('input[name="name"]');
    const phoneInput = modal.locator('input[type="tel"], input[name="phone"]');

    await nameInput.fill("Тест Тестов");
    await phoneInput.fill("+7 (999) 123-45-67");

    const consent = modal.locator('input[type="checkbox"]');
    await consent.check();

    const submitBtn = modal.locator("form").getByRole("button");
    await submitBtn.click();

    await expect(
      page.locator('text=/спасибо|отправлено|перезвоним/i').first()
    ).toBeVisible({ timeout: 5000 });
  });
});

// ═══ СЦЕНАРИЙ 4: Страница услуги ═══
test.describe("Страница услуги", () => {
  test("страница услуги загружается корректно", async ({ page }) => {
    await page.goto("/uslugi/implantatsiya-zubov");
    await expect(page).toHaveURL(/\/uslugi\/.+/);
    await expect(page.locator("h1")).toBeVisible();
    const breadcrumb = page.getByRole("navigation", {
      name: "Хлебные крошки",
    });
    await expect(breadcrumb).toBeVisible({ timeout: 5000 });
    await expect(
      page.getByRole("button", { name: /записаться/i }).or(
        page.getByRole("link", { name: /записаться/i })
      ).first()
    ).toBeVisible();
  });

  test("FAQ на странице услуги раскрывается", async ({ page }) => {
    await page.goto("/uslugi");
    const firstService = page.locator('a[href*="/uslugi/"]').first();
    const href = await firstService.getAttribute("href");
    if (href) await page.goto(href);

    const faqItem = page
      .locator('[data-testid="faq-item"], .faq-item')
      .first();
    if (await faqItem.isVisible()) {
      const trigger = faqItem.locator("button").first();
      await trigger.click();
      await expect(
        faqItem.locator('[role="region"], .faq-answer, [data-testid="faq-answer"]')
      ).toBeVisible();
    }
  });
});

// ═══ СЦЕНАРИЙ 5: Modal ═══
test.describe("Модал записи", () => {
  test("открывается и закрывается корректно", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /записаться/i }).first().click();

    const modal = page.locator(
      '[role="dialog"], .modal, [data-testid="appointment-modal"]'
    );
    await expect(modal).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(modal).not.toBeVisible();
  });

  test("фокус trapped внутри модала", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /записаться/i }).first().click();

    const modal = page.locator(
      '[role="dialog"], [data-testid="appointment-modal"]'
    );
    await expect(modal).toBeVisible();

    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    const focusedInsideDialog = await page.evaluate(
      () =>
        document.activeElement?.closest("[role='dialog']") !== null ||
        document.activeElement?.closest("[data-testid='appointment-modal']") !==
          null
    );
    expect(focusedInsideDialog).toBe(true);
  });
});
