import { TestBed } from '@angular/core/testing';
import { CodeSnippetDialogComponent } from './code-snippet-dialog.component';
import { AssetDownloadService } from './asset-download.service';

describe('Shared HTML download popup', () => {
  const downloads = { saveHtml: vi.fn() };
  beforeEach(() => {
    vi.resetAllMocks();
    TestBed.configureTestingModule({ providers: [{ provide: AssetDownloadService, useValue: downloads }] });
  });

  it('shows code as text and downloads only when requested', async () => {
    const fixture = TestBed.createComponent(CodeSnippetDialogComponent);
    fixture.componentRef.setInput('snippet', { code: '<iframe src="https://example.org"></iframe>', filename: 'donate_page' });
    fixture.detectChanges();
    await fixture.whenStable();
    const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
    expect(textarea.readOnly).toBe(true);
    expect(textarea.value).toContain('<iframe');
    expect(fixture.nativeElement.querySelector('iframe')).toBeNull();
    expect(downloads.saveHtml).not.toHaveBeenCalled();
    fixture.componentInstance.download();
    expect(downloads.saveHtml).toHaveBeenCalledWith('<iframe src="https://example.org"></iframe>', 'donate_page');
    fixture.destroy();
  });

  it('copies exact code and offers manual copying when clipboard access fails', async () => {
    const fixture = TestBed.createComponent(CodeSnippetDialogComponent);
    fixture.componentRef.setInput('snippet', { code: '<a>Give</a>', filename: 'donate_button' });
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
    await fixture.componentInstance.copy();
    expect(writeText).toHaveBeenCalledWith('<a>Give</a>');
    writeText.mockRejectedValue(new Error('Denied'));
    await fixture.componentInstance.copy();
    expect(fixture.componentInstance.message()).toContain('manually');
    expect(fixture.componentInstance.copying()).toBe(false);
    fixture.destroy();
  });
});
