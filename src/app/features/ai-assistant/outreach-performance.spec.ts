import { OutreachDonorSelectorComponent } from './outreach-donor-selector.component';
import { DialogUtility } from '@syncfusion/ej2-popups';
vi.mock('@syncfusion/ej2-popups', () => ({ DialogUtility: { confirm: vi.fn() } }));
vi.mock('@syncfusion/ej2-angular-navigations', () => ({ AccordionComponent: class {}, AccordionItemsDirective: class {}, AccordionItemDirective: class {}, AccordionModule: class {} }));
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { AiAssistantPage } from './ai-assistant.page';
import { vi } from 'vitest';
import { of, throwError } from 'rxjs';

// These checks exercise editing state, without loading Syncfusion's browser widgets.
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ SwitchComponent: class {}, SwitchModule: class {}, ButtonComponent: class {}, CheckBoxComponent: class {}, RadioButtonComponent: class {}, ButtonModule: class {}, CheckBoxModule: class {}, RadioButtonModule: class {} }));
vi.mock('@syncfusion/ej2-angular-calendars', () => ({ DateTimePickerComponent: class {}, DateTimePickerModule: class {}, DatePickerComponent: class {}, DatePickerModule: class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({ DropDownListComponent: class {}, MultiSelectComponent: class {}, DropDownListModule: class {}, MultiSelectModule: class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => ({ GridComponent: class {}, ColumnsDirective: class {}, ColumnDirective: class {}, AggregateColumnDirective: class {}, AggregateColumnsDirective: class {}, AggregateDirective: class {}, AggregatesDirective: class {}, RowDDService: class {}, GridModule: class {}, PageService: class {}, SearchService: class {}, SortService: class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => ({ NumericTextBoxComponent: class {}, TextBoxComponent: class {}, NumericTextBoxModule: class {}, TextBoxModule: class {}, UploaderModule: class {}, UploaderComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => ({ DialogUtility: { confirm: vi.fn() }, DialogComponent: class {}, DialogModule: class {} }));


import { Subject } from 'rxjs';
import { emailPerformance, performanceTaskChannel } from './outreach-performance.model';

describe('Outreach performance compatibility', () => {
  function pageWithApi() {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    vi.spyOn(page as any, 'requireSession').mockReturnValue({ account_id: 'org', organization_id: 'org', account_type: 'organization' });
    return page;
  }
  it('preserves backend rates and distinguishes missing metrics from actual zero', () => {
    const result = emailPerformance({ trackable_mails: '12', opened_mails: 0, ctr: '27.5', clicked_link_mails: null, converted_mails: 'bad', amount: null });
    expect(result.delivered).toBe(12);
    expect(result.opened).toBe(0);
    expect(result.clickRate).toBe(27.5);
    expect(result.clicked).toBeNull();
    expect(result.converted).toBeNull();
    expect(result.amount).toBe(0);
  });
  it('recognizes email, SMS and social without attributing opens to SMS', () => {
    expect(performanceTaskChannel({ asset_type: 'sms' })).toBe('SMS');
    expect(performanceTaskChannel({ asset_type: 'social_facebook' })).toBe('Social Media');
    const page = pageWithApi();
    page.performanceLoaded.set(true);
    page.performanceRow.set({ opened_mails: 8 });
    expect(page.performanceChannelRows().find(row => row.channel === 'SMS')?.opened).toBe('—');
  });
  it('loads automatically using the existing selected task identity and query', () => {
    const page = pageWithApi();
    const run = vi.spyOn((page as any).ai, 'runSql').mockReturnValue(of({ data_set: [{ trackable_mails: 3, opened_mails: 2, open_rate: 66.67, ctr: 50 }] }));
    page.selectPerformanceTask('task-one');
    expect(run).toHaveBeenCalledTimes(1);
    expect(run.mock.calls[0][0]).toContain("sourcetypeid in ('task-one')");
    expect(run.mock.calls[0][0]).toContain("deliverystatus='delivery'");
    expect(page.performance().openRate).toBe(66.67);
    page.selectPerformanceTask('task-one');
    expect(run).toHaveBeenCalledTimes(1);
  });
  it('ignores late responses from a previous task', () => {
    const page = pageWithApi();
    const first = new Subject<any>(); const second = new Subject<any>();
    vi.spyOn((page as any).ai, 'runSql').mockReturnValueOnce(first).mockReturnValueOnce(second);
    page.selectPerformanceTask('first'); page.selectPerformanceTask('second');
    second.next({ data_set: [{ opened_mails: 9 }] });
    first.next({ data_set: [{ opened_mails: 1 }] });
    expect(page.performance().opened).toBe(9);
    expect(page.performanceTaskId()).toBe('second');
  });
  it('keeps the page usable on failure and allows a retry', () => {
    const page = pageWithApi();
    const run = vi.spyOn((page as any).ai, 'runSql').mockReturnValueOnce(throwError(() => new Error('offline'))).mockReturnValueOnce(of({ data_set: [{ opened_mails: 0 }] }));
    page.selectPerformanceTask('task');
    expect(page.performanceError()).toContain('retry');
    expect(page.performanceLoaded()).toBe(false);
    expect(page.performanceLoading()).toBe(false);
    page.loadPerformance();
    expect(run).toHaveBeenCalledTimes(2);
    expect(page.performanceLoaded()).toBe(true);
    expect(page.performanceError()).toBe('');
  });
});
