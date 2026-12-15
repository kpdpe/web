import { describe, expect, it } from 'vitest';
import { MeasurementDashboard, optimizationStatus, validateDashboard } from './measurement-dashboard.model';

const criteria = { organization: 'org', campaign: '', start: 100, end: 200 };
function fixture(): MeasurementDashboard {
  const summary = { label: 'All', sessions: 2, exposed_sessions: 1, checkout_sessions: 1, linked_sessions: 0,
    unlinked_sessions: 2, fee_offered_sessions: 1, fee_known_choice_sessions: 1, fee_selected_sessions: 0,
    fee_unknown_sessions: 1, fee_selection_percent: 0 };
  return { schema_version: 1, runway: 'prod', organization_id: 'org', campaign_id: '', start_unix: 100, end_unix: 200,
    generated_at_unix: 201, read_complete: true, summary, source: [summary], device: [summary], browser: [summary], source_device: [summary],
    runtime: { optimization_enabled: false, policy_serving_enabled: false, measurement_enabled: true, platform_collection_enabled: true },
    coverage: { unknown_context_sessions: 1, ambiguous_fee_sessions: 0, events_without_cohort_session: 0, invalid_timestamp_rows: 0,
      population_complete: false, financial_outcomes_verified: false }, limitations: ['Observational only'] };
}
describe('Measurement report boundary', () => {
  it('accepts an exact complete scope', () => expect(validateDashboard(fixture(), criteria, 'prod').summary.sessions).toBe(2));
  it('rejects another runway', () => expect(() => validateDashboard(fixture(), criteria, 'dev')).toThrow());
  it('rejects a stale tenant result', () => expect(() => validateDashboard(fixture(), { ...criteria, organization: 'other' }, 'prod')).toThrow());
  it('rejects a stale window', () => expect(() => validateDashboard(fixture(), { ...criteria, start: 99 }, 'prod')).toThrow());
  it('rejects partial results', () => { const data = fixture(); (data as unknown as {read_complete: boolean}).read_complete = false; expect(() => validateDashboard(data, criteria, 'prod')).toThrow(); });
  it('rejects impossible fee denominators', () => { const data = fixture(); data.summary.fee_selected_sessions = 2; expect(() => validateDashboard(data, criteria, 'prod')).toThrow(); });
  it('never labels unknown runtime off', () => expect(optimizationStatus({ ...fixture().runtime, optimization_enabled: null })).toContain('unavailable'));
  it('reports enabled flags honestly without changing them', () => expect(optimizationStatus({ ...fixture().runtime, policy_serving_enabled: true })).toContain('enabled'));
  it('reports confirmed off', () => expect(optimizationStatus(fixture().runtime)).toBe('Optimization off'));
});
