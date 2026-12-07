import { CrmFieldErrorDirective } from '../../shared/forms/crm-field-error.directive';
import { organizationTimeZone, smsDisplayTime, smsPickerTime, smsWallClockUtc } from './sms-time';
import { Component, DestroyRef, effect, inject, input, signal, untracked } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { firstValueFrom, Subject, takeUntil } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DateTimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { GridModule } from '@syncfusion/ej2-angular-grids';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { CRM_SUPPORT_CONTEXT } from '../../core/auth/crm-support-context';
import { errorMessage } from '../../core/api/api-error';
import { CrmOutreachService } from './crm-outreach.service';
import { SmsInsightMessage, SmsInsightSummary, SmsInsightsQuery, SmsInsightsResponse,
  smsEngagementLabel, smsInsightsQuery, smsMessagesCsv, smsMoneyLabel, smsRateLabel } from './sms-insights.model';

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-sms-insights',
  imports: [CrmFieldErrorDirective, FormsModule, DecimalPipe, ButtonModule, DateTimePickerModule, TextBoxModule, GridModule, DialogModule],
  templateUrl: './sms-insights.component.html',
  styleUrl: './sms-insights.component.css',
})
export class SmsInsightsComponent {
  readonly messageId = input('');
  private readonly sessions = inject(AuthSessionService);
  private readonly support = inject(CRM_SUPPORT_CONTEXT, { optional: true });
  private readonly outreach = inject(CrmOutreachService);
  private readonly cancel = new Subject<void>();
  private generation = 0;
  private account = '';
  private activeQuery: SmsInsightsQuery | null = null;
  readonly summary = signal<SmsInsightSummary | null>(null);
  readonly messages = signal<SmsInsightMessage[]>([]);
  readonly selected = signal<SmsInsightMessage | null>(null);
  readonly loading = signal(false);
  readonly loadingMore = signal(false);
  readonly exporting = signal(false);
  readonly error = signal('');
  readonly pageError = signal('');
  readonly nextToken = signal('');
  readonly asOf = signal('');
  readonly cutoff = signal('');
  fromDate: Date | null = new Date(Date.now() - 30 * 86400000);
  toDate: Date | null = new Date(Date.now() - 60000);
  campaignFilter = '';
  batchFilter = '';
  readonly rate = smsRateLabel;
  readonly money = smsMoneyLabel;
  readonly engagement = smsEngagementLabel;
  readonly timeZone = signal<string | null>(null);
  private timeZoneAccount = '';

  constructor() {
    effect(() => {
      const session = this.sessions.session();
      const account = organizationIdFor(session);
      const actor = session?.accountId;
      const messageId = this.messageId();
      untracked(() => {
        this.account = account;
        this.selected.set(null);
        void this.refresh();
      });
    });
    inject(DestroyRef).onDestroy(() => { this.invalidate(); this.cancel.complete(); });
  }

  date(value: unknown): string {
    if (!value) return 'Not sent';
    return smsDisplayTime(value, this.timeZone());
  }

  invalidate(): void {
    ++this.generation;
    this.cancel.next();
    this.activeQuery = null;
    this.summary.set(null);
    this.messages.set([]);
    this.nextToken.set('');
    this.cutoff.set('');
    this.asOf.set('');
    this.error.set('');
    this.pageError.set('');
    this.loading.set(false);
    this.loadingMore.set(false);
    this.exporting.set(false);
  }

  private read(query: SmsInsightsQuery): Promise<SmsInsightsResponse> {
    return firstValueFrom(this.outreach.getSmsInsights(query).pipe(takeUntil(this.cancel)));
  }

  async refresh(): Promise<void> {
    this.invalidate();
    const version = this.generation;
    if (!this.account || this.support) {
      this.error.set('Open SMS insights from your organization workspace.');
      return;
    }
    this.loading.set(true);
    try {
      if (this.timeZoneAccount !== this.account) {
        this.timeZone.set(null);
        const profile = await firstValueFrom(this.outreach.getOrganizationProfile(this.account).pipe(takeUntil(this.cancel)));
        if (version !== this.generation) return;
        const zone = organizationTimeZone(profile);
        if (!zone) throw new Error('Set the organization time zone to view SMS insights.');
        this.timeZone.set(zone);
        this.timeZoneAccount = this.account;
        this.fromDate = smsPickerTime(new Date(Date.now() - 30 * 86400000), zone);
        this.toDate = smsPickerTime(new Date(Date.now() - 60000), zone);
      }
      const query: SmsInsightsQuery = this.messageId()
        ? { message_id: this.messageId() }
        : { from_utc: smsWallClockUtc(this.fromDate, this.timeZone()), to_utc: smsWallClockUtc(this.toDate, this.timeZone()),
            text_message_campaign_id: this.campaignFilter.trim(), batch_id: this.batchFilter.trim() };
      smsInsightsQuery(query);
      const summary = await this.read({ ...query, view: 'summary' });
      if (version !== this.generation) return;
      const frozen = { ...query, outcome_before_utc: summary.outcome_before_utc };
      const page = this.messageId() ? summary : await this.read({ ...frozen, view: 'messages', limit: 50 });
      if (version !== this.generation) return;
      this.activeQuery = frozen;
      this.summary.set(summary.analytics);
      this.messages.set(page.messages || page.analytics?.messages || []);
      this.nextToken.set(page.next_token || '');
      this.asOf.set(summary.as_of_utc);
      this.cutoff.set(summary.outcome_before_utc);
    } catch (error) {
      if (version === this.generation) this.error.set(errorMessage(error,
        'Unable to load SMS insights. Try a shorter send period or select a batch, then retry.', true));
    } finally { if (version === this.generation) this.loading.set(false); }
  }

  async loadMore(): Promise<void> {
    if (!this.activeQuery || !this.nextToken() || this.loadingMore()) return;
    const version = this.generation;
    this.loadingMore.set(true);
    this.pageError.set('');
    try {
      const page = await this.read({ ...this.activeQuery, view: 'messages', limit: 50, next_token: this.nextToken() });
      if (version !== this.generation) return;
      const unique = new Map(this.messages().map(row => [row.message_id, row]));
      for (const row of page.messages || []) unique.set(row.message_id, row);
      this.messages.set([...unique.values()]);
      this.nextToken.set(page.next_token || '');
    } catch (error) {
      if (version === this.generation) this.pageError.set(errorMessage(error, 'Unable to load more messages. Retry or refresh the report.', true));
    } finally { if (version === this.generation) this.loadingMore.set(false); }
  }

  async exportMessages(): Promise<void> {
    if (!this.activeQuery || this.exporting()) return;
    const version = this.generation;
    const query = { ...this.activeQuery };
    this.exporting.set(true);
    this.pageError.set('');
    try {
      const rows = new Map<string, SmsInsightMessage>();
      const tokens = new Set<string>();
      let token = '';
      do {
        const page = await this.read({ ...query, view: 'messages', limit: 100, next_token: token });
        if (version !== this.generation) return;
        for (const row of page.messages || []) rows.set(row.message_id, row);
        token = page.next_token || '';
        if (rows.size > 2000 || (token && tokens.has(token))) throw new Error('Narrow the send period before exporting.');
        tokens.add(token);
      } while (token);
      const url = URL.createObjectURL(new Blob([smsMessagesCsv([...rows.values()])], { type: 'text/csv;charset=utf-8' }));
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'sms-message-insights.csv';
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      if (version === this.generation) this.pageError.set(errorMessage(error, 'Export failed. No partial report was downloaded.', true));
    } finally { if (version === this.generation) this.exporting.set(false); }
  }
}
