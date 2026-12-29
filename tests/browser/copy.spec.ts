import { test, expect } from "@playwright/test";

const ROUTES = ["/", "/about", "/services", "/work", "/work/helio", "/work/trick-book", "/work/bluegrass-damage-appraisal", "/work/ai-support-platform", "/tools", "/tools/navi-notetaker", "/tools/pdf-merger", "/contact", "/nda-sign", "/sign/nda", "/sign/helio-nda", "/privacy", "/terms"];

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
    await expect(figures).toHaveCount(4);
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

test("mobile visitors can reach Wes and carry the selected inquiry into Contact", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/services");
  await expect(page.locator("main").getByRole("link", { name: "Talk to Wes" }).first()).toBeInViewport();
  await page.getByRole("link", { name: "Discuss an agency project" }).click();
  await expect(page.getByRole("textbox", { name: "YOUR NAME" })).toBeInViewport();
  await expect(page.getByRole("button", { name: "White-label engineering" })).toHaveAttribute("aria-pressed", "true");
  let needs: string[] = [];
  await page.route("**/*", async route => {
    if (["GET", "HEAD"].includes(route.request().method())) return route.continue();
    needs = route.request().postDataJSON().needs;
    await route.fulfill({ status: 200, json: { ok: true } });
  });
  await page.getByRole("textbox", { name: "YOUR NAME" }).fill("Agency test");
  await page.getByRole("textbox", { name: "EMAIL", exact: true }).fill("agency@example.com");
  await page.getByRole("textbox", { name: /WHAT ARE YOU TRYING TO SHIP/ }).fill("A client portal");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Message sent.")).toBeVisible();
  expect(needs).toEqual(["White-label engineering"]);
});

test("mobile visitors can go from the catalog to Navi setup and the actual desktop screenshot", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools");
  await page.getByRole("link", { name: "Explore Navi" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Navi Notetaker" })).toBeVisible();
  const setup = page.getByRole("link", { name: "Set up on Windows" });
  await expect(setup).toBeInViewport();
  await expect(setup).toHaveAttribute("href", "https://wbaxterh.github.io/navi-notetaker/start");
  const screenshot = page.getByRole("link", { name: /full-size screenshot/ });
  await expect(screenshot).toHaveAttribute("href", "/work/navi-desktop.webp");
  await screenshot.getByRole("img").evaluate((img: HTMLImageElement) => img.decode());
});

test("file order survives a failed merge and retry without uploading files", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const requests: string[] = [];
  await page.route("**/*", async route => {
    if (["GET", "HEAD"].includes(route.request().method())) return route.continue();
    requests.push(route.request().postDataBuffer()?.toString() ?? "");
    await route.fulfill(requests.length === 1
      ? { status: 413, body: "Too large" }
      : { status: 200, contentType: "application/pdf", body: "mock response" });
  });
  await page.goto("/tools/pdf-merger");
  await page.getByLabel("Choose files").setInputFiles(["first.pdf", "second.pdf"].map(name => ({
    name, mimeType: "application/pdf", buffer: Buffer.from("test"),
  })));
  await page.getByRole("button", { name: "Move second.pdf up" }).click();
  const merge = page.getByRole("button", { name: "Merge files (2)" });
  await merge.click();
  await expect(page.locator("main").getByRole("alert")).toContainText("too large");
  await merge.click();
  await expect(page.getByRole("link", { name: "Download PDF" })).toHaveAttribute("href", /^blob:/);
  expect(requests).toHaveLength(2);
  for (const body of requests) expect(body).toMatch(/second\.pdf[\s\S]+first\.pdf/);
  await page.getByRole("button", { name: "Merge more files" }).click();
  await expect(page.getByText("Choose files", { exact: true })).toBeVisible();
});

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
