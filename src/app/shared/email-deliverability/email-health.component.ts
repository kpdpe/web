import { organizationDateTime } from '../ui/organization-date';
import { CrmFieldErrorDirective } from '../forms/crm-field-error.directive';
import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { DecimalPipe, PercentPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { ChartModule, LineSeriesService, CategoryService, TooltipService } from '@syncfusion/ej2-angular-charts';
import { CrmService } from '../../features/crm/crm.service';
import { MarketingEmailsService } from '../../features/operations/marketing-emails.service';
import { assertApiSuccess, recordFromApi } from '../../core/api/api-response';
import { confirmAction } from '../ui/confirm-action';
import { compareGridDates } from '../ui/grid-date-sort';

interface EmailHealth extends Record<string, unknown> {
  month: string;
  counts: Record<string, number>;
  complaint_rate: number;
  bounce_rate: number;
  severity: string;
  measurement_timezone: string;
  suppressed_recipients_in_period: number;
  denominator: string;
  metric_description: string;
  days: { day: string; counts: Record<string, number> }[];
  recent_issues: Record<string, unknown>[];
  organizations: Record<string, unknown>[] | null;
  communications?: Record<string, unknown>[];
  unresolved_count?: number;
}

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-email-health',
  imports: [FormsModule, DecimalPipe, PercentPipe, ButtonModule, TextBoxModule, NumericTextBoxModule, GridModule, TabModule, ChartModule, DropDownListModule],
  providers: [PageService, SortService, LineSeriesService, CategoryService, TooltipService],
  templateUrl: './email-health.component.html',
  styleUrl: './email-health.component.css',
})
export class EmailHealthComponent {
  readonly organizationId = input('');
  readonly eventTimestamp = organizationDateTime;
  readonly platform = input(false);
  private readonly crm = inject(CrmService);
  private readonly marketing = inject(MarketingEmailsService);
  readonly data = signal<EmailHealth | null>(null);
  readonly error = signal('');
  readonly busy = signal(false);
  readonly view = signal(0);
  readonly period = signal('Daily');
  readonly periods = ['Daily', 'Weekly', 'Monthly'];
  readonly supportResult = signal('');
  readonly issues = signal<Record<string, unknown>[] | null>(null);
  readonly issueBusy = signal(false);
  readonly issueError = signal('');
  readonly issueCursor = signal('');
  readonly issueZone = signal('');
  readonly issueTypes = [
    { label: 'All delivery issues', value: '' },
    { label: 'Spam complaints', value: 'Complaint' },
    { label: 'Hard bounces', value: 'HardBounce' },
    { label: 'Temporary bounces', value: 'SoftBounce' },
    { label: 'Unsubscribes', value: 'Unsubscribe' },
  ];
  issueType = '';
  private issueGeneration = 0;
  private issueScope = '';
  readonly suppressions = signal<Record<string, unknown>[] | null>(null);
  readonly tabs = [{ text: 'Overview' }, { text: 'Organizations' }, { text: 'Communications' },
    { text: 'Feedback Events' }, { text: 'Suppression List' }, { text: 'Admin Support' }];
  readonly compareEventTimes = compareGridDates;
  readonly metrics = [
    { key: 'Send', label: 'Submitted' }, { key: 'Delivery', label: 'Delivered' },
    { key: 'HardBounce', label: 'Hard bounces' }, { key: 'SoftBounce', label: 'Soft bounces' },
    { key: 'Complaint', label: 'Spam complaints' }, { key: 'Unsubscribe', label: 'Unsubscribes' },
  ];
  month = new Date().toISOString().slice(0, 7);
  organization = '';
  campaign = '';
  eventType = '';
  recipient = '';
  reason = '';
  policyValues: Record<string, number> = {};
  readonly policyFields = [
    { key: 'MinimumSendCount', label: 'Minimum submitted emails', max: 10000000 },
    { key: 'MinimumComplaintCount', label: 'Minimum complaints', max: 10000000 },
    { key: 'MinimumHardBounceCount', label: 'Minimum hard bounces', max: 10000000 },
    { key: 'ComplaintWarningPercent', label: 'Complaint warning (%)', max: 100 },
    { key: 'ComplaintCriticalPercent', label: 'Complaint critical (%)', max: 100 },
    { key: 'HardBounceWarningPercent', label: 'Hard-bounce warning (%)', max: 100 },
    { key: 'HardBounceCriticalPercent', label: 'Hard-bounce critical (%)', max: 100 },
  ];
  readonly policyLoaded = signal(false);
  private policyScope = '';
  private loadedPolicy: Record<string, unknown> = {};

