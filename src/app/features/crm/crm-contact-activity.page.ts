import { organizationDisplayZone } from '../../shared/ui/organization-display-zone';
import { organizationDateTime } from '../../shared/ui/organization-date';
import { appEnvironment } from '../../core/config/app-environment';
import { CRM_SUPPORT_CONTEXT } from '../../core/auth/crm-support-context';
import { CrmFeedbackComponent } from './crm-feedback.component';
import { stringValue } from '../../shared/forms/value-conversion';
import { CONTACT_GROUP_COLUMNS, GridColumn } from './crm-grid-columns';
import { searchGrid } from '../../shared/search/grid-search';
import { topLevelErrorMessage as errorMessage } from '../../core/api/api-error';
import { CrmGuideComponent } from './crm-guide.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { confirmAction } from '../../shared/ui/confirm-action';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';

import { Component, OnInit, ViewChild, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import {
  GridComponent,
  GridModule,
  PageService,
  SearchService,
  SortService,
} from '@syncfusion/ej2-angular-grids';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CrmService, arrayFromApi, crmId } from './crm.service';

type ActivityType = 'groups' | 'notes' | 'pledges' | 'documents' | 'payments';

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-crm-contact-activity-page',
  imports: [CrmFeedbackComponent,
    CrmGuideComponent,
    AccountWorkspaceHeaderComponent,
    TextBoxModule,
    ButtonModule,
    GridModule,
    RouterLink,
  ],
  providers: [PageService, SearchService, SortService],
  templateUrl: './crm-contact-activity.page.html',
  styleUrl: './crm-contact-activity.page.css',
})
export class CrmContactActivityPage implements OnInit {
  readonly support = inject(CRM_SUPPORT_CONTEXT, { optional: true });
  readonly crmPath = (path: string): string => this.support?.path(path) ?? path;

  readonly compareGridDates = compareGridDates;
  readonly defaultDateSort = computed(() => {
    const dateField = {
      groups: '',
      notes: 'create_date',
      documents: 'last_update',
      pledges: 'due_date',
      payments: 'date',
    }[this.activityType()];
    return {
      columns: dateField ? [{ field: dateField, direction: 'Descending' as const }] : [],
    };
  });
  @ViewChild('grid') private readonly grid?: GridComponent;

