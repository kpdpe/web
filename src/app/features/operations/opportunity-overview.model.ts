import { displayZone } from '../../shared/ui/organization-date';
import { amountIssue, validProbability } from './business-dashboard.model';
import { apiTimestamp } from '../../shared/forms/api-date';
import {
  Opportunity,
  OpportunityActivity,
  opportunityOpen,
  followUpState,
  OPPORTUNITY_STAGES,
} from './business-development.model';
import {
  partnerDateState,
  partnerStatus,
  partnerType,
  PARTNER_STATUSES,
  PARTNER_TYPES,
} from './partner-management.model';
import { ownerName, weightedAnnualRevenue } from './business-dashboard.model';

const descriptions: Record<string, string> = {
  owner_id: 'Opportunity owner updated',
  stage: 'Sales stage updated',
  partner_status: 'Relationship status updated',
  next_action: 'Next action updated',
  follow_up_date: 'Follow-up updated',
  follow_up_status: 'Follow-up updated',
  linked_account_id: 'Organization link updated',
  agreement_reference: 'Agreement updated',
  renewal_date: 'Renewal date updated',
  estimated_annual_revenue: 'Revenue estimate updated',
  probability_percent: 'Win probability updated',
  expected_close_date: 'Expected close date updated',
};
export function activityTitle(event: OpportunityActivity) {
  if (event.action === 'Created opportunity') return 'Opportunity created';
  if (event.action !== 'Updated opportunity') return event.action || 'Opportunity updated';
  const changed = event.changed_fields || [];
  if (!changed.length && event.note?.trim()) return 'Internal note added';
  if (changed.length === 1) return descriptions[changed[0]] || 'Opportunity updated';
  return changed.length > 1
    ? 'Opportunity updated · ' + changed.length + ' fields'
    : 'Opportunity updated';
}
export function activityTime(value: string, zone: string) {
  const time = apiTimestamp(value);
  if (!Number.isFinite(time)) return 'Time not recorded';
  zone = displayZone(zone);
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: zone,
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      timeZoneName: 'short',
    }).format(time);
  } catch {
    return 'Invalid organization time zone';
  }
}
export function opportunityOverview(row: Opportunity, now: number, self: string) {
  const partner = row.kind === 'partnership';
  const active =
    opportunityOpen(row) && (!partner || !['paused', 'ended'].includes(partnerStatus(row)));
  const status = followUpState(row, now);
  const pending = !['Completed', 'Cancelled', 'Not scheduled', 'Closed'].includes(status);
  const renewal = partnerDateState(row, row.renewal_date, now);
  const renewalDue = partner && ['Overdue', 'Due today', 'Due within 30 days'].includes(renewal);
  const steps: { label: string; hint: string; icon: string; action: string; button: string }[] = [];
  if (active) {
    if (!row.owner_id.trim())
      steps.push({
        label: 'Assign an opportunity owner',
        hint: 'Choose who will manage this relationship.',
        icon: 'person-plus',
        action: 'Assign Owner',
        button: 'Assign owner',
      });
    if (!row.next_action.trim() || ['Completed', 'Cancelled'].includes(status))
      steps.push({
        label: 'Define the next action',
        hint: 'Record what should happen next.',
        icon: 'list-task',
        action: 'Set Next Action',
        button: 'Set action',
      });
    if (!pending)
      steps.push({
        label: 'Schedule a follow-up',
        hint: 'Choose when to contact this prospect.',
        icon: 'calendar-plus',
        action: 'Schedule Follow-up',
        button: 'Schedule',
      });
    if (status === 'Overdue')
      steps.push({
        label: 'Review overdue follow-up',
        hint: row.next_action,
        icon: 'clock',
        action: 'Manage Follow-up',
        button: 'Review',
      });
    if (renewalDue)
      steps.push({
        label: 'Review agreement renewal',
        hint: renewal,
        icon: 'file-earmark-text',
        action: 'Manage Agreement',
        button: 'Review agreement',
      });
  }
  const events = [...(row.activity || [])].sort(
    (a, b) =>
      (apiTimestamp(b.create_date) || 0) - (apiTimestamp(a.create_date) || 0) ||
      b.version - a.version,
  );
  const owner = ownerName(row, self);
  const revenue = amountIssue(row) ? null : row.estimated_annual_revenue;
  const probability = validProbability(row.probability_percent) ? row.probability_percent : null;
  const parts = row.contact_name.trim().split(/\s+/);
  const initials = (
    parts[0].slice(0, 1) + (parts.length > 1 ? parts[parts.length - 1].slice(0, 1) : '')
  ).toUpperCase();
  const phone = row.phone.replace(/[\s().-]/g, '');
  return {
    partner,
    active,
    status,
    pending,
    renewal,
    renewalDue,
    steps,
    owner,
    revenue,
    probability,
    weighted: weightedAnnualRevenue(revenue ?? null, probability ?? null),
    kind: partner ? 'Partnership' : 'Organization',
    stage: OPPORTUNITY_STAGES.find((stage) => stage.value === row.stage)?.label || 'Not recorded',
    relationship:
      PARTNER_STATUSES.find((item) => item.value === partnerStatus(row))?.label || 'Not Classified',
    type: PARTNER_TYPES.find((item) => item.value === partnerType(row))?.label || 'Not Classified',
    initials,
    phone: /^\+?[0-9]{3,20}$/.test(phone) ? 'tel:' + phone : '',
    events: events.map((event) => ({
      event,
      title: activityTitle(event),
      time: activityTime(event.create_date, row.time_zone),
      actor:
        event.actor_id && event.actor_id === row.owner_id && owner !== 'Owner unavailable'
          ? owner
          : event.actor_id && event.actor_id === self
            ? 'Me'
            : 'Platform operator',
    })),
  };
}