  async loadPolicy(): Promise<void> {
    this.busy.set(true); this.policyLoaded.set(false); this.supportResult.set('');
    const scope = this.organization.trim();
    try {
      const response = await this.marketing.deliverability('email_policy_read', { organization_id: scope });
      const policy = recordFromApi<Record<string, unknown>>(assertApiSuccess(response));
      if (scope !== this.organization.trim()) return;
      if (this.policyFields.some(field => typeof policy[field.key] !== 'number')) throw new Error('Policy unavailable');
      this.loadedPolicy = { ...policy };
      this.policyValues = Object.fromEntries(this.policyFields.map(field => [field.key, Number(policy[field.key])]));
      this.policyScope = scope;
      this.policyLoaded.set(true);
    } catch { this.supportResult.set('Reputation policy could not be loaded.'); }
    finally { this.busy.set(false); }
  }

  async savePolicy(): Promise<void> {
    if (!this.policyLoaded() || this.policyScope !== this.organization.trim() || !this.reason.trim()) {
      this.supportResult.set('Load the policy for this organization and enter an audit reason.'); return;
    }
    this.busy.set(true);
    try {
      assertApiSuccess(await this.marketing.deliverability('email_policy_update', {
        organization_id: this.policyScope, reason: this.reason,
        expected_policy: this.loadedPolicy,
        policy: { ...this.loadedPolicy, ...this.policyValues, AutomaticRestrictionsEnabled: false },
      }));
      this.policyLoaded.set(false);
      this.supportResult.set('Reputation thresholds saved with an audit record. Reload before making further changes.');
    } catch { this.supportResult.set('Policy update was not confirmed. Reload before retrying.'); }
    finally { this.busy.set(false); }
  }
  private generation = 0;
  constructor() {
    effect(() => {
      this.organizationId(); this.platform();
      this.generation++;
      this.data.set(null); this.supportResult.set('');
      this.suppressions.set(null); this.policyLoaded.set(false);
      this.issueGeneration++;
      this.issues.set(null); this.issueCursor.set(''); this.issueError.set('');
      this.issueBusy.set(false); this.issueZone.set(''); this.issueScope = '';
    });
  }
  readonly trend = computed(() => {
    const groups = new Map<string, { day: string; sent: number; complaints: number; bounces: number }>();
    for (const row of this.data()?.days ?? []) {
      let key = row.day;
      if (this.period() === 'Monthly') key = key.slice(0, 7);
      if (this.period() === 'Weekly') {
        // These are calendar labels already converted to the reporting zone by the server.
        const day = new Date(key + 'T00:00:00Z');
        day.setUTCDate(day.getUTCDate() - ((day.getUTCDay() + 6) % 7));
        key = day.toISOString().slice(0, 10);
      }
      const group = groups.get(key) ?? { day: key, sent: 0, complaints: 0, bounces: 0 };
      group.sent += row.counts['Send'] ?? 0;
      group.complaints += row.counts['Complaint'] ?? 0;
      group.bounces += row.counts['HardBounce'] ?? 0;
      groups.set(key, group);
    }
    return [...groups.values()].map(group => ({ ...group, complaintRate: group.sent ? group.complaints / group.sent * 100 : null }));
  });
  setPeriod(value: unknown): void {
    if (this.periods.includes(String(value))) this.period.set(String(value));
  }

