import type { StaffMember } from '../staff-member/staff-member.service';

export interface PlatformAccount {
  readonly issues?: string[];
  readonly record_id: string;
  readonly organization_id: string;
  readonly name?: string;
  readonly legal_name?: string;
  readonly profile_available: boolean;
  readonly status_state?: string;
  readonly email?: string;
  readonly phone?: string;
  readonly address?: string;
  readonly time_zone?: string;
  readonly currency?: string;
  readonly country?: string;
  readonly create_date?: string;
  readonly updated_at?: string;
  readonly plan?: string;
  readonly subscription_status?: string;
  readonly billing_cycle?: string;
  readonly require_action?: string;
  readonly organization_require_action?: string;
  readonly require_action_reason?: string;
  readonly tax_verification_failed?: boolean;
  readonly is_platform_account?: boolean;
  readonly staff?: StaffMember[];
}
export interface PlatformAccountsPage {
  readonly items: PlatformAccount[];
  readonly next_cursor: string;
  readonly runway: string;
}
export function validateAccount(row: PlatformAccount): PlatformAccount {
  if (
    !row ||
    !row.record_id ||
    row.organization_id !== row.record_id ||
    typeof row.profile_available !== 'boolean'
  )
    throw new Error('Account context is incomplete.');
  return row;
}
export function validateAccountsPage(page: PlatformAccountsPage): PlatformAccountsPage {
  if (!page || !Array.isArray(page.items) || typeof page.next_cursor !== 'string' || !page.runway)
    throw new Error('Account results are incomplete.');
  page.items.forEach(validateAccount);
  return page;
}
export function accountAttention(row: PlatformAccount): string[] {
  if (Array.isArray(row.issues) && row.issues.every(issue => typeof issue === 'string')) return row.issues;
  const issues: string[] = [];
  if (!row.profile_available || !row.name?.trim()) issues.push('Organization profile incomplete');
  if (!row.email?.trim()) issues.push('Contact email missing');
  if (!row.time_zone) issues.push('Organization time zone missing');
  if (!row.currency) issues.push('Organization currency missing');
  if (row.status_state === 'onboarding') issues.push('Account onboarding in progress');
  if (row.tax_verification_failed) issues.push('Tax-exempt verification needs review');
  const actions = [row.require_action, row.organization_require_action].filter(
    (value): value is string => !!value && value !== 'none',
  );
  for (const action of new Set(actions))
    issues.push('Required action: ' + action.replaceAll('_', ' '));
  return issues;
}
export function onboardingLabel(row: PlatformAccount): string {
  if (row.status_state === 'onboarding') return 'In progress';
  if (row.status_state === 'onboarded') return 'Recorded complete';
  return 'Not recorded';
}
