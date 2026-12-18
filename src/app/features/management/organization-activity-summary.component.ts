import type { AxisModel } from '@syncfusion/ej2-charts';
import { organizationTimeZone, formatEventTime } from '../event/event-time-zone';
import { REPORTING_PERIODS, setReportingPeriod } from '../../shared/ui/summary-format';
import { comparisonLabel } from '../../shared/ui/summary-format';
import { PlatformDashboardComponent } from './platform-dashboard.component';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { appEnvironment } from '../../core/config/app-environment';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule, ChangeEventArgs } from '@syncfusion/ej2-angular-dropdowns';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, combineLatest, forkJoin, from, map, of, shareReplay, startWith, switchMap, tap } from 'rxjs';
import {
  AccumulationChartModule,
  AccumulationTooltipService,
  AreaSeriesService,
  CategoryService,
  ChartModule,
  PieSeriesService,
  TooltipService,
} from '@syncfusion/ej2-angular-charts';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { ReportingService } from '../reporting/reporting.service';
import { CrmService } from '../crm/crm.service';
import type { ContactActivitySummary } from '../crm/crm-contact-activity';
import { organizationSummary, SummaryRow } from './organization-summary.model';

@Component({
  selector: 'app-organization-activity-summary',
  imports: [
    PlatformDashboardComponent,
    DialogModule,
    ButtonModule,
    DropDownListModule,
    CurrencyPipe,
    DecimalPipe,
    RouterLink,
    ChartModule,
    AccumulationChartModule,
  ],
  providers: [
    AreaSeriesService,
    CategoryService,
    TooltipService,
    PieSeriesService,
    AccumulationTooltipService,
  ],
  templateUrl: './organization-activity-summary.component.html',
  styleUrl: './organization-activity-summary.component.css',
})
export class OrganizationActivitySummaryComponent implements OnInit {
  private readonly sessions = inject(AuthSessionService);
  private readonly operationsAccess = inject(OperationsAccessService);
  readonly platformScope = signal(false);
  readonly runway = /\/prod\/?$/.test(appEnvironment.apiBaseUrl) ? 'prod' : 'dev';
  private readonly sessionChanges = toObservable(this.sessions.session);
  private readonly reports = inject(ReportingService);
  private readonly crm = inject(CrmService);
  private readonly destroyRef = inject(DestroyRef);
  get canReport(): boolean {
    const session = this.sessions.session();
    return (
      this.platformScope() ||
      session?.accountType.toLowerCase() === 'organization' ||
      (session?.accountType.toLowerCase() === 'staff' &&
        session.privilege?.['access_reporting'] === true)
    );
  }

