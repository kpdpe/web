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
import { firstValueFrom, map, Subscription, switchMap, timer } from 'rxjs';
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
  private readonly operations = inject(OperationsService);
  private readonly sessions = inject(AuthSessionService);
  private readonly fb = inject(FormBuilder).nonNullable;
  private editorGeneration = 0;
  private editingId = '';
  private editingOwner = '';
  private readonly route = inject(ActivatedRoute, { optional: true });
  private readonly router = inject(Router, {optional:true});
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
      const generation=++this.inventoryGeneration;
      return (this.partnerMode || this.state.view()===0
        ? this.operations.getBusinessOpportunities().pipe(map(rows=>{if(generation===this.inventoryGeneration)this.inventoryLoaded.set(false);return rows;}))
        : this.operations.getBusinessInventory(this.inventoryFilters()).pipe(map(page=>{if(generation===this.inventoryGeneration){this.inventoryLoaded.set(true);this.inventoryTotal.set(page.total);}return page.items;})))
        .pipe(map(rows=>this.partnerMode?rows.filter(row=>row.kind==='partnership'):rows));
    },
    (row) => this.operations.getBusinessOpportunity(row.record_id),
    (row) => !this.partnerMode || row.kind === 'partnership',
    4,
  );
  readonly followUpFilter=signal('');
  readonly followUpFilters=[{label:'All Follow-ups',value:''},{label:'Due today',value:'today'},{label:'Overdue',value:'overdue'},{label:'Upcoming',value:'upcoming'},{label:'Completed',value:'completed'},{label:'Cancelled',value:'cancelled'}];
  readonly inventoryLoaded=signal(false); readonly inventoryPage=signal(1); readonly inventoryTotal=signal(0);
  readonly inventorySort=signal('updated_at'); readonly inventoryDirection=signal('descending');
  inventoryFilters():Record<string,string> {const range=this.state.dateRange();return {page:String(this.inventoryPage()),follow_up_status:this.followUpFilter(),page_size:'20',sort:this.inventorySort(),direction:this.inventoryDirection(),search:this.state.search(),stage:this.state.status(),kind:this.kind(),source:this.source(),owner:this.owner(),active:String(this.activeOnly()),month:this.currentMonthOnly()?'current':'',view:this.state.view()===2?'followups':this.state.view()===3?'attention':'',created_from:range?calendarDate(range[0]):'',created_to:range?calendarDate(range[1]):''};}
  inventorySortChanged(event:{requestType?:string;columnName?:string;direction?:string;cancel?:boolean}):void {if(this.partnerMode||event.requestType!=='sorting')return;event.cancel=true;this.inventorySort.set(event.columnName||'updated_at');this.inventoryDirection.set(event.direction==='Ascending'?'ascending':'descending');this.inventoryPage.set(1);this.syncNavigation();}
  changeInventoryPage(delta:number):void {this.inventoryPage.update(page=>Math.max(1,page+delta));this.syncNavigation();}
  @ViewChild('pipelineGrid') grid?: GridComponent;
  readonly source = signal('');
  readonly activeOnly = signal(false);
  readonly currentMonthOnly = signal(false);
  readonly sources = computed(() => [{label:'All Sources',value:''},...Array.from(new Set(this.state.records().map(row=>row.source.trim() || 'Unknown'))).sort().map(value=>({label:value,value}))]);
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
  readonly assignments = [
    { label: 'Keep Current Owner', value: 'keep' },
    { label: 'Assign to Me', value: 'me' },
    { label: 'Unassigned', value: 'unassigned' },
  ];
  readonly timeZones = ['UTC', ...Intl.supportedValuesOf('timeZone')];
  readonly tabs = [
    { text: 'Overview', iconCss: 'bi bi-grid' },
    { text: this.partnerMode ? 'All Partners' : 'Pipeline', iconCss: 'bi bi-briefcase' },
    {
      text: this.partnerMode ? 'Follow-ups & Renewals' : 'Follow-ups',
      iconCss: 'bi bi-calendar-check',
    },
    { text: 'Needs Attention', iconCss: 'bi bi-exclamation-circle' },
    {
      text: this.partnerMode ? 'Partner Details' : 'Opportunity Details',
      iconCss: 'bi bi-info-circle',
    },
  ];
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100] };
  readonly sorting = { columns: [{ field: 'updated_at', direction: 'Descending' }] };
  readonly gridSorting = computed(() =>
    !this.partnerMode ? {columns:[{field:this.inventorySort(),direction:this.inventoryDirection()==='ascending'?'Ascending':'Descending'}]} : this.state.view() === 2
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
  readonly ownerLabel = (id: string) =>
    !id ? 'Unassigned' : id === this.sessions.session()?.accountId ? 'Me' : id;
  readonly filtered = computed(() => {
    if(!this.partnerMode && this.inventoryLoaded() && this.state.view()>0)return this.state.records();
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
    if(!this.partnerMode&&this.inventoryLoaded()) return this.state.records();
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
  readonly followUpStatuses=[{label:'Scheduled',value:'scheduled'},{label:'Completed',value:'completed'},{label:'Cancelled',value:'cancelled'}];
  readonly form = this.fb.group({
    estimated_annual_revenue:this.fb.control<number|null>(null,[Validators.min(0),Validators.max(1000000000000)]),
    probability_percent:this.fb.control<number|null>(null,[Validators.min(0),Validators.max(100)]),
    revenue_currency:['',[Validators.pattern(/^[A-Z]{3}$/)]],
    expected_close_date:this.fb.control<Date|null>(null),
    follow_up_status:['scheduled'],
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
  constructor() {
    this.state.search.set(this.route?.snapshot.queryParamMap?.get('q') ?? '');
    this.route?.queryParamMap?.pipe(takeUntilDestroyed()).subscribe(params => {
      if (this.partnerMode) return;
      this.state.search.set(params.get('q') || ''); this.state.status.set(params.get('stage') || '');
      this.kind.set(params.get('kind') || ''); this.owner.set(params.get('owner') || ''); this.source.set(params.get('source') || '');
      this.followUpFilter.set(params.get('followup')||''); this.activeOnly.set(params.get('active')==='true'); this.currentMonthOnly.set(params.get('month')==='current');
      const page=Number(params.get('page')||1);this.inventoryPage.set(Number.isInteger(page)&&page>0?page:1);this.inventorySort.set(params.get('sort')||'updated_at');this.inventoryDirection.set(params.get('direction')||'descending');
      const view=Number(params.get('view') || 0); this.state.selectView(Number.isInteger(view)&&view>=0&&view<=4?view:0);
      const from=params.get('from'),to=params.get('to');
      this.state.dateRange.set(from&&to&&/^\d{4}-\d{2}-\d{2}$/.test(from)&&/^\d{4}-\d{2}-\d{2}$/.test(to)?[new Date(from+'T12:00:00'),new Date(to+'T12:00:00')]:null);
      if(this.state.allowed()&&view!==4)void this.state.load();
    });
    effect(()=>{const allowed=this.state.allowed(),ready=this.state.ready(); if(allowed&&ready&&!this.partnerMode) untracked(()=>{
      const id=this.route?.snapshot.queryParamMap.get('record');const row=this.state.records().find(item=>item.record_id===id);
      if(id&&this.state.selected()?.record_id!==id) void this.state.open(row||({record_id:id} as Opportunity),false);
    });});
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
        this.inventoryTotal.set(0); this.inventoryLoaded.set(false);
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
  createdThisMonth(row:Opportunity):boolean {
    const now=new Date(this.state.evaluatedAt()); const value=apiTimestamp(row.create_date);
    return value>=Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),1)&&value<=now.getTime();
  }
  syncNavigation(view=this.state.view(), record?:string):void {
    this.state.selectView(view); if(this.partnerMode||!this.router||!this.route)return;
    const range=this.state.dateRange();
    void this.router.navigate([], {relativeTo:this.route,queryParams:{view,followup:this.followUpFilter()||null,page:this.inventoryPage(),sort:this.inventorySort(),direction:this.inventoryDirection(),q:this.state.search()||null,stage:this.state.status()||null,kind:this.kind()||null,owner:this.owner()||null,source:this.source()||null,active:this.activeOnly()?'true':null,month:this.currentMonthOnly()?'current':null,from:range?calendarDate(range[0]):null,to:range?calendarDate(range[1]):null,record:record||null}});
  }
  overviewBrowse(filter: {view:number;stage?:string;source?:string;month?:boolean;active?:boolean}): void {
    this.reset(); this.inventoryPage.set(1); this.state.status.set(filter.stage || ''); this.source.set(filter.source || ''); this.activeOnly.set(!!filter.active);
    this.currentMonthOnly.set(!!filter.month);
    this.syncNavigation(filter.view);
  }
  async openOverview(row:Opportunity):Promise<void> { await this.state.open(row,false); this.syncNavigation(4,row.record_id); }
  reset(): void {
    this.state.reset();
    this.followUpFilter.set(''); this.inventoryPage.set(1); this.source.set(''); this.activeOnly.set(false); this.currentMonthOnly.set(false);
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
    this.editingId = row?.record_id ?? crypto.randomUUID();
    this.editingVersion = row?.version ?? 0;
    this.editingOwner = row?.owner_id ?? '';
    this.form.enable();
    this.form.reset({
      estimated_annual_revenue:row?.estimated_annual_revenue??null,
      probability_percent:row?.probability_percent??null,
      revenue_currency:row?.revenue_currency??'',
      expected_close_date:row?.expected_close_date?new Date(row.expected_close_date+'T12:00:00'):null,
      follow_up_status:row?.follow_up_status??'scheduled',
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
      assignment: row ? 'keep' : 'me',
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
    this.stopAccountSearch();
    this.accountOptions.set([
      { label: 'No linked account', value: '' },
      ...(row?.linked_account_id
        ? [{ label: 'Linked account: ' + row.linked_account_id, value: row.linked_account_id }]
        : []),
    ]);
    this.accountError.set('');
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
      ...(selected ? [{ label: this.accountOptions().find(option => option.value === selected)?.label
        || 'Linked account: ' + selected, value: selected }] : []),
    ];
    this.accountOptions.set(base);
    const search = (text || "").trim();
    if (search.length < 2 || search.length > 200 || !this.editing() || !this.state.allowed()) return;
    const generation = this.editorGeneration;
    this.accountsLoading.set(true);
    this.accountSearchSubscription = timer(250).pipe(
      switchMap(() => this.operations.findPlatformOrganizations(search)),
    ).subscribe({
      next: (accounts) => {
        if (generation !== this.editorGeneration || !this.editing() || !this.state.allowed()) return;
        const options = [
          ...base,
          ...accounts.filter((account) => account.organization_id !== selected)
            .map((account) => ({ label: account.name, value: account.organization_id })),
        ];
        this.accountOptions.set(options);
        this.accountsLoading.set(false);
      },
      error: () => {
        if (generation !== this.editorGeneration || !this.editing()) return;
        this.accountsLoading.set(false);
        this.accountError.set('Account search is unavailable. Keep the existing link or type again to retry.');
      },
    });
  }

  cancelEdit(): void {
    if (this.saving()) return;
    this.stopAccountSearch();
    this.editorGeneration++;
    this.editing.set(false);
    this.form.reset();
  }
  async save(): Promise<void> {
    if (!this.state.allowed() || !this.editing() || this.saving()) return;
    this.form.markAllAsTouched();
    const values = this.form.getRawValue();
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
            : this.editingOwner;
      if (
        (values.partner_status === 'active' &&
          (!owner ||
            values.partner_type === 'unclassified' ||
            !values.contact_name.trim() ||
            (!values.email.trim() && !values.phone.trim()))) ||
        (['paused', 'ended'].includes(values.partner_status) && !values.partner_reason.trim())
      ) {
        this.saveError.set(
          'Active partners need a type, assigned owner and primary contact with email or phone. Paused or Ended relationships need a reason.',
        );
        return;
      }
    }
    if (
      this.form.invalid ||
      (values.estimated_annual_revenue!==null && !values.revenue_currency) ||
      (values.follow_up_status==='completed' && !values.follow_up_date) ||
      !values.name.trim() ||
      !values.organization_name.trim() ||
      (values.follow_up_date && !values.next_action.trim()) ||
      (values.stage === 'lost' && !values.close_reason.trim()) ||
      (values.stage === 'won' && values.kind === 'organization' && !values.linked_account_id)
    ) {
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
          follow_up_status:values.follow_up_status as 'scheduled'|'completed'|'cancelled',
          expected_close_date:calendarDate(values.expected_close_date),
          record_id: this.editingId,
          version: this.editingVersion,
          follow_up_date: calendarDate(values.follow_up_date),
          renewal_date: calendarDate(values.renewal_date),
        }),
      );
      if (generation !== this.editorGeneration || !this.state.allowed()) return;
      this.editing.set(false);
      this.notice.set(this.partnerMode ? 'Partner saved.' : 'Opportunity saved.');
      this.form.reset();
      await this.state.load();
      if (generation !== this.editorGeneration || !this.state.allowed()) return;
      await this.state.open(saved, false);
      this.state.selectView(4);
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
          fileName: this.partnerMode ? 'Partners.xlsx' : 'Business-Development.xlsx',
        })
        .catch(() => this.state.error.set('Unable to export the pipeline. Please retry.'));
  }
}
