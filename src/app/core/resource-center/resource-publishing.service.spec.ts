import { ApiClientService } from '../api/api-client.service';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { appEnvironment } from '../config/app-environment';
import { blankResource, canPromoteResources, ResourcePublishingService } from './resource-publishing.service';

describe('Resource publishing', () => {
  let service: ResourcePublishingService;
  let http: HttpTestingController;
  const base = appEnvironment.apiBaseUrl;
  beforeEach(() => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting(), { provide: ApiClientService, useFactory: (client: HttpClient) => new ApiClientService(client), deps: [HttpClient] }] });
    service = TestBed.inject(ResourcePublishingService); http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());
  afterEach(() => vi.unstubAllGlobals());
  function video(): File {
    const file = new File([new Uint8Array(24)], 'webinar.mp4', { type: 'video/mp4' });
    vi.spyOn(file, 'slice').mockImplementation((start, end) => ({ size: (end ?? 24) - (start ?? 0), arrayBuffer: async () => new TextEncoder().encode('0000ftypisom0000000000000').buffer }) as Blob);
    return file;
  }
  it('defaults legacy content to Website and persists Marketing Email', async () => {
    expect(blankResource().visibility).toBe('website');
    const loaded = service.get('legacy');
    http.expectOne(`${base}/resources/manage/legacy`).flush({ content_id: 'legacy', title: 'Legacy' });
    expect((await loaded).visibility).toBe('website');
    const saved = service.save({ ...blankResource(), title: 'Campaign', visibility: 'marketing_email' });
    const request = http.expectOne(`${base}/resources/articles`);
    expect(request.request.body.content.visibility).toBe('marketing_email');
    request.flush({ content_id: 'email' });
    expect(await saved).toBe('email');
    const email = service.get('email');
    http.expectOne(`${base}/resources/manage/email`).flush({ content_id: 'email', visibility: 'marketing_email' });
    expect((await email).visibility).toBe('marketing_email');
  });

  it('saves and reloads a URL-only external article', async () => {
    const pending = service.save({ ...blankResource(), title: 'Online article', type: 'external', external_url: ' https://example.org/story ' });
    const request = http.expectOne(`${base}/resources/articles`);
    expect(request.request.body.content).toMatchObject({ type: 'external', external_url: 'https://example.org/story', body: '', article_type: '' });
    request.flush({ content_id: 'external-id' });
    expect(await pending).toBe('external-id');
    const loaded = service.get('external-id');
    http.expectOne(`${base}/resources/manage/external-id`).flush({ content_id: 'external-id', title: 'Online article', type: 'external', external_url: 'https://example.org/story' });
    expect((await loaded).external_url).toBe('https://example.org/story');
  });
  it('rejects missing and unsafe external URLs before saving', async () => {
    for (const url of ['', 'javascript:alert(1)', 'https://user:pass@example.org/a', '//example.org/a']) {
      await expect(service.save({ ...blankResource(), type: 'external', external_url: url })).rejects.toThrow('valid HTTP');
    }
    http.expectNone(`${base}/resources/articles`);
  });
  it('rejects invalid video before requesting an upload session', async () => {
    await expect(service.uploadVideo(new File(['fake'], 'wrong.mov'), () => {}, new AbortController().signal)).rejects.toThrow('MP4');
    const fake = video(); vi.spyOn(fake, 'slice').mockReturnValue({ arrayBuffer: async () => new Uint8Array(12).buffer } as Blob);
    await expect(service.uploadVideo(fake, () => {}, new AbortController().signal)).rejects.toThrow('not an MP4');
  });
  it('uploads chunks directly, retries a failed chunk, then completes the attachment', async () => {
    const puts: string[] = []; const progress = vi.fn();
    vi.stubGlobal('XMLHttpRequest', class {
      status = 200; upload = {}; onload!: () => void; open(method: string, url: string) { expect(method).toBe('PUT'); puts.push(url); }
      send() { this.status = puts.length === 1 ? 503 : 200; queueMicrotask(() => this.onload()); }
    });
    const promise = service.uploadVideo(video(), progress, new AbortController().signal, 'webinar');
    await vi.waitFor(() => { const request = http.expectOne(`${base}/resources/videos/start`); expect(request.request.body.video.format).toBe('webinar'); request.flush({ document_id: 'video-id', part_size: 12, part_urls: ['https://s3.example/one', 'https://s3.example/two'] }); });
    const asset = { document_id: 'video-id', url: 'https://resources.example/video.mp4', size_bytes: 24 };
    await vi.waitFor(() => http.expectOne(`${base}/resources/videos/complete`).flush(asset));
    expect((await promise).filename).toBe('webinar.mp4');
    expect(puts).toEqual(['https://s3.example/one', 'https://s3.example/one', 'https://s3.example/two']);
    expect(progress).toHaveBeenLastCalledWith(100);
  });
  it('aborts the active transfer and cleans up without completing it', async () => {
    const controller = new AbortController(); let started = false;
    vi.stubGlobal('XMLHttpRequest', class {
      upload = {}; onabort!: () => void; open() {} send() { started = true; } abort() { this.onabort(); }
    });
    const promise = service.uploadVideo(video(), () => {}, controller.signal);
    const rejected = expect(promise).rejects.toThrow('cancelled');
    await vi.waitFor(() => http.expectOne(`${base}/resources/videos/start`).flush({ document_id: 'video-id', part_size: 24, part_urls: ['https://s3.example/one'] }));
    await vi.waitFor(() => expect(started).toBe(true)); controller.abort();
    await vi.waitFor(() => http.expectOne(`${base}/resources/videos/cancel`).flush({ cancelled: true }));
    await rejected; http.expectNone(`${base}/resources/videos/complete`);
  });
  it('archives separately from permanent deletion', async () => {
    const archive = service.archive('saved/id');
    const archived = http.expectOne(`${base}/resources/articles/saved%2Fid/archive`);
    expect(archived.request.method).toBe('POST');
    archived.flush({ status: 'archived' });
    await archive;
    const deletion = service.delete('saved/id');
    const deleted = http.expectOne(`${base}/resources/articles/saved%2Fid`);
    expect(deleted.request.method).toBe('DELETE');
    deleted.flush({ removed: true });
    await deletion;
  });
  it('keeps drafts separate from the public catalog' , async () => {
    const promise = service.list();
    http.expectOne(`${base}/resources/manage`).flush([{ ...blankResource(), title: 'Draft' }]);
    expect((await promise)[0].status).toBe('draft');
  });
  it('creates a draft, then explicitly publishes it', async () => {
    const save = service.save({ ...blankResource(), title: 'Newsletter' });
    const request = http.expectOne(`${base}/resources/articles`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body.content.status).toBe('draft');
    request.flush({ content_id: 'new-id' });
    expect(await save).toBe('new-id');
    const publish = service.setPublished('new-id', true);
    const publication = http.expectOne(`${base}/resources/articles/new-id/publish`);
    expect(publication.request.method).toBe('POST'); publication.flush({ status: 'published' });
    await publish;
  });
  it('uploads each unique embedded image once and substitutes its URL in the HTML', async () => {
    const image = 'data:image/png;base64,iVBORw0KGgo=';
    const source = `<!doctype html><html><body><img src="${image}"><img src="${image}"></body></html>`;
    const file = new File([], 'September-newsletter.html');
    Object.defineProperty(file, 'text', { value: async () => source });
    const uploaded: File[] = [];
    vi.spyOn(service, 'upload').mockImplementation(async (input) => {
      uploaded.push(input);
      return { document_id: `id-${uploaded.length}`, url: `https://example.com/asset-${uploaded.length}`, filename: input.name, content_type: input.type, size_bytes: input.size };
    });
    await service.uploadNewsletter(file, () => {});
    expect(uploaded).toHaveLength(2);
    expect(uploaded[0].name).toMatch(/^September-newsletter-[a-f0-9-]{36}-image-1\.png$/);
    expect(uploaded[1].name).toMatch(/^September-newsletter-[a-f0-9-]{36}\.html$/);
    expect(service.upload).toHaveBeenLastCalledWith(expect.any(File), 'newsletter');
    const output = await new Promise<string>((resolve) => {
      const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.readAsText(uploaded[1]);
    });
    expect(output).not.toContain('data:image');
    expect(output.match(/https:\/\/example.com\/asset-1/g)).toHaveLength(2);
    expect(output).toContain('<!doctype html>');
  });
  it('uses different storage filenames when the same design is imported again', async () => {
    const file = new File([], 'newsletter.html');
    Object.defineProperty(file, 'text', { value: async () => '<html><body>News</body></html>' });
    const names: string[] = [];
    vi.spyOn(service, 'upload').mockImplementation(async (input) => {
      names.push(input.name);
      return { document_id: 'id', url: 'https://example.com/file', filename: input.name, content_type: input.type, size_bytes: input.size };
    });
    await service.uploadNewsletter(file, () => {});
    await service.uploadNewsletter(file, () => {});
    expect(names).toHaveLength(2);
    expect(names[0]).not.toBe(names[1]);
    expect(file.name).toBe('newsletter.html');
  });
  it('rejects oversized assets without an API request', async () => {
    await expect(service.upload(new File([new Uint8Array(3 * 1024 * 1024 + 1)], 'large.pdf'))).rejects.toThrow('3 MiB');
  });
  it('promotes the selected saved resource without calling publish', async () => {
    const result = { content_id: 'prod-id', status: 'draft', reused: false, source_content_id: 'dev-id', source_revision: 'revision' };
    const promotion = service.promote('dev-id');
    const request = http.expectOne(`${base}/resources/articles/dev-id/promote`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({});
    request.flush(result);
    expect(await promotion).toEqual(result);
  });

  it('only exposes promotion for the development API', () => {
    expect(canPromoteResources('https://api.gogiveanywhere.com/dev')).toBe(true);
    expect(canPromoteResources('https://api.gogiveanywhere.com/dev/')).toBe(true);
    expect(canPromoteResources('https://api.gogiveanywhere.com/prod')).toBe(false);
    expect(canPromoteResources('https://api.gogiveanywhere.com/prod/')).toBe(false);
    expect(canPromoteResources('')).toBe(false);
  });
  it('does not send promotion requests from production even if called directly', async () => {
    Object.defineProperty(service, 'canPromote', { value: false });
    await expect(service.promote('saved-id')).rejects.toThrow('only available in development');
    http.expectNone(`${base}/resources/articles/saved-id/promote`);
  });

});
