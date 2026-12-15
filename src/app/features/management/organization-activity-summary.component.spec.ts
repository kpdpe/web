vi.mock('@syncfusion/ej2-angular-charts', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { of, Subject, throwError } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { ReportingService } from '../reporting/reporting.service';
import { CrmService } from '../crm/crm.service';
import { OrganizationActivitySummaryComponent } from './organization-activity-summary.component';

const compact = (count = 0) => ({
  format: 'contact-summary-v1', time_zone: 'UTC', as_of: new Date().toISOString(),
  total_contacts: count, invalid_date_count: 0,
  daily_counts: [{ day: new Date().toISOString().slice(0, 10), count }],
  recent: count ? [{ create_date: new Date().toISOString(), first_name: 'Ada' }] : [],
});
describe('staff organization activity', () => {
  const session = signal<any>(null);
  const reports = { getOrganizationProfile: vi.fn(() => of({ time_zone: 'UTC' })), runSqlPaged: vi.fn() };
  const crm = { getContactActivitySummary: vi.fn() };
  const staff = (organizationId = 'organization-one') => ({ accountId: 'staff-person', accountType: 'staff', organizationId,
    privilege: { access_reporting: true, access_crm: true } });
  const flush = async () => { TestBed.tick(); await Promise.resolve(); await Promise.resolve(); TestBed.tick(); };
  let component: OrganizationActivitySummaryComponent;
  beforeEach(() => {
    vi.clearAllMocks();
    session.set(staff());
    reports.runSqlPaged.mockReturnValue(of({ data_set: [{ transactiondate: new Date().toISOString(), giveamount: 75, giveremail: 'donor@example.org', channel: 'donation' }] }));
    crm.getContactActivitySummary.mockReturnValue(of(compact()));
    TestBed.configureTestingModule({ providers: [
      { provide: AuthSessionService, useValue: { session } },
      { provide: OperationsAccessService, useValue: { refresh: () => Promise.resolve({ allowed: false }) } },
      { provide: ReportingService, useValue: reports }, { provide: CrmService, useValue: crm },
    ] });
    component = TestBed.runInInjectionContext(() => new OrganizationActivitySummaryComponent());
    component.ngOnInit();
  });
  it('loads organization scope and renders financial totals while contacts are still loading', async () => {
    const contacts = new Subject<any>();
    crm.getContactActivitySummary.mockReturnValue(contacts);
    await flush();
    expect(reports.runSqlPaged.mock.calls[0][0]).toContain("organizationid = 'organization-one'");
    expect(reports.runSqlPaged.mock.calls[0][0]).not.toContain('staff-person');
    expect(crm.getContactActivitySummary).toHaveBeenCalledWith('organization-one', 'UTC');
    expect(component.loading()).toBe(false);
    expect(component.contactsLoading()).toBe(true);
    expect(component.summary().values.donations).toBe(75);
    contacts.next(compact(1)); contacts.complete();
    expect(component.contactsLoading()).toBe(false);
    expect(component.summary().values.contacts).toBe(1);
    expect(component.summary().recent.some(row => row.title === 'New contact added')).toBe(true);
  });
  it('cancels the old organization and discards late contact results', async () => {
    const old = new Subject<any>();
    crm.getContactActivitySummary.mockReturnValueOnce(old).mockReturnValue(of(compact()));
    await flush(); session.set(staff('organization-two')); await flush();
    expect(old.observed).toBe(false);
    old.next([{ create_date: new Date().toISOString(), first_name: 'Wrong organization' }]);
    expect(component.summary().values.contacts).toBe(0);
    expect(crm.getContactActivitySummary).toHaveBeenLastCalledWith('organization-two', 'UTC');
  });
  it('does not use the staff account as a fallback for missing organization context', async () => {
    session.set(staff('')); await flush();
    expect(crm.getContactActivitySummary).not.toHaveBeenCalled();
    expect(reports.runSqlPaged).not.toHaveBeenCalled();
    expect(component.reportError()).toBe(true);
    expect(component.contactError()).toBe(true);
  });
  it('keeps financial totals when contact loading fails', async () => {
    crm.getContactActivitySummary.mockReturnValue(throwError(() => new Error('unavailable')));
    await flush();
    expect(component.contactError()).toBe(true);
    expect(component.contactsLoading()).toBe(false);
    expect(component.summary().values.donations).toBe(75);
  });
  it('does not request data without the corresponding staff privileges', async () => {
    session.set({ ...staff(), privilege: {} }); await flush();
    expect(crm.getContactActivitySummary).not.toHaveBeenCalled();
    expect(reports.runSqlPaged).not.toHaveBeenCalled();
  });
});

