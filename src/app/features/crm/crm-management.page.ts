import { CRM_SUPPORT_CONTEXT } from '../../core/auth/crm-support-context';
import { CrmSupportService } from '../operations/crm-support.service';
import { ManagementBannerComponent } from '../../shared/layout/management-banner.component';
import { CrmHistoryTabsComponent } from './crm-history-tabs.component';
import { CrmFeedbackComponent } from './crm-feedback.component';
import { environment } from '../../../environments/environment';
import { ContactImportStatus, completionForImport, importIsPending } from './crm-import-status';
import { stringValue } from '../../shared/forms/value-conversion';
import { CONTACT_GROUP_COLUMNS, GridColumn } from './crm-grid-columns';
import { searchGrid } from '../../shared/search/grid-search';
import { topLevelErrorMessage as errorMessage } from '../../core/api/api-error';
import { Location } from '@angular/common';
import { firstValueFrom } from 'rxjs';
import { MultiSelectModule, CheckBoxSelectionService } from '@syncfusion/ej2-angular-dropdowns';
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
  CrmEmail,
  CrmFromEmail,
  CrmGroup,
  CrmService,
  CrmTemplate,
  arrayFromApi,
  crmId,
} from './crm.service';

type CrmTab = 'contacts' | 'groups' | 'emailMarketing' | 'fromEmails' | 'templates' | 'pledges';
type EmailMarketingView = 'scheduled' | 'sent';

type CrmSection = 'contacts' | 'communications' | 'fundraising';
type CrmMenuItem = {
  readonly id: CrmTab;
  readonly label: string;
  readonly icon: string;
  readonly section: CrmSection;
};

