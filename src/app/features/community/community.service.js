import { Injectable } from '@angular/core';
import { of, switchMap } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api/api-client.service";
export class CommunityService {
    api;
    constructor(api) {
        this.api = api;
    }
    getCommunityByOrganizationId(organizationId) {
        return this.api.get(`organization/${organizationId}/community`);
    }
    getCommunityInfo(organizationId, communityId) {
        return this.api.get(`organization/${organizationId}/community/${communityId}`);
    }
    saveCommunityInfo(organizationId, request) {
        return this.api.post(`organization/${organizationId}/community`, request);
    }
    updateCommunityInfo(organizationId, communityId, request) {
        return this.api.put(`organization/${organizationId}/community/${communityId}`, request);
    }
    getOrganizationProfile(organizationId) {
        return this.api.get(`organization/${organizationId}/profile`);
    }
    imageUrlToBase64(request) {
        return this.api.post('utility/image2string', request);
    }
    sendEmailInvitations(organizationId, communityId, request) {
        return this.api.post(`organization/${organizationId}/community/${communityId}/member/invite`, request);
    }
    saveCommunityMember(ownerOrganizationId, communityId, request) {
        return this.api.post(`organization/${ownerOrganizationId}/community/${communityId}/member`, request);
    }
    getCommunityMembers(organizationId, communityId) {
        return this.api.get(`organization/${organizationId}/community/${communityId}/member`);
    }
    deleteCommunityMembers(organizationId, communityId, request) {
        return this.api.requestWithBody('DELETE', `organization/${organizationId}/community/${communityId}/member`, request);
    }
    getBulletinByOrganizationIds(organizationId, communityId, request) {
        return this.api.post(`organization/${organizationId}/community/${communityId}/member/artifacts`, request);
    }
    getBulletinForCommunity(organizationId, communityId, type) {
        return this.api.get(`organization/${organizationId}/community/${communityId}/artifacts/${type}`);
    }
    saveBulletinForCommunity(organizationId, communityId, request) {
        return this.api.post(`organization/${organizationId}/community/${communityId}/artifacts`, request);
    }
    deleteBulletinForCommunity(organizationId, communityId, type, id) {
        return this.api.delete(`organization/${organizationId}/community/${communityId}/artifacts/${type}/${id}`);
    }
    getSpotlightForCommunity(organizationId, communityId) {
        return this.api.get(`organization/${organizationId}/community/${communityId}/spotlights`);
    }
    getSpotlightCampaignByOrganizationIds(organizationId, communityId, request) {
        return this.api.post(`organization/${organizationId}/community/${communityId}/member/spotlights`, request);
    }
    saveSpotlightCampaignForCommunity(organizationId, communityId, request) {
        return this.api.post(`organization/${organizationId}/community/${communityId}/spotlights`, request);
    }
    deleteSpotlightCampaignForCommunity(organizationId, communityId, id) {
        return this.api.delete(`organization/${organizationId}/community/${communityId}/spotlights/${id}`);
    }
    getAllCommunities(status = 'active') {
        return this.api.get(`organization/communities/${status}`);
    }
    getOrganizationCommunityJoinedList(organizationId) {
        return this.api.get(`organization/${organizationId}/member/communities`);
    }
    joinCommunityRequestForCommunity(organizationId, request) {
        return this.api.put(`organization/${organizationId}/member/communities`, request);
    }
    optOutOfCommunity(ownerOrganizationId, communityId, memberOrganizationId) {
        return this.api.delete(`organization/${ownerOrganizationId}/community/${communityId}/member/${memberOrganizationId}`);
    }
    createAccountMessage(request) {
        return this.api.post('account/message', request);
    }
    runSql(sql) {
        return this.api
            .post('data/sql/trigger', { sql_statement: sql, data_source: 'postgres' })
            .pipe(switchMap((executionKey) => this.pollSqlResult(executionKey)));
    }
    pollSqlResult(executionKey) {
        return this.api.get(`data/sql/${executionKey}/result`).pipe(switchMap((response) => response?.execution_status === 'running' ? this.pollSqlResult(executionKey) : of(response)));
    }
    static ɵfac = function CommunityService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || CommunityService)(i0.ɵɵinject(i1.ApiClientService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: CommunityService, factory: CommunityService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CommunityService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.ApiClientService }], null); })();
export function arrayFromApi(response, ...keys) {
    if (Array.isArray(response))
        return response;
    if (typeof response !== 'object' || response === null)
        return [];
    const record = response;
    for (const key of keys) {
        const value = record[key];
        if (Array.isArray(value))
            return value;
    }
    const data = record['data'];
    if (Array.isArray(data))
        return data;
    if (typeof data === 'object' && data !== null)
        return arrayFromApi(data, ...keys);
    return [];
}
export function objectFromApi(response, ...keys) {
    if (typeof response !== 'object' || response === null)
        return {};
    const record = response;
    for (const key of keys) {
        const value = record[key];
        if (typeof value === 'object' && value !== null && !Array.isArray(value))
            return value;
    }
    const data = record['data'];
    if (typeof data === 'object' && data !== null && !Array.isArray(data))
        return data;
    return record;
}
