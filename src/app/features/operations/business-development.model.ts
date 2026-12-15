import { PARTNER_STATUSES, PARTNER_TYPES } from './partner-management.model';
import { organizationDay } from '../../shared/ui/organization-date';

export const OPPORTUNITY_STAGES = [
  { value: 'new', label: 'New' },
  { value: 'qualified', label: 'Qualified' },
  { value: 'demo', label: 'Demo / Discovery' },
  { value: 'proposal', label: 'Proposal' },
  { value: 'negotiation', label: 'Negotiation' },
  { value: 'won', label: 'Won' },
  { value: 'lost', label: 'Lost' },
  { value: 'nurture', label: 'Nurture' },
];
export interface Opportunity {
  readonly owner_display_name?: string;
  readonly estimated_annual_revenue?: number | null;
  readonly revenue_currency?: string;
  readonly probability_percent?: number | null;
  readonly expected_close_date?: string;
  readonly follow_up_status?: 'scheduled' | 'completed' | 'cancelled';
  readonly follow_up_completed_at?: string | null;
  readonly closed_at?: string | null;

  readonly partner_status?: string;
  readonly partner_type?: string;
  readonly partner_reason?: string;
  readonly agreement_reference?: string;
  readonly renewal_date?: string;
  readonly record_id: string;
  readonly version: number;
  readonly name: string;
  readonly organization_name: string;
  readonly kind: 'organization' | 'partnership';
  readonly stage: string;
  readonly contact_name: string;
  readonly email: string;
  readonly phone: string;
  readonly source: string;
  readonly owner_id: string;
  readonly next_action: string;
  readonly follow_up_date: string;
  readonly time_zone: string;
  readonly close_reason: string;
  readonly linked_account_id: string;
  readonly create_date: string;
  readonly updated_at: string;
  readonly activity?: OpportunityActivity[];
  readonly more_activity?: boolean;
}
export interface OpportunityActivity {
  readonly version: number;
  readonly actor_id: string;
  readonly create_date: string;
  readonly action: string;
  readonly changed_fields: string[];
  readonly stage: string;
  readonly note: string;
}
export interface OpportunityPage {
  readonly items: Opportunity[];
  readonly next_cursor: string;
  readonly runway: string;
}
export interface OpportunitySave {
  readonly complete_and_schedule?: boolean;
  readonly estimated_annual_revenue?: number | null;
  readonly revenue_currency?: string;
  readonly probability_percent?: number | null;
  readonly expected_close_date?: string;
  readonly follow_up_status?: 'scheduled' | 'completed' | 'cancelled';
  readonly follow_up_completed_at?: string | null;
  readonly closed_at?: string | null;

