// These tests cover support state and authorization, not Syncfusion rendering.
vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { CrmSupportContext } from '../../core/auth/crm-support-context';
import { CrmSupportApiClient } from './crm-support-api-client';
import { signal } from '@angular/core';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { CrmSupportService } from './crm-support.service';
import { CrmSupportEditorPage } from './crm-support-editor.page';

describe('CRM support organization boundary', () => {
  const context = (id = 'organization-a') => new CrmSupportContext({
    operator_id: 'operator', organization: { organization_id: id, name: id, currency: 'USD', time_zone: 'America/Los_Angeles' },
    capabilities: { edit: true, sensitive: false },
  });

  beforeEach(() => TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] }));

  it('keeps contact, group, and history links under the selected organization', () => {
    const scope = context();
    expect(scope.path('/crm/contacts/edit/contact-a')).toBe('/operations/crm/organization-a/contacts/edit/contact-a');
    expect(scope.path('/crm/contact-groups')).toBe('/operations/crm/organization-a/contact-groups');
    expect(scope.path('/operations/marketing')).toBe('/operations/marketing');
  });

  it('dispatches through the Operations boundary with an explicit target and no impersonated identity', () => {
    const scope = context();
    const client = new CrmSupportApiClient(TestBed.inject(HttpClient), scope);
    client.put('/organization/organization-a/crm/contacts/contact-a', { first_name: 'Updated' }).subscribe();
    const request = TestBed.inject(HttpTestingController).expectOne(r => r.url.endsWith('/operations/campaigns'));
    expect(request.request.body).toMatchObject({ operation: 'crm-editor', organization_id: 'organization-a', method: 'PUT' });
    expect(request.request.body).not.toHaveProperty('operator_id');
    expect(request.request.body.mutation_id).toMatch(/^[a-f0-9-]{36}$/);
    request.flush({ success: true });
  });

  it('cancels an old organization request and refuses to reuse its closed context', () => {
    const scope = context();
    const client = new CrmSupportApiClient(TestBed.inject(HttpClient), scope);
    const next = vi.fn();
    client.get('/organization/organization-a/crm/contacts').subscribe(next);
    const request = TestBed.inject(HttpTestingController).expectOne(r => r.url.endsWith('/operations/campaigns'));
    scope.close();
    expect(request.cancelled).toBe(true);
    expect(next).not.toHaveBeenCalled();
    expect(scope.organizationId).toBe('');
    const error = vi.fn();
    client.get('/organization/organization-b/crm/contacts').subscribe({ error });
    expect(error).toHaveBeenCalled();
    TestBed.inject(HttpTestingController).expectNone(r => true);
  });

  it('gives a new organization an independent context', () => {
    const first = context();
    const second = context('organization-b');
    first.close();
    expect(second.organizationId).toBe('organization-b');
    expect(second.available).toBe(true);
    expect(second.path('/crm/contacts')).toContain('/organization-b/');
  });

  it('does not recreate an editor when access refresh returns the same permissions', async () => {
    const permissions = signal({ allowed: true, is_platform_operator: true, can_delegate: false });
    const details = context().value;
    const service = { context: vi.fn(() => of(details)) };
    TestBed.configureTestingModule({ providers: [
      { provide: AuthSessionService, useValue: { session: signal({ accountId: 'operator', username: 'Operator' }) } },
      { provide: OperationsAccessService, useValue: { access: permissions } },
      { provide: CrmSupportService, useValue: service },
      { provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({ organizationId: 'organization-a' })), snapshot: { data: { supportComponent: async () => class Editor {} } } } },
    ] });
    TestBed.overrideComponent(CrmSupportEditorPage, { set: { template: '', templateUrl: undefined, styleUrl: undefined, styles: [], imports: [] } });
    await TestBed.compileComponents();
    const fixture = TestBed.createComponent(CrmSupportEditorPage);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.componentInstance.editor()?.scope.organizationId).toBe('organization-a');
    permissions.set({ ...permissions() });
    fixture.detectChanges();
    await fixture.whenStable();
    expect(service.context).toHaveBeenCalledTimes(1);
    expect(fixture.componentInstance.editor()?.scope.available).toBe(true);
    permissions.set({ allowed: false, is_platform_operator: false, can_delegate: false });
    fixture.detectChanges();
    expect(fixture.componentInstance.editor()).toBeNull();
  });
});

describe('Operator Send Email capability', () => {
  const scope = (capabilities: { edit: boolean; sensitive: boolean; send_email?: boolean; shared_templates?: boolean }) => new CrmSupportContext({
    operator_id: 'operator', organization: { organization_id: 'org', name: 'Org', time_zone: 'UTC', currency: 'USD' }, capabilities,
  });
  it('allows an operator to send without elevated access and revokes on context close', () => {
    const context = scope({ edit: true, sensitive: false, send_email: true });
    expect(context.canSendEmail).toBe(true);
    expect(context.value.capabilities.sensitive).toBe(false);
    context.close();
    expect(context.canSendEmail).toBe(false);
  });
  it('preserves explicit denial, read-only access, shared-template scope, and legacy elevated access', () => {
    expect(scope({ edit: true, sensitive: true }).canSendEmail).toBe(true);
    expect(scope({ edit: true, sensitive: true, send_email: false }).canSendEmail).toBe(false);
    expect(scope({ edit: false, sensitive: false, send_email: true }).canSendEmail).toBe(false);
    expect(scope({ edit: true, sensitive: false, send_email: true, shared_templates: true }).canSendEmail).toBe(false);
    expect(scope({ edit: true, sensitive: false }).canSendEmail).toBe(false);
  });
});
