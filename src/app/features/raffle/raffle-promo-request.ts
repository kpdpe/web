import { PromoCodeForm } from '../../shared/promo-codes/promo-code-form';
import { categoryPromoRequest } from '../../shared/promo-codes/category-promo-request';
import { RaffleRecord } from './raffle.service';

export function rafflePromoRequest(
  value: ReturnType<PromoCodeForm['getRawValue']>,
  accountId: string,
  organizationId: string,
  promoCodeId: string,
  raffles: readonly RaffleRecord[],
) {
  return categoryPromoRequest(value, accountId, organizationId, promoCodeId, 'raffle',
    raffles.map(raffle => ({id: raffle.event_id ?? raffle.raffle_id ?? raffle.id ?? '', name: raffle.name ?? ''})),
  );
}