  readonly partner_status?: string;
  readonly partner_type?: string;
  readonly partner_reason?: string;
  readonly agreement_reference?: string;
  readonly renewal_date?: string;
  readonly record_id: string;
  readonly version: number;
  readonly name: string;
  readonly organization_name: string;
  readonly kind: string;
  readonly stage: string;
  readonly contact_name: string;
  readonly email: string;
  readonly phone: string;
  readonly source: string;
  readonly next_action: string;
  readonly follow_up_date: string;
  readonly time_zone: string;
  readonly close_reason: string;
  readonly linked_account_id: string;
  readonly assignment: string;
  readonly assigned_owner_id?: string;
  readonly note: string;
}
export function validateOpportunity(row: Opportunity): Opportunity {
  const textFields: (keyof Opportunity)[] = [
    'name',
    'organization_name',
    'contact_name',
    'email',
    'phone',
    'source',
    'owner_id',
    'next_action',
    'follow_up_date',
    'time_zone',
    'close_reason',
    'linked_account_id',
    'create_date',
    'updated_at',
  ];
  if (
    !row ||
    !row.record_id ||
    !Number.isInteger(row.version) ||
    row.version < 1 ||
    textFields.some((field) => typeof row[field] !== 'string') ||
    !row.name ||
    !row.organization_name ||
    !['organization', 'partnership'].includes(row.kind) ||
    !OPPORTUNITY_STAGES.some((stage) => stage.value === row.stage) ||
    typeof row.owner_id !== 'string' ||
    typeof row.follow_up_date !== 'string'
  ) {
    throw new Error('Opportunity data is incomplete. Refresh the pipeline.');
  }
  // Incomplete historical estimates are visible for correction, but never counted as weighted.
  if (
    (row.estimated_annual_revenue != null && typeof row.estimated_annual_revenue !== 'number') ||
    (row.probability_percent != null && typeof row.probability_percent !== 'number') ||
    (row.revenue_currency != null && typeof row.revenue_currency !== 'string') ||
    (row.owner_display_name != null && typeof row.owner_display_name !== 'string') ||
    (row.follow_up_status !== undefined &&
      !['scheduled', 'completed', 'cancelled'].includes(row.follow_up_status))
  )
    throw new Error('Opportunity tracking data is invalid. Refresh the pipeline.');
  if (row.kind === 'partnership') {
    const partnerFields = [
      'partner_status',
      'partner_type',
      'partner_reason',
      'agreement_reference',
      'renewal_date',
    ] as const;
    if (
      partnerFields.some((field) => row[field] !== undefined && typeof row[field] !== 'string') ||
      (row.partner_status &&
        !PARTNER_STATUSES.some((status) => status.value === row.partner_status)) ||
      (row.partner_type && !PARTNER_TYPES.some((type) => type.value === row.partner_type))
    )
      throw new Error('Partner relationship data is incomplete. Refresh the directory.');
  }
  return row;
}
export function validateOpportunityPage(page: OpportunityPage): OpportunityPage {
  if (!page || !Array.isArray(page.items) || typeof page.next_cursor !== 'string' || !page.runway)
    throw new Error('Pipeline results are incomplete.');
  page.items.forEach(validateOpportunity);
  return page;
}
export function opportunityOpen(row: Opportunity): boolean {
  return row.stage !== 'won' && row.stage !== 'lost';
}
export function followUpState(row: Opportunity, now: number, windowDays?: number): string {
  if (row.follow_up_status === 'completed') return 'Completed';
  if (row.follow_up_status === 'cancelled') return 'Cancelled';
  if (!opportunityOpen(row)) return 'Closed';
  if (
    !row.follow_up_date ||
    !/^\d{4}-\d{2}-\d{2}$/.test(row.follow_up_date) ||
    !Number.isFinite(Date.parse(row.follow_up_date)) ||
    new Date(row.follow_up_date).toISOString().slice(0, 10) !== row.follow_up_date
  )
    return 'Not scheduled';
  const today = organizationDay(new Date(now).toISOString(), row.time_zone);
  if (!today) return 'Time zone required';
  return row.follow_up_date < today
    ? 'Overdue'
    : row.follow_up_date === today
      ? 'Due today'
      : windowDays !== undefined &&
          Date.parse(row.follow_up_date) - Date.parse(today) > windowDays * 86400000
        ? 'Later'
        : 'Upcoming';
}
export function opportunityAttention(row: Opportunity, now: number): string[] {
  if (!opportunityOpen(row)) return [];
  const issues: string[] = [];
  if (!row.owner_id) issues.push('Assign an owner');
  if (!row.next_action.trim()) issues.push('Set a next action');
  if (
    !row.follow_up_date ||
    row.follow_up_status === 'completed' ||
    row.follow_up_status === 'cancelled'
  )
    issues.push('Schedule next follow-up');
  if (followUpState(row, now) === 'Overdue') issues.push('Follow-up overdue');
  if (!row.email && !row.phone) issues.push('Contact information missing');
  return issues;
}
/** Date-picker values are calendar dates, not instants to shift between time zones. */
export function calendarDate(value: Date | null): string {
  return value && Number.isFinite(value.getTime())
    ? `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}`
    : '';
}
