import { fitMaster, organizationLogoArtwork, uploadedArtwork } from './store-pod-logo';

describe('Standard merchandise artwork', () => {
  afterEach(() => vi.restoreAllMocks());
  it.each([[2400, 720, 840, 0, 720], [1800, 2700, 0, 450, 1800]])(
    'centers a square on %i × %i without distortion', (width, height, x, y, side) => {
      const drawImage = vi.fn();
      vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({ drawImage } as unknown as CanvasRenderingContext2D);
      vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue('data:image/png;base64,cG5n');
      const image = { naturalWidth: 2400, naturalHeight: 2400 } as HTMLImageElement;
      expect(fitMaster(image, width, height)).toBe('data:image/png;base64,cG5n');
      expect(drawImage).toHaveBeenCalledWith(image, x, y, side, side);
    });
  it('preserves custom designs and leaves small logos for validation', () => {
    for (const size of [800, 1434]) {
      expect(fitMaster({ naturalWidth: size === 800 ? 2400 : size, naturalHeight: size } as HTMLImageElement, 2400, 720)).toBeUndefined();
    }
  });
});

describe('Saved organization logo artwork', () => {
  afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

  it('preserves PNG content and rejects empty, oversized and unsupported assets', async () => {
    const blob = new Blob(['png-content'], { type: 'image/png' });
    const file = await organizationLogoArtwork(blob);
    expect(file.type).toBe('image/png');
    expect(file.size).toBe(blob.size);
    await expect(organizationLogoArtwork(new Blob([]))).rejects.toThrow('3 MiB');
    await expect(organizationLogoArtwork(new Blob(['svg'], { type: 'image/svg+xml' }))).rejects.toThrow('format');
    await expect(organizationLogoArtwork(new Blob([new Uint8Array(3 * 1024 * 1024 + 1)], { type: 'image/png' }))).rejects.toThrow('3 MiB');
  });

  it('converts a JPEG without enlarging it and releases the decoded bitmap', async () => {
    const bitmap = { width: 1200, height: 1400, close: vi.fn() };
    const drawImage = vi.fn();
    vi.stubGlobal('createImageBitmap', vi.fn().mockResolvedValue(bitmap));
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({ drawImage } as unknown as CanvasRenderingContext2D);
    const encode = vi.spyOn(HTMLCanvasElement.prototype, 'toBlob').mockImplementation(function (this: HTMLCanvasElement, callback) {
      expect(this.width).toBe(1200);
      expect(this.height).toBe(1400);
      callback(new Blob(['png'], { type: 'image/png' }));
    });
    expect((await organizationLogoArtwork(new Blob(['jpeg'], { type: 'image/jpeg' }))).type).toBe('image/png');
    expect(drawImage).toHaveBeenCalledWith(bitmap, 0, 0);
    expect(encode).toHaveBeenCalled();
    expect(bitmap.close).toHaveBeenCalledOnce();
  });
});


describe('Direct print artwork uploads', () => {
  afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

  it('reports empty, oversized and unsupported files separately', async () => {
    await expect(uploadedArtwork(new File([], 'logo.jpg'))).rejects.toThrow('empty');
    await expect(uploadedArtwork(new File([new Uint8Array(3 * 1024 * 1024 + 1)], 'logo.jpg'))).rejects.toThrow('exceeds 3 MiB');
    await expect(uploadedArtwork(new File(['svg'], 'logo.svg', { type: 'image/svg+xml' }))).rejects.toThrow('Choose a JPG, PNG or WebP');
  });

  it('accepts uppercase PNG filenames with missing MIME metadata', async () => {
    const file = await uploadedArtwork(new File(['png'], 'LOGO.PNG'));
    expect(file.type).toBe('image/png');
    expect(file.size).toBe(3);
  });

  it.each(['image/jpeg', 'image/webp'])('converts %s to PNG at its original resolution', async type => {
    const bitmap = { width: 928, height: 1152, close: vi.fn() };
    const drawImage = vi.fn();
    vi.stubGlobal('createImageBitmap', vi.fn().mockResolvedValue(bitmap));
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({ drawImage } as unknown as CanvasRenderingContext2D);
    vi.spyOn(HTMLCanvasElement.prototype, 'toBlob').mockImplementation(function (this: HTMLCanvasElement, callback, format) {
      expect([this.width, this.height]).toEqual([928, 1152]);
      expect(format).toBe('image/png');
      callback(new Blob(['png'], { type: 'image/png' }));
    });
    const file = await uploadedArtwork(new File(['image'], type === 'image/jpeg' ? 'WhatsApp.jpeg' : 'logo.webp', { type }));
    expect(file.type).toBe('image/png');
    expect(drawImage).toHaveBeenCalledWith(bitmap, 0, 0);
    expect(bitmap.close).toHaveBeenCalledOnce();
  });

  it('reports corrupt JPEGs without exposing decoder errors', async () => {
    vi.stubGlobal('createImageBitmap', vi.fn().mockRejectedValue(new Error('decoder failed')));
    await expect(uploadedArtwork(new File(['bad'], 'logo.jpeg', { type: 'image/jpeg' }))).rejects.toThrow('could not be read or converted');
  });

  it('rejects a conversion that exceeds the API limit and releases its bitmap', async () => {
    const bitmap = { width: 1000, height: 1200, close: vi.fn() };
    vi.stubGlobal('createImageBitmap', vi.fn().mockResolvedValue(bitmap));
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({ drawImage: vi.fn() } as unknown as CanvasRenderingContext2D);
    vi.spyOn(HTMLCanvasElement.prototype, 'toBlob').mockImplementation(callback => callback(new Blob([new Uint8Array(3 * 1024 * 1024 + 1)], { type: 'image/png' })));
    await expect(uploadedArtwork(new File(['jpeg'], 'logo.jpg', { type: 'image/jpeg' }))).rejects.toThrow('after conversion to PNG');
    expect(bitmap.close).toHaveBeenCalledOnce();
  });
});
