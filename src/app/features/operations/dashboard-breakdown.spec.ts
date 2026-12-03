vi.mock('@syncfusion/ej2-angular-buttons', () => ({ ButtonComponent: class {}, ButtonModule: class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => ({ TextBoxComponent: class {}, TextBoxModule: class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({ DropDownListComponent: class {}, DropDownListModule: class {} }));
vi.mock('@syncfusion/ej2-angular-calendars', () => ({ DateRangePickerComponent: class {}, DateRangePickerModule: class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => ({ StackedColumnDirective: class {}, StackedColumnsDirective: class {}, AggregateColumnDirective: class {}, AggregateColumnsDirective: class {}, AggregateDirective: class {}, AggregatesDirective: class {}, GridComponent: class {}, ColumnsDirective: class {}, ColumnDirective: class {}, GridModule: class {}, SortService: class {} }));
vi.mock('@syncfusion/ej2-angular-charts', () => ({ AccumulationChartComponent: class {}, AccumulationSeriesCollectionDirective: class {}, AccumulationSeriesDirective: class {}, AccumulationChartModule: class {}, AccumulationLegendService: class {}, AccumulationTooltipService: class {}, PieSeriesService: class {} }));
import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { Subject } from 'rxjs';
import { summarizeBreakdown } from './dashboard-breakdown.component';
import { CampaignInventoryComponent } from './campaign-inventory.component';
import { CampaignInventoryRecord } from './campaign-inventory.model';
import { CampaignService } from '../campaign/campaign.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

describe('Shared channel dashboard', () => {
  it('combines source counts across channels without modifying the reporting rows', () => {
    const rows = [{ label: 'Expert', value: 4 }, { label: 'AI Guided', value: 8 }, { label: 'Expert', value: 6 }];
    expect(summarizeBreakdown(rows)).toEqual([{ label: 'Expert', value: 10 }, { label: 'AI Guided', value: 8 }]);
    expect(rows[0].value).toBe(4);
    expect(summarizeBreakdown([])).toEqual([]);
  });
  it('clears the detail pane when filters change or platform access is revoked', () => {
    const access = signal({ allowed: true, can_delegate: false, is_platform_operator: true });
    const pending = new Subject();
    TestBed.configureTestingModule({ providers: [
      { provide: CampaignService, useValue: { getPlatformCampaignInventory: () => pending } },
      { provide: OperationsAccessService, useValue: { access } },
      { provide: AuthSessionService, useValue: { session: signal({ accountId: 'test-operator' }) } },
    ] });
    const inventory = TestBed.runInInjectionContext(() => new CampaignInventoryComponent());
    TestBed.tick();
    const record = { record_id: 'record', organization_id: 'organization', name: 'Test record' } as CampaignInventoryRecord;
    inventory.selected.set(record);
    inventory.filters.search = 'new scope';
    inventory.apply();
    TestBed.tick();
    expect(inventory.selected()).toBeNull();
    inventory.selected.set(record);
    access.set({ allowed: false, can_delegate: false, is_platform_operator: false });
    TestBed.tick();
    expect(inventory.selected()).toBeNull();
    expect(pending.observed).toBe(false);
  });
});
