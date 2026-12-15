import { promoCodesForCategory } from './promo-code-list';

describe('Source shared PromoCodesComponent list contract', () => {
  const rows = [
    { code: 'EVENT', category: 'EVENT', category_items: [{ category_name: 'Gala' }] },
    { code: 'TICKET', category: 'ticket_type' },
    {
      code: 'MIXED',
      category_groups: [
        { category: 'event', category_items: [{ category_name: 'Gala' }] },
        {
          category: 'ticket_type',
          category_items: [{ category_name: 'Gala' }, { category_name: 'VIP' }],
        },
      ],
    },
    { code: 'STORE', category: 'store_item' },
    { code: 'GROUPSTORE', category_groups: [{ category: 'store' }] },
    { code: 'CLASS', category: 'class' },
    { code: 'RAFFLE', category: 'raffle', category_items: [{ category_name: 'Community Raffle' }] },
    { code: 'SUBSCRIPTION', category: 'subscription' },
  ];

  it('keeps event and ticket categories and deduplicates grouped names', () => {
    const result = promoCodesForCategory(rows, 'event');
    expect(result.map((row) => row.code)).toEqual(['EVENT', 'TICKET', 'MIXED']);
    expect(result[0].events).toBe('Gala');
    expect(result[2].events).toBe('Gala, VIP');
    expect(rows[2]).not.toHaveProperty('events');
  });

  it('separates store, class and raffle lists without including subscription promos', () => {
    expect(promoCodesForCategory(rows, 'store').map((row) => row.code)).toEqual([
      'STORE',
      'GROUPSTORE',
    ]);
    expect(promoCodesForCategory(rows, 'class').map((row) => row.code)).toEqual(['CLASS']);
    expect(promoCodesForCategory(rows, 'raffle').map((row) => row.code)).toEqual(['RAFFLE']);
    expect(promoCodesForCategory(rows, 'raffle')[0].raffles).toBe('Community Raffle');
  });

  it('preserves flat-category name precedence and target legacy code aliases', () => {
    expect(
      promoCodesForCategory(
        [
          {
            category: 'class',
            promo_code: 'CLASS20',
            category_items: [{ category_name: 'Art' }],
            category_groups: [{ category: 'class', category_items: [{ category_name: 'Other' }] }],
          },
        ],
        'class',
      )[0],
    ).toMatchObject({ code: 'CLASS20', events: 'Art' });
  });
});
