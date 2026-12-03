import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api/api-client.service";
export class StoreService {
    api;
    constructor(api) {
        this.api = api;
    }
    // These channels expose data requests through their existing detail/update APIs.
    getRegistrationFields(organizationId, moduleId) {
        return this.getOrganizationStoreDetails(organizationId, moduleId).pipe(map((response) => objectFromApi(response, 'store', 'event', 'storefront').data_fields ?? []));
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
            storefront_id: moduleId,
            data_field_changes: change,
        };
        return this.updateOrganizationStore(moduleId, request);
    }
    getOrganizationStores(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/stores`)
            .pipe(map(assertStoreResponse));
    }
    saveOrganizationStore(request) {
        return this.api.post('/store', request).pipe(map(assertStoreResponse));
    }
    updateOrganizationStore(storeId, request) {
        return this.api
            .put(`/store/${storeId}`, request)
            .pipe(map(assertStoreResponse));
    }
    getOrganizationStoreDetails(organizationId, storeId) {
        return this.api
            .get(`/organization/${organizationId}/stores/${storeId}`)
            .pipe(map(assertStoreResponse));
    }
    deleteOrganizationStore(storeId) {
        return this.api.delete(`/store/${storeId}`).pipe(map(assertStoreResponse));
    }
    getOrganizationStoreItems(organizationId, storeId) {
        return this.api
            .get(`/organization/${organizationId}/storeitems/store/${storeId}`)
            .pipe(map(assertStoreResponse));
    }
    getAllOrganizationStoreItems(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/storeitems`)
            .pipe(map(assertStoreResponse));
    }
    getOrganizationStoreItemDetails(organizationId, storeItemId) {
        return this.api
            .get(`/organization/${organizationId}/storeitems/${storeItemId}`)
            .pipe(map(assertStoreResponse));
    }
    saveOrganizationStoreItem(storeId, request) {
        return this.api
            .post(`/store/${storeId}/items`, request)
            .pipe(map(assertStoreResponse));
    }
    updateOrganizationStoreItem(storeId, request) {
        return this.api
            .put(`/store/${storeId}/items`, request)
            .pipe(map(assertStoreResponse));
    }
    deleteOrganizationStoreItem(storeId, storeItemId) {
        return this.api
            .delete(`/store/${storeId}/items/${storeItemId}`)
            .pipe(map(assertStoreResponse));
    }
    importOrganizationStoreItems(storeId, request) {
        return this.api
            .post(`/store/${storeId}/items/import`, request)
            .pipe(map(assertStoreResponse));
    }
    getOrganizationStoreAttributes(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/storeitemattributes`)
            .pipe(map(assertStoreResponse));
    }
    getOrganizationStoreAttributeDetails(organizationId, attributeId) {
        return this.api
            .get(`/organization/${organizationId}/storeitemattributes/${attributeId}`)
            .pipe(map(assertStoreResponse));
    }
    saveOrganizationStoreAttribute(organizationId, request) {
        return this.api
            .post(`/organization/${organizationId}/storeitemattributes`, request)
            .pipe(map(assertStoreResponse));
    }
    updateOrganizationStoreAttribute(organizationId, attributeId, request) {
        return this.api
            .put(`/organization/${organizationId}/storeitemattributes/${attributeId}`, request)
            .pipe(map(assertStoreResponse));
    }
    deleteOrganizationStoreAttribute(organizationId, attributeId) {
        return this.api
            .delete(`/organization/${organizationId}/storeitemattributes/${attributeId}`)
            .pipe(map(assertStoreResponse));
    }
    getOrganizationStoreOrders(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/storeorders`)
            .pipe(map(assertStoreResponse));
    }
    getStoreOrderDetails(orderId) {
        return this.api.get(`/store/order/${orderId}`).pipe(map(assertStoreResponse));
    }
    updateStoreOrderDetails(orderId, request) {
        return this.api
            .put(`/store/order/${orderId}`, request)
            .pipe(map(assertStoreResponse));
    }
    getOrganizationStoresItemInventoryData(organizationId, storeItemId) {
        return this.api
            .get(`/organization/${organizationId}/storeitems/${storeItemId}/inventory`)
            .pipe(map(assertStoreResponse));
    }
    updateOrganizationStoresItemInventoryData(organizationId, storeItemId, request) {
        return this.api
            .put(`/organization/${organizationId}/storeitems/${storeItemId}/inventory`, request)
            .pipe(map(assertStoreResponse));
    }
    getOrganizationPromoCodes(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/promocodes`)
            .pipe(map(assertStoreResponse));
    }
    getOrganizationPromoCodeDetails(organizationId, promoCodeId) {
        return this.api
            .get(`/organization/${organizationId}/promocodes/${promoCodeId}`)
            .pipe(map(assertStoreResponse));
    }
    saveOrganizationPromoCode(organizationId, request) {
        return this.api
            .post(`/organization/${organizationId}/promocodes`, request)
            .pipe(map(assertStoreResponse));
    }
    updateOrganizationPromoCode(organizationId, promoCodeId, request) {
        return this.api
            .put(`/organization/${organizationId}/promocodes/${promoCodeId}`, request)
            .pipe(map(assertStoreResponse));
    }
    deleteOrganizationPromoCode(organizationId, promoCodeId) {
        return this.api
            .delete(`/organization/${organizationId}/promocodes/${promoCodeId}`)
            .pipe(map(assertStoreResponse));
    }
    static ɵfac = function StoreService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || StoreService)(i0.ɵɵinject(i1.ApiClientService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: StoreService, factory: StoreService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(StoreService, [{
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
        return objectFromApi(data, ...keys);
    }
    return record;
}
/** Web returns business failures in successful HTTP responses. */
export function assertStoreResponse(response) {
    if (!response || typeof response !== 'object')
        return response;
    const result = response;
    const message = String(result['message'] ?? result['Message'] ?? 'Unable to complete the Store operation.');
    if (result['errorType'] === 'Exception') {
        let details = String(result['errorMessage'] ?? message);
        try {
            details = JSON.parse(details).Message || details;
        }
        catch {
            /* Plain-text backend error. */
        }
        throw new Error(details);
    }
    if (result['status'] === false ||
        result['success'] === false ||
        Number(result['Status']) >= 400 ||
        /duplicate/i.test(message)) {
        throw new Error(message);
    }
    return response;
}
