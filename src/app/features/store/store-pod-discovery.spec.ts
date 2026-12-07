import { catalogCategories, searchMerchandise } from './store-pod-discovery';
import { PodCategory, PodProduct } from './store-pod-publishing';

const category = (id: string, parent = ''): PodCategory => ({ category_id: id, parent_id: parent, name: id,
  description: '', image_url: '', featured: id === 'shirts', enabled: true, display_order: 0, product_count: 0 });

const item = (
  name: string,
  availability: PodProduct['availability'] = 'requires_details',
): PodProduct => ({
  name,
  template_id: name,
  availability,
  image_url: '',
  unavailable_reason: '',
  placement: '',
  minimum_width: 0,
  minimum_height: 0,
  variants: [],
});

describe('Merchandise discovery', () => {
  it('includes products outside featured categories and excludes unsupported products', () => {
    const products = [
      item('Classic T-Shirt'),
      item('Travel blanket'),
      item('Embroidered cap', 'unsupported'),
    ];
    products[0].category_id = 'shirts'; products[1].category_id = 'blankets'; products[2].category_id = 'hats';
    const categories = catalogCategories(products, ['shirts', 'blankets', 'hats'].map(id => category(id)));
    expect(categories.map((category) => category.key)).toEqual(['blankets', 'shirts']);
    expect(categories[0].products[0].name).toBe('Travel blanket');
    expect(searchMerchandise(products, 'BLANKET').map((product) => product.name)).toEqual([
      'Travel blanket',
    ]);
    expect(searchMerchandise(products, 'cap')).toEqual([]);
  });

  it('searches the full catalog before pagination, including descriptions', () => {
    const products = Array.from({ length: 100 }, (_, index) => item(`Product ${index}`));
    products[99].description = 'Recycled cotton travel accessory';
    expect(searchMerchandise(products, ' recycled  travel ')).toEqual([products[99]]);
    expect(searchMerchandise(products, 'missing')).toEqual([]);
  });

  it('does not display empty featured categories or invent catalog records', () => {
    expect(catalogCategories([], [category('mugs')])).toEqual([]);
    const mug = item('Coffee Mug');
    expect(catalogCategories([mug], [category('mugs')])).toEqual([]);
    mug.category_id = 'drinkware';
    const categories = catalogCategories([mug], [category('mugs'), category('drinkware', 'mugs')]);
    expect(categories.find(group => group.key === 'mugs')?.products).toEqual([mug]);
  });
});
