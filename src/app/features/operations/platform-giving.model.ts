import { organizationDay } from '../../shared/ui/organization-date';

export type GivingKind = 'donation' | 'pledge';
export interface GivingRecord {
  readonly issues?: string[];
  readonly days_overdue?: number | null;
  readonly record_id: string;
  readonly organization_id: string;
  readonly organization_name?: string;
  readonly kind: GivingKind;
  readonly donor_name?: string;
  readonly donor_email?: string;
  readonly contact_id?: string;
  readonly campaign?: string;
  readonly campaign_id?: string;
  readonly amount: number | null;
  readonly paid_amount?: number | null;
  readonly balance_amount?: number | null;
  readonly status_state?: string;
  readonly currency?: string;
  readonly time_zone?: string;
  readonly create_date?: string;
  readonly updated_at?: string;
  readonly due_date?: string;
  readonly payments?: GivingPayment[];
}
export interface GivingPayment {
  readonly payment_id: string;
  readonly amount: number;
  readonly create_date?: string;
  readonly transaction_id?: string;
  readonly accepted_manually: boolean;
}
export interface GivingPage {
  readonly items: GivingRecord[];
  readonly next_cursor: string;
  readonly runway: string;
  readonly kind: GivingKind;
}
export function validateGivingRecord(row: GivingRecord, kind: GivingKind): GivingRecord {
  if (
    !row ||
    row.kind !== kind ||
    !row.record_id ||
    !row.organization_id ||
    (row.amount !== null && !Number.isFinite(row.amount)) ||
    (kind === 'pledge' &&
      [row.paid_amount, row.balance_amount].some(
        (value) => value !== null && !Number.isFinite(value),
      ))
  ) {
    throw new Error('Giving record is incomplete. Refresh and retry.');
  }
  return row;
}
export function validateGivingPage(page: GivingPage, kind: GivingKind): GivingPage {
  if (
    !page ||
    page.kind !== kind ||
    !Array.isArray(page.items) ||
    typeof page.next_cursor !== 'string' ||
    !page.runway
  ) {
    throw new Error('Giving results are incomplete.');
  }
  page.items.forEach((row) => validateGivingRecord(row, kind));
  return page;
}
/** Display-only balance classification; never writes or recalculates the stored pledge balance. */
export function givingStatus(row: GivingRecord): string {
  if (row.kind === 'donation') return row.status_state?.trim() || 'Not recorded';
  if (row.balance_amount == null || row.amount == null) return 'Incomplete';
  if (row.balance_amount < 0) return 'Credit balance';
  if (row.balance_amount === 0) return 'No balance';
  return (row.paid_amount ?? 0) > 0 ? 'Partially paid' : 'Outstanding';
}
export function givingAttention(row: GivingRecord, now: number): string[] {
  const issues: string[] = [];
  if (!row.currency?.trim()) issues.push('Currency not recorded');
  if (!row.time_zone) issues.push('Organization time zone missing');
  if (row.amount == null) issues.push('Amount not recorded');
  if (row.kind === 'donation') {
    if (['failed', 'disputed', 'pending', 'refunded'].includes(row.status_state ?? ''))
      issues.push('Review ' + row.status_state + ' donation');
    if (!row.status_state?.trim()) issues.push('Payment status not recorded');
  } else {
    if (row.balance_amount == null || row.paid_amount == null)
      issues.push('Pledge balance incomplete');
    if ((row.balance_amount ?? 0) < 0) issues.push('Review credit balance');
    const due = organizationDay(row.due_date, row.time_zone ?? '');
    const today = organizationDay(new Date(now).toISOString(), row.time_zone ?? '');
    if ((row.balance_amount ?? 0) > 0 && due && today && due < today) issues.push('Pledge overdue');
  }
  return issues;
}
