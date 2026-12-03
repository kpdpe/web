import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { CampaignSupportApiClient } from './campaign-support-api-client';
import { CampaignEditorContext } from '../../core/auth/campaign-editor-context';
import { CampaignSupportContext } from './campaign-support.model';
import { routes } from './operations.routes';
import { authGuard } from '../../core/auth/auth.guard';
import { platformGrowthGuard } from '../platform-growth/platform-growth.guard';

const context: CampaignSupportContext = {
  operator_id: 'real-operator', runway: 'dev',
  organization: { organization_id: 'target-org', name: 'Target', status_state: 'active', currency: 'USD', time_zone: 'America/Los_Angeles' },
  record: { record_id: 'target-record', record_type: 'campaign', organization_id: 'target-org', name: 'Campaign', status_state: 'running', total_raised: 0, donation_count: 0, public_url: '', poster_url: '', qrcode_url: '' },
};
describe('Existing editor support adapter', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] }));
  afterEach(() => TestBed.inject(HttpTestingController).verify());
  it('sends an explicit target to the platform boundary without supplying an authorization actor', () => {
    const scope = new CampaignEditorContext(context);
    const api = new CampaignSupportApiClient(TestBed.inject(HttpClient), scope);
    const body = { campaign_details: { name: 'Updated' }, account_id: 'real-operator' };
    api.put('/campaign/target-record', body).subscribe();
    const request = TestBed.inject(HttpTestingController).expectOne(req => req.url.endsWith('/operations/campaigns'));
    expect(request.request.body).toMatchObject({ operation: 'campaign-editor', organization_id: 'target-org', record_id: 'target-record', method: 'PUT', body });
    expect(request.request.body.operator_id).toBeUndefined();
    expect(request.request.body.mutation_id).toMatch(/^[a-f0-9-]{36}$/);
    expect(body.account_id).toBe('real-operator');
    request.flush({ status: 'success' });
  });
  it('cancels outstanding requests when context closes and refuses stale future requests', () => {
    const scope = new CampaignEditorContext(context);
    const api = new CampaignSupportApiClient(TestBed.inject(HttpClient), scope);
    api.get('/campaign/target-record/intakesettings').subscribe();
    const request = TestBed.inject(HttpTestingController).expectOne(req => req.url.endsWith('/operations/campaigns'));
    scope.close(); expect(request.cancelled).toBe(true);
    const failed = vi.fn(); api.get('/campaign/target-record').subscribe({ error: failed });
    expect(failed).toHaveBeenCalled();
    TestBed.inject(HttpTestingController).expectNone(req => req.url.endsWith('/operations/campaigns'));
  });
  it('provides one guarded dedicated route for both full editors', () => {
    const route = routes.find(item => item.path === 'campaigns/:organizationId/:recordType/:campaignId/edit');
    expect(route?.canActivate).toEqual([authGuard, platformGrowthGuard]);
    expect(route?.loadComponent).toBeDefined();
  });
});


describe('Platform channel creation', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] }));
  afterEach(() => TestBed.inject(HttpTestingController).verify());
  for (const channel of ['campaign', 'event', 'store', 'raffle', 'auction', 'class'] as const) {
    it('creates ' + channel + ' without fabricating an existing record', () => {
      const scope = new CampaignEditorContext({ ...context, record: null }, channel, 'Organization requested setup');
      const api = new CampaignSupportApiClient(TestBed.inject(HttpClient), scope);
      api.post('/create', { name: 'Example' }).subscribe();
      const request = TestBed.inject(HttpTestingController).expectOne(req => req.url.endsWith('/operations/campaigns'));
      expect(request.request.body).toMatchObject({ operation: 'channel-create-editor', record_type: channel, organization_id: 'target-org', reason: 'Organization requested setup' });
      expect(request.request.body.record_id).toBeUndefined();
      const mutation = request.request.body.mutation_id;
      request.flush({ status: 'success' });
      api.post('/create', { name: 'Example' }).subscribe();
      const retry = TestBed.inject(HttpTestingController).expectOne(req => req.url.endsWith('/operations/campaigns'));
      expect(retry.request.body.mutation_id).toBe(mutation);
      retry.flush({ status: 'success' });
      scope.close();
    });
  }
  it('keeps all creation routes guarded and requires explicit organization scope', () => {
    const creation = routes.filter(route => route.data?.['channelCreate']);
    expect(creation).toHaveLength(6);
    for (const route of creation) {
      expect(route.path).toContain('/:organizationId/add');
      expect(route.canActivate).toEqual([authGuard, platformGrowthGuard]);
      expect(route.canDeactivate).toHaveLength(1);
    }
  });
  it('still rejects a recordless ordinary editor context', () => {
    expect(() => new CampaignEditorContext({ ...context, record: null })).toThrow();
  });
});
