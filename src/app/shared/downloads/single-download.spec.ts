import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { AssetDownloadService, fetchAssetWithFallback } from './asset-download.service';
import { DownloadFallbackComponent } from './download-fallback.component';

describe('Single download action', () => {
  it('opens the file automatically exactly once when direct transfer fails', () => {
    const downloads = { fetchBlob: vi.fn(() => throwError(() => new Error('CORS'))), openFallback: vi.fn() };
    const onFallback = vi.fn();
    fetchAssetWithFallback(downloads as unknown as AssetDownloadService, 'https://example.org/qr.png', { onFallback }).subscribe();
    expect(downloads.openFallback).toHaveBeenCalledExactlyOnceWith('https://example.org/qr.png');
    expect(onFallback).toHaveBeenCalledExactlyOnceWith('https://example.org/qr.png');
  });

  it('does not open a second file after a successful download', () => {
    const blob = new Blob(['qr']);
    const downloads = { fetchBlob: vi.fn(() => of(blob)), openFallback: vi.fn() };
    const received = vi.fn();
    fetchAssetWithFallback(downloads as unknown as AssetDownloadService, 'https://example.org/qr.png', { onFallback: vi.fn() }).subscribe(received);
    expect(received).toHaveBeenCalledWith(blob);
    expect(downloads.openFallback).not.toHaveBeenCalled();
  });

  it('does not open a fallback after the account or selection changes', () => {
    const downloads = { fetchBlob: vi.fn(() => throwError(() => new Error('CORS'))), openFallback: vi.fn() };
    const onFallback = vi.fn();
    fetchAssetWithFallback(downloads as unknown as AssetDownloadService, 'https://example.org/qr.png', { onFallback, isCurrent: () => false }).subscribe();
    expect(downloads.openFallback).not.toHaveBeenCalled();
    expect(onFallback).not.toHaveBeenCalled();
  });

  it('provides a safe recovery link when the automatic fallback did not open', async () => {
    await TestBed.configureTestingModule({ imports: [DownloadFallbackComponent] }).compileComponents();
    const fixture = TestBed.createComponent(DownloadFallbackComponent);
    fixture.componentInstance.url = 'https://example.org/file.pdf';
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('save it from there');
    const link = element.querySelector('a')!;
    expect(link.href).toBe('https://example.org/file.pdf');
    expect(link.target).toBe('_blank');
    expect(link.rel).toBe('noopener noreferrer');
  });
});
