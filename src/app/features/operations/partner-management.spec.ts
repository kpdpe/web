import { ApiClientService } from '../../core/api/api-client.service';
import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { describe, expect, it, vi } from 'vitest';
import { firstValueFrom, of, throwError } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { authGuard } from '../../core/auth/auth.guard';
import { platformGrowthGuard } from '../platform-growth/platform-growth.guard';
import { BusinessDevelopmentPage } from './business-development.page';
import { Opportunity } from './business-development.model';
import { partnerAttention, partnerDateState, partnerStatus } from './partner-management.model';
import { OperationsService } from './operations.service';
import { routes } from './operations.routes';

const partner: Opportunity = {
  record_id: '11111111-1111-1111-1111-111111111111',
  version: 1,
  name: 'Referral alliance',
  organization_name: 'Partner Organization',
  kind: 'partnership',
  stage: 'won',
  contact_name: 'Jane',
  email: 'jane@example.org',
  phone: '',
  source: 'Conference',
  owner_id: 'actor',
  next_action: 'Quarterly review',
  follow_up_date: '2026-10-20',
  time_zone: 'America/Los_Angeles',
  close_reason: '',
  linked_account_id: '',
  create_date: '2026-10-12T01:00:00Z',
  updated_at: '2026-10-12T01:00:00Z',
  partner_status: 'active',
  partner_type: 'referral',
  renewal_date: '2026-10-12',
  agreement_reference: 'Agreement 2026-01',
  partner_reason: '',
  activity: [],
  more_activity: false,
};
const now = Date.parse('2026-10-13T02:00:00Z');
async function setup(partnerMode = true) {
  const access = signal({ allowed: true, can_delegate: true, is_platform_operator: false, allowed_operations_modules: [] as string[] });
  const session = signal({ accountId: 'actor', token: 'token' });
  const api = {
    getBusinessOpportunities: vi
      .fn()
      .mockReturnValue(of([partner, { ...partner, record_id: 'org', kind: 'organization' }])),
    getOpportunityOwners: vi.fn().mockReturnValue(of([])),
    getBusinessOpportunity: vi.fn().mockReturnValue(of(partner)),
    getPlatformAccounts: vi.fn().mockReturnValue(of([])),
    saveBusinessOpportunity: vi.fn().mockReturnValue(of({ ...partner, version: 2 })),
  };
  TestBed.configureTestingModule({
    providers: [
      { provide: OperationsService, useValue: api },
      { provide: OperationsAccessService, useValue: { access, hasModuleAccess: OperationsAccessService.prototype.hasModuleAccess } },
      { provide: AuthSessionService, useValue: { session } },
      {
        provide: ActivatedRoute,
        useValue: {
          snapshot: {
            data: { workspace: partnerMode ? 'partners' : '', operationsModules: [partnerMode ? 'Partners' : 'BusinessDevelopment'] },
            queryParamMap: { get: () => null },
          },
        },
      },
    ],
  });
  const page = TestBed.runInInjectionContext(() => new BusinessDevelopmentPage());
  TestBed.tick();
  await Promise.resolve();
  return { page, api, access };
}
describe('Partner lifecycle and renewal rules', () => {
  it('never infers an active partner from a won sales stage', () => {
    expect(partnerStatus({ ...partner, partner_status: undefined })).toBe('unclassified');
  });
  it('interprets renewals on the partner organization calendar', () => {
    expect(partnerDateState(partner, partner.renewal_date, now)).toBe('Due today');
    expect(
      partnerDateState(partner, partner.renewal_date, Date.parse('2026-10-13T07:00:00Z')),
    ).toBe('Overdue');
  });
  it('includes the 30-day horizon and excludes the following day', () => {
    expect(partnerDateState(partner, '2026-11-11', now)).toBe('Due within 30 days');
    expect(partnerDateState(partner, '2026-11-12', now)).toBe('Upcoming');
  });
  it('keeps active won partnerships in renewal attention', () => {
    expect(partnerAttention(partner, now)).toContain('Renewal: due today');
  });
  it('removes ended relationships from attention without deleting history', () => {
    expect(partnerAttention({ ...partner, partner_status: 'ended' }, now)).toEqual([]);
  });
});
describe('Partner workspace reuse', () => {
  it('keeps the owner without loading staff for Partners-only editors', async () => {
    const { page, api, access } = await setup();
    access.set({ ...access(), can_delegate: false, allowed_operations_modules: ['Partners'] });
    await page.edit(partner);
    expect(api.getOpportunityOwners).not.toHaveBeenCalled();
    expect(page.editorAssignments().map(option => option.value)).toEqual(['keep']);
    page.form.controls.assignment.setValue('unassigned');
    await page.save();
    expect(api.saveBusinessOpportunity).not.toHaveBeenCalled();
    await page.edit();
    expect(page.editorAssignments()).toEqual([{ label: 'Unassigned', value: 'unassigned' }]);
  });
  it('requires platform access and reuses the existing workspace', () => {
    const route = routes.find((route) => route.path === 'partners');
    expect(route?.canActivate).toEqual([authGuard, platformGrowthGuard]);
    expect(route?.data?.['workspace']).toBe('partners');
  });
  it('shows only partnership records and filters relationship status rather than sales stage', async () => {
    const { page } = await setup();
    expect(page.state.records()).toEqual([partner]);
    page.selectStage('active');
    expect(page.filtered()).toEqual([partner]);
    page.selectStage('prospect');
    expect(page.filtered()).toEqual([]);
    page.reset();
    page.kind.set('referral');
    expect(page.filtered()).toEqual([partner]);
  });
  it('keeps Business Development sales filtering intact', async () => {
    const { page } = await setup(false);
    page.selectStage('won');
    expect(page.filtered()).toHaveLength(2);
    expect(page.title).toBe('Business Development');
  });
  it('queues a renewal even without a next follow-up date', async () => {
    const { page } = await setup();
    page.state.records.set([{ ...partner, follow_up_date: '' }]);
    page.state.selectView(2);
    expect(page.gridRows()).toHaveLength(1);
    expect((page.gridRows()[0] as Opportunity & { next_due_date: string }).next_due_date).toBe(
      '2026-10-12',
    );
  });
  it('rejects organization opportunity details in partner mode', async () => {
    const { page, api } = await setup();
    api.getBusinessOpportunity.mockReturnValue(of({ ...partner, kind: 'organization' }));
    await page.state.open(partner);
    expect(page.state.selected()).toBeNull();
  });
  it('initializes new partners as prospects without creating duplicate records', async () => {
    const { page } = await setup();
    await page.edit();
    expect(page.form.getRawValue()).toMatchObject({
      kind: 'partnership',
      partner_status: 'prospect',
      stage: 'new',
    });
    expect(page.form.controls.kind.disabled).toBe(true);
  });
  it('saves the original identity with relationship fields and renewal calendar date', async () => {
    const { page, api } = await setup();
    await page.edit(partner);
    await page.save();
    expect(api.saveBusinessOpportunity).toHaveBeenCalledWith(
      expect.objectContaining({
        record_id: partner.record_id,
        version: 1,
        partner_status: 'active',
        partner_type: 'referral',
        renewal_date: '2026-10-12',
        agreement_reference: 'Agreement 2026-01',
      }),
    );
    expect(page.notice()).toBe('Partner saved.');
  });
  it('requires a reason to pause or end a relationship', async () => {
    const { page, api } = await setup();
    await page.edit(partner);
    page.form.controls.partner_status.setValue('paused');
    await page.save();
    expect(api.saveBusinessOpportunity).not.toHaveBeenCalled();
  });
  it('requires owner and contact before activation', async () => {
    const { page, api } = await setup();
    await page.edit(partner);
    page.form.controls.assignment.setValue('unassigned');
    await page.save();
    expect(api.saveBusinessOpportunity).not.toHaveBeenCalled();
  });
  it('retains partner edits on a version conflict and keeps kind locked', async () => {
    const { page, api } = await setup();
    api.saveBusinessOpportunity.mockReturnValue(throwError(() => ({ status: 409 })));
    await page.edit(partner);
    page.form.controls.agreement_reference.setValue('New reference');
    await page.save();
    expect(page.form.controls.agreement_reference.value).toBe('New reference');
    expect(page.form.controls.kind.disabled).toBe(true);
  });
});
const mockSyncfusion = vi.hoisted(
  () => () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);
