import { test, expect } from "@playwright/test";

const ROUTES = ["/", "/about", "/services", "/work", "/work/helio", "/work/trick-book", "/work/bluegrass-damage-appraisal", "/work/ai-support-platform", "/tools", "/tools/pdf-merger", "/contact", "/nda-sign", "/sign/nda", "/sign/helio-nda", "/privacy", "/terms"];

for (const width of [1440, 390]) {
  test(`all pages render without overflow at ${width}px`, async ({ page }) => {
    test.setTimeout(120000);
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    for (const route of ROUTES) {
      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.status(), route).toBe(200);
      await expect(page.locator("main h1"), route).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), route).toBe(true);
      await expect(page.locator(".corner")).toHaveCount(0);
    }
    expect(errors).toEqual([]);
  });

  test(`HView demos load uncropped with full-size links at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/work/helio");
    const figures = page.locator("main figure");
    await expect(figures).toHaveCount(3);
    for (const figure of await figures.all()) {
      await figure.scrollIntoViewIfNeeded();
      const image = figure.getByRole("img");
      await expect(image).toBeVisible();
      await expect.poll(() => image.evaluate((element) => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      const ratio = await image.evaluate((element) => element.clientWidth / element.clientHeight);
      expect(ratio).toBeCloseTo(2000 / 948, 1);
      await expect(figure.locator("figcaption")).toContainText("Product demo · Illustrative data");
      await expect(figure.getByRole("link")).toHaveAttribute("href", /\/work\/helio-hview-.+\.webp$/);
    }
  });
}

test("contact copy reflects success and failure without sending a real message", async ({ page }) => {
  let fail = false;
  let intercepted = 0;
  // All submissions are fulfilled locally, including when running against production.
  await page.route("**/*", async (route) => {
    if (["GET", "HEAD"].includes(route.request().method())) return route.continue();
    intercepted++;
    await route.fulfill({ status: fail ? 502 : 200, contentType: "application/json", body: JSON.stringify(fail ? { error: "test failure" } : { ok: true }) });
  });
  const fill = async () => {
    await page.getByRole("textbox", { name: "YOUR NAME" }).fill("Copy review test");
    await page.getByRole("textbox", { name: "EMAIL", exact: true }).fill("copy-review@example.com");
    await page.getByRole("textbox", { name: "WHAT ARE YOU TRYING TO SHIP" }).fill("Intercepted browser test. Do not send.");
  };
  await page.goto("/contact");
  await fill();
  await page.getByRole("button", { name: "Send message", exact: true }).click();
  await expect(page.getByText("Message sent.", { exact: true })).toBeVisible();
  await expect(page.getByText("Thanks for the details.", { exact: false })).toBeVisible();
  fail = true;
  await page.reload();
  await fill();
  await page.getByRole("button", { name: "Send message", exact: true }).click();
  await expect(page.getByText("The message did not send.", { exact: false })).toBeVisible();
  expect(intercepted).toBe(2);
});
