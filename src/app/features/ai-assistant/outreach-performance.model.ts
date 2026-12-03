export type PerformanceRecord = Record<string, unknown>;

export function performanceNumber(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

// This legacy query measures trackable delivered emails, not every message sent.
// Keep backend percentages (CTR uses opens as its denominator) unchanged.
export function emailPerformance(row: PerformanceRecord) {
  return {
    delivered: performanceNumber(row['trackable_mails']),
    opened: performanceNumber(row['opened_mails']),
    openRate: performanceNumber(row['open_rate']),
    clicked: performanceNumber(row['clicked_link_mails']),
    clickRate: performanceNumber(row['ctr']),
    converted: performanceNumber(row['converted_mails']),
    amount: performanceNumber(row['amount']) ?? 0,
  };
}

export function performanceTaskChannel(task: PerformanceRecord | undefined): string {
  const type = String(task?.['asset_type'] || task?.['channel'] || '').toLowerCase();
  if (type.includes('email')) return 'Email';
  if (type.includes('sms') || type.includes('text_message')) return 'SMS';
  if (/social|facebook|instagram|linkedin|twitter/.test(type)) return 'Social Media';
  return 'Outreach';
}