  async load(): Promise<void> {
    const generation = ++this.generation;
    this.data.set(null); this.error.set('');
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(this.month)) { this.error.set('Enter a month as YYYY-MM.'); return; }
    this.busy.set(true);
    try {
      const response = this.platform()
        ? await this.marketing.deliverability('email_health', { month: this.month, organization_id: this.organization, campaign_id: this.campaign, event_type: this.eventType })
        : await firstValueFrom(this.crm.getEmailHealth(this.organizationId(), this.month));
      const result = recordFromApi<EmailHealth>(assertApiSuccess(response));
      if (!result?.counts || !Array.isArray(result.days)) throw new Error('Email health data is unavailable.');
      if (generation === this.generation) this.data.set(result);
    } catch { this.error.set('Unable to load email health. Retry after the deliverability backend is available.'); }
    finally { this.busy.set(false); }
  }

  async loadIssues(next = false): Promise<void> {
    const scope = JSON.stringify([this.organizationId(), this.month, this.issueType]);
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(this.month) || !this.organizationId()) {
      this.issueError.set('Select an organization and enter a month as YYYY-MM.');
      return;
    }
    if (next && (scope !== this.issueScope || !this.issueCursor())) {
      this.issueError.set('Reload issues after changing the report filters.');
      return;
    }
    const generation = ++this.issueGeneration;
    const cursor = next ? this.issueCursor() : '';
    if (!next) { this.issues.set(null); this.issueCursor.set(''); }
    this.issueBusy.set(true); this.issueError.set('');
    try {
      const response = await firstValueFrom(this.crm.getEmailIssues(this.organizationId(), this.month, this.issueType, cursor));
      const result = recordFromApi<{ issues: Record<string, unknown>[]; next_cursor: string; measurement_timezone: string }>(assertApiSuccess(response));
      if (!Array.isArray(result?.issues) || typeof result.next_cursor !== 'string') throw new Error('Invalid issue report');
      if (generation !== this.issueGeneration || scope !== JSON.stringify([this.organizationId(), this.month, this.issueType])) return;
      this.issues.set(result.issues); this.issueCursor.set(result.next_cursor);
      this.issueZone.set(result.measurement_timezone); this.issueScope = scope;
    } catch {
      if (generation === this.issueGeneration) this.issueError.set('Issues could not be loaded. Retry without changing the filters.');
    } finally {
      if (generation === this.issueGeneration) this.issueBusy.set(false);
    }
  }

  async checkEligibility(): Promise<void> {
    this.supportResult.set(''); this.busy.set(true);
    try {
      const response = await this.marketing.deliverability('email_eligibility', { organization_id: this.organization, email: this.recipient, category: 'marketing' });
      const result = recordFromApi<Record<string, unknown>>(assertApiSuccess(response));
      this.supportResult.set((result['IsAllowed'] ?? result['isAllowed']) === true ? 'Marketing is eligible under current suppression rules. Contact consent is also required.' :
        'Marketing is blocked: ' + String(result['SuppressionReason'] ?? result['suppressionReason'] ?? 'suppression applies'));
    } catch { this.supportResult.set('Eligibility could not be verified. Sending must remain blocked.'); }
    finally { this.busy.set(false); }
  }

  async loadSuppressions(): Promise<void> {
    this.busy.set(true); this.suppressions.set(null); this.supportResult.set('');
    const recipient = this.recipient.trim();
    const organization = this.organization.trim();
    try {
      const response = await this.marketing.deliverability('email_suppressions', { organization_id: organization, email: recipient });
      const result = recordFromApi<Record<string, unknown>>(assertApiSuccess(response));
      if (recipient !== this.recipient.trim() || organization !== this.organization.trim()) return;
      if (!Array.isArray(result['restrictions'])) throw new Error('Suppression lookup unavailable');
      this.suppressions.set(result['restrictions']);
    } catch { this.supportResult.set('Suppression records could not be verified.'); }
    finally { this.busy.set(false); }
  }

  async pause(paused: boolean): Promise<void> {
    if (!this.organization.trim() || !this.reason.trim()) { this.supportResult.set('Enter an organization ID and audit reason.'); return; }
    if (!await confirmAction((paused ? 'Pause organization marketing? ' : 'Resume organization marketing? ') + 'Global recipient suppressions remain enforced.', { cssClass: 'platform-dialog-accent-header' })) return;
    this.busy.set(true);
    try {
      assertApiSuccess(await this.marketing.deliverability('email_pause', { organization_id: this.organization, paused, reason: this.reason }));
      this.supportResult.set(paused ? 'Organization marketing paused. Change recorded in the audit ledger.' : 'Organization marketing resumed. Recipient suppression still applies.');
    } catch { this.supportResult.set('The pause change was not confirmed. Refresh before retrying.'); }
    finally { this.busy.set(false); }
  }
}
