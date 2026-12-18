import { organizationDisplayZone } from '../../shared/ui/organization-display-zone';
import { emailDisplayName } from './email-display';
import { displayZone, organizationDateTime, PACIFIC_ZONE } from '../../shared/ui/organization-date';
import { apiDate } from '../../shared/forms/api-date';
import { effect, untracked } from '@angular/core';
import { assertApiSuccess } from '../../core/api/api-response';
import { EmailHealthComponent } from '../../shared/email-deliverability/email-health.component';
import { emailBuilderEnabledForOrganization } from '../../core/config/app-environment';
import { EmailTemplateLibraryComponent } from '../../shared/email-builder/email-template-library.component';
import { CRM_SUPPORT_CONTEXT } from '../../core/auth/crm-support-context';
import { CrmSupportService } from '../operations/crm-support.service';
import { ManagementBannerComponent } from '../../shared/layout/management-banner.component';
import { CrmFeedbackComponent } from './crm-feedback.component';
import { environment } from '../../../environments/environment';
import { ContactImportStatus, completionForImport, importIsPending } from './crm-import-status';
import { stringValue } from '../../shared/forms/value-conversion';
import { CONTACT_GROUP_COLUMNS, GridColumn } from './crm-grid-columns';
import { searchGrid } from '../../shared/search/grid-search';
import { topLevelErrorMessage as errorMessage } from '../../core/api/api-error';
import { Location } from '@angular/common';
import { firstValueFrom, forkJoin, Subscription, timeout, switchMap, map, filter, take, takeUntil, Subject } from 'rxjs';
import { completeContactPage, ContactPageQuery, contactCsv } from './crm-contact-paging';
import { DatePickerModule } from '@syncfusion/ej2-angular-calendars';
import { MultiSelectModule, DropDownListModule, CheckBoxSelectionService } from '@syncfusion/ej2-angular-dropdowns';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';
import { CONTACT_EXPORT_COLUMNS, validateContactCsv } from './crm-contact-csv';
import { CrmGuideComponent } from './crm-guide.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { confirmAction } from '../../shared/ui/confirm-action';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';

import { Component, OnInit, OnDestroy, ViewChild, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import {
  type Column,
  ExcelExportService,
  ExcelQueryCellInfoEventArgs,
  SelectionService,
  GridComponent,
  GridModule,
  PageService,
  SearchService,
  SortService,
} from '@syncfusion/ej2-angular-grids';
import { SelectEventArgs, TabModule } from '@syncfusion/ej2-angular-navigations';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { TabSectionHeadingComponent } from '../../shared/ui/tab-section-heading/tab-section-heading.component';
import {
  CRM_SIDEBAR_SECTIONS,
  CrmSidebarSection,
  crmSidebarItemOrder,
  crmSidebarSectionLabel,
} from './crm-sidebar-sections';
import {
  CrmEmail,
  CrmFromEmail,
  CrmGroup,
  CrmService,
  CrmTemplate,
  arrayFromApi,
  crmId,
  objectFromApi,
} from './crm.service';

type CrmTab = 'contacts' | 'groups' | 'emailMarketing' | 'fromEmails' | 'templates' | 'pledges';
type EmailMarketingView = 'all' | 'drafts' | 'scheduled' | 'sent' | 'automatic';

type CrmSection = CrmSidebarSection | 'fundraising';
type CrmMenuItem = {
  readonly id: CrmTab;
  readonly label: string;
  readonly icon: string;
  readonly section: CrmSection;
};

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-crm-management-page',
  imports: [EmailHealthComponent, EmailTemplateLibraryComponent, ManagementBannerComponent,
    CrmFeedbackComponent,
    FilePickerComponent,
    MultiSelectModule,
    DropDownListModule,
    DatePickerModule,
    CrmGuideComponent,
    AccountWorkspaceHeaderComponent,
    TextBoxModule,
    ButtonModule,
    DialogModule,
    GridModule,
    RouterLink,
    TabModule,
    TabSectionHeadingComponent,
  ],
  providers: [
    PageService,
    SearchService,
    SortService,
    ExcelExportService,
    SelectionService,
    CheckBoxSelectionService,
  ],
  templateUrl: './crm-management.page.html',
  styleUrl: './crm-management.page.css',
})
export class CrmManagementPage implements OnInit, OnDestroy {
  readonly support = inject(CRM_SUPPORT_CONTEXT, { optional: true });
  private readonly supportService = this.support ? inject(CrmSupportService) : null;
  readonly crmPath = (path: string): string => this.support?.path(path) ?? path;

  readonly compareGridDates = compareGridDates;
  readonly sidebarSections = CRM_SIDEBAR_SECTIONS;
  readonly sidebarSectionLabel = crmSidebarSectionLabel;
  readonly defaultDateSort = computed(() => {
    if (this.activeTab() === 'contacts' && !this.support) return { columns: this.contactSort() ? [{ field: this.contactSort(), direction: this.contactDirection() === 'descending' ? 'Descending' as const : 'Ascending' as const }] : [] };
    if (this.activeTab() === 'emailMarketing' && this.emailMarketingView() === 'automatic' && this.catalogEnabled()) return { columns: [] };
    const dateField =
      this.activeTab() === 'emailMarketing'
        ? this.catalogMode() ? (this.emailMarketingView() === 'sent' ? 'delivery_at' : 'updated_at') : this.emailMarketingView() === 'drafts' ? 'updated_at' : this.emailMarketingView() === 'sent'
          ? 'sent_timestamp'
          : 'notify_date'
        : this.activeTab() === 'pledges'
          ? 'due_date'
          : '';
    return {
      columns: dateField ? [{ field: dateField, direction: 'Descending' as const }] : [],
    };
  });
  @ViewChild('grid') private readonly grid?: GridComponent;

