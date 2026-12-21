const { chromium } = require(process.argv[2] || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const base = 'http://127.0.0.1:3098';

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  await context.route('**/sv05.bcse-vju.com/**', route => route.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const report = { checks: [], errors };
  const check = (name, condition) => { assert.ok(condition, name); report.checks.push(name); };
  const goto = async route => {
    await page.goto(base + route, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
  };
  const textTree = selector => page.locator(selector).evaluate(el => [...el.querySelectorAll('h1,h2,h3,h4,p,li,a,button')].map(node => node.textContent.replace(/\s+/g,' ').trim()));
  await goto('/');
  const originalText = await textTree('main');
  const originalLinks = await page.locator('main a').evaluateAll(links => links.map(a => a.getAttribute('href')));
  await goto('/preview-v4/');
  check('Home: all 12 original sections', await page.locator('.sv08-content > section').count() === 12);
  check('Home: exact original headings, paragraphs, lists and control labels', JSON.stringify(await textTree('.sv08-content')) === JSON.stringify(originalText));
  check('Home: original link destinations preserved', JSON.stringify(await page.locator('.sv08-content a').evaluateAll(links => links.map(a => a.getAttribute('href')))) === JSON.stringify(originalLinks));
  await page.screenshot({ path: path.join(__dirname, 'v4-desktop.png'), fullPage: true });
  await page.locator('.sv08-content > section').nth(4).screenshot({ path: path.join(__dirname, 'v4-curriculum-home.png') });
  await page.getByRole('button', { name: 'Giao diện cũ', exact: true }).click();
  check('Before/after switch works', await page.locator('html').getAttribute('data-sv08-preview') === 'original');
  await page.getByRole('button', { name: 'Giao diện mới', exact: true }).click();
  await page.getByRole('button', { name: 'Toggle theme', exact: true }).filter({ visible: true }).first().click();
  await page.screenshot({ path: path.join(__dirname, 'v4-light.png'), fullPage: true });
  for (const width of [1440, 1280, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    check(`Home: no page overflow at ${width}px`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: path.join(__dirname, 'v4-mobile.png'), fullPage: true });
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await page.locator('nav a[href="/curriculum/"]').last().waitFor({ state: 'visible' });
  check('Mobile menu opens', await page.locator('nav a[href="/curriculum/"]').last().isVisible());
  await page.locator('nav a[href="/curriculum/"]').last().click();
  await page.waitForURL('**/preview-v4/curriculum/');
  await page.waitForLoadState('networkidle');
  check('Original navigation keeps ordinary clicks in preview', page.url().endsWith('/preview-v4/curriculum/'));
  check('152-credit original diagram rendered', await page.locator('.cflow152 .cf-board').count() === 1);
  check('Curriculum: no mobile page overflow', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.screenshot({ path: path.join(__dirname, 'v4-flow152.png'), fullPage: true });
  await page.getByRole('button', { name: /135/ }).click();
  await page.locator('.cflow .cf-board').waitFor();
  check('135-credit original diagram rendered', await page.locator('.cflow .cf-board').count() === 1);
  await page.screenshot({ path: path.join(__dirname, 'v4-flow135.png'), fullPage: true });
  await page.evaluate(() => { window.print = () => { window.__printCalled = true; window.dispatchEvent(new Event('afterprint')); }; });
  await page.locator('.cf-tool').filter({ hasText: /In|PDF/ }).click();
  check('Original print action and cleanup execute', await page.evaluate(() => window.__printCalled && !document.body.classList.contains('cflow-printing')));
  for (const route of ['research', 'facilities', 'faculty', 'services', 'contact']) {
    await goto(`/preview-v4/${route}/`);
    check(`${route}: page renders`, await page.locator('.sv08-content').innerText().then(t => t.length > 100));
    await page.setViewportSize({ width: 390, height: 844 });
    check(`${route}: no mobile page overflow`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.setViewportSize({ width: 1440, height: 1000 });
  }
  check('No uncaught browser errors', errors.length === 0);
  fs.writeFileSync(path.join(__dirname, 'v4-verification.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
  await browser.close();
})().catch(error => { console.error(error); process.exit(1); });
