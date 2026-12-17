import type { SaveNoticeService } from '../ui/save-notice.service';
vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
const confirmation = vi.hoisted(() => ({
  accept: null as (() => void) | null,
  cancel: null as (() => void) | null,
}));
vi.mock('@syncfusion/ej2-popups', () => ({
  DialogUtility: {
    confirm: (options: {
      okButton: { click: () => void };
      cancelButton: { click: () => void };
    }) => {
      confirmation.accept = options.okButton.click;
      confirmation.cancel = options.cancelButton.click;
      return { hide: () => {}, destroy: () => {} };
    },
  },
}));
vi.mock(
  '@syncfusion/ej2-angular-calendars',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import type { SponsorshipPackagesComponent } from './sponsorship-packages.component';
import { EventSponsorshipPackage } from './sponsorship-package.model';
describe('Event sponsorship HTTP persistence workflow', () => {
  let page: SponsorshipPackagesComponent;
  let http: HttpTestingController;
  let saveNotice: SaveNoticeService;
  const pkg: EventSponsorshipPackage = {
    sponsorship_package_id: 'pkg-1',
    event_id: 'event-1',
    event_type: 'event',
    name: 'Gold',
    label: 'Gold sponsor',
    icon: 'https://example.org/gold.png',
    description: 'Gold benefits',
    price: 250,
    quantity_available: 4,
    available: true,
    included_admissions: 8,
    benefits: ['Logo'],
    collect_organization_name: true,
    collect_contact_info: false,
    collect_logo: true,
    require_additional_info: true,
    display_order: 1,
  };
  const req = (method: string, path: string) =>
    http.expectOne((r) => r.method === method && r.url.endsWith(path));
  const loadRaffleOptionsForLevel = async (drawingLevel: 'event' | 'prize') => {
    page.eventType = 'raffle';
    const loading = page.loadRaffleOptions();
    req('GET', '/organization/org-1/raffles/event-1').flush({
      raffle: {
        drawing_level: drawingLevel,
        raffle_bundles: [
          { bundle_id: 'bundle', name: 'Five entries', entries_per_bundle: 5, available: true },
        ],
      },
    });
    if (drawingLevel === 'prize') {
      await Promise.resolve();
      req('GET', '/organization/org-1/raffles/event-1/prizes').flush([
        { raffle_prize_id: 'prize', name: 'Weekend', available_quantity: 1 },
        { raffle_prize_id: 'unavailable', name: 'Unavailable', available_quantity: 0 },
      ]);
    }
    await loading;
  };
  beforeEach(async () => {
    // Angular shares bundled helper chunks. Reload after registering this
    // suite's popup mock, including the session injection token it depends on.
    vi.resetModules();
    const { SponsorshipPackagesComponent: PackagesComponent } = await import('./sponsorship-packages.component');
    const { AuthSessionService } = await import('../../core/auth/auth-session.service');
    confirmation.accept = null;
    confirmation.cancel = null;
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: AuthSessionService,
          useValue: {
            session: () => ({
              accountType: 'staff',
              accountId: 'staff-1',
              organizationId: 'org-1',
            }),
          },
        },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    page = TestBed.runInInjectionContext(() => new PackagesComponent());
    saveNotice = TestBed.inject((await import('../ui/save-notice.service')).SaveNoticeService);
    page.eventId = 'event-1';
    vi.spyOn(page, 'loadRaffleOptions').mockResolvedValue();
  });
  afterEach(() => http.verify());
  it('shows every empty required field on Save and does not send a request', async () => {
    page.eventType = 'auction';
    page.form.reset({display_order: 1, icon: pkg.icon});
    await page.save();
    for (const key of ['name', 'label', 'description', 'price', 'quantity_available']) {
      expect(page.form.get(key)?.hasError('required'), key).toBe(true);
      expect(page.isInvalid(key), key).toBe(true);
    }
    expect(page.isInvalid('icon')).toBe(false);
    expect(page.isInvalid('display_order')).toBe(false);
    http.expectNone(request => request.method === 'POST');
  });
  it('accepts explicitly entered zero price and quantity, but rejects clearing required defaults', async () => {
    page.form.patchValue({...pkg, price: 0, quantity_available: 0});
    expect(page.form.valid).toBe(true);
    page.form.controls.icon.setValue('');
    page.form.controls.display_order.reset();
    page.form.controls.display_order.setValue(null as unknown as number);
    await page.save();
    expect(page.isInvalid('icon')).toBe(true);
    expect(page.isInvalid('display_order')).toBe(true);
    http.expectNone(request => request.method === 'POST');
  });

  it('loads event bundles and only available prizes, requiring an allocation', async () => {
    vi.mocked(page.loadRaffleOptions).mockRestore();
    page.eventType = 'raffle';
    const loading = page.loadRaffleOptions();
    req('GET', '/organization/org-1/raffles/event-1').flush({ event: { drawing_level: 'prize', raffle_bundles: [
      { bundle_id: 'bundle', name: 'Five entries', entries_per_bundle: 5, available: true },
    ] } });
    await Promise.resolve();
    req('GET', '/organization/org-1/raffles/event-1/prizes').flush([
      { raffle_prize_id: 'prize', name: 'Weekend', available_quantity: 1, status_state: 'open' },
      { raffle_prize_id: 'blank-status', name: 'New Prize', available_quantity: 1, status_state: ' ' },
      { raffle_prize_id: 'closed', name: 'Closed prize', available_quantity: 1, status_state: 'closed' },
      { raffle_prize_id: 'unavailable', name: 'Unavailable prize', available_quantity: 0, status_state: 'open' },
    ]);
    await loading;
    expect(page.rafflePrizes().map(prize => prize.raffle_prize_id)).toEqual(['prize', 'blank-status', 'closed']);
    expect(page.raffleAllocations.length).toBe(1);
    page.raffleAllocations.at(0).setValue({ prize_id: 'prize', bundle_id: 'bundle', bundle_quantity: 3 });
    expect(page.raffleEntryCount(0)).toBe(15);
  });
  it('keeps allocations on catalog failure and blocks saving', async () => {
    vi.mocked(page.loadRaffleOptions).mockRestore();
    page.eventType = 'raffle';
    await loadRaffleOptionsForLevel('prize');
    page.raffleAllocations.at(0).setValue({
      prize_id: 'prize',
      bundle_id: 'bundle',
      bundle_quantity: 1,
    });
    const loading = page.loadRaffleOptions();
    req('GET', '/organization/org-1/raffles/event-1').flush({}, { status: 500, statusText: 'failed' });
    await loading;
    expect(page.raffleError()).toContain('Retry');
    expect(page.raffleAllocations.length).toBe(1);
    page.form.patchValue({ ...pkg, price: 100, quantity_available: 2 });
    await page.save();
    http.expectNone(request => request.method === 'POST');
  });
  it('allows adding a configured raffle bundle before a prize is available', async () => {
    vi.mocked(page.loadRaffleOptions).mockRestore();
    page.eventType = 'raffle';
    const loading = page.loadRaffleOptions();
    expect(page.canAddRaffleBundle()).toBe(false);
    req('GET', '/organization/org-1/raffles/event-1').flush({ raffle: { drawing_level: 'prize', raffle_bundles: [
      { bundle_id: 'bundle', name: 'Five entries', entries_per_bundle: 5, available: true },
    ] } });
    await Promise.resolve();
    req('GET', '/organization/org-1/raffles/event-1/prizes').flush([]);
    await loading;
    expect(page.canAddRaffleBundle()).toBe(true);
    page.addRaffleBundle();
    expect(page.raffleAllocations.length).toBe(1);
    expect(page.raffleAllocations.invalid).toBe(true);
  });
  it('does not add rows without bundles or while busy or loading', () => {
    page.addRaffleBundle();
    expect(page.raffleAllocations.length).toBe(0);
    page.raffleBundles.set([{ bundle_id: 'bundle', name: 'Five entries', entries_per_bundle: 5, available: true }]);
    page.busy.set(true);
    page.addRaffleBundle();
    page.busy.set(false);
    page.raffleLoading.set(true);
    page.addRaffleBundle();
    page.raffleLoading.set(false);
    page.raffleError.set('Catalog unavailable');
    page.addRaffleBundle();
    expect(page.raffleAllocations.length).toBe(0);
  });
  it('does not offer raffle benefits for auction packages (GIVE-3067)', async () => {
    page.eventType = 'auction';
    expect(page.supportsRaffleBenefits).toBe(false);
    expect(page.canAddRaffleBundle()).toBe(false);
    vi.mocked(page.loadRaffleOptions).mockRestore();
    await page.loadRaffleOptions();
    http.expectNone(request => request.url.includes('/raffles/') || request.url.includes('/auctions/'));
    expect(page.rafflePrizes()).toEqual([]);
    expect(page.raffleBundles()).toEqual([]);
    expect(page.raffleAllocations.length).toBe(0);
  });
  it('saves auction packages without raffle allocations (GIVE-3067)', async () => {
    page.eventType = 'auction';
    const init = page.startNew();
    req('GET', '/utility/images/sponsorship-package').flush({ images: [] });
    await init;
    page.form.patchValue({ ...pkg, price: 100, quantity_available: 2 });
    const saving = page.save();
    const create = req('POST', '/organization/org-1/sponsorship/packages');
    expect(create.request.body.sponsorship_package.included_raffle_bundles).toEqual([]);
    create.flush(pkg);
    await Promise.resolve();
    req('GET', '/organization/org-1/sponsorship/packages').flush({ sponsorship_packages: [pkg] });
    await saving;
    expect(page.failed()).toBe(false);
    expect(page.message()).toBe('Sponsorship package saved.');
  });
  it('keeps raffle bundles already stored on an auction package when it is saved (GIVE-3067)', async () => {
    page.eventType = 'auction';
    const stored = [{ prize_id: 'prize', bundle_id: 'bundle', bundle_quantity: 2 }];
    const editing = page.edit({ ...pkg, included_raffle_bundles: stored });
    req('GET', '/organization/org-1/sponsorship/packages/pkg-1').flush({ ...pkg, included_raffle_bundles: stored });
    await Promise.resolve();
    req('GET', '/utility/images/sponsorship-package').flush({ images: [] });
    await editing;
    expect(page.editing()).toBe(true);
    const saving = page.save();
    const update = req('PUT', '/organization/org-1/sponsorship/packages/pkg-1');
    expect(update.request.body.sponsorship_package.included_raffle_bundles).toEqual(stored);
    update.flush({});
    await Promise.resolve();
    req('GET', '/organization/org-1/sponsorship/packages').flush([{ ...pkg, included_raffle_bundles: stored }]);
    await saving;
    expect(page.failed()).toBe(false);
  });
  it('submits the selected available prize and bundle for prize-level raffle package creation', async () => {
    vi.mocked(page.loadRaffleOptions).mockRestore();
    page.eventType = 'raffle';
    await loadRaffleOptionsForLevel('prize');
    page.form.patchValue({ ...pkg, price: 100, quantity_available: 2 });
    page.raffleAllocations.at(0).setValue({
      prize_id: 'prize',
      bundle_id: 'bundle',
      bundle_quantity: 1,
    });

    const saving = page.save();
    const create = req('POST', '/organization/org-1/sponsorship/packages');
    expect(create.request.body).toMatchObject({
      account_id: 'org-1',
      event_id: 'event-1',
      sponsorship_package: { event_id: 'event-1', event_type: 'raffle' },
    });
    expect(create.request.body.sponsorship_package.included_raffle_bundles).toEqual([
      { prize_id: 'prize', bundle_id: 'bundle', bundle_quantity: 1 },
    ]);
    expect(create.request.body.sponsorship_package).not.toHaveProperty('sponsorship_package_id');
    create.flush({});
    await Promise.resolve();
    req('GET', '/organization/org-1/sponsorship/packages').flush([]);
    await saving;
  });
  it('submits no prize allocations for event-level raffle package creation', async () => {
    vi.mocked(page.loadRaffleOptions).mockRestore();
    page.eventType = 'raffle';
    await loadRaffleOptionsForLevel('prize');
    page.raffleAllocations.at(0).setValue({
      prize_id: 'prize',
      bundle_id: 'bundle',
      bundle_quantity: 1,
    });
    await loadRaffleOptionsForLevel('event');
    expect(page.supportsRaffleBenefits).toBe(false);
    expect(page.raffleAllocations.length).toBe(0);
    http.expectNone(request => request.url.endsWith('/raffles/event-1/prizes'));

    page.form.patchValue({ ...pkg, price: 100, quantity_available: 2 });
    const saving = page.save();
    const create = req('POST', '/organization/org-1/sponsorship/packages');
    expect(create.request.body).toMatchObject({
      account_id: 'org-1',
      event_id: 'event-1',
      sponsorship_package: { event_id: 'event-1', event_type: 'raffle' },
    });
    expect(create.request.body.sponsorship_package.included_raffle_bundles).toEqual([]);
    create.flush({});
    await Promise.resolve();
    req('GET', '/organization/org-1/sponsorship/packages').flush([]);
    await saving;
  });
  it('clears stored prize allocations when editing an event-level raffle package', async () => {
    vi.mocked(page.loadRaffleOptions).mockRestore();
    page.eventType = 'raffle';
    const stored = [{ prize_id: 'prize', bundle_id: 'bundle', bundle_quantity: 1 }];
    const rafflePackage = { ...pkg, event_type: 'raffle', included_raffle_bundles: stored };
    const editing = page.edit(rafflePackage);
    req('GET', '/organization/org-1/sponsorship/packages/pkg-1').flush(rafflePackage);
    await Promise.resolve();
    req('GET', '/organization/org-1/raffles/event-1').flush({
      raffle: {
        drawing_level: 'event',
        raffle_bundles: [
          { bundle_id: 'bundle', name: 'Five entries', entries_per_bundle: 5, available: true },
        ],
      },
    });
    req('GET', '/utility/images/sponsorship-package').flush({ images: [] });
    await editing;
    expect(page.raffleAllocations.length).toBe(0);
    http.expectNone(request => request.url.endsWith('/raffles/event-1/prizes'));

    const saving = page.save();
    const update = req('PUT', '/organization/org-1/sponsorship/packages/pkg-1');
    expect(update.request.body).toMatchObject({
      account_id: 'org-1',
      event_id: 'event-1',
      sponsorship_package_id: 'pkg-1',
      sponsorship_package: { event_id: 'event-1', event_type: 'raffle' },
    });
    expect(update.request.body.sponsorship_package.included_raffle_bundles).toEqual([]);
    expect(update.request.body.sponsorship_package).not.toHaveProperty('sponsorship_package_id');
    update.flush({});
    await Promise.resolve();
    req('GET', '/organization/org-1/sponsorship/packages').flush([rafflePackage]);
    await saving;
  });
  it('submits validated prize allocations when updating a prize-level raffle package', async () => {
    vi.mocked(page.loadRaffleOptions).mockRestore();
    page.eventType = 'raffle';
    const stored = [{ prize_id: 'prize', bundle_id: 'bundle', bundle_quantity: 1 }];
    const rafflePackage = { ...pkg, event_type: 'raffle', included_raffle_bundles: stored };
    const editing = page.edit(rafflePackage);
    req('GET', '/organization/org-1/sponsorship/packages/pkg-1').flush(rafflePackage);
    await Promise.resolve();
    req('GET', '/organization/org-1/raffles/event-1').flush({
      raffle: {
        drawing_level: 'prize',
        raffle_bundles: [
          { bundle_id: 'bundle', name: 'Five entries', entries_per_bundle: 5, available: true },
        ],
      },
    });
    await Promise.resolve();
    req('GET', '/organization/org-1/raffles/event-1/prizes').flush([
      { raffle_prize_id: 'prize', name: 'Weekend', available_quantity: 1 },
    ]);
    req('GET', '/utility/images/sponsorship-package').flush({ images: [] });
    await editing;

    const saving = page.save();
    const update = req('PUT', '/organization/org-1/sponsorship/packages/pkg-1');
    expect(update.request.body).toMatchObject({
      account_id: 'org-1',
      event_id: 'event-1',
      sponsorship_package_id: 'pkg-1',
      sponsorship_package: { event_id: 'event-1', event_type: 'raffle' },
    });
    expect(update.request.body.sponsorship_package.included_raffle_bundles).toEqual(stored);
    expect(update.request.body.sponsorship_package).not.toHaveProperty('sponsorship_package_id');
    update.flush({});
    await Promise.resolve();
    req('GET', '/organization/org-1/sponsorship/packages').flush([rafflePackage]);
    await saving;
  });
  it('opens management without starting Add unless explicitly requested', async () => {
    const load = vi.spyOn(page, 'load').mockResolvedValue();
    const add = vi.spyOn(page, 'startNew');
    await page.ngOnChanges();
    expect(load).toHaveBeenCalledOnce();
    expect(page.editing()).toBe(false);
    expect(add).not.toHaveBeenCalled();
    page.eventId = '';
    await page.ngOnChanges();
    expect(load).toHaveBeenCalledOnce();
    expect(page.packages()).toEqual([]);
  });
  it('opens the source add form after loading the selected event and lets cancel return to the list', async () => {
    page.initialAdd = true;
    vi.spyOn(page, 'load').mockResolvedValue();
    const opening = page.ngOnChanges();
    await Promise.resolve();
    req('GET', '/utility/images/sponsorship-package').flush({
      success: true,
      images: [{ ImageID: '1', ImageTypeID: 'Gold', Url: pkg.icon }],
    });
    await opening;
    expect(page.editing()).toBe(true);
    expect(page.packageId).toBe('');
    expect(page.form.controls.benefits.length).toBe(3);
    expect(page.form.controls.icon.value).toBe(pkg.icon);
    page.cancel();
    expect(page.editing()).toBe(false);
  });
  it('reorders saved package benefits and preserves controls and bounds', () => {
    page.packageId = 'pkg-1';
    page.addBenefit('Logo');
    page.addBenefit('Mention');
    page.addBenefit('Tickets');
    const control = page.form.controls.benefits.at(0);
    page.moveBenefit(0, 1);
    expect(page.form.controls.benefits.getRawValue()).toEqual(['Mention', 'Logo', 'Tickets']);
    expect(page.form.controls.benefits.at(1)).toBe(control);
    expect(page.form.controls.benefits.dirty).toBe(true);
    page.moveBenefit(0, -1);
    page.busy.set(true);
    page.moveBenefit(1, 1);
    expect(page.form.controls.benefits.getRawValue()).toEqual(['Mention', 'Logo', 'Tickets']);
  });
  it('searches from both native input and Syncfusion output without clearing on unrelated events', () => {
    const grid = { search: vi.fn() };
    page.searchPackages(grid, { target: { value: 'Gold' } });
    expect(grid.search).toHaveBeenLastCalledWith('Gold');
    page.searchPackages(grid, { value: 'Silver' });
    expect(page.searchTerm()).toBe('Silver');
    page.searchPackages(grid, {});
    expect(grid.search).toHaveBeenCalledTimes(2);
    page.searchPackages(grid, { target: { value: '' } });
    expect(grid.search).toHaveBeenLastCalledWith('');
  });
  it.each(['event', 'ticket'] as const)('loads legacy and current packages for the %s event channel', async (channel) => {
    page.eventType = channel;
    const loading = page.load();
    req('GET', '/organization/org-1/sponsorship/packages').flush({ sponsorship_packages: [
      pkg,
      { ...pkg, sponsorship_package_id: 'ticket', event_type: 'ticket', display_order: 2 },
      { ...pkg, sponsorship_package_id: 'legacy', event_type: undefined, display_order: 3 },
      { ...pkg, sponsorship_package_id: 'other-event', event_id: 'event-2' },
      { ...pkg, sponsorship_package_id: 'raffle', event_id: 'raffle-1', event_type: 'raffle' },
      { ...pkg, sponsorship_package_id: 'auction', event_id: 'auction-1', event_type: 'auction' },
    ] });
    await loading;
    expect(page.packages().map(item => item.sponsorship_package_id)).toEqual(['pkg-1', 'ticket', 'legacy']);
  });
  it.each(['raffle', 'auction'] as const)('keeps %s packages separate from event packages', async (channel) => {
    page.eventType = channel;
    page.eventId = channel + '-1';
    const loading = page.load();
    req('GET', '/organization/org-1/sponsorship/packages').flush([
      pkg,
      { ...pkg, event_type: 'ticket' },
      { ...pkg, event_type: undefined },
      { ...pkg, sponsorship_package_id: channel, event_id: channel + '-1', event_type: channel },
    ]);
    await loading;
    expect(page.packages().map(item => item.sponsorship_package_id)).toEqual([channel]);
  });
  it.each([
    { event_id: 'event-2', event_type: 'event' },
    { event_id: 'raffle-1', event_type: 'raffle' },
    { event_id: 'auction-1', event_type: 'auction' },
  ])('rejects editing a package outside the selected event: %j', async (context) => {
    const editing = page.edit(pkg);
    req('GET', '/organization/org-1/sponsorship/packages/pkg-1').flush({ ...pkg, ...context });
    await editing;
    expect(page.failed()).toBe(true);
    expect(page.editing()).toBe(false);
    http.expectNone(request => request.url.endsWith('/utility/images/sponsorship-package'));
  });
  it.each(['gala', 'luncheon', 'concert', 'golf-tournament'])('loads and edits packages classified as %s', async (eventType) => {
    const subtypePackage = { ...pkg, event_type: eventType };
    const loading = page.load();
    req('GET', '/organization/org-1/sponsorship/packages').flush([
      subtypePackage,
      { ...subtypePackage, event_id: 'other-event', sponsorship_package_id: 'other' },
    ]);
    await loading;
    expect(page.packages()).toHaveLength(1);
    const editing = page.edit(page.packages()[0]);
    req('GET', '/organization/org-1/sponsorship/packages/pkg-1').flush(subtypePackage);
    await Promise.resolve();
    req('GET', '/utility/images/sponsorship-package').flush({ images: [] });
    await editing;
    expect(page.editing()).toBe(true);
    const saving = page.save();
    const update = req('PUT', '/organization/org-1/sponsorship/packages/pkg-1');
    expect(update.request.body.sponsorship_package.event_type).toBe(eventType);
    update.flush({});
    await Promise.resolve();
    req('GET', '/organization/org-1/sponsorship/packages').flush([subtypePackage]);
    await saving;
    expect(page.packages()[0].event_type).toBe(eventType);
  });
  it('creates, reloads, edits and updates admissions using existing organization API contracts', async () => {
    const newForm = page.startNew();
    req('GET', '/utility/images/sponsorship-package').flush({
      success: true,
      images: [{ ImageID: '1', ImageTypeID: 'Gold', Url: pkg.icon }],
    });
    await newForm;
    page.form.patchValue({
      ...pkg,
      collect_contact_person_name: false,
      collect_email_address: false,
      collect_phone_number: false,
      collect_upload_logo: true,
      collect_additional_notes: true,
    });
    let saving = page.save();
    const create = req('POST', '/organization/org-1/sponsorship/packages');
    expect(create.request.body).toMatchObject({
      account_id: 'org-1',
      event_id: 'event-1',
      sponsorship_package: {
        event_id: 'event-1',
        included_admissions: 8,
        collect_contact_info: false,
      },
    });
    expect(create.request.body.sponsorship_package_id).toBeUndefined();
    create.flush(pkg);
    await Promise.resolve();
    req('GET', '/organization/org-1/sponsorship/packages').flush({
      sponsorship_packages: [pkg, { ...pkg, sponsorship_package_id: 'other', event_id: 'event-2' }],
    });
    await saving;
    expect(page.packages()).toHaveLength(1);
    expect(page.packages()[0].included_admissions).toBe(8);
    const edit = page.edit(page.packages()[0]);
    req('GET', '/organization/org-1/sponsorship/packages/pkg-1').flush(pkg);
    await Promise.resolve();
    req('GET', '/utility/images/sponsorship-package').flush({ images: [] });
    await edit;
    expect(page.form.controls.collect_upload_logo.value).toBe(true);
    expect(page.form.controls.icon.value).toBe(pkg.icon);
    page.form.patchValue({ included_admissions: 12, price: 300 });
    saving = page.save();
    const update = req('PUT', '/organization/org-1/sponsorship/packages/pkg-1');
    expect(update.request.body).toMatchObject({
      account_id: 'org-1',
      sponsorship_package_id: 'pkg-1',
      sponsorship_package: {
        event_id: 'event-1',
        included_admissions: 12,
        event_type: 'event',
        price: 300,
        benefits: ['Logo'],
      },
    });
    expect(update.request.body.event_id).toBeUndefined();
    expect(update.request.body.sponsorship_package.sponsorship_package_id).toBe('pkg-1');
    update.flush({});
    await Promise.resolve();
    req('GET', '/organization/org-1/sponsorship/packages').flush([
      { ...pkg, included_admissions: 12, price: 300 },
    ]);
    await saving;
    expect(page.packages()[0].included_admissions).toBe(12);
  });
  it('rejects invalid packages before HTTP and retains the editor after a failed save', async () => {
    await page.save();
    expect(page.failed()).toBe(true);
    http.expectNone((r) => r.method === 'POST');
    const init = page.startNew();
    req('GET', '/utility/images/sponsorship-package').flush({ images: [] });
    await init;
    page.form.patchValue(pkg);
    const saving = page.save();
    const create = req('POST', '/organization/org-1/sponsorship/packages');
    await page.save();
    create.flush({ message: 'unavailable' }, { status: 503, statusText: 'Unavailable' });
    await saving;
    expect(page.busy()).toBe(false);
    expect(page.editing()).toBe(true);
    expect(page.form.controls.name.value).toBe('Gold');
  });
  it('reorders only this event while preserving all package fields', async () => {
    const silver = { ...pkg, sponsorship_package_id: 'pkg-2', name: 'Silver', display_order: 2 };
    page.packages.set([pkg, silver]);
    const saving = page.reorder(silver, 1);
    expect(saveNotice.notice()?.type).toBe('info');
    const first = req('PUT', '/organization/org-1/sponsorship/packages/pkg-2');
    expect(first.request.body.sponsorship_package).toMatchObject({
      ...silver,
      display_order: 1,
    });
    first.flush({});
    await Promise.resolve();
    const second = req('PUT', '/organization/org-1/sponsorship/packages/pkg-1');
    expect(second.request.body.sponsorship_package.included_admissions).toBe(8);
    second.flush({});
    await Promise.resolve();
    req('GET', '/organization/org-1/sponsorship/packages').flush([
      { ...silver, display_order: 1 },
      { ...pkg, display_order: 2 },
    ]);
    await saving;
    expect(page.packages()[0].name).toBe('Silver');
    expect(saveNotice.notice()).toEqual({type:'success', message:'Sponsorship display order saved.'});
  });
  it('deletes a package and refreshes persisted rows', async () => {
    const remove = page.remove(pkg);
    http.expectNone((request) => request.method === 'DELETE');
    expect(confirmation.accept).not.toBeNull();
    confirmation.accept!();
    await Promise.resolve();
    req('DELETE', '/organization/org-1/sponsorship/packages/pkg-1').flush({});
    await Promise.resolve();
    req('GET', '/organization/org-1/sponsorship/packages').flush([]);
    await remove;
    expect(page.packages()).toEqual([]);
  });
  it('does not delete a package when the confirmation is cancelled', async () => {
    page.packages.set([pkg]);
    const remove = page.remove(pkg);
    expect(confirmation.cancel).not.toBeNull();
    confirmation.cancel!();
    await remove;
    http.expectNone((request) => request.method === 'DELETE');
    expect(page.packages()).toEqual([pkg]);
  });
});
