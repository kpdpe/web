import { dateValue } from '../forms/value-conversion';
import { PromoCodeForm } from './promo-code-form';


export function categoryPromoRequest(
  value: ReturnType<PromoCodeForm['getRawValue']>,
  accountId: string,
  organizationId: string,
  promoCodeId: string,
  category: 'event' | 'raffle' | 'class',
  items: readonly { id: string; name: string }[],
) {
  return {
    account_id: accountId,
    owner_account_id: organizationId,
    code_id: promoCodeId || undefined,
    promo_code: {
      promo_code_id: promoCodeId || '',
      organization_id: organizationId,
      code: value.promocode,
      description: value.description,
      promo_type: value.type,
      start_date: dateValue(value.start_date),
      end_date: dateValue(value.end_date),
      status_state: value.activate_code ? 'active' : 'inactive',
      category,
      category_items: value.applicableItems.map(id => ({
        category_id: id,
        category_name: items.find(item => item.id === id)?.name ?? '',
      })),
      code_attributes: {
        promo_code_category: category,
        percent_discount: value.type === '% Discount' ? value.type_value : 0,
        amount_discount: value.type === '$ Off' ? value.type_value : 0,
        count: 0,
        free_count: 0,
        count_limit: 0,
      },
    },
  };
}
