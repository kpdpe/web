import { trimmedStringValue as stringValue } from '../../shared/forms/value-conversion';
import { recordValueOrUndefined as recordValue } from '../../shared/forms/value-conversion';
import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import * as i0 from "@angular/core";
const storageKey = 'currentUser';
const tokenExpirySkewMs = 60_000;
export class AuthSessionService {
    router = inject(Router, { optional: true });
    expiryTimer;
    sessionTimedOut = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "sessionTimedOut" }] : /* istanbul ignore next */ []));
    sessionSignal = signal(this.readStoredSession(), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "sessionSignal" }] : /* istanbul ignore next */ []));
    session = this.sessionSignal.asReadonly();
    isAuthenticated = computed(() => isSessionActive(this.sessionSignal()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isAuthenticated" }] : /* istanbul ignore next */ []));
    /** Restored synchronously; login installs the entire normalized session before routing. */
    organizationId = computed(() => organizationIdFor(this.sessionSignal()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "organizationId" }] : /* istanbul ignore next */ []));
    organizationContext = computed(() => ({
        organizationId: this.organizationId(),
        accountId: this.sessionSignal()?.accountId || '',
        isReady: this.isAuthenticated() && Boolean(this.organizationId()),
    }), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "organizationContext" }] : /* istanbul ignore next */ []));
    constructor() {
        this.scheduleExpiry();
        const checkExpiry = () => {
            if (this.sessionSignal() && !isSessionActive(this.sessionSignal()))
                this.expireSession();
        };
        window.addEventListener('focus', checkExpiry);
        document.addEventListener('visibilitychange', checkExpiry);
        inject(DestroyRef).onDestroy(() => {
            clearTimeout(this.expiryTimer);
            window.removeEventListener('focus', checkExpiry);
            document.removeEventListener('visibilitychange', checkExpiry);
        });
    }
    expireSession(expectedToken) {
        const current = this.sessionSignal();
        if (!current || (expectedToken && current.token !== expectedToken))
            return;
        this.clearSession();
        this.sessionTimedOut.set(true);
        const returnUrl = this.router?.url;
        void this.router?.navigate(['/login'], {
            queryParams: {
                reason: 'session-timeout',
                ...(returnUrl && !returnUrl.startsWith('/login') ? { returnUrl } : {}),
            },
            replaceUrl: true,
        });
    }
    scheduleExpiry() {
        clearTimeout(this.expiryTimer);
        const session = this.sessionSignal();
        if (!session)
            return;
        const remaining = Date.parse(session.timeIssue) + session.expiresIn * 1000 - tokenExpirySkewMs - Date.now();
        this.expiryTimer = setTimeout(() => {
            if (isSessionActive(this.sessionSignal()))
                this.scheduleExpiry();
            else
                this.expireSession(session.token);
        }, Math.max(0, Math.min(remaining, 2_147_483_647)));
    }
    setSession(value) {
        const session = normalizeAuthSession(value);
        if (!isSessionActive(session)) {
            this.clearSession();
            return;
        }
        this.sessionTimedOut.set(false);
        this.sessionSignal.set(session);
        this.scheduleExpiry();
        localStorage.setItem(storageKey, JSON.stringify(session));
    }
    clearSession() {
        clearTimeout(this.expiryTimer);
        this.sessionSignal.set(null);
        localStorage.removeItem(storageKey);
    }
    get token() {
        const session = this.sessionSignal();
        if (!isSessionActive(session)) {
            this.expireSession();
            return '';
        }
        return session.token;
    }
    // Navigation hint only. API Gateway and the publishing API enforce authorization.
    hasGroup(group) {
        if (!this.isAuthenticated())
            return false;
        try {
            const payload = this.token.split('.')[1].replaceAll('-', '+').replaceAll('_', '/');
            const groups = JSON.parse(atob(payload))['cognito:groups'];
            return Array.isArray(groups) && groups.includes(group);
        }
        catch {
            return false;
        }
    }
    readStoredSession() {
        const stored = localStorage.getItem(storageKey);
        if (!stored) {
            return null;
        }
        try {
            const parsed = JSON.parse(stored);
            const session = normalizeAuthSession(parsed);
            if (!isSessionActive(session)) {
                this.sessionTimedOut.set(Boolean(session));
                localStorage.removeItem(storageKey);
                return null;
            }
            return session;
        }
        catch {
            localStorage.removeItem(storageKey);
            return null;
        }
    }
    static ɵfac = function AuthSessionService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AuthSessionService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: AuthSessionService, factory: AuthSessionService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AuthSessionService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [], null); })();
