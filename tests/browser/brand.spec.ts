import { test, expect } from "@playwright/test";

const TAGLINE = "Smart software for the age of intelligence";

test("social preview retains the navy brand canvas and the correct dimensions", async ({ page }) => {
  await page.goto("/");
  const image = await page.evaluate(async () => {
    const blob = await (await fetch("/og.png?v=20261229-3")).blob();
    const bitmap = await createImageBitmap(blob);
    const canvas = document.createElement("canvas"); canvas.width = 1200; canvas.height = 630;
    const context = canvas.getContext("2d")!; context.drawImage(bitmap, 0, 0);
    return { width: bitmap.width, height: bitmap.height, color: Array.from(context.getImageData(0, 0, 1, 1).data) };
  });
  expect(image).toEqual({ width: 1200, height: 630, color: [29, 45, 61, 255] });
});

for (const width of [1440, 768, 390]) {
  test(`homepage preserves the brand and fits a ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator("h1")).toHaveText(TAGLINE);
    await expect(page.locator(".hero-line")).toHaveCount(3);
    await expect(page.locator(".corner")).toHaveCount(0);
    const palette = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);
      return ["--color-bg", "--color-text", "--color-accent"].map((token) => style.getPropertyValue(token).trim());
    });
    expect(palette).toEqual(["#f2f2f3", "#1d1f20", "#5980a6"]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(page.locator("main").getByRole("link", { name: "Talk to Wes", exact: true })).toHaveAttribute("href", "/contact");
    await expect(page.getByRole("link", { name: /Read the case study/ })).toBeInViewport();
  });
}

test("client reviews loop with matching links, stable height and a pause control", async ({ page }) => {
  await page.clock.install();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const panel = page.getByRole("region", { name: "Client reviews" });
  await expect(panel.getByRole("button", { name: "Pause reviews" })).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  const height = await panel.evaluate((el) => el.offsetHeight);
  const review = panel.getByRole("figure");
  await expect(review).toContainText("Armando Farr");
  for (const [name, destination] of [
    ["Cody Underwood", "/work/bluegrass-damage-appraisal"],
    ["Verified client", "www.upwork.com"],
    ["Armando Farr", "/work/ai-support-platform"],
  ]) {
    await page.clock.fastForward(8000);
    await expect(review).toContainText(name);
    expect(await review.getByRole("link").getAttribute("href")).toContain(destination);
    expect(await panel.evaluate((el) => el.offsetHeight)).toBe(height);
  }
  await panel.getByRole("button", { name: "Pause reviews" }).click();
  await page.clock.fastForward(9000);
  await expect(review).toContainText("Armando Farr");
  await panel.getByRole("button", { name: "Show review by Cody Underwood" }).click();
  await expect(review).toContainText("Cody Underwood");
});

test("headline entrance and scroll reveals run once, with finite animations", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    const state = window as typeof window & { brandAnimations: string[]; brandReveals: number };
    state.brandAnimations = []; state.brandReveals = 0;
    document.addEventListener("animationstart", (event) => state.brandAnimations.push(event.animationName), true);
    const animate = Element.prototype.animate;
    Element.prototype.animate = function (...args) {
      if (this.classList.contains("work-card")) state.brandReveals++;
      return animate.apply(this, args);
    };
  });
  await page.goto("/");
  await expect.poll(() => page.evaluate(() => (window as typeof window & { brandAnimations: string[] }).brandAnimations.filter((name) => name === "headline-in").length)).toBe(3);
  const cards = page.locator(".work-card");
  await expect(cards.first()).toHaveClass(/reveal-pending/);
  await cards.first().scrollIntoViewIfNeeded();
  await expect.poll(() => cards.first().evaluate((element) => Number(getComputedStyle(element).opacity))).toBe(1);
  await expect.poll(() => page.evaluate(() => (window as typeof window & { brandReveals: number }).brandReveals)).toBe(3);
  const count = await page.evaluate(() => (window as typeof window & { brandReveals: number }).brandReveals);
  await page.evaluate(() => scrollTo(0, 0));
  await cards.first().scrollIntoViewIfNeeded();
  expect(await page.evaluate(() => (window as typeof window & { brandReveals: number }).brandReveals)).toBe(count);
  expect(await page.evaluate(() => document.getAnimations().every((animation) => animation.effect?.getTiming().iterations !== Infinity))).toBe(true);
});

test("reduced-motion visitors see all content without entrance or scroll animations", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Play reviews" })).toBeVisible();
  await expect(page.locator(".reveal-pending")).toHaveCount(0);
  expect(await page.locator(".hero-line > span").first().evaluate((element) => getComputedStyle(element).animationName)).toBe("none");
  await page.locator(".work-card").first().scrollIntoViewIfNeeded();
  expect(await page.locator(".work-card").first().evaluate((element) => getComputedStyle(element).opacity)).toBe("1");
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test("changing motion preference and focusing a hidden section never leave content invisible", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect.poll(() => page.locator(".reveal-pending").count()).toBeGreaterThan(0);
  const cta = page.locator("main").getByRole("link", { name: "Tell us about your project", exact: true });
  await cta.focus();
  expect(await cta.evaluate((element) => {
    for (let node: Element | null = element; node; node = node.parentElement) if (node.classList.contains("reveal-pending")) return false;
    return true;
  })).toBe(true);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".reveal-pending")).toHaveCount(0);
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false, reducedMotion: "reduce" });
  test("server-rendered content stays readable without waiting for offscreen images", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.locator("h1")).toHaveText(TAGLINE);
    await expect(page.locator(".work-card").first()).toBeVisible();
    await expect(page.locator(".reveal-pending")).toHaveCount(0);
  });
});

test("content stays readable when IntersectionObserver is unavailable", async ({ page }) => {
  await page.addInitScript(() => { Reflect.deleteProperty(window, "IntersectionObserver"); });
  await page.goto("/");
  await expect(page.locator(".reveal-pending")).toHaveCount(0);
  await expect(page.locator(".work-card").first()).toBeVisible();
});

test("mobile navigation supports Escape and keeps the Backscroll catalog reachable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const button = page.getByRole("button", { name: "Open menu" });
  await button.click();
  await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await button.click();
  await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "Tools", exact: true }).click();
  await expect(page).toHaveURL(/\/tools$/);
  await expect(page.locator("#backscroll h2")).toHaveText("Backscroll");
  await expect(page.locator(".corner")).toHaveCount(0);
});
