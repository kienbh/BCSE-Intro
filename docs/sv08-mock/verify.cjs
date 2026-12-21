// Run with: node verify.cjs <path-to-playwright-package>
const { chromium } = require(process.argv[2] || 'playwright');
const path = require('node:path');
(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto('http://127.0.0.1:8088/docs/sv08-mock/', { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(__dirname, 'desktop.png'), fullPage: true });
    if (!(await page.evaluate(() => [...document.images].every(i => i.complete && i.naturalWidth > 0)))) throw Error('Image failed to load');
    await page.getByRole('button', { name: 'Chuyển sang giao diện tối' }).click();
    if (await page.locator('html').getAttribute('data-theme') !== 'dark') throw Error('Theme did not switch');
    await page.screenshot({ path: path.join(__dirname, 'dark.png'), fullPage: true });
    await page.getByRole('button', { name: 'Chuyển sang giao diện sáng' }).click();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole('button', { name: /Menu/ }).click();
    if (!(await page.locator('#nav').isVisible())) throw Error('Mobile menu did not open');
    await page.keyboard.press('Escape');
    if (await page.locator('#nav').isVisible()) throw Error('Mobile menu did not close');
    await page.locator('summary').nth(1).click();
    if (!(await page.locator('details').nth(1).evaluate(el => el.open))) throw Error('Disclosure failed');
    await page.screenshot({ path: path.join(__dirname, 'mobile.png'), fullPage: true });
    for (const width of [320, 390, 768, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw Error('Horizontal overflow: ' + width);
    }
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    await page.keyboard.press('Tab');
    if (await page.evaluate(() => document.activeElement?.className) !== 'skip') throw Error('Skip link not first keyboard target');
    if (errors.length) throw Error(errors.join('\n'));
    console.log('PASS: images, theme, mobile menu + Escape, disclosures, 320/390/768/1280px reflow, keyboard skip link; no page errors.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
