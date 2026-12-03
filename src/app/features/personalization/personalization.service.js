import { Injectable } from '@angular/core';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api/api-client.service";
export class PersonalizationService {
    api;
    constructor(api) {
        this.api = api;
    }
    getPersonalizationData(organizationId) {
        return this.api.get(`/organization/${organizationId}/personalize`);
    }
    updatePersonalization(organizationId, organizationPersonalization) {
        return this.api.put(`/organization/${organizationId}/personalize`, {
            organization_id: organizationId,
            organization_personalization: organizationPersonalization,
        });
    }
    static ɵfac = function PersonalizationService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || PersonalizationService)(i0.ɵɵinject(i1.ApiClientService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: PersonalizationService, factory: PersonalizationService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PersonalizationService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.ApiClientService }], null); })();
