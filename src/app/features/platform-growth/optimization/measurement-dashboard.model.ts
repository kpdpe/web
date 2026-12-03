export interface MeasurementGroup {
  label: string;
  sessions: number;
  exposed_sessions: number;
  checkout_sessions: number;
  linked_sessions: number;
  unlinked_sessions: number;
  fee_offered_sessions: number;
  fee_known_choice_sessions: number;
  fee_selected_sessions: number;
  fee_unknown_sessions: number;
  fee_selection_percent: number | null;
}
export interface MeasurementCriteria {
  organization: string;
  campaign: string;
  start: number;
  end: number;
}
export interface MeasurementDashboard {
  schema_version: 1;
  runway: 'dev' | 'prod';
  organization_id: string;
  campaign_id: string;
  start_unix: number;
  end_unix: number;
  generated_at_unix: number;
  read_complete: true;
  summary: MeasurementGroup;
  source: MeasurementGroup[];
  device: MeasurementGroup[];
  browser: MeasurementGroup[];
  source_device: MeasurementGroup[];
  coverage: {
    unknown_context_sessions: number;
    ambiguous_fee_sessions: number;
    events_without_cohort_session: number;
    invalid_timestamp_rows: number;
    population_complete: false;
    financial_outcomes_verified: false;
  };
  runtime: {
    optimization_enabled: boolean | null;
    policy_serving_enabled: boolean | null;
    measurement_enabled: boolean | null;
    platform_collection_enabled: boolean | null;
  };
  limitations: string[];
}

export function validateDashboard(value: MeasurementDashboard, criteria: MeasurementCriteria, runway: string): MeasurementDashboard {
  const groups = [value?.summary, ...(value?.source ?? []), ...(value?.device ?? []),
    ...(value?.browser ?? []), ...(value?.source_device ?? [])];
  const counts = ['sessions', 'exposed_sessions', 'checkout_sessions', 'linked_sessions', 'unlinked_sessions',
    'fee_offered_sessions', 'fee_known_choice_sessions', 'fee_selected_sessions', 'fee_unknown_sessions'] as const;
  if (value?.schema_version !== 1 || value.read_complete !== true || value.runway !== runway ||
      value.organization_id !== criteria.organization || value.campaign_id !== criteria.campaign ||
      value.start_unix !== criteria.start || value.end_unix !== criteria.end ||
      !value.runtime || !value.coverage || !Array.isArray(value.limitations) ||
      !['source', 'device', 'browser', 'source_device'].every(key => Array.isArray(value[key as keyof MeasurementDashboard])) ||
      groups.some(group => !group || typeof group.label !== 'string' ||
        counts.some(key => !Number.isSafeInteger(group[key]) || group[key] < 0) ||
        group.fee_selected_sessions > group.fee_known_choice_sessions ||
        group.fee_known_choice_sessions > group.fee_offered_sessions ||
        group.fee_offered_sessions > group.sessions ||
        (group.fee_selection_percent !== null && (!Number.isFinite(group.fee_selection_percent) ||
          group.fee_selection_percent < 0 || group.fee_selection_percent > 100)))) {
    throw new Error('The measurement report could not be verified.');
  }
  return value;
}

export function optimizationStatus(runtime: MeasurementDashboard['runtime']): string {
  if (runtime.optimization_enabled === false && runtime.policy_serving_enabled === false) return 'Optimization off';
  if (runtime.optimization_enabled === true || runtime.policy_serving_enabled === true) return 'Review runway flags: optimization or serving is enabled';
  return 'Optimization status unavailable';
}

export function groupLabel(value: string): string {
  const labels: Record<string, string> = {
    qr_scan: 'QR scan', donate_button: 'Donate Now button', campaign_link: 'Campaign link',
    referral: 'Referral', unknown: 'Unknown', mobile: 'Mobile', desktop: 'Desktop', tablet: 'Tablet',
    chrome: 'Chrome', safari: 'Safari', firefox: 'Firefox', edge: 'Edge', other: 'Other',
  };
  return value.split(' / ').map(part => labels[part] ?? part).join(' / ');
}
