vi.mock('@syncfusion/ej2-popups', () => ({ DialogUtility: { confirm: vi.fn() } }));
vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
import { DialogUtility } from '@syncfusion/ej2-popups';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ResourceCenterService } from '../../core/resource-center/resource-center.service';
import { blankResource, ResourcePublishingService } from '../../core/resource-center/resource-publishing.service';
import { ResourceEditorPage } from './resource-editor.page';

vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));

describe('Resource row actions', () => {
  const item = { ...blankResource(), content_id: 'saved-id', title: 'Newsletter' };
  async function setup(canPromote = true) {
    const promote = vi.fn().mockResolvedValue({ content_id: 'prod-id', status: 'draft', reused: false });
    const upload = vi.fn().mockResolvedValue({ document_id: 'file-id', url: 'https://example.com/new.pdf', size_bytes: 1234 });
    const archive = vi.fn().mockResolvedValue(undefined);
    const remove = vi.fn().mockResolvedValue(undefined);
    TestBed.configureTestingModule({ providers: [
      { provide: ResourcePublishingService, useValue: { canPromote, list: async () => [item], promote, archive, delete: remove, upload, uploadVideo: upload } },
      { provide: ResourceCenterService, useValue: { getCategories: () => of([]) } },
    ] });
    const page = TestBed.runInInjectionContext(() => new ResourceEditorPage());
    await vi.waitFor(() => expect(page.busy()).toBe(false));
    return { page, promote, archive, remove, upload };
  }
  afterEach(() => vi.restoreAllMocks());
  it('publishes Marketing Email with an accurate visibility confirmation', async () => {
    const { page } = await setup();
    const publishing = TestBed.inject(ResourcePublishingService);
    const email = { ...item, visibility: 'marketing_email' as const, status: 'published' };
    Object.assign(publishing, { setPublished: vi.fn().mockResolvedValue(undefined), get: vi.fn().mockResolvedValue(email) });
    page.draft = { ...email, status: 'draft' };
    await page.publish(true);
    expect(publishing.setPublished).toHaveBeenCalledWith('saved-id', true);
    expect(page.notice()).toContain('Published for Marketing Email');
    expect(page.notice()).toContain('excluded from website listings and search');
    expect(page.draft.visibility).toBe('marketing_email');
  });
  it('selects External Article and restores that selection from saved data', async () => {
    const { page } = await setup();
    page.selectedFormat = 'article';
    page.selectedArticleType = 'external';
    expect(page.draft.type).toBe('external');
    expect(page.selectedFormat).toBe('article');
    expect(page.articleOptions.some(option => option.text === 'External Article')).toBe(true);
    page.draft = { ...blankResource(), type: 'external', external_url: 'https://example.org/story' };
    expect(page.selectedArticleType).toBe('external');
    page.selectedArticleType = 'blog';
    expect(page.draft.type).toBe('article');
    expect(page.draft.article_type).toBe('blog');
    expect(page.draft.external_url).toBe('');
  });
  it('retains the previous video after a failed replacement and removes its metadata explicitly', async () => {
    const { page, upload } = await setup();
    page.draft.video_url = 'https://example.com/old.mp4'; page.draft.video_document_id = 'old-id';
    upload.mockRejectedValue(new Error('Video upload cancelled.'));
    await page.upload(new File(['test'], 'new.mp4'), 'video');
    expect(page.draft.video_document_id).toBe('old-id'); expect(page.draft.video_url).toContain('old.mp4');
    expect(page.uploadErrors().video).toContain('cancelled'); expect(page.busy()).toBe(false);
    page.removeFile('video'); expect(page.draft.video_url).toBe(''); expect(page.draft.video_document_id).toBe('');
  });
  it('attaches uploaded video and clears document metadata when replaced by a URL', async () => {
    const { page, upload } = await setup();
    upload.mockResolvedValue({ document_id: 'video-id', url: 'https://example.com/video.mp4', size_bytes: 1234 });
    await page.upload(new File(['test'], 'webinar.mp4'), 'video');
    expect(upload).toHaveBeenCalledWith(expect.any(File), expect.any(Function), expect.any(AbortSignal), 'newsletter');
    expect(page.draft.video_document_id).toBe('video-id'); expect(page.draft.video_filename).toBe('webinar.mp4');
    expect(page.draft.video_size_bytes).toBe(1234); expect(page.dirty()).toBe(true);
    page.setVideoUrl('https://example.com/other.mp4'); expect(page.draft.video_document_id).toBe(''); expect(page.draft.video_filename).toBe('');
    page.setVideoUrl('javascript:alert(1)'); expect(page.safeVideoUrl()).toBe('');
  });
  it('promotes the selected row only after confirmation', async () => {
    const { page, promote } = await setup();
    answerConfirmation(true);
    await page.promote(item);
    expect(promote).toHaveBeenCalledWith('saved-id');
    expect(page.notice()).toContain('Production draft created');
  });
  it('cancellation leaves production unchanged', async () => {
    const { page, promote } = await setup();
    answerConfirmation(false);
    await page.promote(item);
    expect(promote).not.toHaveBeenCalled();
  });
  it('requires saving edits to the selected resource', async () => {
    const { page, promote } = await setup(); page.draft = { ...item }; page.dirty.set(true);
    await page.promote(item);
    expect(promote).not.toHaveBeenCalled(); expect(page.error()).toContain('Save your changes');
  });
  it('blocks archived rows', async () => {
    const { page, promote } = await setup(); await page.promote({ ...item, status: 'archived' });
    expect(promote).not.toHaveBeenCalled();
  });
  it('blocks promotion from the production UI', async () => {
    const { page, promote } = await setup(false); await page.promote(item);
    expect(promote).not.toHaveBeenCalled();
  });
  it('permanently deletes an archived row without calling archive', async () => {
    const { page, archive, remove } = await setup();
    const archived = { ...item, status: 'archived' };
    page.items.set([archived]);
    answerConfirmation(true);
    await page.delete(archived);
    expect(remove).toHaveBeenCalledWith('saved-id');
    expect(archive).not.toHaveBeenCalled();
    expect(page.items()).toEqual([]);
  });
  it('does not permanently delete when confirmation is canceled', async () => {
    const { page, remove } = await setup();
    answerConfirmation(false);
    await page.delete(item);
    expect(remove).not.toHaveBeenCalled();
  });
  it('archives the selected row without discarding edits to another resource' , async () => {
    const { page, archive } = await setup(); page.draft = { ...item, content_id: 'other-id' }; page.dirty.set(true);
    answerConfirmation(true);
    await page.archive(item);
    expect(archive).toHaveBeenCalledWith('saved-id');
    expect(page.draft.content_id).toBe('other-id'); expect(page.dirty()).toBe(true);
  });
  it('does not delete when confirmation is canceled', async () => {
    const { page, archive } = await setup(); answerConfirmation(false);
    await page.archive(item); expect(archive).not.toHaveBeenCalled();
  });
  it('clears the archived resource from the active editor', async () => {
    const { page, archive } = await setup(); page.draft = { ...item }; page.dirty.set(true);
    answerConfirmation(true);
    await page.archive(); expect(archive).toHaveBeenCalledWith('saved-id');
    expect(page.draft.content_id).toBe(''); expect(page.dirty()).toBe(false);
  });
  it('keeps unsaved edits when deletion fails', async () => {
    const { page, archive } = await setup(); page.draft = { ...item }; page.dirty.set(true);
    archive.mockRejectedValue(new Error('Failed')); answerConfirmation(true);
    await page.archive(item); expect(page.draft.content_id).toBe('saved-id'); expect(page.dirty()).toBe(true);
  });

  it('keeps the previous attachment if replacing it fails', async () => {
    const { page, upload } = await setup(); page.draft.pdf_url = 'https://example.com/old.pdf'; page.draft.pdf_document_id = 'old-id';
    upload.mockRejectedValue(new Error('Upload failed'));
    await page.upload(new File(['pdf'], 'replacement.pdf'), 'pdf');
    expect(page.draft.pdf_document_id).toBe('old-id'); expect(page.draft.pdf_url).toContain('old.pdf');
    expect(page.uploadErrors().pdf).toContain('Upload failed'); expect(page.uploadingKind()).toBeNull();
  });
  it('shows uploaded filename and size and removes only the selected cover', async () => {
    const { page } = await setup();
    await page.upload(new File(['pdf'], 'guide.pdf'), 'pdf');
    expect(page.attachmentInfo().pdf).toEqual({ name: 'guide.pdf', size: 1234 });
    page.draft.hero_image_url = page.draft.featured_image_url = 'https://example.com/cover.png';
    page.removeFile('cover');
    expect(page.draft.hero_image_url).toBe(''); expect(page.draft.featured_image_url).toBe('');
    expect(page.draft.pdf_document_id).toBe('file-id'); expect(page.dirty()).toBe(true);
  });

});

function answerConfirmation(accepted: boolean): void {
  vi.mocked(DialogUtility.confirm).mockImplementation((options: any) => {
    queueMicrotask(() => accepted ? options.okButton.click() : options.cancelButton.click());
    return { hide: vi.fn(), destroy: vi.fn() } as any;
  });
}
