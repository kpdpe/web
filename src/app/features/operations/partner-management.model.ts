import type { Opportunity } from './business-development.model';
import { organizationDay } from '../../shared/ui/organization-date';

export const PARTNER_STATUSES = [
  { value: 'unclassified', label: 'Not Classified' },
  { value: 'prospect', label: 'Prospect' },
  { value: 'onboarding', label: 'Onboarding' },
  { value: 'active', label: 'Active' },
  { value: 'paused', label: 'Paused' },
  { value: 'ended', label: 'Ended' },
];
export const PARTNER_TYPES = [
  { value: 'unclassified', label: 'Not Classified' },
  { value: 'referral', label: 'Referral' },
  { value: 'implementation', label: 'Consulting / Implementation' },
  { value: 'technology', label: 'Technology / Integration' },
  { value: 'channel', label: 'Channel / White Label' },
  { value: 'community', label: 'Community / Association' },
  { value: 'corporate', label: 'Corporate Giving' },
  { value: 'other', label: 'Other' },
];
export function partnerStatus(row: Opportunity): string {
  return row.partner_status || 'unclassified';
}
export function partnerType(row: Opportunity): string {
  return row.partner_type || 'unclassified';
}
export function partnerOpen(row: Opportunity): boolean {
  return partnerStatus(row) !== 'ended';
}

export function partnerDateState(row: Opportunity, date: string | undefined, now: number): string {
  if (!partnerOpen(row)) return 'Ended';
  if (!date) return 'Not scheduled';
  const today = organizationDay(new Date(now).toISOString(), row.time_zone);
  if (!today) return 'Time zone required';
  if (date < today) return 'Overdue';
  if (date === today) return 'Due today';
  const horizon = new Date(Date.parse(today + 'T00:00:00Z') + 30 * 86400000)
    .toISOString()
    .slice(0, 10);
  return date <= horizon ? 'Due within 30 days' : 'Upcoming';
}
export function partnerAttention(row: Opportunity, now: number): string[] {
  if (!partnerOpen(row)) return [];
  const issues: string[] = [];
  if (partnerStatus(row) === 'unclassified') issues.push('Set relationship status');
  if (partnerType(row) === 'unclassified') issues.push('Classify partner type');
  if (!row.owner_id) issues.push('Assign an owner');
  if (!row.contact_name || (!row.email && !row.phone)) issues.push('Complete primary contact');
  if (!row.next_action) issues.push('Set a next action');
  if (!row.follow_up_date) issues.push('Schedule follow-up');
  if (partnerDateState(row, row.follow_up_date, now) === 'Overdue')
    issues.push('Follow-up overdue');
  const renewal = partnerDateState(row, row.renewal_date, now);
  if (['Overdue', 'Due today', 'Due within 30 days'].includes(renewal))
    issues.push('Renewal: ' + renewal.toLowerCase());
  return issues;
}
