import { inject as injectVisibility } from '@angular/core';
import { OperationsAccessService as VisibilityService } from '../../core/auth/operations-access.service';
import { OpportunityOverviewComponent } from './opportunity-overview.component';
import { estimateIssue, ownerName, weightedAnnualRevenue } from './business-dashboard.model';
import { apiTimestamp } from '../../shared/forms/api-date';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BusinessOverviewComponent } from './business-overview.component';
import { ManagementBannerComponent } from '../../shared/layout/management-banner.component';
import {
  PARTNER_STATUSES,
  PARTNER_TYPES,
  partnerStatus,
  partnerType,
  partnerOpen,
  partnerDateState,
  partnerAttention,
} from './partner-management.model';
import {
  Component,
  ChangeDetectorRef,
  DestroyRef,
  ViewChild,
  computed,
  effect,
  inject,
  signal,
  untracked,
} from '@angular/core';
import { CurrencyPipe, NgTemplateOutlet } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { firstValueFrom, of, map, Subscription, switchMap, timer } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DatePickerModule, DateRangePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import {
  ExcelExportService,
  GridComponent,
  GridModule,
  PageService,
  SortService,
} from '@syncfusion/ej2-angular-grids';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { matchesCreatedRange, organizationDate } from '../../shared/ui/organization-date';
import { OperationsFilterBarComponent } from './operations-filter-bar.component';
import { OperationsSummaryComponent } from './operations-summary.component';
import { OperationsService } from './operations.service';
import { PlatformRecordsState } from './platform-records-state';
import {
  OPPORTUNITY_STAGES,
  Opportunity,
  calendarDate,
  followUpState,
  opportunityAttention,
  opportunityOpen,
} from './business-development.model';

