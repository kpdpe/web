import { assertApiSuccess } from '../../core/api/api-response';
import { Injectable } from '@angular/core';
import { throwError, map } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api/api-client.service";
import * as i2 from "../../core/auth/auth-session.service";
/** Shared organization sponsorship contract; feature routers retain event/raffle/auction ownership. */
export class SponsorshipService {
    api;
    sessions;
    constructor(api, sessions) {
        this.api = api;
        this.sessions = sessions;
    }
    getSponsorCampaign(qrcodeId) {
        return this.api.get(`qrcode/${encodeURIComponent(qrcodeId)}/dashboard/info`);
    }
    getPersonalNote(qrcodeId) {
        return this.api.get(`campaign/${encodeURIComponent(qrcodeId)}/sponsor/poster`);
    }
    downloadSponsorCampaign(qrcodeId, kind, message = '') {
        const accountId = this.individualAccountId();
        if (!accountId)
            return throwError(() => new Error('Sign in to an individual account to track sponsorship.'));
        const type = `sponsored_campaign_${kind}`;
        return this.api.post(`individual/${encodeURIComponent(accountId)}/download/${type}/${encodeURIComponent(qrcodeId)}`, {
            account_id: accountId,
            download_type: type,
            download_type_id: qrcodeId,
            message: kind === 'poster' ? message.trim() : '',
        });
    }
    sponsorNonprofit(organizationId) {
        const accountId = this.individualAccountId();
        if (!accountId)
            return throwError(() => new Error('Sign in to an individual account to sponsor.'));
        return this.api
            .post(`individual/${encodeURIComponent(accountId)}/sponsorship`, {
            organization_id: organizationId,
        })
            .pipe(map(assertApiSuccess));
    }
    individualAccountId() {
        const session = this.sessions.session();
        return this.sessions.isAuthenticated() &&
            session &&
            ['individual', 'user'].includes(session.accountType.toLowerCase())
            ? session.accountId.trim()
            : '';
    }
    getSponsorshipOrders(organizationId, eventId, eventType, cursor = '') {
        const query = new URLSearchParams({ event_id: eventId, event_type: eventType });
        if (cursor)
            query.set('cursor', cursor);
        return this.api.get(`/organization/${encodeURIComponent(organizationId)}/sponsorship/orders?${query}`);
    }
    claimSponsorshipAdmissions(organizationId, orderId, request) {
        return this.api.post(`/organization/${encodeURIComponent(organizationId)}/sponsorship/orders/${encodeURIComponent(orderId)}/claims`, request);
    }
    getSponsorshipIcons() {
        return this.api.get('/utility/images/sponsorship-package');
    }
    getOrganizationSponsorshipPackages(organizationId) {
        return this.api.get(`/organization/${organizationId}/sponsorship/packages`);
    }
    getOrganizationSponsorshipPackage(organizationId, packageId) {
        return this.api.get(`/organization/${organizationId}/sponsorship/packages/${packageId}`);
    }
    saveOrganizationSponsorshipPackage(organizationId, request) {
        return this.api.post(`/organization/${organizationId}/sponsorship/packages`, request);
    }
    updateOrganizationSponsorshipPackage(organizationId, packageId, request) {
        return this.api.put(`/organization/${organizationId}/sponsorship/packages/${packageId}`, request);
    }
    deleteOrganizationSponsorshipPackage(organizationId, packageId) {
        return this.api.delete(`/organization/${organizationId}/sponsorship/packages/${packageId}`);
    }
    static ɵfac = function SponsorshipService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || SponsorshipService)(i0.ɵɵinject(i1.ApiClientService), i0.ɵɵinject(i2.AuthSessionService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: SponsorshipService, factory: SponsorshipService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SponsorshipService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.ApiClientService }, { type: i2.AuthSessionService }], null); })();
