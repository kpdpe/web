import { assertApiSuccess } from '../../core/api/api-response';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api/api-client.service";
export class ClassService {
    api;
    constructor(api) {
        this.api = api;
    }
    getRegistrationFields(organizationId, moduleId) {
        return this.api
            .get(`/organization/${encodeURIComponent(organizationId)}/classes/${encodeURIComponent(moduleId)}/fields`)
            .pipe(map(assertApiSuccess));
    }
    saveRegistrationField(organizationId, moduleId, request) {
        return this.api
            .post(`/organization/${encodeURIComponent(organizationId)}/classes/${encodeURIComponent(moduleId)}/fields`, request)
            .pipe(map(assertApiSuccess));
    }
    updateRegistrationFields(organizationId, moduleId, request) {
        return this.api
            .put(`/organization/${encodeURIComponent(organizationId)}/classes/${encodeURIComponent(moduleId)}/fields`, request)
            .pipe(map(assertApiSuccess));
    }
    deleteRegistrationField(organizationId, moduleId, fieldId) {
        return this.api
            .delete(`/organization/${encodeURIComponent(organizationId)}/classes/${encodeURIComponent(moduleId)}/fields/${encodeURIComponent(fieldId)}`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationClasses(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/classes`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationClassDetails(organizationId, classId) {
        return this.api
            .get(`/organization/${organizationId}/classes/${classId}`)
            .pipe(map(assertApiSuccess));
    }
    saveOrganizationClass(organizationId, request) {
        return this.api
            .post(`/organization/${organizationId}/classes`, request)
            .pipe(map(assertApiSuccess));
    }
    updateOrganizationClass(organizationId, classId, request) {
        return this.api
            .put(`/organization/${organizationId}/classes/${classId}`, request)
            .pipe(map(assertApiSuccess));
    }
    deleteOrganizationClass(organizationId, classId) {
        return this.api
            .delete(`/organization/${organizationId}/classes/${classId}`)
            .pipe(map(assertApiSuccess));
    }
    getClassAttendees(organizationId, classId, request = {}) {
        return this.api
            .post(`/organization/${organizationId}/classes/${classId}/attendees`, request)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationClassOrders(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/classes/orders`)
            .pipe(map(assertApiSuccess));
    }
    getClassOrderDetails(organizationId, orderId) {
        return this.api
            .get(`/organization/${organizationId}/classes/orders/${orderId}/info`)
            .pipe(map(assertApiSuccess));
    }
    updateClassOrderDetails(organizationId, orderId, request) {
        return this.api
            .put(`/organization/${organizationId}/classes/orders/${orderId}`, request)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationClassEnrollment(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/classes/enrollment`)
            .pipe(map(assertApiSuccess));
    }
    getClassFields(organizationId, classId) {
        return this.api
            .get(`/organization/${organizationId}/classes/${classId}/fields`)
            .pipe(map(assertApiSuccess));
    }
    saveClassFields(organizationId, classId, request) {
        return this.api
            .post(`/organization/${organizationId}/classes/${classId}/fields`, request)
            .pipe(map(assertApiSuccess));
    }
    updateClassField(organizationId, classId, fieldId, request) {
        return this.api
            .put(`/organization/${organizationId}/classes/${classId}/fields/${fieldId}`, request)
            .pipe(map(assertApiSuccess));
    }
    deleteClassField(organizationId, classId, fieldId) {
        return this.api
            .delete(`/organization/${organizationId}/classes/${classId}/fields/${fieldId}`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationPromoCodes(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/promocodes`)
            .pipe(map(assertApiSuccess));
    }
    getClassSignupsUsedPromocode(organizationId, promoCode) {
        return this.api
            .get(`/organization/${organizationId}/promocodes/usage/${encodeURIComponent(promoCode)}/class/signups`)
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
    getTransportationServices(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/transportation/services`)
            .pipe(map(assertApiSuccess));
    }
    getTransportationServiceDetails(organizationId, serviceId) {
        return this.api
            .get(`/organization/${organizationId}/transportation/services/${serviceId}`)
            .pipe(map(assertApiSuccess));
    }
    saveTransportationService(organizationId, request) {
        return this.api
            .post(`/organization/${organizationId}/transportation/services`, request)
            .pipe(map(assertApiSuccess));
    }
    updateTransportationService(organizationId, serviceId, request) {
        return this.api
            .put(`/organization/${organizationId}/transportation/services/${serviceId}`, request)
            .pipe(map(assertApiSuccess));
    }
    deleteTransportationService(organizationId, serviceId) {
        return this.api
            .delete(`/organization/${organizationId}/transportation/services/${serviceId}`)
            .pipe(map(assertApiSuccess));
    }
    getClassSessions(organizationId, classId) {
        return this.api
            .get(`/organization/${organizationId}/classes/${classId}/sessions`)
            .pipe(map(assertApiSuccess));
    }
    getScheduledPickups(organizationId, classId, sessionId) {
        return this.api
            .get(`/organization/${organizationId}/classes/${classId}/sessions/${sessionId}/pickup-schedule`)
            .pipe(map(assertApiSuccess));
    }
    getScheduledPickupDetails(organizationId, classId, sessionId, pickupId) {
        return this.api
            .get(`/organization/${organizationId}/classes/${classId}/sessions/${sessionId}/pickups/${pickupId}`)
            .pipe(map(assertApiSuccess));
    }
    updateScheduledPickupDetails(organizationId, classId, sessionId, pickupId, request) {
        return this.api
            .put(`/organization/${organizationId}/classes/${classId}/sessions/${sessionId}/pickups/${pickupId}`, request)
            .pipe(map(assertApiSuccess));
    }
    static ɵfac = function ClassService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || ClassService)(i0.ɵɵinject(i1.ApiClientService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: ClassService, factory: ClassService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ClassService, [{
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
