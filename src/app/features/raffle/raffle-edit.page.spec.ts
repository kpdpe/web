vi.mock('@syncfusion/ej2-angular-navigations', () => ({ MenuModule: class {}, MenuComponent: class {}, MenuItemsDirective: class {}, MenuItemDirective: class {}, ToolbarModule: class {}, TabModule: class {}, SidebarModule: class {} }));
vi.mock('@syncfusion/ej2-angular-calendars', () => ({ TimePickerModule: class {}, TimePickerComponent: class {}, DatePickerModule: class {}, DatePickerComponent: class {}, DateTimePickerModule: class {}, DateTimePickerComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => ({ DialogModule: class {}, DialogComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ RadioButtonModule: class {}, RadioButtonComponent: class {}, CheckBoxModule: class {}, CheckBoxComponent: class {}, ButtonModule: class {}, ButtonComponent: class {}, SwitchModule: class {}, SwitchComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => ({ TextBoxModule: class {}, TextBoxComponent: class {}, NumericTextBoxModule: class {}, NumericTextBoxComponent: class {}, UploaderModule: class {}, UploaderComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => ({ AggregateColumnDirective: class {}, AggregateColumnsDirective: class {}, AggregateDirective: class {}, AggregatesDirective: class {}, PageService: class {}, SortService: class {}, SearchService: class {}, GridModule: class {}, GridComponent: class {}, ColumnsDirective: class {}, ColumnDirective: class {}, RowDDService: class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({ ComboBoxModule: class {}, ComboBoxComponent: class {}, DropDownListModule: class {}, DropDownListComponent: class {}, MultiSelectModule: class {}, MultiSelectComponent: class {} }));

import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { RaffleEditPage } from './raffle-edit.page';
import { RaffleService } from './raffle.service';
import { HomePageConfigurationService } from '../home-page-configuration/home-page-configuration.service';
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
      { provide: HomePageConfigurationService, useValue: {
        getProfile: vi.fn(() => of({ geo_info: { time_zone_name: 'America/Los_Angeles' } })),
      } },
    ] });
    page = TestBed.runInInjectionContext(() => new RaffleEditPage()); page.ngOnInit();
  });
  it('shows date required errors only after the date picker is touched', () => {
    expect(page.showRaffleDateError('event_datetime')).toBe(false);
    expect(page.showRaffleDateError('drawing_datetime')).toBe(false);
    page.touchRaffleDate('event_datetime');
    page.touchRaffleDate('drawing_datetime');
    expect(page.showRaffleDateError('event_datetime')).toBe(true);
    expect(page.showRaffleDateError('drawing_datetime')).toBe(true);
  });
  it('shows past-date and draw-before-start validation without restricting date picker selection', () => {
    page.raffleForm.patchValue({
      name: 'Raffle',
      description: 'Rules',
      campaign_id: 'campaign',
      event_datetime: new Date('2020-01-01T12:00:00Z'),
      drawing_datetime: new Date('2030-01-03T12:00:00Z'),
      price: 5,
    });
    page.saveRaffle();
    expect(page.statusMessage()).toBe('Event Date Time cannot be in the past.');
    expect(page.raffleForm.controls.event_datetime.hasError('past')).toBe(true);
    expect(service.updateOrganizationRaffle).not.toHaveBeenCalled();

    page.raffleForm.patchValue({
      event_datetime: new Date('2030-01-02T12:00:00Z'),
      drawing_datetime: new Date('2030-01-01T12:00:00Z'),
    });
    page.saveRaffle();
    expect(page.statusMessage()).toBe('Draw Date Time should be greater then Event Date Time');
    expect(page.raffleForm.controls.drawing_datetime.hasError('beforeEvent')).toBe(true);
    expect(service.updateOrganizationRaffle).not.toHaveBeenCalled();

    page.raffleForm.controls.drawing_datetime.setValue(new Date('2030-01-03T12:00:00Z'));
    page.saveRaffle();
    expect(page.raffleForm.controls.drawing_datetime.hasError('beforeEvent')).toBe(false);
    expect(service.updateOrganizationRaffle).toHaveBeenCalled();
  });
  it('allows the draw date to equal the raffle start date', () => {
    const date = new Date('2030-01-02T12:00:00Z');
    page.raffleForm.patchValue({
      name: 'Raffle',
      description: 'Rules',
      campaign_id: 'campaign',
      event_datetime: date,
      drawing_datetime: date,
      price: 5,
    });
    page.saveRaffle();
    expect(page.raffleForm.controls.drawing_datetime.hasError('beforeEvent')).toBe(false);
    expect(service.updateOrganizationRaffle).toHaveBeenCalled();
  });
  it('reveals every mandatory-field error on empty submission and clears errors when corrected', () => {
    page.raffleBundles.clear();
    page.raffleForm.reset();
    page.raffleForm.controls.price.setValue(null as unknown as number);
    page.saveRaffle();
    for (const field of ['name', 'description', 'event_datetime', 'drawing_datetime', 'price'] as const) {
      expect(page.showFieldError(field)).toBe(true);
    }
    expect(page.raffleForm.controls.campaign_id.touched).toBe(true);
    expect(page.raffleForm.controls.campaign_id.hasError('required')).toBe(true);
    expect(service.updateOrganizationRaffle).not.toHaveBeenCalled();
    page.raffleForm.patchValue({ name: 'Raffle', description: 'Rules', campaign_id: 'campaign', event_datetime: new Date(), drawing_datetime: new Date(), price: 0 });
    for (const field of ['name', 'description', 'event_datetime', 'drawing_datetime', 'price'] as const) {
      expect(page.showFieldError(field)).toBe(false);
    }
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

  it('validates entered ZIPs only for an enabled location', () => {
    const form = page.raffleForm;
    form.patchValue({ requires_location: true, country_code: 'US', postal_code: '123456' });
    expect(form.controls.postal_code.invalid).toBe(true);
    for (const postal of ['92677', '02108', '92677-1234']) {
      form.controls.postal_code.setValue(postal);
      expect(form.controls.postal_code.valid).toBe(true);
    }
    form.patchValue({ country_code: 'CA', postal_code: 'M5V 2T6' });
    expect(form.controls.postal_code.valid).toBe(true);
    form.patchValue({ country_code: 'US', postal_code: 'bad', requires_location: false });
    expect(form.controls.postal_code.valid).toBe(true);
  });

});
