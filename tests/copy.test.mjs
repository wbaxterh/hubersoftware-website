import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sharp from 'sharp';

const built = (route) => readFile(`.next/server/app/${route || 'index'}.html`, 'utf8');
const text = (html) => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const routes = ['', 'about', 'services', 'work', 'work/helio', 'work/trick-book', 'work/bluegrass-damage-appraisal', 'work/ai-support-platform', 'tools', 'tools/pdf-merger', 'contact', 'nda-sign', 'sign/nda', 'sign/helio-nda', 'privacy', 'terms'];

test('site-wide copy drops stale product facts, profile totals and blanket guarantees', async () => {
  const stale = /3,800|86 jobs|740\+|Top Rated Plus|100% job success|beta program open|nine function calling|next release puts|every platform engagement|No file size limitations|100% secure and private|No signup, no email capture|Send and book a call|The Trick Book/;
  for (const route of routes) {
    const html = await built(route);
    assert.ok(!stale.test(html), `Stale copy on /${route}`);
    // Invite screens resolve search parameters client-side inside Suspense.
    if (!route.startsWith('sign/')) assert.equal((html.match(/<h1\b/g) || []).length, 1, `One page heading on /${route}`);
  }
  const discovery = await readFile('.next/server/app/llms.txt.body', 'utf8');
  assert.ok(!stale.test(discovery));
  for (const fact of ['HLink', 'HView', '8,294', '3-month trial', 'illustrative data']) assert.ok(discovery.includes(fact), fact);
});

test('Helio listings pair HView and HLink with a visible demo disclosure', async () => {
  for (const route of ['', 'work', 'tools', 'work/helio']) {
    const html = await built(route);
    const preview = route === '' || route === 'work' ? 'helio-card.webp' : 'helio-preview.webp';
    for (const copy of ['HLink', 'HView', 'Illustrative data', preview]) assert.ok(html.includes(copy), `${copy} on /${route}`);
    assert.ok(!html.includes('/work/helio.webp'), `Old image on /${route}`);
  }
  const html = await built('work/helio');
  for (const copy of ['Plant overview', 'Machine detail', 'Ask Helio', 'private cellular', 'read-only', '3-month trial']) assert.ok(text(html).includes(copy), copy);
  for (const name of ['overview', 'machine', 'assistant']) {
    const image = `/work/helio-hview-${name}.webp`;
    assert.ok(html.includes(`href="${image}"`), `Full-size link: ${image}`);
    const metadata = await sharp(`public${image}`).metadata();
    assert.equal(metadata.format, 'webp');
    assert.equal(metadata.width, 2000); assert.equal(metadata.height, 948);
  }
});

test('TrickBook product facts agree across catalog, homepage and case study', async () => {
  for (const route of ['', 'work', 'tools', 'work/trick-book']) {
    const copy = text(await built(route));
    for (const fact of ['TrickBook', '8,294', 'Kaori', 'App Store', 'Google Play']) assert.ok(copy.includes(fact), `${fact} on /${route}`);
  }
});

test('tool descriptions reflect server processing and contact does not claim to book a call', async () => {
  const tools = text(await built('tools'));
  assert.ok(tools.includes('NDA signing asks for signer details'));
  const pdf = text(await built('tools/pdf-merger'));
  assert.ok(pdf.includes('upload them to the merge service'));
  assert.ok(pdf.includes('Large uploads may exceed service limits'));
  const contact = text(await built('contact'));
  assert.ok(contact.includes('Send message'));
  assert.ok(!contact.includes('Same business day'));
  for (const route of ['tools/pdf-merger', 'nda-sign']) {
    const html = await built(route);
    assert.ok(html.includes(`rel="canonical" href="https://hubersoftware.com/${route}"`));
  }
});

test('copy review preserves the legal documents and quoted client wording', async () => {
  // Normalize line endings for Windows/Linux, but do not normalize legal wording.
  const legal = {
    'src/components/nda/mutual-nda-text.tsx': '1d7e5f7bbf22ff6719394008bcebc7b67fcaca6879475fe19bb18a8a1360e068',
    'src/app/privacy/page.tsx': 'cbde2d903b734481f32bcff61fc717f50d287047d80d3d9a089efd5e5dc11b6b',
    'src/app/terms/page.tsx': 'd3efadb4df568717ea9f04a814da75c1a1e88b668da7c9948e2b12b7ce69db09',
  };
  for (const [path, expected] of Object.entries(legal)) {
    const source = (await readFile(path, 'utf8')).replaceAll('\r\n', '\n');
    assert.equal(createHash('sha256').update(source).digest('hex'), expected, path);
  }
  const bluegrass = text(await built('work/bluegrass-damage-appraisal'));
  assert.ok(bluegrass.includes('Communication was generally clear throughout the project.'));
  const ai = text(await built('work/ai-support-platform'));
  assert.ok(ai.includes('Wes is a highly engaged and sharp developer who proactively analyzes systems and naturally looks for optimizations.'));
});
