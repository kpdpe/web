import { recordFromApi } from '../../core/api/api-response';

export interface ContactActivitySummary {
  format: 'contact-summary-v1';
  time_zone: string;
  as_of: string;
  total_contacts: number;
  invalid_date_count: number;
  daily_counts: readonly { day: string; count: number }[];
  recent: readonly Record<string, unknown>[];
}

export function contactActivitySummary(value: unknown): ContactActivitySummary {
  const data = recordFromApi(value);
  if (data?.['format'] !== 'contact-summary-v1' || !Array.isArray(data['daily_counts']) ||
      !Array.isArray(data['recent']) || !Number.isSafeInteger(data['total_contacts']) ||
      !Number.isSafeInteger(data['invalid_date_count']) || typeof data['time_zone'] !== 'string' ||
      typeof data['as_of'] !== 'string') {
    throw new Error('Contact activity summary is incomplete.');
  }
  for (const row of data['daily_counts']) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(row.day) || !Number.isSafeInteger(row.count) || row.count < 0)
      throw new Error('Contact activity count is invalid.');
  }
  return data as unknown as ContactActivitySummary;
}
