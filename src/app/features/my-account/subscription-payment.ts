/** Resolve the subscription's saved method without exposing processor identifiers. */
export function subscriptionPaymentLabel(
  payment: Record<string, unknown> | undefined,
  rows: readonly Record<string, unknown>[],
): string {
  if (!payment) return 'Not configured';
  const row = rows.find((candidate) =>
    (payment['payment_method_id'] && candidate['payment_method_id'] === payment['payment_method_id']) ||
    (payment['payment_source_id'] && candidate['payment_source_id'] === payment['payment_source_id'] &&
      candidate['payment_source_type'] === payment['payment_source_type']),
  );
  const brand = String(row?.['fundType'] || payment['brand'] || payment['brand_of_card'] || '').trim();
  const lastFour = String(row?.['last_four'] || payment['last_four'] || payment['last4'] || '').trim();
  if (brand && /^\d{4}$/.test(lastFour)) return brand + ' •••• ' + lastFour;
  const name = String(payment['payment_source_name'] || '').trim();
  if (name && !/^(pm_|card_|src_)/.test(name)) return name;
  if (brand) return brand;
  return payment['payment_method_id'] || payment['payment_source_id']
    ? 'Saved payment method (details unavailable)' : 'Not configured';
}
