export type CommissionStatus =
  | 'Pending'
  | 'Available'
  | 'Payable'
  | 'Paid'
  | 'Redeemed'
  | 'Eligible'
  | 'Approved'
  | 'Reversed'
  | 'Cancelled'
  | 'Unknown';
export type CommissionAttention = 'verification' | 'failed' | 'release';

export interface PlatformCommission {
  readonly id: string;
  readonly referrerId: string;
  readonly referrer: string;
  readonly organizationId: string;
  readonly organization: string;
  readonly referrerType: string;
  readonly programId: string;
  readonly currency: string;
  readonly program: string;
  readonly source: string;
  readonly grossRevenue: number;
  readonly rate: number;
  readonly commission: number;
  readonly status: CommissionStatus;
  readonly earnedAt: Date;
  readonly releaseAt: Date | null;
  readonly paidAt: Date | null;
  readonly attention: CommissionAttention | null;
  readonly verificationHold?: boolean;
  readonly payoutFailed?: boolean;
  readonly nearingRelease?: boolean;
  readonly redemptionId?: string;
  readonly eligibilityReason?: string;
}

export interface CommissionFilters {
  readonly days: number;
  readonly program: string;
  readonly referrerType: string;
  readonly status: string;
  readonly search: string;
  readonly attention: CommissionAttention | null;
  readonly currency?: string;
}

export const COMMISSION_STATUSES: CommissionStatus[] = ['Pending', 'Available', 'Payable', 'Paid'];
export const SAMPLE_AS_OF = new Date('2026-10-12T19:00:00Z');
export const SAMPLE_TIME_ZONE = 'America/Los_Angeles';

/** Screenshot-inspired fixtures are opt-in and never represent a live balance. */
export function sampleCommissions(): PlatformCommission[] {
  const entries: [
    string,
    string,
    string,
    number,
    CommissionStatus,
    number,
    CommissionAttention | null,
  ][] = [
    ['Community Impact Co.', 'Hope for Tomorrow', 'Subscription', 18, 'Pending', 2, 'verification'],
    ['GoodWorks Media', 'Riverside Food Bank', 'Platform Fee', 15, 'Available', 6, null],
    ['Alex Johnson', 'Green Earth Initiative', 'Subscription', 12, 'Payable', 10, 'failed'],
    ['Faith Partners Network', 'City Youth Programs', 'Platform Fee', 6, 'Paid', 14, null],
    ['Impact Creators', 'Brighter Futures', 'Subscription', 9, 'Available', 17, 'release'],
    ['Community Impact Co.', 'Community Kitchen', 'Subscription', 6, 'Paid', 22, null],
    ['GoodWorks Media', 'Hope for Tomorrow', 'Subscription', 4.8, 'Available', 24, 'release'],
    ['Jordan Lee', 'Clean Water Collective', 'Platform Fee', 3, 'Available', 25, 'verification'],
    ['Purpose Partners', 'Community Kitchen', 'Subscription', 1.5, 'Available', 27, 'release'],
    ['Taylor Morgan', 'Animal Rescue Alliance', 'Platform Fee', 1.5, 'Available', 29, null],
    ['Community Impact Co.', 'Hope for Tomorrow', 'Subscription', 30, 'Paid', 41, null],
    ['Alex Johnson', 'Green Earth Initiative', 'Subscription', 12, 'Paid', 48, null],
    ['GoodWorks Media', 'Riverside Food Bank', 'Platform Fee', 15, 'Available', 55, null],
  ];
  return entries.map(
    ([referrer, organization, source, commission, status, daysAgo, attention], index) => {
      const earnedAt = new Date(SAMPLE_AS_OF.getTime() - daysAgo * 86_400_000);
      return {
        id: `SAMPLE-${String(index + 1).padStart(3, '0')}`,
        referrerId: referrer,
        referrer,
        organizationId: organization,
        organization,
        referrerType: ['Alex Johnson', 'Jordan Lee', 'Taylor Morgan'].includes(referrer)
          ? 'Individual'
          : 'Organization',
        programId: source === 'Subscription' ? 'subscription' : 'platform',
        currency: 'USD',
        program: source === 'Subscription' ? 'Subscription Partners' : 'Platform Partners',
        source: source as PlatformCommission['source'],
        grossRevenue: Math.round((commission / 0.3) * 100) / 100,
        rate: 0.3,
        commission,
        status,
        earnedAt,
        releaseAt: new Date(
          status === 'Paid'
            ? earnedAt.getTime() + 5 * 86_400_000
            : attention === 'release'
              ? SAMPLE_AS_OF.getTime() + 3 * 86_400_000
              : earnedAt.getTime() + 30 * 86_400_000,
        ),
        paidAt: status === 'Paid' ? new Date(earnedAt.getTime() + 5 * 86_400_000) : null,
        attention,
      };
    },
  );
}

