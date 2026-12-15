const fs = require('fs'),
  path = require('path'),
  http = require('http'),
  assert = require('assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root = path.resolve(process.env.WEB_BUILD || 'dist/NewWeb/browser');
assert.ok(fs.existsSync(path.join(root, 'index.html')), 'Build Web2.0 development first');
const server = http.createServer((req, res) => {
  let file = path.resolve(root, '.' + new URL(req.url, 'http://localhost').pathname);
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory())
    file = path.join(root, 'index.html');
  res.setHeader(
    'Content-Type',
    {
      '.js': 'application/javascript',
      '.css': 'text/css',
      '.html': 'text/html',
      '.woff2': 'font/woff2',
    }[path.extname(file)] || 'application/octet-stream',
  );
  fs.createReadStream(file).pipe(res);
});
(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({ headless: true, channel: 'msedge' });
  const page = await browser.newPage({
    serviceWorkers: 'block',
    viewport: { width: 1440, height: 1000 },
  });
  page.setDefaultTimeout(15000);
  const weeklyProbe = process.argv.includes('--weekly');
  const allIntervals = process.argv.includes('--frequencies');
  let intakeFixture;
  let imports = [];
  let records = {},
    writes = [],
    errors = [],
    short = true;
  page.on('pageerror', (e) => errors.push(e.message.slice(0, 150)));
  await page.addInitScript(() =>
    localStorage.setItem(
      'currentUser',
      JSON.stringify({
        accountId: 'synthetic',
        organizationId: 'synthetic',
        accountType: 'organization',
        statusOfAccount: 'active',
        token: 'local-test',
        timeIssue: new Date().toISOString(),
        expiresIn: 3600,
      }),
    ),
  );
  await page.route('**/*', async (r) => {
    const req = r.request(),
      u = new URL(req.url()),
      m = req.method();
    if (u.origin !== origin) {
      if (m !== 'GET') console.log('blocked', u.pathname);
      return r.abort();
    }
    if (!u.pathname.startsWith('/dev-api/')) return m === 'GET' ? r.continue() : r.abort();
    const p = u.pathname.slice(8);
    let data = {};
    if (p.endsWith('/contacts/import')) {
      imports.push(req.postDataJSON());
      data = { import_file_url: 'ref' + imports.length };
    } else if (p.endsWith('/messages'))
      data = imports.length
        ? [
            {
              subject: 'Your uploaded contacts file - success',
              message:
                'Local completion ' +
                (imports.length === 1 ? 18 : 21) +
                '\nImport file: ref' +
                imports.length,
            },
          ]
        : [];
    else if (p.endsWith('/contacts'))
      data = { items: [], page_complete: true, next_cursor: '', examined: 0 };
    else if (p.includes('/groups')) data = [];
    else if (
      (m === 'POST' && p === '/campaign') ||
      (m === 'PUT' && /^\/campaign\/[^/]+$/.test(p))
    ) {
      const b = req.postDataJSON(),
        id = m === 'POST' ? 'local' + (Object.keys(records).length + 1) : p.split('/')[2];
      writes.push({ m, id, b });
      records[id] = {
        ...b.campaign_details,
        qrcode_id: id,
        campaign_id: id,
        account_id: b.account_id,
      };
      data = { campaign_id: id, campaign_url: 'https://example.invalid/' + id };
    } else if (p.endsWith('/campaigns')) data = Object.values(records);
    else if (p.endsWith('/info')) data = short ? { tiny_url_code: 'saved123' } : {};
    else if (p.endsWith('/intakesettings'))
      data = p.includes('/local2/') && intakeFixture ? intakeFixture : {};
    else if (p.startsWith('/campaign/')) data = records[p.split('/')[2]] || {};
    else if (p.endsWith('/profile')) data = { types: [], organization_name: 'Synthetic' };
    // Exercise both response orders, especially when only the tier interval changes.
    const intakeFirst = process.argv.includes('--intake-first');
    if (intakeFixture && (intakeFirst ? p === '/campaign/local2' && m === 'GET'
      : p === '/campaign/local2/intakesettings')) {
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    return r.fulfill({ json: data });
  });
  const button = (name) =>
    page
      .locator('button:visible')
      .filter({ hasText: new RegExp(name, 'i') })
      .last();
  const input = (name) =>
    page
      .locator(
        '[formcontrolname="' +
          name +
          '"] input:visible,[formcontrolname="' +
          name +
          '"] textarea:visible',
      )
      .first();
  async function create(publish) {
    await page.goto(origin + '/campaign/add');
    await page.locator('.campaign-expert-mode-row .e-switch-wrapper').first().click();
    await input('name').fill('Synthetic food drive');
    await input('tagline').fill('Meals for families');
    await input('description').fill('Support food boxes for families in our community.');
    await page.locator('label[for="checkTargetGoal"]').first().click();
    await button(publish ? 'PUBLISH' : 'SAVE DRAFT').click();
  }
  try {
    await create(false);
    await page.waitForURL(origin + '/campaign');
    assert.equal(writes.length, 1);
    assert.equal(writes[0].b.campaign_details.show_campaign, false);
    console.log('draft passed');
    for (short of [true, false]) {
      const posted = page.waitForResponse(
        (r) => r.request().method() === 'POST' && r.url().endsWith('/dev-api/campaign'),
      );
      await create(true);
      await posted;
      const id = short ? 'local2' : 'local3';
      assert.equal(writes.at(-1).id, id);
      const expected = short
        ? 'https://tinyurl.gogiveanywhere.com/saved123'
        : 'https://example.invalid/' + id;
      await page
        .locator('a[href="' + expected + '"]')
        .first()
        .waitFor();
      assert.equal(writes.at(-1).b.campaign_details.show_campaign, true);
      console.log('publish', id, short, 'passed');
    }
    if (weeklyProbe || allIntervals) {
      const labels = {
        onetime: 'one-time',
        weekly: 'weekly',
        'bi-weekly': 'every two weeks',
        '1st and 16th': '1st and 16th',
        monthly: 'monthly',
        annually: 'annually',
      };
      const intervals = Object.keys(labels);
      const cases = allIntervals ? [...intervals.map(key => [key]), intervals] : [['weekly']];
      for (const enabled of cases) {
        const configurations = enabled.map((interval, index) => ({
          interval,
          amounts: [
            { id: interval + '-a', amount: 35 + index, display_order: 0, description: interval + ' box' },
            { id: interval + '-b', amount: 10 + index, display_order: 1, description: interval + ' bag' },
          ],
          default_amount_id: interval + '-b',
          recommended_amount_id: interval + '-a',
          allow_custom_amount: true,
        }));
        intakeFixture = { recurring_frequencies: enabled, interval_configurations: configurations };
        const campaign = page.waitForResponse(r =>
          r.request().method() === 'GET' && r.url().endsWith('/campaign/local2'));
        const intake = page.waitForResponse(r => r.url().endsWith('/campaign/local2/intakesettings'));
        const previous = writes.length;
        await page.goto(origin + '/campaign/edit/local2');
        await Promise.all([campaign, intake]);
        const section = page.locator('.campaign-giving-section');
        for (const key of enabled) {
          await section.getByText('Suggested ' + labels[key] + ' amounts', { exact: true }).waitFor();
        }
        const controls = section.locator('.campaign-giving-amounts ejs-numerictextbox');
        await controls.nth(2 * enabled.length - 1).waitFor({ state: 'attached' });
        assert.equal(await controls.count(), 2 * enabled.length);
        await input('name').fill('Food boxes ' + previous);
        await button('Update Campaign').click();
        await page.waitForURL(origin + '/campaign');
        const latest = writes.at(-1);
        assert.equal(writes.length, previous + 1);
        assert.equal(latest.m, 'PUT');
        assert.equal(latest.id, 'local2');
        const details = latest.b.campaign_details;
        const model = enabled.length > 1 ? 'both' : enabled[0] === 'onetime' ? 'one_time' : 'recurring';
        assert.equal(details.giving_model, model);
        assert.equal(details.show_campaign, true);
        assert.deepEqual(details.donation_tiers, configurations.flatMap(config =>
          config.amounts.map(amount => ({ ...amount, frequency: config.interval }))));
        console.log('Retained amounts and metadata:', enabled.join(', '));
      }
      assert.deepEqual(errors, []);
      return;
    }
    for (const [model, frequencies] of [
      ['both', ['onetime', 'monthly']],
      ['one_time', ['onetime']],
      ['recurring', ['monthly']],
    ]) {
      const tiers = frequencies.map((frequency, index) => ({
        name: 'Box',
        amount: index ? 50 : 25,
        frequency,
        description: 'Meals',
        display_order: index,
      }));
      const record = records.local2;
      record.giving_model = model;
      record.donation_tiers = structuredClone(tiers);
      await page.goto(origin + '/campaign/edit/local2');
      await input('name').fill('Edited ' + model);
      await button('Update Campaign').click();
      await page.waitForURL(origin + '/campaign');
      const w = writes.at(-1);
      assert.equal(w.m, 'PUT');
      assert.equal(w.id, 'local2');
      assert.equal(w.b.campaign_details.name, 'Edited ' + model);
      assert.equal(w.b.campaign_details.show_campaign, true);
      assert.equal(w.b.campaign_details.giving_model, model);
      assert.deepEqual(w.b.campaign_details.donation_tiers, tiers);
      console.log('edit', model, 'passed');
    }
    assert.equal(writes.length, 6);
    const picker = page.locator('.crm-contact-file-picker input[type=file]').first();
    await page.goto(origin + '/crm/contacts');
    const upload = (csv) =>
      picker.setInputFiles({
        name: 'synthetic.csv',
        mimeType: 'text/csv',
        buffer: Buffer.from(csv),
      });
    await upload('Email, EMAIL\na@example.invalid,b@example.invalid');
    await page
      .getByText(/CSV headers must be nonempty and unique/)
      .first()
      .waitFor();
    assert.equal(imports.length, 0);
    for (const count of [18, 21]) {
      const headers =
        'FirstName LastName Phone email Company LinkedIn_Url AddressLine1 AddressLine2 City State PostalCode Country DOB Group ContactType Gender MaritalStatus PreferredContactMethod EmailOptIn PhoneOptIn MailOptIn'
          .split(' ')
          .map((x) => x.replace('_', ' '))
          .filter((x) => count === 21 || !['Company', 'LinkedIn Url', 'Group'].includes(x));
      if (count === 21) headers[3] = ' EMAIL ';
      const csv =
        headers.join(',') +
        '\r\n' +
        headers
          .map((h, i) => (i === 3 ? 'test@example.invalid' : i === 0 ? '"River, Demo"' : ''))
          .join(',');
      await upload(csv);
      await page
        .getByText('Local completion ' + count)
        .first()
        .waitFor();
      assert.equal(imports.at(-1).file_content, csv);
      assert.equal(imports.at(-1).account_id, 'synthetic');
      console.log('CRM', count, 'passed');
    }
    assert.equal(imports.length, 2);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(origin + '/campaign/edit/local1');
    await input('name').fill('Mobile draft');
    await button('Update Campaign').click();
    await page.waitForURL(origin + '/campaign');
    assert.equal(writes.at(-1).b.campaign_details.show_campaign, false);
    await page.goto(origin + '/campaign/edit/local1');
    await input('name').waitFor();
    assert.equal(await input('name').inputValue(), 'Mobile draft');
    await page.locator('label[for="show-campaign"]').click();
    await button('Update Campaign').click();
    await page.waitForURL(origin + '/campaign');
    assert.equal(writes.at(-1).b.campaign_details.show_campaign, true);
    assert.equal(writes.at(-1).id, 'local1');
    assert.equal(Object.keys(records).length, 3);
    console.log('mobile private edit, reload, explicit visibility passed');
    await page.clock.install();
    await page.goto(origin + '/campaign/edit/local1');
    await input('name').fill('Active session');
    await page.clock.fastForward(11 * 60000);
    await input('name').fill('Active after eleven minutes');
    assert.ok(await page.evaluate(() => localStorage.getItem('currentUser')));
    await page.clock.fastForward(49 * 60000);
    await page.waitForURL(/login.*session-timeout/);
    assert.equal(await page.evaluate(() => localStorage.getItem('currentUser')), null);
    console.log('synthetic session at 11 minutes and expiry passed');
    assert.deepEqual(errors, []);
  } catch (e) {
    console.log(
      page.url(),
      (await page.locator('body').innerText()).slice(-850),
      errors,
      writes.map((w) => [w.m, w.id, w.b.campaign_details.show_campaign]),
    );
    throw e;
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => {
  console.error(e.message.slice(0, 650));
  process.exit(1);
});
