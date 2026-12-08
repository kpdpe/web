import { newEmailBlock } from '../../shared/email-builder/email-document';
vi.mock('@syncfusion/ej2-angular-richtexteditor', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
import { ResourcePublishingService } from '../../core/resource-center/resource-publishing.service';
import { TestBed } from '@angular/core/testing';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { MarketingEmailsPage } from './marketing-emails.page';
import { MarketingEmailsService } from './marketing-emails.service';
vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));

vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-calendars', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));

describe('Platform marketing workflow', () => {
  const preview = { preview_id: 'snapshot', eligible: 1, excluded: {}, recipients: [{ id: 'contact', email: 'test@example.org', name: 'Test' }] };
  let page: MarketingEmailsPage; let calls: string[];
  beforeEach(async () => {
    calls = [];
    TestBed.configureTestingModule({ providers: [
      { provide: ResourcePublishingService, useValue: { get: vi.fn().mockResolvedValue({ content_id: 'draft-page', status: 'draft' }), setPublished: vi.fn().mockResolvedValue(undefined) } },
      { provide: OperationsAccessService, useValue: { allowed: () => true } },
      { provide: MarketingEmailsService, useValue: {
        options: async () => ({ editor_html_supported: true, editor_version: 2, resources: [], templates: [], senders: [], groups: [] }),
        render: vi.fn(async () => ({ html: '<html><body>Uploaded design</body></html>' })),
        list: async () => ({ items: [], next_cursor: null }),
        saveDraft: async () => ({ email_id: 'draft', revision: 'revision' }),
        preview: async () => preview,
        refreshRecipients: vi.fn(async () => ({ ...preview, tested: true, audience_changed: false })),
        test: async () => { calls.push('test'); return { preview_id: 'snapshot', status: 'tested' }; },
        submit: async () => { calls.push('submit'); return { preview_id: 'snapshot', status: 'queued' }; },
      } },
    ] });
    page = TestBed.runInInjectionContext(() => new MarketingEmailsPage());
    await new Promise(resolve => setTimeout(resolve, 0));
  });
  it('autosaves Classic edits with the latest revision and exposes failures for retry', async () => {
    page.options.update(options => ({ ...options, classic_email_enabled: true }));
    page.startClassic();
    vi.useFakeTimers();
    const save = vi.spyOn(TestBed.inject(MarketingEmailsService), 'saveDraft');
    page.editHtml('<p>First revision</p>');
    await vi.advanceTimersByTimeAsync(1600);
    expect(save).toHaveBeenCalledTimes(1);
    expect(page.designerSaveStatus()).toBe('All changes saved');
    save.mockRejectedValueOnce(new Error('Revision conflict'));
    page.editHtml('<p>Retained revision</p>');
    await vi.advanceTimersByTimeAsync(1600);
    expect(page.selection.edited_html).toContain('Retained revision');
    expect(page.designerSaveError()).toContain('Revision conflict');
    await page.saveDraft();
    expect(save).toHaveBeenLastCalledWith(expect.objectContaining({ editor_mode: 'CLASSIC' }), 'draft', 'revision');
    expect(page.designerSaveError()).toBe('');
    vi.useRealTimers();
    TestBed.resetTestingModule();
  });
  it('autosaves HTML source without converting its format', async () => {
    page.options.update(options => ({ ...options, html_import_enabled: true }));
    await page.acceptHtmlImport({ name: 'Imported', category: 'general-outreach', source: 'html_paste', sessionId: 'marketing-preview', html: '<p>Original</p>', document: null, previewAssets: {} });
    vi.useFakeTimers();
    const save = vi.spyOn(TestBed.inject(MarketingEmailsService), 'saveDraft');
    page.editImportedHtml('<p>Updated HTML</p>');
    await vi.advanceTimersByTimeAsync(1600);
    expect(save).toHaveBeenLastCalledWith(expect.objectContaining({ editor_mode: 'HTML', imported_html: '<p>Updated HTML</p>' }), '', '');
    expect(page.designerSaveStatus()).toBe('All changes saved');
    vi.useRealTimers();
    TestBed.resetTestingModule();
  });
  it('requires AI capability and explicit acceptance before replacing the draft', async () => {
    const proposal = { mode:'generate',text:'Welcome',subject:'AI subject',document:{schemaVersion:1 as const,previewText:'Preview',blocks:[newEmailBlock('text')]} };
    await page.acceptAiProposal(proposal); expect(page.selection.subject).not.toBe('AI subject');
    page.options.update(options => ({...options,designed_email_enabled:true,ai_enabled:true}));
    await page.acceptAiProposal(proposal);
    expect(page.selection.editor_mode).toBe('DESIGNED'); expect(page.selection.subject).toBe('AI subject');
    expect(calls).toEqual([]);
    TestBed.resetTestingModule();
  });
  it('starts a blank Classic email without requiring a resource', () => {
    page.options.set({ ...page.options(), classic_email_enabled: true, senders: [{ id: 'sender', name: 'Verified sender' }] });
    page.startClassic();
    expect(page.selection.editor_mode).toBe('CLASSIC');
    expect(page.selection.resource_ids).toEqual([]);
    page.selection.subject = 'Standalone message';
    expect(page.canContinue).toBe(false);
    page.editHtml('<p>Hello subscribers</p><div data-marketing-block="signature"></div>');
    expect(page.canContinue).toBe(true);
  });
  it('keeps imported HTML separate from Classic and legacy content', async () => {
    page.options.set({ ...page.options(), html_import_enabled: true, senders: [{ id: 'sender', name: 'Verified sender' }] });
    await page.acceptHtmlImport({ name: 'Imported newsletter', category: 'general-outreach', source: 'html_paste', sessionId: 'marketing-preview', html: '<p>Imported content</p>', document: null, previewAssets: {} });
    expect(page.selection.editor_mode).toBe('HTML');
    expect(page.selection.name).toBe('Imported newsletter');
    expect(page.selection.edited_html).toBeUndefined();
    page.selection.subject = 'Imported newsletter';
    expect(page.canContinue).toBe(true);
    page.editImportedHtml('<p>Edited HTML</p>');
    expect(page.selection.imported_html).toBe('<p>Edited HTML</p>');
  });
  it('keeps the existing creation path when the designer capability is absent', () => {
    page.chooseStartingPoint();
    expect(page.startingPointOpen()).toBe(false);
    expect(page.view()).toBe('compose');
    expect(page.isDesigned).toBe(false);
  });
  it('persists structured content with the existing draft revision contract', async () => {
    page.options.update(options => ({ ...options, designed_email_enabled: true, senders: [{ id: 'sender', name: 'Approved sender' }] }));
    page.startEmail(true);
    const service = TestBed.inject(MarketingEmailsService);
    const save = vi.spyOn(service, 'saveDraft');
    page.selection.subject = 'Announcement';
    page.updateDesign({ schemaVersion: 1, previewText: 'Preview', blocks: [newEmailBlock('text')] });
    expect(page.canContinue).toBe(true);
    await page.saveDraft();
    expect(save).toHaveBeenLastCalledWith(expect.objectContaining({ editor_mode: 'DESIGNED', design_document: expect.any(Object) }), '', '');
    page.selection.name = 'Second revision';
    page.invalidate();
    await page.saveDraft();
    expect(save).toHaveBeenLastCalledWith(expect.objectContaining({ name: 'Second revision' }), 'draft', 'revision');
    expect(page.designerSaveStatus()).toBe('All changes saved');
    TestBed.resetTestingModule();
  });
  it('does not submit an empty designed email', () => {
    page.options.update(options => ({ ...options, designed_email_enabled: true, senders: [{ id: 'sender', name: 'Approved sender' }] }));
    page.startEmail(true);
    page.selection.subject = 'Announcement';
    expect(page.canContinue).toBe(false);
    TestBed.resetTestingModule();
  });
  it('retains local changes and the revision when a designed draft conflicts', async () => {
    page.options.update(options => ({ ...options, designed_email_enabled: true }));
    page.startEmail(true);
    vi.spyOn(TestBed.inject(MarketingEmailsService), 'saveDraft').mockRejectedValue(new Error('Draft changed in another session. Reopen before saving.'));
    page.updateDesign({ schemaVersion: 1, previewText: '', blocks: [newEmailBlock('text')] });
    await page.saveDraft();
    expect(page.dirty).toBe(true);
    expect(page.revision).toBe('');
    expect(page.selection.design_document?.blocks).toHaveLength(1);
    expect(page.designerSaveError()).toContain('another session');
    TestBed.resetTestingModule();
  });
  it('renders a predefined template without an associated resource and preserves its token defaults', async () => {
    page.create();
    page.selectEmailStyle('');
    page.options.set({ ...page.options(), templates: [{ id: 'predefined', name: 'Welcome', subject: 'Welcome',
      token_fields: ['[BUTTON_URL]'], token_defaults: { '[BUTTON_URL]': 'https://example.org' } }] });
    page.selection.sender_id = 'sender';
    page.selection.template_id = 'predefined';
    page.selectTemplate();
    expect(page.selectedIds).toEqual([]);
    expect(page.templateFields).toEqual(['[BUTTON_URL]']);
    expect(page.selection.token_values?.['[BUTTON_URL]']).toBe('https://example.org');
    await new Promise(resolve => setTimeout(resolve, 400));
    expect(TestBed.inject(MarketingEmailsService).render).toHaveBeenCalled();
    page.selection.edited_html = '<p>Previous design</p>';
    page.setTemplateToken('[BUTTON_URL]', 'https://example.org/new');
    expect(page.selection.edited_html).toBeUndefined();
    expect(page.selection.token_values?.['[BUTTON_URL]']).toBe('https://example.org/new');
  });
  it('offers all resource formats and still filters by search', () => {
    const formats = ['marketing', 'newsletter', 'article', 'webinar', 'faq', 'external', 'guide', 'fundraising_tip', 'product_update', 'case_study', 'partner_resource', 'ai_fundraising'];
    page.options.set({ ...page.options(), resources: formats.map(type => ({ id: type, name: type, type })) });
    expect(page.filteredContent.map(item => item.type)).toEqual(formats);
    page.search = 'webinar';
    expect(page.filteredContent.map(item => item.id)).toEqual(['webinar']);
  });
  it('only offers deletion for unsent drafts and hides a deleted campaign', () => {
    const email = { email_id: 'new', campaign_id: 'campaign', name: 'Draft', subject: 'Subject', status: 'draft', updated_at: '2026-10-22T12:00:00Z', scheduled_at: '', resource_ids: [] };
    for (const status of ['draft', 'preview', 'tested']) expect(page.canDeleteEmail({ ...email, status })).toBe(true);
    for (const status of ['queued', 'sending', 'sent', 'testing', 'deleted']) expect(page.canDeleteEmail({ ...email, status })).toBe(false);
    page.emails.set([{ ...email, email_id: 'old', updated_at: '2026-10-21T12:00:00Z' }, { ...email, status: 'deleted' }]);
    expect(page.filteredEmails).toEqual([]);
  });
  it('saves and restores edited HTML while preserving legacy metadata', async () => {
    const service = TestBed.inject(MarketingEmailsService);
    page.create();
    const html = '<h2>My custom message</h2><div data-marketing-block="cta"></div><div data-marketing-block="signature"></div>';
    page.editHtml(html);
    page.editStarter('button_text', 'My CTA');
    page.selectEmailType('newsletter');
    expect(page.selection.edited_html).toBe(html);
    expect(page.selection.button_text).toBe('My CTA');
    const saved = { ...page.selection, signature_id: '' };
    service.saveDraft = vi.fn().mockResolvedValue({email_id:'draft',revision:'r2'});
    await page.saveDraft();
    expect(service.saveDraft).toHaveBeenCalledWith(expect.objectContaining({edited_html:html}), '', '');
    service.detail = vi.fn().mockResolvedValue({email_id:'draft',revision:'r2',selection:saved,status:'draft',html:''});
    await page.open({email_id:'draft',name:'Draft',subject:'Subject',status:'draft',updated_at:'',scheduled_at:'',resource_ids:[]}, true);
    expect(page.selection.edited_html).toBe(html); expect(page.selection.signature_id).toBe('');
    expect(page.view()).toBe('compose');
  });
  it('retains uploaded and saved template contracts when opening an old draft', async () => {
    const service = TestBed.inject(MarketingEmailsService);
    service.detail = vi.fn().mockResolvedValue({email_id:'legacy',revision:'r1',selection:{...page.selection,email_style:'',use_uploaded_design:true,template_id:'legacy-template'},status:'draft',html:''});
    await page.open({email_id:'legacy',name:'Legacy',subject:'Legacy',status:'draft',updated_at:'',scheduled_at:'',resource_ids:[]}, true);
    expect(page.selection.email_style).toBe(''); expect(page.selection.use_uploaded_design).toBe(true); expect(page.selection.template_id).toBe('legacy-template');
  });
  it('refreshes recipients while retaining a successful test and requiring audience confirmation', async () => {
    const service = TestBed.inject(MarketingEmailsService);
    page.preview.set({ ...preview, eligible: 0 }); page.view.set('review'); page.tested.set(true); page.confirmed = true;
    vi.mocked(service.refreshRecipients).mockResolvedValueOnce({ ...preview, eligible: 3, tested: true, audience_changed: true });
    await page.refreshCampaignRecipients();
    expect(page.preview()?.eligible).toBe(3); expect(page.tested()).toBe(true); expect(page.confirmed).toBe(false);
    expect(calls).toEqual([]);
    expect(page.sendDisabledReasons).toEqual(['Check the confirmation box after reviewing the email and audience.']);
  });
  it('shows refresh failures and retries without another test', async () => {
    const service = TestBed.inject(MarketingEmailsService);
    page.preview.set(preview); page.view.set('review'); page.tested.set(true); page.confirmed = true;
    vi.mocked(service.refreshRecipients).mockRejectedValueOnce(new Error('Unavailable'));
    await page.refreshCampaignRecipients();
    expect(page.tested()).toBe(true); expect(page.sendDisabledReasons.join(' ')).toContain('could not be refreshed');
    await page.refreshCampaignRecipients(); expect(page.sendDisabledReasons).toEqual([]);
  });
  it('requires a new test when the server detects changed content', async () => {
    const service = TestBed.inject(MarketingEmailsService);
    page.preview.set(preview); page.view.set('review'); page.tested.set(true); page.confirmed = true;
    vi.mocked(service.refreshRecipients).mockResolvedValueOnce({ ...preview, tested: false, audience_changed: false });
    await page.refreshCampaignRecipients();
    expect(page.tested()).toBe(false); expect(page.sendDisabledReasons.join(' ')).toContain('Send a successful test');
  });
  it('loads every history page before grouping campaigns', async () => {
    const service = TestBed.inject(MarketingEmailsService);
    const record = { name: 'Campaign', subject: 'News', status: 'tested', scheduled_at: '', resource_ids: [], campaign_id: 'a', updated_at: '2026-10-21T00:00:00Z' };
    service.list = vi.fn().mockResolvedValueOnce({ items: [{ ...record, email_id: 'first' }], next_cursor: 'next' })
      .mockResolvedValueOnce({ items: [{ ...record, email_id: 'second' }], next_cursor: null });
    await page.backToList();
    expect(service.list).toHaveBeenNthCalledWith(2, 'next');
    expect(page.emails()).toHaveLength(2);
    expect(page.filteredEmails).toHaveLength(1);
  });
  it('groups campaign history without dropping records or merging identical titles', async () => {
    const record = { name: 'Same title', subject: 'News', status: 'tested', scheduled_at: '', resource_ids: [] };
    const older = { ...record, email_id: 'old', campaign_id: 'campaign-a', updated_at: '2026-10-20T00:00:00Z' };
    const newer = { ...record, email_id: 'new', campaign_id: 'campaign-a', updated_at: '2026-10-21T00:00:00Z' };
    const separate = { ...newer, email_id: 'other', campaign_id: 'campaign-b' };
    page.emails.set([newer, separate, older]);
    expect(page.filteredEmails.map(item => item.email_id)).toEqual(['new', 'other']);
    expect(page.emails()).toHaveLength(3);
    page.emails.set([{ ...older, campaign_id: undefined }, { ...newer, campaign_id: undefined }]);
    expect(page.filteredEmails).toHaveLength(2);
  });
  it('stages picker changes until applied and discards them when reopened', () => {
    const first = { id: 'first', name: 'First' };
    const second = { id: 'second', name: 'Second' };
    page.options.set({ resources: [first, second], templates: [], senders: [], groups: [] });
    page.toggleContent(first);
    page.openContentPicker();
    page.togglePendingContent(second);
    expect(page.selectedIds).toEqual(['first']);
    page.showContentPicker.set(false);
    page.openContentPicker();
    expect(page.pendingContentIds).toEqual(['first']);
    page.togglePendingContent(second);
    page.applyContentPicker();
    expect(page.selectedIds).toEqual(['first', 'second']);
    expect(page.showContentPicker()).toBe(false);
  });
  it('replaces picker articles with a complete design and enforces the item limit', () => {
    const items = Array.from({ length: 13 }, (_, i) => ({ id: String(i), name: String(i) }));
    const design = { id: 'design', name: 'Design', has_html: true };
    page.options.set({ resources: [...items, design], templates: [], senders: [], groups: [] });
    page.openContentPicker();
    items.forEach(item => page.togglePendingContent(item));
    expect(page.pendingContentIds).toHaveLength(12);
    expect(page.pickerError).toContain('12');
    page.togglePendingContent(design);
    expect(page.pendingContentIds).toEqual(['design']);
    page.togglePendingContent(items[0]);
    expect(page.pendingContentIds).toEqual(['0']);
  });
  it('renders both selected designs and legacy articles in the editor', async () => {
    vi.useFakeTimers();
    try {
      page.selection.use_uploaded_design = true;
      page.selection.resource_ids = ['design'];
      page.selection.sender_id = 'sender';
      page.selection.subject = 'News';
      page.invalidate();
      expect(page.designLoading()).toBe(true);
      await vi.advanceTimersByTimeAsync(300);
      expect(page.designHtml()).toContain('Uploaded design');
      page.selection.use_uploaded_design = false;
      page.invalidate();
      expect(page.designHtml()).toBe('');
      expect(page.designLoading()).toBe(true);
      await vi.advanceTimersByTimeAsync(300);
      expect(page.designLoading()).toBe(false);
      expect(page.editorHtml).toContain('Uploaded design');
    } finally { vi.useRealTimers(); }
  });
  it('requires a test and explicit audience confirmation', async () => {
    page.preview.set(preview); await page.submit(); expect(calls).toEqual([]);
    page.testContact = 'contact'; await page.sendTest(); await page.submit(); expect(calls).toEqual(['test']);
    page.confirmed = true; await page.submit(); expect(calls).toEqual(['test', 'submit']);
  });
  it('invalidates preview and test approval when content changes', () => {
    page.preview.set(preview); page.tested.set(true); page.confirmed = true;
    page.invalidate();
    expect(page.preview()).toBeNull(); expect(page.tested()).toBe(false); expect(page.confirmed).toBe(false);
  });
  it('adds and reorders content, clearing old approvals and saved design', () => {
    page.options.set({ resources: [{ id: 'first', name: 'First' }, { id: 'second', name: 'Second' }], templates: [], senders: [], groups: [] });
    page.selection.template_id = 'old-design';
    page.toggleContent({ id: 'first', name: 'First' });
    page.toggleContent({ id: 'second', name: 'Second' });
    page.preview.set(preview); page.tested.set(true);
    page.moveContent(1, -1);
    expect(page.selectedIds).toEqual(['second', 'first']);
    expect(page.selection.template_id).toBe('');
    expect(page.tested()).toBe(false);
    expect(page.preview()).toBeNull();
  });
  it('updates untouched starter fields by type and preserves edited fields', () => {
    page.create();
    page.editStarter('subject', 'My subject');
    page.editStarter('introduction', 'My message');
    page.selectEmailType('newsletter');
    expect(page.selection.subject).toBe('My subject');
    expect(page.selection.introduction).toBe('My message');
    expect(page.selection.headline).toBe('Your latest GiveAnywhere update');
    expect(page.selection.button_text).toBe('Read the newsletter');
    expect(page.selection.email_style).toBe('website_link');
    expect(page.selection.email_type).toBe('newsletter');
    page.editStarter('headline', '');
    page.selectEmailType('invitation');
    expect(page.selection.headline).toBe('');
  });
  it('defaults to no signature and preserves an explicit choice when changing sender', async () => {
    page.options.set({ ...page.options(), senders: [{ id: 'a', name: 'a@example.org' }, { id: 'b', name: 'b@example.org' }], signatures: [{ id: 'a', name: 'A', html: '<p>Signature A</p>' }, { id: 'b', name: 'B', html: '<p>Signature B</p>' }] });
    page.create();
    expect(page.selection.signature_id).toBe('');
    expect(page.selectedSignatureHtml).toBe('');
    page.selectSender('b');
    expect(page.selection.signature_id).toBe('');
    page.selectSignature('b');
    expect(page.selectedSignatureHtml).toContain('Signature B');
    page.selectSender('missing');
    expect(page.selectedSignatureHtml).toContain('Signature B');
  });
  it('tests a managed-group contact without changing an empty campaign audience', async () => {
    const service = TestBed.inject(MarketingEmailsService);
    service.testRecipients = vi.fn().mockResolvedValue({recipients:[{id:'tester',name:'Tester',email:'test@example.org'}]});
    service.test = vi.fn().mockResolvedValue({preview_id:'snapshot',status:'tested'});
    page.preview.set({preview_id:'snapshot',eligible:0,excluded:{},recipients:[]});
    await page.selectTestGroup('managed');
    expect(page.testRecipients.length).toBe(1);
    page.testContact = 'tester';
    vi.mocked(service.refreshRecipients).mockResolvedValueOnce({ ...preview, eligible: 0, recipients: [], tested: true, audience_changed: false });
    await page.sendTest();
    expect(service.test).toHaveBeenCalledWith('snapshot','tester','managed');
    expect(page.preview()?.eligible).toBe(0);
    expect(page.preview()?.recipients).toEqual([]);
    page.invalidate();
    expect(page.testGroup).toBe('');
    expect(page.testRecipients).toEqual([]);
  });
  it('starts immediately and preserves custom text when content changes', () => {
    page.create();
    expect(page.selection.headline).toContain('Discover');
    expect(page.selection.introduction).toContain('Explore an opportunity');
    page.editStarter('headline', 'My headline');
    page.editStarter('introduction', 'My message');
    page.editStarter('button_text', 'My button');
    const item = { id: 'offer', name: 'Suggested headline', summary: 'Suggested message', status: 'draft' };
    page.options.set({ resources: [item], templates: [], senders: [], groups: [] });
    page.openContentPicker(); page.togglePendingContent(item); page.applyContentPicker();
    expect(page.selection.headline).toBe('My headline');
    expect(page.selection.introduction).toBe('My message');
    expect(page.selection.button_text).toBe('My button');
  });
  it('publishes before test sending and stops on publication failure', async () => {
    page.create(); page.selection.resource_ids = ['draft-page'];
    const publisher = TestBed.inject(ResourcePublishingService);
    await page.saveDraft();
    expect(publisher.setPublished).not.toHaveBeenCalled();
    page.preview.set(preview); page.testContact = 'contact';
    vi.mocked(publisher.setPublished).mockRejectedValueOnce(new Error('Test publish failed'));
    await page.sendTest();
    expect(calls).toEqual([]);
    expect(page.error()).toContain('Test publish failed');
    await page.sendTest();
    expect(calls).toEqual(['test']);
    page.confirmed = true;
    vi.mocked(publisher.setPublished).mockRejectedValueOnce(new Error('Publish failed'));
    await page.submit();
    expect(calls).toEqual(['test']);
    expect(page.error()).toContain('Publish failed');
    await page.submit();
    expect(calls).toEqual(['test', 'submit']);
    expect(publisher.setPublished).toHaveBeenCalledWith('draft-page', true);
  });
  it('ignores a destination response after selection changes', async () => {
    page.selection.email_style = 'website_link';
    let resolveOld: (value: any) => void;
    const publisher = TestBed.inject(ResourcePublishingService);
    vi.mocked(publisher.get).mockImplementationOnce(() => new Promise(resolve => resolveOld = resolve));
    page.selection.resource_ids = ['old']; const oldLoad = page.loadDestination();
    page.selection.resource_ids = []; await page.loadDestination();
    resolveOld!({ content_id: 'old', title: 'Stale' }); await oldLoad;
    expect(page.destination()).toBeNull();
  });
  it('saves the draft identity and revision for subsequent edits', async () => {
    page.create(); page.selection.subject = 'Community news'; page.dirty = true;
    await page.saveDraft();
    expect(page.draftId).toBe('draft'); expect(page.revision).toBe('revision'); expect(page.dirty).toBe(false);
  });
  it('does not advance with missing content or sender', () => {
    page.create(); page.selection.subject = 'News';
    page.continueToAudience(); expect(page.view()).toBe('compose');
  });
  it('does not submit twice or send a test to a contact outside the preview', async () => {
    page.preview.set(preview); page.testContact = 'outside'; await page.sendTest(); expect(calls).toEqual([]);
    page.testContact = 'contact'; await page.sendTest(); page.confirmed = true;
    await page.submit(); await page.submit(); expect(calls).toEqual(['test', 'submit']);
  });
  it('blocks scheduling without the organization time zone', async () => {
    page.preview.set(preview); page.tested.set(true); page.confirmed = true; page.scheduledAt = new Date();
    await page.submit(); expect(calls).toEqual([]); expect(page.sendDisabledReasons.join(' ')).toContain('time zone');
  });
  it('uses an uploaded design as the whole email and preserves its association', async () => {
    await page.uploadedContent({ content_id: 'design', title: 'Newsletter', summary: '', body: '', type: 'newsletter', visibility: 'marketing_email', status: 'draft', html_document_id: 'html' } as any);
    expect(page.selectedIds).toEqual(['design']); expect(page.selection.use_uploaded_design).toBe(true);
    expect(page.selection.subject).toBe('Newsletter');
    page.toggleContent({ id: 'article', name: 'Article' });
    expect(page.selectedIds).toEqual(['article']); expect(page.selection.use_uploaded_design).toBe(false);
  });
});

