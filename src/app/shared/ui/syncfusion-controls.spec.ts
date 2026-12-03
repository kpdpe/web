import { TestBed } from '@angular/core/testing';
import { DialogUtility } from '@syncfusion/ej2-popups';
import { SelectedEventArgs } from '@syncfusion/ej2-angular-inputs';
let confirmAction: typeof import('./confirm-action').confirmAction;
import { FilePickerComponent } from './file-picker.component';

vi.mock('@syncfusion/ej2-popups', () => ({ DialogUtility: { confirm: vi.fn() } }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));

describe('Shared Syncfusion controls', () => {
  beforeEach(async () => {
    // Angular's bundled test chunks can retain a different suite's popup mock.
    // Reload the helper after this suite's factory is installed.
    vi.resetModules();
    ({ confirmAction } = await import('./confirm-action'));
  });
  it('resolves confirmation only when Confirm is selected', async () => {
    let options: any;
    const dialog = { hide: vi.fn(() => options.close()), destroy: vi.fn() };
    vi.mocked(DialogUtility.confirm).mockImplementation(value => { options = value; return dialog as any; });
    const confirmation = confirmAction('Delete this item?');
    options.okButton.click();
    expect(await confirmation).toBe(true);
    expect(dialog.destroy).toHaveBeenCalledOnce();
  });
  it('treats closing or cancelling the dialog as cancellation', async () => {
    let options: any;
    const dialog = { hide: () => options.close(), destroy: vi.fn() };
    vi.mocked(DialogUtility.confirm).mockImplementation(value => { options = value; return dialog as any; });
    const closed = confirmAction('Delete?'); options.close(); expect(await closed).toBe(false);
    const cancelled = confirmAction('Delete?'); options.cancelButton.click(); expect(await cancelled).toBe(false);
  });
  it('passes the selected file to the existing upload handler and rejects invalid selections', () => {
    const picker = TestBed.runInInjectionContext(() => new FilePickerComponent());
    const selected = vi.spyOn(picker.selected, 'emit');
    const file = new File(['image'], 'image.png', { type: 'image/png' });
    picker.select({ filesData: [{ rawFile: file, statusCode: '1' }] } as unknown as SelectedEventArgs);
    expect(selected).toHaveBeenCalledWith(file);
    picker.select({ filesData: [{ rawFile: file, statusCode: '0' }] } as unknown as SelectedEventArgs);
    picker.select({ filesData: [] } as unknown as SelectedEventArgs);
    expect(selected).toHaveBeenCalledOnce();
  });
});
