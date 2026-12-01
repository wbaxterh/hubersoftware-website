import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('built tools catalog includes Backscroll with accurate beta/free/Pro disclosures and crawlable links', async () => {
  const html = await readFile('.next/server/app/tools.html', 'utf8');
  assert.ok(html.includes('id="backscroll"'));
  for (const name of ['Backscroll', 'Helio', 'The Trick Book', 'PDF Merger', 'NDA Signing']) assert.ok(html.includes(name));
  for (const href of ['https://backscroll.hubersoftware.com/', 'https://backscroll.hubersoftware.com/install.html']) assert.ok(html.includes(`href="${href}"`));
  for (const copy of ['PUBLIC BETA', '1,000 messages per export', 'paid Pro', 'not a Chrome Web Store listing', 'Discord account risk']) assert.ok(html.includes(copy));
  assert.ok(!html.includes('github.com/wbaxterh/backscroll'), 'Do not expose a private repository as a download or open-source tool.');
  const image = await readFile('public/work/backscroll.webp');
  assert.equal(image.subarray(0, 4).toString(), 'RIFF'); assert.equal(image.subarray(8, 12).toString(), 'WEBP');
});

test('tools metadata and collection schema identify this page and the real publisher', async () => {
  const html = await readFile('.next/server/app/tools.html', 'utf8');
  assert.ok(html.includes('rel="canonical" href="https://hubersoftware.com/tools"'));
  assert.ok(html.includes('property="og:url" content="https://hubersoftware.com/tools"'));
  assert.ok(html.includes('property="og:title" content="Tools &amp; Products: Backscroll, Helio and More"'));
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
  const collection = blocks.find((block) => block['@type'] === 'CollectionPage');
  assert.equal(collection.url, 'https://hubersoftware.com/tools');
  assert.equal(collection.publisher['@id'], 'https://hubersoftware.com/#organization');
  assert.equal(collection.mainEntity.numberOfItems, 3);
  assert.equal(collection.mainEntity.itemListElement[0].item.url, 'https://backscroll.hubersoftware.com/');
  for (const block of blocks) assert.ok(!/"(?:aggregateRating|review)"\s*:/.test(JSON.stringify(block)));
});
