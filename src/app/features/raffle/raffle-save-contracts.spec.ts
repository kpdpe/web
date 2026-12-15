vi.mock('@syncfusion/ej2-angular-navigations', () => ({ MenuModule: class {}, MenuComponent: class {}, MenuItemsDirective: class {}, MenuItemDirective: class {}, ToolbarModule: class {}, TabModule: class {}, SidebarModule: class {} }));
vi.mock('@syncfusion/ej2-angular-calendars', () => ({ TimePickerModule: class {}, TimePickerComponent: class {}, DatePickerModule: class {}, DatePickerComponent: class {}, DateTimePickerModule: class {}, DateTimePickerComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => ({ DialogModule: class {}, DialogComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ RadioButtonModule: class {}, RadioButtonComponent: class {}, CheckBoxModule: class {}, CheckBoxComponent: class {}, ButtonModule: class {}, ButtonComponent: class {}, SwitchModule: class {}, SwitchComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => ({ TextBoxModule: class {}, TextBoxComponent: class {}, NumericTextBoxModule: class {}, NumericTextBoxComponent: class {}, UploaderModule: class {}, UploaderComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => ({ AggregateColumnDirective: class {}, AggregateColumnsDirective: class {}, AggregateDirective: class {}, AggregatesDirective: class {}, PageService: class {}, SortService: class {}, SearchService: class {}, GridModule: class {}, GridComponent: class {}, ColumnsDirective: class {}, ColumnDirective: class {}, RowDDService: class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({ ComboBoxModule: class {}, ComboBoxComponent: class {}, DropDownListModule: class {}, DropDownListComponent: class {}, MultiSelectModule: class {}, MultiSelectComponent: class {} }));


import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { RaffleEditPage } from './raffle-edit.page';
import { RafflePrizeEditPage } from './raffle-prize-edit.page';

describe('Raffle saves against the HTTP contract', () => {
  let http: HttpTestingController;
  const session = { accountType: 'organization', accountId: 'org-1', organizationId: '' };
  const navigate = vi.fn();
  beforeEach(() => {
    session.accountType = 'organization';
    session.accountId = 'org-1';
    session.organizationId = '';
    navigate.mockClear();
    TestBed.configureTestingModule({ providers: [
      provideHttpClient(), provideHttpClientTesting(),
      { provide: AuthSessionService, useValue: { session: () => session } },
      { provide: Router, useValue: { navigate } },
      { provide: ActivatedRoute, useValue: { snapshot: {
        data: {}, paramMap: convertToParamMap({}), queryParamMap: convertToParamMap({}),
      } } },
    ] });
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());

  it.each(['organization', 'staff'])('creates a prize with explicit parent/owner IDs for %s', accountType => {
    session.accountType = accountType;
    if (accountType === 'staff') { session.accountId = 'staff-1'; session.organizationId = 'org-1'; }
    const page = TestBed.runInInjectionContext(() => new RafflePrizeEditPage());
    page.raffleId = 'raffle-1';
    page.prizeForm.patchValue({ name: 'Weekend trip', description: 'Two nights', quantity: 1, prize_value: 125 });
    page.previewUrl.set('data:image/png;base64,aGVsbG8=');
    Object.assign(page, { uploadedImage: 'aGVsbG8=' });
    page.savePrize();
    const save = http.expectOne(r => r.method === 'POST' && r.url.endsWith('/organization/org-1/raffles/raffle-1/prizes'));
    expect(save.request.body).toMatchObject({ owner_account_id: 'org-1', event_id: 'raffle-1',
      raffle_prize: { name: 'Weekend trip', image: 'aGVsbG8=', quantity: 1, prize_value: 125 } });
    expect(save.request.body).not.toHaveProperty('raffle_prize_id');
    page.savePrize();
    http.expectNone(r => r.method === 'POST');
    save.flush({ errorMessage: JSON.stringify({ Status: 409, Message: 'A prize named Weekend trip already exists.' }) },
      { status: 400, statusText: 'Bad Request' });
    expect(page.statusMessage()).toBe('A prize named Weekend trip already exists.');
    expect(page.saving()).toBe(false);
    expect(page.prizeForm.controls.name.value).toBe('Weekend trip');
    expect(navigate).not.toHaveBeenCalled();
    page.savePrize();
    http.expectOne(r => r.method === 'POST').flush('prize-1');
    expect(navigate).toHaveBeenCalled();
  });

  it.each([
    'Minimium of 1 prize is required to open the raffle event!',
    'This event is expired! Update is not allow.',
  ])('preserves the editor when opening is rejected: %s', message => {
    const page = TestBed.runInInjectionContext(() => new RaffleEditPage());
    page.raffleId = 'raffle-1';
    page.raffleForm.patchValue({ name: 'Raffle', description: 'Rules', campaign_id: 'campaign-1',
      event_datetime: new Date('2030-01-01T12:00:00Z'), drawing_datetime: new Date('2030-01-02T12:00:00Z'),
      price: 5, open: true });
    page.saveRaffle();
    const save = http.expectOne(r => r.method === 'PUT' && r.url.endsWith('/organization/org-1/raffles/raffle-1'));
    expect(save.request.body).toMatchObject({ owner_account_id: 'org-1', event_id: 'raffle-1', open: true });
    save.flush({ Status: 400, Message: message }, { status: 400, statusText: 'Bad Request' });
    expect(page.statusMessage()).toBe(message);
    expect(page.raffleForm.controls.open.value).toBe(true);
    expect(page.saving()).toBe(false);
    expect(navigate).not.toHaveBeenCalled();
  });
});
