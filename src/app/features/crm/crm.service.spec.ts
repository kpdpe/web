import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { appEnvironment } from '../../core/config/app-environment';
import { CrmService } from './crm.service';

describe('CRM marketing template requests', () => {
  let service: CrmService;
  let http: HttpTestingController;
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(CrmService);
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());
  it('creates a resource-linked template using the API envelope', () => {
    const template = { name: 'Newsletter', email_type: 'marketing', resource_id: 'resource', message: '' };
    service.saveEmailTemplate('org', template).subscribe();
    const request = http.expectOne(`${appEnvironment.apiBaseUrl}/organization/org/crm/emails/templates`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ email_template: template });
    request.flush('template');
  });
  it('sends an explicit unlink on update', () => {
    const template = { email_type: 'marketing', resource_id: '', message: '<p>Hello</p>' };
    service.updateEmailTemplate('org', 'template', template).subscribe();
    const request = http.expectOne(`${appEnvironment.apiBaseUrl}/organization/org/crm/emails/templates/template`);
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({ email_template: template });
    request.flush({});
  });
});
