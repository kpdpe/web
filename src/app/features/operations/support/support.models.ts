export interface SupportIncident {
  case_type?: string;
  is_manual?: boolean;
  channel?: string;
  record_id?: string;
  record_type?: string;
  description?: string;
  created_by?: string;
  is_historical: boolean;
  incident_id: string;
  incident_number: string;
  generation: string;
  version: number;
  title: string;
  severity: string;
  status: string;
  listener_status: string;
  service: string;
  component: string;
  source: string;
  environment: string;
  runway: string;
  organization_id: string | null;
  organization_name: string;
  assigned_to: string;
  owner: string;
  occurrences: number;
  created_at: number;
  first_seen: number;
  last_seen: number;
  updated_at: number;
  resolved_at: number | null;
  runbook_url: string;
  diagnostics: Record<string, unknown>;
  event_data: Record<string, unknown>;
}
export interface SupportSummary {
  version?: number;
  channels?: Record<string, number>;
  statuses?: Record<string, number>;
  severities?: Record<string, number>;
  assignees?: Record<string, number>;
  average_resolution_ms?: number | null;
  resolved_count?: number; open: number; critical: number; investigating: number; resolved_today: number; day_timezone: string; }
export interface SupportActivity { generation: string; timestamp: number; actor: string; action: string; details: string; }
export interface SupportPage<T> { items: T[]; next_cursor: string; environment?: string; }
export interface SupportFilters {
  case_type?: string; channel?: string; organization?: string; record?: string;
  runway?: string; q: string; status: string; severity: string; service: string; assignee: string;
  sort: string; resolved_today: string; created_from: string; created_to: string;
}
export const SUPPORT_STATUSES = ['Open', 'Acknowledged', 'Investigating', 'Monitoring', 'Resolved', 'Closed'];
export function supportError(error: unknown): string {
  const status = (error as { status?: number })?.status;
  if (status === 401 || status === 403) return 'Operations Management access is required. Sign in again or contact your administrator.';
  if (status === 404) return 'The incident or Support service could not be found. Return to the incident list and reload; contact your platform administrator if this continues.';
  if (status === 409) return 'This incident changed. Refresh its details before saving again.';
  if (status === 400) return 'The change was rejected. Check the status, assignee, or note and try again.';
  return 'Unable to reach the Support service. Please try again.';
}
