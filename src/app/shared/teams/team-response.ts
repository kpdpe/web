import { assertApiSuccess, objectFromApi } from '../../core/api/api-response';

export function teamDetails(response: unknown): Record<string, unknown> {
  assertApiSuccess(response);
  const value = Array.isArray(response) ? response[0] : response;
  const record = objectFromApi<Record<string, unknown>>(value, 'team');
  if (record['team'] && typeof record['team'] === 'object') return teamDetails(record['team']);
  return {
    ...record,
    team_id: String(record['team_id'] || record['teamid'] || record['id'] || '').trim(),
  };
}