  readonly location = inject(Location);
  readonly contactGroups = signal<CrmGroup[]>([]);
  readonly selectedGroups = signal<string[]>([]);
  readonly contactPageSize = signal(20);
  readonly contactPageSizes = [10, 20, 50, 100];
  readonly contactNextCursor = signal('');
  readonly contactPreviousCursors = signal<string[]>([]);
  readonly contactSort = signal('');
  readonly contactDirection = signal('ascending');
  readonly exportingContacts = signal(false);
  readonly exportedContacts = signal(0);
  private contactCursor = '';
  private contactSearch = '';
  private contactSearchTimer?: ReturnType<typeof setTimeout>;
  private exportCancel = new Subject<void>();
  readonly importing = signal(false);
  readonly importStatus = signal<ContactImportStatus | null>(null);
  readonly importPending = computed(() => importIsPending(this.importStatus()));
  readonly importCheckError = signal('');
  private importTimer?: ReturnType<typeof setInterval>;
  private importCheckRunning = false;
  private importContext = '';
  private destroyed = false;
  private pendingSentEmailId = '';
  private sentRefreshDeadline = 0;
  private sentRefreshTimer?: ReturnType<typeof setTimeout>;
  private recordsRequest?: Subscription;
  private get importStorageKey(): string {
    return `crm-import:${environment.apiBaseUrl}:${this.sessions.session()?.accountId}:${this.organizationId()}`;
  }
  private storeImport(status: ContactImportStatus): void {
    this.importStatus.set(status);
    try {
      localStorage.setItem(this.importStorageKey, JSON.stringify(status));
    } catch {
      this.importCheckError.set(
        'Status cannot be saved in this browser. Keep this page open until the import completes.',
      );
    }
  }
  private restoreImport(): void {
    try {
      const saved = JSON.parse(localStorage.getItem(this.importStorageKey) ?? 'null');
      if (
        saved &&
        typeof saved.filename === 'string' &&
        typeof saved.started === 'number' &&
        ['uploading', 'processing', 'unknown', 'success', 'partial_success', 'failed'].includes(
          saved.phase,
        )
      ) {
        if (saved.phase === 'uploading') {
          saved.phase = 'unknown';
          saved.message =
            'The upload response was interrupted. Check your account messages before retrying; the import may have started.';
        }
        this.importStatus.set(saved);
      }
    } catch {
      this.importCheckError.set(
        'Saved status is unavailable. Keep this page open while importing.',
      );
    }
  }
  async allowImportRetry(): Promise<void> {
    const context = this.importStorageKey;
    const pending = this.importStatus();
    if (pending?.phase !== 'unknown' || this.importing()) return;
    if (
      !(await confirmAction(
        'Have you verified the previous import finished or stopped? This clears tracking only. It does not cancel the job. Importing again can duplicate work.', { cssClass: 'platform-dialog-accent-header' },
      ))
    )
      return;
    if (this.destroyed || context !== this.importStorageKey || this.importStatus()?.phase !== 'unknown' || this.importStatus()?.started !== pending.started || this.importStatus()?.reference !== pending.reference) return;
    try {
      const saved = JSON.parse(localStorage.getItem(context) ?? 'null');
      if (saved && (saved.started !== pending.started || saved.reference !== pending.reference || !['unknown', 'uploading'].includes(saved.phase))) {
        this.restoreImport();
        return;
      }
      localStorage.removeItem(this.importStorageKey);
    } catch {
      this.importCheckError.set('Unable to clear saved tracking. Check browser storage and try again.');
      return;
    }
    this.importStatus.set(null);
    this.importCheckError.set('');
  }
  ngOnDestroy(): void {
    this.destroyed = true;
    this.historyStopped.next();
    this.historyStopped.complete();
    clearTimeout(this.contactSearchTimer);
    this.cancelContactExport();
    this.closeCommunicationDetail();
    ++this.loadVersion;
    clearTimeout(this.sentRefreshTimer);
    clearTimeout(this.communicationSearchTimer);
    this.recordsRequest?.unsubscribe();
    clearInterval(this.importTimer);
  }
  async checkImport(): Promise<void> {
    let pending = this.importStatus();
    if (pending?.phase === 'processing' && Date.now() - pending.started >= 120_000) {
      pending = {
        ...pending,
        phase: 'unknown',
        message: 'No matching receipt yet. We are still checking. Verify the result in Contacts and account messages before allowing another import.',
      };
      this.storeImport(pending);
    }
    if (this.importCheckRunning || !importIsPending(pending) || !pending?.reference) return;
    const context = this.importStorageKey;
    this.importCheckRunning = true;
    try {
      const response = await firstValueFrom(this.crm.getImportMessages(this.organizationId()).pipe(timeout(15_000)));
      if (
        this.destroyed ||
        context !== this.importStorageKey ||
        this.importStatus()?.reference !== pending.reference ||
        this.importStatus()?.started !== pending.started
      )
        return;
      const complete = completionForImport(
        arrayFromApi<Record<string, unknown>>(response, 'messages'),
        pending.reference,
      );
      this.importCheckError.set('');
      if (complete) {
        this.storeImport({ ...complete, filename: pending.filename, started: pending.started });
        this.importCheckError.set('');
        if (this.activeTab() === 'contacts' || this.activeTab() === 'groups') this.load();
      }
    } catch {
      if (!this.destroyed && context === this.importStorageKey && this.importStatus()?.started === pending.started)
        this.importCheckError.set(
          'Unable to check import status. We will retry automatically. You can also check your account messages.',
        );
    } finally {
      this.importCheckRunning = false;
    }
  }

