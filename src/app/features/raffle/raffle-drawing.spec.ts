vi.mock('@syncfusion/ej2-angular-navigations', () => ({ MenuModule: class {}, MenuComponent: class {}, MenuItemsDirective: class {}, MenuItemDirective: class {}, ToolbarModule: class {}, TabModule: class {}, SidebarModule: class {} }));
vi.mock('@syncfusion/ej2-angular-calendars', () => ({ TimePickerModule: class {}, TimePickerComponent: class {}, DatePickerModule: class {}, DatePickerComponent: class {}, DateTimePickerModule: class {}, DateTimePickerComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => ({ DialogModule: class {}, DialogComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ RadioButtonModule: class {}, RadioButtonComponent: class {}, CheckBoxModule: class {}, CheckBoxComponent: class {}, ButtonModule: class {}, ButtonComponent: class {}, SwitchModule: class {}, SwitchComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => ({ TextBoxModule: class {}, TextBoxComponent: class {}, NumericTextBoxModule: class {}, NumericTextBoxComponent: class {}, UploaderModule: class {}, UploaderComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => ({ AggregateColumnDirective: class {}, AggregateColumnsDirective: class {}, AggregateDirective: class {}, AggregatesDirective: class {}, PageService: class {}, SortService: class {}, SearchService: class {}, GridModule: class {}, GridComponent: class {}, ColumnsDirective: class {}, ColumnDirective: class {}, RowDDService: class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({ ComboBoxModule: class {}, ComboBoxComponent: class {}, DropDownListModule: class {}, DropDownListComponent: class {}, MultiSelectModule: class {}, MultiSelectComponent: class {} }));

import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { RaffleManagementPage } from './raffle-management.page';
import { RaffleService } from './raffle.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

describe('Raffle Start Wheel validation', () => {
  let page: RaffleManagementPage;
  const draw = vi.fn();
  beforeEach(() => {
    draw.mockClear();
    TestBed.configureTestingModule({ providers: [
      { provide: ActivatedRoute, useValue: { snapshot: { data: {} } } },
      { provide: Router, useValue: { navigate: vi.fn() } },
      { provide: AuthSessionService, useValue: { session: () => ({ accountId: 'org', accountType: 'organization' }) } },
      { provide: RaffleService, useValue: { drawRafflePrize: draw } },
    ] });
    page = TestBed.runInInjectionContext(() => new RaffleManagementPage());
    page.selectedRaffleId.set('raffle');
    page.raffles.set([{ event_id: 'raffle', drawing_datetime: '2020-01-01T00:00:00Z' }]);
    page.prizes.set([{ raffle_prize_id: 'prize', available_quantity: 1 }]);
  });
  it('explains that a prize must be selected', () => {
    page.startWheel();
    expect(page.statusMessage()).toContain('Select an available raffle prize');
    expect(page.wheelSpinning()).toBe(false);
    expect(draw).not.toHaveBeenCalled();
  });
  it('explains that prizes must be available', () => {
    page.prizes.set([]); page.startWheel();
    expect(page.statusMessage()).toContain('No prizes are available');
    expect(page.wheelSpinning()).toBe(false);
  });
  it('rejects exhausted prizes even if previously selected', () => {
    page.selectedPrizeId.set('prize');
    page.prizes.set([{ raffle_prize_id: 'prize', available_quantity: 0 }]);
    page.startWheel(); expect(page.wheelSpinning()).toBe(false);
    expect(page.statusType()).toBe('error');
  });
  it.each([
    {date: '', message: 'Set a valid Draw Date Time'},
    {date: '2999-01-01T00:00:00Z', message: 'drawing time has not been reached'},
  ])('explains an invalid or future drawing time: $date', ({date, message}) => {
    page.selectedPrizeId.set('prize');
    page.raffles.set([{ event_id: 'raffle', drawing_datetime: date }]);
    page.startWheel(); expect(page.statusMessage()).toContain(message);
    expect(page.wheelSpinning()).toBe(false);
  });
  it('explains unavailable raffle details', () => {
    page.raffles.set([]); page.startWheel();
    expect(page.statusMessage()).toContain('Raffle details are unavailable');
  });
  it('starts a ready wheel and replaces prior validation without drawing a winner', () => {
    page.startWheel();
    page.selectPrize(page.prizes()[0]); page.startWheel();
    expect(page.wheelSpinning()).toBe(true);
    expect(page.statusType()).toBe('info');
    expect(page.statusMessage()).toContain('Wheel started');
    expect(draw).not.toHaveBeenCalled();
  });
});
