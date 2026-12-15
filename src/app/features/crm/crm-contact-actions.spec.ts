vi.mock('@syncfusion/ej2-angular-richtexteditor', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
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
    getContactsFromGroups: vi.fn(() => of([{ contact_id: 'one' }, { contact_id: 'one' }])),
    importContacts: vi.fn(() => of({ status: 'pending', import_file_url: 'https://files.example/import.csv' })),
    getImportMessages: vi.fn(() => of([])),
    deleteContacts: vi.fn(() => of({})),
    getFromEmails: vi.fn<() => Observable<unknown>>(() => of([])),
    deleteFromEmail: vi.fn(() => of({})),
  };
  let page: CrmManagementPage;
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [
      { provide: CrmService, useValue: crm },
      { provide: AuthSessionService, useValue: { session: () => ({ accountId: 'staff-1', accountType: 'staff', organizationId: 'org-1' }) } },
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
    crm.getContacts.mockReturnValueOnce(pending);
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
  it('refreshes contacts only after the matching final result arrives', async () => {
    await page.importContacts({ name: 'contacts.csv', text: async () => 'Email\na@example.org' } as File);
    await Promise.resolve();
    crm.getImportMessages.mockReturnValueOnce(of([{ subject: 'Your uploaded contacts file - success', message: 'Contact import: 1 created, 0 merged, 0 unchanged; 0 of 1 rows failed.\nImport file: https://files.example/import.csv' }] as never[]));
    await page.checkImport();
    expect(page.importStatus()?.phase).toBe('success');
    expect(page.importPending()).toBe(false);
    expect(crm.getContacts).toHaveBeenCalledWith('org-1');
  });
  it('filters across selected groups, deduplicates and restores all contacts on clear', () => {
    page.filterContactGroups(['group-1', 'group-2']);
    expect(crm.getContactsFromGroups).toHaveBeenCalledWith('org-1', ['group-1', 'group-2']);
    expect(page.rows()).toHaveLength(1);
    page.filterContactGroups(null);
    expect(crm.getContacts).toHaveBeenCalledWith('org-1');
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


