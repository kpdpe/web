import { organizationLogoArtwork } from './store-pod-logo';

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
