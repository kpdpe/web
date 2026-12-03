vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
import { SearchComponent } from './search.component';

describe('Shared search and report export', () => {
  it('publishes the current text before submitting and does not submit during typing', () => {
    const search = new SearchComponent();
    const events: string[] = [];
    search.searchModelChange.subscribe(value => events.push(value));
    search.searchSubmitted.subscribe(() => events.push('submit'));
    search.searchModel = 'joe-orgtest';
    search.search();
    expect(events).toEqual(['joe-orgtest']);
    events.length = 0;
    search.submitSearch();
    expect(events).toEqual(['joe-orgtest', 'submit']);
    events.length = 0;
    search.searchModel = '';
    search.submitSearch();
    expect(events).toEqual(['', 'submit']);
  });

  it('searches the supplied grid and emits the source filter values', () => {
    const page = new SearchComponent();
    const search = vi.fn();
    page.grid = { search, getColumns: () => [], excelExport: vi.fn() };
    page.searchModel = 'donor';
    page.search();
    expect(search).toHaveBeenCalledWith('donor');
    const payType = vi.fn();
    const channel = vi.fn();
    page.selectPayType.subscribe(payType);
    page.selectChannel.subscribe(channel);
    page.onPayTypeChange({ itemData: { value: 'pledge' } });
    page.onChannelChange({ itemData: { value: 'STORE' } });
    page.setSelectedChannel('Auction');
    expect(payType).toHaveBeenCalledWith('pledge');
    expect(channel).toHaveBeenCalledWith('store');
    expect(page.selectedChannel).toBe('auction');
  });

  it('exports source-only report columns without changing the displayed grid', async () => {
    const page = new SearchComponent();
    const columns = [
      { field: 'applicationfeeamt', visible: false },
      { field: 'totalAmount', visible: true },
      { field: 'privateColumn', visible: false },
    ];
    const excelExport = vi.fn().mockResolvedValue(undefined);
    page.grid = { search: vi.fn(), getColumns: vi.fn().mockReturnValue(columns), excelExport };
    page.exportFileName = 'Class Promocode Usage.xlsx';
    await page.exporToExcel();
    expect(excelExport).toHaveBeenCalledWith({
      fileName: 'Class Promocode Usage.xlsx',
      includeHiddenColumn: true,
      columns: [
        { field: 'applicationfeeamt', visible: false },
        { field: 'totalAmount', visible: true },
      ],
    });
    expect(columns[0].visible).toBe(false);
    expect(columns[1].visible).toBe(true);
  });

  it('clears pending export state after rejection and supports retry', async () => {
    const page = new SearchComponent();
    const excelExport = vi
      .fn()
      .mockRejectedValueOnce(new Error('Export failed'))
      .mockResolvedValue(undefined);
    page.grid = { search: vi.fn(), getColumns: () => [], excelExport };
    await page.exporToExcel();
    expect(page.exporting()).toBe(false);
    expect(page.exportError()).toContain('Unable to export');
    await page.exporToExcel();
    expect(page.exportError()).toBe('');
  });
});
