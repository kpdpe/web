vi.mock(
  "@syncfusion/ej2-angular-buttons",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_t, n) => (n === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-inputs",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_t, n) => (n === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-grids",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_t, n) => (n === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-popups",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_t, n) => (n === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-dropdowns",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_t, n) => (n === "then" ? undefined : class {}),
      },
    ),
);
import { SponsorLogoEditorComponent } from './sponsor-logo-editor.component';
describe('Sponsor logo crop editor', () => {
  it('rejects invalid file types without replacing the preview', async () => {
    const editor = new SponsorLogoEditorComponent();
    editor.preview.set('previous');
    await editor.choose(new File(['x'], 'logo.svg', { type: 'image/svg+xml' }));
    expect(editor.error()).toContain('PNG or JPG');
    expect(editor.preview()).toBe('previous');
  });
  it('crops the selected rectangle and fits it proportionally into the saved logo dimensions', () => {
    const editor = new SponsorLogoEditorComponent();
    const drawImage = vi.fn();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({ drawImage } as any);
    vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue('data:image/png;base64,encoded');
    const source = { naturalWidth: 1000, naturalHeight: 1000 };
    (editor as any).image = source;
    editor.render();
    expect(drawImage).toHaveBeenLastCalledWith(source, 0, 0, 1000, 1000, 252, 0, 180, 180);
    editor.crop.set({ x: 10, y: 20, width: 50, height: 25 });
    editor.render();
    expect(drawImage).toHaveBeenLastCalledWith(source, 100, 200, 500, 250, 162, 0, 360, 180);
    const saved = vi.fn();
    editor.saveImage.subscribe(saved);
    editor.save();
    expect(saved).toHaveBeenCalledWith('encoded');
    vi.restoreAllMocks();
  });
});
