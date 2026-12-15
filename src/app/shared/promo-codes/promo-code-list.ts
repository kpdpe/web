import { arrayFromApi } from '../../core/api/api-response';
import { stringValue } from '../forms/value-conversion';
export type PromoCategory = 'event' | 'store' | 'raffle' | 'class';

interface PromoCategoryItem {
  readonly category_name?: string;
}

interface SourcePromoCode {
  readonly category?: string;
  readonly category_items?: readonly PromoCategoryItem[];
  readonly category_groups?: readonly {
    readonly category?: string;
    readonly category_items?: readonly PromoCategoryItem[];
  }[];
  readonly code?: string;
  readonly promo_code?: string;
  readonly promocode?: string;
}

/** Source PromoCodesComponent category selection and display mapping. */
export function promoCodesForCategory<T extends object>(
  rows: readonly T[],
  category: PromoCategory,
) {
  const matchingCategories: readonly string[] =
    category === 'event'
      ? ['event', 'ticket_type']
      : category === 'store'
        ? ['store', 'store_item']
        : [category];

  return rows
    .filter((row) => {
      const promo = row as SourcePromoCode;
      if (matchingCategories.includes(promo.category?.toLowerCase() ?? '')) return true;
      return (
        (category === 'event' || category === 'store') &&
        (promo.category_groups?.some((group) =>
          matchingCategories.includes(group.category?.toLowerCase() ?? ''),
        ) ??
          false)
      );
    })
    .map((row) => {
      const promo = row as SourcePromoCode;
      const names = promo.category_items?.length
        ? promo.category_items.map((item) => item.category_name)
        : [
            ...new Set(
              promo.category_groups?.flatMap(
                (group) => group.category_items?.map((item) => item.category_name) ?? [],
              ) ?? [],
            ),
          ];
      return {
        ...row,
        code: promo.code ?? promo.promo_code ?? promo.promocode ?? '',
        events: names.filter(Boolean).join(', '),
        ...(category === 'raffle' ? { raffles: names.filter(Boolean).join(', ') } : {}),
      };
    });
}

export function promoCodeRows<T extends object>(
  response: unknown,
  category: PromoCategory,
): readonly T[] {
  const keys =
    category === 'class'
      ? ['promo_codes', 'promocodes']
      : ['promoCodeList', 'promocodes', 'promoCodes'];
  const rows = promoCodesForCategory(arrayFromApi<T>(response, ...keys), category);
  if (category !== 'event' && category !== 'raffle') return rows;
  return rows.map((row) => {
    const value = row as Record<string, unknown>;
    return {
      ...row,
      activeText:
        value['activate_code'] === true ||
        stringValue(value['status_state']).toLowerCase() === 'active'
          ? 'Active'
          : 'Inactive',
    };
  });
}