  readonly deletingContacts = signal(false);
  readonly contactGroupFields = { text: 'name', value: 'contact_group_id' };
  private loadVersion = 0;
  private readonly sessions = inject(AuthSessionService);
  private readonly crm = inject(CrmService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly activeTab = signal<CrmTab>('contacts');
  readonly emailMarketingView = signal<EmailMarketingView>('scheduled');
  readonly emailViews: EmailMarketingView[] = ['all', 'drafts', 'scheduled', 'sent', 'automatic'];
  readonly emailViewIndex = computed(() => this.emailViews.indexOf(this.emailMarketingView()));
  readonly draftNextCursor = signal('');
  readonly draftCapabilities = signal<readonly string[]>([]);
  readonly draftActionBusy = signal(false);
  readonly scheduleActionBusy = signal(false);
  private readonly draftCopyKeys = new Map<string, string>();

  readonly catalogMode = signal(false);
  readonly communicationDetail = signal<Record<string, unknown> | null>(null);
  readonly communicationDetailOpen = signal(false);
  readonly communicationDetailError = signal('');
  readonly communicationDetailBackgroundError = signal(false);
  readonly communicationHistory = signal<readonly Record<string, unknown>[]>([]);
  readonly communicationHistoryCursor = signal('');
  private detailOrganization = '';
  private detailActor = '';
  private detailGeneration = 0;
  private detailTimer?: ReturnType<typeof setTimeout>;
  visibleCommunicationDetail(): Record<string, unknown> | null {
    return this.detailOrganization === this.organizationId() && this.detailActor === (this.sessions.session()?.accountId || '')
      ? this.communicationDetail() : null;
  }
  closeCommunicationDetail(): void {
    this.communicationDetailOpen.set(false);
    ++this.detailGeneration;
    clearTimeout(this.detailTimer);
    this.communicationDetail.set(null); this.communicationDetailError.set('');
    this.communicationDetailBackgroundError.set(false);
    this.communicationHistory.set([]); this.communicationHistoryCursor.set('');
  }
  async viewCommunication(row: Record<string, unknown>): Promise<void> {
    this.closeCommunicationDetail();
    const id = stringValue(row['communication_id']);
    if (!id) return;
    this.communicationDetailOpen.set(true);
    const generation = this.detailGeneration;
    const organization = this.organizationId(), actor = this.sessions.session()?.accountId || '';
    this.detailOrganization = organization; this.detailActor = actor;
    const refresh = async (background = false): Promise<void> => {
      try {
        const result = await firstValueFrom(this.crm.sendEmail(organization, { compose: { action: 'communication-detail', communication_id: id } }));
        assertApiSuccess(result);
        if (this.destroyed || generation !== this.detailGeneration || organization !== this.organizationId() || actor !== (this.sessions.session()?.accountId || '')) return;
        const detail = objectFromApi<Record<string, unknown>>(result);
        this.communicationDetail.set(detail); this.communicationDetailError.set('');
        if (detail['status_state'] === 'processing') this.detailTimer = setTimeout(() => void refresh(true), 5000);
      } catch (error) {
        if (!this.destroyed && generation === this.detailGeneration && organization === this.organizationId()) {
          this.communicationDetailBackgroundError.set(background);
          this.communicationDetailError.set(errorMessage(error, 'Unable to refresh delivery details. Reopen Details to try again.'));
        }
      }
    };
    await refresh();
    if (generation === this.detailGeneration) await this.loadCommunicationHistory();
  }
  readonly catalogCapabilityKnown = signal(false);
  async loadCommunicationHistory(): Promise<void> {
    const detail = this.visibleCommunicationDetail();
    if (!detail) return;
    const generation = this.detailGeneration, organization = this.organizationId();
    try {
      const response = await firstValueFrom(this.crm.sendEmail(organization, { compose: {
        action: 'communication-history', communication_id: detail['communication_id'], cursor: this.communicationHistoryCursor() || undefined,
      } }));
      assertApiSuccess(response);
      if (generation !== this.detailGeneration || !this.visibleCommunicationDetail() || this.destroyed) return;
      const result = objectFromApi<Record<string, unknown>>(response);
      this.communicationHistory.update(rows => [...rows, ...(Array.isArray(result['events']) ? result['events'] : [])]);
      this.communicationHistoryCursor.set(stringValue(result['next_cursor']));
    } catch (error) {
      if (generation === this.detailGeneration && organization === this.organizationId()) {
        this.communicationDetailBackgroundError.set(false);
        this.communicationDetailError.set(errorMessage(error, 'Unable to load activity history.'));
      }
    }
  }
  communicationAuditLabel(event: Record<string, unknown>): string {
    return stringValue(event['action']).replace(/_/g, ' ');
  }

  readonly catalogEnabled = signal(false);
  readonly communicationCounts = signal<Record<string, number>>({});
  readonly communicationCountsComplete = signal(false);
  readonly communicationNextCursor = signal('');
  private readonly historyStopped = new Subject<void>();
  readonly communicationHistoryLoading = signal(false);
  readonly communicationIndexIncomplete = computed(() => this.activeTab() === 'emailMarketing'
    && this.catalogMode() && !this.communicationCountsComplete());
  readonly communicationTimeZone = signal(PACIFIC_ZONE);
  private readonly profileZone = organizationDisplayZone(() =>
    this.activeTab() === 'emailMarketing' && !(this.support && !this.support.canSendEmail) ? '' : this.organizationId());
  readonly communicationStatusOptions = [
    { id: 'all', name: 'All statuses' }, { id: 'draft', name: 'Draft' }, { id: 'scheduled', name: 'Scheduled' },
    { id: 'processing', name: 'Sending' }, { id: 'sent', name: 'Sent' }, { id: 'needs_review', name: 'Needs review / partially sent' },
    { id: 'failed', name: 'Failed' }, { id: 'cancelled', name: 'Cancelled' }, { id: 'paused', name: 'Paused' },
    { id: 'needs_attention', name: 'Needs attention' },
  ];
  readonly communicationStatusFields = { value: 'id', text: 'name' };
  readonly communicationFiltersOpen = signal(false);
  communicationStatus = 'all';
  communicationFrom: Date | null = null;
  communicationTo: Date | null = null;
  private communicationSearch = '';
  private communicationCursor = '';
  readonly communicationPreviousCursors = signal<readonly string[]>([]);
  private communicationSort = '';
  private communicationSortDirection = 'descending';
  private communicationSearchTimer?: ReturnType<typeof setTimeout>;

  readonly communicationDateValue = (field: string, data: Record<string, unknown>): string => {
    const raw = data[field];
    if (field === 'notify_date' && data['notificationDay'])
      return organizationDateTime(data['notificationDay']);
    if (field === 'delivery_at' && data['deliveryDateOnly'] && raw instanceof Date)
      return organizationDateTime(raw, 'UTC', true);
    const email = this.activeTab() === 'emailMarketing';
    const zone = email && !(this.support && !this.support.canSendEmail) ? this.communicationTimeZone() : this.profileZone();
    return organizationDateTime(raw, zone, field === 'due_date');
  };

  private communicationQuery(): Record<string, unknown> {
    const day = (value: Date | null) => value && Number.isFinite(value.getTime())
      ? [value.getFullYear(), String(value.getMonth() + 1).padStart(2, '0'), String(value.getDate()).padStart(2, '0')].join('-') : undefined;
    return {
      action: 'communications-list', cursor: this.communicationCursor || undefined,
      status: this.emailMarketingView() === 'all' ? this.communicationStatus : this.emailMarketingView() === 'drafts' ? 'draft'
        : this.emailMarketingView() === 'scheduled' ? 'scheduled,paused,needs_attention' : 'sent',
      search: this.communicationSearch, date_from: day(this.communicationFrom), date_to: day(this.communicationTo),
      sort: this.communicationSort || (this.emailMarketingView() === 'sent' ? 'delivery_at' : 'updated_at'), direction: this.communicationSortDirection,
    };
  }

  private loadEmailPage(organization: string) {
    // Read-only support users retain their existing authorized list endpoints.
    if (this.support && !this.support.canSendEmail) {
      this.catalogMode.set(false);
      return this.emailMarketingView() === 'sent'
        ? this.crm.getSentEmails(organization)
        : this.crm.getEmailSchedules(organization);
    }
    return this.crm.sendEmail(organization, { compose: { action: 'context' } }).pipe(switchMap(response => {
      const context = objectFromApi<Record<string, unknown>>(assertApiSuccess(response));
      const capabilities = Array.isArray(context['draft_capabilities']) ? context['draft_capabilities'] : [];
      this.catalogCapabilityKnown.set(true);
      this.catalogEnabled.set(capabilities.includes('communications-list'));
      this.draftCapabilities.set(capabilities);
      this.communicationTimeZone.set(displayZone(stringValue(context['time_zone'])));
      // Resolve the data source before every view, including the initial Scheduled
      // visit. Tab history must not decide which records or schema are displayed.
      this.catalogMode.set(this.catalogEnabled() && this.emailMarketingView() !== 'automatic');
      if (this.catalogMode()) {
        return this.crm.sendEmail(organization, { compose: this.communicationQuery() });
      }
      if (this.emailMarketingView() === 'all') {
        this.emailMarketingView.set('scheduled');
      }
      if (this.emailMarketingView() === 'drafts') {
        return this.crm.sendEmail(organization, {
          compose: { action: capabilities.includes('list-page') ? 'list-page' : 'list' },
        });
      }
      if (this.emailMarketingView() === 'sent') return this.crm.getSentEmails(organization);
      if (this.emailMarketingView() === 'automatic' && this.catalogEnabled()) return this.loadAutomaticPage(organization);
      return this.crm.getEmailSchedules(organization);
    }));
  }

  filterCommunications(): void {
    this.communicationCursor = '';
    this.communicationPreviousCursors.set([]);
    this.load();
  }

  communicationPage(next: boolean): void {
    if (this.loadingRecords()) return;
    if (next) {
      if (!this.communicationNextCursor()) return;
      this.communicationPreviousCursors.update(values => [...values, this.communicationCursor]);
      this.communicationCursor = this.communicationNextCursor();
    } else {
      const previous = [...this.communicationPreviousCursors()];
      if (!previous.length) return;
      this.communicationCursor = previous.pop()!;
      this.communicationPreviousCursors.set(previous);
    }
    this.load();
  }

  communicationGridAction(event: { requestType?: string; columnName?: string; direction?: string; cancel?: boolean }): void {
    if (this.activeTab() === 'contacts' && !this.support && event.requestType === 'sorting') {
      event.cancel = true;
      this.contactSort.set(event.columnName || '');
      this.contactDirection.set((event.direction || 'ascending').toLowerCase());
      this.resetContactPage();
      return;
    }
    if (!this.catalogMode() || event.requestType !== 'sorting') return;
    event.cancel = true;
    this.communicationSort = event.columnName === 'status_label' ? 'status' : event.columnName || 'updated_at';
    this.communicationSortDirection = (event.direction || 'descending').toLowerCase();
    this.filterCommunications();
  }

  async syncCommunicationHistory(): Promise<void> {
    if (this.communicationHistoryLoading() || this.communicationCountsComplete() || !this.catalogEnabled()) return;
    const organization = this.organizationId();
    const actor = this.sessions.session()?.accountId;
    const current = () => !this.destroyed && this.activeTab() === 'emailMarketing'
      && this.catalogMode() && organization === this.organizationId()
      && actor === this.sessions.session()?.accountId;
    this.communicationHistoryLoading.set(true);
    try {
      while (current()) {
        const response = assertApiSuccess(await firstValueFrom(this.crm.sendEmail(organization, { compose: { action: 'communications-sync' } }).pipe(timeout(30_000), takeUntil(this.historyStopped))));
        if (!current()) return;
        if (typeof objectFromApi<Record<string, unknown>>(response)['complete'] !== 'boolean')
          throw new Error('Email history could not be confirmed. Please retry.');
        if (objectFromApi<Record<string, unknown>>(response)['complete'] === true) {
          this.communicationCountsComplete.set(true);
          break;
        }
      }
      if (current()) this.load();
    } catch (error) {
      if (current()) this.setStatus('error', errorMessage(error, 'Email history could not finish loading. Retry to continue where it stopped.'));
    } finally { this.communicationHistoryLoading.set(false); }
  }

  async moreEmailDrafts(): Promise<void> {
    if (this.draftActionBusy() || !this.draftNextCursor() || this.emailMarketingView() !== 'drafts') return;
    const organization = this.organizationId();
    const actor = this.sessions.session()?.accountId;
    this.draftActionBusy.set(true);
    try {
      const response = await firstValueFrom(this.crm.sendEmail(organization, { compose: { action: 'list-page', cursor: this.draftNextCursor() } }));
      if (organization !== this.organizationId() || actor !== this.sessions.session()?.accountId || this.emailMarketingView() !== 'drafts') return;
      const result = objectFromApi<Record<string, unknown>>(assertApiSuccess(response));
      const added = arrayFromApi<Record<string, unknown>>(result, 'drafts');
      this.rows.update(rows => [...new Map([...rows, ...added].map(row => [row['draft_id'], row])).values()]);
      this.draftNextCursor.set(stringValue(result['next_cursor']));
    } catch (error) { this.setStatus('error', errorMessage(error, 'Unable to load more drafts. Please retry.')); }
    finally { this.draftActionBusy.set(false); }
  }

  async duplicateEmailDraft(row: Record<string, unknown>): Promise<void> {
    const draftVisible = this.emailMarketingView() === 'drafts'
      || (this.catalogMode() && row['status_state'] === 'draft');
    if (this.draftActionBusy() || !draftVisible || !this.draftCapabilities().includes('duplicate-draft') || this.support && !this.support.canSendEmail) return;
    const id = stringValue(row['draft_id']);
    if (!id || !this.rows().some(item => item['draft_id'] === id)) return;
    const organization = this.organizationId();
    const actor = this.sessions.session()?.accountId;
    if (!this.draftCopyKeys.has(id)) this.draftCopyKeys.set(id, crypto.randomUUID().replaceAll('-', ''));
    this.draftActionBusy.set(true);
    try {
      const response = await firstValueFrom(this.crm.sendEmail(organization, { compose: { action: 'duplicate-draft', draft_id: id, creation_id: this.draftCopyKeys.get(id) } }));
      if (organization !== this.organizationId() || actor !== this.sessions.session()?.accountId) return;
      const result = objectFromApi<Record<string, unknown>>(assertApiSuccess(response));
      const newId = stringValue(result['draft_id']);
      if (!newId) throw new Error('The new draft could not be confirmed. Retry this action.');
      this.draftCopyKeys.delete(id);
      await this.router.navigate([this.crmPath('/crm/email/create')], { queryParams: { draftOrg: this.organizationId(), draft: newId } });
    } catch (error) { this.setStatus('error', errorMessage(error, 'Unable to duplicate this draft. Please retry.')); }
    finally { this.draftActionBusy.set(false); }
  }

  readonly rows = signal<readonly Record<string, unknown>[]>([]);
  readonly templateOrganizationId = computed(() => this.organizationId());
  // Library presentation is shared by nonprofit, platform and CRM Support accounts.
  // Editor rollout and mutation permissions remain separate from presentation.
  readonly visualTemplateLibrary = computed(() => this.activeTab() === 'templates');
  readonly templateCreationOpen = signal(false);
  createEmailTemplate(mode: 'visual' | 'classic' | 'ai' | 'gallery' | 'import'): void {
    if (!this.visualTemplateLibrary() || (this.support && !this.support.canCreateTemplates)) return;
    this.templateCreationOpen.set(false);
    void this.router.navigate([this.crmPath('/crm/email-templates/add')], { queryParams: { editor: mode } });
  }
  reloadTemplateLibrary(): void { this.load(); }
  readonly loadingRecords = signal(false);
  readonly deletingRecord = signal(false);
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error'>('info');
  readonly pageSettings = { pageSize: 20, pageSizes: [10, 20, 50] };
  readonly menu: readonly CrmMenuItem[] = [
    {
      id: 'emailMarketing',
      label: 'Donor Engagement',
      icon: PLATFORM_ICONS.donorEngagement,
      section: 'communications',
    },
    {
      id: 'templates',
      label: 'Email Templates',
      icon: PLATFORM_ICONS.emailTemplate,
      section: 'communications',
    },
    {
      id: 'groups',
      label: 'Contact Groups',
      icon: PLATFORM_ICONS.contactGroups,
      section: 'contacts',
    },
    {
      id: 'contacts',
      label: 'Contacts',
      icon: PLATFORM_ICONS.contacts,
      section: 'contacts',
    },
  ];

  sidebarItems(section: CrmSidebarSection): readonly CrmMenuItem[] {
    return this.menu
      .filter((item) => item.section === section)
      .sort((first, second) =>
        crmSidebarItemOrder(section, first.id) - crmSidebarItemOrder(section, second.id),
      );
  }

  readonly showChannelTabs = computed(() => {
    const tab = this.activeTab();
    if (tab === 'fromEmails') return true;
    const item = this.menu.find((m) => m.id === tab);
    return item?.section === 'communications';
  });

  private communicationScope = '';
  private readonly scopeWatcher = effect(() => {
    const scope = this.organizationId() + ':' + (this.sessions.session()?.accountId || '');
    untracked(() => {
      if (this.communicationScope && this.communicationScope !== scope) {
        this.cancelContactExport();
        this.contactCursor = ''; this.contactNextCursor.set(''); this.contactPreviousCursors.set([]);
        this.contactSearch = ''; this.selectedGroups.set([]);
        this.closeCommunicationDetail(); this.rows.set([]); this.communicationCounts.set({});
        this.communicationCountsComplete.set(false); this.communicationCursor = '';
        this.communicationNextCursor.set(''); this.communicationPreviousCursors.set([]);
        this.catalogCapabilityKnown.set(false); this.catalogEnabled.set(false); this.catalogMode.set(false);
        this.draftCapabilities.set([]); this.draftNextCursor.set('');
        this.communicationScope = scope;
        if (!this.destroyed) this.load();
      } else this.communicationScope = scope;
    });
  });

  ngOnInit(): void {
    const routeTab = this.route.snapshot.data['crmTab'];
    if (
      routeTab === 'contacts' ||
      routeTab === 'groups' ||
      routeTab === 'emailMarketing' ||
      routeTab === 'fromEmails' ||
      routeTab === 'templates'
    ) {
      this.activeTab.set(routeTab);
    }

    const url = this.router.url;
    if (url.includes('contact-groups')) this.activeTab.set('groups');
    if (url.includes('email-marketing')) this.activeTab.set('emailMarketing');
    if (url.includes('email-templates')) this.activeTab.set('templates');
    if (url.includes('from-emails')) this.activeTab.set('fromEmails');
    if (url.includes('pledgedonation-history')) this.activeTab.set('pledges');
    this.pendingSentEmailId = this.route.snapshot.queryParamMap?.get('pending_sent_email')?.trim() ?? '';
    if (this.pendingSentEmailId && this.activeTab() === 'emailMarketing') {
      this.emailMarketingView.set('sent');
      this.sentRefreshDeadline = Date.now() + 120_000;
    }
    this.importContext = this.importStorageKey;
    this.restoreImport();
    void this.checkImport();
    this.importTimer = setInterval(() => {
      if (this.importContext !== this.importStorageKey) {
        this.importContext = this.importStorageKey;
        this.importStatus.set(null);
        this.restoreImport();
      }
      if (!this.importing()) this.restoreImport();
      void this.checkImport();
    }, 10_000);
    this.load();
  }

  readonly columns = computed<readonly GridColumn[]>(() => {
    switch (this.activeTab()) {
      case 'groups':
        return [
          ...CONTACT_GROUP_COLUMNS,
          {
            field: 'contact_count',
            header: 'Contacts',
            width: '110',
            type: 'number',
          },
        ];
      case 'emailMarketing':
        if (this.emailMarketingView() === 'automatic' && this.catalogEnabled()) return [
          { field: 'subject', header: 'Automatic email', width: '250' },
          { field: 'status_label', header: 'Status', width: '140' },
          { field: 'contact_group_names', header: 'Audience and timing', width: '320' },
        ];
        if (this.catalogMode()) return ([
          { field: 'updated_at', header: 'Last updated', width: '175', type: 'dateTime' },
          { field: 'name', header: 'Email name', width: '220' },
          { field: 'subject', header: 'Subject', width: '240' },
          { field: 'status_label', header: 'Status', width: '160' },
          { field: 'delivery_at', header: 'Delivery date', width: '175', type: 'dateTime' },
          { field: 'recipient_count', header: 'Recipients', width: '110', type: 'number' },
          { field: 'sent_count', header: 'Sent', width: '90', type: 'number' },
          { field: 'failed_count', header: 'Needs review', width: '110', type: 'number' },
        ] satisfies GridColumn[]).filter(column => {
          if (this.emailMarketingView() === 'drafts')
            return !['status_label', 'delivery_at', 'recipient_count', 'sent_count', 'failed_count'].includes(column.field);
          if (this.emailMarketingView() === 'scheduled' || this.emailMarketingView() === 'sent') return column.field !== 'status_label';
          return true;
        });
        if (this.emailMarketingView() === 'drafts') return [
          { field: 'updated_at', header: 'Last edited', width: '160', type: 'dateTime', format: 'MM/dd/yyyy' },
          { field: 'name', header: 'Email name', width: '220' },
          { field: 'subject', header: 'Subject', width: '260' },
        ];
        return this.emailMarketingView() === 'sent'
          ? [
              {
                field: 'sent_timestamp',
                header: 'Sent Date',
                width: '145',
                type: 'dateTime',
                format: 'MM/dd/yyyy',
              },
              { field: 'contact_group_names', header: 'To', width: '180' },
              { field: 'subject', header: 'Subject', width: '260' },
              {
                field: 'recipient_count',
                header: 'Recipients',
                width: '110',
                type: 'number',
              },
            ]
          : [
              {
                field: 'notify_date',
                header: 'Scheduled Date',
                width: '145',
                type: 'dateTime',
                format: 'MM/dd/yyyy',
              },
              ...(this.emailMarketingView() === 'scheduled' ? [] : [{ field: 'status_label', header: 'Status', width: '130' }]),
              { field: 'contact_group_names', header: 'To', width: '180' },
              { field: 'subject', header: 'Subject', width: '180' },
              {
                field: 'recipient_count',
                header: 'Recipients',
                width: '110',
                type: 'number',
              },
            ];
      case 'fromEmails':
        return [
          { field: 'email_address', header: 'Email', width: '220' },
          { field: 'from_name', header: 'From Name', width: '180' },
          { field: 'status_state', header: 'Status', width: '130' },
        ];
      case 'templates':
        return [
          { field: 'name', header: 'Name', width: '210' },
          { field: 'subject', header: 'Subject', width: '260' },
          { field: 'template_type', header: 'Type', width: '140' },
        ];
      case 'pledges':
        return [
          { field: 'donor_name', header: 'Name', width: '180' },
          { field: 'campaign_name', header: 'Campaign', width: '220' },
          {
            field: 'pledge_amount',
            header: 'Amount',
            width: '120',
            type: 'number',
            format: 'C2',
          },
          {
            field: 'due_date',
            header: 'Due Date',
            width: '140',
            type: 'dateTime',
            format: 'MM/dd/yyyy',
          },
        ];
      default:
        return [
          { field: 'first_name', header: 'First Name', width: '130' },
          { field: 'last_name', header: 'Last Name', width: '130' },
          { field: 'email', header: 'Email', width: '220' },
          { field: 'phone', header: 'Phone', width: '130' },
          { field: 'contact_type', header: 'Contact Type', width: '130' },
          { field: 'state', header: 'State', width: '90' },
        ];
    }
  });

  addLabel(): string {
    return {
      contacts: 'Add CRM Contact',
      groups: 'Add Group',
      emailMarketing: 'Create Email',
      fromEmails: 'Add From Email',
      templates: this.visualTemplateLibrary() ? 'Create Template' : 'Add Template',
      pledges: 'Add Pledge',
    }[this.activeTab()];
  }

  activeLabel(): string {
    return this.menu.find((item) => item.id === this.activeTab())?.label ?? 'CRM';
  }

  setTab(tab: CrmTab): void {
    if (tab !== "emailMarketing") this.catalogMode.set(false);
    this.activeTab.set(tab);
    if (tab === 'emailMarketing') {
      this.emailMarketingView.set('scheduled');
      this.communicationSort = '';
      this.communicationSortDirection = 'descending';
      this.communicationCursor = '';
      this.communicationPreviousCursors.set([]);
      this.communicationNextCursor.set('');
    }
    const tabUrls: Partial<Record<CrmTab, string>> = {
      contacts: this.crmPath('/crm/contacts'),
      groups: this.crmPath('/crm/contact-groups'),
      emailMarketing: this.crmPath('/crm/email-marketing'),
      templates: this.crmPath('/crm/email-templates'),
      fromEmails: this.crmPath('/crm/email-marketing/from-emails'),
    };
    const targetUrl = tabUrls[tab];
    // Sidebar changes use Location.go, which does not update Router.url.
    // Compare against the browser path so returning to the initial tab restores its URL.
    if (targetUrl && typeof this.location?.go === 'function' && this.location.path() !== targetUrl) {
      this.location.go(targetUrl);
    }
    this.rows.set([]);
    this.load();
  }

  setEmailMarketingView(view: EmailMarketingView): void {
    this.communicationCursor = ""; this.communicationPreviousCursors.set([]);
    this.communicationNextCursor.set('');
    if (view === "automatic") this.catalogMode.set(false);
    this.communicationSort = '';
    this.communicationSortDirection = 'descending';
    this.emailMarketingView.set(view);
    this.rows.set([]);
    this.load();
  }

  selectChannel(event: SelectEventArgs): void {
    const routes = [this.crmPath('/crm/email-marketing'), this.crmPath('/crm/sms'), this.crmPath('/crm/socialplatforms')];
    const route = routes[event.selectedIndex ?? 0];
    if (route && route !== this.router.url.split(/[?#]/)[0]) void this.router.navigateByUrl(route);
  }

  search(event: Event): void {
    if (this.activeTab() === 'contacts' && !this.support) {
      this.contactSearch = (event.target as HTMLInputElement | null)?.value || '';
      clearTimeout(this.contactSearchTimer);
      this.recordsRequest?.unsubscribe();
      this.contactSearchTimer = setTimeout(() => this.resetContactPage(), 300);
      return;
    }
    if (this.catalogMode()) {
      this.communicationSearch = (event.target as HTMLInputElement | null)?.value || '';
      clearTimeout(this.communicationSearchTimer);
      this.communicationSearchTimer = setTimeout(() => this.filterCommunications(), 300);
      return;
    }
    searchGrid(event, this.grid);
  }

  goBack(): void {
    if (this.support) { void this.router.navigateByUrl('/operations/crm'); return; }
    // Do not use Location.back() here: coming from Add Contact, history back
    // returns to /crm/contacts/add (the Add page navigates to the grid instead
    // of replacing it). The grid's Go Back must land on the Management Console.
    void this.router.navigateByUrl('/dashboard');
  }

  addRecord(): void {
    const tab = this.activeTab();
    if (this.visualTemplateLibrary() && (this.support?.canCreateTemplates === true || emailBuilderEnabledForOrganization(this.organizationId()))) {
      this.templateCreationOpen.set(true);
      return;
    }
    const route =
      tab === 'contacts'
        ? [this.crmPath('/crm/contacts/add')]
        : tab === 'groups'
          ? [this.crmPath('/crm/contact-group/add')]
          : tab === 'emailMarketing'
            ? [this.crmPath('/crm/email/create')]
            : tab === 'fromEmails'
              ? [this.crmPath('/crm/email-marketing/from-emails/add')]
              : tab === 'templates'
                ? [this.crmPath('/crm/email-templates/add')]
                : [this.crmPath('/crm/contacts/add')];
    void this.router.navigate(route);
  }

  canEditRecord(row: Record<string, unknown>): boolean {
    if (row['automatic_event']) return false;
    if (this.activeTab() !== 'emailMarketing') return true;
    const emailType = stringValue(row['email_type']).trim();
    if (this.emailMarketingView() === 'drafts' || (this.catalogMode() && row['status_state'] === 'draft')) return !this.support || this.support.canSendEmail;
    return (this.emailMarketingView() === 'all' || this.emailMarketingView() === 'scheduled' || this.emailMarketingView() === 'automatic') &&
      (emailType === 'trigger' || (emailType === 'schedule' && this.scheduleEditable(row)));
  }

  async reuseCancelledEmail(row: Record<string, unknown>): Promise<void> {
    if (this.draftActionBusy() || !this.scheduleActionAllowed(row, 'reuse')) return;
    const organization = this.organizationId();
    const id = this.recordId(row);
    if (!organization || !id) return;
    if (!this.draftCopyKeys.has(id)) this.draftCopyKeys.set(id, crypto.randomUUID().replaceAll('-', ''));
    this.draftActionBusy.set(true);
    try {
      const response = assertApiSuccess(await firstValueFrom(this.crm.sendEmail(organization, {
        compose: { action: 'reuse-cancelled', schedule_id: id, creation_id: this.draftCopyKeys.get(id) },
      })));
      const result = objectFromApi<Record<string, unknown>>(response);
      const draft = stringValue(result['draft_id']);
      if (!draft) throw new Error('The new draft was not returned. Try again to recover the same draft.');
      await this.router.navigate([this.crmPath('/crm/email/create')], { queryParams: { draft } });
    } catch (error) {
      this.setStatus('error', errorMessage(error, 'Unable to reuse this cancelled email.'));
    } finally { this.draftActionBusy.set(false); }
  }
  scheduleEditable(row: Record<string, unknown>): boolean {
    return ['created', 'pending', 'scheduled', 'paused', 'needs_attention'].includes(stringValue(row['status_state'] || 'created'));
  }

  canDeleteRecord(row: Record<string, unknown>): boolean {
    if (row['automatic_event']) return false;
    if (this.activeTab() !== 'emailMarketing') return true;
    if (this.emailMarketingView() === 'drafts' || this.emailMarketingView() === 'sent') return false;
    return row['email_type'] === 'trigger' || (row['email_type'] === 'schedule' && this.scheduleEditable(row));
  }

  scheduleActionAllowed(row: Record<string, unknown>, action: string): boolean {
    return (!this.support || this.support.canSendEmail) && Array.isArray(row['lifecycle_actions']) &&
      row['lifecycle_actions'].includes(action);
  }

  async changeSchedule(row: Record<string, unknown>, action: 'pause' | 'resume' | 'send-now'): Promise<void> {
    if (this.scheduleActionBusy() || !this.scheduleActionAllowed(row, action)) return;
    const message = action === 'send-now'
      ? 'Send this scheduled email now? Its saved content will be sent to currently eligible supporters in the selected audience.'
      : action === 'pause' ? 'Pause this email? It will not start delivery while paused.'
      : 'Resume this email using its saved delivery time? If it is already due, delivery may start shortly.';
    if (!(await confirmAction(message, { cssClass: 'platform-dialog-accent-header' }))) return;
    const organization = this.organizationId();
    const id = this.recordId(row);
    if (!organization || !id) return;
    this.scheduleActionBusy.set(true);
    try {
      assertApiSuccess(await firstValueFrom(this.crm.updateEmailSchedule(organization, id, { lifecycle_action: action, schedule_notification: { lifecycle_revision: row['lifecycle_revision'] || undefined } })));
      this.load(action === 'send-now' ? 'Delivery requested. Do not send it again.' : action === 'pause' ? 'Email paused.' : 'Email resumed.');
    } catch (error) {
      this.setStatus('error', errorMessage(error, 'Unable to change this schedule. Refresh its status before trying again.'));
    } finally { this.scheduleActionBusy.set(false); }
  }
  editRecord(row: Record<string, unknown>): void {
    if (!this.canEditRecord(row)) return;
    if (this.activeTab() === 'emailMarketing' && (this.emailMarketingView() === 'drafts' || (this.catalogMode() && row['status_state'] === 'draft'))) {
      void this.router.navigate([this.crmPath('/crm/email/create')], { queryParams: { draftOrg: this.organizationId(), draft: row['draft_id'] } });
      return;
    }
    const route = this.editRoute(row);
    if (route.length) void this.router.navigate(route);
  }

  openChild(row: Record<string, unknown>, child: string): void {
    const contactId = crmId(row, 'contact_id', 'donor_contact_id', 'id');
    if (contactId) void this.router.navigate([this.crmPath('/crm/contacts'), contactId, child]);
  }

  async deleteRecord(row: Record<string, unknown>): Promise<void> {
    if (!this.canDeleteRecord(row)) return;
    if (this.deletingRecord()) return;
    const cancelling = this.activeTab() === 'emailMarketing' && row['email_type'] === 'schedule';
    if (!(await confirmAction(cancelling ? 'Cancel this scheduled email? It will not be sent if delivery has not already started.' : 'Delete this CRM record?', { cssClass: 'platform-dialog-accent-header' }))) return;
    const orgId = this.organizationId();
    if (!orgId) return this.setStatus('error', 'No organization context is available.');
    const tab = this.activeTab();
    const id = this.recordId(row);
    if (!id) return this.setStatus('error', 'Record id is missing.');

    const request =
      tab === 'contacts'
        ? this.crm.deleteContact(orgId, id)
        : tab === 'groups'
          ? this.crm.deleteGroup(orgId, id)
          : tab === 'emailMarketing'
            ? this.crm.deleteEmailSchedule(orgId, id)
            : tab === 'fromEmails'
              ? this.crm.deleteFromEmail(orgId, id)
              : tab === 'templates'
                ? this.crm.deleteEmailTemplate(orgId, id)
                : null;

    if (!request) return;
    this.deletingRecord.set(true);
    this.setStatus('info', cancelling ? 'Cancelling email…' : 'Deleting record…');
    request.subscribe({
      next: () => {
        this.deletingRecord.set(false);
        this.load(cancelling ? 'Email cancelled.' : 'Record deleted successfully.');
      },
      error: (error: unknown) => {
        this.deletingRecord.set(false);
        this.setStatus('error', errorMessage(error, 'Unable to delete CRM record.'));
      },
    });
  }

  async importContacts(file: File): Promise<void> {
    this.restoreImport();
    if (this.importing() || this.importPending()) return;
    const orgId = this.organizationId();
    if (!orgId) return this.setStatus('error', 'No organization context is available.');
    const uploadContext = this.importStorageKey;
    this.importing.set(true);
    try {
      if (!file.name.toLowerCase().endsWith('.csv'))
        throw new Error('Please select a CSV file to import contacts.');
      const content = await file.text();
      validateContactCsv(content);
      if (uploadContext !== this.importStorageKey || this.destroyed) return;
      const context = this.importStorageKey;
      this.storeImport({
        phase: 'uploading',
        filename: file.name,
        reference: '',
        started: Date.now(),
        message: 'Uploading your contact file…',
      });
      const session = this.sessions.session();
      const response = (await firstValueFrom(
        this.crm.importContacts(orgId, {
          account_id: orgId,
          ...(session?.accountType.toLowerCase().includes('staff')
            ? { owner_account_id: orgId }
            : {}),
          file_content: content,
        }),
      )) as {
        Url?: string;
        message?: string;
        status?: string;
        import_file_url?: string;
        errorMessage?: string;
      };
      if (context !== this.importStorageKey || this.destroyed) return;
      if (response?.errorMessage || response?.status === 'failed') {
        this.storeImport({
          ...this.importStatus()!,
          phase: 'failed',
          message:
            response.errorMessage ||
            response.message ||
            'The upload failed. Select the file to retry.',
        });
        return;
      }
      if (response?.Url) {
        const upload = await fetch(response.Url, {
          method: 'PUT',
          body: file,
          headers: { 'Content-Type': 'application/octet-stream' },
          credentials: 'omit',
        });
        if (!upload.ok)
          throw new Error(
            'Contacts were submitted, but the CSV upload failed. Refresh contacts before retrying.',
          );
      }
      this.storeImport({
        ...this.importStatus()!,
        phase: response?.import_file_url ? 'processing' : 'unknown',
        reference: response?.import_file_url ?? '',
        message:
          'Import started. Contacts are being processed. You can leave this page and return to check the result.',
      });
      if (!response?.import_file_url)
        this.importCheckError.set(
          'No import reference was returned. Check your account messages for the final result.',
        );
      void this.checkImport();
    } catch (error) {
      if (uploadContext !== this.importStorageKey || this.destroyed) return;
      if (this.importStatus()?.phase === 'uploading') {
        this.storeImport({
          ...this.importStatus()!,
          phase: 'unknown',
          message:
            'The upload could not be confirmed. Check account messages before retrying; it may have started.',
        });
      }
      this.setStatus('error', errorMessage(error, 'Unable to import contacts.'));
    } finally {
      this.importing.set(false);
    }
  }

  async exportContacts(): Promise<void> {
    if (this.exportingContacts()) return;
    if (this.support && !this.support.value.capabilities.sensitive) { this.setStatus('error', 'Export requires elevated CRM access.'); return; }
    if (this.support) {
      try {
        await firstValueFrom(this.supportService!.authorizeExport(this.support.organizationId));
        if (!this.support.available || this.destroyed) return;
      } catch { this.setStatus('error', 'Export authorization could not be recorded. Please retry.'); return; }
    }
    if (this.support) {
      void this.grid?.csvExport({ fileName: 'My_CRM_Contacts.csv', columns: CONTACT_EXPORT_COLUMNS as Column[] });
      return;
    }
    const organization = this.organizationId();
    const actor = this.sessions.session()?.accountId;
    const query = { ...this.contactQuery(), page_size: 100, cursor: '', sort: '' };
    const sort = this.contactSort(), direction = this.contactDirection();
    const cancel = this.exportCancel;
    this.exportingContacts.set(true);
    this.exportedContacts.set(0);
    const rows = new Map<string, Record<string, unknown>>();
    try {
      do {
        const page = await firstValueFrom(completeContactPage(query,
          values => this.crm.getContactPage(organization, values).pipe(timeout(15_000)))
          .pipe(filter(value => value.page_complete), take(1), takeUntil(cancel)));
        if (this.destroyed || !this.exportingContacts() || organization !== this.organizationId() || actor !== this.sessions.session()?.accountId) return;
        for (const row of page.items) {
          // Keep only CSV fields, not the full contact payload, during large exports.
          const projected: Record<string, unknown> = { contact_id: row['contact_id'], [sort]: row[sort] };
          for (const column of CONTACT_EXPORT_COLUMNS) projected[column.field!] = row[column.field!];
          rows.set(String(row['contact_id']), projected);
        }
        this.exportedContacts.set(rows.size);
        query.cursor = page.next_cursor;
      } while (query.cursor);
      const url = URL.createObjectURL(contactCsv([...rows.values()], sort, direction));
      const link = document.createElement('a');
      link.href = url; link.download = 'My_CRM_Contacts.csv'; link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1_000);
      this.setStatus('info', `Exported ${rows.size.toLocaleString()} contacts matching the current filters.`);
    } catch (error) {
      if (this.exportingContacts() && !this.destroyed) this.setStatus('error', errorMessage(error, 'Export failed. No partial file was downloaded. Please retry.'));
    } finally { this.exportingContacts.set(false); }
  }

  cancelContactExport(): void {
    this.exportingContacts.set(false);
    this.exportCancel.next(); this.exportCancel.complete(); this.exportCancel = new Subject<void>();
  }

  private contactQuery(): ContactPageQuery {
    return { page_size: this.contactPageSize(), cursor: this.contactCursor, search: this.contactSearch,
      group_ids: this.selectedGroups(), sort: this.contactSort(), direction: this.contactDirection() };
  }

  resetContactPage(size?: number): void {
    if (size !== undefined) this.contactPageSize.set(size);
    this.contactCursor = ''; this.contactNextCursor.set(''); this.contactPreviousCursors.set([]);
    this.grid?.clearSelection(); this.load();
  }

  contactPage(next: boolean): void {
    if (this.loadingRecords()) return;
    if (next) {
      if (!this.contactNextCursor()) return;
      this.contactPreviousCursors.update(values => [...values, this.contactCursor]);
      this.contactCursor = this.contactNextCursor();
    } else {
      const previous = [...this.contactPreviousCursors()];
      if (!previous.length) return;
      this.contactCursor = previous.pop()!; this.contactPreviousCursors.set(previous);
    }
    this.grid?.clearSelection(); this.load();
  }

  exportContactCell(event: ExcelQueryCellInfoEventArgs): void {
    if (event.column.field !== 'dob') return;
    const value = String(event.value ?? '');
    const date = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
    event.value =
      date && date[1] !== '0001' ? Number(date[2]) + '/' + Number(date[3]) + '/' + date[1] : '';
  }

  filterContactGroups(value: string[] | null): void {
    this.selectedGroups.set(value ?? []);
    this.grid?.clearSelection();
    this.resetContactPage();
  }

  async deleteSelectedContacts(): Promise<void> {
    if (this.deletingContacts()) return;
    const records = (this.grid?.getSelectedRecords() ?? []) as Record<string, unknown>[];
    const ids = records.map((row) => crmId(row, 'contact_id')).filter(Boolean);
    if (ids.length < 2)
      return this.setStatus('error', 'Please select at least two contacts to delete.');
    const orgId = this.organizationId();
    if (!orgId) return this.setStatus('error', 'No organization context is available.');
    this.deletingContacts.set(true);
    try {
      if (!(await confirmAction('Are you sure you want to delete selected contacts?', { cssClass: 'platform-dialog-accent-header' }))) return;
      await firstValueFrom(this.crm.deleteContacts(orgId, ids));
      this.grid?.clearSelection();
      if (this.activeTab() === 'contacts') this.load();
    } catch (error) {
      this.setStatus('error', errorMessage(error, 'Unable to delete selected contacts.'));
    } finally {
      this.deletingContacts.set(false);
    }
  }

  private loadAutomaticPage(organization: string) {
    return forkJoin({ schedules: this.crm.getEmailSchedules(organization), settings: this.crm.getEmailTriggers(organization) }).pipe(map(result => {
      const settings = objectFromApi<Record<string, unknown>>(assertApiSuccess(result.settings));
      const labels: Record<string, string> = { birthday: 'Birthday', anniversary: 'Anniversary', donation_lapsed: 'Lapsed donor' };
      const automatic = Object.entries(settings).filter(([key, value]) => typeof value === 'boolean' && (value || !!labels[key])).map(([key, value]) => ({
        email_type: 'trigger', automatic_event: key, notification_id: 'automatic:' + key,
        subject: labels[key] || key.replace(/_/g, ' '), status_state: value ? 'active' : 'paused',
        contact_group_names: 'Eligible supporters when the configured event occurs',
      }));
      return { email_schedules: [...arrayFromApi<CrmEmail>(result.schedules, 'email_schedules', 'schedules', 'notifications', 'emails'), ...automatic] };
    }));
  }
  private confirmAutomaticChange(message: string): Promise<boolean> { return confirmAction(message, { cssClass: 'platform-dialog-accent-header' }); }
  async changeAutomatic(row: Record<string, unknown>): Promise<void> {
    const event = stringValue(row['automatic_event']);
    if (!event || this.scheduleActionBusy() || (this.support && !this.support.canSendEmail)) return;
    const enable = row['status_state'] !== 'active';
    if (!await this.confirmAutomaticChange((enable ? 'Resume ' : 'Pause ') + stringValue(row['subject']) + ' automatic email? This does not send an immediate bulk email.')) return;
    const organization = this.organizationId(), actor = this.sessions.session()?.accountId || organization;
    this.scheduleActionBusy.set(true);
    try {
      const response = await firstValueFrom(this.crm.updateEmailTriggers(organization, {
        account_id: actor, owner_account_id: organization, email_triggers: { _change_event: event, _enabled: enable },
      }));
      assertApiSuccess(response);
      if (organization === this.organizationId() && !this.destroyed) this.load('Automatic email ' + (enable ? 'resumed.' : 'paused.'));
    } catch (error) { if (organization === this.organizationId()) this.setStatus('error', errorMessage(error, 'Unable to update automatic email.')); }
    finally { this.scheduleActionBusy.set(false); }
  }

  private load(completedMessage = '', refreshCatalog = false): void {
    clearTimeout(this.sentRefreshTimer);
    clearTimeout(this.communicationSearchTimer);
    this.recordsRequest?.unsubscribe();
    const orgId = this.organizationId();
    if (!orgId) {
      this.setStatus('error', 'No organization context is available.');
      return;
    }

    if (!refreshCatalog) {
      this.loadingRecords.set(true);
      this.setStatus('info', 'Loading CRM records…');
    }
    const tab = this.activeTab();
    const version = ++this.loadVersion;
    if (tab === 'contacts') {
      this.crm.getGroups(orgId).subscribe({
        next: (response) =>
          this.contactGroups.set([
            ...arrayFromApi<CrmGroup>(response, 'contactgroups', 'contact_groups', 'groups'),
          ]),
        error: (error) =>
          this.setStatus('error', errorMessage(error, 'Unable to load contact groups.')),
      });
    }
    const request =
      tab === 'contacts'
        ? this.support
          ? this.selectedGroups().length ? this.crm.getContactsFromGroups(orgId, this.selectedGroups()) : this.crm.getContacts(orgId)
          : completeContactPage(this.contactQuery(), query => this.crm.getContactPage(orgId, query).pipe(timeout(15_000)))
        : tab === 'groups'
          ? this.crm.getGroups(orgId)
          : tab === 'emailMarketing'
            ? refreshCatalog ? this.crm.sendEmail(orgId, { compose: this.communicationQuery() }) : this.loadEmailPage(orgId)
            : tab === 'fromEmails'
              ? this.crm.getFromEmails(orgId)
              : tab === 'templates'
                ? this.crm.getEmailTemplates(orgId)
                : this.crm.getContacts(orgId);

    const actorId = this.sessions.session()?.accountId;
    const current = () => !this.destroyed && version === this.loadVersion
      && orgId === this.organizationId() && actorId === this.sessions.session()?.accountId;
    this.recordsRequest = request.pipe(timeout(15_000)).subscribe({
      next: (response) => {
        if (!current()) return;
        if (tab === 'contacts' && !this.support) {
          const page = response as import('./crm-contact-paging').ContactPage;
          if (!page.page_complete) {
            this.setStatus('info', `Searching contacts… ${page.examined.toLocaleString()} checked. You can change the search or filters to cancel.`);
            return;
          }
          this.contactNextCursor.set(page.next_cursor || '');
        }
    if (tab === 'emailMarketing' && this.emailMarketingView() === 'drafts')
          this.draftNextCursor.set(stringValue(objectFromApi<Record<string, unknown>>(response)['next_cursor']));
        if (tab === 'emailMarketing' && this.catalogMode()) {
          const catalog = objectFromApi<Record<string, unknown>>(assertApiSuccess(response));
          this.communicationCounts.set((catalog['counts'] || {}) as Record<string, number>);
          this.communicationCountsComplete.set(catalog['counts_complete'] === true);
          this.communicationNextCursor.set(stringValue(catalog['next_cursor']));
        }
        const results = tab === 'contacts' && !this.support ? (response as import('./crm-contact-paging').ContactPage).items : this.rowsFor(tab, response);
        const rows =
          tab === 'contacts' && this.selectedGroups().length
            ? [...new Map(results.map((row) => [crmId(row, 'contact_id'), row])).values()]
            : results;
        this.rows.set(rows);
        this.loadingRecords.set(false);
        this.setStatus('info', completedMessage || (this.communicationIndexIncomplete() ? 'Loading email history… Your list will refresh automatically.' : rows.length ? '' : 'No records match this view. Try clearing filters or adding a record.'));
        this.refreshPendingSentEmail(rows, current);
        if (this.emailMarketingView() === 'drafts' && this.communicationIndexIncomplete())
          void this.syncCommunicationHistory();
      },
      error: (error: unknown) => {
        if (!current()) return;
        this.loadingRecords.set(false);
        this.setStatus('error', errorMessage(error, 'Unable to load CRM records. Reload this page to retry.'));
        this.refreshPendingSentEmail(refreshCatalog ? this.rows() : [], current);
      },
    });
  }

  private refreshPendingSentEmail(rows: readonly Record<string, unknown>[], current: () => boolean): void {
    if (this.activeTab() === 'emailMarketing' && this.emailMarketingView() === 'all' && this.catalogMode()) {
      const pending = this.pendingSentEmailId;
      const accepted = pending && rows.find(row => row['sent_email_id'] === pending);
      if (accepted && accepted['status_state'] !== 'processing') this.pendingSentEmailId = '';
      // A newly queued send can take a few seconds to appear in the catalog.
      const waiting = this.pendingSentEmailId && Date.now() < this.sentRefreshDeadline;
      if (waiting || rows.some(row => row['status_state'] === 'processing')) {
        this.sentRefreshTimer = setTimeout(() => {
          if (current() && this.activeTab() === 'emailMarketing' && this.emailMarketingView() === 'all')
            this.load('', true);
        }, waiting ? 3000 : 15000);
      }
      return;
    }
    if (!this.pendingSentEmailId || this.activeTab() !== 'emailMarketing'
      || this.emailMarketingView() !== 'sent') return;
    if (rows.some(row => row['sent_email_id'] === this.pendingSentEmailId)) {
      this.pendingSentEmailId = '';
      this.setStatus('info', 'Your email is now listed in Sent.');
      return;
    }
    if (Date.now() >= this.sentRefreshDeadline) {
      this.setStatus('info', 'Your email was queued, but its Sent record is not available yet. Check Sent again later; do not send it again.');
      return;
    }
    this.setStatus('info', 'Your email is queued. Sent will refresh automatically. You do not need to send it again.');
    this.sentRefreshTimer = setTimeout(() => {
      if (current()) this.load();
    }, 2_000);
  }

  private rowsFor(tab: CrmTab, response: unknown): readonly Record<string, unknown>[] {
    if (tab === 'groups')
      return arrayFromApi<CrmGroup>(
        response,
        'contactgroups',
        'contact_groups',
        'groups',
      ) as readonly Record<string, unknown>[];
    if (tab === 'emailMarketing' && this.catalogMode())
      return arrayFromApi<Record<string, unknown>>(response, 'communications').map(row => ({
        ...row,
        email_type: row['notification_id'] ? 'schedule' : 'ad-hoc',
        status_label: stringValue(row['status_state']).replaceAll('_', ' '),
        name: emailDisplayName(row['name'], row['subject']),
        updated_at: row['updated_at'] ? apiDate(row['updated_at']) : null,
        deliveryDateOnly: /^\d{4}-\d{2}-\d{2}$/.test(stringValue(row['delivery_at'])),
        delivery_at: row['delivery_at'] ? apiDate(/^\d{4}-\d{2}-\d{2}$/.test(stringValue(row['delivery_at']))
          ? row['delivery_at'] + 'T00:00:00Z' : row['delivery_at']) : null,
      }));
    if (tab === 'emailMarketing' && this.emailMarketingView() === 'drafts')
      return arrayFromApi<Record<string, unknown>>(response, 'drafts').map(row => ({ ...row, name: emailDisplayName(row['name'], row['subject']) }));
    if (tab === 'emailMarketing')
      return arrayFromApi<CrmEmail>(
        response,
        'email_schedules',
        'sent_emails',
        'schedules',
        'notifications',
        'emails',
      ).filter(email => this.emailMarketingView() === 'sent' || (this.emailMarketingView() === 'automatic' ? email.email_type === 'trigger' : email.email_type !== 'trigger')).map((email) => {
        const day = /^\d{4}-\d{2}-\d{2}$/.test(email.notify_date ?? '');
        return {
          ...email,
          notificationDay: day ? email.notify_date : undefined,
          notify_date: day ? apiDate(email.notify_date) : email.notify_date,
          name: emailDisplayName(Reflect.get(email, 'name'), email.subject),
          status_label: stringValue(email.status_state || email.status || (this.emailMarketingView() === 'sent' ? 'sent' : 'scheduled')).replaceAll('_', ' '),
          contact_group_names: email.contact_group_names ?? email.group_names?.join(', ') ?? '',
          recipient_count: email.recipient_count ?? email.sent_emails ?? 0,
        };
      });
    if (tab === 'fromEmails')
      return arrayFromApi<CrmFromEmail>(
        response,
        'email_addresses',
        'addresses',
        'emails',
      ).map((sender) => ({
        ...sender,
        from_name: [sender.first_name, sender.last_name]
          .map((name) => stringValue(name).trim())
          .filter(Boolean)
          .join(' '),
      }));
    if (tab === 'templates')
      return arrayFromApi<CrmTemplate>(response, 'email_templates', 'templates') as readonly Record<
        string,
        unknown
      >[];
    return arrayFromApi<Record<string, unknown>>(response, 'contacts', 'crm_contacts');
  }

  private editRoute(row: Record<string, unknown>): unknown[] {
    const tab = this.activeTab();
    const id = this.recordId(row);
    if (!id) return [];
    if (tab === 'contacts') return [this.crmPath('/crm/contacts/edit'), id];
    if (tab === 'groups') return [this.crmPath('/crm/contact-group/edit'), id];
    if (tab === 'emailMarketing')
      return [
        this.crmPath('/crm/email/edit'),
        id,
        stringValue(row['email_type']).trim(),
      ];
    if (tab === 'fromEmails') return [this.crmPath('/crm/email-marketing/from-emails/edit'), id];
    if (tab === 'templates') return [this.crmPath('/crm/email-templates/edit'), id];
    return [];
  }

  private recordId(row: Record<string, unknown>): string {
    if (this.activeTab() === 'fromEmails') {
      return crmId(row, 'email_address_id', 'address_id', 'id');
    }
    return crmId(
      row,
      'contact_id',
      'donor_contact_id',
      'contact_group_id',
      'notification_id',
      'address_id',
      'email_template_id',
      'emailtemplateid',
      'donor_pledge_id',
      'id',
    );
  }

  private organizationId(): string {
    const session = this.sessions.session();
    return stringValue((this.support ? this.support.organizationId : organizationIdFor(session)));
  }

  private setStatus(type: 'info' | 'error', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
  }
}
