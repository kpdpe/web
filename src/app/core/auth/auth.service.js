import { Injectable } from '@angular/core';
import { map, tap } from 'rxjs';
import { appEnvironment } from '../config/app-environment';
import { normalizeAuthSession } from './auth-session.service';
import * as i0 from "@angular/core";
import * as i1 from "../api/api-client.service";
import * as i2 from "./auth-session.service";
export class LoginChallengeError extends Error {
    challengeType;
    challenge;
    constructor(challengeType, challenge) {
        super(challengeType === 'mfa'
            ? 'Multi-factor authentication is required.'
            : 'A new password is required.');
        this.challengeType = challengeType;
        this.challenge = challenge;
    }
}
export class AuthService {
    api;
    sessions;
    organizationSignupDraft = null;
    saveOrganizationSignupDraft(request) {
        const { password, ...draft } = request;
        this.organizationSignupDraft = draft;
    }
    getOrganizationSignupDraft() {
        return this.organizationSignupDraft ? { ...this.organizationSignupDraft } : null;
    }
    clearOrganizationSignupDraft() {
        this.organizationSignupDraft = null;
    }
    prepareEmailVerification(accountId, accountType) {
        if (!accountId.trim())
            throw new Error('The signup response did not include an account ID.');
        sessionStorage.setItem('pending-email-verification', JSON.stringify({ accountId, accountType }));
    }
    pendingEmailVerification() {
        try {
            const value = JSON.parse(sessionStorage.getItem('pending-email-verification') || 'null');
            if (typeof value?.accountId === 'string' &&
                value.accountId.trim() &&
                ['organization', 'individual'].includes(value.accountType))
                return value;
        }
        catch {
            /* An expired or malformed draft must not authorize verification. */
        }
        return null;
    }
    clearPendingEmailVerification() {
        sessionStorage.removeItem('pending-email-verification');
    }
    verifyEmail(accountId, code) {
        return this.api.post(`/${encodeURIComponent(accountId)}/email/verify`, {
            account_id: accountId,
            code,
        });
    }
    resendEmailVerification(accountId) {
        return this.api.post(`/${encodeURIComponent(accountId)}/email/sendcode`, {});
    }
    sendPendingEmailVerification(username) {
        return this.api.post(`/login/sendcode/${encodeURIComponent(username)}`, {});
    }
    getWhiteLabelCampaignInfo(campaignId) {
        return this.api.get(`/qrcode/${encodeURIComponent(campaignId)}/dashboard/info`);
    }
    constructor(api, sessions) {
        this.api = api;
        this.sessions = sessions;
    }
    registerOrganization(request) {
        return this.api.post(appEnvironment.apiEndpoints.createOrganization, {
            username: request.username,
            password: request.password,
            email: request.email,
            account_type: 'organization',
            subscription: request.subscription ?? 'start',
            billing_frequency: request.billingFrequency ?? 'annually',
            country_code: 'US',
            currency_code: 'USD',
            // Preserve the exact JSON field spelling sent by Web's working signup form.
            ein: request.ein,
            promo_code: request.promoCode ?? '',
            referral_code: request.referralCode ?? '',
            ignore_ein: request.ignoreEin === true,
            fail_ein: false,
            ...(request.communityId?.trim() ? { community_id: request.communityId.trim() } : {}),
            ...(request.emailId?.trim() ? { email_id: request.emailId.trim() } : {}),
            ...(request.actionId?.trim() ? { action_id: request.actionId.trim() } : {}),
        });
    }
    registerIndividual(request) {
        // Web's Individual signup is a single /user operation. Splitting it into
        // /account and /individual bypasses the source signup/referral workflow.
        return this.api
            .post('user', {
            username: request.username,
            password: request.password,
            email: request.email,
            referral_program_code: request.referralProgramCode?.trim() || null,
        })
            .pipe(map((response) => ({ account_id: this.extractAccountId(response) })));
    }
    login(request) {
        return this.api
            .post(appEnvironment.apiEndpoints.login, {
            username: request.username,
            password: request.password,
            new_password: request.newPassword ?? '',
            session: request.session ?? '',
            mfa_type: request.mfaType ?? '',
            otp_code: request.otpCode ?? '',
            country_code: 'US',
        })
            .pipe(map((response) => this.toAuthSession(response)), tap((session) => this.sessions.setSession(session)));
    }
    verifyMfa(request) {
        return this.api
            .post(`/login/mfa/verify/${encodeURIComponent(request.code)}`, {
            account_id: request.accountId,
            code: request.code,
            access_token: request.accessToken ?? '',
            session: request.session ?? '',
            mfa_type: request.mfaType ?? '',
            username: request.username,
        })
            .pipe(map((response) => this.toAuthSession(response)), tap((session) => this.sessions.setSession(session)));
    }
    requestPasswordReset(request) {
        return this.api.post('/password/forgot', request);
    }
    resetPassword(request) {
        return this.api.put('/password/forgot', request);
    }
    requestUsername(email) {
        return this.api.post('/login/username/forgot', { email });
    }
    logout() {
        this.sessions.clearSession();
    }
    extractAccountId(response) {
        const accountId = typeof response === 'string'
            ? response.trim()
            : (response?.account_id ?? response?.id ?? '').trim();
        if (!accountId) {
            throw new Error('Create account response did not include an account id.');
        }
        return accountId;
    }
    toAuthSession(response) {
        const normalizedResponse = tokenResponse(response);
        const token = stringValue(normalizedResponse['token']);
        if (!token) {
            const mfaChallenge = normalizedResponse['mfa_required_response'];
            if (isRecord(mfaChallenge)) {
                throw new LoginChallengeError('mfa', {
                    ...mfaChallenge,
                    account_id: mfaChallenge['account_id'] || normalizedResponse['account_id'],
                });
            }
            const newPasswordChallenge = normalizedResponse['new_password_required_response'];
            if (isRecord(newPasswordChallenge)) {
                throw new LoginChallengeError('new-password', newPasswordChallenge);
            }
            throw new Error('Login response did not include a token.');
        }
        const session = normalizeAuthSession(normalizedResponse);
        if (!session)
            throw new Error('Login response did not include a valid session.');
        return { ...session, timeIssue: session.timeIssue || new Date().toISOString() };
    }
    static ɵfac = function AuthService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || AuthService)(i0.ɵɵinject(i1.ApiClientService), i0.ɵɵinject(i2.AuthSessionService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: AuthService, factory: AuthService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AuthService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.ApiClientService }, { type: i2.AuthSessionService }], null); })();
function tokenResponse(response) {
    const wrapped = response['token_response'];
    return isRecord(wrapped) ? { ...response, ...wrapped } : response;
}
function isRecord(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function stringValue(value) {
    return (typeof value === 'string' ? value : value === null || value === undefined ? '' : String(value)).trim();
}
function numberValue(value) {
    const parsed = Number(value ?? 0);
    return Number.isFinite(parsed) ? parsed : 0;
}
function recordValue(value) {
    return isRecord(value) ? value : undefined;
}
