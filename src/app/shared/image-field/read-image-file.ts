import { stringValue } from '../forms/value-conversion';

export interface SelectedImage {
  readonly dataUrl: string;
  readonly base64: string;
}

/** Read once for both preview and upload; callers retain their API's image format. */
export function readImageFile(
  file: File,
  selected: (image: SelectedImage) => void,
  options: { acceptedName?: RegExp; error?: (message: string) => void } = {},
): void {
  if (!file) return;
  if (options.acceptedName && !options.acceptedName.test(file.name)) {
    options.error?.('Select a JPG, BMP, GIF or PNG image.');
    return;
  }
  const reader = new FileReader();
  reader.onerror = () => options.error?.('Unable to read the selected image. Please retry.');
  reader.onload = () => {
    const dataUrl = stringValue(reader.result);
    selected({
      dataUrl,
      base64: dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl,
    });
  };
  reader.readAsDataURL(file);
}

/** Clear preview, form value, upload data, deletion marker, and picker as one operation. */
export function clearImageField(
  options: {
    clearUpload: () => void;
    preview: { set(value: string): void };
    field: { setValue(value: string): void };
    markDeleted: () => void;
    picker?: { clear(): void };
  },
  event?: Event,
): void {
  event?.stopPropagation();
  options.clearUpload();
  options.preview.set('');
  options.field.setValue('');
  options.markDeleted();
  options.picker?.clear();
}
