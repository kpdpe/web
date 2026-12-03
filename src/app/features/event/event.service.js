import { assertApiSuccess } from '../../core/api/api-response';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api/api-client.service";
export class EventService {
    api;
    constructor(api) {
        this.api = api;
    }
    getRegistrationFields(organizationId, moduleId) {
        return this.api
            .get(`/ticket/event/${encodeURIComponent(moduleId)}/fields`)
            .pipe(map(assertApiSuccess));
    }
    saveRegistrationField(organizationId, moduleId, request) {
        return this.api
            .post(`/ticket/event/${encodeURIComponent(moduleId)}/fields`, request)
            .pipe(map(assertApiSuccess));
    }
    updateRegistrationFields(organizationId, moduleId, request) {
        return this.api
            .put(`/ticket/event/${encodeURIComponent(moduleId)}/fields`, request)
            .pipe(map(assertApiSuccess));
    }
    deleteRegistrationField(organizationId, moduleId, fieldId) {
        return this.api
            .delete(`/ticket/event/${encodeURIComponent(moduleId)}/fields/${encodeURIComponent(fieldId)}`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationEvents(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/tickets`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationEventDetails(organizationId, eventId) {
        return this.api
            .get(`/organization/${organizationId}/tickets/${eventId}`)
            .pipe(map(assertApiSuccess));
    }
    saveOrganizationEvent(request) {
        return this.api.post('/ticket/event', request).pipe(map(assertApiSuccess));
    }
    updateOrganizationEvent(eventId, request) {
        return this.api
            .put(`/ticket/event/${eventId}`, request)
            .pipe(map(assertApiSuccess));
    }
    deleteOrganizationEvent(eventId) {
        return this.api.delete(`/ticket/event/${eventId}`).pipe(map(assertApiSuccess));
    }
    getOrganizationEventAttributes(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/ticketattributes`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationEventAttributeDetails(organizationId, attributeId) {
        return this.api
            .get(`/organization/${organizationId}/ticketattributes/${attributeId}`)
            .pipe(map(assertApiSuccess));
    }
    saveOrganizationEventAttribute(organizationId, request) {
        return this.api
            .post(`/organization/${organizationId}/ticketattributes`, request)
            .pipe(map(assertApiSuccess));
    }
    updateOrganizationEventAttribute(organizationId, attributeId, request) {
        return this.api
            .put(`/organization/${organizationId}/ticketattributes/${attributeId}`, request)
            .pipe(map(assertApiSuccess));
    }
    deleteOrganizationEventAttribute(organizationId, attributeId) {
        return this.api
            .delete(`/organization/${organizationId}/ticketattributes/${attributeId}`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationEventTicketTypes(eventId) {
        return this.api
            .get(`/ticket/event/${eventId}/tickettypes`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationEventTicketTypeDetails(eventId, ticketTypeId) {
        return this.api
            .get(`/ticket/event/${eventId}/tickettypes/${ticketTypeId}`)
            .pipe(map(assertApiSuccess));
    }
    saveOrganizationEventTicketType(eventId, request) {
        return this.api
            .post(`/ticket/event/${eventId}/tickettypes`, request)
            .pipe(map(assertApiSuccess));
    }
    updateOrganizationEventTicketType(eventId, ticketTypeId, request) {
        return this.api
            .put(`/ticket/event/${eventId}/tickettypes/${ticketTypeId}`, request)
            .pipe(map(assertApiSuccess));
    }
    deleteOrganizationEventTicketType(eventId, ticketTypeId) {
        return this.api
            .delete(`/ticket/event/${eventId}/tickettypes/${ticketTypeId}`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationEventPriceCategories(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/ticketcategories`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationEventPriceCategoryDetails(organizationId, priceCategoryId) {
        return this.api
            .get(`/organization/${organizationId}/ticketcategories/${priceCategoryId}`)
            .pipe(map(assertApiSuccess));
    }
    saveOrganizationEventPriceCategory(organizationId, request) {
        return this.api
            .post(`/organization/${organizationId}/ticketcategories`, request)
            .pipe(map(assertApiSuccess));
    }
    updateOrganizationEventPriceCategory(organizationId, priceCategoryId, request) {
        return this.api
            .put(`/organization/${organizationId}/ticketcategories/${priceCategoryId}`, request)
            .pipe(map(assertApiSuccess));
    }
    deleteOrganizationEventPriceCategory(organizationId, priceCategoryId) {
        return this.api
            .delete(`/organization/${organizationId}/ticketcategories/${priceCategoryId}`)
            .pipe(map(assertApiSuccess));
    }
    getOrganizationEventOrders(organizationId) {
        return this.api
            .get(`/organization/${organizationId}/ticketorders`)
            .pipe(map(assertApiSuccess));
    }
    getEventOrderDetails(orderId) {
        return this.api.get(`/ticket/event/order/${orderId}`).pipe(map(assertApiSuccess));
    }
    updateEventOrderDetails(orderId, request) {
        return this.api
            .put(`/ticket/event/order/${orderId}`, request)
            .pipe(map(assertApiSuccess));
    }
    getTicketStatus(ticketId) {
        return this.api.get(`/ticket/${ticketId}/info`).pipe(map(assertApiSuccess));
    }
    updateTicketStatus(ticketId, request) {
        return this.api
            .put(`/ticket/${ticketId}/info`, request)
            .pipe(map(assertApiSuccess));
    }
    getEventFields(eventId) {
        return this.api.get(`/ticket/event/${eventId}/fields`).pipe(map(assertApiSuccess));
    }
    saveEventFields(eventId, request) {
        return this.api
            .post(`/ticket/event/${eventId}/fields`, request)
            .pipe(map(assertApiSuccess));
    }
    updateEventFields(eventId, request) {
        return this.api
            .put(`/ticket/event/${eventId}/fields`, request)
            .pipe(map(assertApiSuccess));
    }
    deleteEventField(eventId, fieldId) {
        return this.api
            .delete(`/ticket/event/${eventId}/fields/${fieldId}`)
            .pipe(map(assertApiSuccess));
    }
    getEventTicketTypeFields(eventId, ticketTypeId) {
        return this.api
            .get(`/ticket/event/${eventId}/tickettypes/${ticketTypeId}/fields`)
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
    static ɵfac = function EventService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || EventService)(i0.ɵɵinject(i1.ApiClientService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: EventService, factory: EventService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(EventService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.ApiClientService }], null); })();
export { arrayFromApi, objectFromApi } from '../../core/api/api-response';
