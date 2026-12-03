/** Generated asset storage identity is separate from its HTTP preview URL. */
export function imageS3Uri(value: unknown): string {
  if (typeof value === 'string') return value.trim().startsWith('s3://') ? value.trim() : '';
  if (!value || typeof value !== 'object' || Array.isArray(value)) return '';
  const record = value as Record<string, unknown>;
  for (const key of ['S3Uri', 's3_uri', 'image_uri', 's3Uri']) {
    const uri = imageS3Uri(record[key]);
    if (uri) return uri;
  }
  return '';
}

export function rawImageBase64(value: unknown): string {
  if (typeof value !== 'string') return '';
  const text = value.trim();
  if (/^(https?:|s3:)/i.test(text)) return '';
  if (text.startsWith('data:image/'))
    return text.includes(',') ? text.slice(text.indexOf(',') + 1) : '';
  return text;
}

/** Local replacement wins over an older generated asset; deletion suppresses both sources. */
export function channelImageRequest(
  options: {
    localImage?: unknown;
    generatedImage?: unknown;
    savedImageUrl?: unknown;
    deleted?: boolean;
  },
  field: 'image' | 'base64_image' = 'base64_image',
  empty: null | undefined = undefined,
): {
  image?: string | null;
  base64_image?: string | null;
  image_uri?: string;
  image_url?: string;
} {
  const local = options.deleted ? '' : rawImageBase64(options.localImage);
  const uri = options.deleted || local ? '' : imageS3Uri(options.generatedImage);
  const saved = typeof options.savedImageUrl === 'string' ? options.savedImageUrl.trim() : '';
  return {
    [field]: local || empty,
    image_uri: uri || undefined,
    image_url:
      !options.deleted && !local && !uri && saved && !imageS3Uri(saved) ? saved : undefined,
  };
}

/** Normalize structured AI journey payloads, including images on nested inventory records. */
export function normalizeAiImageSources<T>(value: T): T {
  if (Array.isArray(value)) return value.map(normalizeAiImageSources) as T;
  if (!value || typeof value !== 'object' || value instanceof Date) return value;
  const source = value as Record<string, unknown>;
  const result: Record<string, unknown> = Object.fromEntries(
    Object.entries(source).map(([key, item]) => [key, normalizeAiImageSources(item)]),
  );
  const uri = imageS3Uri(source);
  if (source['delete_image'] === true) {
    for (const field of [
      'S3Uri',
      's3_uri',
      's3Uri',
      'image_uri',
      'image_url',
      'base64_image',
      'image',
    ])
      delete result[field];
  } else if (uri) {
    result['image_uri'] = uri;
    delete result['base64_image'];
    if (typeof result['image'] === 'string') delete result['image'];
    delete result['image_url'];
  } else {
    for (const field of ['base64_image', 'image']) {
      if (typeof result[field] === 'string' && result[field].startsWith('data:image/'))
        result[field] = rawImageBase64(result[field]);
    }
  }
  return result as T;
}