  private readonly sessions = inject(AuthSessionService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly crm = inject(CrmService);

  readonly activityType = signal<ActivityType>('notes');
  readonly rows = signal<readonly Record<string, unknown>[]>([]);
  readonly loadingRecords = signal(false);
  readonly deletingRecord = signal(false);
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error'>('info');
  readonly pageSettings = { pageSize: 20, pageSizes: [10, 20, 50] };
  readonly menu: readonly { id: ActivityType; label: string; icon: string }[] = [
    {
      id: 'groups',
      label: 'Contact Groups',
      icon: PLATFORM_ICONS.contactGroups,
    },
    {
      id: 'notes',
      label: 'Contact Notes',
      icon: PLATFORM_ICONS.contactNotes,
    },
    {
      id: 'pledges',
      label: 'Contact Pledges',
      icon: PLATFORM_ICONS.contactPledges,
    },
    {
      id: 'documents',
      label: 'Contact Documents',
      icon: PLATFORM_ICONS.contactDocuments,
    },
  ];

  private readonly profileZone = organizationDisplayZone(() => this.organizationId());
  readonly localTimestamp = (field: string, row: Record<string, unknown>) =>
    organizationDateTime(row[field], this.profileZone(), field === 'due_date');

  ngOnInit(): void {
    const type = this.route.snapshot.data['activityType'];
    if (isActivityType(type)) this.activityType.set(type);
    this.load();
  }

  title(): string {
    return {
      groups: 'Contact Groups',
      notes: 'Contact Notes',
      pledges: 'Contact Pledges',
      documents: 'Contact Documents',
      payments: 'Pledge Donation History',
    }[this.activityType()];
  }

  columns(): readonly GridColumn[] {
    switch (this.activityType()) {
      case 'groups':
        return CONTACT_GROUP_COLUMNS;
      case 'pledges':
        return [
          { field: 'campaign_name', header: 'Campaign', width: '190' },
          {
            field: 'pledge_amount',
            header: 'Pledge Amount',
            width: '130',
            type: 'number',
            format: 'C2',
          },
          {
            field: 'donation_amount',
            header: 'Donation Received',
            width: '150',
            type: 'number',
            format: 'C2',
          },
          {
            field: 'due_date',
            header: 'Due Date',
            width: '130',
            type: 'dateTime',
            format: 'MM/dd/yyyy',
          },
        ];
      case 'documents':
        return [
          { field: 'name', header: 'Name', width: '190' },
          { field: 'description', header: 'Description', width: '250' },
          {
            field: 'create_date',
            header: 'Created',
            width: '140',
            type: 'dateTime',
            format: 'MM/dd/yyyy hh:mm a',
          },
          {
            field: 'last_update',
            header: 'Modified',
            width: '140',
            type: 'dateTime',
            format: 'MM/dd/yyyy hh:mm a',
          },
        ];
      case 'payments':
        return [
          {
            field: 'date',
            header: 'Date',
            width: '140',
            type: 'dateTime',
            format: 'MM/dd/yyyy',
          },
          {
            field: 'amount',
            header: 'Pledge Amount',
            width: '140',
            type: 'number',
            format: 'C2',
          },
          {
            field: 'donation_amount',
            header: 'Donation Amount',
            width: '150',
            type: 'number',
            format: 'C2',
          },
          { field: 'status', header: 'Status', width: '130' },
        ];
      default:
        return [
          { field: 'title', header: 'Title', width: '190' },
          { field: 'note', header: 'Note', width: '300' },
          {
            field: 'create_date',
            header: 'Created',
            width: '150',
            type: 'dateTime',
            format: 'MM/dd/yyyy hh:mm a',
          },
        ];
    }
  }

  addLabel(): string {
    return {
      groups: 'Assign Group',
      notes: 'Add Note',
      pledges: 'Add Pledge',
      documents: 'Add Document',
      payments: 'Add Donation',
    }[this.activityType()];
  }

  canAdd(): boolean {
    return this.activityType() !== 'groups';
  }

  canEdit(): boolean {
    return this.activityType() !== 'groups' && this.activityType() !== 'payments';
  }

  search(event: Event): void {
    searchGrid(event, this.grid);
  }

  go(type: ActivityType): void {
    const contactId = this.contactId();
    const slug =
      type === 'groups'
        ? 'contact-groups'
        : type === 'notes'
          ? 'contact-notes'
          : type === 'pledges'
            ? 'contact-pledges'
            : 'contact-documents';
    void this.router.navigate([this.crmPath('/crm/contacts'), contactId, slug]);
  }

  addRecord(): void {
    const contactId = this.contactId();
    const type = this.activityType();
    const route =
      type === 'notes'
        ? [this.crmPath('/crm/contacts'), contactId, 'contact-note', 'add']
        : type === 'pledges'
          ? [this.crmPath('/crm/contacts'), contactId, 'contact-pledge', 'add']
          : type === 'documents'
            ? [this.crmPath('/crm/contacts'), contactId, 'contact-document', 'add']
            : type === 'payments'
              ? [
                  this.crmPath('/crm/contacts'),
                  contactId,
                  'contact-pledge',
                  'donate',
                  this.pledgeId(),
                  'pledge-donation',
                  'add',
                ]
              : [this.crmPath('/crm/contacts'), contactId, 'contact-groups'];
    void this.router.navigate(route);
  }

  editRecord(row: Record<string, unknown>): void {
    const contactId = this.contactId();
    const type = this.activityType();
    const id = crmId(
      row,
      'donor_contact_note_id',
      'donor_pledge_id',
      'donor_contact_document_id',
      'id',
    );
    if (!id) return this.setStatus('error', 'Record id is missing.');
    const route =
      type === 'notes'
        ? [this.crmPath('/crm/contacts'), contactId, 'contact-note', 'edit', id]
        : type === 'pledges'
          ? [this.crmPath('/crm/contacts'), contactId, 'contact-pledge', 'edit', id]
          : type === 'documents'
            ? [this.crmPath('/crm/contacts'), contactId, 'contact-document', 'edit', id]
            : [];
    if (route.length) void this.router.navigate(route);
  }

  openPayments(row: Record<string, unknown>): void {
    const pledgeId = crmId(row, 'donor_pledge_id', 'pledge_id', 'id');
    if (pledgeId)
      void this.router.navigate([
        this.crmPath('/crm/contacts'),
        this.contactId(),
        'contact-pledge',
        'donate',
        pledgeId,
      ]);
  }

  async deleteRecord(row: Record<string, unknown>): Promise<void> {
    if (this.deletingRecord()) return;
    if (!(await confirmAction('Delete this CRM record?', { cssClass: 'platform-dialog-accent-header' }))) return;
    const orgId = this.organizationId();
    const contactId = this.contactId();
    const type = this.activityType();
    const id = crmId(
      row,
      'donor_contact_note_id',
      'donor_pledge_id',
      'donor_contact_document_id',
      'id',
    );
    if (!orgId || !contactId || !id) return this.setStatus('error', 'Record id is missing.');
    const request =
      type === 'notes'
        ? this.crm.deleteNote(orgId, contactId, id)
        : type === 'pledges'
          ? this.crm.deletePledge(orgId, contactId, id)
          : type === 'documents'
            ? this.crm.deleteDocument(orgId, contactId, id)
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

  private load(completedMessage = ''): void {
    const orgId = this.organizationId();
    const contactId = this.contactId();
    const pledgeId = this.pledgeId();
    if (!orgId || !contactId)
      return this.setStatus('error', 'No organization or contact context is available.');
    this.loadingRecords.set(true);
    this.setStatus('info', 'Loading CRM records…');

    const type = this.activityType();
    const request =
      type === 'groups'
        ? this.crm.getContactGroups(orgId, contactId)
        : type === 'notes'
          ? this.crm.getNotes(orgId, contactId)
          : type === 'pledges'
            ? this.crm.getPledges(orgId, contactId)
            : type === 'documents'
              ? this.crm.getDocuments(orgId, contactId)
              : this.crm.getPledgePayments(orgId, contactId, pledgeId);

    request.subscribe({
      next: (response) => {
        const rows = arrayFromApi<Record<string, unknown>>(
          response,
          'groups',
          'notes',
          'pledges',
          'documents',
          'payments',
          'crm_contact_notes',
          'crm_contact_pledges',
          'crm_contact_documents',
        );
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

  organizationHomeUrl(): string {
    return `${appEnvironment.campaignSiteUrl}/campaign?organizationid=${encodeURIComponent(this.organizationId())}`;
  }
  private organizationId(): string {
    const session = this.sessions.session();
    return stringValue((this.support ? this.support.organizationId : organizationIdFor(session)));
  }

  contactId(): string {
    return this.route.snapshot.paramMap.get('contact_id') ?? '';
  }

  private pledgeId(): string {
    return this.route.snapshot.paramMap.get('donor_pledge_id') ?? '';
  }

  private setStatus(type: 'info' | 'error', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
  }
}

function isActivityType(value: unknown): value is ActivityType {
  return (
    value === 'groups' ||
    value === 'notes' ||
    value === 'pledges' ||
    value === 'documents' ||
    value === 'payments'
  );
}
