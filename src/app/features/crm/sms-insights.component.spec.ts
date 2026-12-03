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

import { TestBed } from '@angular/core/testing';
import { of, Subject, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CrmOutreachService } from './crm-outreach.service';
import { SmsInsightsComponent } from './sms-insights.component';

describe('SMS insights report coordination', () => {
  let component: SmsInsightsComponent;
  const cutoff = '2026-11-01T00:00:00Z';
  const api = {
    getOrganizationProfile: vi.fn(() => of({geo_info:{time_zone_name:'UTC'}})),
    getSmsInsights: vi.fn<(query: any) => any>(),
  };
  beforeEach(() => {
    vi.clearAllMocks();
    TestBed.configureTestingModule({providers:[
      {provide:AuthSessionService,useValue:{session:()=>({accountId:'org',organizationId:'org',accountType:'organization'})}},
      {provide:CrmOutreachService,useValue:api},
    ]});
    component=TestBed.runInInjectionContext(()=>new SmsInsightsComponent());
    (component as any).account='org';
    api.getSmsInsights.mockImplementation(query => of(query.view==='summary'
      ? {analytics:{provider_accepted:120},outcome_before_utc:cutoff,as_of_utc:cutoff}
      : {messages:[{message_id:'first'}],next_token:'next',outcome_before_utc:cutoff}));
  });
  it('uses server cohort totals and freezes the outcome cutoff across pages', async () => {
    await component.refresh();
    expect(component.summary()?.provider_accepted).toBe(120);
    expect(component.messages()).toHaveLength(1);
    expect(api.getSmsInsights.mock.calls[1][0]).toMatchObject({view:'messages',limit:50,outcome_before_utc:cutoff});
    api.getSmsInsights.mockReturnValueOnce(of({messages:[{message_id:'second'}],next_token:''}));
    await component.loadMore();
    expect(api.getSmsInsights.mock.lastCall?.[0]).toMatchObject({next_token:'next',outcome_before_utc:cutoff});
    expect(component.messages()).toHaveLength(2);
    expect(component.summary()?.provider_accepted).toBe(120);
  });
  it('preserves the cursor on page failure and clears all results on filter changes', async () => {
    await component.refresh();
    api.getSmsInsights.mockReturnValueOnce(throwError(()=>new Error('temporary')));
    await component.loadMore();
    expect(component.nextToken()).toBe('next');
    expect(component.pageError()).toBeTruthy();
    component.invalidate();
    expect(component.summary()).toBeNull();
    expect(component.messages()).toEqual([]);
    expect(component.nextToken()).toBe('');
  });
  it('ignores requests invalidated while waiting for a page', async () => {
    const pending = new Subject();
    api.getSmsInsights.mockReturnValueOnce(pending);
    const request=component.refresh();
    await Promise.resolve();
    component.invalidate();
    pending.next({analytics:{provider_accepted:999},outcome_before_utc:cutoff});
    pending.complete();
    await request;
    expect(component.summary()).toBeNull();
    expect(component.loading()).toBe(false);
  });
});
