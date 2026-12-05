const assert = require('node:assert/strict');
const { chromium } = require(process.env.PORTFOLIO_PLAYWRIGHT || 'playwright-core');
const base = process.env.PORTFOLIO_URL || 'http://127.0.0.1:4321';
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const capture = process.env.PORTFOLIO_CAPTURE;

async function loadImages(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(Array.from(document.images, image => {
      const probe = new Image();
      probe.src = image.currentSrc || image.src;
      return probe.decode();
    }));
  });
}
(async () => {
  const browser = await chromium.launch({ executablePath: chrome, headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text() + ' ' + msg.location().url); });
    page.on('response', res => { if (res.url().startsWith(base) && res.status() >= 400) errors.push(res.status() + ' ' + res.url()); });
    assert.equal((await page.goto(base + '/')).status(), 200);
    await page.waitForFunction(() => !document.querySelector('astro-island[ssr]'));
    await loadImages(page);
    assert.equal(await page.locator('h1 .hero-name').textContent(), 'Tony Romo.');
    assert.equal(await page.locator('.glare-hover').count(), 5);
    assert.equal(await page.locator('.spotlight-card').count(), 2);
    for (const width of [320, 390, 414, 670, 768, 900, 1024, 1440]) {
      await page.setViewportSize({ width, height: 850 });
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Overflow: ' + width);
    }
    const ticket = page.locator('.ticket-details summary');
    await ticket.focus();
    await page.keyboard.press('Space');
    await page.locator('.ticket-details[open] .ticket-msg').waitFor();
    await page.keyboard.press('Enter');
    await page.locator('.ticket-details:not([open])').waitFor();
    await page.locator('.rail a[href="#reservar"]').click();
    await page.waitForFunction(() => location.hash === '#reservar' && document.querySelector('.rail [aria-current]')?.getAttribute('href') === '#reservar');
    assert.equal(await page.locator('a[href^="https"]:not([target="_blank"])').count(), 0);
    const [demo] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link', { name: 'Probar demo' }).click()]);
    await demo.waitForLoadState('domcontentloaded');
    assert.match(demo.url(), /demo-birria/);
    await demo.close();

    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(base + '/');
    await page.locator('.hero-name .split-char').first().waitFor({ state: 'attached' });
    await page.locator('.bits-action').first().hover();
    await page.locator('.bits-action[data-magnet-active]').first().waitFor({ state: 'attached' });
    await page.locator('.ticket').scrollIntoViewIfNeeded();
    await page.locator('.ticket').hover({ position: { x: 22, y: 22 } });
    await page.waitForFunction(() => Number(document.querySelector('.ticket .spotlight-card__light')?.style.opacity) > 0.01);
    await page.locator('.rail a[href="#cotizar"]').click();
    await page.waitForFunction(() => document.querySelector('.rail-progress')?.style.transform.includes('scale'));
    if (capture) {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(base + '/');
      await page.waitForFunction(() => !document.querySelector('astro-island[ssr]'));
      await loadImages(page);
      await page.locator('.portrait img').evaluate(image => image.decode());
      await page.screenshot({ path: capture + '-desktop.jpg', type: 'jpeg', quality: 70 });
      await page.locator('#pedir .shot').scrollIntoViewIfNeeded();
      await page.locator('#pedir .shot img').evaluate(image => image.decode());
      await page.screenshot({ path: capture + '-project.jpg', type: 'jpeg', quality: 70 });
      await page.setViewportSize({ width: 390, height: 850 });
      await page.goto(base + '/');
      await loadImages(page);
      await page.locator('.portrait img').evaluate(image => image.decode());
      await page.screenshot({ path: capture + '-mobile.jpg', type: 'jpeg', quality: 70 });
    }
    assert.equal((await page.goto(base + '/conceptos/')).status(), 200);
    assert.equal(await page.locator('.directions .direction').count(), 7);
    assert.equal((await page.goto(base + '/conceptos/retrato/')).status(), 200);
    assert.deepEqual(errors, []);
    const noJS = await browser.newPage({ javaScriptEnabled: false });
    await noJS.goto(base + '/');
    await noJS.locator('h1 .hero-name').waitFor();
    await noJS.locator('.ticket-details summary').click();
    await noJS.locator('.ticket-details[open] .ticket-msg').waitFor();
    console.log('REACT_BITS_OK: 8 viewports, images, keyboard, chapter navigation, popup, SplitText, SpotlightCard, Magnet, GSAP progress, reduced motion, no JS and archive.');
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });