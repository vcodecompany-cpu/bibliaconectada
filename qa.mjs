import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const [playwrightPath, executablePath] = process.argv.slice(2);
const { chromium } = createRequire(import.meta.url)(playwrightPath);
const root = fileURLToPath(new URL('.', import.meta.url));
const output = resolve(root, 'qa-local');
const site = 'https://biblia-conectada.test';
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const sizes = [320, 360, 375, 390, 414, 430, 768, 1024, 1440, 1920];
const browser = await chromium.launch({ executablePath, headless: true });
await mkdir(output, { recursive: true });
const report = [];

try {
  for (const width of sizes) {
    const page = await browser.newPage({ viewport: { width, height: width <= 430 ? 844 : 980 }, reducedMotion: 'reduce', hasTouch: width <= 430 });
    const faults = [];
    page.on('pageerror', error => faults.push(error.message));
    page.on('console', message => {
      if (message.type() === 'error') faults.push(message.text());
    });
    await page.route('**/*', async route => {
      const request = new URL(route.request().url());
      if (request.origin !== site) {
        faults.push(request.href);
        return route.abort();
      }
      const file = request.pathname === '/' ? 'index.html' : request.pathname.slice(1);
      try {
        const body = await readFile(new URL(file, import.meta.url));
        return route.fulfill({ body, contentType: types[extname(file)] });
      } catch {
        faults.push(file);
        return route.fulfill({ status: 404 });
      }
    });
    await page.addInitScript(() => {
      window.audit = { lcp: null, cls: 0 };
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) window.audit.lcp = entry.startTime;
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.audit.cls += entry.value;
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto(site, { waitUntil: 'networkidle' });
    assert.equal(await page.locator('h1').count(), 1);
    assert.equal(await page.locator('main > section').count() + await page.locator('footer').count(), 12);
    assert(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth), `Overflow a ${width}px`);
    const complete = await page.locator('.complete').boundingBox();
    const essential = await page.locator('.essential').boundingBox();
    assert(width < 640 ? complete.y < essential.y : essential.x < complete.x);
    assert.equal(await page.locator('[data-checkout]:disabled').count(), 2);
    const cta = page.getByRole('link', { name: /quero entender a bíblia/i });
    assert((await cta.boundingBox()).height >= 44);
    if ([390, 768, 1440].includes(width)) {
      await page.screenshot({ path: resolve(output, `hero-${width}.png`) });
      for (const image of await page.locator('img').all()) {
        await image.evaluate(node => { node.loading = 'eager'; });
        await image.evaluate(node => node.decode());
      }
      await page.screenshot({ path: resolve(output, `pagina-${width}.png`), fullPage: true });
    }
    const metrics = await page.evaluate(() => window.audit);
    await cta.click();
    assert.equal(new URL(page.url()).hash, '#planos');
    await page.locator('summary').first().focus();
    await page.keyboard.press('Enter');
    assert(await page.locator('details').first().evaluate(node => node.open));
    const next = page.getByRole('button', { name: 'Próxima página' });
    await next.click();
    await page.waitForFunction(() => document.querySelector('#gallery-count').textContent === '2 de 6');
    await page.locator('.slides').focus();
    await page.keyboard.press('End');
    await page.waitForFunction(() => document.querySelector('#gallery-count').textContent === '6 de 6');
    await page.getByRole('link', { name: /Abrir imagem ampliada: Geografia/ }).click();
    assert.equal(new URL(page.url()).pathname, '/assets/geografia.webp');
    assert.deepEqual(faults, [], `Erros a ${width}px`);
    report.push({ width, ...metrics, consoleErrors: 0 });
    await page.close();
  }
  console.log(JSON.stringify(report, null, 2));
  await writeFile(resolve(output, 'resultado.json'), JSON.stringify(report, null, 2));
} finally {
  await browser.close();
}
