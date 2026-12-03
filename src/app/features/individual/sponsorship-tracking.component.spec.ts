import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { describe, it, expect, vi } from 'vitest';
import { SponsorshipTrackingComponent } from './sponsorship-tracking.component';
import { IndividualService } from './individual.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

// Keep local components real and replace only vendor rendering modules.
vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);

function setup() {
  const service = {
    loadSponsorships: vi.fn(() => of([])),
    getSponsorship: vi.fn(() =>
      of({
        campaign_id: 'campaign',
        campaign_name: 'Campaign',
        reason: 'Help families',
        campaign_image_url: 'https://example.com/image.png',
      }),
    ),
    saveSponsorship: vi.fn(() => of({})),
    deleteSponsorship: vi.fn(() => of({})),
  };
  TestBed.configureTestingModule({
    providers: [
      { provide: IndividualService, useValue: service },
      {
        provide: AuthSessionService,
        useValue: { session: () => ({ accountId: 'owner' }) },
      },
    ],
  });
  return {
    service,
    component: TestBed.runInInjectionContext(() => new SponsorshipTrackingComponent()),
  };
}
describe('Sponsorship actions', () => {
  it('uses the underlying campaign ID for team management, never the sponsorship ID', () => {
    const { component } = setup();
    expect(
      component.teamCampaignId({
        campaign_id: ' campaign ',
        sponsored_campaign_id: 'sponsor',
      }),
    ).toBe('campaign');
    expect(component.teamCampaignId({ sponsored_campaign_id: 'sponsor' })).toBe('');
  });
  it('loads real empty results and never substitutes sample sponsorships', () => {
    const { component } = setup();
    component.ngOnInit();
    expect(component.rows()).toEqual([]);
  });
  it('edits the sponsored record and preserves the underlying campaign identity', () => {
    const { component, service } = setup();
    component.edit({
      campaign_id: 'campaign',
      sponsored_campaign_id: 'sponsorship',
    });
    expect(service.getSponsorship).toHaveBeenCalledWith(expect.anything(), 'sponsorship');
    component.form.controls.reason.setValue('Edited motivation');
    component.save();
    expect(service.saveSponsorship).toHaveBeenCalledWith(
      expect.anything(),
      'sponsorship',
      expect.objectContaining({
        campaign_id: 'campaign',
        reason: 'Edited motivation',
        campaign_image_url: 'https://example.com/image.png',
      }),
    );
    expect(component.selected()).toBeNull();
  });
  it('deletes only after confirmation using the Web campaign ID contract', () => {
    const { component, service } = setup();
    component.pendingDelete.set({
      campaign_id: 'campaign',
      sponsored_campaign_id: 'sponsorship',
    });
    expect(service.deleteSponsorship).not.toHaveBeenCalled();
    component.confirmDelete();
    expect(service.deleteSponsorship).toHaveBeenCalledWith(expect.anything(), 'campaign');
    expect(service.loadSponsorships).toHaveBeenCalled();
  });
  it('keeps edits when saving fails', () => {
    const { component, service } = setup();
    component.edit({ sponsored_campaign_id: 'sponsorship' });
    service.saveSponsorship.mockReturnValue(throwError(() => new Error('failed')));
    component.save();
    expect(component.selected()).not.toBeNull();
    expect(component.error()).toContain('Your edits have been kept');
  });
  it('normalizes sponsor links and blocks non-web schemes', () => {
    const { component } = setup();
    expect(component.sponsorUrl({ learnmore_url: 'example.com/sponsor' })).toBe(
      'https://example.com/sponsor',
    );
    expect(component.sponsorUrl({ learnmore_url: 'javascript:alert(1)' })).toBe('');
  });
});
