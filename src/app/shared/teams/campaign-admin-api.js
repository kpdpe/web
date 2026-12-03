import { map } from 'rxjs';
import { assertApiSuccess } from '../../core/api/api-response';
export function getCampaignUpdates(api, campaignId) {
    return api
        .get(`/campaign/${campaignId}/updates`)
        .pipe(map(assertApiSuccess));
}
export function saveCampaignUpdate(api, campaignId, request) {
    return api
        .post(`/campaign/${campaignId}/updates`, request)
        .pipe(map(assertApiSuccess));
}
export function updateCampaignUpdate(api, campaignId, updateId, request) {
    return api
        .put(`/campaign/${campaignId}/updates/${updateId}`, request)
        .pipe(map(assertApiSuccess));
}
export function deleteCampaignUpdate(api, campaignId, updateId) {
    return api
        .delete(`/campaign/${campaignId}/updates/${updateId}`)
        .pipe(map(assertApiSuccess));
}
export function getCampaignIntakeSettings(api, campaignId) {
    return api
        .get(`/campaign/${campaignId}/intakesettings`)
        .pipe(map(assertApiSuccess));
}
export function resetCampaignIntakeSettings(api, campaignId) {
    return api
        .put(`/campaign/${campaignId}/intakesettings/reset`, {})
        .pipe(map(assertApiSuccess));
}
export function getDownloadButtonHtml(api, organizationId, campaignId) {
    return api
        .get(`/organization/${organizationId}/campaigns/${campaignId}/download/button`)
        .pipe(map(assertApiSuccess));
}
export function getDownloadIframeHtml(api, organizationId, campaignId) {
    return api
        .get(`/organization/${organizationId}/campaigns/${campaignId}/download/page`)
        .pipe(map(assertApiSuccess));
}
export function addOutsideContribution(api, campaignId, request) {
    return api
        .post(`/campaign/${campaignId}/contribution`, request)
        .pipe(map(assertApiSuccess));
}
export function getCampaignTeamDetails(api, campaignId, teamId) {
    return api
        .get(`/campaign/${campaignId}/teams/${teamId}`)
        .pipe(map(assertApiSuccess));
}
export function getCampaignTeams(api, campaignId) {
    return api
        .get(`/campaign/${campaignId}/teams`)
        .pipe(map(assertApiSuccess));
}
export function saveCampaignTeam(api, campaignId, request) {
    return api
        .post(`/campaign/${campaignId}/teams`, request)
        .pipe(map(assertApiSuccess));
}
export function updateCampaignTeam(api, campaignId, teamId, request) {
    return api
        .put(`/campaign/${campaignId}/teams/${teamId}`, request)
        .pipe(map(assertApiSuccess));
}
export function deleteCampaignTeam(api, campaignId, teamId) {
    return api.delete(`/campaign/${campaignId}/teams/${teamId}`).pipe(map(assertApiSuccess));
}
