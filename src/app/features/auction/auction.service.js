import { assertApiSuccess } from '../../core/api/api-response';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api/api-client.service";
export class AuctionService {
    api;
    constructor(api) {
        this.api = api;
    }
    // These channels expose data requests through their existing detail/update APIs.
    getRegistrationFields(organizationId, moduleId) {
        return this.getOrganizationAuctionDetails(organizationId, moduleId).pipe(map((response) => objectFromApi(response, 'auction', 'event', 'storefront').data_fields ??
            []));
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
        return this.updateOrganizationAuction(organizationId, moduleId, request);
    }
    getOrganizationAuctions(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/auctions/all`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationAuctionDetails(organizationId, auctionId) {
        return this.api
            .get(`/organization/${organizationId}/auctions/${auctionId}`)
            .pipe(map(assertApiSuccess));
    }
    saveOrganizationAuction(organizationId, request) {
        return this.api
            .post(`/organization/${organizationId}/auctions`, request)
            .pipe(map(assertApiSuccess));
    }
    updateOrganizationAuction(organizationId, auctionId, request) {
        return this.api
            .put(`/organization/${organizationId}/auctions/${auctionId}`, request)
            .pipe(map(assertApiSuccess));
    }
    deleteOrganizationAuction(organizationId, auctionId) {
        return this.api
            .delete(`/organization/${organizationId}/auctions/${auctionId}`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationAuctionItems(organizationId, auctionId) {
        return this.api
            .get(`/organization/${organizationId}/auctions/${auctionId}/items`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationAuctionItemDetails(organizationId, auctionId, itemId) {
        return this.api
            .get(`/organization/${organizationId}/auctions/${auctionId}/items/${itemId}`)
            .pipe(map(assertApiSuccess));
    }
    saveOrganizationAuctionItem(organizationId, auctionId, request) {
        return this.api
            .post(`/organization/${organizationId}/auctions/${auctionId}/items`, request)
            .pipe(map(assertApiSuccess));
    }
    updateOrganizationAuctionItem(organizationId, auctionId, itemId, request) {
        return this.api
            .put(`/organization/${organizationId}/auctions/${auctionId}/items/${itemId}`, request)
            .pipe(map(assertApiSuccess));
    }
    deleteOrganizationAuctionItem(organizationId, auctionId, itemId) {
        return this.api
            .delete(`/organization/${organizationId}/auctions/${auctionId}/items/${itemId}`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationAuctionItemBids(organizationId, auctionId, itemId) {
        return this.api
            .get(`/organization/${organizationId}/auctions/${auctionId}/items/${itemId}/bids`)
            .pipe(map(assertApiSuccess));
    }
    static ɵfac = function AuctionService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || AuctionService)(i0.ɵɵinject(i1.ApiClientService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: AuctionService, factory: AuctionService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AuctionService, [{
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
