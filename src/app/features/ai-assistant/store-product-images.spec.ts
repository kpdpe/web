import { mergeStoreProductImages } from './journey-image';
const product = { client_item_id: 'a', image_generation_id: 'g', name: 'Coat', description: 'Warm', price: 25, image_generation_status: 'pending' };
const generated = { ...product, image_url: 'https://example.com/coat.png', image_uri: 's3://bucket/coat.png', image_generation_status: 'generated', image_ai_generated: true };
describe('Store product image refresh', () => {
  it('updates image fields without reverting price edits', () => {
    expect(mergeStoreProductImages([{ ...product, price: 30 }], [generated])[0]).toEqual({ ...generated, price: 30 });
  });
  it('replaces whitespace-only API image fields with generated product images', () => {
    const blank = { ...product, image: ' ', image_url: ' ', image_uri: ' ' };
    const refreshed = mergeStoreProductImages([blank], [generated])[0];
    expect(refreshed['image_url']).toBe(generated.image_url);
    expect(refreshed['image_uri']).toBe(generated.image_uri);
    expect(refreshed['image_generation_status']).toBe('generated');
    expect(refreshed['image_ai_generated']).toBe(true);
  });
  it('preserves custom uploads and changed descriptions', () => {
    for (const edited of [{ ...product, image: 'uploaded' }, { ...product, image_url: 'https://example.com/custom.png' }, { ...product, description: 'Changed' }])
      expect(mergeStoreProductImages([edited], [generated])[0]).toEqual(edited);
  });
  it('matches reordered products by identity and never restores deleted products', () => {
    const other = { ...product, client_item_id: 'b', image_generation_id: 'h' };
    expect(mergeStoreProductImages([other, product], [generated])[1]['image_url']).toBe(generated.image_url);
    expect(mergeStoreProductImages([], [generated])).toEqual([]);
  });
  it('shows a failed image status without changing product fields', () => {
    expect(mergeStoreProductImages([product], [{ ...product, image_generation_status: 'failed' }])[0]['image_generation_status']).toBe('failed');
  });
});
