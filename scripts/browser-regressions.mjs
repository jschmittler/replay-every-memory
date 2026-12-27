import assert from 'node:assert/strict';
import { readdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { sep } from 'node:path';
import { preview } from 'astro';
import { chromium } from 'playwright-core';

const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
const routes = (await readdir('dist', { recursive: true }))
  .filter(file => file.endsWith('.html'))
  .map(file => '/' + file.split(sep).join('/').replace(/index\.html$/, ''));
const widths = [320, 390, 768, 912, 1024, 1440];
const sizes = [16, 24, 32];

async function visit(page, route) {
  const response = await page.goto(route);
  assert.equal(response?.status(), 200, route);
  await page.evaluate(async () => { await document.fonts.ready; });
}

// Measure the rendered text too. A word can cross a grid boundary even if its box fits.
function layoutProblems(size) {
  const root = document.documentElement;
  root.style.fontSize = size + 'px';
  const problems = [];
  if (root.scrollWidth > root.clientWidth) problems.push('horizontal scroll');
  const picker = document.querySelector('#blog-topic');
  if (picker && picker.getBoundingClientRect().height < 44) problems.push('topic picker shorter than 44px');
  for (const link of document.querySelectorAll('.games-intro a')) {
    if (link.getBoundingClientRect().height < 44) problems.push('small target for ' + link.innerText);
  }
  for (const el of document.querySelectorAll('a, button, video[controls], select, h1, h2, h3, h4, p')) {
    if (!el.getClientRects().length || el.matches('.skip-link')) continue;
    const { left, right } = el.getBoundingClientRect();
    if (left < -1 || right > root.clientWidth + 1) problems.push(el.outerHTML.slice(0, 100));
  }
  function lines(selector) {
    const el = document.querySelector(selector);
    if (!el) return [];
    const range = document.createRange();
    range.selectNodeContents(el);
    return [...range.getClientRects()];
  }
  for (const [a, b] of [
    ['.project-art-status', '.project-window-bottom > span'],
    ['.games-cinema-content p', '.cinema-caption'],
    ['.notebook-guide h2', '.notebook-tools label'],
  ]) {
    const other = lines(b);
    if (lines(a).some(x => other.some(y =>
      Math.min(x.right, y.right) - Math.max(x.left, y.left) > 1 &&
      Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top) > 1
    ))) problems.push(a + ' overlaps ' + b);
  }
  return problems;
}

async function checkPunctuation(page) {
  // A font can claim to contain a character while drawing no visible glyph.
  const missing = await page.evaluate(() => {
    const canvas = document.createElement('canvas').getContext('2d');
    canvas.font = '32px ' + getComputedStyle(document.body).fontFamily;
    return [...'©·–—'].filter(symbol => {
      const metrics = canvas.measureText(symbol);
      return metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent <= 0;
    });
  });
  assert.deepEqual(missing, [], 'Invisible punctuation in the body font');
}

async function checkPages(page) {
  for (const route of routes) {
    await visit(page, route);
    assert.equal(await page.locator('main h1').count(), 1, route);
    if (route === '/') await checkPunctuation(page);
    const status = { '/': '.project-art-status span:last-child', '/games/': '.development-status' }[route];
    if (status) assert.equal((await page.locator(status).textContent()).trim(), 'In development', route);
    await page.addScriptTag({ path: axe });
    for (const width of widths) {
      await page.setViewportSize({ width, height: 850 });
      for (const size of sizes) {
        const issues = await page.evaluate(layoutProblems, size);
        assert.deepEqual(issues, [], route + ' at ' + width + 'px with ' + size + 'px text');
        if (size === 16 && (width === 390 || width === 1440)) {
          const violations = await page.evaluate(async () => {
            const results = await window.axe.run(document, { resultTypes: ['violations'] });
            return results.violations.map(v => [v.id, v.nodes.map(n => n.target)]);
          });
          assert.deepEqual(violations, [], 'axe on ' + route + ' at ' + width + 'px');
        }
      }
    }
  }
  console.log(routes.length, 'pages,', routes.length * widths.length * sizes.length, 'layouts,',
    routes.length * 2, 'axe scans passed.');
}

async function checkSkipLink(page, route) {
  await visit(page, route);
  await page.keyboard.press('Tab');
  const visible = await page.locator('.skip-link').evaluate(link => {
    const r = link.getBoundingClientRect();
    return link.matches(':focus-visible') && r.top >= 0 && r.left >= 0 &&
      r.bottom <= innerHeight && r.right <= innerWidth && document.elementFromPoint(r.x + 10, r.y + 10) === link;
  });
  assert(visible, route + ' skip link must be visible on focus');
  await page.keyboard.press('Enter');
  await page.locator('main:focus').waitFor();
}

