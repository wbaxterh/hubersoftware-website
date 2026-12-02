import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const tagline = 'Smart Software for the Age of Intelligence';
const built = (file) => readFile(join('.next/server/app', file), 'utf8');

test('homepage, social metadata, publisher schema and footer use the approved tagline', async () => {
  const html = await built('index.html');
  const title = html.match(/<title>([\s\S]*?)<\/title>/)[1];
  assert.equal(title, `Huber Software | ${tagline}`);
  const heading = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1].replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  assert.equal(heading, tagline);
  assert.ok(html.includes('property="og:title" content="Huber Software | Smart Software for the Age of Intelligence"'));
  assert.ok(html.includes('og.png?v=20261202'));
  assert.ok(!html.toLowerCase().includes('software for teams that are not enterprises yet'));
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
  const organization = blocks.flatMap((block) => block['@graph'] || [block]).find((entity) => entity['@type'] === 'Organization');
  assert.equal(organization.slogan, tagline);
  assert.ok(html.includes('10+'), 'Keep meaningful statistics; only decorative plus marks should disappear.');
  assert.ok(html.includes('href="#main-content"'));
  assert.ok((await built('llms.txt.body')).includes(tagline));
});

test('all rendered pages are free of decorative corner marks and reveal content is visible without JavaScript', async () => {
  async function walk(path) {
    const entries = await readdir(path, { withFileTypes: true });
    return (await Promise.all(entries.map((entry) => entry.isDirectory() ? walk(join(path, entry.name)) : [join(path, entry.name)]))).flat();
  }
  const pages = (await walk('.next/server/app')).filter((path) => path.endsWith('.html'));
  assert.ok(pages.length > 10);
  for (const path of pages) {
    const html = await readFile(path, 'utf8');
    assert.ok(!/class="[^"]*\bcorner\b/.test(html), path);
    assert.ok(!/class="[^"]*\breveal-pending\b/.test(html), `Server HTML must not hide content: ${path}`);
  }
});

test('brand colors are preserved and new decorative motion is finite and reduced-motion aware', async () => {
  const css = await readFile('src/app/globals.css', 'utf8');
  for (const token of ['--color-bg: #f2f2f3', '--color-surface: #e9e9ea', '--color-text: #1d1f20', '--color-accent: #5980a6', '--color-accent-900: #1d2d3d']) assert.ok(css.includes(token));
  assert.ok(css.includes('prefers-reduced-motion: reduce'));
  assert.ok(!css.includes('infinite'));
  assert.ok(!css.includes('.corner'));
  const image = await readFile('public/og.png');
  assert.equal(image.readUInt32BE(16), 1200); assert.equal(image.readUInt32BE(20), 630);
  const svg = await readFile('public/og.svg', 'utf8');
  for (const line of ['Smart Software', 'for the Age of', 'Intelligence']) assert.ok(svg.includes(line));
});
