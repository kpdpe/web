export const DEFAULT_STORE_PRODUCT_IMAGE = '/assets/store/default-product.png';
// Shared recommendation fallback policy for Class and Store. A failed asset never blocks actions.
export const DEFAULT_STORE_IMAGE = 'https://gany-content-145505076425.s3.amazonaws.com/00000000-0000-0000-0000-000000000000/image/shop/default_shop_image.png';
export function recommendedJourneyImage(result: Record<string, any>, values: Record<string, any>, fallback: string, failed: ReadonlySet<string>): string {
  const recommended = result['recommended_values'] || {};
  const images = Array.isArray(result['images']) ? result['images'] : [];
  const candidates = [result['image_url'], result['imageurl'], recommended['image_url'], recommended['imageurl'], values['image_url'], values['imageurl'], ...images.map((image: any) => image['image_url'])];
  return candidates.find(url => typeof url === 'string' && /^https?:\/\//i.test(url.trim()) && url.trim() !== fallback && !failed.has(url.trim()))?.trim() || '';
}

// Refresh only image fields. Product edits and custom uploads remain authoritative.
export function mergeStoreProductImages(current: unknown, latest: unknown): Record<string, any>[] {
  const items: Record<string, any>[] = Array.isArray(current) ? current : [];
  const incoming: Record<string, any>[] = Array.isArray(latest) ? latest : [];
  return items.map(item => {
    const source = incoming.find(candidate => item['image_generation_id'] && candidate['image_generation_id'] === item['image_generation_id'] &&
      candidate['client_item_id'] === item['client_item_id'] && candidate['name'] === item['name'] && candidate['description'] === item['description']);
    // The API uses a single space for unset image fields. Only a nonblank
    // image should prevent an automatic result from replacing the placeholder.
    const customImage = [item['image'], item['image_url'], item['image_uri']].some(value => {
      const url = typeof value === 'string' ? value.trim() : '';
      return url.length > 0 && !url.includes('default_shop_image') && url !== DEFAULT_STORE_PRODUCT_IMAGE;
    });
    if (!source || customImage) return item;
    return { ...item, image_url: source['image_url'], image_uri: source['image_uri'],
      image_generation_status: source['image_generation_status'], image_ai_generated: source['image_ai_generated'] };
  });
}
