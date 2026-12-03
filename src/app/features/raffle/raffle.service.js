import { assertApiSuccess } from '../../core/api/api-response';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api/api-client.service";
export class RaffleService {
    api;
    constructor(api) {
        this.api = api;
    }
    // These channels expose data requests through their existing detail/update APIs.
    getRegistrationFields(organizationId, moduleId) {
        return this.getOrganizationRaffleDetails(organizationId, moduleId).pipe(map((response) => objectFromApi(response, 'raffle', 'event', 'storefront').data_fields ?? []));
    }
    saveRegistrationField(organizationId, moduleId, body) {
        return this.changeRegistrationFields(organizationId, moduleId, {
            action: 'create',
            datafield: body['datafield'],
        });
    }
    updateRegistrationFields(organizationId, moduleId, body) {
        return this.changeRegistrationFields(organizationId, moduleId, {
            action: 'update',
            datafields: body['datafields'],
        });
    }
    deleteRegistrationField(organizationId, moduleId, fieldId) {
        return this.changeRegistrationFields(organizationId, moduleId, {
            action: 'delete',
            datafield_id: fieldId,
        });
    }
    changeRegistrationFields(organizationId, moduleId, change) {
        const request = {
            owner_account_id: organizationId,
            event_id: moduleId,
            data_field_changes: change,
        };
        return this.updateOrganizationRaffle(organizationId, moduleId, request);
    }
    getOrganizationRaffles(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/raffles`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationRaffleDetails(organizationId, raffleId) {
        return this.api
            .get(`/organization/${organizationId}/raffles/${raffleId}`)
            .pipe(map(assertApiSuccess));
    }
    saveOrganizationRaffle(organizationId, request) {
        return this.api
            .post(`/organization/${organizationId}/raffles`, request)
            .pipe(map(assertApiSuccess));
    }
    updateOrganizationRaffle(organizationId, raffleId, request) {
        return this.api
            .put(`/organization/${organizationId}/raffles/${raffleId}`, request)
            .pipe(map(assertApiSuccess));
    }
    deleteOrganizationRaffle(organizationId, raffleId) {
        return this.api
            .delete(`/organization/${organizationId}/raffles/${raffleId}`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationRafflePrizes(organizationId, raffleId) {
        return this.api
            .get(`/organization/${organizationId}/raffles/${raffleId}/prizes`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationRafflePrizeDetails(organizationId, raffleId, prizeId) {
        return this.api
            .get(`/organization/${organizationId}/raffles/${raffleId}/prizes/${prizeId}`)
            .pipe(map(assertApiSuccess));
    }
    saveOrganizationRafflePrize(organizationId, raffleId, request) {
        return this.api
            .post(`/organization/${organizationId}/raffles/${raffleId}/prizes`, request)
            .pipe(map(assertApiSuccess));
    }
    updateOrganizationRafflePrize(organizationId, raffleId, prizeId, request) {
        return this.api
            .put(`/organization/${organizationId}/raffles/${raffleId}/prizes/${prizeId}`, request)
            .pipe(map(assertApiSuccess));
    }
    deleteOrganizationRafflePrize(organizationId, raffleId, prizeId) {
        return this.api
            .delete(`/organization/${organizationId}/raffles/${raffleId}/prizes/${prizeId}`)
            .pipe(map(assertApiSuccess));
    }
    drawRafflePrize(organizationId, raffleId, prizeId, request) {
        return this.api
            .post(`/organization/${organizationId}/raffles/${raffleId}/prizes/${prizeId}/drawing`, request)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationRaffleOrders(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/raffles/orders`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationRaffleWinners(organizationId, raffleId) {
        return this.api
            .get(`/organization/${organizationId}/raffles/${raffleId}/winners`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationRaffleWinnerDetails(organizationId, raffleId, drawingId) {
        return this.api
            .get(`/organization/${organizationId}/raffles/${raffleId}/drawings/${drawingId}`)
            .pipe(map(assertApiSuccess));
    }
    updateOrganizationRaffleWinner(organizationId, raffleId, prizeId, drawingId, request) {
        return this.api
            .put(`/organization/${organizationId}/raffles/${raffleId}/prizes/${prizeId}/drawing/${drawingId}`, request)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationPromoCodes(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/promocodes`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationPromoCodeDetails(organizationId, promoCodeId) {
        return this.api
            .get(`/organization/${organizationId}/promocodes/${promoCodeId}`)
            .pipe(map(assertApiSuccess));
    }
    saveOrganizationPromoCode(organizationId, request) {
        return this.api
            .post(`/organization/${organizationId}/promocodes`, request)
            .pipe(map(assertApiSuccess));
    }
    updateOrganizationPromoCode(organizationId, promoCodeId, request) {
        return this.api
            .put(`/organization/${organizationId}/promocodes/${promoCodeId}`, request)
            .pipe(map(assertApiSuccess));
    }
    deleteOrganizationPromoCode(organizationId, promoCodeId) {
        return this.api
            .delete(`/organization/${organizationId}/promocodes/${promoCodeId}`)
            .pipe(map(assertApiSuccess));
    }
    static ɵfac = function RaffleService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || RaffleService)(i0.ɵɵinject(i1.ApiClientService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: RaffleService, factory: RaffleService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(RaffleService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.ApiClientService }], null); })();
export function arrayFromApi(response, ...keys) {
    if (Array.isArray(response)) {
        return response;
    }
    if (typeof response !== 'object' || response === null) {
        return [];
    }
    const record = response;
    for (const key of keys) {
        const value = record[key];
        if (Array.isArray(value)) {
            return value;
        }
    }
    const data = record['data'];
    if (Array.isArray(data)) {
        return data;
    }
    if (typeof data === 'object' && data !== null) {
        return arrayFromApi(data, ...keys);
    }
    return [];
}
export function objectFromApi(response, ...keys) {
    if (typeof response !== 'object' || response === null || Array.isArray(response)) {
        return {};
    }
    const record = response;
    for (const key of keys) {
        const value = record[key];
        if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
            return value;
        }
    }
    const data = record['data'];
    if (typeof data === 'object' && data !== null && !Array.isArray(data)) {
        return data;
    }
    return record;
}
