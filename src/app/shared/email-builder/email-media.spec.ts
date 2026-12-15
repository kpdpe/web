import { ChangeDetectorRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { describe, expect, it, vi, afterEach } from 'vitest';
import { of, Subject } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { ApiClientService } from '../../core/api/api-client.service';
import { EmailMediaService, validEmailMedia, validateMediaFile, EmailMediaItem } from './email-media.service';
import { EmailMediaLibraryComponent } from './email-media-library.component';
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
import { DialogUtility } from '@syncfusion/ej2-popups';
vi.mock('@syncfusion/ej2-popups', () => ({ DialogUtility: { confirm: vi.fn() } }));
const item: EmailMediaItem = { id: 'email-media-' + 'a'.repeat(64), name: 'Appeal.png', url: 'https://cdn.example/image.png', thumbnail_url: 'https://cdn.example/thumb.png', width: 600, height: 400, version: 1 };
afterEach(() => TestBed.resetTestingModule());

describe('protected email media contracts', () => {
  it('rejects unsupported formats, oversized files and unsafe server URLs', () => {
    expect(validateMediaFile({ name: 'x.svg', type: 'image/svg+xml', size: 20 } as File)).toContain('PNG');
    expect(validateMediaFile({ name: 'x.png', type: 'image/png', size: 3 * 1024 * 1024 + 1 } as File)).toContain('3 MiB');
    expect(validateMediaFile({ name: 'x.jpg', type: 'image/jpeg', size: 200 } as File)).toBeNull();
    expect(validEmailMedia(item)).toBe(true);
    expect(validEmailMedia({ ...item, url: 'javascript:alert(1)' })).toBe(false);
    expect(validEmailMedia({ ...item, thumbnail_url: 'data:image/svg+xml,x' })).toBe(false);
  });
  it('uses organization-scoped routes, escaped cursors and versioned archive requests', () => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        // Direct Vitest runs do not emit Angular constructor injection metadata.
        { provide: ApiClientService, useFactory: (http: HttpClient) => new ApiClientService(http), deps: [HttpClient] },
      ],
    });
    const service = TestBed.inject(EmailMediaService); const http = TestBed.inject(HttpTestingController);
    service.list('org-a', 'token/+=').subscribe();
    http.expectOne(request => request.url.endsWith('/organization/org-a/crm/email-media?cursor=token%2F%2B%3D')).flush({ items: [] });
    service.upload('org-a', 'image.png', 'image/png', 'YWJj').subscribe();
    const upload = http.expectOne(request => request.method === 'POST');
    expect(upload.request.body).toEqual({ name: 'image.png', content_type: 'image/png', image: 'YWJj' }); upload.flush(item);
    service.archive('org-a', item).subscribe(); const archive = http.expectOne(request => request.url.endsWith('/' + item.id + '/archive'));
    expect(archive.request.body).toEqual({ version: 1 }); archive.flush({ archived: true }); http.verify();
    expect(() => service.list('../org-b')).toThrow();
  });
});

describe('protected media library behavior', () => {
  function setup() {
    const response = new Subject<{ items: EmailMediaItem[]; cursor?: string }>();
    const uploads = new Subject<EmailMediaItem>();
    const service = { list: vi.fn(() => response), upload: vi.fn(() => uploads), archive: vi.fn(() => of({ archived: true })) };
    const markForCheck = vi.fn();
    TestBed.configureTestingModule({ providers: [{ provide: ChangeDetectorRef, useValue: { markForCheck } }, { provide: EmailMediaService, useValue: service }, { provide: AuthSessionService, useValue: { session: () => ({ accountId: 'actor-a', organizationId: 'org-a', accountType: 'staff' }) } }] });
    const component = TestBed.runInInjectionContext(() => new EmailMediaLibraryComponent());
    return { component, service, response, uploads, markForCheck };
  }
  it('routes marketing lists and uploads only through its explicit adapter', () => {
    const { component, service } = setup();
    const adapter = { list: vi.fn(() => of({ items: [item] })), upload: vi.fn(() => of(item)), archive: vi.fn(() => of({ archived: true })) };
    component.context = 'PLATFORM_MARKETING'; component.contextEnabled = true; component.adapter = adapter;
    component.ngOnInit();
    expect(adapter.list).toHaveBeenCalledWith(''); expect(service.list).not.toHaveBeenCalled();
    (component as any).base64 = 'YWJj'; (component as any).contentType = 'image/png'; component.name = 'Marketing.png';
    component.upload();
    expect(adapter.upload).toHaveBeenCalledWith('Marketing.png', 'image/png', 'YWJj');
    expect(service.upload).not.toHaveBeenCalled();
  });
  it('does not fall back to nonprofit media without a marketing adapter', () => {
    const { component, service } = setup();
    component.context = 'PLATFORM_MARKETING'; component.contextEnabled = true;
    component.ngOnInit(); component.load();
    expect(component.allowed).toBe(false); expect(service.list).not.toHaveBeenCalled();
  });
  it('discards marketing media responses when its capability is revoked', () => {
    const { component, response } = setup();
    component.context = 'PLATFORM_MARKETING'; component.contextEnabled = true;
    component.adapter = { list: () => response, upload: vi.fn(), archive: vi.fn() };
    component.ngOnInit(); component.contextEnabled = false;
    response.next({ items: [item] }); expect(component.items).toEqual([]);
  });
  it('makes no media request when the feature allowlist is empty', () => {
    const { component, service } = setup(); component.ngOnInit(); component.load(); component.upload();
    expect(service.list).not.toHaveBeenCalled(); expect(service.upload).not.toHaveBeenCalled(); expect(component.error).toContain('not enabled');
  });
  it('discards late list results after organization access changes', () => {
    const { component, service, response } = setup(); const allowed = vi.spyOn(component, 'allowed', 'get').mockReturnValue(true);
    component.ngOnInit(); expect(service.list).toHaveBeenCalledWith('org-a', '');
    allowed.mockReturnValue(false); response.next({ items: [item] }); expect(component.items).toEqual([]);
  });
  it('retains failed upload content for retry and prevents concurrent uploads', () => {
    const { component, service, uploads, markForCheck } = setup(); vi.spyOn(component, 'allowed', 'get').mockReturnValue(true); component.ngOnInit();
    (component as any).base64 = 'YWJj'; (component as any).contentType = 'image/png'; component.name = 'Appeal.png'; component.preview = 'data:image/png;base64,YWJj';
    component.upload(); component.upload(); expect(service.upload).toHaveBeenCalledTimes(1);
    uploads.error(new Error('network')); expect(component.uploading).toBe(false); expect(component.preview).toContain('YWJj'); expect(component.uploadError).toContain('retained'); expect(markForCheck).toHaveBeenCalled();
  });
  it('selects validated media only and archives without a file-delete call', async () => {
    const { component, service } = setup(); vi.spyOn(component, 'allowed', 'get').mockReturnValue(true); component.ngOnInit();
    const selected = vi.spyOn(component.selected, 'emit'); component.choose({ ...item, url: 'javascript:bad' }); expect(selected).not.toHaveBeenCalled();
    component.choose(item); expect(selected).toHaveBeenCalledWith(item);
    vi.mocked(DialogUtility.confirm).mockImplementation((options: any) => { queueMicrotask(() => options.okButton.click()); return { hide: vi.fn(), destroy: vi.fn() } as any; });
    component.items = [item]; await component.archive(item); expect(service.archive).toHaveBeenCalledWith('org-a', item); expect(component.items).toEqual([]);
  });
});
