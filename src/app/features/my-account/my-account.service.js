import { isOrganizationAccount } from '../../core/auth/auth-session.service';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { Injectable, signal } from '@angular/core';
import { tap } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api/api-client.service";
export class MyAccountService {
    api;
    profileImage = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "profileImage" }] : /* istanbul ignore next */ []));
    constructor(api) {
        this.api = api;
    }
    userContactUsRequest(request) {
        return this.api.post('user/contactus', request);
    }
    rememberProfile(session, profile) {
        const careOf = Array.isArray(profile['care_ofs']) ? profile['care_ofs'][0] : null;
        const url = String(careOf?.image_url || profile['image_url'] || '');
        this.profileImage.set({ accountId: session.accountId, url });
    }
    getProfile(session) {
        if (session.accountType.trim().toLowerCase() === 'organization') {
            return this.api
                .get(`/organization/${organizationIdFor(session)}/profile`)
                .pipe(tap((profile) => this.rememberProfile(session, profile)));
        }
        return this.api
            .get(`/user/${session.accountId}/profile`)
            .pipe(tap((profile) => this.rememberProfile(session, profile)));
    }
    updateProfile(session, profile) {
        if (session.accountType.trim().toLowerCase() === 'organization') {
            return this.api.put(`/organization/${organizationIdFor(session)}/profile`, {
                organization_id: organizationIdFor(session),
                organization_profile: profile,
            });
        }
        return this.api.put(`/user/${session.accountId}/profile`, {
            account_id: session.accountId,
            profile,
        });
    }
    getOrganizationTypes(session) {
        return this.api.get(`/organization/${organizationIdFor(session)}/categories/available`);
    }
    generateOrganizationProfileRecommendation(session, categoryId, causeStatement) {
        const organizationId = organizationIdFor(session);
        return this.api.post(`/organization/${organizationId}/generative/ai`, {
            account_id: organizationId,
            channel: 'organization',
            cause_statement: causeStatement,
            requested_fields: [
                'organization_name',
                'tagline',
                'short_description',
                'organization_description',
                'mission_statement',
                'focus_areas',
                'beneficiaries',
                'keywords',
                'call_to_action',
            ],
            existing_values: { organization_type: categoryId },
            generate_images: true,
        });
    }
    getOnboardingUrl(session) {
        // Keep Stripe callbacks on the hosted origin that owns this browser session.
        // HTTP local development retains the configured backend default.
        const origin = window.location.protocol === 'https:' ? window.location.origin : '';
        const query = origin ? '?return_origin=' + encodeURIComponent(origin) : '';
        // The source onboarding endpoint uses the actor account, not the organization profile ID.
        return this.api.get(`/${encodeURIComponent(session.accountId)}/onboarding/${encodeURIComponent(session.accountType)}${query}`);
    }
    getOnboardingStatus(session) {
        const accountId = session.accountType === 'organization' ? organizationIdFor(session) : session.accountId;
        return this.api.get(`/${encodeURIComponent(accountId)}/onboarded`);
    }
    getOnboardingAccountSession(session) {
        const accountId = session.accountType === 'organization' ? organizationIdFor(session) : session.accountId;
        return this.api.get(`/${encodeURIComponent(accountId)}/onboarding/session`);
    }
    completeOrganizationOnboarding(session) {
        return this.api.post('/organization/onboarded', { account_id: session.accountId });
    }
    completeIndividualOnboarding(session) {
        return this.api.post(`/individual/${encodeURIComponent(session.accountId)}/onboarded`, {
            account_id: session.accountId,
            account_type: 'individual',
        });
    }
    uploadDeterminationLetter(session, image) {
        return this.api.post(`/organization/${organizationIdFor(session)}/upload/determination-letter`, { image });
    }
    changePassword(session, currentPassword, newPassword) {
        return this.api.put('/login/password/change', {
            account_id: session.accountId,
            password: currentPassword,
            new_password: newPassword,
        });
    }
    setupMfa(session, mfaType = '') {
        return this.api.post(`/${session.accountId}/mfa/setup`, {
            mfa_type: mfaType,
            access_token: session.accessToken,
        });
    }
    enableMfa(session, enable, request) {
        return this.api.post(`/${session.accountId}/mfa/enable/${enable}`, request);
    }
    verifyMfaCode(session, request) {
        return this.api.post(`/${session.accountId}/mfa/verifycode`, request);
    }
    sendMfaCode(session) {
        return this.api.post(`/${session.accountId}/mfa/sendcode`, {
            account_id: session.accountId,
        });
    }
    verifyMfaPhone(session, phoneNumber) {
        return this.api.post(`/${session.accountId}/mfa/phonenumber/verify`, {
            phone_number: phoneNumber,
            access_token: session.accessToken,
        });
    }
    getMessages(session) {
        return this.api.get(`/${session.accountId}/messages`);
    }
    createMessage(session, request) {
        return this.api.post(`/${session.accountId}/messages`, request);
    }
    deleteMessage(session, messageId, request) {
        return this.api.requestWithBody('DELETE', `/${session.accountId}/messages/${messageId}`, request);
    }
    deleteAllMessages(session, request) {
        return this.api.requestWithBody('DELETE', `/${session.accountId}/messages`, request);
    }
    getReferralCredit(session) {
        return this.api.get(`/${session.accountId}/referral/credit`);
    }
    getReferralInfo(session) {
        return this.api.get(`/${session.accountId}/referral/info`);
    }
    getReferralLink(session) {
        return this.api.get(`/${session.accountId}/referral/link`);
    }
    getReferrals(session) {
        return this.api.get(`/${session.accountId}/referrals`);
    }
    getReferralEarnings(session) {
        return this.api.get(`/${session.accountId}/referral/earnings`);
    }
    getReferralPayouts(session) {
        return this.api.get(`/${session.accountId}/referral/payout`);
    }
    getReferralCommissions(session, status = 'all') {
        const path = status && status !== 'all'
            ? `/${session.accountId}/referral/commissions/${status}`
            : `/${session.accountId}/referral/commissions`;
        return this.api.get(path);
    }
    updateReferralProgramCode(session, programCode) {
        return this.api.put(`/${session.accountId}/referral/program/${encodeURIComponent(programCode)}`, {
            account_id: session.accountId,
            program_code: programCode,
        });
    }
    collectReferralCommissions(session) {
        return this.api.post(`/${session.accountId}/referral/commissions/collect`, {
            account_id: session.accountId,
        });
    }
    getSubscription(session) {
        return this.api.get(`/organization/${organizationIdFor(session)}/subscription`);
    }
    getSubscriptionSummary(session) {
        return this.api.get(`/organization/${organizationIdFor(session)}/subscription/summary`);
    }
    updateSubscriptionPlan(session, subscriptionInfo, promoCode) {
        const organizationId = organizationIdFor(session);
        return this.api.put(`/organization/${organizationId}/subscription`, {
            account_id: organizationId,
            subscription_info: subscriptionInfo,
            promo_code: promoCode,
        });
    }
    checkSubscriptionPromoCode(session, promoCode, priceAmount) {
        return this.api.post(`/organization/${organizationIdFor(session)}/promocodes/discount`, {
            promo_code: promoCode,
            price_amount: priceAmount,
        });
    }
    cancelSubscription(session) {
        return this.api.post(`/organization/${organizationIdFor(session)}/subscription/cancel`, {});
    }
    getBankingActivities(session, year, month) {
        const id = this.isOrganizationAccount(session) ? organizationIdFor(session) : session.accountId;
        return this.api.get(`/${id}/bank/activities/${year}/${month}`);
    }
    getSocialConnections(session) {
        return this.api.get(`/organization/${organizationIdFor(session)}/social/connections`);
    }
    authorizeSocialConnection(session, platform, redirectUri) {
        return this.api.post(`/organization/${organizationIdFor(session)}/social/connections`, {
            organization_id: organizationIdFor(session),
            platform,
            redirect_uri: redirectUri,
        });
    }
    completeSocialCallback(session, request) {
        return this.api.post(`/organization/${organizationIdFor(session)}/social/connections/callback`, request);
    }
    isOrganizationAccount(session) {
        return isOrganizationAccount(session);
    }
    static ɵfac = function MyAccountService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || MyAccountService)(i0.ɵɵinject(i1.ApiClientService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: MyAccountService, factory: MyAccountService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MyAccountService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.ApiClientService }], null); })();
