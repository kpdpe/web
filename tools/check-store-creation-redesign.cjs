// Isolated browser regression: every API call is mocked; no DEV records or orders are created.
const { chromium } = require('C:/Users/Joe/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const output = path.resolve('artifacts/store-creation-redesign');
fs.mkdirSync(output, { recursive: true });
const image = fs.readFileSync('public/assets/store/default-product.png');
const product = {
  template_id: 'shirt', category_id: 'shirts', name: 'Community T-Shirt', description: 'A shirt for our community.',
  image_url: 'https://catalog.example/shirt.png', availability: 'available', unavailable_reason: '',
  placement: 'front', minimum_width: 1, minimum_height: 1,
  variants: [{ variant_id: 'navy-m', name: 'Navy / M', size: 'M', color: 'Navy',
    production_cost: { amount: 12, currency: 'USD', estimated: true, retrieved_at: '2026-12-03T00:00:00Z' } },
    { variant_id: 'navy-l', name: 'Navy / L', size: 'L', color: 'Navy', production_cost: { amount: 13, currency: 'USD', estimated: true, retrieved_at: '' } }],
};

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1080 } });
    await context.addInitScript(() => localStorage.setItem('currentUser', JSON.stringify({
      username: 'Isolated UI Test', token: 'isolated-test-token', accountId: 'test-org', organizationId: 'test-org',
      accountType: 'organization', statusOfAccount: 'active', expiresIn: 3600, timeIssue: new Date().toISOString(),
    })));
    const calls = [];
    await context.route('**/*', async route => {
      const request = route.request();
      const url = new URL(request.url());
      if (url.hostname === '127.0.0.1' && !url.pathname.startsWith('/dev-api')) return route.continue();
      if (url.hostname === 'catalog.example') return route.fulfill({ status: 200, contentType: 'image/png', body: image });
      const submitted = request.method() === 'POST' ? request.postDataJSON() : null;
      calls.push({ path: url.pathname, method: request.method(), body: submitted });
      let body = {};
      if (url.pathname.endsWith('/catalog')) body = { products: [product,
        { ...product, template_id: 'mug', category_id: 'mugs', name: 'Coffee Mug' },
        { ...product, template_id: 'blanket', category_id: 'blankets', name: 'Travel Blanket' },
        { ...product, template_id: 'unsupported', name: 'Embroidered Cap', availability: 'unsupported' },
      ], categories: [
        { category_id: 'shirts', parent_id: '', name: 'T-Shirts', description: 'Classic shirts', image_url: product.image_url, enabled: true, featured: true, display_order: 1 },
        { category_id: 'mugs', parent_id: '', name: 'Mugs', description: 'Drinkware', image_url: product.image_url, enabled: true, featured: true, display_order: 2 },
        { category_id: 'blankets', parent_id: '', name: 'Blankets', description: 'Cozy merchandise', image_url: product.image_url, enabled: true, featured: false, display_order: 3 },
      ], stale: false };
      else if (url.pathname.endsWith('/catalog/shirt')) body = product;
      else if (url.pathname.endsWith('/storeitemattributes')) body = [];
      else if (url.pathname.endsWith('/artwork')) body = { artwork_id: 'a'.repeat(64), width: 1000, height: 1000 };
      else if (url.pathname.endsWith('/previews')) body = { preview_id: 'b'.repeat(64), status: 'processing', images: [], poll_after_seconds: 10 };
      else if (url.pathname.includes('/previews/')) body = { preview_id: 'b'.repeat(64), status: 'generated', images: ['https://catalog.example/generated.png'], poll_after_seconds: 10 };
      else if (url.pathname.endsWith('/pricing')) body = { quote_id: 'quote-fixture', currency: 'USD', selling_price: submitted.selling_price,
        platform_fee: 1, processing_fee: 1, payer_cover_available: false, expires_at: new Date(Date.now() + 900000).toISOString(),
        variants: submitted.variant_ids.map((id, index) => ({ variant_id: id, fulfillment_cost: 12 + index, shipping_cost: 5, estimated_proceeds: submitted.selling_price - 19 - index })) };
      else if (url.pathname.endsWith('/print-on-demand-drafts')) body = { status: 'draft', storefront_item_id: 'private-draft-test' };
      else if (url.pathname.endsWith('/print-on-demand-publication')) body = { status: request.method() === 'POST' ? 'published' : 'not_started', storefront_item_id: 'private-draft-test' };
      else if (url.pathname.endsWith('/storeitems/private-draft-test')) body = { storefront_item_id: 'private-draft-test', name: product.name,
        description: product.description, price: 35, image_url: 'https://catalog.example/generated.png', require_shipping_address: true,
        print_on_demand: { variants: { printful: '700' }, options: { 'Navy / L': { printful: '700' }, 'Navy / M': { printful: '701' } } },
        has_attributes: true, storefront_item_attributes: [{ name: 'Product Option', fields: [{ label: 'Navy / L', available: true }, { label: 'Navy / M', available: true }] }] };
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
    });
    const page = await context.newPage();
    page.setDefaultTimeout(30000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('http://127.0.0.1:4328/store/test-store/item/add');
    await page.getByRole('heading', { name: '1. Fulfillment Type' }).waitFor();
    assert.equal(await page.locator('.store-editor-section h3').first().innerText(), '1. Fulfillment Type');
    assert.equal(await page.getByRole('radio', { name: /On-hand Inventory/ }).getAttribute('aria-checked'), 'true');
    await page.locator('input[formcontrolname="name"]').fill('Inventory fundraiser shirt');
    await page.locator('textarea[formcontrolname="description"]').fill('Ready for local supporters.');
    await page.screenshot({ path: path.join(output, 'inventory-desktop.png'), fullPage: true });
    await page.getByRole('radio', { name: /Print on Demand/ }).click();
    await page.getByRole('heading', { name: 'Popular Product Categories' }).waitFor();
    assert.equal(await page.locator('input[formcontrolname="name"]').count(), 0);
    await page.screenshot({ path: path.join(output, 'categories-desktop.png'), fullPage: true });
    const search = page.getByRole('textbox', { name: 'Search products or categories' });
    await search.fill('blanket');
    await page.getByRole('button', { name: /Travel Blanket Select Product/ }).waitFor();
    await search.fill('no matching merchandise');
    await page.getByText("We couldn't find products matching your search.").waitFor();
    await page.getByRole('button', { name: /Clear Search$/ }).click();
    await page.getByRole('button', { name: /Browse All Categories$/ }).click();
    await page.getByRole('button', { name: /Blankets Cozy/ }).waitFor();
    await page.getByRole('button', { name: /T-Shirts Classic/ }).click();
    await page.getByRole('button', { name: /Community T-Shirt Select Product/ }).waitFor();
    await page.screenshot({ path: path.join(output, 'products-desktop.png'), fullPage: true });
    await page.getByRole('button', { name: /Community T-Shirt Select Product/ }).click();
    await page.getByRole('heading', { name: '4. Customize Your Product' }).waitFor();
    assert.equal(await page.locator('input[formcontrolname="name"]').inputValue(), product.name);
    await page.getByRole('button', { name: /Navy \/ M$/ }).click();
    await page.getByRole('button', { name: /Navy \/ L$/ }).click();
    await page.locator('app-store-pod-publisher input[type=file]').setInputFiles({ name: 'artwork.png', mimeType: 'image/png', buffer: image });
    await page.getByRole('button', { name: /Generate Product Preview$/ }).click();
    await page.getByText('Generating your product images. This can take a few minutes.').waitFor();
    await page.getByRole('button', { name: /Check Preview Status$/ }).click();
    await page.getByRole('heading', { name: 'Choose Your Storefront Image' }).waitFor();
    await page.getByRole('heading', { name: 'Pricing estimate per item' }).waitFor();
    await page.locator('input[formcontrolname="price"]').click();
    await page.locator('input[formcontrolname="price"]').press('Control+A');
    await page.locator('input[formcontrolname="price"]').fill('35');
    await page.locator('input[formcontrolname="price"]').press('Tab');
    await page.getByRole('textbox', { name: 'Estimate US state' }).fill('CA');
    await page.getByRole('textbox', { name: 'Estimate ZIP code' }).fill('90001');
    await page.getByRole('button', { name: /Calculate Proceeds$/ }).click();
    await page.getByRole('columnheader', { name: 'Estimated proceeds' }).waitFor();
    await page.screenshot({ path: path.join(output, 'customization-pricing-desktop.png'), fullPage: true });
    await page.getByRole('radio', { name: /On-hand Inventory/ }).click();
        await page.waitForFunction(() => document.querySelector('input[formcontrolname="name"]')?.value === 'Inventory fundraiser shirt');
    await page.getByRole('radio', { name: /Print on Demand/ }).click();
    await page.waitForFunction(name => document.querySelector('input[formcontrolname="name"]')?.value === name, product.name).catch(async error => {
      console.log(await page.evaluate(() => {
        const component = window.ng?.getComponent(document.querySelector('app-store-item-edit-page'));
        return { pod: component?.podEnabled(), busy: component?.podPublisher?.busy(), form: component?.storeForm?.getRawValue(),
          radios: [...document.querySelectorAll('[role=radio]')].map(el => ({ text: el.textContent, checked: el.getAttribute('aria-checked') })) };
      })); throw error;
    });
    assert.equal(await page.locator('input[formcontrolname="name"]').inputValue(), product.name);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: path.join(output, 'customization-pricing-mobile.png'), fullPage: true });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.getByRole('button', { name: /Change Product$/ }).click();
    await page.getByRole('button', { name: /Back to Categories$/ }).click();
    await page.screenshot({ path: path.join(output, 'categories-mobile.png'), fullPage: true });
    await page.getByRole('radio', { name: /On-hand Inventory/ }).click();
    await page.screenshot({ path: path.join(output, 'inventory-mobile.png'), fullPage: true });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    assert.deepEqual(errors, []);
    await page.getByRole('radio', { name: /Print on Demand/ }).click();
    await page.waitForFunction(() => document.querySelector('[role=radio][aria-checked=true]')?.textContent?.includes('Print on Demand'));
    await page.getByRole('heading', { name: 'Pricing estimate per item' }).waitFor();
    await page.locator('.store-editor-actionbar button').last().click();
    await page.getByText('Your merchandise is published. GiveAnywhere manages fulfillment.').waitFor().catch(async error => {
      console.log({ alerts: await page.locator('[role=alert], [role=status]').allTextContents(), calls: calls.map(({path, method}) => ({path, method})), errors });
      console.log(await page.evaluate(() => { const c = window.ng?.getComponent(document.querySelector('app-store-item-edit-page')); return {
        pod: c?.podEnabled(), loaded: c?.loaded(), preview: c?.previewUrl(), form: c?.storeForm?.getRawValue(),
        canPublish: c?.podPublisher?.canPublish(), message: c?.podPublisher?.error(), status: c?.podPublisher?.status(), busy: c?.podPublisher?.busy() }; }));
      throw error;
    });
    const published = calls.find(call => call.method === 'POST' && call.path.endsWith('/print-on-demand-publication'));
    assert.ok(published, 'Full flow submits publication');
    assert.deepEqual(published.body.variant_ids, ['navy-l', 'navy-m']);
    assert.equal(published.body.preview_id, 'b'.repeat(64));
    assert.equal(published.body.quote_id, 'quote-fixture');
    assert.equal(published.body.postal_code, '90001');
    const draftRequest = calls.find(call => call.method === 'POST' && call.path.endsWith('/print-on-demand-drafts'));
    assert.equal(draftRequest.body.preview_id, 'b'.repeat(64));
    const quoteRequest = calls.find(call => call.path.endsWith('/pricing'));
    assert.equal(quoteRequest.body.selling_price, 35);
    assert.deepEqual(errors, []);
    fs.writeFileSync(path.join(output, 'results.json'), JSON.stringify({ passed: true, errors, calls: calls.map(({path, method}) => ({path, method})), note: 'Complete mocked multioption preview, quote and publishing flow; no live provider mutations or payments.' }, null, 2));
    console.log('Store creation browser checks passed; screenshots saved to ' + output);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