@Component({
  selector: 'app-crm-management-page',
  imports: [ManagementBannerComponent,
    CrmHistoryTabsComponent,
    CrmFeedbackComponent,
    FilePickerComponent,
    MultiSelectModule,
    CrmGuideComponent,
    AccountWorkspaceHeaderComponent,
    TextBoxModule,
    ButtonModule,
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
  readonly defaultDateSort = computed(() => {
    const dateField =
      this.activeTab() === 'emailMarketing'
        ? this.emailMarketingView() === 'sent'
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
  readonly importing = signal(false);
  readonly importStatus = signal<ContactImportStatus | null>(null);
  readonly importPending = computed(() => importIsPending(this.importStatus()));
  readonly importCheckError = signal('');
  private importTimer?: ReturnType<typeof setInterval>;
  private importCheckRunning = false;
  private importContext = '';
  private destroyed = false;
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
    if (
      !(await confirmAction(
        'Have you checked account messages and confirmed the previous import has stopped? Retrying a running import can duplicate work.',
      ))
    )
      return;
    if (context !== this.importStorageKey) return;
    try {
      localStorage.removeItem(this.importStorageKey);
    } catch {
      /* In-memory state can still be cleared. */
    }
    this.importStatus.set(null);
    this.importCheckError.set('');
  }
  ngOnDestroy(): void {
    this.destroyed = true;
    clearInterval(this.importTimer);
  }
  async checkImport(): Promise<void> {
    const pending = this.importStatus();
    if (this.importCheckRunning || !importIsPending(pending) || !pending?.reference) return;
    const context = this.importStorageKey;
    this.importCheckRunning = true;
    try {
      const response = await firstValueFrom(this.crm.getImportMessages(this.organizationId()));
      if (
        this.destroyed ||
        context !== this.importStorageKey ||
        this.importStatus()?.reference !== pending.reference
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
      } else if (Date.now() - pending.started > 20 * 60_000) {
        this.storeImport({
          ...pending,
          phase: 'unknown',
          message:
            'Completion has not been confirmed. Check your account messages before retrying.',
        });
      }
    } catch {
      if (!this.destroyed && context === this.importStorageKey)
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
  readonly rows = signal<readonly Record<string, unknown>[]>([]);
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
      label: 'Email Template',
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

  readonly showChannelTabs = computed(() => {
    const tab = this.activeTab();
    if (tab === 'fromEmails') return true;
    const item = this.menu.find((m) => m.id === tab);
    return item?.section === 'communications';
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
              { field: 'contact_group_names', header: 'To', width: '180' },
              { field: 'subject', header: 'Subject', width: '260' },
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
      templates: 'Add Template',
      pledges: 'Add Pledge',
    }[this.activeTab()];
  }

  activeLabel(): string {
    return this.menu.find((item) => item.id === this.activeTab())?.label ?? 'CRM';
  }

  setTab(tab: CrmTab): void {
    this.activeTab.set(tab);
    if (tab === 'emailMarketing') this.emailMarketingView.set('scheduled');
    const tabUrls: Partial<Record<CrmTab, string>> = {
      contacts: this.crmPath('/crm/contacts'),
      groups: this.crmPath('/crm/contact-groups'),
      emailMarketing: this.crmPath('/crm/email-marketing'),
      templates: this.crmPath('/crm/email-templates'),
      fromEmails: this.crmPath('/crm/email-marketing/from-emails'),
    };
    const targetUrl = tabUrls[tab];
    if (targetUrl && this.router.url !== targetUrl && typeof this.location?.go === 'function') {
      this.location.go(targetUrl);
    }
    this.rows.set([]);
    this.load();
  }

  setEmailMarketingView(view: EmailMarketingView): void {
    this.emailMarketingView.set(view);
    this.rows.set([]);
    this.load();
  }

  selectChannel(event: SelectEventArgs): void {
    const routes = [this.crmPath('/crm/email-marketing'), this.crmPath('/crm/sms'), this.crmPath('/crm/socialplatforms')];
    const route = routes[event.selectedIndex ?? 0];
    if (route && route !== this.router.url) void this.router.navigateByUrl(route);
  }

  search(event: Event): void {
    searchGrid(event, this.grid);
  }

  goBack(): void {
    if (this.support) { void this.router.navigateByUrl('/operations/crm'); return; }
    if (this.activeTab() === 'contacts') this.location.back();
    else void this.router.navigateByUrl('/dashboard');
  }

  addRecord(): void {
    const tab = this.activeTab();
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

  editRecord(row: Record<string, unknown>): void {
    const route = this.editRoute(row);
    if (route.length) void this.router.navigate(route);
  }

  openChild(row: Record<string, unknown>, child: string): void {
    const contactId = crmId(row, 'contact_id', 'donor_contact_id', 'id');
    if (contactId) void this.router.navigate([this.crmPath('/crm/contacts'), contactId, child]);
  }

  async deleteRecord(row: Record<string, unknown>): Promise<void> {
    if (this.deletingRecord()) return;
    if (!(await confirmAction('Delete this CRM record?'))) return;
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
    this.setStatus('info', 'Deleting record…');
    request.subscribe({
      next: () => {
        this.deletingRecord.set(false);
        this.load('Record deleted successfully.');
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
    if (this.support && !this.support.value.capabilities.sensitive) { this.setStatus('error', 'Export requires elevated CRM support access.'); return; }
    if (this.support) {
      try {
        await firstValueFrom(this.supportService!.authorizeExport(this.support.organizationId));
        if (!this.support.available || this.destroyed) return;
      } catch { this.setStatus('error', 'Export authorization could not be recorded. Please retry.'); return; }
    }
    void this.grid?.csvExport({
      fileName: 'My_CRM_Contacts.csv',
      columns: CONTACT_EXPORT_COLUMNS as Column[],
    });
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
    this.load();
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
      if (!(await confirmAction('Are you sure you want to delete selected contacts?'))) return;
      await firstValueFrom(this.crm.deleteContacts(orgId, ids));
      this.grid?.clearSelection();
      if (this.activeTab() === 'contacts') this.load();
    } catch (error) {
      this.setStatus('error', errorMessage(error, 'Unable to delete selected contacts.'));
    } finally {
      this.deletingContacts.set(false);
    }
  }

  private load(completedMessage = ''): void {
    const orgId = this.organizationId();
    if (!orgId) {
      this.setStatus('error', 'No organization context is available.');
      return;
    }

    this.loadingRecords.set(true);
    this.setStatus('info', 'Loading CRM records…');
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
        ? this.selectedGroups().length
          ? this.crm.getContactsFromGroups(orgId, this.selectedGroups())
          : this.crm.getContacts(orgId)
        : tab === 'groups'
          ? this.crm.getGroups(orgId)
          : tab === 'emailMarketing'
            ? this.emailMarketingView() === 'sent'
              ? this.crm.getSentEmails(orgId)
              : this.crm.getEmailSchedules(orgId)
            : tab === 'fromEmails'
              ? this.crm.getFromEmails(orgId)
              : tab === 'templates'
                ? this.crm.getEmailTemplates(orgId)
                : this.crm.getContacts(orgId);

    request.subscribe({
      next: (response) => {
        if (version !== this.loadVersion) return;
        const results = this.rowsFor(tab, response);
        const rows =
          tab === 'contacts' && this.selectedGroups().length
            ? [...new Map(results.map((row) => [crmId(row, 'contact_id'), row])).values()]
            : results;
        this.rows.set(rows);
        this.loadingRecords.set(false);
        this.setStatus('info', completedMessage || (rows.length ? '' : 'No records match this view. Try clearing filters or adding a record.'));
      },
      error: (error: unknown) => {
        this.loadingRecords.set(false);
        this.setStatus('error', errorMessage(error, 'Unable to load CRM records. Reload this page to retry.'));
      },
    });
  }

  private rowsFor(tab: CrmTab, response: unknown): readonly Record<string, unknown>[] {
    if (tab === 'groups')
      return arrayFromApi<CrmGroup>(
        response,
        'contactgroups',
        'contact_groups',
        'groups',
      ) as readonly Record<string, unknown>[];
    if (tab === 'emailMarketing')
      return arrayFromApi<CrmEmail>(
        response,
        'email_schedules',
        'sent_emails',
        'schedules',
        'notifications',
        'emails',
      ).map((email) => {
        // A schedule date is a calendar day, not a UTC instant.
        const day = email.notify_date?.match(/^(\d{4})-(\d{2})-(\d{2})$/);
        return {
          ...email,
          notify_date: day ? new Date(Number(day[1]), Number(day[2]) - 1, Number(day[3])) : email.notify_date,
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
        stringValue(row['type'] ?? row['notification_type'] ?? 'schedule') || 'schedule',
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
