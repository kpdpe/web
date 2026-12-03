vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({ DropDownListModule: class {}, DropDownListComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ ButtonModule: class {}, ButtonComponent: class {} }));
import { TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { of, Subject, throwError } from 'rxjs';
import { CampaignSelectorComponent } from './campaign-selector.component';
import { HomePageConfigurationService } from '../../features/home-page-configuration/home-page-configuration.service';

describe('Shared campaign selection', () => {
  const dashboard = { getDashboardInfo: vi.fn() };
  let selector: CampaignSelectorComponent;
  beforeEach(() => {
    vi.resetAllMocks();
    TestBed.configureTestingModule({
      providers: [{ provide: HomePageConfigurationService, useValue: dashboard }],
    });
    selector = TestBed.runInInjectionContext(() => new CampaignSelectorComponent());
    selector.organizationId = 'organization';
    selector.control = new FormControl<string | null>(null);
  });
  it('uses dashboard QR identifiers and defaults new pages to General Fund', () => {
    dashboard.getDashboardInfo.mockReturnValue(
      of({
        open_campaigns: [
          { qrcode_id: 'qr-1', campaign: 'First' },
          { qrcode_id: 'general', campaign: 'General Fund' },
        ],
      }),
    );
    selector.chooseDefault = true;
    selector.load();
    expect(dashboard.getDashboardInfo).toHaveBeenCalledWith('organization');
    expect(selector.control.value).toBe('general');
    expect(selector.options()[0]).toEqual({ id: 'qr-1', name: 'First' });
  });
  it('preserves an existing association absent from the open campaign list', () => {
    selector.control.setValue('closed');
    dashboard.getDashboardInfo.mockReturnValue(of({ open_campaigns: [] }));
    selector.load();
    expect(selector.campaignOptions()[0].id).toBe('closed');
    expect(selector.control.value).toBe('closed');
  });
  it('cancels the previous organization lookup and supports retry', () => {
    const pending = new Subject<any>();
    dashboard.getDashboardInfo
      .mockReturnValueOnce(pending)
      .mockReturnValueOnce(throwError(() => new Error('offline')))
      .mockReturnValue(of({ open_campaigns: [] }));
    selector.load();
    selector.organizationId = 'next';
    selector.load();
    pending.next({ open_campaigns: [{ qrcode_id: 'stale', campaign: 'Stale' }] });
    expect(selector.options()).toEqual([]);
    expect(selector.error()).toContain('Retry');
    selector.load();
    expect(selector.error()).toBe('');
  });
  it('preserves a nonprofit selection when defaulting is enabled', () => {
    selector.chooseDefault = true;
    selector.control.setValue('chosen');
    dashboard.getDashboardInfo.mockReturnValue(of({ open_campaigns: [
      { qrcode_id: 'general', campaign: 'General Fund' },
      { qrcode_id: 'chosen', campaign: 'Food Drive' },
    ] }));
    selector.load();
    expect(selector.control.value).toBe('chosen');
  });
  it('does not silently associate a new channel with the first campaign', () => {
    selector.chooseDefault = true;
    dashboard.getDashboardInfo.mockReturnValue(of({ open_campaigns: [
      { qrcode_id: 'other', campaign: 'Other Campaign' },
    ] }));
    selector.load();
    expect(selector.control.value).toBeNull();
    expect(selector.error()).toContain('General Fund');
  });

});
