vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-calendars',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
import { ApiResponseError } from '../../core/api/api-response';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { of, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { DialogUtility } from '@syncfusion/ej2-popups';
import { CrmService } from './crm.service';
import { CrmOutreachService } from './crm-outreach.service';
import { SmsCampaignsComponent } from './sms-campaigns.component';

describe('SMS donor engagement interactions', () => {
  let confirm = true;
  let component: SmsCampaignsComponent;
  const eligible = {
    contact_id: 'contact-1',
    first_name: 'Sam',
    phone: '123',
    text_optin: true,
  };
  const api = {
    getOrganizationProfile: vi.fn(() => of({ geo_info: { time_zone_name: 'UTC' } })),
    getTextMessages: vi.fn(() => of([])),
    sendTextMessage: vi.fn(() => of({})),
    sendBulkTextMessages: vi.fn(() => of({})),
    scheduleTextMessage: vi.fn(() => of({})),
    previewTextMessage: vi.fn((_org: string, _request: object) => of({preview_only:true, body_preview:'Tracked preview', credits_per_recipient:2,
      tracking:{status:'tracked',text_message_campaign_id:'outreach-1'}})),
    cancelTextMessage: vi.fn(() => of({})),
  };
  const crm = {
    getContacts: vi.fn(() => of([eligible])),
    getGroups: vi.fn(() => of([])),
    getGroupsByType: vi.fn(() => of([])),
    getGroupContacts: vi.fn(() => of([eligible])),
  };
  const router = { navigate: vi.fn(), navigateByUrl: vi.fn() };
  beforeEach(async () => {
    vi.clearAllMocks();
    confirm = true;
    vi.spyOn(DialogUtility, 'confirm').mockImplementation((options: any) => {
      queueMicrotask(() => (confirm ? options.okButton : options.cancelButton).click());
      return { hide() {}, destroy() {} } as any;
    });
    api.scheduleTextMessage.mockReturnValue(of({}));
    api.sendTextMessage.mockReturnValue(of({}));
    TestBed.configureTestingModule({
      providers: [
        {
          provide: AuthSessionService,
          useValue: {
            session: () => ({
              accountType: 'organization',
              organizationId: 'org',
              accountId: 'org',
            }),
          },
        },
        { provide: CrmService, useValue: crm },
        { provide: CrmOutreachService, useValue: api },
        { provide: Router, useValue: router },
        {
          provide: ActivatedRoute,
          useValue: {
            queryParamMap: of(convertToParamMap({ tab: 'templates' })),
          },
        },
      ],
    });
    component = TestBed.runInInjectionContext(() => new SmsCampaignsComponent());
    component.ngOnInit();
    await component.load();
  });
  it('preserves draft and credits when sending is rejected', async () => {
    component.audience.set([eligible]);
    component.body = 'Hello';
    const credits = component.availableCredits();
    api.sendTextMessage.mockReturnValue(throwError(() => new Error('Contact is not eligible')));
    await component.send();
    expect(component.error()).toBeTruthy();
    expect(component.showSendSummaryDialog()).toBe(false);
    expect(component.availableCredits()).toBe(credits);
    expect(component.body).toBe('Hello');
  });
  it.each([
    { status: 400, error: { errorType: 'Exception', errorMessage: JSON.stringify({ Status: 400, Message: 'Invalid phone number' }) } },
    { status: 502, error: { errorType: 'Exception', errorMessage: JSON.stringify({ Status: 429, Message: 'Monthly limit exceeded' }) } },
    new ApiResponseError('Invalid phone number', 400),
    new ApiResponseError('Monthly limit exceeded', 429),
    { status: 400, error: { Message: 'Invalid phone number' } },
    { status: 429, error: { Message: 'Monthly limit exceeded' } },
  ])('shows definite rejection without an uncertain-delivery warning: %o', async (error) => {
    component.audience.set([eligible]);
    component.body = 'Hello';
    api.sendTextMessage.mockReturnValue(throwError(() => error));
    await component.send();
    expect(component.error()).toMatch(/^(Invalid phone number|Monthly limit exceeded)$/);
    expect(component.body).toBe('Hello');
    expect(component.showSendSummaryDialog()).toBe(false);
  });
  it('retains the duplicate-send warning after a timeout', async () => {
    component.audience.set([eligible]);
    component.body = 'Hello';
    api.sendTextMessage.mockReturnValue(throwError(() => ({ status: 504 })));
    await component.send();
    expect(component.error()).toContain('Delivery may be unconfirmed');
  });
  it('restores template deep links and transfers template body to compose', () => {
    expect(component.view()).toBe('templates');
    component.useTemplate({ name: 'Example', body: 'Hello' });
    expect(component.body).toBe('Hello');
    expect(router.navigate).toHaveBeenCalledWith(
      ['/crm/sms/create'],
      expect.objectContaining({ queryParams: { template: 'Example' } }),
    );
  });
  it('deduplicates overlapping groups before sending', async () => {
    component.selectedGroupIds = ['group', 'other-group'];
    await component.updateAudience();
    expect(component.eligible()).toHaveLength(1);
    component.body = 'Hi {{first_name}}';
    await component.send();
    expect(api.sendTextMessage).toHaveBeenCalledWith(
      'org',
      expect.objectContaining({ body: 'Hi Sam', Body: 'Hi Sam' }),
    );
  });
  it('does not send without confirmation', async () => {
    component.audience.set([eligible]);
    component.body = 'Hello';
    confirm = false;
    await component.send();
    expect(api.sendTextMessage).not.toHaveBeenCalled();
    expect(component.busy()).toBe(false);
  });
  it('excludes opt-outs and rejects past schedules', async () => {
    component.audience.set([{ ...eligible, sms_opted_out: true }]);
    component.body = 'Hello';
    await component.send();
    expect(api.sendTextMessage).not.toHaveBeenCalled();
    component.audience.set([eligible]);
    component.schedule = true;
    component.scheduledAt = new Date(0);
    await component.send();
    expect(api.scheduleTextMessage).not.toHaveBeenCalled();
  });
  it('schedules multiple recipients in one retryable bulk request', async () => {
    component.audience.set([eligible, { ...eligible, contact_id: 'second', phone: '456' }]);
    component.body = 'Hello {{first_name}}';
    component.schedule = true;
    component.scheduledAt = new Date(2030, 0, 1, 12);
    await component.send();
    expect(api.scheduleTextMessage).not.toHaveBeenCalled();
    expect(api.sendBulkTextMessages).toHaveBeenCalledWith('org', expect.objectContaining({
      scheduled_at_utc: '2030-01-01T12:00:00.000Z',
      messages: expect.arrayContaining([expect.objectContaining({body: 'Hello Sam'})]),
    }));
    expect(component.body).toBe('');
  });
  it('keeps sending unavailable while the audience is loading', () => {
    component.audience.set([eligible]);
    component.audienceLoading.set(true);
    expect(component.canAdvanceAudience()).toBe(false);
  });
  it('preserves the message, audience and estimate when switching delivery modes', () => {
    component.audience.set([eligible]);
    component.body = 'Hello';
    const estimate = component.creditsRequired();
    component.selectDeliveryMode({ selectedIndex: 1 } as any);
    expect(component.schedule).toBe(true);
    expect(component.body).toBe('Hello');
    expect(component.creditsRequired()).toBe(estimate);
    component.selectDeliveryMode({ selectedIndex: 0 } as any);
    expect(component.schedule).toBe(false);
    expect(component.audience()).toEqual([eligible]);
  });
  it('distinguishes an unknown balance from insufficient confirmed credits', () => {
    component.audience.set([eligible]);
    component.body = 'Hello';
    expect(component.creditBalanceKnown()).toBe(false);
    expect(component.hasInsufficientCredits()).toBe(false);
    component.creditBalanceKnown.set(true);
    component.availableCredits.set(0);
    expect(component.hasInsufficientCredits()).toBe(true);
  });
  it('requires personalized organization and a nonempty message', () => {
    component.body = '{{organization_name}}';
    component.organizationName = '';
    expect(component.canReview()).toBe(false);
    component.body = '';
    expect(component.canReview()).toBe(false);
  });
  it('updates preview and personalized credit estimates as the draft changes', () => {
    component.audience.set([
      { ...eligible, first_name: 'Sam' },
      { ...eligible, contact_id: '2', first_name: 'A'.repeat(170) },
    ]);
    component.body = '{{first_name}}';
    expect(component.preview()).toBe('Sam');
    expect(component.creditsRequired()).toBe(3);
    component.body = 'Hi';
    expect(component.creditsRequired()).toBe(2);
  });
  it('inserts only supported personalization tokens', () => {
    component.body = 'Hi ';
    component.insertPersonalization('{{first_name}}');
    component.insertPersonalization(null);
    component.insertPersonalization('{{unknown}}');
    expect(component.body).toBe('Hi {{first_name}}');
  });
  it('reports the sum of personalized segments after acceptance', async () => {
    component.audience.set([eligible, { ...eligible, contact_id: 'second', phone: '456', first_name: 'A'.repeat(170) }]);
    component.body = '{{first_name}}';
    await component.send();
    expect(component.sendResult()?.creditsConsumed).toBe(3);
    expect(component.sendResult()?.smsSegments).toBe(3);
  });
  it('opens the dedicated composer and returns cancel to history', () => {
    component.switchTab('compose');
    expect(router.navigate).toHaveBeenLastCalledWith(['/crm/sms/create'], expect.any(Object));
    component.standaloneComposer = true;
    component.switchTab('scheduled');
    expect(router.navigate).toHaveBeenLastCalledWith(['/crm/sms'], expect.objectContaining({ queryParams: { tab: 'scheduled', template: null } }));
  });
  it('keeps the send result visible before returning to history', () => {
    component.standaloneComposer = true;
    component.showSendSummaryDialog.set(true);
    router.navigate.mockClear();
    component.switchTab('sent');
    expect(router.navigate).not.toHaveBeenCalled();
    component.closeSendSummary();
    expect(component.showSendSummaryDialog()).toBe(false);
    expect(router.navigate).toHaveBeenCalledWith(['/crm/sms'], expect.objectContaining({ queryParams: { tab: 'sent', template: null } }));
  });

  it('resolves all contacts without requiring group selection', async () => {
    component.recipientType = 'all';
    await component.changeRecipientType();
    expect(component.selectedGroupIds).toEqual([]);
    expect(component.eligible()).toHaveLength(1);
    expect(crm.getContacts).toHaveBeenCalledWith('org');
  });
  it('loads segmented choices and fails closed while backend resolution is unavailable', async () => {
    component.audience.set([eligible]);
    component.recipientType = 'segmented';
    await component.changeRecipientType();
    expect(crm.getGroupsByType).toHaveBeenCalledWith('org', 'segmented');
    expect(component.audience()).toEqual([]);
    component.selectedGroupIds = ['segment'];
    await component.updateAudience();
    expect(component.audienceError()).toContain('not available');
    component.body = 'Hello';
    await component.send();
    expect(api.sendTextMessage).not.toHaveBeenCalled();
  });

  it('includes the selected signature in preview, credits, and delivered payload', async () => {
    component.audience.set([eligible]);
    component.body = 'a'.repeat(158);
    component.sender = 'Team';
    expect(component.preview()).toBe('a'.repeat(158) + '\nTeam');
    expect(component.creditsRequired()).toBe(2);
    await component.send();
    expect(api.sendTextMessage).toHaveBeenCalledWith('org', expect.objectContaining({ body: 'a'.repeat(158) + '\nTeam' }));
  });
  it('reactively removes a cleared signature and validates its length', () => {
    component.audience.set([eligible]);
    component.body = 'a'.repeat(1599);
    component.sender = 'Team';
    expect(component.canReview()).toBe(false);
    component.sender = '';
    expect(component.canReview()).toBe(true);
    expect(component.preview()).toBe(component.body);
  });

  it('previews tracking safely and submits the original placeholder with campaign metadata', async () => {
    component.audience.set([eligible]);
    component.body = 'Give {{donation_link}}';
    component.changeTrackingCampaign('giving-1');
    await component.send();
    expect(api.previewTextMessage).toHaveBeenCalledWith('org', expect.objectContaining({resource_id:'giving-1'}));
    expect(api.previewTextMessage.mock.calls[0][1]).not.toHaveProperty('to_phone_number');
    expect(api.sendTextMessage).toHaveBeenCalledWith('org', expect.objectContaining({
      body:'Give {{donation_link}}',resource_id:'giving-1',text_message_campaign_id:'outreach-1',
    }));
  });
  it('stops sending when tracked preview fails', async () => {
    component.audience.set([eligible]);
    component.body = 'Give {{donation_link}}';
    component.changeTrackingCampaign('giving-1');
    api.previewTextMessage.mockReturnValueOnce(throwError(() => new Error('Unavailable')));
    await component.send();
    expect(api.sendTextMessage).not.toHaveBeenCalled();
    expect(component.body).toBe('Give {{donation_link}}');
    expect(component.trackingPreviewError()).toBeTruthy();
  });
});
