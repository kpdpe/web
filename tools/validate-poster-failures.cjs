const fs = require('fs');
const path = require('path');
const runtime = 'C:/Users/Joe/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/';
const { chromium } = require(runtime + 'playwright');
const sharp = require(runtime + 'sharp');
(async () => {
  const output = path.resolve('artifacts/poster-validation');
  const image = await sharp({ create: { width: 600, height: 300, channels: 3, background: '#659aaf' } }).png().toBuffer();
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const page = await browser.newPage();
  const errors = []; page.on('pageerror', error => errors.push(String(error)));
  try {
    await page.route('https://poster-fixture.invalid/**', route => route.fulfill(route.request().url().endsWith('/good.png') ?
      { status: 200, contentType: 'image/png', headers: { 'Access-Control-Allow-Origin': '*' }, body: image } :
      { status: 403, headers: { 'Access-Control-Allow-Origin': '*' }, body: 'Expired image fixture' }));
    await page.setContent('<!doctype html><html><body></body></html>');
    await page.addScriptTag({ path: path.join(output, 'bundle.js') });
    const passed = await page.evaluate(async () => {
      const { PosterRenderer, createPoster, DEFAULT_POSTER_SETTINGS } = window.posterTest;
      const doc = createPoster('campaign', 'fixture', 'one', { name: 'A safe poster', tiny_url_code: 'fixture', image_url: 'https://poster-fixture.invalid/expired.png' }, {});
      const settings = { ...DEFAULT_POSTER_SETTINGS, format: 'square' };
      const renderer = new PosterRenderer();
      const passed = [];
      doc.defaultImage = 'https://poster-fixture.invalid/good.png';
      const fallback = await renderer.render(doc, settings);
      if (fallback.warnings.length || !(await renderer.export(fallback.canvas, settings)).size) throw new Error('Expired image fallback failed');
      passed.push('expired-image-uses-default', 'missing-logo', 'missing-optional-fields');
      doc.defaultImage = 'https://poster-fixture.invalid/failed.png';
      const missing = await renderer.render(doc, settings);
      if (!missing.warnings.length || !(await renderer.export(missing.canvas, settings)).size) throw new Error('Missing-image export failed');
      passed.push('all-images-fail-text-only-with-warning');
      doc.image = 'https://poster-fixture.invalid/good.png';
      const color = (await renderer.render(doc, { ...settings, inkSaver: false })).canvas.toDataURL();
      const adjusted = (await renderer.render(doc, { ...settings, grayscale: true, inkSaver: true })).canvas.toDataURL();
      const restored = (await renderer.render(doc, { ...settings, inkSaver: false })).canvas.toDataURL();
      if (color === adjusted || color !== restored) throw new Error('Image adjustments not reversible');
      passed.push('grayscale-and-ink-saver-reversible');
      await renderer.render({ ...doc, title: '<script>window.posterInjection = true</script>' }, settings);
      if (window.posterInjection) throw new Error('Poster text executed');
      passed.push('text-does-not-execute-html');
      let rejected = false;
      try { await renderer.render({ ...doc, title: '' }, settings); } catch { rejected = true; }
      if (!rejected) throw new Error('Empty headline accepted');
      passed.push('empty-headline-actionable-error');
      renderer.clear(); return passed;
    });
    if (errors.length) throw new Error(errors.join('\n'));
    fs.writeFileSync(path.join(output, 'failure-results.json'), JSON.stringify({ passed, errors }, null, 2));
    console.log('PASS ' + passed.join(', '));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });

