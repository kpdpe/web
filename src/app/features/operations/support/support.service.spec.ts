import { ApiClientService } from '../../../core/api/api-client.service';
import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { SupportService } from './support.service';
import { SupportIncident } from './support.models';

describe('Support API contract', () => {
  it('encodes correlated incident IDs and sends generation/version for mutations', async () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting(), { provide: ApiClientService, useFactory: (http: HttpClient) => new ApiClientService(http), deps: [HttpClient] }] });
    const service = TestBed.inject(SupportService); const http = TestBed.inject(HttpTestingController);
    const read = service.detail('INC#example', 'generation');
    const get = http.expectOne(request => request.url.includes('/operations/support/incident?'));
    expect(get.request.url).toContain('incident_id=INC%23example');
    expect(get.request.url).toContain('generation=generation');
    get.flush({ incident_id: 'INC#example', generation: 'generation', version: 9 });
    const incident = await read;
    const save = service.update(incident as SupportIncident, 'note', 'Internal note');
    const post = http.expectOne(request => request.url.endsWith('/operations/support/update'));
    expect(post.request.body).toEqual({ incident_id: 'INC#example', generation: 'generation', version: 9, action: 'note', value: 'Internal note' });
    expect(post.request.body.actor).toBeUndefined();
    post.flush(incident); await save; http.verify();
  });
});
