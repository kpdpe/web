import { organizationDay } from '../../shared/ui/organization-date';
/** Scheduled giving contract used by Web's RecurringGivingService. */
export interface RecurringDonation {
  readonly [key: string]: unknown;
  readonly schedule_payment_id: string;
  readonly schedule_type: string;
  readonly payee_account_id: string;
  readonly payee_account_name: string;
  readonly target_source_id: string;
  readonly target_source_name: string;
  readonly payment_source_name: string;
  readonly amount: number;
  readonly frequency: string;
  readonly start_date: string;
  readonly end_date?: string;
  readonly paid_date?: Date | null;
  readonly next_due_date?: string;
}

/** Retains Web's schedule calculation, with invalid dates handled explicitly. */
export function nextRecurringDonationDate(payment: RecurringDonation, today = new Date(organizationDay(new Date().toISOString(), String(payment['time_zone_name'] || payment['time_zone'] || '')) + 'T00:00:00')): string {
  const nextDate = new Date(payment.start_date.slice(0, 10) + 'T00:00:00');
  const endDate = payment.end_date ? new Date(payment.end_date.slice(0, 10) + 'T00:00:00') : null;
  if (Number.isNaN(nextDate.getTime()) || (endDate && Number.isNaN(endDate.getTime()))) {
    return 'Invalid Date';
  }

  while (nextDate < today) {
    switch (payment.frequency?.toLowerCase()) {
      case 'weekly':
        nextDate.setDate(nextDate.getDate() + 7);
        break;
      case 'bi-weekly':
        nextDate.setDate(nextDate.getDate() + 14);
        break;
      case 'monthly':
        nextDate.setMonth(nextDate.getMonth() + 1);
        break;
      case 'quarterly':
        nextDate.setMonth(nextDate.getMonth() + 3);
        break;
      case 'annually':
      case 'yearly':
        nextDate.setFullYear(nextDate.getFullYear() + 1);
        break;
      case '1st and 16th':
        if (nextDate.getDate() < 16) {
          nextDate.setDate(16);
        } else {
          nextDate.setDate(1);
          nextDate.setMonth(nextDate.getMonth() + 1);
        }
        break;
      default:
        return 'Invalid Frequency';
    }
  }
  return endDate && nextDate > endDate ? 'End Date Passed' : nextDate.toLocaleDateString('en-US');
}
