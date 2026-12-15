import { vi } from 'vitest';
// These are component-state tests, not widget rendering tests. Match the existing
// suite's isolation of Syncfusion's CommonJS modules; real widgets are browser-tested.
const widgetStubs = vi.hoisted(() => () => new Proxy({}, {
  has: () => true,
  get: (_target, name) => name === 'then' ? undefined : class {},
}));
vi.mock('@syncfusion/ej2-angular-dropdowns', widgetStubs);
vi.mock('@syncfusion/ej2-angular-buttons', widgetStubs);
vi.mock('@syncfusion/ej2-angular-inputs', widgetStubs);
vi.mock('@syncfusion/ej2-angular-grids', widgetStubs);
vi.mock('@syncfusion/ej2-angular-navigations', widgetStubs);
vi.mock('@syncfusion/ej2-navigations', widgetStubs);
vi.mock('@syncfusion/ej2-angular-popups', widgetStubs);
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { CrmManagementPage } from './crm-management.page';
import { CrmService } from './crm.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

describe('CRM shared UI settings', () => {
  function createPage() {
    TestBed.configureTestingModule({ providers: [
      { provide: ActivatedRoute, useValue: { snapshot: { data: {} } } },
      { provide: Router, useValue: { url: '/crm/email-marketing' } },
      { provide: CrmService, useValue: {} },
      { provide: AuthSessionService, useValue: { session: () => null } },
    ] });
    return TestBed.runInInjectionContext(() => new CrmManagementPage());
  }

  it('uses each email view’s relevant date and preserves settings on a data refresh', () => {
    const page = createPage();
    page.activeTab.set('emailMarketing');
    expect(page.defaultDateSort().columns).toEqual([{ field: 'notify_date', direction: 'Descending' }]);
    page.emailMarketingView.set('sent');
    expect(page.defaultDateSort().columns).toEqual([{ field: 'sent_timestamp', direction: 'Descending' }]);
    expect(page.columns()[0].header).toBe('Sent Date');
    const settings = page.defaultDateSort();
    page.rows.set([]);
    expect(page.defaultDateSort()).toBe(settings);
  });

  it('identifies numeric counts while retaining phone numbers as text', () => {
    const page = createPage();
    page.activeTab.set('groups');
    expect(page.columns().find(column => column.field === 'contact_count')?.type).toBe('number');
    page.activeTab.set('contacts');
    expect(page.columns().find(column => column.field === 'phone')?.type).toBeUndefined();
  });
});

describe('Email history grid regression', () => {
  function page() {
    TestBed.configureTestingModule({ providers: [
      { provide: ActivatedRoute, useValue: { snapshot: { data: {} } } },
      { provide: Router, useValue: { url: '/crm/email-marketing' } },
      { provide: CrmService, useValue: {} },
      { provide: AuthSessionService, useValue: { session: () => null } },
    ] });
    return TestBed.runInInjectionContext(() => new CrmManagementPage());
  }
  it('retains column identity across data updates and changes schema between views', () => {
    const view = page(); view.activeTab.set('emailMarketing'); view.emailMarketingView.set('sent');
    const columns = view.columns(); view.rows.set([{subject: 'New email'}]);
    expect(view.columns()).toBe(columns);
    view.emailMarketingView.set('scheduled');
    expect(view.columns()[0].field).toBe('notify_date');
    expect(view.columns()).not.toBe(columns);
  });
  it('maps sent API fields without losing zero counts or schedule values', () => {
    const view = page();
    const rows = (view as any).rowsFor('emailMarketing', [
      {group_names: ['Group A', 'Group B'], sent_emails: 1, sent_email_id: 'sent'},
      {contact_group_names: 'Scheduled group', recipient_count: 0, sent_emails: 4, notify_date: '2026-11-14'},
    ]);
    expect(rows[0]).toMatchObject({contact_group_names: 'Group A, Group B', recipient_count: 1, sent_email_id: 'sent'});
    expect(rows[1]).toMatchObject({contact_group_names: 'Scheduled group', recipient_count: 0, notify_date: new Date(2026, 10, 14)});
  });
});
