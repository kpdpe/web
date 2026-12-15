vi.mock('@syncfusion/ej2-angular-richtexteditor', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-charts', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
// Cover the underlying CommonJS import when shared workspace UI is loaded by the full suite.
vi.mock('@syncfusion/ej2-navigations', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-calendars', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, of, Subject } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CrmService } from './crm.service';
import { CrmManagementPage } from './crm-management.page';
vi.mock('@syncfusion/ej2-popups', () => ({ DialogUtility: { confirm: (options: { okButton: { click: () => void } }) => { queueMicrotask(options.okButton.click); return { hide: vi.fn(), destroy: vi.fn() }; } } }));

describe('CRM contact actions', () => {
  const crm = {
    getContacts: vi.fn(() => of([])), getGroups: vi.fn(() => of([])),
    getContactPage: vi.fn<(...args: unknown[]) => Observable<unknown>>(() => of({ items: [{ contact_id: 'one' }], page_complete: true, next_cursor: '', examined: 1 })),
    getContactsFromGroups: vi.fn(() => of([{ contact_id: 'one' }, { contact_id: 'one' }])),
    importContacts: vi.fn(() => of({ status: 'pending', import_file_url: 'https://files.example/import.csv' })),
    getImportMessages: vi.fn(() => of([])),
    deleteContacts: vi.fn(() => of({})),
    getFromEmails: vi.fn<() => Observable<unknown>>(() => of([])),
    deleteFromEmail: vi.fn(() => of({})),
  };
  let page: CrmManagementPage;
  let identity: { accountId: string; accountType: string; organizationId: string };
  beforeEach(() => {
    identity = { accountId: 'staff-1', accountType: 'staff', organizationId: 'org-1' };
    vi.clearAllMocks();
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [
      { provide: CrmService, useValue: crm },
      { provide: AuthSessionService, useValue: { session: () => identity } },
      { provide: Router, useValue: { url: '/crm/contacts', navigate: vi.fn() } },
      { provide: ActivatedRoute, useValue: { snapshot: { data: { crmTab: 'contacts' } } } },
      { provide: Location, useValue: { back: vi.fn() } },
    ] });
    page = TestBed.runInInjectionContext(() => new CrmManagementPage());
  });
  it('displays sender API fields for direct and enveloped list responses', () => {
    const senders = [
      {
        email_address_id: 'sender-1',
        email_address: 'sender@example.org',
        first_name: 'Ada',
        last_name: 'Lovelace',
        status_state: 'verified',
      },
      {
        email_address_id: 'sender-2',
        email_address: 'other@example.org',
        first_name: 'Grace',
        last_name: null,
        status_state: 'pending',
      },
    ];
    for (const response of [senders, { email_addresses: senders }]) {
      crm.getFromEmails.mockReturnValueOnce(of(response));
      page.setTab('fromEmails');
      expect(crm.getFromEmails).toHaveBeenCalledWith('org-1');
      expect(page.columns().map(column => page.rows()[0][column.field]))
        .toEqual(['sender@example.org', 'Ada Lovelace', 'verified']);
      expect(page.rows()[1]['from_name']).toBe('Grace');
      expect(page.rows()[0]['email_address_id']).toBe('sender-1');
    }
  });

  it.each(['trigger', 'schedule', ' trigger ', ' schedule '])('edits scheduled email using email_type %s', (emailType) => {
    page.activeTab.set('emailMarketing');
    const row = { notification_id: 'email-1', email_type: emailType, type: 'wrong', notification_type: 'wrong' };
    expect(page.canEditRecord(row)).toBe(true);
    page.editRecord(row);
    expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith([
      '/crm/email/edit', 'email-1', emailType.trim(),
    ]);
  });

  it.each(['ad-hoc', 'marketing', '', undefined, null])('blocks editing unsupported email_type %s', (emailType) => {
    page.activeTab.set('emailMarketing');
    const row = { notification_id: 'email-1', email_type: emailType, type: 'schedule', notification_type: 'trigger' };
    expect(page.canEditRecord(row)).toBe(false);
    page.editRecord(row);
    expect(TestBed.inject(Router).navigate).not.toHaveBeenCalled();
  });

  it('does not edit sent emails', () => {
    page.activeTab.set('emailMarketing');
    page.emailMarketingView.set('sent');
    const row = { notification_id: 'email-1', email_type: 'schedule' };
    expect(page.canEditRecord(row)).toBe(false);
    page.editRecord(row);
    expect(TestBed.inject(Router).navigate).not.toHaveBeenCalled();
  });

  it('opens the sender identified by email_address_id', () => {
    page.setTab('fromEmails');
    page.editRecord({ email_address_id: 'sender-1', id: 'unrelated-id' });
    expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith([
      '/crm/email-marketing/from-emails/edit', 'sender-1',
    ]);
  });

  it('deletes the confirmed sender in the staff organization and reloads the list', async () => {
    page.setTab('fromEmails');
    crm.getFromEmails.mockClear();
    await page.deleteRecord({ email_address_id: 'sender-1', id: 'unrelated-id' });
    expect(crm.deleteFromEmail).toHaveBeenCalledWith('org-1', 'sender-1');
    expect(crm.getFromEmails).toHaveBeenCalledWith('org-1');
    expect(page.statusMessage()).toBe('Record deleted successfully.');
  });

  it('imports in the staff organization context and waits for completion', async () => {
    const content = 'Email\na@example.org';
    await page.importContacts({ name: 'contacts.csv', text: async () => content } as File);
    expect(crm.importContacts).toHaveBeenCalledWith('org-1', { account_id: 'org-1', owner_account_id: 'org-1', file_content: content });
    expect(page.importStatus()?.phase).toBe('processing');
    expect(crm.getContacts).not.toHaveBeenCalled();
    expect(page.importing()).toBe(false);
  });
  it('keeps loading visible until contact retrieval finishes, including errors', () => {
    const pending = new Subject<never[]>();
    crm.getContactPage.mockReturnValueOnce(pending);
    page.filterContactGroups(null);
    expect(page.loadingRecords()).toBe(true);
    pending.error(new Error('Network unavailable'));
    expect(page.loadingRecords()).toBe(false);
    expect(page.statusType()).toBe('error');
    expect(page.statusMessage()).not.toBe('No records to display.');
  });
  it('rejects invalid files without submitting an empty import request', async () => {
    await page.importContacts({ name: 'contacts.txt' } as File);
    expect(crm.importContacts).not.toHaveBeenCalled();
    expect(page.statusType()).toBe('error');
  });
  it('blocks duplicate submissions while processing and preserves status on reopening', async () => {
    const file = { name: 'contacts.csv', text: async () => 'Email\na@example.org' } as File;
    await page.importContacts(file);
    await page.importContacts(file);
    expect(crm.importContacts).toHaveBeenCalledTimes(1);
    const reopened = TestBed.runInInjectionContext(() => new CrmManagementPage());
    await reopened.importContacts(file);
    expect(reopened.importPending()).toBe(true);
    expect(crm.importContacts).toHaveBeenCalledTimes(1);
  });
  const csv = { name: 'contacts.csv', text: async () => 'Email\na@example.org' } as File;
  it('rejects a staff import without an assigned organization', async () => {
    identity.organizationId = '';
    await page.importContacts(csv);
    expect(crm.importContacts).not.toHaveBeenCalled();
    expect(crm.getImportMessages).not.toHaveBeenCalled();
    expect(page.statusType()).toBe('error');
  });
  it.each([
    ['staff-2', 'org-1'],
    ['staff-1', 'org-2'],
    ['staff-2', 'org-2'],
  ])('isolates saved import tracking for %s in %s', async (accountId, organizationId) => {
    await page.importContacts(csv);
    await Promise.resolve();
    expect(crm.getImportMessages).toHaveBeenCalledWith('org-1');
    identity = { ...identity, accountId, organizationId };
    const other = TestBed.runInInjectionContext(() => new CrmManagementPage());
    const second = { name: 'second.csv', text: csv.text.bind(csv) } as File;
    await other.importContacts(second);
    await Promise.resolve();
    expect(crm.importContacts).toHaveBeenCalledTimes(2);
    expect(crm.importContacts).toHaveBeenLastCalledWith(organizationId,
      expect.objectContaining({ account_id: organizationId, owner_account_id: organizationId }));
    expect(crm.getImportMessages).toHaveBeenLastCalledWith(organizationId);
    expect(other.importStatus()?.filename).toBe('second.csv');
    identity = { accountType: 'staff', accountId: 'staff-1', organizationId: 'org-1' };
    const first = TestBed.runInInjectionContext(() => new CrmManagementPage());
    await first.importContacts(csv);
    expect(first.importStatus()?.filename).toBe('contacts.csv');
    expect(crm.importContacts).toHaveBeenCalledTimes(2);
  });
  it('discards a late receipt when staff organization changes during a poll', async () => {
    const pending = new Subject<never[]>();
    crm.getImportMessages.mockReturnValueOnce(pending);
    await page.importContacts(csv);
    identity.organizationId = 'org-2';
    pending.next([{ subject: 'Your uploaded contacts file - success',
      message_content: 'Completed\nImport file: https://files.example/import.csv' }] as never[]);
    await Promise.resolve();
    expect(crm.getContactPage).not.toHaveBeenCalled();
    expect(Object.keys(localStorage).some(key => key.endsWith(':org-2'))).toBe(false);
    expect(page.importStatus()?.phase).toBe('processing');
  });
  it('requires explicit recovery after a failed status check and never resubmits automatically', async () => {
    await page.importContacts(csv);
    await Promise.resolve();
    await page.allowImportRetry();
    expect(page.importStatus()?.phase).toBe('processing');
    page.importStatus.update(job => ({ ...job!, started: Date.now() - 120_000 }));
    const failed = new Subject<never[]>();
    failed.error(new Error('offline'));
    crm.getImportMessages.mockReturnValueOnce(failed);
    await page.checkImport();
    expect(page.importStatus()?.phase).toBe('unknown');
    expect(page.importCheckError()).toContain('Unable');
    await page.importContacts(csv);
    expect(crm.importContacts).toHaveBeenCalledTimes(1);
    await page.allowImportRetry();
    expect(page.importPending()).toBe(false);
    expect(crm.importContacts).toHaveBeenCalledTimes(1);
    await page.importContacts(csv);
    expect(crm.importContacts).toHaveBeenCalledTimes(2);
  });
  it('allows confirmed recovery of an interrupted upload after reopening', async () => {
    await page.importContacts(csv);
    await Promise.resolve();
    const key = Object.keys(localStorage).find(key => key.startsWith('crm-import:'))!;
    localStorage.setItem(key, JSON.stringify({ ...page.importStatus(), phase: 'uploading', reference: '' }));
    const reopened = TestBed.runInInjectionContext(() => new CrmManagementPage());
    await reopened.importContacts(csv);
    expect(reopened.importStatus()?.phase).toBe('unknown');
    await reopened.allowImportRetry();
    expect(localStorage.getItem(key)).toBeNull();
    expect(reopened.importPending()).toBe(false);
    expect(crm.importContacts).toHaveBeenCalledTimes(1);
  });
  it('accepts an exact late receipt while recovery is available', async () => {
    await page.importContacts(csv);
    await Promise.resolve();
    page.importStatus.update(job => ({ ...job!, started: Date.now() - 120_000 }));
    await page.checkImport();
    expect(page.importStatus()?.phase).toBe('unknown');
    crm.getImportMessages.mockReturnValueOnce(of([{ subject: 'Your uploaded contacts file - success',
      message_content: 'Completed\nImport file: https://files.example/import.csv' }] as never[]));
    await page.checkImport();
    expect(page.importStatus()?.phase).toBe('success');
    expect(page.importPending()).toBe(false);
  });
  it('refreshes contacts only after the matching final result arrives', async () => {
    await page.importContacts({ name: 'contacts.csv', text: async () => 'Email\na@example.org' } as File);
    await Promise.resolve();
    crm.getImportMessages.mockReturnValueOnce(of([{ subject: 'Your uploaded contacts file - success', message: 'Contact import: 1 created, 0 merged, 0 unchanged; 0 of 1 rows failed.\nImport file: https://files.example/import.csv' }] as never[]));
    await page.checkImport();
    expect(page.importStatus()?.phase).toBe('success');
    expect(page.importPending()).toBe(false);
    expect(crm.getContactPage).toHaveBeenCalledWith('org-1', expect.objectContaining({ page_size: 20 }));
  });
  it('filters across selected groups, deduplicates and restores all contacts on clear', () => {
    page.filterContactGroups(['group-1', 'group-2']);
    expect(crm.getContactPage).toHaveBeenCalledWith('org-1', expect.objectContaining({ group_ids: ['group-1', 'group-2'] }));
    expect(page.rows()).toHaveLength(1);
    page.filterContactGroups(null);
    expect(crm.getContactPage).toHaveBeenCalledWith('org-1', expect.objectContaining({ group_ids: [], cursor: '' }));
  });
  it('navigates next and previous pages and resets the cursor for filters and sorting', () => {
    crm.getContactPage.mockReturnValueOnce(of({ items: [{ contact_id: 'one' }], page_complete: true, next_cursor: 'page-2', examined: 20 }));
    page.resetContactPage();
    page.contactPage(true);
    expect(crm.getContactPage).toHaveBeenLastCalledWith('org-1', expect.objectContaining({ cursor: 'page-2' }));
    page.contactPage(false);
    expect(crm.getContactPage).toHaveBeenLastCalledWith('org-1', expect.objectContaining({ cursor: '' }));
    const event = { requestType: 'sorting', columnName: 'email', direction: 'Descending', cancel: false };
    page.communicationGridAction(event);
    expect(event.cancel).toBe(true);
    expect(crm.getContactPage).toHaveBeenLastCalledWith('org-1', expect.objectContaining({ sort: 'email', direction: 'descending', cursor: '' }));
    page.resetContactPage(50);
    expect(crm.getContactPage).toHaveBeenLastCalledWith('org-1', expect.objectContaining({ page_size: 50, cursor: '' }));
  });
  it('exports every matching page rather than the visible grid rows', async () => {
    page.selectedGroups.set(['group-a']);
    page.rows.set([{ contact_id: 'visible-only' }]);
    crm.getContactPage.mockReturnValueOnce(of({ items: [{ contact_id: 'a', email: 'a@example.org' }], page_complete: true, next_cursor: 'export-2', examined: 1 }))
      .mockReturnValueOnce(of({ items: [{ contact_id: 'b', email: 'b@example.org' }], page_complete: true, next_cursor: '', examined: 1 }));
    const create = vi.fn(() => 'blob:test');
    Object.defineProperty(URL, 'createObjectURL', { configurable: true, value: create });
    Object.defineProperty(URL, 'revokeObjectURL', { configurable: true, value: vi.fn() });
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    await page.exportContacts();
    expect(crm.getContactPage).toHaveBeenNthCalledWith(1, 'org-1', expect.objectContaining({ page_size: 100, group_ids: ['group-a'], cursor: '' }));
    expect(crm.getContactPage).toHaveBeenNthCalledWith(2, 'org-1', expect.objectContaining({ cursor: 'export-2' }));
    expect(page.exportedContacts()).toBe(2);
    expect(create).toHaveBeenCalledOnce();
    expect(click).toHaveBeenCalledOnce();
    click.mockRestore();
  });
  it('cancels an export without downloading a partial file', async () => {
    const pending = new Subject<unknown>();
    crm.getContactPage.mockReturnValueOnce(pending);
    const create = vi.fn();
    Object.defineProperty(URL, 'createObjectURL', { configurable: true, value: create });
    const exporting = page.exportContacts();
    expect(page.exportingContacts()).toBe(true);
    page.cancelContactExport();
    await exporting;
    expect(pending.observed).toBe(false);
    expect(create).not.toHaveBeenCalled();
    expect(page.exportingContacts()).toBe(false);
  });
  it('requires two selected contacts and sends their IDs in a single deletion', async () => {
    const grid = { getSelectedRecords: vi.fn(() => [{ contact_id: 'one' }]), clearSelection: vi.fn() };
    Object.assign(page, { grid });
    await page.deleteSelectedContacts();
    expect(crm.deleteContacts).not.toHaveBeenCalled();
    grid.getSelectedRecords.mockReturnValue([{ contact_id: 'one' }, { contact_id: 'two' }]);
    await page.deleteSelectedContacts();
    expect(crm.deleteContacts).toHaveBeenCalledWith('org-1', ['one', 'two']);
    expect(grid.clearSelection).toHaveBeenCalled();
  });
});


