export interface DonationInformation {
  transaction_id: string;
  campaign_id: string;
  account_id: string;
  status: string;
  configuration_version: string;
  additional_info: { datafield_id: string; label: string; type: string; item_data: string }[];
}

export function displayAnswer(answer: DonationInformation['additional_info'][number]): string {
  if (answer.type !== 'Address' && answer.type !== 'MultipleChoice') return answer.item_data;
  try {
    const value: unknown = JSON.parse(answer.item_data);
    if (Array.isArray(value)) return value.filter(item => typeof item === 'string').join(', ');
    if (value && typeof value === 'object') return Object.values(value).filter(item => typeof item === 'string' && item).join(', ');
  } catch { /* Preserve historical data even if a previous format is not JSON. */ }
  return answer.item_data;
}

export function additionalInformationCsv(rows: DonationInformation[]): string {
  const cell = (value: string): string => {
    const safe = /^[\s\u0000-\u001f]*[=+@-]/.test(value) || /^[\t\r\n]/.test(value) ? "'" + value : value;
    return '"' + safe.replace(/"/g, '""') + '"';
  };
  const records = rows.flatMap(row => row.additional_info.map(answer => [row.account_id, row.campaign_id,
    row.transaction_id, row.status, row.configuration_version, answer.datafield_id, answer.label, displayAnswer(answer)]));
  return [['Account ID', 'Campaign ID', 'Transaction ID', 'Status', 'Configuration version', 'Field ID', 'Question', 'Answer'], ...records]
    .map(record => record.map(cell).join(',')).join('\r\n');
}
