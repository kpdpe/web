import { TestBed } from '@angular/core/testing';
import { DomSanitizer } from '@angular/platform-browser';
import { Subject, of, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
import { CrmService } from '../../features/crm/crm.service';
import { EmailHtmlImportComponent } from './email-html-import.component';
import { blankEmail, newEmailBlock } from './email-document';
import { EmailPreviewPipe } from '../ui/email-preview.pipe';

describe('Bring Your Own Design', () => {
  const crm = { previewEmailTemplateHtml: vi.fn() };
  const preview = { session_id: 'session-a', html: '<p>Imported</p>', template_html: '<p>Preview</p>', warnings: ['Review images'] };
  let component: EmailHtmlImportComponent;
  beforeEach(() => {
    vi.resetAllMocks(); TestBed.resetTestingModule();
    TestBed.configureTestingModule({ providers: [
      { provide: CrmService, useValue: crm },
      { provide: DomSanitizer, useValue: { bypassSecurityTrustHtml: (html: string) => html } },
    ] });
    component = TestBed.runInInjectionContext(() => new EmailHtmlImportComponent());
    component.organizationId = 'org-a'; component.categories = ['general-outreach']; component.name = 'Appeal'; component.html = '<p>Imported</p>';
    crm.previewEmailTemplateHtml.mockReturnValue(of(preview));
  });
  it('imports all four sources in draft context without template metadata', async () => {
    component.invocation = 'draft'; component.name = ''; component.category = '';
    expect(component.methods.map(method => method.id)).toEqual(['html_paste', 'html_upload', 'zip_upload', 'url_import']);
    await component.importPreview(); expect(component.preview).toBe(preview.template_html);
    expect(component.error).toBe('');
  });
  it('retains the session after declined or failed acceptance and prevents double acceptance', async () => {
    await component.importPreview(); const accepted = vi.fn(); component.accepted.subscribe(accepted);
    component.acceptHandler = vi.fn().mockResolvedValue(false);
    await component.accept(); expect(accepted).not.toHaveBeenCalled();
    component.acceptHandler = vi.fn().mockRejectedValue(new Error('Retry import'));
    await component.accept(); expect(component.error).toContain('Retry import');
    let finish!: (value: boolean) => void;
    component.acceptHandler = vi.fn(() => new Promise<boolean>(resolve => finish = resolve));
    const first = component.accept(); await component.accept();
    expect(component.acceptHandler).toHaveBeenCalledTimes(1);
    finish(true); await first; expect(accepted).toHaveBeenCalledTimes(1);
    expect(accepted.mock.calls[0][0].sessionId).toBe('session-a');
  });
  it('routes marketing imports exclusively through their adapter', async () => {
    component.context = 'PLATFORM_MARKETING';
    component.organizationId = 'platform-marketing';
    component.allowedSources = ['html_paste', 'html_upload'];
    component.commandProvider = vi.fn().mockResolvedValue(preview);
    expect(component.methods.map(method => method.id)).toEqual(['html_paste', 'html_upload']);
    component.choose('url_import');
    expect(component.source).toBe('html_paste');
    await component.importPreview();
    expect(component.commandProvider).toHaveBeenCalled();
    expect(crm.previewEmailTemplateHtml).not.toHaveBeenCalled();
    expect(component.progress).toContain('sanitized');
    await component.cancel();
    expect(crm.previewEmailTemplateHtml).not.toHaveBeenCalled();
  });
  it('does not fall back to CRM when the marketing adapter is missing', async () => {
    component.context = 'PLATFORM_MARKETING';
    await component.importPreview();
    expect(component.error).toContain('Marketing import is unavailable');
    expect(component.preview).toBe('');
    expect(crm.previewEmailTemplateHtml).not.toHaveBeenCalled();
  });
  it('polls until delivery is verified before exposing a preview', async () => {
    vi.useFakeTimers();
    try {
      crm.previewEmailTemplateHtml.mockReturnValueOnce(of({ job_id: 'job-a', status: 'Uploaded' }))
        .mockReturnValueOnce(of({ ...preview, job_id: 'job-a', status: 'Ready', assets: [{ artifact_id: 'image-a' }] }));
      const pending = component.importPreview();
      await vi.advanceTimersByTimeAsync(0);
      expect(component.preview).toBe('');
      expect(component.progress).toContain('Waiting for processing');
      await vi.advanceTimersByTimeAsync(2000); await pending;
      expect(component.preview).toBe(preview.template_html);
      expect(component.assetCount).toBe(1);
    } finally { vi.useRealTimers(); }
  });
  it('resumes the same job after a status network failure without cancelling it', async () => {
    vi.useFakeTimers();
    try {
      crm.previewEmailTemplateHtml.mockReturnValueOnce(of({ job_id: 'job-a', status: 'Uploaded' }))
        .mockReturnValueOnce(throwError(() => new Error('Network interrupted')))
        .mockReturnValueOnce(of({ ...preview, job_id: 'job-a', status: 'Ready' }));
      const pending = component.importPreview();
      await vi.advanceTimersByTimeAsync(2000); await pending;
      const request = crm.previewEmailTemplateHtml.mock.calls[0][1];
      await component.importPreview();
      expect(crm.previewEmailTemplateHtml.mock.calls[2][1]).toEqual(request);
      expect(crm.previewEmailTemplateHtml.mock.calls.some(call => call[1].import.action === 'cancel-job')).toBe(false);
      expect(component.preview).toBe(preview.template_html);
    } finally { vi.useRealTimers(); }
  });
  it('stops polling immediately after cancellation', async () => {
    vi.useFakeTimers();
    try {
      crm.previewEmailTemplateHtml.mockReturnValueOnce(of({ job_id: 'job-a', status: 'Uploaded' }))
        .mockReturnValueOnce(of({ canceled: true }));
      const pending = component.importPreview(); await vi.advanceTimersByTimeAsync(0);
      await component.cancel(); await vi.advanceTimersByTimeAsync(2000); await pending;
      expect(crm.previewEmailTemplateHtml).toHaveBeenCalledTimes(2);
      expect(crm.previewEmailTemplateHtml).toHaveBeenLastCalledWith('org-a', { import: { action: 'cancel-job', job_id: 'job-a' } });
      expect(component.preview).toBe('');
    } finally { vi.useRealTimers(); }
  });
  it('requires name and category before acquiring content', async () => {
    component.name = ''; await component.importPreview();
    expect(crm.previewEmailTemplateHtml).not.toHaveBeenCalled();
    expect(component.error).toContain('name');
  });
  it('defaults to original HTML and transfers only a validated session', async () => {
    const accepted = vi.spyOn(component.accepted, 'emit');
    component.accept(); expect(accepted).not.toHaveBeenCalled();
    await component.importPreview(); component.accept();
    expect(accepted).toHaveBeenCalledWith(expect.objectContaining({ sessionId: 'session-a', html: '<p>Imported</p>', document: null }));
    component.ngOnDestroy();
    expect(crm.previewEmailTemplateHtml).toHaveBeenCalledTimes(1);
  });
  it('only submits URL acquisition fields for URL import', async () => {
    component.choose('url_import'); component.url = 'https://example.org/email.html';
    await component.importPreview();
    expect(crm.previewEmailTemplateHtml).toHaveBeenCalledWith('org-a', { import: { action: 'preview', request_id: expect.any(String), input: { source: 'url_import', url: component.url } } });
  });
  it('keeps embedded image previews separate from the saved document', async () => {
    const placeholder = 'https://email-import.invalid/' + 'a'.repeat(64) + '.png';
    crm.previewEmailTemplateHtml.mockReturnValueOnce(of({ ...preview,
      html: `<img src="${placeholder}" alt="Appeal">`, template_html: '<img src="data:image/png;base64,YWJj" alt="Appeal">' }));
    const accepted = vi.spyOn(component.accepted, 'emit');
    await component.importPreview(); component.accept();
    expect(accepted).toHaveBeenCalledWith(expect.objectContaining({
      html: `<img src="${placeholder}" alt="Appeal">`, previewAssets: { [placeholder]: 'data:image/png;base64,YWJj' },
    }));
  });
  it('requires selection when a ZIP has multiple HTML files', async () => {
    component.choose('zip_upload'); component.filename = 'email.zip'; component.fileBase64 = 'UEs=';
    crm.previewEmailTemplateHtml.mockReturnValueOnce(of({ candidates: ['one.html', 'two.html'] }));
    await component.importPreview();
    expect(component.candidates).toEqual(['one.html', 'two.html']); expect(component.preview).toBe('');
    component.entryPath = 'two.html'; await component.importPreview();
    expect(crm.previewEmailTemplateHtml).toHaveBeenLastCalledWith('org-a', expect.objectContaining({ import: expect.objectContaining({ input: expect.objectContaining({ entry_path: 'two.html' }) }) }));
  });
  it('cancels the private session without saving a template', async () => {
    await component.importPreview();
    const closed = vi.spyOn(component.closed, 'emit');
    await component.cancel();
    expect(crm.previewEmailTemplateHtml).toHaveBeenLastCalledWith('org-a', { import: { action: 'cancel', session_id: 'session-a' } });
    expect(closed).toHaveBeenCalled();
  });
  it('discards a late result after the organization changes', async () => {
    const response = new Subject<unknown>();
    crm.previewEmailTemplateHtml.mockReturnValueOnce(response);
    const pending = component.importPreview();
    await vi.waitFor(() => expect(crm.previewEmailTemplateHtml).toHaveBeenCalled());
    component.organizationId = 'org-b'; component.ngOnChanges();
    response.next(preview); response.complete(); await pending;
    expect(component.preview).toBe('');
    expect(crm.previewEmailTemplateHtml).toHaveBeenLastCalledWith('org-a', { import: { action: 'cancel', session_id: 'session-a' } });
  });
  it('shows conversion before acceptance and can return to original HTML', async () => {
    await component.importPreview(); component.canConvert = true;
    const document = blankEmail(); document.blocks.push(newEmailBlock('text'));
    crm.previewEmailTemplateHtml.mockReturnValueOnce(of({ editor_json: JSON.stringify(document), template_html: '<p>Converted</p>', warnings: ['Layout changed'] }));
    const accepted = vi.spyOn(component.accepted, 'emit');
    await component.convert();
    expect(component.converted).toEqual(document); expect(accepted).not.toHaveBeenCalled();
    component.keepOriginal(); component.accept();
    expect(accepted).toHaveBeenCalledWith(expect.objectContaining({ document: null, html: preview.html }));
  });
  it('retains HTML when conversion fails', async () => {
    await component.importPreview(); component.canConvert = true;
    crm.previewEmailTemplateHtml.mockReturnValueOnce(throwError(() => new Error('Cannot convert')));
    await component.convert();
    expect(component.converted).toBeNull(); expect(component.html).toBe(preview.html); expect(component.preview).toBe(preview.template_html);
  });
  it('blocks remote CSS and obfuscated CSS resource loads in unsaved imported source', () => {
    const pipe = TestBed.runInInjectionContext(() => new EmailPreviewPipe());
    const html = String(pipe.transform('<link rel="stylesheet" href="https://example.org/style.css"><style>p{background:u/**/rl(https://example.org/pixel)}</style><p style="background:url(https://example.org/pixel)">Hello</p>', true));
    expect(html).not.toContain('example.org');
    expect(html).toContain("style-src 'unsafe-inline';");
    expect(html).toContain("script-src 'none'");
  });
  it('retains safe media queries while removing outbound tracking from previews', () => {
    const pipe = TestBed.runInInjectionContext(() => new EmailPreviewPipe());
    const html = String(pipe.transform('<style>@media screen and (max-width:600px){p{color:red}}</style><p>Hello</p><img src="https://api.gogiveanywhere.com/dev/organization/tracking/email/pixel?id=1">', true));
    expect(html).toContain('@media');
    expect(html).not.toContain('tracking/email/pixel');
  });
});
