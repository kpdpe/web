import { validateOverview } from '../operations/campaign-overview.model';
import { validateInventory } from '../operations/campaign-inventory.model';
import { validateSupportContext } from '../operations/campaign-support.model';
import { validateCampaignPage, } from '../operations/platform-campaign.model';
import { timeout } from 'rxjs';
import { readPlatformPages } from '../../core/api/read-platform-pages';
import { getCampaignDownload } from '../../shared/downloads/campaign-download-api';
import * as campaignAdminApi from '../../shared/teams/campaign-admin-api';
import { assertApiSuccess } from '../../core/api/api-response';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api/api-client.service";
import * as i2 from "../reporting/reporting.service";
export class CampaignService {
    api;
    reporting;
    constructor(api, reporting) {
        this.api = api;
        this.reporting = reporting;
    }
    /** Cross-organization reads use an explicitly platform-authorized endpoint. */
    getPlatformCampaigns() {
        return readPlatformPages((cursor) => this.api
            .get('/operations/campaigns' + (cursor ? '?cursor=' + encodeURIComponent(cursor) : ''))
            .pipe(map(assertApiSuccess), map(validateCampaignPage)), (row) => row.campaign_id);
    }
    getPlatformCampaign(campaignId) {
        return this.api
            .get('/operations/campaigns?campaign_id=' + encodeURIComponent(campaignId))
            .pipe(timeout(30000), map(assertApiSuccess));
    }
    refreshPlatformCampaignPoster(context, mutationId) {
        return this.api.post('/operations/campaigns', {
            operation: 'campaign-poster-refresh', mutation_id: mutationId,
            organization_id: context.organization.organization_id,
            record_id: context.record?.record_id, record_type: context.record?.record_type,
        }).pipe(timeout(30000), map(assertApiSuccess));
    }
    getPlatformCampaignOperation(context, jobId) {
        const query = new URLSearchParams({ operation: 'campaign-operation-status', job_id: jobId,
            organization_id: context.organization.organization_id,
            record_id: context.record?.record_id ?? '', record_type: context.record?.record_type ?? '',
        });
        return this.api.get('/operations/campaigns?' + query).pipe(timeout(30000), map(assertApiSuccess));
    }
    getPlatformCampaignOverview(months, organizationId) {
        const query = new URLSearchParams({ operation: 'campaign-overview', months: String(months), organization_id: organizationId });
        return this.api.get('/operations/campaigns?' + query).pipe(timeout(30000), map(assertApiSuccess), map(value => validateOverview(value, months)));
    }
    getPlatformCampaignActivity(organizationId, cursor) {
        const query = new URLSearchParams({ operation: 'campaign-support-activity', organization_id: organizationId, cursor });
        return this.api.get('/operations/campaigns?' + query).pipe(timeout(30000), map(assertApiSuccess));
    }
    addPlatformCampaignNote(context, note, mutationId) {
        return this.api.post('/operations/campaigns', {
            operation: 'campaign-support-note', mutation_id: mutationId, note,
            organization_id: context.organization.organization_id,
            record_id: context.record?.record_id, record_type: context.record?.record_type,
        }).pipe(timeout(30000), map(assertApiSuccess));
    }
    getOrganizationEditorProfile(organizationId) {
        return this.api.get('/organization/' + encodeURIComponent(organizationId) + '/profile').pipe(map(assertApiSuccess));
    }
    getPlatformCampaignInventory(filters, channel = 'campaign') {
        const query = new URLSearchParams({ operation: channel + '-inventory' });
        Object.entries(filters).forEach(([key, value]) => query.set(key, String(value)));
        return this.api.get('/operations/campaigns?' + query)
            .pipe(timeout(30000), map(assertApiSuccess), map(page => validateInventory(page, filters, channel)));
    }
    findPlatformCampaignOrganizations(search) {
        const query = new URLSearchParams({ operation: 'campaign-organizations', search });
        return this.api.get('/operations/campaigns?' + query)
            .pipe(timeout(30000), map(assertApiSuccess));
    }
    getPlatformSupportContext(organizationId, recordId, recordType) {
        const query = new URLSearchParams({ operation: recordType && ['event', 'raffle', 'auction', 'store', 'class'].includes(recordType) ? recordType + '-context' : 'campaign-context', organization_id: organizationId });
        if (recordId && recordType) {
            query.set('record_id', recordId);
            query.set('record_type', recordType);
        }
        return this.api.get('/operations/campaigns?' + query)
            .pipe(timeout(30000), map(assertApiSuccess), map(context => validateSupportContext(context, organizationId, recordId, recordType)));
    }
    getTransactionCount(organizationId, campaignId) {
        const escapeSqlValue = (value) => value.replaceAll("'", "''");
        const query = `SELECT count(*) as totalRows FROM transactionreport where campaignId = '${escapeSqlValue(campaignId)}' and organizationid = '${escapeSqlValue(organizationId)}'`;
        return this.reporting.runSql(query).pipe(map((response) => {
            const value = response.data_set?.[0]?.['totalrows'];
            const count = value === null || value === undefined || value === '' ? NaN : Number(value);
            if (!Number.isSafeInteger(count) || count < 0) {
                throw new Error('Unable to verify campaign transactions. Please try again.');
            }
            return count;
        }));
    }
    getQRCodeURL(qrcodeId) {
        return this.api
            .get(`qrcode/${encodeURIComponent(qrcodeId)}/url`)
            .pipe(map(assertApiSuccess));
    }
    getCampaign(campaignId) {
        return this.api.get(`/campaign/${campaignId}`).pipe(map(assertApiSuccess));
    }
    getCampaigns(organizationId) {
        return this.api
            .get(`/${organizationId}/campaigns`)
            .pipe(map(assertApiSuccess));
    }
    createCampaign(session, request) {
        return this.api
            .post('/campaign', this.requestBody(session, request))
            .pipe(map(assertApiSuccess));
    }
    updateCampaign(session, campaignId, request) {
        return this.api
            .put(`/campaign/${campaignId}`, this.requestBody(session, request))
            .pipe(map(assertApiSuccess));
    }
    deleteCampaign(campaignId) {
        return this.api.delete(`/campaign/${campaignId}`).pipe(map(assertApiSuccess));
    }
    getCampaignImages(campaignId) {
        return this.api.get(`/campaign/${campaignId}/images`).pipe(map(assertApiSuccess));
    }
    deleteCampaignImage(campaignId) {
        return this.api.delete(`/campaign/${campaignId}/images`).pipe(map(assertApiSuccess));
    }
    generateCampaignRecommendation(organizationId, request) {
        return this.api
            .post(`/organization/${organizationId}/generative/ai`, request)
            .pipe(map(assertApiSuccess));
    }
    getCampaignRecommendationStatus(organizationId, recommendationId) {
        return this.api
            .get(`/organization/${organizationId}/generative/ai/status/${recommendationId}`)
            .pipe(map(assertApiSuccess));
    }
    getSponsorPoster(campaignId, request) {
        return this.api
            .post(`/campaign/${campaignId}/sponsor/poster`, request)
            .pipe(map(assertApiSuccess));
    }
    getSponsorQrCode(campaignId, request) {
        return this.api
            .post(`/campaign/${campaignId}/sponsor/qrcode`, request)
            .pipe(map(assertApiSuccess));
    }
    getCampaignInfo(campaignId) {
        return this.api
            .get(`/campaign/${campaignId}/info`)
            .pipe(map(assertApiSuccess));
    }
    getCampaignIntakeSettings(campaignId) {
        return campaignAdminApi.getCampaignIntakeSettings(this.api, campaignId);
    }
    updateCampaignIntakeSettings(campaignId, request) {
        return this.api
            .put(`/campaign/${campaignId}/intakesettings`, request)
            .pipe(map(assertApiSuccess));
    }
    resetCampaignIntakeSettings(campaignId) {
        return campaignAdminApi.resetCampaignIntakeSettings(this.api, campaignId);
    }
    getDownloadButtonHtml(organizationId, campaignId) {
        return campaignAdminApi.getDownloadButtonHtml(this.api, organizationId, campaignId);
    }
    getDownloadIframeHtml(organizationId, campaignId) {
        return campaignAdminApi.getDownloadIframeHtml(this.api, organizationId, campaignId);
    }
    getOrganizationDownload(organizationId, type, typeId) {
        return getCampaignDownload(this.api, organizationId, type, typeId);
    }
    getCampaignUpdates(campaignId) {
        return campaignAdminApi.getCampaignUpdates(this.api, campaignId);
    }
    saveCampaignUpdate(campaignId, request) {
        return campaignAdminApi.saveCampaignUpdate(this.api, campaignId, request);
    }
    updateCampaignUpdate(campaignId, updateId, request) {
        return campaignAdminApi.updateCampaignUpdate(this.api, campaignId, updateId, request);
    }
    deleteCampaignUpdate(campaignId, updateId) {
        return campaignAdminApi.deleteCampaignUpdate(this.api, campaignId, updateId);
    }
    addOutsideContribution(campaignId, request) {
        return campaignAdminApi.addOutsideContribution(this.api, campaignId, request);
    }
    getExternalBankAccounts(organizationId) {
        return this.api
            .get(`/${organizationId}/bank/external-accounts`)
            .pipe(map(assertApiSuccess));
    }
    createExternalBankAccountSession(organizationId) {
        return this.api
            .post(`/${organizationId}/bank/external-accounts`, null)
            .pipe(map(assertApiSuccess));
    }
    attachExternalBankAccount(organizationId, token) {
        return this.api
            .post(`/${organizationId}/bank/external-accounts/attach`, {
            bank_token: token,
        })
            .pipe(map(assertApiSuccess));
    }
    getCampaignTeamDetails(campaignId, teamId) {
        return campaignAdminApi.getCampaignTeamDetails(this.api, campaignId, teamId);
    }
    getCampaignTeams(campaignId) {
        return campaignAdminApi.getCampaignTeams(this.api, campaignId);
    }
    saveCampaignTeam(campaignId, request) {
        return campaignAdminApi.saveCampaignTeam(this.api, campaignId, request);
    }
    updateCampaignTeam(campaignId, teamId, request) {
        return campaignAdminApi.updateCampaignTeam(this.api, campaignId, teamId, request);
    }
    deleteCampaignTeam(campaignId, teamId) {
        return campaignAdminApi.deleteCampaignTeam(this.api, campaignId, teamId);
    }
    getCampaignTeamMembers(campaignId, teamId) {
        return this.api
            .get(`/campaign/${campaignId}/teams/${teamId}/members`)
            .pipe(map(assertApiSuccess));
    }
    addCampaignTeamMember(campaignId, teamId, request) {
        return this.api
            .post(`/campaign/${campaignId}/teams/${teamId}/members`, request)
            .pipe(map(assertApiSuccess));
    }
    updateCampaignTeamMember(campaignId, teamId, memberId, request) {
        return this.api
            .put(`/campaign/${campaignId}/teams/${teamId}/members/${memberId}`, request)
            .pipe(map(assertApiSuccess));
    }
    deleteCampaignTeamMember(campaignId, teamId, memberId) {
        return this.api
            .delete(`/campaign/${campaignId}/teams/${teamId}/members/${memberId}`)
            .pipe(map(assertApiSuccess));
    }
    sendCampaignTeamMemberInvite(campaignId, teamId, request) {
        return this.api
            .post(`/campaign/${campaignId}/teams/${teamId}/invite`, request)
            .pipe(map(assertApiSuccess));
    }
    getCampaignTeamDashboardInfo(campaignId, teamId) {
        return this.api
            .get(`/campaign/${campaignId}/teams/${teamId}/dashboard/info`)
            .pipe(map(assertApiSuccess));
    }
    getPayerCoverAmountFee(organizationId, channel) {
        return this.api
            .get(`/organization/${organizationId}/coverfees/${channel}`)
            .pipe(map(assertApiSuccess));
    }
    requestBody(session, campaignDetails) {
        const body = {
            account_id: session.accountId,
            campaign_details: campaignDetails,
        };
        if (session.accountType.toLowerCase() === 'staff' && session.organizationId) {
            return {
                ...body,
                owner_account_id: session.organizationId,
            };
        }
        return body;
    }
    static ɵfac = function CampaignService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || CampaignService)(i0.ɵɵinject(i1.ApiClientService), i0.ɵɵinject(i2.ReportingService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: CampaignService, factory: CampaignService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CampaignService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.ApiClientService }, { type: i2.ReportingService }], null); })();
