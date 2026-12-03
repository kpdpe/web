import { assertApiSuccess } from '../../core/api/api-response';
import { Injectable, inject } from '@angular/core';
import { map } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import * as i0 from "@angular/core";
export class HomePageConfigurationService {
    api = inject(ApiClientService);
    getDashboardInfo(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/dashboard/info`)
            .pipe(map(assertApiSuccess));
    }
    getProfile(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/profile`)
            .pipe(map(assertApiSuccess));
    }
    updateProfile(organizationId, profile) {
        return this.api
            .put(`/organization/${organizationId}`, {
            account_id: organizationId,
            organization_profile: profile,
        })
            .pipe(map(assertApiSuccess));
    }
    getCampaignUpdates(campaignId) {
        return this.api
            .get(`/campaign/${campaignId}/updates`)
            .pipe(map(assertApiSuccess));
    }
    saveCampaignUpdate(campaignId, request) {
        return this.api
            .post(`/campaign/${campaignId}/updates`, request)
            .pipe(map(assertApiSuccess));
    }
    updateCampaignUpdate(campaignId, updateId, request) {
        return this.api
            .put(`/campaign/${campaignId}/updates/${updateId}`, request)
            .pipe(map(assertApiSuccess));
    }
    deleteCampaignUpdate(campaignId, updateId) {
        return this.api
            .delete(`/campaign/${campaignId}/updates/${updateId}`)
            .pipe(map(assertApiSuccess));
    }
    getIntakeSettings(campaignId) {
        return this.api
            .get(`/campaign/${campaignId}/intakesettings`)
            .pipe(map(assertApiSuccess));
    }
    updateIntakeSettings(campaignId, intakeSettings) {
        return this.api
            .put(`/campaign/${campaignId}/intakesettings`, {
            intake_settings: intakeSettings,
        })
            .pipe(map(assertApiSuccess));
    }
    resetIntakeSettings(campaignId) {
        return this.api
            .put(`/campaign/${campaignId}/intakesettings/reset`, {})
            .pipe(map(assertApiSuccess));
    }
    getDownloadButtonHtml(organizationId, campaignId) {
        return this.api
            .get(`/organization/${organizationId}/campaigns/${campaignId}/download/button`)
            .pipe(map(assertApiSuccess));
    }
    getDownloadIframeHtml(organizationId, campaignId) {
        return this.api
            .get(`/organization/${organizationId}/campaigns/${campaignId}/download/page`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationDownload(organizationId, type, typeId) {
        return this.api
            .get(`/organization/${organizationId}/download/${type}/${typeId}`)
            .pipe(map(assertApiSuccess));
    }
    getBulletinImages(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/bulletin/images`)
            .pipe(map(assertApiSuccess));
    }
    uploadBulletinImage(organizationId, request) {
        return this.api
            .post(`/organization/${organizationId}/bulletin/images`, request)
            .pipe(map(assertApiSuccess));
    }
    deleteBulletinImage(organizationId, imageId) {
        return this.api
            .delete(`/organization/${organizationId}/bulletin/images/${imageId}`)
            .pipe(map(assertApiSuccess));
    }
    getBulletinVideos(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/bulletin/videos`)
            .pipe(map(assertApiSuccess));
    }
    uploadBulletinVideo(organizationId, request) {
        return this.api
            .post(`/organization/${organizationId}/bulletin/videos`, request)
            .pipe(map(assertApiSuccess));
    }
    updateBulletinVideo(organizationId, videoId, request) {
        return this.api
            .put(`/organization/${organizationId}/bulletin/videos/${videoId}`, request)
            .pipe(map(assertApiSuccess));
    }
    deleteBulletinVideo(organizationId, videoId) {
        return this.api
            .delete(`/organization/${organizationId}/bulletin/videos/${videoId}`)
            .pipe(map(assertApiSuccess));
    }
    addOutsideContribution(campaignId, request) {
        return this.api
            .post(`/campaign/${campaignId}/contribution`, request)
            .pipe(map(assertApiSuccess));
    }
    getCampaignTeamDetails(campaignId, teamId) {
        return this.api
            .get(`/campaign/${campaignId}/teams/${teamId}`)
            .pipe(map(assertApiSuccess));
    }
    getCampaignTeams(campaignId) {
        return this.api
            .get(`/campaign/${campaignId}/teams`)
            .pipe(map(assertApiSuccess));
    }
    saveCampaignTeam(campaignId, request) {
        return this.api
            .post(`/campaign/${campaignId}/teams`, request)
            .pipe(map(assertApiSuccess));
    }
    updateCampaignTeam(campaignId, teamId, request) {
        return this.api
            .put(`/campaign/${campaignId}/teams/${teamId}`, request)
            .pipe(map(assertApiSuccess));
    }
    deleteCampaignTeam(campaignId, teamId) {
        return this.api
            .delete(`/campaign/${campaignId}/teams/${teamId}`)
            .pipe(map(assertApiSuccess));
    }
    getAllCommunities(status = 'active') {
        return this.api
            .get(`/organization/communities/${status}`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationCommunityJoinedList(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/member/communities`)
            .pipe(map(assertApiSuccess));
    }
    joinCommunityRequestForCommunity(organizationId, request) {
        return this.api
            .put(`/organization/${organizationId}/member/communities`, request)
            .pipe(map(assertApiSuccess));
    }
    optOutOfCommunity(ownerOrganizationId, communityId, memberOrganizationId) {
        return this.api
            .delete(`/organization/${ownerOrganizationId}/community/${communityId}/member/${memberOrganizationId}`)
            .pipe(map(assertApiSuccess));
    }
    static ɵfac = function HomePageConfigurationService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || HomePageConfigurationService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: HomePageConfigurationService, factory: HomePageConfigurationService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(HomePageConfigurationService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
