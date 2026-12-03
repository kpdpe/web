vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-charts', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-popups', () => ({ DialogUtility: { confirm: (options: { okButton: { click: () => void } }) => { queueMicrotask(() => options.okButton.click()); return { hide() {}, destroy() {} }; } } }));
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { CrmService } from '../../features/crm/crm.service';
import { MarketingEmailsService } from '../../features/operations/marketing-emails.service';
import { EmailHealthComponent } from './email-health.component';

describe('email deliverability reporting', () => {
  let component: EmailHealthComponent;
  const crm = { getEmailHealth: vi.fn(), getEmailIssues: vi.fn() };
  const marketing = { deliverability: vi.fn() };
  const report = () => ({ month: '2026-11', counts: { Send: 1000, Complaint: 3 }, days: [],
    recent_issues: [], organizations: [], complaint_rate: .003, bounce_rate: 0, severity: 'critical',
    denominator: 'Send events', metric_description: 'Application rate', measurement_timezone: 'America/Los_Angeles', suppressed_recipients_in_period: 3 });
  beforeEach(() => {
    vi.clearAllMocks();
    TestBed.configureTestingModule({ providers: [
      { provide: CrmService, useValue: crm }, { provide: MarketingEmailsService, useValue: marketing },
    ] });
    component = TestBed.runInInjectionContext(() => new EmailHealthComponent());
    Object.defineProperty(component, 'organizationId', { value: () => 'org-1' });
    TestBed.tick();
    component.month = '2026-11';
  });
  it('loads the authorized organization context and preserves the reporting zone', async () => {
    crm.getEmailHealth.mockReturnValue(of(report()));
    await component.load();
    expect(crm.getEmailHealth).toHaveBeenCalledWith('org-1', '2026-11');
    expect(component.data()?.measurement_timezone).toBe('America/Los_Angeles');
  });
  it('does not turn a failed response into zero healthy counts', async () => {
    crm.getEmailHealth.mockReturnValue(of({ Status: 503, Message: 'unavailable' }));
    await component.load();
    expect(component.data()).toBeNull();
    expect(component.error()).not.toBe('');
  });
  it('validates the month before querying', async () => {
    component.month = '2026-99';
    await component.load();
    expect(crm.getEmailHealth).not.toHaveBeenCalled();
  });
  it('aggregates complaint rates using summed denominators, not averages of daily rates', () => {
    component.data.set({ ...report(), days: [
      { day: '2026-11-09', counts: { Send: 100, Complaint: 1 } },
      { day: '2026-11-10', counts: { Send: 900, Complaint: 2 } },
    ] });
    component.setPeriod('Weekly');
    expect(component.trend()).toHaveLength(1);
    expect(component.trend()[0].complaintRate).toBeCloseTo(.3);
  });
  it('does not show successful pause confirmation after an authorization rejection', async () => {
    component.organization = 'org-1'; component.reason = 'Review complaint trend';
    marketing.deliverability.mockResolvedValue({ Status: 403, Message: 'Forbidden' });
    await component.pause(true);
    expect(component.supportResult()).toContain('not confirmed');
  });
  it('requires loading a policy for the current organization before saving', async () => {
    component.organization = 'org-2'; component.reason = 'Review';
    await component.savePolicy();
    expect(marketing.deliverability).not.toHaveBeenCalled();
    expect(component.supportResult()).toContain('Load the policy');
  });
  it('loads older issue batches using only the authorized organization and returned cursor', async () => {
    crm.getEmailIssues.mockReturnValue(of({ issues: [], next_cursor: 'cursor-1', measurement_timezone: 'UTC' }));
    await component.loadIssues();
    expect(crm.getEmailIssues).toHaveBeenCalledWith('org-1', '2026-11', '', '');
    await component.loadIssues(true);
    expect(crm.getEmailIssues).toHaveBeenLastCalledWith('org-1', '2026-11', '', 'cursor-1');
  });
  it('rejects continuation after changing the selected month', async () => {
    crm.getEmailIssues.mockReturnValue(of({ issues: [], next_cursor: 'cursor-1', measurement_timezone: 'UTC' }));
    await component.loadIssues();
    component.month = '2026-12';
    await component.loadIssues(true);
    expect(crm.getEmailIssues).toHaveBeenCalledTimes(1);
    expect(component.issueError()).toContain('Reload');
  });
  it('preserves the retry cursor when an older batch fails', async () => {
    crm.getEmailIssues.mockReturnValue(of({ issues: [], next_cursor: 'cursor-1', measurement_timezone: 'UTC' }));
    await component.loadIssues();
    crm.getEmailIssues.mockReturnValue(of({ Status: 503 }));
    await component.loadIssues(true);
    expect(component.issueCursor()).toBe('cursor-1');
    expect(component.issueError()).toContain('could not');
  });
  it('clears prior issue rows when a fresh report fails', async () => {
    component.issues.set([{ recipient: 'old-report@example.org' }]);
    crm.getEmailIssues.mockReturnValue(of({ Status: 503 }));
    await component.loadIssues();
    expect(component.issues()).toBeNull();
    expect(component.issueCursor()).toBe('');
  });
});