@Component({
  selector: 'app-business-development-page',
  imports: [
    BusinessOverviewComponent,
    OpportunityOverviewComponent,
    ManagementBannerComponent,
    NgTemplateOutlet,
    CurrencyPipe,
    RouterLink,
    ReactiveFormsModule,
    ButtonModule,
    DatePickerModule,
    DateRangePickerModule,
    DropDownListModule,
    TextBoxModule,
    NumericTextBoxModule,
    GridModule,
    TabModule,
    DialogModule,
    AccountWorkspaceHeaderComponent,
    OperationsFilterBarComponent,
    OperationsSummaryComponent,
  ],
  providers: [PageService, SortService, ExcelExportService],
  templateUrl: './business-development.page.html',
  styleUrl: './business-development.page.css',
})
export class BusinessDevelopmentPage {
  readonly moduleVisibility = injectVisibility(VisibilityService);
  private readonly operations = inject(OperationsService);
  private readonly sessions = inject(AuthSessionService);
  private readonly fb = inject(FormBuilder).nonNullable;
  private editorGeneration = 0;
  private editingId = '';
  private readonly editingOwner = signal('');
  readonly canAssignOwner = computed(() => this.moduleVisibility.hasModuleAccess('BusinessDevelopment'));
  readonly currentOwnerName = signal('');
  private readonly route = inject(ActivatedRoute, { optional: true });
  private readonly router = inject(Router, { optional: true });
  readonly partnerMode = this.route?.snapshot.data?.['workspace'] === 'partners';
  readonly title = this.partnerMode ? 'Partner Management' : 'Business Development';
  readonly recordLabel = this.partnerMode ? 'Partner' : 'Opportunity';
  readonly partnerStatuses = PARTNER_STATUSES;
  readonly partnerTypes = PARTNER_TYPES;
  readonly partnerStatus = partnerStatus;
  readonly partnerStatusLabel = (row: Opportunity) =>
    PARTNER_STATUSES.find((status) => status.value === partnerStatus(row))?.label ??
    'Not Classified';
  readonly partnerType = partnerType;
  readonly statusLabel = (row: Opportunity) =>
    this.partnerMode
      ? (PARTNER_STATUSES.find((status) => status.value === partnerStatus(row))?.label ??
        'Not Classified')
      : this.stageLabel(row.stage);
  readonly typeLabel = (row: Opportunity) =>
    PARTNER_TYPES.find((type) => type.value === partnerType(row))?.label ?? 'Not Classified';
  readonly renewalState = (row: Opportunity) =>
    partnerDateState(row, row.renewal_date, this.state.evaluatedAt());
  private editingVersion = 0;
  private inventoryGeneration = 0;
  readonly state: PlatformRecordsState<Opportunity> = new PlatformRecordsState<Opportunity>(
    () => {
      const generation = ++this.inventoryGeneration;
      if (!this.partnerMode && this.state.view() === 4) return of<Opportunity[]>([]);
      return (
        this.partnerMode || this.state.view() === 0 || this.reporting()
          ? this.operations.getBusinessOpportunities().pipe(
              map((rows) => {
                if (generation === this.inventoryGeneration) this.inventoryLoaded.set(false);
                return rows;
              }),
            )
          : this.operations.getBusinessInventory(this.inventoryFilters()).pipe(
              map((page) => {
                if (generation === this.inventoryGeneration) {
                  this.inventoryLoaded.set(true);
                  this.inventoryTotal.set(page.total);
                }
                return page.items;
              }),
            )
      ).pipe(
        map((rows) => (this.partnerMode ? rows.filter((row) => row.kind === 'partnership') : rows)),
      );
    },
    (row) => this.operations.getBusinessOpportunity(row.record_id),
    (row) => !this.partnerMode || row.kind === 'partnership',
    4,
  );
  readonly retained = signal<Opportunity[] | null>(null);
  async refreshBoard() {
    if (this.state.loading() || !this.state.allowed() || this.state.detailLoading()) return;
    if (!this.partnerMode && this.state.view() === 4) {
      const id =
        this.state.selected()?.record_id || this.route?.snapshot.queryParamMap?.get('record');
      if (id) {
        this.state.evaluatedAt.set(Date.now());
        await this.state.open({ record_id: id } as Opportunity, false);
        return;
      }
    }
    if (!this.partnerMode && this.state.view() === 0 && this.state.ready())
      this.retained.set(this.state.records());
    try {
      await this.state.load();
    } finally {
      this.retained.set(null);
    }
  }
  readonly followUpFilter = signal('');
  readonly followUpFilters = [
    { label: 'All Follow-ups', value: '' },
    { label: 'Due today', value: 'today' },
    { label: 'Overdue', value: 'overdue' },
    { label: 'Upcoming', value: 'upcoming' },
    { label: 'Completed', value: 'completed' },
    { label: 'Cancelled', value: 'cancelled' },
  ];
  readonly inventoryLoaded = signal(false);
  readonly inventoryPage = signal(1);
  readonly inventoryTotal = signal(0);
  readonly inventorySort = signal('updated_at');
  readonly inventoryDirection = signal('descending');
  inventoryFilters(): Record<string, string> {
    const range = this.state.dateRange();
    return {
      exception: this.exception(),
      page: String(this.inventoryPage()),
      follow_up_status: this.followUpFilter(),
      page_size: '20',
      sort: this.inventorySort(),
      direction: this.inventoryDirection(),
      search: this.state.search(),
      stage: this.state.status(),
      kind: this.kind(),
      source: this.source(),
      owner: this.owner(),
      active: String(this.activeOnly()),
      month: this.currentMonthOnly() ? 'current' : '',
      view: this.state.view() === 2 ? 'followups' : this.state.view() === 3 ? 'attention' : '',
      created_from: range ? calendarDate(range[0]) : '',
      created_to: range ? calendarDate(range[1]) : '',
    };
  }
  inventorySortChanged(event: {
    requestType?: string;
    columnName?: string;
    direction?: string;
    cancel?: boolean;
  }): void {
    if (this.partnerMode || event.requestType !== 'sorting') return;
    event.cancel = true;
    this.inventorySort.set(event.columnName || 'updated_at');
    this.inventoryDirection.set(event.direction === 'Ascending' ? 'ascending' : 'descending');
    this.inventoryPage.set(1);
    this.syncNavigation();
  }
  changeInventoryPage(delta: number): void {
    this.inventoryPage.update((page) => Math.max(1, page + delta));
    this.syncNavigation();
  }
  @ViewChild('pipelineGrid') grid?: GridComponent;
  readonly source = signal('');
  readonly activeOnly = signal(false);
  readonly currentMonthOnly = signal(false);
  readonly sources = computed(() => [
    { label: 'All Sources', value: '' },
    ...Array.from(new Set(this.state.records().map((row) => row.source.trim() || 'Unknown')))
      .sort()
      .map((value) => ({ label: value, value })),
  ]);
  readonly kind = signal('');
  readonly owner = signal('');
  readonly editing = signal(false);
  readonly saving = signal(false);
  readonly saveError = signal('');
  readonly notice = signal('');
  private accountSearchSubscription?: Subscription;
  readonly accountError = signal('');
  readonly accountsLoading = signal(false);
  readonly accountOptions = signal<{ label: string; value: string }[]>([]);
  readonly fields = { text: 'label', value: 'value' };
  readonly salesStages = OPPORTUNITY_STAGES;
  readonly stages = this.partnerMode ? PARTNER_STATUSES : OPPORTUNITY_STAGES;
  readonly stageFilters = [
    { label: this.partnerMode ? 'All Statuses' : 'All Stages', value: '' },
    ...this.stages,
  ];
  readonly kinds = [
    { label: 'Organization', value: 'organization' },
    { label: 'Partnership', value: 'partnership' },
  ];
  readonly kindFilters = [
    { label: 'All Types', value: '' },
    ...(this.partnerMode ? PARTNER_TYPES : this.kinds),
  ];
  readonly ownerFilters = [
    { label: 'All Owners', value: '' },
    { label: 'Assigned to Me', value: 'me' },
    { label: 'Unassigned', value: 'unassigned' },
  ];
  readonly staffOwners = signal<{ account_id: string; display_name: string }[]>([]);
  readonly ownersLoading = signal(false);
  readonly ownersFailed = signal(false);
  readonly timeZones = ['UTC', ...Intl.supportedValuesOf('timeZone')];
  readonly tabs = [
    { text: this.partnerMode ? 'Overview' : 'Lead Action Board', iconCss: 'bi bi-grid' },
    { text: this.partnerMode ? 'All Partners' : 'Pipeline', iconCss: 'bi bi-briefcase' },
    {
      text: this.partnerMode ? 'Follow-ups & Renewals' : 'Follow-ups',
      iconCss: 'bi bi-calendar-check',
    },
    { text: 'Needs Attention', iconCss: 'bi bi-exclamation-circle' },
    {
      text: this.partnerMode ? 'Partner Details' : 'Opportunity Overview',
      iconCss: 'bi bi-info-circle',
    },
  ];
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100] };
  readonly sorting = { columns: [{ field: 'updated_at', direction: 'Descending' }] };
  readonly gridSorting = computed(() =>
    !this.partnerMode
      ? {
          columns: [
            {
              field: this.inventorySort(),
              direction: this.inventoryDirection() === 'ascending' ? 'Ascending' : 'Descending',
            },
          ],
        }
      : this.state.view() === 2
        ? {
            columns: [
              {
                field: this.partnerMode ? 'next_due_date' : 'follow_up_date',
                direction: 'Ascending',
              },
            ],
          }
        : this.sorting,
  );
  readonly activitySorting = { columns: [{ field: 'create_date', direction: 'Descending' }] };
  readonly compareGridDates = compareGridDates;
  readonly date = (value: string, zone: string) => organizationDate(value, zone);
  readonly stageLabel = (value: string) =>
    this.salesStages.find((stage) => stage.value === value)?.label ?? value;
  readonly followUp = (row: Opportunity) =>
    this.partnerMode
      ? partnerDateState(row, row.follow_up_date, this.state.evaluatedAt())
      : followUpState(row, this.state.evaluatedAt());
  readonly issues = (row: Opportunity) =>
    this.partnerMode
      ? partnerAttention(row, this.state.evaluatedAt())
      : opportunityAttention(row, this.state.evaluatedAt());
  readonly self = computed(() => this.sessions.session()?.accountId || '');
  readonly exception = signal('');
  readonly reporting = signal(false);
  readonly estimateIssue = estimateIssue;
  readonly ownerName = ownerName;
  readonly context = signal<Opportunity | null>(null);
  readonly intent = signal('');
  readonly nextStep = signal('later');
  private origin?: HTMLElement;
  private restoreOrigin() {
    const target = this.origin;
    this.origin = undefined;
    if (target)
      requestAnimationFrame(() => {
        if (target.isConnected) target.focus();
        else document.querySelector<HTMLElement>('.lead-kpis button')?.focus();
      });
  }
  async manage({ row, action }: { row: Opportunity; action: string }) {
    if (!this.state.allowed() || this.saving()) return;
    await this.edit(row);
    this.context.set(row);
    this.setIntent(action);
  }
  setIntent(action: string) {
    const row = this.context();
    if (!row || this.saving()) return;
    this.intent.set(action);
    this.saveError.set('');
    this.nextStep.set('later');
    const schedule =
      action === 'Schedule Follow-up' ||
      (action === 'Set Next Action' &&
        ['completed', 'cancelled'].includes(row.follow_up_status || ''));
    this.form.patchValue({
      follow_up_status:
        action === 'Complete Follow-up'
          ? 'completed'
          : action === 'Cancel Follow-up'
            ? 'cancelled'
            : schedule
              ? 'scheduled'
              : row.follow_up_status || 'scheduled',
      follow_up_date:
        !schedule && row.follow_up_date ? new Date(row.follow_up_date + 'T12:00:00') : null,
      next_action:
        schedule && ['completed', 'cancelled'].includes(row.follow_up_status || '')
          ? ''
          : row.next_action,
    });
    const field: Record<string, string> = {
      'Set Next Action': 'next',
      'Manage Follow-up': 'next',
      'Edit Contact': 'contact',
      'Manage Handoff': 'account-search',
      'Add Note': 'note',
      'Assign Owner': 'assignment',
      'Change Owner': 'assignment',
      'Update Revenue Estimate': 'revenue',
      'Update Estimate': 'revenue',
      'Update Stage': 'edit-stage',
      'Schedule Follow-up': 'next',
      'Reschedule Follow-up': 'due',
    };
    const id =
      action === 'Manage Agreement'
        ? 'partner-agreement'
        : field[action]
          ? 'bd-' + field[action]
          : '';
    if (id)
      requestAnimationFrame(() => {
        if (!this.editing() || this.intent() !== action) return;
        const target = document.querySelector<HTMLElement>(
          `#${id} textarea, textarea#${id}, #${id} input:not([type=hidden]), input#${id}`,
        );
        target?.closest('.oe-card')?.scrollIntoView?.({ block: 'center' });
        target?.focus({ preventScroll: true });
      });
  }
  changeStep(step: string) {
    const row = this.context();
    if (!row) return;
    this.nextStep.set(step);
    this.saveError.set('');
    this.form.patchValue({
      follow_up_status: step === 'schedule' ? 'scheduled' : 'completed',
      next_action: step === 'schedule' ? '' : row.next_action,
      follow_up_date: step === 'schedule' ? null : new Date(row.follow_up_date + 'T12:00:00'),
    });
  }
  readonly ownerLabel = (id: string) =>
    !id
      ? 'Unassigned'
      : id === this.sessions.session()?.accountId
        ? 'Me'
        : this.partnerMode
          ? id
          : 'Owner unavailable';
  readonly filtered = computed(() => {
    if (!this.partnerMode && this.inventoryLoaded() && this.state.view() > 0)
      return this.state.records();
    const query = this.state.search().trim().toLowerCase();
    return this.state
      .records()
      .filter(
        (row) =>
          (!this.source() || (row.source.trim() || 'Unknown') === this.source()) &&
          (!this.activeOnly() || opportunityOpen(row)) &&
          (!this.currentMonthOnly() || this.createdThisMonth(row)) &&
          (!query ||
            [
              row.name,
              row.organization_name,
              row.contact_name,
              row.email,
              row.source,
              row.record_id,
            ].some((value) => value.toLowerCase().includes(query))) &&
          (!this.state.status() ||
            (this.partnerMode ? partnerStatus(row) : row.stage) === this.state.status()) &&
          (!this.kind() || (this.partnerMode ? partnerType(row) : row.kind) === this.kind()) &&
          (!this.owner() ||
            (this.owner() === 'me'
              ? row.owner_id === this.sessions.session()?.accountId
              : !row.owner_id)) &&
          matchesCreatedRange(row.create_date, row.time_zone, this.state.dateRange()),
      );
  });
  readonly attention = computed(() => this.filtered().filter((row) => this.issues(row).length));
  readonly followUps = computed(() =>
    this.filtered().filter((row) =>
      this.partnerMode
        ? partnerOpen(row) && !!(row.follow_up_date || row.renewal_date)
        : opportunityOpen(row) && row.follow_up_date,
    ),
  );
  readonly gridRows = computed(() => {
    if (!this.partnerMode && this.inventoryLoaded()) return this.state.records();
    const rows =
      this.state.view() === 2
        ? this.followUps()
        : this.state.view() === 3
          ? this.attention()
          : this.filtered();
    return this.partnerMode
      ? rows.map((row) => ({
          ...row,
          next_due_date: [row.follow_up_date, row.renewal_date].filter(Boolean).sort()[0] || '',
        }))
      : rows;
  });
  readonly cards = computed(() => [
    {
      label: this.partnerMode ? 'Partner Relationships' : 'Open Opportunities',
      value: this.partnerMode
        ? this.filtered().length
        : this.filtered().filter(opportunityOpen).length,
      icon: 'bi bi-briefcase',
    },
    {
      label: 'Due / Overdue',
      value: this.followUps().filter(
        (row) =>
          ['Due today', 'Overdue'].includes(this.followUp(row)) ||
          (this.partnerMode && ['Due today', 'Overdue'].includes(this.renewalState(row))),
      ).length,
      icon: 'bi bi-calendar-check',
    },
    {
      label: this.partnerMode ? 'Active Partners' : 'Won',
      value: this.filtered().filter((row) =>
        this.partnerMode ? partnerStatus(row) === 'active' : row.stage === 'won',
      ).length,
      icon: 'bi bi-trophy',
    },
    { label: 'Needs Attention', value: this.attention().length, icon: 'bi bi-exclamation-circle' },
  ]);
  readonly stageCounts = computed(() =>
    this.stages.map((stage) => ({
      ...stage,
      count: this.filtered().filter(
        (row) => (this.partnerMode ? partnerStatus(row) : row.stage) === stage.value,
      ).length,
    })),
  );
  readonly followUpStatuses = [
    { label: 'Scheduled', value: 'scheduled' },
    { label: 'Completed', value: 'completed' },
    { label: 'Cancelled', value: 'cancelled' },
  ];
  readonly editorExisting = signal(false);
  readonly establishedPartner = signal(false);
  readonly resultCount = signal<number | null>(null);
  readonly queryLength = signal(0);
  readonly editorAssignments = computed(() => {
    const options = this.editorExisting()
      ? [{ label: this.editingOwner() ? this.currentOwnerName() + ' (keep current)' : 'Unassigned', value: 'keep' }]
      : [];
    for (const staff of this.canAssignOwner() ? this.staffOwners() : []) {
      const me = staff.account_id === this.self();
      options.push({
        label: staff.display_name + (me ? ' (me)' : ''),
        value: me ? 'me' : staff.account_id,
      });
    }
    if (!this.editorExisting() || (this.canAssignOwner() && this.editingOwner()))
      options.push({ label: 'Unassigned', value: 'unassigned' });
    return options;
  });
  async loadOwners(): Promise<void> {
    const generation = this.editorGeneration;
    if (!this.editing() || !this.state.allowed()) return;
    if (!this.canAssignOwner()) return;
    this.ownersLoading.set(true);
    this.ownersFailed.set(false);
    try {
      const staff = await firstValueFrom(this.operations.getOpportunityOwners());
      if (generation !== this.editorGeneration || !this.editing() || !this.state.allowed()) return;
      this.staffOwners.set(staff);
      const selection = this.form.controls.assignment;
      if (!this.editorExisting() && selection.pristine && !this.saving() &&
          staff.some((entry) => entry.account_id === this.self())) selection.setValue('me');
    } catch {
      if (generation === this.editorGeneration) this.ownersFailed.set(true);
    } finally {
      if (generation === this.editorGeneration) this.ownersLoading.set(false);
    }
  }
  readonly weighted = weightedAnnualRevenue;
  readonly editorOwner = () => {
    switch (this.form.controls.assignment.value) {
      case 'me':
        return this.staffOwners().find((entry) => entry.account_id === this.self())?.display_name ?? 'Me';
      case 'unassigned':
        return 'Unassigned';
      default:
        return this.staffOwners().find((entry) => entry.account_id === this.form.controls.assignment.value)?.display_name
          ?? (this.currentOwnerName() || 'Unassigned');
    }
  };
  readonly form = this.fb.group({
    estimated_annual_revenue: this.fb.control<number | null>(null, [
      Validators.min(0),
      Validators.max(1000000000000),
    ]),
    probability_percent: this.fb.control<number | null>(null, [
      Validators.min(0),
      Validators.max(100),
    ]),
    revenue_currency: ['', [Validators.pattern(/^[A-Z]{3}$/)]],
    expected_close_date: this.fb.control<Date | null>(null),
    follow_up_status: ['scheduled'],
    name: ['', [Validators.required, Validators.maxLength(200)]],
    organization_name: ['', [Validators.required, Validators.maxLength(200)]],
    kind: ['organization', Validators.required],
    stage: ['new', Validators.required],
    contact_name: ['', Validators.maxLength(200)],
    email: ['', [Validators.email, Validators.maxLength(200)]],
    phone: ['', Validators.maxLength(200)],
    source: ['', Validators.maxLength(200)],
    next_action: ['', Validators.maxLength(500)],
    follow_up_date: this.fb.control<Date | null>(null),
    time_zone: ['', Validators.required],
    close_reason: ['', Validators.maxLength(500)],
    linked_account_id: [''],
    assignment: ['keep'],
    note: ['', Validators.maxLength(2000)],
    partner_status: ['prospect'],
    partner_type: ['unclassified'],
    partner_reason: ['', Validators.maxLength(500)],
    agreement_reference: ['', Validators.maxLength(200)],
    renewal_date: this.fb.control<Date | null>(null),
  });
  // Syncfusion controls can update reactive values outside template event handlers.
  private readonly changeDetector = inject(ChangeDetectorRef, { optional: true });
  constructor() {
    this.form.events
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.changeDetector?.markForCheck());
    let initialNavigation = true;
    this.state.search.set(this.route?.snapshot.queryParamMap?.get('q') ?? '');
    this.route?.queryParamMap?.pipe(takeUntilDestroyed()).subscribe((params) => {
      if (this.partnerMode) return;
      this.reporting.set(params.get('view') === '1' && params.get('reports') === 'true');
      this.exception.set(params.get('exception') || '');
      this.state.search.set(params.get('q') || '');
      this.state.status.set(params.get('stage') || '');
      this.kind.set(params.get('kind') || '');
      this.owner.set(params.get('owner') || '');
      this.source.set(params.get('source') || '');
      this.followUpFilter.set(params.get('followup') || '');
      this.activeOnly.set(params.get('active') === 'true');
      this.currentMonthOnly.set(params.get('month') === 'current');
      const page = Number(params.get('page') || 1);
      this.inventoryPage.set(Number.isInteger(page) && page > 0 ? page : 1);
      this.inventorySort.set(params.get('sort') || 'updated_at');
      this.inventoryDirection.set(params.get('direction') || 'descending');
      const view = Number(params.get('view') || 0);
      this.state.selectView(Number.isInteger(view) && view >= 0 && view <= 4 ? view : 0);
      const from = params.get('from'),
        to = params.get('to');
      this.state.dateRange.set(
        from && to && /^\d{4}-\d{2}-\d{2}$/.test(from) && /^\d{4}-\d{2}-\d{2}$/.test(to)
          ? [new Date(from + 'T12:00:00'), new Date(to + 'T12:00:00')]
          : null,
      );
      if (!initialNavigation && this.state.allowed()) {
        if (view !== 4) void this.state.load();
        else {
          const id = params.get('record');
          if (id && this.state.selected()?.record_id !== id)
            void this.state.open({ record_id: id } as Opportunity, false);
        }
      }
      initialNavigation = false;
    });
    effect(() => {
      const allowed = this.state.allowed(),
        ready = this.state.ready();
      if (allowed && ready && !this.partnerMode)
        untracked(() => {
          const id = this.route?.snapshot.queryParamMap.get('record');
          const row = this.state.records().find((item) => item.record_id === id);
          if (id && this.state.selected()?.record_id !== id)
            void this.state.open(row || ({ record_id: id } as Opportunity), false);
        });
    });
    inject(DestroyRef).onDestroy(() => {
      this.editorGeneration++;
      this.stopAccountSearch();
      this.inventoryGeneration++;
    });
    effect(() => {
      this.sessions.session();
      this.state.allowed();
      untracked(() => {
        this.editorGeneration++;
        this.stopAccountSearch();
        this.staffOwners.set([]);
        this.retained.set(null);
        this.context.set(null);
        this.origin = undefined;
        this.inventoryTotal.set(0);
        this.inventoryLoaded.set(false);
        this.editing.set(false);
        this.saving.set(false);
        this.notice.set('');
        this.form.reset();
        this.form.enable();
        this.accountOptions.set([]);
        this.accountError.set('');
      });
    });
  }
  createdThisMonth(row: Opportunity): boolean {
    const now = new Date(this.state.evaluatedAt());
    const value = apiTimestamp(row.create_date);
    return value >= Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1) && value <= now.getTime();
  }
  syncNavigation(view = this.state.view(), record?: string): void {
    if (!this.partnerMode && view === 0 && this.state.view() !== 0) this.reset();
    if (view !== 1) this.reporting.set(false);
    this.state.selectView(view);
    if (this.partnerMode || !this.router || !this.route) return;
    const range = this.state.dateRange();
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        view,
        reports: this.reporting() ? true : null,
        exception: this.exception() || null,
        followup: this.followUpFilter() || null,
        page: this.inventoryPage(),
        sort: this.inventorySort(),
        direction: this.inventoryDirection(),
        q: this.state.search() || null,
        stage: this.state.status() || null,
        kind: this.kind() || null,
        owner: this.owner() || null,
        source: this.source() || null,
        active: this.activeOnly() ? 'true' : null,
        month: this.currentMonthOnly() ? 'current' : null,
        from: range ? calendarDate(range[0]) : null,
        to: range ? calendarDate(range[1]) : null,
        record: record || null,
      },
    });
  }
  overviewBrowse(filter: {
    reports?: boolean;
    recent?: boolean;
    view: number;
    stage?: string;
    source?: string;
    month?: boolean;
    active?: boolean;
    owner?: string;
    exception?: string;
  }): void {
    this.reset();
    this.reporting.set(!!filter.reports);
    this.inventorySort.set(filter.recent ? 'create_date' : 'updated_at');
    this.inventoryDirection.set('descending');
    this.inventoryPage.set(1);
    this.state.status.set(filter.stage || '');
    this.source.set(filter.source || '');
    this.activeOnly.set(!!filter.active);
    this.currentMonthOnly.set(!!filter.month);
    this.owner.set(filter.owner || '');
    this.exception.set(filter.exception || '');
    this.syncNavigation(filter.view);
  }
  readonly returnView = signal(1);
  async overviewEdit(row: Opportunity, action: string) {
    if (
      !this.state.allowed() ||
      this.saving() ||
      this.state.detailLoading() ||
      this.state.selected()?.record_id !== row.record_id
    )
      return;
    if (action === 'Edit Opportunity') await this.edit(row);
    else await this.manage({ row, action });
  }
  async openOverview(row: Opportunity): Promise<void> {
    if (!this.state.allowed()) return;
    if (this.state.view() !== 4) this.returnView.set(this.state.view());
    const pending = this.state.open(row, false);
    this.syncNavigation(4, row.record_id);
    await pending;
  }
  reset(): void {
    this.state.reset();
    this.reporting.set(false);
    this.exception.set('');
    this.followUpFilter.set('');
    this.inventoryPage.set(1);
    this.source.set('');
    this.activeOnly.set(false);
    this.currentMonthOnly.set(false);
    this.kind.set('');
    this.owner.set('');
  }
  selectStage(stage: string): void {
    this.state.status.set(stage);
    this.state.selectView(1);
  }
  closeDrawer(): void {
    if (this.state.drawer()) this.state.closeDetails();
  }
  async edit(row?: Opportunity): Promise<void> {
    if (
      !this.state.allowed() ||
      this.saving() ||
      (this.partnerMode && row && row.kind !== 'partnership')
    )
      return;
    this.context.set(null);
    this.intent.set('');
    this.nextStep.set('later');
    this.origin = document.activeElement as HTMLElement;
    this.editorExisting.set(!!row);
    this.establishedPartner.set(
      !!row &&
        row.kind === 'partnership' &&
        [
          'partner_status',
          'partner_type',
          'partner_reason',
          'agreement_reference',
          'renewal_date',
        ].some((key) => row[key as keyof Opportunity] !== undefined),
    );
    this.resultCount.set(null);
    this.queryLength.set(0);
    this.editingId = row?.record_id ?? crypto.randomUUID();
    this.editingVersion = row?.version ?? 0;
    this.editingOwner.set(row?.owner_id?.trim() ?? '');
    this.currentOwnerName.set(row ? ownerName(row, this.self()) : '');
    this.form.enable();
    this.form.reset({
      estimated_annual_revenue: row?.estimated_annual_revenue ?? null,
      probability_percent: row?.probability_percent ?? null,
      revenue_currency: row?.revenue_currency ?? '',
      expected_close_date: row?.expected_close_date
        ? new Date(row.expected_close_date + 'T12:00:00')
        : null,
      follow_up_status: row?.follow_up_status ?? 'scheduled',
      name: row?.name ?? '',
      organization_name: row?.organization_name ?? '',
      kind: row?.kind ?? (this.partnerMode ? 'partnership' : 'organization'),
      stage: row?.stage ?? 'new',
      contact_name: row?.contact_name ?? '',
      email: row?.email ?? '',
      phone: row?.phone ?? '',
      source: row?.source ?? '',
      next_action: row?.next_action ?? '',
      follow_up_date: row?.follow_up_date ? new Date(row.follow_up_date + 'T12:00:00') : null,
      time_zone: row?.time_zone ?? '',
      close_reason: row?.close_reason ?? '',
      linked_account_id: row?.linked_account_id ?? '',
      assignment: row ? 'keep' : 'unassigned',
      note: '',
      partner_status: row ? partnerStatus(row) : 'prospect',
      partner_type: row ? partnerType(row) : 'unclassified',
      partner_reason: row?.partner_reason ?? '',
      agreement_reference: row?.agreement_reference ?? '',
      renewal_date: row?.renewal_date ? new Date(row.renewal_date + 'T12:00:00') : null,
    });
    if (this.partnerMode) this.form.controls.kind.disable();
    this.state.drawer.set(false);
    this.saveError.set('');
    this.notice.set('');
    this.editing.set(true);
    this.editorGeneration++;
    this.staffOwners.set([]);
    void this.loadOwners();
    this.stopAccountSearch();
    this.accountOptions.set([
      { label: 'No linked account', value: '' },
      ...(row?.linked_account_id
        ? [{ label: 'Linked account: ' + row.linked_account_id, value: row.linked_account_id }]
        : []),
    ]);
    this.accountError.set('');
    if (!this.partnerMode) {
      const generation = this.editorGeneration;
      requestAnimationFrame(() => {
        if (generation === this.editorGeneration && this.editing()) {
          document.getElementById('opportunity-title')?.focus({ preventScroll: true });
          document.querySelector('.opportunity-editor')?.scrollIntoView?.({ block: 'start' });
        }
      });
      if (row?.linked_account_id && this.moduleVisibility.hasModuleAccess('AccountManagement') && this.operations.getPlatformAccount) {
        const id = row.linked_account_id;
        this.operations
          .getPlatformAccount(id)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (account) => {
              if (generation !== this.editorGeneration || !this.state.allowed() || !this.editing())
                return;
              const name = account.name || account.legal_name;
              if (name)
                this.accountOptions.update((options) =>
                  options.map((opt) => (opt.value === id ? { label: name, value: id } : opt)),
                );
            },
            error: () => {
              /* Preserve the existing identifier if account details are unavailable. */
            },
          });
      }
    }
  }
  private readonly destroyRef = inject(DestroyRef);

  chooseAccount(id: string) {
    if (
      !this.editing() ||
      this.saving() ||
      !this.state.allowed() ||
      !this.accountOptions().some((option) => option.value === id)
    )
      return;
    this.form.controls.linked_account_id.setValue(id);
    this.form.controls.linked_account_id.markAsDirty();
    this.resultCount.set(null);
  }
  fieldMessage(field: keyof typeof this.form.controls) {
    const errors = this.form.controls[field].errors;
    if (errors?.['maxlength'])
      return 'Maximum ' + errors['maxlength'].requiredLength + ' characters.';
    if (field === 'email') return 'Enter a valid email address.';
    if (field === 'revenue_currency') return 'Use a three-letter uppercase currency code.';
    if (field === 'probability_percent') return 'Use a percentage from 0 to 100.';
    if (field === 'estimated_annual_revenue') return 'Enter a valid nonnegative revenue estimate.';
    return 'This field is required.';
  }
  private stopAccountSearch(): void {
    this.accountSearchSubscription?.unsubscribe();
    this.accountSearchSubscription = undefined;
    this.accountsLoading.set(false);
  }

  searchAccounts(text: string | undefined): void {
    this.stopAccountSearch();
    this.accountError.set('');
    const selected = this.form.controls.linked_account_id.value;
    const base = [
      { label: 'No linked account', value: '' },
      ...(selected
        ? [
            {
              label:
                this.accountOptions().find((option) => option.value === selected)?.label ||
                'Linked account: ' + selected,
              value: selected,
            },
          ]
        : []),
    ];
    this.accountOptions.set(base);
    const search = (text || '').trim();
    this.queryLength.set(search.length);
    this.resultCount.set(null);
    if (search.length < 2 || search.length > 200 || !this.editing() || !this.state.allowed())
      return;
    const generation = this.editorGeneration;
    this.accountsLoading.set(true);
    this.accountSearchSubscription = timer(250)
      .pipe(switchMap(() => this.operations.findPlatformOrganizations(search)))
      .subscribe({
        next: (accounts) => {
          if (generation !== this.editorGeneration || !this.editing() || !this.state.allowed())
            return;
          this.resultCount.set(accounts.length);
          const current = this.form.controls.linked_account_id.value;
          const selectedOptions = this.accountOptions().filter(
            (option) => !option.value || option.value === current,
          );
          const options = [
            ...selectedOptions,
            ...accounts
              .filter((account) => account.organization_id !== current)
              .map((account) => ({ label: account.name, value: account.organization_id })),
          ];
          this.accountOptions.set(options);
          this.accountsLoading.set(false);
        },
        error: () => {
          if (generation !== this.editorGeneration || !this.editing()) return;
          this.accountsLoading.set(false);
          this.accountError.set(
            'Account search is unavailable. Keep the existing link or type again to retry.',
          );
        },
      });
  }

  cancelEdit(): void {
    if (this.saving()) return;
    this.stopAccountSearch();
    this.editorGeneration++;
    this.editing.set(false);
    this.form.reset();
    this.restoreOrigin();
  }
  // A schedule shortcut also opens the full opportunity editor. Keep historical
  // activity intact when a user edits only ownership or other opportunity fields.
  private leaveScheduleUnchanged() {
    const row = this.context();
    if (!row) return;
    this.form.patchValue({
      follow_up_status: row.follow_up_status || 'scheduled',
      follow_up_date: row.follow_up_date ? new Date(row.follow_up_date + 'T12:00:00') : null,
      next_action: row.next_action,
    });
    this.intent.set('Edit Opportunity');
    this.saveError.set('');
  }
  editWithoutScheduling() {
    if (!this.saving() && this.intent() === 'Schedule Follow-up') this.leaveScheduleUnchanged();
  }
  async save(): Promise<void> {
    if (!this.state.allowed() || !this.editing() || this.saving()) return;
    this.form.markAllAsTouched();

    const controls = this.form.controls;
    if (
      this.intent() === 'Schedule Follow-up' &&
      !controls.follow_up_date.value &&
      !controls.follow_up_date.dirty &&
      !controls.next_action.dirty &&
      (controls.assignment.value !== 'keep' ||
        Object.entries(controls).some(
          ([field, control]) =>
            control.dirty && !['follow_up_status', 'next_action', 'follow_up_date'].includes(field),
        ))
    ) {
      this.leaveScheduleUnchanged();
    }
    const values = this.form.getRawValue();
    if (!this.canAssignOwner() && values.assignment !== (this.editorExisting() ? 'keep' : 'unassigned')) {
      this.saveError.set('Business Development access is required to change the owner.');
      return;
    }
    const namedOwner = !['keep', 'me', 'unassigned'].includes(values.assignment);
    if ((namedOwner || values.assignment === 'me') && !this.staffOwners().some(
      (entry) => entry.account_id === (namedOwner ? values.assignment : this.self()),
    )) {
      this.saveError.set('Choose an available owner before saving.');
      return;
    }
    const replace = this.intent() === 'Complete Follow-up' && this.nextStep() === 'schedule';
    const scheduling =
      replace || ['Schedule Follow-up', 'Reschedule Follow-up'].includes(this.intent());
    if (
      (scheduling || values.follow_up_date) &&
      (!values.next_action?.trim() || !calendarDate(values.follow_up_date))
    ) {
      const field = !values.next_action?.trim() ? 'bd-next' : 'bd-due';
      this.saveError.set(
        field === 'bd-next'
          ? 'Enter the next action for this follow-up.'
          : 'Choose a valid follow-up date.',
      );
      requestAnimationFrame(() =>
        document
          .querySelector<HTMLElement>(
            '#' + field + ' textarea, textarea#' + field + ', #' + field + ' input, input#' + field,
          )
          ?.focus(),
      );
      return;
    }
    if (
      ['Complete Follow-up', 'Cancel Follow-up'].includes(this.intent()) &&
      !replace &&
      this.context()
    ) {
      values.next_action = this.context()!.next_action;
      values.follow_up_date = new Date(this.context()!.follow_up_date + 'T12:00:00');
    }
    if (!this.partnerMode && this.establishedPartner() && values.kind !== 'partnership') {
      this.saveError.set(
        'An established partnership cannot be converted. Choose Partnership to keep its agreement.',
      );
      return;
    }
    if (this.partnerMode && values.kind !== 'partnership') {
      this.saveError.set('Partner Management only edits partnership relationships.');
      return;
    }
    if (values.kind === 'partnership') {
      const owner =
        values.assignment === 'me'
          ? this.sessions.session()?.accountId
          : values.assignment === 'unassigned'
            ? ''
            : namedOwner ? values.assignment : this.editingOwner();
      if (
        (values.partner_status === 'active' &&
          (!owner ||
            values.partner_type === 'unclassified' ||
            !values.contact_name.trim() ||
            (!values.email.trim() && !values.phone.trim()))) ||
        (['paused', 'ended'].includes(values.partner_status) && !values.partner_reason.trim())
      ) {
        this.saveError.set(
          ['paused', 'ended'].includes(values.partner_status)
            ? 'Enter a reason for pausing or ending the partnership.'
            : 'Active partners need a type, assigned owner and primary contact with email or phone. Paused or Ended relationships need a reason.',
        );
        return;
      }
    }
    if (
      this.form.invalid ||
      (values.estimated_annual_revenue !== null && !values.revenue_currency) ||
      (values.follow_up_status === 'completed' && !values.follow_up_date) ||
      !values.name.trim() ||
      !values.organization_name.trim() ||
      (values.follow_up_date && !values.next_action.trim()) ||
      (values.stage === 'lost' && !values.close_reason.trim()) ||
      (values.stage === 'won' && values.kind === 'organization' && !values.linked_account_id)
    ) {
      if (!this.partnerMode) {
        const problem = !values.name.trim()
          ? 'Enter an opportunity name.'
          : !values.organization_name.trim()
            ? 'Enter a prospective organization.'
            : !values.time_zone
              ? 'Select the organization time zone.'
              : controls.email.invalid
                ? 'Enter a valid email address.'
                : values.stage === 'lost' && !values.close_reason.trim()
                  ? 'Enter a close reason for the lost opportunity.'
                  : values.stage === 'won' &&
                      values.kind === 'organization' &&
                      !values.linked_account_id
                    ? 'Link an organization account before marking this opportunity Won.'
                    : values.follow_up_status === 'completed' && !values.follow_up_date
                      ? 'Choose a date for the completed follow-up.'
                      : controls.revenue_currency.invalid ||
                          (values.estimated_annual_revenue !== null && !values.revenue_currency)
                        ? 'Enter a three-letter uppercase revenue currency.'
                        : 'Check the highlighted fields and their length limits.';
        this.saveError.set(problem);
        return;
      }
      this.saveError.set(
        'Complete required fields and a valid email. Scheduled follow-ups need a next action; Lost needs a reason; Won organizations need a linked account.',
      );
      return;
    }
    const generation = this.editorGeneration;
    this.saving.set(true);
    this.saveError.set('');
    this.form.disable();
    try {
      const saved = await firstValueFrom(
        this.operations.saveBusinessOpportunity({
          ...values,
          ...(namedOwner ? { assignment: 'staff', assigned_owner_id: values.assignment } : {}),
          ...(replace ? { complete_and_schedule: true } : {}),
          follow_up_status: values.follow_up_status as 'scheduled' | 'completed' | 'cancelled',
          expected_close_date: calendarDate(values.expected_close_date),
          record_id: this.editingId,
          version: this.editingVersion,
          follow_up_date: calendarDate(values.follow_up_date),
          renewal_date: calendarDate(values.renewal_date),
        }),
      );
      if (generation !== this.editorGeneration || !this.state.allowed()) return;
      this.editing.set(false);
      this.context.set(null);
      this.notice.set(this.partnerMode ? 'Partner saved.' : 'Opportunity saved.');
      this.form.reset();
      if (!this.partnerMode && this.state.view() === 4) {
        this.state.evaluatedAt.set(Date.now());
        await this.state.open(saved, false);
        if (generation === this.editorGeneration && this.state.allowed())
          this.syncNavigation(4, saved.record_id);
        return;
      }
      if (this.state.loading()) await this.state.load();
      else await this.refreshBoard();
      if (generation !== this.editorGeneration || !this.state.allowed()) return;
      if (!this.partnerMode && this.state.view() === 0) {
        this.restoreOrigin();
        return;
      }
      await this.state.open(saved, false);
      this.syncNavigation(4, saved.record_id);
    } catch (error) {
      if (generation === this.editorGeneration)
        this.saveError.set(
          (error as { status?: number }).status === 409
            ? 'This record changed or was already saved. Your edits are retained. Close the editor and refresh before trying again.'
            : 'Unable to confirm the save. Your edits are retained. Refresh the record before retrying if the connection was interrupted.',
        );
    } finally {
      if (generation === this.editorGeneration) {
        this.saving.set(false);
        this.form.enable();
        if (this.partnerMode) this.form.controls.kind.disable();
      }
    }
  }
  export(): void {
    if (this.state.ready())
      void this.grid
        ?.excelExport({
          ...(!this.partnerMode
            ? {
                dataSource: this.gridRows().map((row) => ({
                  ...row,
                  owner_id: ownerName(row, this.self()),
                })),
              }
            : {}),
          fileName: this.partnerMode ? 'Partners.xlsx' : 'Business-Development.xlsx',
        })
        .catch(() => this.state.error.set('Unable to export the pipeline. Please retry.'));
  }
}
