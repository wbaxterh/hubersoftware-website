import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

function catalogImages(html) {
  return [...html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)].map(([, src]) => {
    const url = new URL(src, 'https://hubersoftware.com');
    return url.searchParams.get('url') || url.pathname;
  });
}

test('built tools catalog includes Backscroll with accurate beta/free/Pro disclosures and crawlable links', async () => {
  const html = await readFile('.next/server/app/tools.html', 'utf8');
  assert.ok(html.includes('id="backscroll"'));
  for (const name of ['Backscroll', 'Helio', 'TrickBook', 'PDF Merger', 'NDA Signing']) assert.ok(html.includes(name));
  for (const href of ['https://backscroll.hubersoftware.com/', 'https://backscroll.hubersoftware.com/install.html']) assert.ok(html.includes(`href="${href}"`));
  for (const copy of ['Public beta', '1,000 messages per export', 'Paid Pro', 'not a Chrome Web Store listing', 'Discord account at risk', 'Analyst skill']) assert.ok(html.includes(copy), copy);
  assert.ok(!html.includes('github.com/wbaxterh/backscroll'), 'Do not expose a private repository as a download or open-source tool.');
  assert.ok(catalogImages(html).includes('/work/backscroll-pigeon.webp'));
  const image = await readFile('public/work/backscroll-pigeon.webp');
  assert.equal(image.subarray(0, 4).toString(), 'RIFF'); assert.equal(image.subarray(8, 12).toString(), 'WEBP');
});

test('ClipTube links to the local trimmer and Windows setup, and public projects have working catalog assets', async () => {
  const html = await readFile('.next/server/app/tools.html', 'utf8');
  const discovery = await readFile('.next/server/app/llms.txt.body', 'utf8');
  for (const href of ['https://cliptube.hubersoftware.com/trim.html', 'https://cliptube.hubersoftware.com/#how', 'https://backscroll.hubersoftware.com/agents.html']) {
    assert.ok(html.includes(`href="${href}"`) && discovery.includes(href), href);
  }
  assert.ok(html.includes('One free export per UTC day'));
  assert.ok(!html.includes('github.com/wbaxterh/youtube-clip-exporter'));
  const images = catalogImages(html);
  for (const slug of ['tide', 'navi-notetaker', 'pokedocs', 'teams2kb', 'kith', 'compact-lint', 'vouched', 'basilisk']) {
    const url = `https://github.com/wbaxterh/${slug}`;
    assert.ok(html.includes(`href="${url}"`) && discovery.includes(url), slug);
    const logo = images.find((path) => path === `/tools/${slug}.svg` || path === `/tools/${slug}.png`);
    assert.ok(logo && (await readFile(`public${logo}`)).length, slug);
  }
});

test('AdSense publisher matches ads.txt and forms, uploads and agreements have no ad placements', async () => {
  const seller = (await readFile('public/ads.txt', 'utf8')).trim().split(', ');
  assert.match(seller[1], /^pub-\d{16}$/);
  const tools = await readFile('.next/server/app/tools.html', 'utf8');
  assert.ok(tools.includes(`name="google-adsense-account" content="ca-${seller[1]}"`));
  assert.equal((tools.match(/<aside[^>]*data-inline-ad/g) || []).length, 2);
  for (const route of ['contact', 'tools/pdf-merger', 'nda-sign', 'sign/nda', 'sign/helio-nda', 'privacy', 'terms']) {
    const html = await readFile(`.next/server/app/${route}.html`, 'utf8');
    assert.doesNotMatch(html, /data-inline-ad|adsbygoogle\.js/, route);
  }
});

test('tools metadata and collection schema identify this page and the real publisher', async () => {
  const html = await readFile('.next/server/app/tools.html', 'utf8');
  assert.ok(html.includes('rel="canonical" href="https://hubersoftware.com/tools"'));
  assert.ok(html.includes('property="og:url" content="https://hubersoftware.com/tools"'));
  assert.ok(html.includes('property="og:title" content="Tools &amp; Open Source: Backscroll, ClipTube and More"'));
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
  const collection = blocks.find((block) => block['@type'] === 'CollectionPage');
  assert.equal(collection.url, 'https://hubersoftware.com/tools');
  assert.equal(collection.publisher['@id'], 'https://hubersoftware.com/#organization');
  const items = collection.mainEntity.itemListElement;
  assert.equal(collection.mainEntity.numberOfItems, items.length);
  assert.equal(new Set(items.map(({ item }) => item.url)).size, 15);
  const sudoku = items.find(({ item }) => item.name === 'Sudoku');
  assert.equal(sudoku.item.url, 'https://sudoku.hubersoftware.com/');
  for (const href of ['https://sudoku.hubersoftware.com/#play', 'https://sudoku.hubersoftware.com/#android', 'https://github.com/wbaxterh/tide/tree/main/examples/sudoku']) {
    assert.ok(html.includes(`href="${href}"`), href);
  }
  assert.ok(!html.includes('github.com/wbaxterh/sudoku-site'));
  const navi = collection.mainEntity.itemListElement.find(({item}) => item.name === 'Navi Notetaker');
  assert.equal(navi.item.url, 'https://hubersoftware.com/tools/navi-notetaker');
  const preview = await readFile('.next/server/app/tools/navi-notetaker.html', 'utf8');
  assert.ok(preview.includes('selected transcript'));
  assert.ok(preview.includes('href="https://github.com/wbaxterh/navi-notetaker"'));
  assert.ok(preview.includes('href="https://wbaxterh.github.io/navi-notetaker/start"'));
  const discovery = await readFile('.next/server/app/llms.txt.body', 'utf8');
  for (const page of [html, preview, discovery]) assert.doesNotMatch(page, /private preview|private testing|topic=navi/i);
  assert.equal(collection.mainEntity.itemListElement[0].item.url, 'https://backscroll.hubersoftware.com/');
  for (const block of blocks) assert.ok(!/"(?:aggregateRating|review)"\s*:/.test(JSON.stringify(block)));
});