vi.mock('@syncfusion/ej2-angular-buttons', mockSyncfusion);
vi.mock('@syncfusion/ej2-angular-inputs', mockSyncfusion);
vi.mock('@syncfusion/ej2-angular-dropdowns', mockSyncfusion);
vi.mock('@syncfusion/ej2-angular-grids', mockSyncfusion);
vi.mock('@syncfusion/ej2-angular-navigations', mockSyncfusion);
vi.mock('@syncfusion/ej2-angular-popups', mockSyncfusion);
vi.mock('@syncfusion/ej2-angular-calendars', mockSyncfusion);

describe('Partner save acknowledgement', () => {
  it('rejects an older backend that drops relationship fields', async () => {
    const returned = {
      ...partner,
      version: 2,
      partner_status: undefined,
      partner_type: undefined,
      renewal_date: undefined,
      agreement_reference: undefined,
      partner_reason: undefined,
    };
    TestBed.configureTestingModule({
      providers: [
        { provide: ApiClientService, useValue: { post: vi.fn().mockReturnValue(of(returned)) } },
      ],
    });
    const service = new OperationsService(TestBed.inject(ApiClientService));
    await expect(
      firstValueFrom(service.saveBusinessOpportunity({ ...partner, assignment: 'keep', note: '' })),
    ).rejects.toThrow('not confirmed');
  });
});

vi.mock('@syncfusion/ej2-angular-charts', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