/** Only organization accounts may use their own account ID as the legacy tenant alias.
 * Staff account IDs identify a person, and must never become a tenant fallback.
 * This is client context, not an authorization decision; the server must authorize it.
 */
export function organizationIdFor(session) {
    if (!session)
        return '';
    const type = identityValue(session.accountType).toLowerCase();
    if (type !== 'organization' && type !== 'staff')
        return '';
    return (identityValue(session.organizationId) ||
        (type === 'organization' ? identityValue(session.accountId) : ''));
}
export function identityValue(value) {
    if (typeof value !== 'string')
        return '';
    const id = value.trim();
    return !id || /^(undefined|null)$/i.test(id) ? '' : id;
}
function firstIdentity(record, keys) {
    for (const key of keys) {
        const id = identityValue(record[key]);
        if (id)
            return id;
    }
    return '';
}
export function normalizeAuthSession(input) {
    const parsed = { ...input, ...(recordValue(input['token_response']) || {}) };
    const legacyToken = recordValue(parsed['token']) || {};
    const token = identityValue(parsed['token']) || identityValue(legacyToken['value']);
    if (!token)
        return null;
    const accountId = firstIdentity(parsed, [
        'accountId',
        'account_id',
        'AccountID',
        'AccountId',
        'accountid',
        'id',
    ]);
    const accountType = firstIdentity(parsed, [
        'accountType',
        'account_type',
        'AccountType',
        'type',
    ]).toLowerCase();
    const explicitOrganizationId = firstIdentity(parsed, [
        'organizationId',
        'organization_id',
        'OrganizationID',
        'OrganizationId',
        'organizationid',
    ]);
    return {
        username: stringValue(parsed['username']),
        token,
        accessToken: firstIdentity(parsed, ['accessToken', 'access_token']) ||
            identityValue(legacyToken['accessToken']),
        refreshToken: firstIdentity(parsed, ['refreshToken', 'refresh_token']) ||
            identityValue(legacyToken['refreshValue']),
        accountId,
        accountType,
        organizationId: organizationIdFor({
            accountId,
            accountType,
            organizationId: explicitOrganizationId,
        }),
        statusOfAccount: firstIdentity(parsed, ['statusOfAccount', 'user_account_status', 'status']),
        expiresIn: numberValue(parsed['expiresIn'] ?? parsed['expires_in'] ?? legacyToken['expiresIn']),
        timeIssue: firstIdentity(parsed, ['timeIssue', 'time_issue']) || identityValue(legacyToken['issueAt']),
        privilege: recordValue(parsed['privilege']),
        subscriptionInfo: recordValue(parsed['subscriptionInfo'] ?? parsed['subscription_info']),
        subscriptionDetails: recordValue(parsed['subscriptionDetails'] ?? parsed['subscription_details']),
        ...(parsed['organizationType'] || parsed['organization_type']
            ? {
                organizationType: stringValue(parsed['organizationType'] ?? parsed['organization_type']),
            }
            : {}),
        ...(parsed['causeStatement'] || parsed['cause_statement']
            ? {
                causeStatement: stringValue(parsed['causeStatement'] ?? parsed['cause_statement']),
            }
            : {}),
    };
}
function numberValue(value) {
    const parsed = Number(value ?? 0);
    return Number.isFinite(parsed) ? parsed : 0;
}
function isSessionActive(session) {
    return Boolean(session?.token) && !isSessionExpired(session);
}
function isSessionExpired(session) {
    if (!session?.token) {
        return true;
    }
    const issuedAtMs = Date.parse(session.timeIssue);
    const expiresInMs = session.expiresIn * 1000;
    if (!Number.isFinite(issuedAtMs) || !Number.isFinite(expiresInMs) || expiresInMs <= 0) {
        return true;
    }
    return Date.now() >= issuedAtMs + expiresInMs - tokenExpirySkewMs;
}
/** Account category check only; organization identity and privileges are checked separately. */
export function isOrganizationAccount(session) {
    const type = session.accountType.toLowerCase();
    return type === 'organization' || type === 'staff';
}
/** Onboarding may refresh status without changing the authenticated identity/token. */
export function sessionMatches(expected, current) {
    return (current?.accountId === expected.accountId &&
        current.organizationId === expected.organizationId &&
        current.accountType === expected.accountType &&
        current.token === expected.token);
}
/** External Class pages keep their explicit route-selected organization before session fallback. */
export function organizationIdForExternalPage(session, externalOrganizationId) {
    return externalOrganizationId || organizationIdFor(session);
}