async function checkTimeline(page) {
  const picker = page.getByRole('combobox', { name: 'Explore a topic' });
  const posts = page.locator('[data-blog-category]');
  const all = await posts.count();
  const matching = await page.locator('[data-blog-category="Animation"]').count();
  assert(matching > 0 && matching < all);
  async function checkState(tab, path, value, count) {
    await tab.waitForURL(path);
    await tab.waitForFunction(topic => document.querySelector('#blog-topic')?.value === topic, value);
    assert.equal(await tab.locator('[data-blog-category]:visible').count(), count);
    assert.equal(await tab.getByRole('status').innerText(), count + ' production ' + (count === 1 ? 'note' : 'notes'));
    if (path.includes('#')) {
      const month = tab.locator('[data-blog-month]:target');
      await month.waitFor();
      assert(await month.evaluate(el => el.getBoundingClientRect().top < innerHeight && el.getBoundingClientRect().bottom > 0));
    }
  }
  await picker.selectOption('Animation');
  const filtered = () => checkState(page, '/blog/?topic=Animation', 'Animation', matching);
  await filtered();
  const months = await page.locator('[data-blog-month]').evaluateAll(nodes => nodes.map(n => '/blog/#' + n.id));
  const links = page.locator('[data-blog-month-link]');
  assert.deepEqual(await links.evaluateAll(nodes => nodes.map(n => n.getAttribute('href'))), [months[0], ...months]);
  for (const link of await links.all()) {
    const target = await link.getAttribute('href');
    for (const options of [{ modifiers: ['ControlOrMeta'] }, { button: 'middle' }]) {
      const [tab] = await Promise.all([page.context().waitForEvent('page'), link.click(options)]);
      await checkState(tab, target, '', all);
      await tab.close();
      await filtered();
    }
    await link.press('Enter');
    await checkState(page, target, '', all);
    await page.locator('[data-blog-month]:target:focus').waitFor();
    await page.goBack();
    await filtered();
    await page.goForward();
    await checkState(page, target, '', all);
    await page.goBack();
    await filtered();
  }
}

async function checkViewer(page) {
  await visit(page, '/media/');
  await page.evaluate(() => { document.documentElement.style.fontSize = '32px'; });
  await page.locator('[data-filter="Artwork"]').click();
  const opener = page.locator('[data-view-artwork]:visible').first();
  await opener.focus();
  for (const key of ['Enter', 'Escape', 'Enter']) await page.keyboard.press(key);
  await page.getByRole('dialog').waitFor();
  await page.locator('.viewer-close:focus').waitFor();
  const fits = await page.locator('dialog img').evaluate(async img => {
    await img.decode();
    const dialog = img.closest('dialog');
    const r = img.getBoundingClientRect();
    const close = dialog.querySelector('button').getBoundingClientRect();
    return r.height > 0 && r.top < innerHeight && r.bottom > 0 &&
      close.top >= 0 && close.bottom <= innerHeight && dialog.scrollWidth <= dialog.clientWidth;
  });
  assert(fits, 'Artwork must remain visible after immediate reopening');
  await page.keyboard.press('Escape');
  assert(await opener.evaluate(el => el.matches(':focus')), 'Escape should restore the artwork button');
}

const server = await preview({ server: { host: '127.0.0.1', port: 0, open: false }, logLevel: 'error' });
let browser;
try {
  const origin = 'http://127.0.0.1:' + server.server.address().port;
  browser = await chromium.launch({
    ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }),
    chromiumSandbox: true,
  });
  const context = await browser.newContext({
    baseURL: origin, reducedMotion: 'reduce', serviceWorkers: 'block', acceptDownloads: false,
  });
  context.setDefaultTimeout(10000);
  const errors = [];
  context.on('page', page => page.on('pageerror', error => errors.push(error.message)));
  context.on('response', res => { if (res.status() >= 400) errors.push([res.status(), res.url()]); });
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin === origin) return route.continue();
    errors.push('Unexpected external request to ' + url.origin);
    return route.abort();
  });
  const page = await context.newPage();
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 850 });
    await checkSkipLink(page, '/games/');
    await checkSkipLink(page, '/blog/');
    await checkTimeline(page);
  }
  await page.setViewportSize({ width: 568, height: 320 });
  await checkViewer(page);
  console.log('Skip links, filtered history, separate tabs and artwork reopening passed.');
  await checkPages(page);
  assert.deepEqual(errors, [], 'Unexpected browser or network errors');
} finally {
  try { await browser?.close(); } finally { await server.stop(); }
}
