export const masterSize = 2400;

export function isStandardMaster(width: number, height: number): boolean {
  return width === height && width >= masterSize;
}

export function fitMaster(image: HTMLImageElement, width: number, height: number): string | undefined {
  if (!isStandardMaster(image.naturalWidth, image.naturalHeight) || (width === height && width <= image.naturalWidth)) return;
  if (!Number.isInteger(width) || !Number.isInteger(height) || width <= 0 || height <= 0 ||
      width > 10000 || height > 10000 || width * height > 32000000) {
    throw new Error('Use a custom print file for this product.');
  }
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Could not fit the artwork. Try a custom print file.');
  const side = Math.min(width, height, image.naturalWidth);
  context.imageSmoothingQuality = 'high';
  context.drawImage(image, (width - side) / 2, (height - side) / 2, side, side);
  const data = canvas.toDataURL('image/png');
  if (!data.startsWith('data:image/png;base64,') || data.length - 22 > maximumArtworkBytes * 4 / 3)
    throw new Error('Could not prepare a PNG within 3 MiB. Try a smaller custom file.');
  return data;
}

const maximumArtworkBytes = 3 * 1024 * 1024;

/** Preserve the saved logo's resolution and transparency; never enlarge print artwork. */
export async function organizationLogoArtwork(blob: Blob): Promise<File> {
  if (!blob.size || blob.size > maximumArtworkBytes) {
    throw new Error('The saved logo must be at most 3 MiB. Upload a print-ready PNG instead.');
  }
  if (!['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/bmp'].includes(blob.type.toLowerCase())) {
    throw new Error('This saved logo format cannot be used for print artwork. Upload a PNG instead.');
  }
  if (blob.type.toLowerCase() === 'image/png') {
    return new File([blob], 'organization-logo.png', { type: 'image/png' });
  }

  const bitmap = await createImageBitmap(blob);
  try {
    if (!bitmap.width || !bitmap.height || bitmap.width * bitmap.height > 100_000_000) {
      throw new Error('The saved logo dimensions are unsupported. Upload a print-ready PNG instead.');
    }
    const canvas = document.createElement('canvas');
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('The logo could not be prepared. Upload a PNG instead.');
    context.drawImage(bitmap, 0, 0);
    const png = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(value => value ? resolve(value) : reject(new Error('The logo could not be converted to PNG.')), 'image/png');
    });
    if (png.size > maximumArtworkBytes) {
      throw new Error('The logo exceeds 3 MiB as print artwork. Upload a smaller PNG instead.');
    }
    return new File([png], 'organization-logo.png', { type: 'image/png' });
  } finally {
    bitmap.close();
  }
}

/** Normalize direct uploads to the PNG contract used by the artwork API. */
export async function uploadedArtwork(file: File): Promise<File> {
  if (!file.size) throw new Error('The selected artwork is empty. Choose another image.');
  if (file.size > maximumArtworkBytes) throw new Error('The selected artwork exceeds 3 MiB. Choose a smaller image.');
  const extension = file.name.split('.').pop()?.toLowerCase();
  const formats: Record<string, string> = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp' };
  const type = file.type.toLowerCase() || formats[extension ?? ''];
  if (!formats[extension ?? ''] || !Object.values(formats).includes(type)) {
    throw new Error('Choose a JPG, PNG or WebP image.');
  }
  try {
    return await organizationLogoArtwork(new Blob([file], { type }));
  } catch (error) {
    if (error instanceof Error && error.message.includes('exceeds 3 MiB')) {
      throw new Error('The artwork exceeds 3 MiB after conversion to PNG. Choose a smaller PNG image.');
    }
    throw new Error('This image could not be read or converted. Choose a valid JPG, PNG or WebP image.');
  }
}
