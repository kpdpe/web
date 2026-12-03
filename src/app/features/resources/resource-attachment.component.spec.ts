import { ResourceAttachmentComponent } from './resource-attachment.component';
import type { SelectedEventArgs } from '@syncfusion/ej2-inputs';
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
function selection(name: string, size = 10): SelectedEventArgs {
  return { event: new MouseEvent('change'), cancel: false, isModified: false, modifiedFilesData: [], progressInterval: '', customFormData: [], filesData: [{ name, size, rawFile: new File(['contents'], name), status: 'Selected', type: '', validationMessages: {}, statusCode: '1' }] };
}
describe('Attachment selection', () => {
  it('uses the authenticated upload path rather than automatic multipart submission', () => {
    const card = new ResourceAttachmentComponent(); card.extensions = '.pdf';
    const emit = vi.spyOn(card.selectedFile, 'emit'); const event = selection('Guide.PDF');
    card.select(event); expect(event.cancel).toBe(true); expect(emit).toHaveBeenCalledOnce();
    expect(emit.mock.calls[0][0]?.name).toBe('Guide.PDF');
  });
  it('rejects unsupported and oversized files without uploading', () => {
    const card = new ResourceAttachmentComponent(); card.extensions = '.png';
    const emit = vi.spyOn(card.selectedFile, 'emit');
    card.select(selection('file.exe')); expect(card.validationError()).toContain('supported');
    card.select(selection('file.png', 4 * 1024 * 1024)); expect(card.validationError()).toContain('3 MiB');
    expect(emit).not.toHaveBeenCalled();
  });
  it('blocks another selection while an upload is running', () => {
    const card = new ResourceAttachmentComponent(); card.extensions = '.pdf'; card.disabled = true;
    const emit = vi.spyOn(card.selectedFile, 'emit'); card.select(selection('file.pdf')); expect(emit).not.toHaveBeenCalled();
  });
});
