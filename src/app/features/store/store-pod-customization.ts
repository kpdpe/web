import { readImageFile, SelectedImage } from '../../shared/image-field/read-image-file';
import { fitMaster, uploadedArtwork } from './store-pod-logo';
import { artworkSizeError, PodProduct, PodVariant } from './store-pod-publishing';

export type ArtworkSource = 'logo' | 'custom';
export interface PreparedArtwork {
  name: string;
  preview: string;
  base64: string;
  width: number;
  height: number;
}

export async function prepareArtwork(file: File, product: PodProduct): Promise<PreparedArtwork> {
  const png = await uploadedArtwork(file);
  const image = await new Promise<SelectedImage>((resolve, reject) =>
    readImageFile(png, resolve, { error: () => reject(new Error('Could not read this image. Choose another file.')) }));
  const decoded = new Image();
  await new Promise<void>((resolve, reject) => {
    decoded.onload = () => resolve();
    decoded.onerror = () => reject(new Error('Choose a valid PNG, JPG or WebP image.'));
    decoded.src = image.dataUrl;
  });
  const fitted = fitMaster(decoded, product.minimum_width, product.minimum_height);
  const width = fitted ? product.minimum_width : decoded.naturalWidth;
  const height = fitted ? product.minimum_height : decoded.naturalHeight;
  const issue = artworkSizeError(width, height, product);
  if (issue) throw new Error(issue);
  return { name: file.name, preview: image.dataUrl, width, height,
    base64: fitted ? fitted.split(',')[1] : image.base64 };
}

export function optionLabels(variants: PodVariant[]): Map<string, string> {
  const colors = new Set(variants.map(v => v.color?.trim()));
  const sizes = new Set(variants.map(v => v.size?.trim()));
  const labels = variants.map(v => {
    const color = v.color?.trim(), size = v.size?.trim();
    return [colors.size > 1 || !size || sizes.size === 1 ? color : '', size]
      .filter(Boolean).join(' / ') || v.name;
  });
  const unique = new Set(labels);
  return new Map(variants.map((v, index) => [v.variant_id,
    unique.size === labels.length ? labels[index] : v.name]));
}
