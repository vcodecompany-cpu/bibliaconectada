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
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' };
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
    assert.equal(await page.locator('main > section').count(), 9);
    assert.equal(await page.locator('footer').count(), 1);
    assert(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth), `Overflow a ${width}px`);
    const complete = await page.locator('.complete').boundingBox();
    const essential = await page.locator('.essential').boundingBox();
    assert(width < 640 ? complete.y < essential.y : complete.x < essential.x, `Complete must appear first at ${width}px`);
    assert.equal(await page.locator('[data-checkout]:disabled').count(), 2);
    assert.equal(await page.locator('main > section').count(), 9);
    assert.equal(await page.locator('.plan.complete').count(), 1);
    assert.equal(await page.locator('.product-list li').count(), 5);
    assert.equal(await page.locator('.faq-questions details').count(), 9);
    assert.equal(await page.locator('.audience-fit-list li').count(), 5);
    assert.match(await page.locator('.faq-questions').innerText(), /Quando recebo o acesso/);
    assert.equal(await page.locator('.refund-guarantee').count(), 1);
    assert.equal(await page.locator('.testimonials-grid .testimonial').count(), 6);
    assert.equal(await page.locator('.testimonials-grid .testimonial figcaption').count(), 6);
    assert.equal(await page.locator('.testimonial-rating[aria-label="5 de 5 estrelas"]').count(), 6);
    assert.equal(await page.locator('.testimonial-rating[aria-label="4 de 5 estrelas"]').count(), 0);
    assert.equal(await page.locator('.testimonial-rating[aria-label="3 de 5 estrelas"]').count(), 0);
    assert.match(await page.locator('.refund-guarantee').innerText(), /Garantia de 30 dias/);
    assert.equal(await page.locator('.plan.complete h3').innerText(), 'Guia Completo');
    assert.equal(await page.locator('.plan.essential h3').innerText(), 'Guia Essencial');
    assert.equal(await page.locator('.plan.essential').count(), 1);
    assert.equal(await page.locator('.plan.complete .guide-feature-included').count(), 7);
    assert.equal(await page.locator('.plan.essential .guide-feature-included').count(), 4);
    assert.equal(await page.locator('.plan.essential .guide-feature-locked').count(), 3);
    assert.equal(await page.locator('.plan.complete .guide-feature-locked').count(), 0);
    assert.equal(await page.locator('.bonus-grid .bonus').count(), 3);
    assert.equal(await page.locator('.bonus-gift').count(), 1);
    assert.equal(await page.locator('.comparison').count(), 0);
    assert.equal(await page.locator('.plan.complete').count(), 1);
    assert.equal(await page.locator('.plan.essential').count(), 1);
    assert.equal(await page.locator('.slides .slide').count(), 6);
    assert.deepEqual(await page.locator('#amostras .slide > a').evaluateAll(links =>
      links.map(link => link.getAttribute('href'))), [
      'assets/preview-v21-metodo-3-conexoes.webp',
      'assets/preview-v21-genesis.webp',
      'assets/preview-v21-mateus.webp',
      'assets/preview-v21-promessa-genealogia.webp',
      'assets/preview-v21-origens-familias.webp',
      'assets/preview-v21-salmos.webp',
    ]);
    assert(!/\b(?:89|108|132)\s+páginas\b/i.test(await page.locator('main').innerText()), 'Page counts must not appear in sales copy');
    assert.equal(await page.locator('.hero-product-image').count(), 1);
    assert.equal(await page.locator('.demo-gallery .slide img').count(), 6);
    assert.equal(await page.locator('.plan.complete .plan-art img').count(), 1);
    assert.equal(await page.locator('.plan.essential .plan-art img').count(), 1);
    assert.equal(await page.locator('.bonus-grid .bonus-art img').count(), 3);
    assert.equal(await page.locator('.hero-product-image').count(), 1);
    const cta = page.locator('.hero').getByRole('link', { name: /quero conhecer os guias/i });
    assert((await cta.boundingBox()).height >= 52);
    const hero = await page.locator('.hero-product-image').boundingBox();
    const headline = await page.locator('.hero h1').boundingBox();
    assert(headline.y + headline.height <= hero.y, `Headline must precede visual at ${width}px`);
    assert(await page.locator('.hero-product-image').evaluate(async image => {
      await image.decode();
      return image.naturalWidth > 0 && Math.abs(image.naturalWidth / image.naturalHeight - 1.5) < 0.01
        && image.currentSrc.endsWith('/mockup-hero-biblia-conectada-768.webp')
        && image.fetchPriority === 'high' && image.loading !== 'lazy';
    }));
    for (const bonus of await page.locator('.bonus-mockup').all()) {
      assert.match(await bonus.getAttribute('srcset'), /-768\.webp 768w, .*?-1536\.webp 1536w$/);
      assert.equal(await bonus.getAttribute('loading'), 'lazy');
    }
    await page.screenshot({ path: resolve(output, `refino-hero-${width}.png`) });
    if ([390, 768, 1440].includes(width)) {
      await page.screenshot({ path: resolve(output, `hero-${width}.png`) });
      for (const image of await page.locator('img[src]').all()) {
        await image.evaluate(node => { node.loading = 'eager'; });
        await image.evaluate(node => node.decode());
      }
      await page.screenshot({ path: resolve(output, `pagina-${width}.png`), fullPage: true });
    }
    const metrics = await page.evaluate(() => ({
      ...window.audit,
      heroArt: Math.round(document.querySelector('.hero-product-image').getBoundingClientRect().width),
      heroCTA: Math.round(document.querySelector('.hero .button').getBoundingClientRect().top),
    }));
    const header = page.locator('.mast');
    const initialHeader = await header.boundingBox();
    if (width <= 430) {
      assert(initialHeader.height <= 45, `Faixa promocional alta demais a ${width}px`);



    }
    assert.equal(await header.locator('.offer-cta').count(), 1);
    const scrollChecks = await page.evaluate(() => {
      const banner = document.querySelector('.mast');
      const end = document.documentElement.scrollHeight - innerHeight;
      return [.25, .5, .75, 1, .75, .5, .25, 0].map(progress => {
        window.scrollTo({ top: end * progress, behavior: 'instant' });
        const bounds = banner.getBoundingClientRect();
        return { top: bounds.top, height: bounds.height };
      });
    });
    for (const bounds of scrollChecks) {
      assert.equal(bounds.top, 0);
      assert.equal(bounds.height, initialHeader.height);
    }
    await cta.click();
    assert.equal(new URL(page.url()).hash, '#planos');
    const plans = await page.locator('#planos').boundingBox();
    assert(plans.y >= initialHeader.height, `Âncora sob a barra a ${width}px`);
    if ([390, 768, 1440].includes(width)) {
      await page.screenshot({ path: resolve(output, `barra-sticky-planos-${width}.png`) });
    }
    await page.locator('summary').first().focus();
    await page.keyboard.press('Enter');
    assert(await page.locator('details').first().evaluate(node => node.open));
    const next = page.getByRole('button', { name: 'Próxima página' });
    const paired = false; // one focused sample at every breakpoint in the centered hero
    assert.equal(await page.locator('#gallery-count').textContent(), paired ? '1–2 de 6' : '1 de 6');
    if ([390, 768, 1440].includes(width)) {
      await page.locator('.demo-gallery').evaluate(node => node.scrollIntoView({ block: 'center' }));
      await page.screenshot({ path: resolve(output, `demonstrativo-${width}.png`) });
    }
    if (width === 390) {
      await page.locator('.slides').evaluate(node => window.scrollBy(0, node.getBoundingClientRect().top - 120));
      const session = await page.context().newCDPSession(page);
      await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 335, y: 240 }] });
      for (let x = 307; x >= 55; x -= 28) {
        await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: 240 }] });
      }
      await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await page.waitForFunction(() => document.querySelector('#gallery-count').textContent === '2 de 6');
      await session.detach();
      await page.locator('.slides').press('Home');
      await page.waitForFunction(() => document.querySelector('#gallery-count').textContent === '1 de 6');
    }
    await next.click();
    await page.waitForFunction(label => document.querySelector('#gallery-count').textContent === label, paired ? '2–3 de 6' : '2 de 6');
    await page.locator('.slides').focus();
    await page.keyboard.press('End');
    await page.waitForFunction(label => document.querySelector('#gallery-count').textContent === label, paired ? '5–6 de 6' : '6 de 6');
    assert.equal(await next.getAttribute('aria-disabled'), 'true');
    const sampleLink = page.getByRole('link', { name: 'Abrir imagem ampliada: Salmos' });
    await sampleLink.click();
    const preview = page.getByRole('dialog');
    assert(await preview.isVisible());
    assert.match(await preview.locator('img').getAttribute('src'), /\/assets\/preview-v21-salmos\.webp$/);
    assert.equal(await preview.locator('img').evaluate(async image => {
      await image.decode();
      return image.naturalWidth;
    }), 1440);
    await preview.getByRole('button', { name: 'Ampliar' }).click();
    assert.equal(await preview.getByRole('button', { name: 'Ajustar à tela' }).getAttribute('aria-pressed'), 'true');
    await page.keyboard.press('Escape');
    assert.equal(await preview.isVisible(), false);
    assert(await sampleLink.evaluate(link => document.activeElement === link));
    assert.deepEqual(faults, [], `Erros a ${width}px`);
    report.push({ width, ...metrics, consoleErrors: 0 });
    await page.close();
  }
  const campaignPage = await browser.newPage();
  await campaignPage.route('**/*', async route => {
    const url = new URL(route.request().url());
    assert.equal(url.origin, site);
    const file = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
    let body = await readFile(new URL(file, import.meta.url));
    if (file === 'checkout-config.js') {
      body = body.toString().replace("essencial: '', completo: ''",
        "essencial: 'https://checkout.test/essencial?utm_source=original', completo: 'https://checkout.test/completo'");
    }
    await route.fulfill({ body, contentType: types[extname(file)] });
  });
  await campaignPage.clock.install({ time: new Date('2026-12-03T23:59:00-03:00') });
  await campaignPage.goto(site + '/?utm_source=campanha&utm_campaign=lancamento&email=omitido');
  const essentialLink = campaignPage.getByRole('link', { name: 'QUERO O GUIA ESSENCIAL' });
  const completeLink = campaignPage.getByRole('link', { name: 'QUERO O GUIA COMPLETO' });
  assert.equal(await essentialLink.getAttribute('href'), 'https://checkout.test/essencial?utm_source=original&utm_campaign=lancamento');
  assert.equal(await completeLink.getAttribute('href'), 'https://checkout.test/completo?utm_source=campanha&utm_campaign=lancamento');
  const banner = campaignPage.locator('.offer-message strong');
  assert.equal(await banner.textContent(), 'OFERTA RELÂMPAGO — APROVEITE HOJE');
  await campaignPage.clock.fastForward(61_000);
  assert.equal(await banner.textContent(), 'OFERTA RELÂMPAGO — APROVEITE HOJE');
  await campaignPage.reload();
  assert.equal(await banner.textContent(), 'OFERTA RELÂMPAGO — APROVEITE HOJE');
  await campaignPage.close();
  console.log(JSON.stringify(report, null, 2));
  await writeFile(resolve(output, 'resultado.json'), JSON.stringify(report, null, 2));
} finally {
  await browser.close();
}
