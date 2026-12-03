const fs = require('fs');
const path = require('path');
const http = require('http');
const runtime = 'C:/Users/Joe/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/';
const { chromium } = require(runtime + 'playwright');
const esbuild = require(path.resolve('node_modules/.pnpm/esbuild@0.28.2/node_modules/esbuild'));
const output = path.resolve('artifacts/poster-validation');
const fixture = `
import '@angular/compiler';
import { registerLicense } from '@syncfusion/ej2-base';
import { environment } from './src/environments/environment';
registerLicense(environment.syncfusionLicenseKey);
import { bootstrapApplication } from '@angular/platform-browser';
import { signal, provideZonelessChangeDetection } from '@angular/core';
import { of, throwError } from 'rxjs';
import { PosterEditorComponent } from './src/app/shared/poster/poster-editor.component';
import { AuthSessionService } from './src/app/core/auth/auth-session.service';
import { ApiClientService } from './src/app/core/api/api-client.service';
import { CampaignService } from './src/app/features/campaign/campaign.service';
import { EventService } from './src/app/features/event/event.service';
import { ClassService } from './src/app/features/class/class.service';
import { StoreService } from './src/app/features/store/store.service';
import { RaffleService } from './src/app/features/raffle/raffle.service';
import { AuctionService } from './src/app/features/auction/auction.service';
import { AssetDownloadService } from './src/app/shared/downloads/asset-download.service';
const session = signal({ organizationId: 'one', accountId: 'one', accountType: 'organization' });
const source = { organization_id: 'one', name: 'Community Computer Class', description: 'Build digital skills and connect with your neighbors.', tiny_url_code: 'fixture-class', image_url: '/assets/fixture.png', start_date: '2026-10-25T17:00:00Z', schedule: { recurrence_rule: 'FREQ=WEEKLY;INTERVAL=2;COUNT=6' }, max_capacity: 30, price: 20 };
const calls = { reads: 0, downloads: 0, failure: '' };
window.fixtureState = { session, source, calls };
bootstrapApplication(PosterEditorComponent, { providers: [
  provideZonelessChangeDetection(),
  { provide: AuthSessionService, useValue: { session } },
  { provide: ApiClientService, useValue: { get: () => { calls.reads++; return of({ display_name: 'Community Organization', geo_info: { time_zone_name: 'America/Los_Angeles' } }); } } },
  { provide: CampaignService, useValue: {} }, { provide: EventService, useValue: {} },
  { provide: StoreService, useValue: {} }, { provide: RaffleService, useValue: {} }, { provide: AuctionService, useValue: {} },
  { provide: ClassService, useValue: { getOrganizationClassDetails: () => { calls.reads++; return calls.failure ? throwError(() => new Error(calls.failure)) : of(source); } } },
  { provide: AssetDownloadService, useValue: { save: () => calls.downloads++ } },
]}).then(ref => { ref.components[0].instance.channel = 'workshop'; ref.components[0].instance.channelId = 'class-1'; window.posterEditor = ref.components[0].instance; ref.components[0].instance.open(); });
`;
(async () => {
  await esbuild.build({ stdin: { contents: fixture, resolveDir: process.cwd(), loader: 'ts' }, bundle: true, format: 'iife', outfile: path.join(output, 'editor-fixture.js'), tsconfigRaw: { compilerOptions: { experimentalDecorators: true, useDefineForClassFields: false } }, plugins: [{ name: 'angular-external-templates-for-test', setup(build) {
    build.onLoad({ filter: /poster-editor\.component\.ts$/ }, args => {
      let contents = fs.readFileSync(args.path, 'utf8');
      contents = contents.replace(/templateUrl:\s*'([^']+)'/, (_, file) => 'template: ' + JSON.stringify(fs.readFileSync(path.resolve(path.dirname(args.path), file), 'utf8')));
      contents = contents.replace(/styleUrl:\s*'[^']+'/, 'styles: []');
      return { contents, loader: 'ts', resolveDir: path.dirname(args.path) };
    });
  } }] });
  const sharp = require(runtime + 'sharp');
  const image = await sharp({ create: { width: 800, height: 400, channels: 3, background: '#e1eadb' } }).png().toBuffer();
  const server = http.createServer((req, res) => {
    if (req.url.startsWith('/media/')) { const file = path.resolve('dist/NewWeb/browser', '.' + req.url); if (file.startsWith(path.resolve('dist/NewWeb/browser/media') + path.sep) && fs.existsSync(file)) { res.end(fs.readFileSync(file)); } else { res.statusCode = 404; res.end(); } }
    else if (req.url === '/fixture.js') { res.setHeader('Content-Type','application/javascript'); res.end(fs.readFileSync(path.join(output, 'editor-fixture.js'))); }
    else if (req.url === '/assets/fixture.png') { res.setHeader('Content-Type','image/png'); res.end(image); }
    else if (req.url === '/platform.css') { res.setHeader('Content-Type','text/css'); res.end(fs.readFileSync('src/platform-ui.css')); }
    else if (req.url === '/theme.css') { res.setHeader('Content-Type','text/css'); res.end(fs.readFileSync(path.join('dist/NewWeb/browser', fs.readdirSync('dist/NewWeb/browser').find(name => /^styles.*\.css$/.test(name))))); }
    else { res.setHeader('Content-Type','text/html'); res.end('<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/theme.css"><link rel="stylesheet" href="/platform.css"></head><body><app-poster-editor></app-poster-editor><script src="/fixture.js"></script></body></html>'); }
  });
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const page = await browser.newPage(); const errors = [];
  page.on('pageerror', error => { errors.push(String(error)); console.log(String(error)); });
  page.on('console', message => { if (message.type() === 'error') console.log(message.text()); });
  try {
    await page.goto(`http://127.0.0.1:${server.address().port}`);
    await page.waitForFunction(() => !!window.posterEditor?.preview(), null, { timeout: 30000 }).catch(async error => { console.log(await page.evaluate(() => ({ text: document.body.innerText, error: window.posterEditor?.error(), loading: window.posterEditor?.loading(), rendering: window.posterEditor?.rendering() }))); throw error; });
    for (const [label,width,height] of [['desktop',1440,1000],['tablet',768,1024],['mobile',390,844]]) {
      await page.setViewportSize({width,height});
      await page.waitForTimeout(300);
      await page.screenshot({ path: path.join(output, `editor-${label}.png`), fullPage: true });
      const dialogBox = await page.locator('.poster-editor-dialog.e-dialog').boundingBox();
      if (!dialogBox || dialogBox.height < 300) throw new Error('Dialog content collapsed at ' + label);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 2);
      if (overflow) throw new Error('Horizontal overflow at ' + label);
    }
    await page.locator('.poster-editor-controls > label').filter({ hasText: 'Format' }).locator('.e-input-group-icon').click();
    await page.locator('.e-popup-open .e-list-item').last().scrollIntoViewIfNeeded();
    if (!await page.locator('.e-popup-open .e-list-item').last().isVisible()) throw new Error('Last format option is unreachable');
    await page.locator('.e-popup-open .e-list-item').last().click();
    await page.waitForFunction(() => !window.posterEditor.rendering());
    await page.locator('.e-dlg-content').evaluate(element => element.scrollTop = element.scrollHeight);
    await page.screenshot({ path: path.join(output, 'editor-mobile-bottom.png'), fullPage: true });
    if (!await page.getByRole('button', { name: 'Download Poster', exact: true }).isVisible()) throw new Error('Download action is unreachable');
    await page.evaluate(() => { window.posterEditor.document.title = 'Poster-only headline'; window.posterEditor.changed(); });
    await page.waitForFunction(() => !window.posterEditor.rendering());
    const isolation = await page.evaluate(() => ({ source: window.fixtureState.source.name, reads: window.fixtureState.calls.reads }));
    if (isolation.source !== 'Community Computer Class' || isolation.reads !== 2) throw new Error('Editing changed source data or refetched channel');
    await page.evaluate(() => window.posterEditor.ngOnChanges({ recommendation: { currentValue: { image_url: '/assets/fixture.png' }, previousValue: {}, firstChange: false } }));
    if (!await page.evaluate(() => window.posterEditor.opened() && window.posterEditor.document.title === 'Poster-only headline')) throw new Error('Recommendation update discarded poster edits');
    await page.evaluate(() => window.posterEditor.reset());
    await page.waitForFunction(() => !window.posterEditor.rendering());
    await page.evaluate(() => Promise.all([window.posterEditor.download(), window.posterEditor.download()]));
    if (await page.evaluate(() => window.fixtureState.calls.downloads) !== 1) throw new Error('Duplicate download');
    await page.evaluate(() => window.fixtureState.session.set({ organizationId: 'two', accountId: 'two', accountType: 'organization' }));
    await page.waitForFunction(() => !window.posterEditor.opened() && !window.posterEditor.preview());
    await page.evaluate(async () => {
      const editor = window.posterEditor;
      for (const failure of ['Network interrupted', 'Unauthorized request']) {
        window.fixtureState.calls.failure = failure;
        await editor.open();
        if (editor.loading() || editor.error() !== failure) throw new Error('Load failure did not settle safely');
      }
      window.fixtureState.calls.failure = '';
      window.fixtureState.session.set({ organizationId: 'one', accountId: 'one', accountType: 'organization' });
    });
    await page.waitForFunction(() => !window.posterEditor.opened());
    await page.evaluate(() => window.posterEditor.open());
    await page.waitForFunction(() => !!window.posterEditor.preview());
    await page.evaluate(() => {
      window.posterEditor.selectImage({ filesData: [{ rawFile: new File(['invalid'], 'file.svg', { type: 'image/svg+xml' }) }] });
      if (!window.posterEditor.error().includes('PNG, JPEG, or WebP')) throw new Error('Unsupported image not rejected');
    });
    if (errors.length) throw new Error(errors.join('\n'));
    fs.writeFileSync(path.join(output,'editor-results.json'),JSON.stringify({ viewports: ['desktop','tablet','mobile'], noOverflow: true, posterOnlyEdits: true, recommendationUpdatePreservesEdits: true, noRefetchOnEdits: true, duplicateExportPrevented: true, tenantSwitchClearsEditor: true, networkAndUnauthorizedFailuresHandled: true, unsupportedImageRejected: true, errors },null,2));
    console.log('PASS editor viewport, isolation, reset, duplicate export and tenant-switch checks');
  } finally { await browser.close(); server.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
