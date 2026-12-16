import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { Subject, of, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
import { CrmService } from '../../features/crm/crm.service';
import { EmailTemplateLibraryComponent } from './email-template-library.component';

describe('email template library', () => {
  const crm = { deleteEmailTemplate: vi.fn(() => of({ success: true })), getEmailTemplate: vi.fn(), updateEmailTemplate: vi.fn(() => of({})), previewEmailTemplateHtml: vi.fn(), saveEmailTemplate: vi.fn(() => of({})) };
  const root = { email_template_id: 'root', organization_id: 'org-a', name: 'Appeal', editor_json: '{}', editor_status: 'draft', editor_revision: 5, editor_published_version: 2 };
  let library: EmailTemplateLibraryComponent;
  beforeEach(() => {
    vi.clearAllMocks(); TestBed.resetTestingModule();
    TestBed.configureTestingModule({ providers: [{ provide: CrmService, useValue: crm }, { provide: Router, useValue: { navigate: vi.fn() } }] });
    library = TestBed.runInInjectionContext(() => new EmailTemplateLibraryComponent());
    library.organizationId = 'org-a';
    library.unifiedLibrary = false; // Explicit legacy-mode coverage below.
  });
  it('offers HTML import only in an enabled Designed Templates picker', () => {
    library.unifiedLibrary = true;
    library.selectionMode = true;
    library.ngOnChanges();
    expect(library.showHtmlImport).toBe(false);
    library.canImportHtml = true;
    expect(library.showHtmlImport).toBe(true);
    library.selectTab('Classic Templates');
    expect(library.showHtmlImport).toBe(false);
    library.selectTab('My Templates');
    expect(library.showHtmlImport).toBe(false);
    library.selectTab('Designed Templates');
    library.selectionMode = false;
    expect(library.showHtmlImport).toBe(false);
  });
  it('uses only the marketing adapter and refuses every CRM mutation', async () => {
    library.context = 'PLATFORM_MARKETING';
    library.organizationId = 'platform-marketing';
    library.selectionMode = true;
    library.unifiedLibrary = true;
    const row = { context: 'PLATFORM_MARKETING', email_template_id: 'default-0', visibility: 'system', name: 'Marketing' };
    library.templates = [row, root];
    library.ngOnChanges();
    expect(library.visible).toEqual([row]);
    library.previewProvider = vi.fn().mockResolvedValue('<p>Marketing preview</p>');
    await library.preview(row);
    expect(library.previewHtml).toBe('<p>Marketing preview</p>');
    await library.duplicate(row);
    await library.lifecycle(row, 'publish');
    library.historyRow = root; library.historyMaximum = 2;
    await library.loadHistory();
    expect(crm.getEmailTemplate).not.toHaveBeenCalled();
    expect(crm.previewEmailTemplateHtml).not.toHaveBeenCalled();
    expect(crm.saveEmailTemplate).not.toHaveBeenCalled();
    expect(crm.updateEmailTemplate).not.toHaveBeenCalled();
    library.ngOnDestroy();
  });
  it('opens the send picker on Designed with four lightweight cards and no eager preview requests', () => {
    library.unifiedLibrary = true; library.selectionMode = true;
    library.templates = Array.from({ length: 9 }, (_, i) => ({ email_template_id: 'design-' + i, name: 'Design ' + i,
      template_kind: 'design', organization_id: '00000000-0000-0000-0000-000000000000', editor_category: i < 3 ? 'appeal' : 'newsletter' }));
    library.ngOnChanges();
    expect(library.templateTab).toBe('Designed Templates');
    expect(library.displayed).toHaveLength(4);
    expect(crm.getEmailTemplate).not.toHaveBeenCalled();
    expect(crm.previewEmailTemplateHtml).not.toHaveBeenCalled();
    library.browseMore(); expect(library.displayed).toHaveLength(9);
    library.changeCategory('appeal'); expect(library.displayed).toHaveLength(3);
    library.ngOnDestroy();
  });
  it('debounces picker search and rejects foreign, deleted, and archived selections', async () => {
    library.unifiedLibrary = true; library.selectionMode = true;
    const own = { email_template_id: 'own', organization_id: 'org-a', name: 'Newsletter', template_kind: 'composed' };
    library.templates = [own]; library.ngOnChanges(); library.selectTab('My Templates');
    library.searchTemplates('news'); expect(library.search).toBe('');
    await new Promise(resolve => setTimeout(resolve, 230)); expect(library.visible).toHaveLength(1);
    const selected = vi.spyOn(library.templateSelected, 'emit');
    for (const invalid of [{...own, organization_id:'org-b'}, {...own, is_deleted:true}, {...own, editor_status:'archived'}]) library.selectForEmail(invalid);
    expect(selected).not.toHaveBeenCalled();
    library.selectForEmail(own); expect(selected).toHaveBeenCalledWith(own);
    expect(crm.saveEmailTemplate).not.toHaveBeenCalled(); library.ngOnDestroy();
  });
  it('labels imported artifacts independently of category and preserves converted visual imports', () => {
    expect(library.formatLabel({ html_document_key: 'artifact', editor_category: 'newsletter' })).toBe('Imported HTML');
    expect(library.formatLabel({ import_source: 'html_upload' })).toBe('Imported HTML');
    expect(library.formatLabel({ import_source: 'html_upload', editor_json: '{}' })).toBe('Designed Template');
    expect(library.formatLabel({ editor_category: 'newsletter' })).toBe('Classic Template');
  });
  it('opens each preview at desktop size without changing its saved HTML', async () => {
    library.previewDevice = 'mobile';
    const html = '<h1>Imported preview</h1>';
    await library.preview({ ...root, editor_json: '', import_source: 'html_upload', message: html });
    expect(library.previewDevice).toBe('desktop');
    expect(library.previewHtml).toBe(html);
    library.previewDevice = 'mobile';
    expect(library.previewHtml).toBe(html);
    expect(crm.saveEmailTemplate).not.toHaveBeenCalled();
    expect(crm.updateEmailTemplate).not.toHaveBeenCalled();
  });
  it('defaults to the shared library for every account context', () => {
    const shared = TestBed.runInInjectionContext(() => new EmailTemplateLibraryComponent());
    expect(shared.unifiedLibrary).toBe(true);
  });
  it('opens communication preparation with the source ID without changing the reusable template', () => {
    library.canCreateCommunication = true;
    library.path = path => '/support' + path;
    library.createCommunication(root);
    expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(['/support/crm/email/create'], { queryParams: { template: 'root' } });
    expect(crm.saveEmailTemplate).not.toHaveBeenCalled();
    expect(crm.updateEmailTemplate).not.toHaveBeenCalled();
  });
  it('rejects unauthorized, archived and unavailable communication sources', () => {
    library.createCommunication(root);
    library.canCreateCommunication = true;
    library.createCommunication({ ...root, organization_id: 'org-b' });
    library.createCommunication({ ...root, editor_status: 'archived' });
    library.createCommunication({ ...root, is_deleted: true });
    library.loading = true;
    library.createCommunication(root);
    expect(TestBed.inject(Router).navigate).not.toHaveBeenCalled();
  });
  it('copies a shared design into the current organization and opens the editable copy', async () => {
    const design = { ...root, organization_id: '00000000-0000-0000-0000-000000000000', template_kind: 'design' };
    crm.saveEmailTemplate.mockReturnValueOnce(of({ email_template_id: 'new-copy' }));
    library.path = path => '/support' + path;
    await library.useTemplate(design);
    expect(crm.saveEmailTemplate).toHaveBeenCalledWith('org-a', { name: 'Appeal (copy)', duplicate_from_id: 'root' });
    expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(['/support/crm/email-templates/edit', 'new-copy']);
  });
  it('copies shared classic templates into an editable organization record', async () => {
    const classic = { ...root, editor_json: '', organization_id: '00000000-0000-0000-0000-000000000000', template_kind: 'content' };
    crm.saveEmailTemplate.mockReturnValueOnce(of({ email_template_id: 'classic-copy' }));
    await library.useTemplate(classic);
    expect(crm.saveEmailTemplate).toHaveBeenCalledWith('org-a', { name: 'Appeal (copy)', duplicate_from_id: 'root' });
    expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(['/crm/email-templates/edit', 'classic-copy']);
  });
  it('does not copy shared designs for read-only users or accept foreign templates', async () => {
    library.canManage = false;
    await library.useTemplate({ ...root, organization_id: '00000000-0000-0000-0000-000000000000', template_kind: 'design' });
    library.canManage = true;
    await library.useTemplate({ ...root, organization_id: 'other-org', template_kind: 'design' });
    expect(crm.saveEmailTemplate).not.toHaveBeenCalled();
  });
  it('edits shared originals in the authorized shared scope without creating copies', async () => {
    library.organizationId = '00000000-0000-0000-0000-000000000000';
    library.path = path => '/operations' + path;
    const shared = { ...root, organization_id: library.organizationId, template_kind: 'content', editor_json: '' };
    expect(library.sharedStarter(shared)).toBe(false);
    library.edit(shared);
    expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(['/operations/crm/email-templates/edit', 'root']);
    library.unifiedLibrary = true;
    library.requestRemove(shared);
    expect(library.removeRow).toBeNull();
    await library.useTemplate(shared);
    expect(crm.saveEmailTemplate).not.toHaveBeenCalled();
    vi.mocked(TestBed.inject(Router).navigate).mockClear();
    library.canManage = false;
    library.edit(shared);
    expect(TestBed.inject(Router).navigate).not.toHaveBeenCalled();
  });
  it('renders a lightweight system design despite whitespace import metadata', async () => {
    library.unifiedLibrary = true;
    library.selectionMode = true;
    const design = { email_template_id: 'email-design-NEWS-03-dev', organization_id: '00000000-0000-0000-0000-000000000000',
      template_kind: 'design', editor_source: 'system-design', editor_revision: 2,
      editor_json: null, import_source: ' ', html_document_key: ' ', message: ' ' };
    crm.previewEmailTemplateHtml.mockReturnValueOnce(of({ template_html: '<h1>Community Bulletin</h1><div>[SIGNATURE]</div>',
      action_html: '', status: 'success', code: 200, data: null, success: true }));
    await library.preview(design);
    expect(crm.getEmailTemplate).not.toHaveBeenCalled();
    expect(crm.previewEmailTemplateHtml).toHaveBeenCalledWith('org-a', expect.objectContaining({ design_preview_id: design.email_template_id }));
    expect(library.previewVisible).toBe(true);
    expect(library.previewHtml).toContain('Community Bulletin');
    expect(library.previewHtml).not.toContain('[SIGNATURE]');
    expect(library.error).toBe('');
  });
  it('hydrates summary rows before previewing stored imported HTML and reuses the result', async () => {
    library.unifiedLibrary = true;
    library.organizationId = '00000000-0000-0000-0000-000000000000';
    const summary = { email_template_id: 'imported', organization_id: library.organizationId, name: 'Imported', message: '' };
    crm.getEmailTemplate.mockReturnValue(of({ ...summary, import_source: 'html_upload', message: '<h1>Saved HTML marker</h1>' }));
    library.templates = [summary]; library.ngOnChanges();
    await library.preview(summary);
    expect(library.previewHtml).toContain('Saved HTML marker');
    expect(crm.getEmailTemplate).toHaveBeenCalledExactlyOnceWith(library.organizationId, 'imported');
    expect(crm.previewEmailTemplateHtml).not.toHaveBeenCalled();
    library.ngOnDestroy();
  });
  it('does not cache empty imported previews and retries the saved detail', async () => {
    library.unifiedLibrary = true;
    const summary = { ...root, editor_json: '', import_source: 'html_upload', message: '' };
    crm.getEmailTemplate.mockReturnValueOnce(of({ ...summary })).mockReturnValueOnce(of({ ...summary, message: '<p>Recovered HTML</p>' }));
    await library.preview(summary);
    expect(library.previewVisible).toBe(false);
    expect(library.error).toContain('no preview content');
    await library.preview(summary);
    expect(library.previewHtml).toContain('Recovered HTML');
    expect(crm.getEmailTemplate).toHaveBeenCalledTimes(2);
  });
  it('ignores a delayed imported preview after switching organizations', async () => {
    const response = new Subject<unknown>();
    crm.getEmailTemplate.mockReturnValue(response);
    const summary = { ...root, editor_json: '', import_source: 'html_upload', message: '' };
    const loading = library.preview(summary);
    library.organizationId = 'other-org';
    response.next({ ...summary, message: '<p>Prior organization</p>' }); response.complete();
    await loading;
    expect(library.previewVisible).toBe(false);
    expect(library.previewHtml).toBe('');
  });
  it('keeps visual and classic templates together and filters by format', () => {
    library.templates = [root, { ...root, email_template_id: 'classic', editor_json: '', editor_status: 'published' }];
    expect(library.visible).toHaveLength(2);
    expect(library.format(library.templates[1])).toBe('Classic');
    library.formatFilter = 'Visual'; expect(library.visible.map(row => library.id(row))).toEqual(['root']);
    library.formatFilter = 'All formats';
    expect(library.visible).toHaveLength(2);
  });
  it('emits creation modes only for users who can manage templates', () => {
    const choice = vi.spyOn(library.creationSelected, 'emit');
    library.canManage = false; library.chooseCreation('visual'); expect(choice).not.toHaveBeenCalled();
    library.canManage = true; library.chooseCreation('classic'); expect(choice).toHaveBeenCalledWith('classic');
    library.chooseCreation('ai'); expect(choice).toHaveBeenCalledWith('ai');
  });
  it('allows operator creation while retaining removal and archive restrictions', async () => {
    library.unifiedLibrary = true;
    library.canManage = true;
    library.canRemove = false;
    const choice = vi.spyOn(library.creationSelected, 'emit');
    library.chooseCreation('visual');
    library.chooseCreation('ai');
    expect(choice).toHaveBeenCalledWith('visual');
    expect(choice).toHaveBeenCalledWith('ai');
    library.requestRemove(root);
    expect(library.removeRow).toBeNull();
    library.removeRow = root;
    await library.remove();
    await library.lifecycle(root, 'archive');
    expect(crm.updateEmailTemplate).not.toHaveBeenCalled();
  });
  it('filters owned templates, archives and search text', () => {
    library.templates = [root, { ...root, email_template_id: 'archived', editor_status: 'archived' }, { ...root, email_template_id: 'global', organization_id: 'platform' }];
    expect(library.visible.map(row => library.id(row))).toEqual(['root']);
    library.filter = 'Archived'; expect(library.visible.map(row => library.id(row))).toEqual(['archived']);
    library.search = 'unmatched'; expect(library.visible).toHaveLength(0);
  });
  it('views the immutable saved body without refreshing resource data', async () => {
    crm.getEmailTemplate.mockReturnValue(of({ editor_parent_id: 'root', editor_published_version: 2, message: '<p>Published amount: 100</p>' }));
    library.historyRow = root; library.historyMaximum = 2; library.historyVersion = 2;
    await library.loadHistory();
    expect(crm.getEmailTemplate).toHaveBeenCalledWith('org-a', 'email-version:root:2');
    expect(library.historyHtml).toContain('Published amount: 100');
    expect(crm.previewEmailTemplateHtml).not.toHaveBeenCalled();
  });
  it('shows saved inline action properties without activating links', async () => {
    crm.getEmailTemplate.mockReturnValue(of({ editor_parent_id: 'root', editor_published_version: 2, message: '<table><tr><td>[EMAIL_ACTION_0]</td></tr></table>', action_section: { actions: [{ name: '<Donation>', description: 'Support our work', action_label: 'Give', action_url: 'https://example.org/tracked' }] } }));
    library.historyRow = root; library.historyMaximum = 2; library.historyVersion = 2;
    await library.loadHistory();
    expect(library.historyHtml).toContain('&lt;Donation&gt;');
    expect(library.historyHtml).toContain('Support our work');
    expect(library.historyHtml).not.toContain('href=');
    expect(library.historyHtml).not.toContain('[EMAIL_ACTION_');
    expect(crm.previewEmailTemplateHtml).not.toHaveBeenCalled();
  });
  it('discards history responses after an organization change', async () => {
    const response = new Subject<unknown>(); crm.getEmailTemplate.mockReturnValue(response);
    library.historyRow = root; library.historyMaximum = 2; library.historyVersion = 2;
    const loading = library.loadHistory(); library.organizationId = 'org-b';
    response.next({ message: 'Organization A content' }); response.complete(); await loading;
    expect(library.historySnapshot).toBeNull(); expect(library.historyHtml).toBe('');
  });
  it('prevents management actions for read-only users and global originals', async () => {
    library.canManage = false; await library.lifecycle(root, 'archive'); await library.duplicate(root);
    expect(crm.updateEmailTemplate).not.toHaveBeenCalled(); expect(crm.saveEmailTemplate).not.toHaveBeenCalled();
    library.canManage = true; await library.lifecycle({ ...root, organization_id: 'platform' }, 'archive');
    expect(crm.updateEmailTemplate).not.toHaveBeenCalled();
  });
});

describe('Shared nonprofit, platform and CRM Support library boundaries', () => {
  const master = '00000000-0000-0000-0000-000000000000';
  const owned = { email_template_id: 'owned', organization_id: 'org-a', name: 'Donor thanks', description: 'A gratitude note', editor_category: 'thank-you', template_kind: 'content', editor_status: 'draft' };
  const crm = { updateEmailTemplate: vi.fn(), previewEmailTemplateHtml: vi.fn() };
  let library: EmailTemplateLibraryComponent;
  beforeEach(() => {
    vi.resetAllMocks(); TestBed.resetTestingModule();
    TestBed.configureTestingModule({ providers: [{ provide: CrmService, useValue: crm }, { provide: Router, useValue: { navigate: vi.fn() } }] });
    library = TestBed.runInInjectionContext(() => new EmailTemplateLibraryComponent());
    library.organizationId = 'org-a';
    library.unifiedLibrary = true;
    library.templates = [owned,
      { ...owned, email_template_id: 'design', organization_id: master, template_kind: 'design' },
      { ...owned, email_template_id: 'foreign', organization_id: 'org-b' },
      { ...owned, email_template_id: 'archived', editor_status: 'archived' }];
  });
  it('shows only shared platform originals in Classic Templates and keeps owned copies in My Templates', () => {
    library.templates = [owned, { ...owned, email_template_id: 'shared-classic', organization_id: master }, { ...owned, email_template_id: 'foreign', organization_id: 'org-b' }];
    library.selectTab('Classic Templates');
    expect(library.visible.map(row => library.id(row))).toEqual(['shared-classic']);
    library.selectTab('My Templates');
    expect(library.visible.map(row => library.id(row))).toEqual(['owned']);
  });
  it('shows only shared designs in Designed Templates and keeps organization designs in My Templates', () => {
    library.templates = [{ ...owned, template_kind: 'composed' }, { ...owned, email_template_id: 'shared-design', organization_id: master, template_kind: 'design' }];
    library.selectTab('Designed Templates');
    expect(library.visible.map(row => library.id(row))).toEqual(['shared-design']);
    library.selectTab('My Templates');
    expect(library.visible.map(row => library.id(row))).toEqual(['owned']);
  });
  it('uses tabs as the only filters, preserving search and excluding foreign/private rows', () => {
    library.filter = 'Archived'; library.formatFilter = 'Visual';
    expect(library.visible.map(row => library.id(row))).toEqual(['owned']);
    library.search = 'gratitude'; library.selectTab('Designed Templates');
    expect(library.search).toBe('gratitude');
    expect(library.visible.map(row => library.id(row))).toEqual(['design']);
    library.selectTab('Classic Templates'); expect(library.visible).toHaveLength(0);
    library.selectTab('My Templates'); expect(library.visible.map(row => library.id(row))).toEqual(['owned']);
    library.search = 'thank-you'; expect(library.visible).toHaveLength(1);
    library.setListView(true); expect(library.visible).toHaveLength(1);
  });
  it('does not remove system originals or allow read-only actions', async () => {
    library.requestRemove(library.templates[1]); expect(library.removeRow).toBeNull();
    library.canManage = false; library.requestRemove(owned); await library.remove();
    expect(crm.updateEmailTemplate).not.toHaveBeenCalled();
  });
  it('removes only after confirmed success and preserves tab/search', async () => {
    const changed = vi.spyOn(library.changed, 'emit');
    crm.updateEmailTemplate.mockReturnValue(of({ success: true }));
    library.search = 'thanks'; library.requestRemove(owned); await library.remove();
    expect(crm.updateEmailTemplate).toHaveBeenCalledWith('org-a', 'owned', { editor_operation: 'remove_from_library', editor_revision: 0 });
    expect(library.removeRow).toBeNull(); expect(library.visible).toHaveLength(0);
    expect(library.search).toBe('thanks'); expect(library.templateTab).toBe('My Templates');
    expect(changed).toHaveBeenCalledOnce(); expect(library.success).toContain('removed');
  });
  it('retains the card and confirmation when the backend rejects removal', async () => {
    crm.updateEmailTemplate.mockReturnValue(throwError(() => new Error('Denied')));
    library.requestRemove(owned); await library.remove();
    expect(library.visible.map(row => library.id(row))).toEqual(['owned']);
    expect(library.removeRow).toBe(owned); expect(library.error).toBeTruthy();
  });
  it('does not apply a removal response to a different organization', async () => {
    const response = new Subject<unknown>(); crm.updateEmailTemplate.mockReturnValue(response);
    const changed = vi.spyOn(library.changed, 'emit'); library.requestRemove(owned);
    const removing = library.remove(); library.organizationId = 'org-b';
    response.next({ success: true }); response.complete(); await removing;
    expect(changed).not.toHaveBeenCalled(); expect(library.success).toBe('');
  });
  it('reuses thumbnail work for Preview instead of making a second request', async () => {
    crm.previewEmailTemplateHtml.mockReturnValue(of({ template_html: '<main>[MESSAGE]</main>' }));
    library.templates = [{ ...owned, message: '<p>Thanks</p>' }]; library.ngOnChanges();
    await library.preview(library.templates[0]);
    expect(crm.previewEmailTemplateHtml).toHaveBeenCalledTimes(1);
    expect(library.previewHtml).toContain('Thanks'); library.ngOnDestroy();
  });
});