export function filterCommissions(
  rows: readonly PlatformCommission[],
  filters: CommissionFilters,
  asOf: Date,
  previous = false,
): PlatformCommission[] {
  const end = asOf.getTime() - (previous ? filters.days * 86_400_000 : 0);
  const start = end - filters.days * 86_400_000;
  const search = filters.search.trim().toLocaleLowerCase();
  return rows
    .filter((row) => {
      const earned = row.earnedAt.getTime();
      return (
        earned > start &&
        earned <= end &&
        (!filters.program ||
          row.programId === filters.program ||
          row.program === filters.program) &&
        (!filters.currency || row.currency === filters.currency) &&
        (!filters.referrerType || row.referrerType === filters.referrerType) &&
        (!filters.status || row.status === filters.status) &&
        (!filters.attention || needsAttention(row, filters.attention)) &&
        (!search ||
          [row.referrer, row.organization, row.source, row.id].some((value) =>
            value.toLocaleLowerCase().includes(search),
          ))
      );
    })
    .sort(
      (first, second) =>
        (second.releaseAt?.getTime() ?? -Infinity) - (first.releaseAt?.getTime() ?? -Infinity),
    );
}

export function commissionTotal(
  rows: readonly PlatformCommission[],
  status?: CommissionStatus,
): number {
  return (
    rows.reduce(
      (cents, row) =>
        cents +
        ((status ? row.status === status : isEarned(row)) ? Math.round(row.commission * 100) : 0),
      0,
    ) / 100
  );
}

export function isEarned(row: PlatformCommission): boolean {
  return !['Reversed', 'Cancelled', 'Unknown'].includes(row.status);
}

export function needsAttention(row: PlatformCommission, attention: CommissionAttention): boolean {
  return attention === 'verification'
    ? (row.verificationHold ?? row.attention === attention)
    : attention === 'failed'
      ? (row.payoutFailed ?? row.attention === attention)
      : (row.nearingRelease ?? row.attention === attention);
}

export function commissionPartners(rows: readonly PlatformCommission[]) {
  const partners = new Map<
    string,
    {
      referrer: string;
      organizations: Set<string>;
      earned: number;
      paid: number;
      outstanding: number;
    }
  >();
  for (const row of rows) {
    if (!isEarned(row)) continue;
    const partner = partners.get(row.referrerId) ?? {
      referrer: row.referrer,
      organizations: new Set<string>(),
      earned: 0,
      paid: 0,
      outstanding: 0,
    };
    partner.organizations.add(row.organizationId);
    partner.earned += Math.round(row.commission * 100);
    partner[row.status === 'Paid' ? 'paid' : 'outstanding'] += Math.round(row.commission * 100);
    partners.set(row.referrerId, partner);
  }
  return [...partners.values()]
    .sort((a, b) => b.earned - a.earned)
    .map((partner, index) => ({
      rank: index + 1,
      referrer: partner.referrer,
      organizations: partner.organizations.size,
      earned: partner.earned / 100,
      paid: partner.paid / 100,
      outstanding: partner.outstanding / 100,
    }));
}

/** CSV exports escape both delimiters and spreadsheet formula prefixes. */
export function commissionCsv(rows: readonly PlatformCommission[], sample = true): string {
  const cell = (value: unknown): string => {
    let text = String(value ?? '');
    if (/^[\s]*[=+@-]/.test(text)) text = `'${text}`;
    return `"${text.replaceAll('"', '""')}"`;
  };
  const values: unknown[][] = [
    [
      sample ? 'Sample commission ID' : 'Commission ID',
      'Referrer',
      'Referred Organization',
      'Program',
      'Source',
      'Gross Revenue',
      'Rate',
      'Commission',
      'Currency',
      'Status',
      'Release Date (UTC)',
    ],
  ];
  for (const row of rows)
    values.push([
      row.id,
      row.referrer,
      row.organization,
      row.program,
      row.source,
      row.grossRevenue.toFixed(2),
      `${row.rate * 100}%`,
      row.commission.toFixed(2),
      row.currency,
      row.status,
      row.releaseAt?.toISOString() ?? '',
    ]);
  return '\uFEFF' + values.map((row) => row.map(cell).join(',')).join('\r\n');
}
