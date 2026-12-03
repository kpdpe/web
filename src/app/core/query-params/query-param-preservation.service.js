import { Injectable, signal } from '@angular/core';
import { NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
export const preservedQueryParamNames = [
    'returnUrl',
    'ownerId',
    'campaignId',
    'iswhitelabel',
    'emailid',
    'actionid',
    'communityid',
    'communityId',
    'REFPROG',
    'organizationid',
    'organizationId',
    'qrcode_id',
    'teamid',
    'teamId',
    'whitelabel',
    'promocode',
    'promoCode',
    'promo_code',
    'referral',
    'referralCode',
    'referral_code',
    'ref',
    'accountType',
    'subscription',
    'plan',
    'billing_frequency',
    'billingCycle',
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_content',
    'utm_term',
];
export class QueryParamPreservationService {
    router;
    queryParams = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "queryParams" }] : /* istanbul ignore next */ []));
    fragment = signal(undefined, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "fragment" }] : /* istanbul ignore next */ []));
    constructor(router) {
        this.router = router;
        this.captureFromUrl(this.router.url);
        this.router.events
            .pipe(filter((event) => event instanceof NavigationEnd))
            .subscribe((event) => this.captureFromUrl(event.urlAfterRedirects));
    }
    merge(extra = {}) {
        return { ...this.queryParams(), ...extra };
    }
    getFirst(names) {
        const params = this.queryParams();
        const match = names.find((name) => String(params[name] ?? '').trim().length > 0);
        return match ? String(params[match]) : '';
    }
    preserveFrom(source) {
        return preservedQueryParamNames.reduce((params, name) => {
            if (source[name] !== undefined && source[name] !== null && source[name] !== '') {
                params[name] = source[name];
            }
            return params;
        }, {});
    }
    captureFromUrl(url) {
        const tree = this.router.parseUrl(url);
        this.queryParams.set(this.preserveFrom(tree.queryParams));
        this.fragment.set(tree.fragment ?? undefined);
    }
    static ɵfac = function QueryParamPreservationService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || QueryParamPreservationService)(i0.ɵɵinject(i1.Router)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: QueryParamPreservationService, factory: QueryParamPreservationService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(QueryParamPreservationService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.Router }], null); })();
