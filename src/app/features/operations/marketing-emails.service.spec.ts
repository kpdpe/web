import { HttpClient, provideHttpClient } from '@angular/common/http';
import { ApiClientService } from '../../core/api/api-client.service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { appEnvironment } from '../../core/config/app-environment';
import { MarketingEmailsService } from './marketing-emails.service';

describe('Platform marketing API', () => {
  let service: MarketingEmailsService; let http: HttpTestingController;
  beforeEach(() => { TestBed.resetTestingModule(); TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting(), { provide: ApiClientService, useFactory: (client: HttpClient) => new ApiClientService(client), deps: [HttpClient] }] }); service = TestBed.inject(MarketingEmailsService); http = TestBed.inject(HttpTestingController); });
  afterEach(() => http.verify());
  it('publishes a ZIP image once and previews only durable URLs', async () => {
    const base = appEnvironment.apiBaseUrl + '/operations/marketing/';
    const placeholder = 'https://email-import.invalid/logo.png';
    const url = 'https://example.org/logo.png';
    const result = service.importHtml({action:'preview',input:{source:'zip_upload'}});
    http.expectOne(base+'html_import').flush({zip_html:'<img src="'+placeholder+'"><img src="'+placeholder+'">',
      uploads:[{placeholder,name:'logo.png',image:'YWJj'}],warnings:['Static PNG']});
    await Promise.resolve();
    const upload = http.expectOne(base+'media');
    expect(upload.request.body).toEqual({name:'logo.png',content_type:'image/png',image:'YWJj'});
    upload.flush({id:'email-media-'+'a'.repeat(64),name:'logo.png',url,thumbnail_url:url,width:20,height:20,version:1});
    await Promise.resolve();
    const preview = http.expectOne(base+'html_import');
    const html = '<img src="'+url+'"><img src="'+url+'">';
    expect(preview.request.body.input.html).toBe(html);
    preview.flush({html,template_html:html,session_id:'marketing-preview'});
    expect(await result).toMatchObject({html,template_html:html,warnings:['Static PNG']});
  });
  it('stops before preview when media delivery fails', async () => {
    const base = appEnvironment.apiBaseUrl + '/operations/marketing/';
    const result = service.importHtml({action:'preview',input:{source:'zip_upload'}});
    http.expectOne(base+'html_import').flush({zip_html:'<img src="x">',uploads:[{placeholder:'x',name:'x.png',image:'YWJj'}]});
    await Promise.resolve();
    http.expectOne(base+'media').flush({}, {status:400,statusText:'Delivery failed'});
    await expect(result).rejects.toBeDefined();
    http.expectNone(base+'html_import');
  });
  it('uses the dedicated media routes without posting account scope', () => {
    service.media.list('cursor/+').subscribe();
    http.expectOne(`${appEnvironment.apiBaseUrl}/operations/marketing/media?cursor=cursor%2F%2B`).flush({ items: [] });
    service.media.upload('photo.png', 'image/png', 'YWJj').subscribe();
    const upload = http.expectOne(`${appEnvironment.apiBaseUrl}/operations/marketing/media`);
    expect(upload.request.body).toEqual({ name: 'photo.png', content_type: 'image/png', image: 'YWJj' }); upload.flush({});
    const item = {id:'email-media-'+'a'.repeat(64),name:'Photo',url:'https://example.org/photo.png',thumbnail_url:'https://example.org/thumb.png',width:80,height:40,version:2};
    service.media.archive(item).subscribe();
    const archive = http.expectOne(`${appEnvironment.apiBaseUrl}/operations/marketing/media/${item.id}/archive`);
    expect(archive.request.body).toEqual({ version: 2 }); archive.flush({ archived: true });
  });
  it('changes only a reviewed schedule with the expected due time', async () => {
    const result = service.changeSchedule('snapshot', 'old-due', '2026-12-08T09:30', false);
    const request = http.expectOne(`${appEnvironment.apiBaseUrl}/operations/marketing/schedule`);
    expect(request.request.body).toEqual({ preview_id: 'snapshot', expected_due: 'old-due', scheduled_local: '2026-12-08T09:30', cancel: false });
    request.flush({ status: 'queued', scheduled_at: 'new-due' }); await result;
  });
  it('routes paginated library and content requests through marketing only', async () => {
    const list = service.libraryList('block', 'cursor');
    const request = http.expectOne(`${appEnvironment.apiBaseUrl}/operations/marketing/library`);
    expect(request.request.body).toEqual({ action: 'list', kind: 'block', cursor: 'cursor' });
    request.flush({ items: [], next_cursor: null }); await list;
    const content = service.designContent('platform-resource', 'next', 'guide');
    const picker = http.expectOne(`${appEnvironment.apiBaseUrl}/operations/marketing/design_content`);
    expect(picker.request.body).toEqual({ kind: 'platform-resource', cursor: 'next', search: 'guide' });
    picker.flush({ items: [], next_cursor: null }); await content;
  });
  it('sends only selection metadata for preview, not HTML or recipient addresses', async () => {
    const selection = { resource_id: 'newsletter', template_id: '', subject: 'News', sender_id: 'sender', audience: 'groups', group_ids: ['group'] };
    const promise = service.preview(selection);
    const request = http.expectOne(`${appEnvironment.apiBaseUrl}/operations/marketing/preview`);
    expect(request.request.body).toEqual(selection);
    request.flush({ preview_id: 'snapshot', eligible: 0, excluded: {}, recipients: [] }); await promise;
  });
  it('submits an immutable preview reference and UTC schedule', async () => {
    const promise = service.submit('snapshot', new Date('2026-10-01T09:00:00-07:00'));
    const request = http.expectOne(`${appEnvironment.apiBaseUrl}/operations/marketing/submit`);
    expect(request.request.body).toEqual({ preview_id: 'snapshot', scheduled_at: '2026-10-01T16:00:00.000Z' });
    request.flush({ status: 'queued' }); await promise;
  });
  it('tests only a server-previewed contact ID', async () => {
    const promise = service.test('snapshot', 'contact');
    const request = http.expectOne(`${appEnvironment.apiBaseUrl}/operations/marketing/test`);
    expect(request.request.body).toEqual({ preview_id: 'snapshot', contact_id: 'contact' });
    request.flush({ status: 'tested' }); await promise;
  });
  it('sends scheduling wall time for server conversion in the organization zone', async () => {
    const promise = service.submit('snapshot', new Date(2026, 10, 10, 9, 30), 'America/Los_Angeles');
    const request = http.expectOne(`${appEnvironment.apiBaseUrl}/operations/marketing/submit`);
    expect(request.request.body).toEqual({ preview_id: 'snapshot', scheduled_local: '2026-11-10T09:30' });
    request.flush({ status: 'queued' }); await promise;
  });
  it('persists ordered content associations with optimistic draft revision', async () => {
    const selection = { resource_id: '', resource_ids: ['second', 'first'], template_id: '', subject: 'News', sender_id: 'sender', audience: 'organizations', group_ids: [] };
    const promise = service.saveDraft(selection, 'draft', 'old-revision');
    const request = http.expectOne(`${appEnvironment.apiBaseUrl}/operations/marketing/draft`);
    expect(request.request.body).toEqual({ selection, email_id: 'draft', revision: 'old-revision' });
    request.flush({ email_id: 'draft', revision: 'new-revision' }); await promise;
  });
});
