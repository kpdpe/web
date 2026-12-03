import { readImageFile } from './read-image-file';

describe('shared image reading', () => {
  afterEach(() => vi.unstubAllGlobals());
  it('returns preview and base64 from one read', () => {
    const read = vi.fn();
    let reader: { result: string; onload?: () => void; readAsDataURL: typeof read };
    vi.stubGlobal(
      'FileReader',
      class {
        constructor() {
          reader = this;
        }
        result = 'data:image/png;base64,encoded';
        onload?: () => void;
        readAsDataURL = read;
      },
    );
    const selected = vi.fn(),
      file = new File(['x'], 'image.png');
    readImageFile(file, selected);
    expect(read).toHaveBeenCalledExactlyOnceWith(file);
    reader!.onload!();
    expect(selected).toHaveBeenCalledWith({
      dataUrl: 'data:image/png;base64,encoded',
      base64: 'encoded',
    });
  });
  it('rejects unsupported Store files before creating a reader', () => {
    const reader = vi.fn(),
      error = vi.fn(),
      selected = vi.fn();
    vi.stubGlobal('FileReader', reader);
    readImageFile(new File(['x'], 'script.svg'), selected, {
      acceptedName: /\.(jpg|jpeg|bmp|gif|png)$/i,
      error,
    });
    expect(reader).not.toHaveBeenCalled();
    expect(selected).not.toHaveBeenCalled();
    expect(error).toHaveBeenCalledWith('Select a JPG, BMP, GIF or PNG image.');
  });
});
