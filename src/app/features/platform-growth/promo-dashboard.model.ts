import { apiTimestamp } from '../../shared/forms/api-date';
export interface PromoTransaction {
  id: string;
  record_kind?: string;
  payment_amount?: number | null;
  usage_discount_amount?: number | null;
  organization_id: string;
  organization: string;
  date: string;
  channel: string;
  status: string;
  currency: string;
  original_fee: number | null;
  discount_amount: number | null;
  final_fee: number | null;
  evidence: string;
  promo_id: string;
  promo_code: string;
  benefit_start: string | null;
  benefit_end: string | null;
}
export interface PromoBenefit {
  OrganizationID: string;
  PromoCodeID: string;
  Code: string;
  StartDateUtc: string;
  EndDateUtc: string;
  PercentDiscount: number;
  IsActive: boolean;
}
export interface PromoInventory {
  id: string;
  code: string;
  description?: string;
  status?: string;
  starts?: string | null;
  ends?: string | null;
  discount_target?: string;
  percent_discount?: number | null;
  duration_days?: number | null;
}
export interface PromoSnapshot {
  promo_codes?: PromoInventory[];
  transactions: PromoTransaction[];
  benefits: PromoBenefit[];
  as_of: string;
  time_zone: string;
  next_cursor: string;
  lookback_days: number;
}
export function validatePromoPage(page: PromoSnapshot): PromoSnapshot {
  if (
    !page ||
    !Array.isArray(page.transactions) ||
    !Array.isArray(page.benefits) ||
    typeof page.next_cursor !== 'string' ||
    (page.lookback_days !== 365 && page.lookback_days !== 0) ||
    !Number.isFinite(apiTimestamp(page.as_of))
  )
    throw new Error('Invalid promo dashboard response.');
  for (const row of page.transactions) {
    if (
      !row.id ||
      !row.organization_id ||
      typeof row.status !== 'string' ||
      typeof row.currency !== 'string' ||
      !Number.isFinite(apiTimestamp(row.date))
    )
      throw new Error('Incomplete transaction record.');
    for (const value of [row.original_fee, row.discount_amount, row.final_fee])
      if (value !== null && (typeof value !== 'number' || !Number.isFinite(value) || value < 0))
        throw new Error('Invalid recorded fee.');
  }
  for (const benefit of page.benefits) {
    if (
      !benefit.OrganizationID ||
      !benefit.PromoCodeID ||
      !benefit.Code ||
      !Number.isFinite(apiTimestamp(benefit.StartDateUtc)) ||
      !Number.isFinite(apiTimestamp(benefit.EndDateUtc))
    )
      throw new Error('Incomplete benefit record.');
  }
  return page;
}
export function promoTotals(rows: readonly PromoTransaction[]) {
  const recorded = rows.filter(
    (row) =>
      row.status.toLowerCase() === 'success' &&
      row.discount_amount !== null &&
      row.original_fee !== null &&
      row.final_fee !== null,
  );
  const discounted = recorded.filter((row) => row.discount_amount! > 0);
  return {
    original: discounted.reduce((sum, row) => sum + row.original_fee!, 0),
    discount: discounted.reduce((sum, row) => sum + row.discount_amount!, 0),
    final: discounted.reduce((sum, row) => sum + row.final_fee!, 0),
    transactions: discounted.length,
    organizations: new Set(discounted.map((row) => row.organization_id)).size,
    unavailable: rows.filter((row) => row.discount_amount === null).length,
  };
}

/** Separate a redemption from duplicate accounting records for the same promo. */
export function redemptionRows(rows: readonly PromoTransaction[]): PromoTransaction[] {
  const records = new Map<string, PromoTransaction>();
  for (const row of rows) {
    const id =
      row.record_kind === 'PaymentTransaction' && row.id.endsWith('-' + row.organization_id)
        ? row.id.slice(0, -(row.organization_id.length + 1))
        : row.id;
    const key =
      id + ':' + row.promo_id + ':' + (row.record_kind === 'platform_fee' ? 'fee' : 'usage');
    const previous = records.get(key);
    if (!previous || row.record_kind === 'PlatformPayment') records.set(key, { ...row, id });
  }
  return [...records.values()];
}
export function recordedDiscount(row: PromoTransaction): number | null {
  if (
    !['success', 'paid', 'discounted', 'redeemed', 'completed'].includes(row.status.toLowerCase())
  )
    return null;
  return row.record_kind === 'platform_fee' || !row.record_kind
    ? row.discount_amount
    : (row.usage_discount_amount ?? null);
}