describe('Website CTA selection', () => {
  it('selects one page without embedding HTML and permits draft review', async () => {
    TestBed.configureTestingModule({ providers: [
      { provide: OperationsAccessService, useValue: { allowed: () => false } },
      { provide: ResourcePublishingService, useValue: {} },
      { provide: MarketingEmailsService, useValue: {} },
    ] });
    const page = TestBed.runInInjectionContext(() => new MarketingEmailsPage());
    const draft = { id: 'draft', name: 'Draft', has_html: true, status: 'draft' };
    const published = { id: 'live', name: 'Live', has_html: true, status: 'published' };
    page.options.set({ resources: [draft, published], templates: [], senders: [], groups: [] });
    page.selectEmailStyle('website_link');
    page.selection.subject = 'Benefits';
    page.selection.sender_id = 'sender';
    page.openContentPicker(); page.togglePendingContent(draft); page.applyContentPicker();
    expect(page.selection.use_uploaded_design).toBe(false);
    expect(page.canContinue).toBe(true);
    page.openContentPicker(); page.togglePendingContent(published); page.applyContentPicker();
    expect(page.selectedIds).toEqual(['live']);
    expect(page.canContinue).toBe(true);
    page.selection.button_text = ' '; expect(page.canContinue).toBe(false);
    page.selectEmailStyle(''); expect(page.selectedIds).toEqual([]);
    TestBed.resetTestingModule();
  });
});

import { marketingLandingUrl } from './marketing-link-preview.component';
it('routes landing links to the matching environment with an encoded content ID', () => {
  for (const stage of ['dev', 'development', 'stage']) {
    expect(marketingLandingUrl('a & b', `https://api.gogiveanywhere.com/${stage}`)).toBe('https://stage.gogiveanywhere.com/resources/view?resourceId=a%20%26%20b');
  }
  expect(marketingLandingUrl('a & b', 'https://api.gogiveanywhere.com/prod/')).toBe('https://gogiveanywhere.com/resources/view?resourceId=a%20%26%20b');
});



