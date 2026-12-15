import { apiDate, apiTimestamp } from '../../shared/forms/api-date';
import { PlatformCommission, CommissionStatus } from './commission-dashboard.model';

export interface CommissionPolicy {
  id: string;
  name: string;
  program_id: string;
  description: string;
  hold_days: number;
  require_verified_nonprofit: boolean | null;
}

export interface PlatformCommissionPage {
  commissions: Record<string, unknown>[];
  policies: CommissionPolicy[];
  next_cursor: string;
  as_of: string;
  time_zone: string;
  lookback_days: number;
}

export interface CommissionSnapshot {
  rows: PlatformCommission[];
  policies: CommissionPolicy[];
  asOf: Date;
  timeZone: string;
}

export function normalizeCommissionPage(page: PlatformCommissionPage): CommissionSnapshot {
  if (
    !page ||
    !Array.isArray(page.commissions) ||
    !Array.isArray(page.policies) ||
    typeof page.next_cursor !== 'string' ||
    page.lookback_days !== 180 ||
    !Number.isFinite(apiTimestamp(page.as_of))
  ) {
    throw new Error('Invalid platform commission response.');
  }
  const number = (value: unknown): number => {
    if (
      (typeof value !== 'number' && typeof value !== 'string') ||
      value === '' ||
      !Number.isFinite(Number(value))
    )
      throw new Error('Invalid commission amount.');
    return Number(value);
  };
  const date = (value: unknown): Date | null => {
    if (value == null) return null;
    if (typeof value !== 'string' || !Number.isFinite(apiTimestamp(value)))
      throw new Error('Invalid commission date.');
    return apiDate(value);
  };
  const statuses: CommissionStatus[] = [
    'Pending',
    'Available',
    'Payable',
    'Paid',
    'Redeemed',
    'Eligible',
    'Approved',
    'Reversed',
    'Cancelled',
  ];
  const rows = page.commissions.map((row) => {
    const earnedAt = date(row['earned_at']);
    if (!earnedAt || !row['id'] || !row['referrer_id'] || !row['organization_id'])
      throw new Error('Incomplete commission record.');
    return {
      id: String(row['id']),
      referrerId: String(row['referrer_id']),
      referrer: String(row['referrer'] || row['referrer_id']),
      organizationId: String(row['organization_id']),
      organization: String(row['organization'] || row['organization_id']),
      referrerType: String(row['referrer_type'] || 'Unknown'),
      programId: String(row['program_id'] || ''),
      program: String(row['program'] || row['program_id'] || 'Unassigned'),
      source: String(row['source'] || 'Unknown'),
      currency: /^[A-Z]{3}$/.test(String(row['currency'])) ? String(row['currency']) : 'XXX',
      grossRevenue: number(row['gross_revenue']),
      rate: number(row['rate']),
      commission: number(row['commission']),
      status: statuses.find((status) => status.toLowerCase() === row['status']) ?? 'Unknown',
      earnedAt,
      releaseAt: date(row['release_at']),
      paidAt: date(row['paid_at']),
      attention: null,
      verificationHold: row['verification_hold'] === true,
      payoutFailed: row['payout_failed'] === true,
      nearingRelease: row['nearing_release'] === true,
      redemptionId: String(row['redemption_id'] || ''),
      eligibilityReason: String(row['eligibility_reason'] || ''),
    };
  });
  let timeZone = page.time_zone || '';
  try {
    if (timeZone) new Intl.DateTimeFormat('en-US', { timeZone });
  } catch {
    timeZone = '';
  }
  return { rows, policies: page.policies, asOf: apiDate(page.as_of), timeZone };
}
