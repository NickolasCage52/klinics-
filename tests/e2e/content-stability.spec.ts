import { test, expect } from "@playwright/test";

test.describe("Устойчивость к контенту", () => {
  test("длинный H1 не ломает hero layout", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      const h1 = document.querySelector("h1");
      if (h1) {
        h1.textContent =
          "Профессиональное лечение зубов для всей семьи без боли и страха с гарантией результата на 5 лет";
      }
    });

    const hero = page.locator('[data-section="hero"]').first();
    const heroBox = await hero.boundingBox();
    expect(heroBox).not.toBeNull();

    const scrollWidth = await page.evaluate(
      () => document.documentElement.scrollWidth
    );
    const viewportWidth = await page.evaluate(() => window.innerWidth);
    expect(scrollWidth).toBeLessThanOrEqual(viewportWidth + 2);
  });

  test("длинное имя врача не разрушает карточку", async ({ page }) => {
    await page.goto("/vrachi");
    await page.evaluate(() => {
      const names = document.querySelectorAll(
        ".doctor-card h3, .doctor-name, [data-testid='doctor-card'] h3"
      );
      names.forEach((n) => {
        n.textContent = "Александр Владимирович Петров-Сидоренко";
      });
    });

    const cards = page.locator(
      ".doctor-card, [data-testid='doctor-card']"
    );
    const count = await cards.count();
    for (let i = 0; i < Math.min(count, 3); i++) {
      const box = await cards.nth(i).boundingBox();
      if (box) {
        expect(box.height).toBeLessThan(750);
      }
    }
  });
});
