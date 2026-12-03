import { TestBed } from '@angular/core/testing';
import {
  HttpHandlerFn,
  HttpRequest,
  provideHttpClient,
  withInterceptors,
} from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { AssetDownloadService } from './asset-download.service';

describe('Asset downloads', () => {
  let service: AssetDownloadService;
  const fetchMock = vi.fn();
  const interceptor = vi.fn((request: HttpRequest<unknown>, next: HttpHandlerFn) =>
    next(
      request.clone({
        setHeaders: {
          Authorization: 'Bearer private',
          'X-Authorization-SP': 'private',
        },
      }),
    ),
  );

  beforeEach(() => {
    vi.resetAllMocks();
    vi.stubGlobal('fetch', fetchMock);
    TestBed.configureTestingModule({
      providers: [provideHttpClient(withInterceptors([interceptor]))],
    });
    service = TestBed.inject(AssetDownloadService);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it.each([
    'javascript:alert(1)',
    'data:text/html,hello',
    'blob:https://example.org/id',
    '/relative',
    'https://user:pass@example.org/file',
  ])('rejects unsafe URL %s before fetching', async (url) => {
    await expect(firstValueFrom(service.fetchBlob(url))).rejects.toThrow('invalid download link');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('fetches a blob without auth interceptors, cookies, referrer, or redirects', async () => {
    const blob = new Blob(['pdf'], { type: 'application/pdf' });
    fetchMock.mockResolvedValue({
      ok: true,
      blob: () => Promise.resolve(blob),
    });
    expect(
      await firstValueFrom(service.fetchBlob('https://cdn.example.org/file?signature=abc')),
    ).toBe(blob);
    expect(fetchMock).toHaveBeenCalledWith('https://cdn.example.org/file?signature=abc', {
      signal: expect.any(AbortSignal),
      cache: 'no-store',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      redirect: 'error',
    });
    expect(interceptor).not.toHaveBeenCalled();
  });

  it.each(['http', 'empty', 'network'])(
    'reports %s errors without a URL fallback',
    async (failure) => {
      const open = vi.spyOn(window, 'open').mockReturnValue(null);
      if (failure === 'network') fetchMock.mockRejectedValue(new Error('CORS'));
      else
        fetchMock.mockResolvedValue({
          ok: failure !== 'http',
          blob: () => Promise.resolve(new Blob([])),
        });
      await expect(firstValueFrom(service.fetchBlob('https://example.org/file'))).rejects.toThrow(
        'Unable to download',
      );
      expect(open).not.toHaveBeenCalled();
    },
  );

  it('aborts the underlying request on unsubscribe', () => {
    fetchMock.mockReturnValue(new Promise(() => {}));
    const subscription = service.fetchBlob('https://example.org/file').subscribe();
    const signal = fetchMock.mock.calls[0][1].signal as AbortSignal;
    expect(signal.aborted).toBe(false);
    subscription.unsubscribe();
    expect(signal.aborted).toBe(true);
  });

  it.each([
    ['poster', 'poster.pdf'],
    ['qrcode', 'QrCode.png'],
  ] as const)('saves %s using the source filename and releases the blob URL', (kind, filename) => {
    vi.useFakeTimers();
    const create = vi.fn(() => 'blob:test');
    const revoke = vi.fn();
    vi.stubGlobal(
      'URL',
      class extends URL {
        static override createObjectURL = create;
        static override revokeObjectURL = revoke;
      },
    );
    let clicked: HTMLAnchorElement | undefined;
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      clicked = this;
      expect(document.body.contains(this)).toBe(true);
    });
    const blob = new Blob(['file']);
    service.save(blob, kind);
    expect(create).toHaveBeenCalledWith(blob);
    expect(clicked?.download).toBe(filename);
    expect(clicked?.getAttribute('href')).toBe('blob:test');
    expect(document.body.contains(clicked!)).toBe(false);
    vi.runAllTimers();
    expect(revoke).toHaveBeenCalledWith('blob:test');
  });
});