  get canCrm(): boolean {
    const session = this.sessions.session();
    return (
      this.platformScope() ||
      session?.accountType.toLowerCase() === 'organization' ||
      (session?.accountType.toLowerCase() === 'staff' && session.privilege?.['access_crm'] === true)
    );
  }
  readonly feeHelp = signal<{ label: string; help: string } | null>(null);
  readonly loading = signal(true);
  readonly contactsLoading = signal(true);
  readonly reportError = signal(false);
  readonly contactError = signal(false);
  readonly days = signal(30);
  readonly timeZone = signal('America/Los_Angeles');
  readonly timeZoneMissing = signal(false);
  activityDate(value: Date): string { return formatEventTime(value.toISOString(), this.timeZone()); }
  readonly rows = signal<readonly SummaryRow[]>([]);
  readonly contacts = signal<readonly SummaryRow[]>([]);
  readonly contactSummary = signal<ContactActivitySummary | null>(null);
  readonly summary = computed(() => organizationSummary(this.rows(), this.contacts(), this.days(), new Date(), this.timeZone(), this.contactSummary()));
  readonly cards = computed(() => {
    const s = this.summary();
    return [
      {
        label: 'Total Donations',
        key: 'donations' as const,
        icon: '$',
        color: 'green',
        money: true,
        allowed: this.canReport,
        unavailable: this.reportError(),
        route: '/reports',
      },
      {
        label: 'Total Donors',
        key: 'donors' as const,
        icon: '♥',
        color: 'pink',
        money: false,
        allowed: this.canReport,
        unavailable: this.reportError(),
        route: '/reports/donorsummary',
      },
      {
        label: 'Channel Revenue',
        key: 'revenue' as const,
        icon: '▱',
        color: 'blue',
        money: true,
        allowed: this.canReport,
        unavailable: this.reportError(),
        route: '/reports',
      },
      {
        label: 'New Contacts',
        key: 'contacts' as const,
        icon: '♟',
        color: 'green',
        money: false,
        allowed: this.canCrm,
        unavailable: this.contactError() || !s.contactDatesAvailable,
        route: '/crm',
      },
    ]
      .map((c) => ({
        ...c,
        value: s.values[c.key] as number | null,
        change: s.comparison(c.key),
        percent: false,
        note: '',
        noTransactionVolume: false,
        help: '',
      }))
      .concat([
        {
          label: 'Fees Saved',
          key: 'donations',
          icon: '$',
          color: 'green',
          money: true,
          allowed: this.canReport,
          unavailable: this.reportError() || s.feesSaved === null,
          route: '/reports',
          value: s.feesSaved,
          change: null,
          percent: false,
          note: 'Transaction fees covered by supporters',
          noTransactionVolume: false,
          help: 'Fees Saved includes only platform fees and payment-processing fees covered by supporters during the selected period. Markup is excluded. Savings are capped at the platform fee plus processing fee for each payment. These contributions offset the platform and payment-processing fees your organization would otherwise pay, keeping more of the original donations and channel revenue available for your mission. This uses recorded supporter-covered amounts from successful transactions; refunds or adjustments not reflected in this report are excluded.',
        },
        {
          label: 'Effective Transaction Cost',
          key: 'revenue',
          icon: '%',
          color: 'blue',
          money: false,
          allowed: this.canReport,
          unavailable: this.reportError() || s.effectiveCost === null,
          route: '/reports',
          value: s.effectiveCost,
          change: null,
          percent: true,
          note:
            s.feeCoveragePercent === null
              ? ''
              : `${Number(s.feeCoveragePercent.toFixed(2))}% of fees covered by supporters`,
          noTransactionVolume: !this.reportError() && s.hasNoTransactionVolume,
          help: 'Net transaction fees paid by you: max(0, platform + processing fees − supporter-covered fees) ÷ original transaction volume × 100. Platform fees vary by channel and applicable referral program; premium-channel platform fees can be as high as 5%. Payment-processing fees are additional. This calculation uses actual recorded platform and processing fees, not a fixed platform fee rate. Successful transactions only; refunds or adjustments not reflected in this report are excluded.',
        },
      ]);
  });
  readonly xAxis: AxisModel = {
    valueType: 'Category',
    majorGridLines: { width: 0 },
    majorTickLines: { width: 0 },
    labelIntersectAction: 'Hide',
    labelStyle: { color: '#607b9b' },
  };
  readonly yAxis: AxisModel = {
    labelFormat: '${value}',
    majorGridLines: { color: '#e6edf6', width: 1 },
    lineStyle: { width: 0 },
    majorTickLines: { width: 0 },
    labelStyle: { color: '#607b9b' },
  };
  readonly tooltip = { enable: true, format: '${point.x}: $${point.y}' };
  ngOnInit(): void {
    this.sessionChanges
      .pipe(
        switchMap((session) => {
          this.platformScope.set(false);
          this.timeZone.set('America/Los_Angeles');
          this.timeZoneMissing.set(false);
          this.rows.set([]);
          this.contacts.set([]);
          this.contactSummary.set(null);
          this.loading.set(true);
          this.contactsLoading.set(false);
          this.reportError.set(false);
          this.contactError.set(false);
          // Resolve designation on the server for each session before choosing data scope.
          if (!session) return of({ report: null, contacts: null, profile: null });
          return from(this.operationsAccess.refresh()).pipe(
            switchMap((access) => {
              this.platformScope.set(
                Boolean(access?.allowed && (access.can_delegate || access.is_platform_operator)),
              );
              // Platform data is fetched only through the server-authorized dashboard endpoint.
              if (this.platformScope()) return of({ report: null, contacts: null, profile: null });
              // Cancel previous-organization requests and clear its totals before loading another account.
              this.rows.set([]);
              this.contacts.set([]);
              this.contactSummary.set(null);
              this.reportError.set(false);
              this.contactError.set(false);
              this.loading.set(true);
              const organizationId = organizationIdFor(session);
              if (!organizationId && !this.platformScope()) {
                this.reportError.set(this.canReport);
                this.contactError.set(this.canCrm);
                return of({ report: null, contacts: null, profile: null });
              }

              const earliestTransactionDate = new Date();
              earliestTransactionDate.setHours(0, 0, 0, 0);
              earliestTransactionDate.setDate(earliestTransactionDate.getDate() - 180);
              const escapedOrganizationId = (organizationId ?? '').replaceAll("'", "''");
              // The report expands tracking key/value rows. DISTINCT plus transactionid
              // removes those copies without collapsing separate, identical payments.
              const scopeFilter = this.platformScope()
                ? `EXISTS (SELECT 1 FROM account scope_account WHERE scope_account.account_id = transactionreport.organizationid AND scope_account.runway = '${this.runway}')`
                : `organizationid = '${escapedOrganizationId}'`;
              // The reporting view also contains explicit DEV records for production
              // organizations. Account scope alone cannot establish payment runway.
              const transactionRunway = `NOT EXISTS (SELECT 1 FROM transactionamount summary_source WHERE summary_source.transactionid = transactionreport.transactionid AND NULLIF(TRIM(summary_source.runway), '') IS NOT NULL AND summary_source.runway <> '${this.runway}')`;
              const transactionQuery = `SELECT DISTINCT transactionid, transactiondate, campaign, givername, giveremail, giveamount, channel, platformfees, processingfee, payercoveramount FROM transactionreport WHERE ${scopeFilter} AND ${transactionRunway} AND statusstate = 'success' AND transactiondate >= '${earliestTransactionDate.toISOString()}' ORDER BY transactiondate DESC`;

              const profile = this.reports.getOrganizationProfile(organizationId).pipe(
                catchError(() => of(null)),
                shareReplay({ bufferSize: 1, refCount: true }),
              );
              const contactRequest = profile.pipe(
                switchMap(value => this.crm.getContactActivitySummary(
                  organizationId, value ? organizationTimeZone(value) ?? 'America/Los_Angeles' : 'America/Los_Angeles',
                )),
              );
              this.contactsLoading.set(this.canCrm);
              const financial = forkJoin({
                profile,
                report: this.canReport
                  ? this.reports.runSqlPaged(transactionQuery).pipe(
                      catchError(() => {
                        this.reportError.set(true);
                        return of(null);
                      }),
                    )
                  : of(null),
              });
              // Contact totals arrive in one compact response, independently of financial data.
              // switchMap still cancels both streams when the staff organization changes.
              return combineLatest({
                financial,
                contacts: this.canCrm
                  ? contactRequest.pipe(
                      catchError(() => {
                        this.contactError.set(true);
                        return of(null);
                      }),
                      tap(() => this.contactsLoading.set(false)),
                      startWith(null),
                    )
                  : of(null),
              }).pipe(map(({ financial, contacts }) => ({ ...financial, contacts })));
            }),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((activity) => {
        const zone = activity.profile ? organizationTimeZone(activity.profile) : null;
        this.timeZone.set(zone ?? 'America/Los_Angeles');
        this.timeZoneMissing.set(!zone);
        const reportRows = activity.report?.data_set;
        if (activity.report && !Array.isArray(reportRows)) {
          this.reportError.set(true);
        }
        this.rows.set(Array.isArray(reportRows) ? reportRows : []);
        this.contactSummary.set(activity.contacts);
        this.loading.set(false);
      });
  }
  viewRevenueChannels(): void {
    const target = document.getElementById('organization-revenue-channels');
    if (!target) return;
    target.focus({ preventScroll: true });
    target.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });
  }
  readonly periodFields = { text: 'text', value: 'value' };
  readonly periodAttributes = { 'aria-label': 'Activity period' };
  readonly periods = REPORTING_PERIODS;
  changePeriod(event: ChangeEventArgs): void {
    setReportingPeriod(event.value, this.days);
  }
  comparisonLabel(value: number | null): string {
    return comparisonLabel(value);
  }
}

