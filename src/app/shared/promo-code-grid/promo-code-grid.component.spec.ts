import { PromoCodeGridComponent } from './promo-code-grid.component';
describe('shared promo code grid', () => {
  it.each(['event', 'class', 'raffle', 'store'] as const)(
    'retains %s columns and identity',
    (category) => {
      const grid = new PromoCodeGridComponent();
      grid.category = category;
      grid.ngOnChanges({
        category: {
          currentValue: category,
          previousValue: undefined,
          firstChange: true,
          isFirstChange: () => true,
        },
      });
      expect(
        grid.columns.find(
          (column) => column.field === (category === 'raffle' ? 'raffles' : 'events'),
        ),
      ).toBeDefined();
      expect(grid.promoId({ promo_code_id: 'promo', id: 'fallback' })).toBe('promo');
      expect(grid.promoId({ id: 'fallback' })).toBe('fallback');
      expect(grid.columns.some((column) => column.field === 'type_value')).toBe(
        category === 'class',
      );
      const record = { id: 'selected' };
      const remove = vi.fn();
      grid.deleteRequested.subscribe(remove);
      grid.deleteRequested.emit(record);
      expect(remove).toHaveBeenCalledWith(record);
    },
  );
  it('forwards search and clear to the nested Syncfusion grid', () => {
    const grid = new PromoCodeGridComponent();
    const search = vi.fn();
    Object.assign(grid, { grid: { search } });
    grid.search('SAVE');
    grid.search('');
    expect(search.mock.calls).toEqual([['SAVE'], ['']]);
  });
});
