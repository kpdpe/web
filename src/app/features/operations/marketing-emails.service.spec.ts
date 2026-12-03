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
