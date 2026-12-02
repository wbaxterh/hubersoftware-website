import { chromium } from '@playwright/test';
import { readFile } from 'node:fs/promises';

// Use the site's own locally hosted fonts, without adding a production image dependency.
const preview = new URL(process.argv[2] || 'http://127.0.0.1:4323');
if (preview.protocol !== 'http:' || !['127.0.0.1', 'localhost'].includes(preview.hostname)) throw new Error('Use a loopback preview server.');
const svg = await readFile('public/og.svg', 'utf8');
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
  await page.goto(preview.href);
  const fonts = await page.evaluate(async () => {
    await document.fonts.ready;
    const rules = [];
    for (const sheet of Array.from(document.styleSheets)) {
      for (const rule of Array.from(sheet.cssRules)) {
        if (rule.type !== CSSRule.FONT_FACE_RULE) continue;
        rules.push(rule.cssText.replace(/url\((["']?)(.*?)\1\)/g, (_, _quote, path) => `url("${new URL(path, sheet.href || location.href).href}")`));
      }
    }
    const root = getComputedStyle(document.documentElement);
    return { css: rules.join('\n'), heading: root.getPropertyValue('--font-heading'), body: root.getPropertyValue('--font-body') };
  });
  // A separate document prevents the app's React hydration from replacing the card.
  const card = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const url = `${preview.origin}/__brand-card-preview`;
  await card.route(url, (route) => route.fulfill({
    contentType: 'text/html',
    body: `<!doctype html><html><head><style>${fonts.css}\n:root{--font-heading:${fonts.heading};--font-body:${fonts.body}}body{margin:0;padding:0;width:1200px;height:630px;overflow:hidden;background:#1d2d3d}svg{display:block}</style></head><body>${svg}</body></html>`,
  }));
  await card.goto(url);
  await card.evaluate(() => document.fonts.ready);
  await card.screenshot({ path: 'public/og.png' });
  console.log('Rendered public/og.png with the existing brand fonts, colors and approved tagline.');
} finally { await browser.close(); }
