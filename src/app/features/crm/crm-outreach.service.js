import { Injectable } from "@angular/core";
import * as i0 from "@angular/core";
import * as i1 from "../../core/api/api-client.service";
export class CrmOutreachService {
    api;
    constructor(api) {
        this.api = api;
    }
    getSocialConnections(organizationId) {
        return this.api.get(`organization/${organizationId}/social/connections?organization_id=${encodeURIComponent(organizationId)}`);
    }
    authorizeSocialConnection(organizationId, platform, redirectUri) {
        return this.api.post(`organization/${organizationId}/social/connections`, {
            organization_id: organizationId,
            platform,
            redirect_uri: redirectUri,
        });
    }
    completeSocialCallback(organizationId, platform, code, redirectUri) {
        return this.api.post(`organization/${organizationId}/social/connections/callback`, {
            organization_id: organizationId,
            platform,
            code,
            redirect_uri: redirectUri,
        });
    }
    disconnectSocialConnection(organizationId, connectionId) {
        return this.api.delete(`organization/${organizationId}/social/connections/${connectionId}?organization_id=${encodeURIComponent(organizationId)}`);
    }
    getSocialPosts(organizationId) {
        return this.api.get(`organization/${organizationId}/social/posts?organization_id=${encodeURIComponent(organizationId)}`);
    }
    createSocialPost(organizationId, request) {
        return this.api.post(`organization/${organizationId}/social/posts`, { ...request, organization_id: organizationId });
    }
    updateSocialPost(organizationId, postId, request) {
        return this.api.put(`organization/${organizationId}/social/posts/${postId}`, { ...request, organization_id: organizationId });
    }
    publishSocialPost(organizationId, postId) {
        return this.api.post(`organization/${organizationId}/social/posts/${postId}/publish`, { organization_id: organizationId });
    }
    scheduleSocialPost(organizationId, postId, scheduledDateUtc) {
        return this.api.post(`organization/${organizationId}/social/posts/${postId}/schedule`, {
            organization_id: organizationId,
            scheduled_date_utc: scheduledDateUtc,
        });
    }
    cancelSocialPost(organizationId, postId) {
        return this.api.post(`organization/${organizationId}/social/posts/${postId}/cancel`, { organization_id: organizationId });
    }
    getSocialPost(organizationId, postId) {
        return this.api.get(`organization/${organizationId}/social/posts/${postId}?organization_id=${encodeURIComponent(organizationId)}`);
    }
    getSocialPostStatus(organizationId, postId) {
        return this.api.get(`organization/${organizationId}/social/posts/${postId}/status?organization_id=${encodeURIComponent(organizationId)}`);
    }
    getSocialPostAnalytics(organizationId, postId) {
        return this.api.get(`organization/${organizationId}/social/posts/${postId}/analytics?organization_id=${encodeURIComponent(organizationId)}`);
    }
    getOrganizationProfile(organizationId) {
        return this.api.get(`organization/${organizationId}/profile`);
    }
    getTextMessages(organizationId) {
        return this.api.get(`organization/${organizationId}/text-messages`);
    }
    getTextMessage(organizationId, messageId) {
        return this.api.get(`organization/${organizationId}/text-messages/${messageId}`);
    }
    getContactTextMessages(organizationId, contactId) {
        return this.api.get(`organization/${organizationId}/crm/contacts/${contactId}/text-messages`);
    }
    updateTextConsent(organizationId, optIn, request) {
        return this.api.post(`organization/${organizationId}/text-messages/consent/${optIn ? "opt-in" : "opt-out"}`, request);
    }
    sendTextMessage(organizationId, request) {
        return this.api.post(`organization/${organizationId}/text-messages`, { send_text_message: request });
    }
    sendBulkTextMessages(organizationId, messages) {
        return this.api.post(`organization/${organizationId}/text-messages/bulk`, { messages });
    }
    scheduleTextMessage(organizationId, request) {
        return this.api.post(`organization/${organizationId}/text-messages/scheduled`, request);
    }
    cancelTextMessage(organizationId, messageId) {
        return this.api.requestWithBody("DELETE", `organization/${organizationId}/text-messages/${messageId}`, {});
    }
    static ɵfac = function CrmOutreachService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || CrmOutreachService)(i0.ɵɵinject(i1.ApiClientService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: CrmOutreachService, factory: CrmOutreachService.ɵfac, providedIn: "root" });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CrmOutreachService, [{
        type: Injectable,
        args: [{ providedIn: "root" }]
    }], () => [{ type: i1.ApiClientService }], null); })();
