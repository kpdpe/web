import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { IndividualSponsorNonprofitComponent } from './individual-sponsor-nonprofit.component';
import { IndividualService, IndividualOrganizationRow } from './individual.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { SponsorshipService } from '../../shared/sponsorship/sponsorship.service';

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
  '@syncfusion/ej2-angular-dropdowns',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);

vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-navigations',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);

function setup(accountType = 'individual') {
  const individual = {
    searchOrganizations: vi.fn(() => of([] as readonly IndividualOrganizationRow[])),
    getDonationCampaigns: vi.fn(async (): Promise<readonly Record<string, unknown>[]> => []),
  };
  const sponsorship = { sponsorNonprofit: vi.fn(() => of({})) };
  const router = { navigate: vi.fn() };
  TestBed.configureTestingModule({
    providers: [
      { provide: IndividualService, useValue: individual },
      { provide: SponsorshipService, useValue: sponsorship },
      { provide: Router, useValue: router },
      {
        provide: AuthSessionService,
        useValue: {
          isAuthenticated: () => true,
          session: () => ({ accountId: 'owner', accountType }),
        },
      },
    ],
  });
  return {
    component: TestBed.runInInjectionContext(() => new IndividualSponsorNonprofitComponent()),
    individual,
    sponsorship,
    router,
  };
}

describe('Sponsor nonprofit API results', () => {
  it('starts empty and preserves empty search results without fabricated organizations', () => {
    const { component, individual } = setup();
    expect(component.organizationRows()).toEqual([]);
    component.searchOrganizations();
    expect(individual.searchOrganizations).toHaveBeenCalledWith('United States', 'CA', '');
    expect(component.organizationRows()).toEqual([]);
    expect(component.searched()).toBe(true);
    expect(component.busy()).toBe(false);
  });
  it('clears stale results and exposes search errors', () => {
    const { component, individual } = setup();
    component.organizationRows.set([
      { organizationName: 'Previous organization', city: '', state: '' },
    ]);
    individual.searchOrganizations.mockReturnValue(throwError(() => new Error('failed')));
    component.searchOrganizations();
    expect(component.organizationRows()).toEqual([]);
    expect(component.error()).toContain('Unable to search');
    expect(component.searched()).toBe(false);
    expect(component.busy()).toBe(false);
  });
  it('uses the existing EIN import/campaign flow and exposes campaign errors', async () => {
    const { component, individual } = setup();
    individual.getDonationCampaigns.mockRejectedValue(new Error('failed'));
    const row = { organizationName: 'Nonprofit', city: '', state: '', ein: '12345678' };
    await component.orgRowSelected({ data: row });
    expect(individual.getDonationCampaigns).toHaveBeenCalledWith(row);
    expect(component.campaigns()).toEqual([]);
    expect(component.error()).toContain('Unable to load');
    expect(component.loadingCampaigns()).toBe(false);
  });
  it('ignores campaign results after deselection', async () => {
    const { component, individual } = setup();
    let resolve!: (rows: readonly Record<string, unknown>[]) => void;
    individual.getDonationCampaigns.mockReturnValue(
      new Promise((done) => {
        resolve = done;
      }),
    );
    const pending = component.orgRowSelected({
      data: { organizationName: 'Nonprofit', city: '', state: '', organizationId: 'org' },
    });
    component.orgRowDeselected();
    resolve([{ qrcode_id: 'stale' }]);
    await pending;
    expect(component.campaigns()).toEqual([]);
  });
  it('opens the sponsor route only after successful registration and retains failures for retry', () => {
    const { component, sponsorship, router } = setup();
    component.sponsor({ owner_id: 'org', qrcode_id: 'qr' });
    expect(sponsorship.sponsorNonprofit).toHaveBeenCalledWith('org');
    expect(router.navigate).toHaveBeenCalledWith(['/sponsor', 'org', 'qr']);
    sponsorship.sponsorNonprofit.mockReturnValue(throwError(() => new Error('failed')));
    component.sponsor({ owner_id: 'org', qrcode_id: 'qr' });
    expect(router.navigate).toHaveBeenCalledTimes(1);
    expect(component.error()).toContain('selection has been kept');
    expect(component.busy()).toBe(false);
  });
});

it('accepts the legacy user account type used by the Individual route', () => {
  const { component, sponsorship, router } = setup('user');
  component.sponsor({ owner_id: 'org', qrcode_id: 'qr' });
  expect(sponsorship.sponsorNonprofit).toHaveBeenCalledWith('org');
  expect(router.navigate).toHaveBeenCalledWith(['/sponsor', 'org', 'qr']);
});

it('explains a missing campaign identity and rejects organization accounts', () => {
  const { component, sponsorship } = setup('organization');
  component.sponsor({ owner_id: 'org', qrcode_id: 'qr' });
  expect(component.error()).toContain('individual account');
  expect(sponsorship.sponsorNonprofit).not.toHaveBeenCalled();
});

it('does not silently ignore campaigns missing their sponsorship identifiers', () => {
  const { component, sponsorship } = setup('user');
  component.sponsor({ qrcode_id: 'qr' });
  expect(component.error()).toContain('missing its sponsorship information');
  expect(sponsorship.sponsorNonprofit).not.toHaveBeenCalled();
});
