import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe.configure({ timeout: 60000 });

const pagesToTest = [
  "/",
  "/uslugi",
  "/vrachi",
  "/tseny",
  "/kontakty",
  "/o-klinike",
];

for (const path of pagesToTest) {
  test(`${path} — нет критических a11y нарушений`, async ({ page }) => {
    await page.goto(path, { waitUntil: "domcontentloaded" });

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    const critical = results.violations.filter(
      (v) => v.impact === "critical"
    );
    const serious = results.violations.filter(
      (v) => v.impact === "serious"
    );

    if (critical.length > 0 || serious.length > 0) {
      console.log(
        "A11y нарушения:",
        [...critical, ...serious].map((v) => ({
          id: v.id,
          impact: v.impact,
          description: v.description,
          nodes: v.nodes.length,
        }))
      );
    }

    expect(critical).toHaveLength(0);
  });
}
