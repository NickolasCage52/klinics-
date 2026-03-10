import { test, expect } from "@playwright/test";

const breakpoints = [
  { name: "Mobile XS", width: 375, height: 812 },
  { name: "Mobile M", width: 390, height: 844 },
  { name: "Mobile L", width: 414, height: 896 },
  { name: "Tablet", width: 768, height: 1024 },
  { name: "Laptop", width: 1024, height: 768 },
  { name: "Desktop", width: 1280, height: 800 },
  { name: "Desktop XL", width: 1440, height: 900 },
  { name: "Desktop XXL", width: 1920, height: 1080 },
];

const pages = ["/", "/uslugi", "/vrachi", "/tseny", "/kontakty"];

for (const bp of breakpoints) {
  test.describe(`Breakpoint: ${bp.name} (${bp.width}px)`, () => {
    for (const path of pages) {
      test(`${path} — нет горизонтального скролла`, async ({ page }) => {
        await page.setViewportSize({ width: bp.width, height: bp.height });
        await page.goto(path);

        const scrollWidth = await page.evaluate(
          () => document.documentElement.scrollWidth
        );
        expect(scrollWidth).toBeLessThanOrEqual(bp.width + 2);
      });

      test(`${path} — header виден`, async ({ page }) => {
        await page.setViewportSize({ width: bp.width, height: bp.height });
        await page.goto(path);
        await expect(page.locator("header")).toBeVisible();
      });
    }

    test("/ — hero содержит H1 и CTA", async ({ page }) => {
      await page.setViewportSize({ width: bp.width, height: bp.height });
      await page.goto("/");
      const h1 = page.locator("h1");
      const cta = page
        .getByRole("button", { name: /записаться/i })
        .or(page.getByRole("link", { name: /записаться/i }))
        .first();

      await expect(h1).toBeVisible();
      await expect(cta).toBeVisible();

      const h1Box = await h1.boundingBox();
      const ctaBox = await cta.boundingBox();
      if (h1Box && ctaBox) {
        const overlap =
          h1Box.y + h1Box.height > ctaBox.y &&
          h1Box.y < ctaBox.y + ctaBox.height;
        expect(overlap).toBe(false);
      }
    });
  });
}

test.describe("Mobile menu", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("открывается, содержит навигацию, закрывается", async ({ page }) => {
    await page.goto("/");

    const hamburger = page.locator(
      '[aria-label*="меню"], .hamburger, .menu-toggle, [data-testid="hamburger-button"]'
    );
    await expect(hamburger.first()).toBeVisible();

    await hamburger.first().click();

    const drawer = page.locator(
      '.mobile-drawer, [data-testid="mobile-menu"]'
    );
    await expect(drawer).toBeVisible();

    await expect(
      drawer.getByRole("link", { name: /услуги/i })
    ).toBeVisible();

    const overlay = page.locator(
      '.mobile-drawer-overlay, [data-testid="mobile-drawer-overlay"]'
    );
    if (await overlay.first().isVisible()) {
      await overlay.first().click({ position: { x: 10, y: 10 } });
    }
    await expect(drawer).not.toBeVisible();
  });

  test("tap targets минимум 44px", async ({ page }) => {
    await page.goto("/");

    const hamburger = page.locator(
      '[aria-label*="меню"], .hamburger, [data-testid="hamburger-button"]'
    ).first();
    const box = await hamburger.boundingBox();
    if (box) {
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
    }

    const ctaButtons = page.getByRole("button", { name: /записаться/i });
    const count = await ctaButtons.count();
    for (let i = 0; i < Math.min(count, 2); i++) {
      const btnBox = await ctaButtons.nth(i).boundingBox();
      if (btnBox) {
        expect(btnBox.height).toBeGreaterThanOrEqual(44);
      }
    }
  });

  test("фиксированная кнопка записи видна после скролла", async ({
    page,
  }) => {
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, 500));
    await page.waitForTimeout(500);

    const mobileBar = page.locator(
      '.mobile-booking-bar, [data-testid="mobile-booking-bar"]'
    );
    await expect(mobileBar).toBeVisible();
  });
});
