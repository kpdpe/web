vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-calendars', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));

import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { RaffleEditPage } from './raffle-edit.page';
import { RaffleService } from './raffle.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
describe('Expert raffle bundle save/load', () => {
  const session = { accountType: 'staff', accountId: 'staff', organizationId: 'org' };
  let page: RaffleEditPage;
  const saved = { event_id: 'raffle', name: 'QA', campaign_id: 'campaign', description: 'Raffle rules',
    event_datetime: '2027-11-01T12:00:00Z', drawing_datetime: '2027-11-02T12:00:00Z',
    raffle_bundles: [{ bundle_id: 'saved-id', name: 'Five entries', entries_per_bundle: 5, price: 20.25, available: true }] };
  const service = { getOrganizationRaffleDetails: vi.fn(() => of({ raffle: saved })),
    updateOrganizationRaffle: vi.fn(() => of({ success: true })), saveOrganizationRaffle: vi.fn(() => of({ success: true })) };
  beforeEach(() => {
    vi.clearAllMocks();
    TestBed.configureTestingModule({ providers: [
      { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => 'raffle' }, queryParamMap: { get: () => null }, data: {} } } },
      { provide: Router, useValue: { navigate: vi.fn(() => Promise.resolve(true)) } },
      { provide: AuthSessionService, useValue: { session: () => session } },
      { provide: RaffleService, useValue: service },
    ] });
    page = TestBed.runInInjectionContext(() => new RaffleEditPage()); page.ngOnInit();
  });
  it('loads AI-created bundles and preserves stable IDs and staff organization when saving edits', () => {
    expect(page.raffleBundles.getRawValue()).toEqual(saved.raffle_bundles);
    page.raffleBundles.at(0).patchValue({ price: 22.50, available: false }); page.saveRaffle();
    expect(service.updateOrganizationRaffle).toHaveBeenCalledWith('org', 'raffle', expect.objectContaining({
      raffle_bundles: [{ ...saved.raffle_bundles[0], price: 22.50, available: false }] }));
  });
  it('creates a unique bundle and sends explicit empty list when all are removed', () => {
    page.addBundle(); expect(page.raffleBundles.at(1).value.bundle_id).not.toBe('saved-id');
    page.raffleBundles.clear(); page.saveRaffle();
    expect(service.updateOrganizationRaffle).toHaveBeenCalledWith('org', 'raffle', expect.objectContaining({ raffle_bundles: [] }));
  });
  it('blocks fractional entries and prices before sending a request', () => {
    page.raffleBundles.at(0).patchValue({ entries_per_bundle: 1.5 }); page.saveRaffle();
    expect(service.updateOrganizationRaffle).not.toHaveBeenCalled();
    page.raffleBundles.at(0).patchValue({ entries_per_bundle: 5, price: 1.001 }); page.saveRaffle();
    expect(service.updateOrganizationRaffle).not.toHaveBeenCalled(); expect(page.statusType()).toBe('error');
  });
});
