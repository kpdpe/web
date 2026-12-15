import { apiTimestamp } from '../../shared/forms/api-date';
import {
  Opportunity,
  OPPORTUNITY_STAGES,
  opportunityOpen,
  followUpState,
} from './business-development.model';

export function validRevenue(value: number | null | undefined): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 1e12;
}
export function validProbability(value: number | null | undefined): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100;
}
export function weightedAnnualRevenue(
  amount: number | null,
  probability: number | null,
): number | null {
  return validRevenue(amount) && validProbability(probability)
    ? (amount * probability) / 100
    : null;
}
export function amountIssue(row: Opportunity) {
  if (!validRevenue(row.estimated_annual_revenue)) return 'Missing or invalid annual revenue';
  if (!/^[A-Z]{3}$/.test(row.revenue_currency || '')) return 'Missing or invalid currency';
  return '';
}
export function estimateIssue(row: Opportunity) {
  return (
    amountIssue(row) ||
    (validProbability(row.probability_percent) ? '' : 'Missing or invalid win probability')
  );
}
export function ownerName(row: Opportunity, self: string) {
  if (!row.owner_id.trim()) return 'Unassigned';
  const name = row.owner_display_name?.trim();
  if (name && !/[0-9a-f]{8}-[0-9a-f-]{27}/i.test(name) && name !== row.owner_id) return name;
  return row.owner_id === self ? 'Me' : 'Owner unavailable';
}
function boardItem(row: Opportunity, now: number, self: string) {
  const state = followUpState(row, now, 7);
  const missing =
    !row.next_action.trim() || ['Not scheduled', 'Completed', 'Cancelled'].includes(state);
  const owner = ownerName(row, self);
  const unassigned = !row.owner_id.trim();
  const status = missing ? 'Needs Action' : state;
  const priority =
    status === 'Overdue'
      ? 1
      : status === 'Due today'
        ? 2
        : missing
          ? 3
          : unassigned
            ? 4
            : status === 'Upcoming'
              ? 5
              : 6;
  const primary =
    priority <= 2
      ? 'Manage Follow-up'
      : missing
        ? 'Schedule Follow-up'
        : unassigned
          ? 'Assign Owner'
          : status === 'Upcoming'
            ? 'View Follow-up'
            : 'Edit Opportunity';
  const stage = OPPORTUNITY_STAGES.find((s) => s.value === row.stage)?.label || row.stage;
  const description = missing ? 'No next action scheduled' : row.next_action;
  const icon = /call|phone/i.test(description)
    ? 'telephone'
    : /mail/i.test(description)
      ? 'envelope'
      : 'calendar-event';
  const search = [row.organization_name, row.name, row.contact_name, owner, stage, description]
    .join(' ')
    .toLowerCase();
  const order =
    priority === 4
      ? apiTimestamp(row.create_date)
      : priority === 3
        ? apiTimestamp(row.follow_up_completed_at || '')
        : Date.parse(row.follow_up_date);
  return {
    row,
    stage,
    owner,
    unassigned,
    missing,
    status,
    priority,
    primary,
    description,
    icon,
    search,
    order: Number.isFinite(order) ? order : Infinity,
  };
}
export function businessDashboard(input: Opportunity[], now: number, self = '') {
  const rows = [...new Map(input.map((row) => [row.record_id, row])).values()];
  const current = new Date(now);
  const month = Date.UTC(current.getUTCFullYear(), current.getUTCMonth(), 1);
  const order = (field: 'create_date' | 'updated_at') => (a: Opportunity, b: Opportunity) =>
    (apiTimestamp(b[field]) || 0) - (apiTimestamp(a[field]) || 0) ||
    a.record_id.localeCompare(b.record_id);
  const sourceCounts = new Map<string, number>();
  rows.forEach((row) => {
    const source = row.source.trim() || 'Unknown';
    sourceCounts.set(source, (sourceCounts.get(source) || 0) + 1);
  });
  const open = rows.filter(opportunityOpen);
  const quarter = Date.UTC(current.getUTCFullYear(), Math.floor(current.getUTCMonth() / 3) * 3, 1);
  const hasEstimate = (row: Opportunity) => !amountIssue(row);
  const hasWeight = (row: Opportunity) => !estimateIssue(row);
  const items = open
    .map((row) => boardItem(row, now, self))
    .sort(
      (a, b) =>
        a.priority - b.priority ||
        a.order - b.order ||
        a.row.record_id.localeCompare(b.row.record_id),
    );
  const queues = {
    all: items.filter((item) => item.priority <= 5 || item.status === 'Time zone required'),
    overdue: items.filter((item) => item.status === 'Overdue'),
    today: items.filter((item) => item.status === 'Due today'),
    upcoming: items
      .filter((item) => item.status === 'Upcoming')
      .sort(
        (a, b) =>
          a.row.follow_up_date.localeCompare(b.row.follow_up_date) ||
          a.row.record_id.localeCompare(b.row.record_id),
      ),
    missing: items.filter((item) => item.missing),
    unassigned: items.filter((item) => item.unassigned),
  };
  const colors = [
    '#168480',
    '#a351ce',
    '#407de2',
    '#d2831c',
    '#6045a2',
    '#526478',
    '#357961',
    '#697599',
  ];
  const distribution = OPPORTUNITY_STAGES.map((stage, i) => ({
    ...stage,
    color: colors[i],
    count: open.filter((r) => r.stage === stage.value).length,
  })).filter((stage) => stage.count);
  const currencies = Array.from(
    new Set(open.filter(hasEstimate).map((row) => row.revenue_currency!)),
  );
  const revenue = currencies.map((currency) => {
    const estimated = open.filter((row) => row.revenue_currency === currency && hasEstimate(row));
    const weighted = estimated.filter(hasWeight);
    return {
      currency,
      estimated: estimated.reduce((n, row) => n + row.estimated_annual_revenue!, 0),
      weighted: weighted.length
        ? weighted.reduce(
            (n, row) =>
              n + weightedAnnualRevenue(row.estimated_annual_revenue!, row.probability_percent!)!,
            0,
          )
        : null,
      covered: weighted.length,
      stages: OPPORTUNITY_STAGES.filter(
        (stage) => stage.value !== 'won' && stage.value !== 'lost',
      ).map((stage) => ({
        label: stage.label,
        raw: estimated
          .filter((row) => row.stage === stage.value)
          .reduce((n, row) => n + row.estimated_annual_revenue!, 0),
        weighted: weighted
          .filter((row) => row.stage === stage.value)
          .reduce(
            (n, row) =>
              n + weightedAnnualRevenue(row.estimated_annual_revenue!, row.probability_percent!)!,
            0,
          ),
      })),
    };
  });
  return {
    queues,
    distribution,
    revenue,
    missingEstimates: open.filter((row) => !hasEstimate(row)).length,
    missingWeights: open.filter((row) => !hasWeight(row)).length,
    wonThisQuarter: rows.filter(
      (row) =>
        row.stage === 'won' &&
        apiTimestamp(row.closed_at || '') >= quarter &&
        apiTimestamp(row.closed_at || '') <= now,
    ).length,
    unknownWonDates: rows.filter(
      (row) => row.stage === 'won' && !Number.isFinite(apiTimestamp(row.closed_at || '')),
    ).length,
    active: rows.filter(opportunityOpen).length,
    newThisMonth: rows.filter(
      (row) => apiTimestamp(row.create_date) >= month && apiTimestamp(row.create_date) <= now,
    ).length,
    stages: OPPORTUNITY_STAGES.map((stage) => ({
      ...stage,
      count: rows.filter((row) => row.stage === stage.value).length,
    })),
    sources: [...sourceCounts].map(([label, count]) => ({
      label,
      count,
      percent: rows.length ? count / rows.length : 0,
    })),
    recent: [...rows].sort(order('create_date')).slice(0, 5),
    followUps: rows
      .filter(
        (row) =>
          opportunityOpen(row) &&
          row.follow_up_date &&
          row.follow_up_status !== 'completed' &&
          row.follow_up_status !== 'cancelled',
      )
      .sort(
        (a, b) =>
          a.follow_up_date.localeCompare(b.follow_up_date) ||
          a.record_id.localeCompare(b.record_id),
      )
      .slice(0, 5),
    attention: items
      .filter(
        (item) =>
          item.unassigned ||
          item.missing ||
          item.status === 'Overdue' ||
          (!item.row.email && !item.row.phone),
      )
      .slice(0, 5)
      .map((item) => item.row),
    wins: rows
      .filter((row) => row.stage === 'won')
      .sort(order('updated_at'))
      .slice(0, 5),
  };
}
