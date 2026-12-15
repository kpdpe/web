import { Observable, map } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { assertApiSuccess } from '../../core/api/api-response';
import type { CampaignTeam, CampaignUpdate } from './campaign-admin.models';

export function getCampaignUpdates(
  api: ApiClientService,
  campaignId: string,
): Observable<readonly CampaignUpdate[]> {
  return api
    .get<readonly CampaignUpdate[]>(`/campaign/${campaignId}/updates`)
    .pipe(map(assertApiSuccess));
}

export function saveCampaignUpdate(
  api: ApiClientService,
  campaignId: string,
  request: object,
): Observable<unknown> {
  return api
    .post<unknown, object>(`/campaign/${campaignId}/updates`, request)
    .pipe(map(assertApiSuccess));
}

export function updateCampaignUpdate(
  api: ApiClientService,
  campaignId: string,
  updateId: string,
  request: object,
): Observable<unknown> {
  return api
    .put<unknown, object>(`/campaign/${campaignId}/updates/${updateId}`, request)
    .pipe(map(assertApiSuccess));
}

export function deleteCampaignUpdate(
  api: ApiClientService,
  campaignId: string,
  updateId: string,
): Observable<unknown> {
  return api
    .requestWithBody<unknown>('DELETE', `/campaign/${encodeURIComponent(campaignId)}/updates/${encodeURIComponent(updateId)}`, {
      source_id: campaignId,
      update_id: updateId,
    })
    .pipe(map(assertApiSuccess));
}

export function getCampaignIntakeSettings(
  api: ApiClientService,
  campaignId: string,
  includeDisabledIntervals = true,
): Observable<Record<string, unknown>> {
  return api
    .post<Record<string, unknown>, object>(`/campaign/${campaignId}/intakesettings`, {
      include_disabled_intervals: includeDisabledIntervals,
    })
    .pipe(map(assertApiSuccess));
}

export function resetCampaignIntakeSettings(
  api: ApiClientService,
  campaignId: string,
): Observable<unknown> {
  return api
    .put<unknown, object>(`/campaign/${campaignId}/intakesettings/reset`, {})
    .pipe(map(assertApiSuccess));
}

export function getDownloadButtonHtml(
  api: ApiClientService,
  organizationId: string,
  campaignId: string,
): Observable<unknown> {
  return api
    .get<unknown>(`/organization/${organizationId}/campaigns/${campaignId}/download/button`)
    .pipe(map(assertApiSuccess));
}

export function getDownloadIframeHtml(
  api: ApiClientService,
  organizationId: string,
  campaignId: string,
): Observable<unknown> {
  return api
    .get<unknown>(`/organization/${organizationId}/campaigns/${campaignId}/download/page`)
    .pipe(map(assertApiSuccess));
}

export function addOutsideContribution(
  api: ApiClientService,
  campaignId: string,
  request: object,
): Observable<unknown> {
  return api
    .post<unknown, object>(`/campaign/${campaignId}/contribution`, request)
    .pipe(map(assertApiSuccess));
}

export function getCampaignTeamDetails(
  api: ApiClientService,
  campaignId: string,
  teamId: string,
): Observable<CampaignTeam> {
  return api
    .get<CampaignTeam>(`/campaign/${campaignId}/teams/${teamId}`)
    .pipe(map(assertApiSuccess));
}

export function getCampaignTeams(
  api: ApiClientService,
  campaignId: string,
): Observable<readonly CampaignTeam[]> {
  return api
    .get<readonly CampaignTeam[]>(`/campaign/${campaignId}/teams`)
    .pipe(map(assertApiSuccess));
}

export function saveCampaignTeam(
  api: ApiClientService,
  campaignId: string,
  request: object,
): Observable<unknown> {
  return api
    .post<unknown, object>(`/campaign/${campaignId}/teams`, request)
    .pipe(map(assertApiSuccess));
}

export function updateCampaignTeam(
  api: ApiClientService,
  campaignId: string,
  teamId: string,
  request: object,
): Observable<unknown> {
  return api
    .put<unknown, object>(`/campaign/${campaignId}/teams/${teamId}`, request)
    .pipe(map(assertApiSuccess));
}

export function deleteCampaignTeam(
  api: ApiClientService,
  campaignId: string,
  teamId: string,
): Observable<unknown> {
  return api.delete<unknown>(`/campaign/${campaignId}/teams/${teamId}`).pipe(map(assertApiSuccess));
}
