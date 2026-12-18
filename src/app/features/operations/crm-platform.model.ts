export interface PlatformCrmContact {
  contact_id: string;
  organization_id: string;
  organization_name: string;
  name: string;
  email: string;
  contact_type: string;
  status_state: string;
  create_date: string | null;
  delivery_status: string;
  email_matches: number;
}
export interface CrmInventory {
  version: number;
  items: PlatformCrmContact[];
  total: number;
  page: number;
  page_size: number;
  read_at: string;
}
export interface CrmCurrencyTotal { currency: string; count: number; amount: number; }
export interface CrmHistoryMonth {
  month: string; new_contacts: number; donations: number; donors: number;
  delivered: number; engaged: number; currencies: CrmCurrencyTotal[];
}
export interface CrmOverview {
  version: number;
  metrics_version?: number;
  donations?: { count: number; currencies: CrmCurrencyTotal[]; unmatched: number };
  active_donors?: number;
  email?: { messages: number; delivered: number; engaged: number; clicked: number; failed: number; rate: number | null };
  history?: CrmHistoryMonth[];
  coverage?: { pacific_fallback_organizations?: number; organizations_without_zone: number; utc_fallback_organizations: number; contacts_without_date: number; donations_without_date: number; emails_without_date: number };
  total_contacts: number;
  organizations: number;
  types: { label: string; value: number }[];
  top_organizations: { organization_id: string; label: string; value: number }[];
  read_at: string;
}
const count = (value: unknown): value is number => Number.isSafeInteger(value) && Number(value) >= 0;
const id = (value: unknown): value is string => typeof value === 'string' && /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(value);
export function validateCrmInventory(value: CrmInventory, organization = ''): CrmInventory {
  if (value?.version !== 1 || !count(value.total) || !count(value.page) || value.page < 1 ||
      !count(value.page_size) || value.page_size < 1 || value.page_size > 100 ||
      !Array.isArray(value.items) || value.items.length > value.page_size || value.items.length > value.total) {
    throw new Error('CRM directory response is incomplete.');
  }
  const identities = new Set<string>();
  for (const row of value.items) {
    const key = row.organization_id + ':' + row.contact_id;
    if (!id(row.contact_id) || !id(row.organization_id) || (organization && row.organization_id !== organization) ||
        identities.has(key) || !['name', 'email', 'organization_name', 'contact_type', 'status_state', 'delivery_status']
          .every(field => typeof row[field as keyof PlatformCrmContact] === 'string') || !count(row.email_matches)) {
      throw new Error('CRM directory returned an invalid organization-contact record.');
    }
    identities.add(key);
  }
  return value;
}
export function validateCrmOverview(value: CrmOverview): CrmOverview {
  if (value?.version !== 1 || !count(value.total_contacts) || !count(value.organizations) ||
      value.organizations > value.total_contacts || !Array.isArray(value.types) ||
      !Array.isArray(value.top_organizations) || value.top_organizations.length > 5 ||
      value.types.some(row => typeof row.label !== 'string' || !count(row.value)) ||
      value.types.reduce((sum, row) => sum + row.value, 0) !== value.total_contacts ||
      value.top_organizations.some(row => !id(row.organization_id) || typeof row.label !== 'string' || !count(row.value) || row.value > value.total_contacts)) {
    throw new Error('CRM overview response is incomplete.');
  }
  if (value.metrics_version !== undefined) validateCrmMetrics(value);
  return value;
}

function validCurrencies(rows: CrmCurrencyTotal[] | undefined, expectedCount?: number): boolean {
  return Array.isArray(rows) && new Set(rows.map(row => row.currency)).size === rows.length &&
    rows.every(row => /^(?:[A-Z]{3}|Unknown)$/.test(row.currency) && count(row.count) &&
      Number.isFinite(row.amount) && row.amount >= 0) &&
    (expectedCount === undefined || rows.reduce((sum, row) => sum + row.count, 0) === expectedCount);
}
function validateCrmMetrics(value: CrmOverview): void {
  const donations = value.donations, email = value.email, history = value.history, coverage = value.coverage;
  if (value.metrics_version !== 1 || !donations || !email || !coverage ||
      !count(donations.count) || !count(donations.unmatched) || !validCurrencies(donations.currencies, donations.count) ||
      !count(value.active_donors) || value.active_donors! > value.total_contacts || value.active_donors! > donations.count ||
      ![email.messages, email.delivered, email.engaged, email.clicked, email.failed].every(count) ||
      email.delivered > email.messages || email.engaged > email.delivered || email.clicked > email.messages || email.failed > email.messages ||
      (email.delivered === 0 ? email.rate !== null :
        typeof email.rate !== 'number' || !Number.isFinite(email.rate) || Math.abs(email.rate - 100 * email.engaged / email.delivered) > 0.011) ||
      !['organizations_without_zone', 'utc_fallback_organizations', 'contacts_without_date', 'donations_without_date', 'emails_without_date'].every(key => count(coverage[key as keyof typeof coverage])) || !Array.isArray(history) || history.length !== 12 ||
      history.some((row, index) => !/^\d{4}-(0[1-9]|1[0-2])$/.test(row.month) ||
        (index > 0 && row.month <= history[index - 1].month) ||
        ![row.new_contacts, row.donations, row.donors, row.delivered, row.engaged].every(count) ||
        row.donors > row.donations || row.engaged > row.delivered || !validCurrencies(row.currencies, row.donations))) {
    throw new Error('CRM metrics response is incomplete or inconsistent.');
  }
}
