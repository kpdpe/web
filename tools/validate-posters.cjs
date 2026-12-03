const fs = require('fs');
const path = require('path');
const http = require('http');
const runtime = 'C:/Users/Joe/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/';
const { chromium } = require(runtime + 'playwright');
const esbuild = require(path.resolve('node_modules/.pnpm/esbuild@0.28.2/node_modules/esbuild'));
const output = path.resolve('artifacts/poster-validation');
fs.mkdirSync(output, { recursive: true });
esbuild.buildSync({ stdin: { contents: `import { PosterRenderer } from './src/app/shared/poster/poster-renderer'; import { createPoster, DEFAULT_POSTER_SETTINGS, POSTER_FORMATS } from './src/app/shared/poster/poster-model'; window.posterTest = { PosterRenderer, createPoster, DEFAULT_POSTER_SETTINGS, POSTER_FORMATS };`, resolveDir: process.cwd(), loader: 'ts' }, bundle: true, format: 'iife', outfile: path.join(output, 'bundle.js') });
const server = http.createServer((req, res) => {
  const name = req.url.split('?')[0];
  let file;
  if (name === '/bundle.js') file = path.join(output, 'bundle.js');
  if (name === '/jsQR.js') file = path.join(output, 'jsQR.js');
  if (name === '/pdf.mjs') file = runtime + 'pdfjs-dist/build/pdf.mjs';
  if (name === '/pdf.worker.mjs') file = runtime + 'pdfjs-dist/build/pdf.worker.mjs';
  if (file) { res.setHeader('Content-Type', 'application/javascript'); res.end(fs.readFileSync(file)); }
  else { res.setHeader('Content-Type', 'text/html'); res.end('<!doctype html><html><body><script src="/bundle.js"></script><script src="/jsQR.js"></script></body></html>'); }
});
(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(String(error)));
  await page.goto(`http://127.0.0.1:${server.address().port}`);
  const results = [];
  try {
    for (const channel of ['campaign', 'event', 'store', 'raffle', 'auction', 'workshop']) {
      for (const style of ['photo', 'minimal', 'color']) {
        for (const format of ['letter', 'a4', 'portrait', 'square', 'story']) {
          const result = await page.evaluate(async ({ channel, style, format }) => {
            const { PosterRenderer, createPoster, DEFAULT_POSTER_SETTINGS, POSTER_FORMATS } = window.posterTest;
            const source = { organization_id: 'fixture-org', name: { campaign: 'Open doors to a brighter future', event: 'An evening for our community', store: 'Shop with purpose', raffle: 'Enter for a chance to make a difference', auction: 'Bid for a better tomorrow', workshop: 'Community Computer Class' }[channel], description: 'Join your neighbors in supporting practical programs that bring opportunity, connection, and care to our community.', tiny_url_code: 'poster-test-' + channel, start_date: '2026-10-25T17:00:00Z', schedule_summary: 'Every 2 weeks · 6 sessions', capacity: 30, location: 'Community Center', prize_name: 'Community gift basket', item_name: 'Local artist collection' };
            const doc = createPoster(channel, channel + '-id', 'fixture-org', source, { display_name: 'Sample Community Organization', geo_info: { time_zone_name: 'America/Los_Angeles' }, primary_color: '#215f4a' });
            // Deliberate test artwork, never an AI generation request or a live channel mutation.
            const art = document.createElement('canvas'); art.width = 960; art.height = 360;
            const a = art.getContext('2d'); a.fillStyle = '#e4efdd'; a.fillRect(0,0,960,360);
            a.fillStyle = '#619881'; a.beginPath(); a.arc(270,180,120,0,Math.PI*2); a.fill();
            a.fillStyle = '#e2a54c'; a.fillRect(530,65,210,230);
            doc.image = art.toDataURL();
            const settings = { ...DEFAULT_POSTER_SETTINGS, style, format, showImage: style !== 'minimal', inkSaver: style !== 'color' };
            const renderer = new PosterRenderer();
            const start = performance.now();
            const { canvas, warnings } = await renderer.render(doc, settings);
            const renderedMs = performance.now() - start;
            const startExport = performance.now();
            const blob = await renderer.export(canvas, settings);
            const exportMs = performance.now() - startExport;
            const bytes = new Uint8Array(await blob.arrayBuffer());
            let validationCanvas = canvas;
            let pages = null, points = null;
            if (format === 'letter' || format === 'a4') {
              const pdfjs = await import('/pdf.mjs'); pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.mjs';
              const pdf = await pdfjs.getDocument({ data: bytes.slice() }).promise;
              pages = pdf.numPages;
              const pdfPage = await pdf.getPage(1); const viewport = pdfPage.getViewport({ scale: 2 });
              points = pdfPage.view.slice(2);
              validationCanvas = document.createElement('canvas'); validationCanvas.width = Math.ceil(viewport.width); validationCanvas.height = Math.ceil(viewport.height);
              await pdfPage.render({ canvasContext: validationCanvas.getContext('2d'), viewport }).promise;
              await pdf.destroy();
            }
            const pixels = validationCanvas.getContext('2d').getImageData(0,0,validationCanvas.width,validationCanvas.height);
            const decoded = window.jsQR(pixels.data, pixels.width, pixels.height);
            if (decoded?.data !== doc.url) throw new Error('Exported QR mismatch: ' + channel + '/' + style + '/' + format);
            const expected = POSTER_FORMATS[format];
            if (canvas.width !== expected.width || canvas.height !== expected.height) throw new Error('Wrong pixel dimensions');
            if (pages !== null && pages !== 1) throw new Error('Not a single-page PDF');
            if (points && expected.mm.some((mm, index) => Math.abs(points[index] - mm * 72 / 25.4) > .1)) throw new Error('Wrong PDF dimensions');
            if (style === 'minimal') for (let i=0;i<pixels.data.length;i+=4) if (pixels.data[i] !== pixels.data[i+1] || pixels.data[i] !== pixels.data[i+2]) throw new Error('Color detected in monochrome export');
            const base64 = await new Promise(resolve => { const reader = new FileReader(); reader.onload = () => resolve(String(reader.result).split(',')[1]); reader.readAsDataURL(blob); });
            renderer.clear();
            return { channel, style, format, width: canvas.width, height: canvas.height, pages, points, qr: decoded.data, renderedMs, exportMs, warnings, base64, preview: validationCanvas.toDataURL().split(',')[1] };
          }, { channel, style, format });
          const stem = `${channel}-${style}-${format}`;
          fs.writeFileSync(path.join(output, stem + (['letter','a4'].includes(format) ? '.pdf' : '.png')), Buffer.from(result.base64,'base64'));
          if (['letter','a4'].includes(format)) fs.writeFileSync(path.join(output, stem + '-render.png'), Buffer.from(result.preview,'base64'));
          delete result.base64; delete result.preview; results.push(result);
          console.log(`PASS ${stem}`);
        }
      }
    }
    const targeted = await page.evaluate(async () => {
      const { PosterRenderer, createPoster, DEFAULT_POSTER_SETTINGS } = window.posterTest;
      const renderer = new PosterRenderer();
      const doc = createPoster('workshop', 'fixture', 'one', { organization_id: 'one', name: 'Error checks', tiny_url_code: 'fixture-errors' }, {});
      const settings = { ...DEFAULT_POSTER_SETTINGS, showImage: false };
      const passed = [];
      let failed = false;
      try { await renderer.render({ ...doc, description: 'long '.repeat(5000) }, settings); } catch { failed = true; }
      if (!failed) throw new Error('Long text was not rejected'); passed.push('long-text-no-clipping');
      const draft = await renderer.render({ ...doc, published: false, url: '' }, settings);
      const pixels = draft.canvas.getContext('2d').getImageData(0,0,draft.canvas.width,draft.canvas.height);
      if (window.jsQR(pixels.data,pixels.width,pixels.height)) throw new Error('Draft contains QR'); passed.push('draft-no-qr');
      const noQr = await renderer.render(doc, { ...settings, showQr: false });
      const hidden = noQr.canvas.getContext('2d').getImageData(0,0,noQr.canvas.width,noQr.canvas.height);
      if (window.jsQR(hidden.data,hidden.width,hidden.height)) throw new Error('Hidden QR exists'); passed.push('show-qr-option');
      const canvas = document.createElement('canvas'); canvas.width=10; canvas.height=10;
      canvas.toBlob = callback => callback(null);
      try { await renderer.export(canvas, { ...settings, format: 'square' }); throw new Error('PNG failure not detected'); } catch (error) { if (!String(error).includes('PNG export failed')) throw error; }
      passed.push('png-failure');
      canvas.toDataURL = () => { throw new Error('simulated export failure'); };
      try { await renderer.export(canvas, settings); throw new Error('PDF failure not detected'); } catch (error) { if (!String(error).includes('simulated export failure')) throw error; }
      passed.push('pdf-failure');
      renderer.qr.set(doc.url, Promise.reject(new Error('simulated QR failure')));
      try { await renderer.render(doc, settings); throw new Error('QR failure not detected'); } catch (error) { if (!String(error).includes('Unable to generate the QR')) throw error; }
      passed.push('qr-failure'); renderer.clear(); return passed;
    });
    fs.writeFileSync(path.join(output, 'results.json'), JSON.stringify({ results, targeted, errors }, null, 2));
    if (errors.length) throw new Error(errors.join('\n'));
  } finally { await browser.close(); server.close(); }
})().catch(error => { console.error(error); server.close(); process.exitCode = 1; });
