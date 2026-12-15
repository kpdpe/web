import { organizationDay } from '../../shared/ui/organization-date';
export interface DonationInformation {
  donor_name?: string;
  donor_email?: string;
  is_anonymous?: boolean;
  amount?: number;
  currency?: string;
  donation_date?: string;
  transaction_id: string;
  campaign_id: string;
  account_id: string;
  status: string;
  configuration_version: string;
  additional_info: { datafield_id: string; label: string; type: string; item_data: string }[];
}

export function displayAnswer(answer: DonationInformation['additional_info'][number]): string {
  if (answer.type !== 'Address' && answer.type !== 'MultipleChoice')
    return String(answer.item_data ?? '');
  try {
    const value: unknown = JSON.parse(answer.item_data);
    if (Array.isArray(value)) return value.filter((item) => typeof item === 'string').join(', ');
    if (value && typeof value === 'object')
      return Object.values(value)
        .filter((item) => typeof item === 'string' && item)
        .join(', ');
  } catch {
    /* Preserve historical data even if a previous format is not JSON. */
  }
  return String(answer.item_data ?? '');
}

export function additionalInformationCsv(rows: DonationInformation[]): string {
  const cell = (raw: string): string => {
    const value = String(raw ?? '');
    const safe =
      /^[\s\u0000-\u001f]*[=+@-]/.test(value) || /^[\t\r\n]/.test(value) ? "'" + value : value;
    return '"' + safe.replace(/"/g, '""') + '"';
  };
  const records = rows.flatMap((row) =>
    row.additional_info.map((answer) => [
      row.account_id,
      row.campaign_id,
      row.transaction_id,
      row.status,
      row.configuration_version,
      answer.datafield_id,
      answer.label || answer.datafield_id,
      displayAnswer(answer),
    ]),
  );
  return [
    [
      'Account ID',
      'Campaign ID',
      'Transaction ID',
      'Status',
      'Configuration version',
      'Field ID',
      'Question',
      'Answer',
    ],
    ...records,
  ]
    .map((record) => record.map(cell).join(','))
    .join('\r\n');
}

export function additionalInformationLoadError(status: number, apiMessage = ''): string {
  if (status === 401)
    return 'Your session has expired. Sign in again to load additional donor information.';
  if (status === 404 || (status === 403 && apiMessage === 'Missing Authentication Token')) {
    return 'The additional donor information report is unavailable on this server. The reporting API route must be restored.';
  }
  if (status === 403)
    return 'You do not have reporting access to this campaign. Ask your organization administrator to check your permissions.';
  if (status === 0)
    return 'Unable to reach the reporting service. Check your connection and try again.';
  if (status === 400)
    return 'The report request could not be accepted. Select the campaign again and retry.';
  if (status >= 500)
    return 'The reporting service could not load additional donor information. Try again; if the issue continues, contact support.';
  return 'Unable to load additional donor information. Please try again.';
}

export function donorIdentity(row: DonationInformation): { primary: string; email: string } {
  if (row.is_anonymous) return { primary: 'Anonymous Donor', email: '' };
  const name = row.donor_name?.trim() ?? '';
  const email = row.donor_email?.trim() ?? '';
  return { primary: name || email || 'Donor information unavailable', email };
}

export function paymentStatus(value: string): string {
  const status = (value || '').toLowerCase();
  const labels: Record<string, string> = {
    success: 'Paid',
    succeeded: 'Paid',
    paid: 'Paid',
    completed: 'Paid',
    pending: 'Pending',
    processing: 'Processing',
    failed: 'Failed',
    canceled: 'Canceled',
    cancelled: 'Canceled',
    refunded: 'Refunded',
    requires_action: 'Action required',
    requires_payment_method: 'Payment required',
  };
  return (
    labels[status] ||
    (status
      ? status.replace(/[_-]/g, ' ').replace(/^./, (letter) => letter.toUpperCase())
      : 'Unavailable')
  );
}

export function matchesDonation(row: DonationInformation, search: string): boolean {
  const identity = donorIdentity(row);
  const query = search.trim().toLocaleLowerCase();
  return [identity.primary, identity.email, row.transaction_id].some((value) =>
    value.toLocaleLowerCase().includes(query),
  );
}

export function intakeRange(period: string, custom: Date[], zone: string, now = new Date()) {
  const today = new Date(organizationDay(now.toISOString(), zone) + 'T00:00:00');
  let start = new Date(today),
    end = new Date(today);
  if (period === 'All Dates') return [];
  if (period === 'Custom Date Range') {
    if (
      custom.length !== 2 ||
      custom.some((d) => !(d instanceof Date) || !Number.isFinite(d.getTime())) ||
      custom[0] > custom[1]
    )
      return [];
    start = new Date(custom[0]);
    end = new Date(custom[1]);
  } else if (period === 'Last Year') {
    start.setFullYear(today.getFullYear() - 1, 0, 1);
    end.setMonth(0, 0);
  } else if (period === 'This Year') start.setMonth(0, 1);
  else start.setDate(start.getDate() - (period === 'Last 30 Days' ? 29 : 89));
  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);
  end.setDate(end.getDate() + 1);
  return [start, end];
}
