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
