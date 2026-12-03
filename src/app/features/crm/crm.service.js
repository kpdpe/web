import { Injectable } from '@angular/core';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api/api-client.service";
export class CrmService {
    api;
    constructor(api) {
        this.api = api;
    }
    getContacts(organizationId) {
        return this.api.get(`organization/${organizationId}/crm/contacts`);
    }
    getContact(organizationId, contactId) {
        return this.api.get(`organization/${organizationId}/crm/contacts/${contactId}`);
    }
    saveContact(organizationId, request) {
        return this.api.post(`organization/${organizationId}/crm/contacts`, request);
    }
    updateContact(organizationId, contactId, request) {
        return this.api.put(`organization/${organizationId}/crm/contacts/${contactId}`, request);
    }
    deleteContact(organizationId, contactId) {
        return this.api.delete(`organization/${organizationId}/crm/contacts/${contactId}`);
    }
    deleteContacts(organizationId, contactIds) {
        return this.api.requestWithBody("DELETE", `organization/${organizationId}/crm/contacts`, { contact_ids: contactIds });
    }
    getContactsFromGroups(organizationId, groupIds) {
        return this.api.post(`organization/${organizationId}/crm/contacts/groups`, {
            group_ids: groupIds,
        });
    }
    importContacts(organizationId, request) {
        return this.api.post(`organization/${organizationId}/crm/contacts/import`, request);
    }
    updateContactOptIn(organizationId, contactId, request) {
        return this.api.put(`organization/${organizationId}/crm/contacts/${contactId}/OptIn`, request);
    }
    getGroups(organizationId) {
        return this.api.get(`organization/${organizationId}/crm/contactgroups`);
    }
    getGroupsByType(organizationId, type) {
        return this.api.get(`organization/${organizationId}/crm/contactgroups/types/${type}`);
    }
    getGroup(organizationId, groupId) {
        return this.api.get(`organization/${organizationId}/crm/contactgroups/${groupId}`);
    }
    saveGroup(organizationId, request) {
        return this.api.post(`organization/${organizationId}/crm/contactgroups`, request);
    }
    updateGroup(organizationId, groupId, request) {
        return this.api.put(`organization/${organizationId}/crm/contactgroups/${groupId}`, request);
    }
    deleteGroup(organizationId, groupId) {
        return this.api.delete(`organization/${organizationId}/crm/contactgroups/${groupId}`);
    }
    getContactGroups(organizationId, contactId) {
        return this.api.get(`organization/${organizationId}/crm/contacts/${contactId}/groups`);
    }
    saveContactGroups(organizationId, contactId, request) {
        return this.api.post(`organization/${organizationId}/crm/contacts/${contactId}/groups`, request);
    }
    deleteContactGroups(organizationId, contactId, request) {
        return this.api.requestWithBody('DELETE', `organization/${organizationId}/crm/contacts/${contactId}/groups`, request);
    }
    updatePublicEmailPreference(organizationId, contactId, email, optIn) {
        return this.api.post(`organization/${organizationId}/crm/contacts/${contactId}/OptIn`, { organization_id: organizationId, contact_id: contactId, email, opt_in: optIn });
    }
    getGroupContacts(organizationId, groupId) {
        return this.api.get(`organization/${organizationId}/crm/contactgroups/${groupId}/contacts`);
    }
    saveGroupContacts(organizationId, groupId, request) {
        return this.api.post(`organization/${organizationId}/crm/contactgroups/${groupId}/contacts`, request);
    }
    getNotes(organizationId, contactId) {
        return this.api.get(`organization/${organizationId}/crm/contacts/${contactId}/notes`);
    }
    getNote(organizationId, contactId, noteId) {
        return this.api.get(`organization/${organizationId}/crm/contacts/${contactId}/notes/${noteId}`);
    }
    saveNote(organizationId, contactId, request) {
        return this.api.post(`organization/${organizationId}/crm/contacts/${contactId}/notes`, request);
    }
    updateNote(organizationId, contactId, noteId, request) {
        return this.api.put(`organization/${organizationId}/crm/contacts/${contactId}/notes/${noteId}`, request);
    }
    deleteNote(organizationId, contactId, noteId) {
        return this.api.delete(`organization/${organizationId}/crm/contacts/${contactId}/notes/${noteId}`);
    }
    getPledges(organizationId, contactId) {
        return this.api.get(`organization/${organizationId}/crm/contacts/${contactId}/pledges`);
    }
    getPledge(organizationId, contactId, pledgeId) {
        return this.api.get(`organization/${organizationId}/crm/contacts/${contactId}/pledges/${pledgeId}`);
    }
    savePledge(organizationId, contactId, request) {
        return this.api.post(`organization/${organizationId}/crm/contacts/${contactId}/pledges`, request);
    }
    updatePledge(organizationId, contactId, pledgeId, request) {
        return this.api.put(`organization/${organizationId}/crm/contacts/${contactId}/pledges/${pledgeId}`, request);
    }
    deletePledge(organizationId, contactId, pledgeId) {
        return this.api.delete(`organization/${organizationId}/crm/contacts/${contactId}/pledges/${pledgeId}`);
    }
    getPledgePayments(organizationId, contactId, pledgeId) {
        return this.api.get(`organization/${organizationId}/crm/contacts/${contactId}/pledges/${pledgeId}/payments`);
    }
    savePledgePayment(organizationId, contactId, pledgeId, request) {
        return this.api.post(`organization/${organizationId}/crm/contacts/${contactId}/pledges/${pledgeId}/payments`, request);
    }
    getDocuments(organizationId, contactId) {
        return this.api.get(`organization/${organizationId}/crm/contacts/${contactId}/documents`);
    }
    getDocument(organizationId, contactId, documentId) {
        return this.api.get(`organization/${organizationId}/crm/contacts/${contactId}/documents/${documentId}`);
    }
    saveDocument(organizationId, contactId, request) {
        return this.api.post(`organization/${organizationId}/crm/contacts/${contactId}/documents`, request);
    }
    updateDocument(organizationId, contactId, documentId, request) {
        return this.api.put(`organization/${organizationId}/crm/contacts/${contactId}/documents/${documentId}`, request);
    }
    deleteDocument(organizationId, contactId, documentId) {
        return this.api.delete(`organization/${organizationId}/crm/contacts/${contactId}/documents/${documentId}`);
    }
    getEmailSchedules(organizationId) {
        return this.api.get(`organization/${organizationId}/crm/emails/schedules`);
    }
    getEmailSchedule(organizationId, scheduleId) {
        return this.api.get(`organization/${organizationId}/crm/emails/schedules/${scheduleId}`);
    }
    saveEmailSchedule(organizationId, request) {
        return this.api.post(`organization/${organizationId}/crm/emails/schedules`, request);
    }
    updateEmailSchedule(organizationId, scheduleId, request) {
        return this.api.put(`organization/${organizationId}/crm/emails/schedules/${scheduleId}`, request);
    }
    deleteEmailSchedule(organizationId, scheduleId) {
        return this.api.delete(`organization/${organizationId}/crm/emails/schedules/${scheduleId}`);
    }
    getSentEmails(organizationId) {
        return this.api.get(`organization/${organizationId}/crm/emails/sent`);
    }
    sendEmail(organizationId, request) {
        return this.api.post(`organization/${organizationId}/crm/emails/send`, request);
    }
    triggerEmail(organizationId, request) {
        return this.api.post(`organization/${organizationId}/crm/emails/trigger`, request);
    }
    getEmailTriggers(organizationId) {
        return this.api.get(`organization/${organizationId}/crm/emails/trigger`);
    }
    updateEmailTriggers(organizationId, request) {
        return this.api.put(`organization/${organizationId}/crm/emails/trigger`, request);
    }
    getFromEmails(organizationId) {
        return this.api.get(`organization/${organizationId}/crm/emails`);
    }
    getFromEmail(organizationId, addressId) {
        return this.api.get(`organization/${organizationId}/crm/emails/${addressId}`);
    }
    saveFromEmail(organizationId, request) {
        return this.api.post(`organization/${organizationId}/crm/emails`, request);
    }
    updateFromEmail(organizationId, addressId, request) {
        return this.api.put(`organization/${organizationId}/crm/emails/${addressId}`, request);
    }
    deleteFromEmail(organizationId, addressId) {
        return this.api.delete(`organization/${organizationId}/crm/emails/${addressId}`);
    }
    verifyEmailIdentity(organizationId, request) {
        return this.api.post(`organization/${organizationId}/crm/emails/verify/identity`, request);
    }
    verifyEmailStatus(organizationId, request) {
        return this.api.post(`organization/${organizationId}/crm/emails/verify/status`, request);
    }
    getEmailTemplates(organizationId) {
        return this.api.get(`organization/${organizationId}/crm/emails/templates`);
    }
    getEmailTemplate(organizationId, templateId) {
        return this.api.get(`organization/${organizationId}/crm/emails/templates/${templateId}`);
    }
    saveEmailTemplate(organizationId, request) {
        return this.api.post(`organization/${organizationId}/crm/emails/templates`, {
            email_template: request,
        });
    }
    updateEmailTemplate(organizationId, templateId, request) {
        return this.api.put(`organization/${organizationId}/crm/emails/templates/${templateId}`, { email_template: request });
    }
    deleteEmailTemplate(organizationId, templateId) {
        return this.api.delete(`organization/${organizationId}/crm/emails/templates/${templateId}`);
    }
    previewEmailTemplateHtml(organizationId, request) {
        return this.api.post(`organization/${organizationId}/crm/emails/templates/html`, request);
    }
    getEmailTemplateActions(organizationId) {
        return this.api.get(`organization/${organizationId}/crm/emails/templates/actions`);
    }
    getSegmentationThresholds(organizationId) {
        return this.api.get(`organization/${organizationId}/crm/segmentation/thresholds`);
    }
    saveSegmentationThresholds(organizationId, request) {
        return this.api.post(`organization/${organizationId}/crm/segmentation/thresholds`, request);
    }
    getTokenGlossary(organizationId) {
        return this.api.get(`organization/${organizationId}/crm/token-glossary`);
    }
    getEmailTrackingStatus(emailId) {
        return this.api.get(`organization/tracking/email/${emailId}/status`);
    }
    static ɵfac = function CrmService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || CrmService)(i0.ɵɵinject(i1.ApiClientService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: CrmService, factory: CrmService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CrmService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.ApiClientService }], null); })();
export function arrayFromApi(response, ...keys) {
    if (Array.isArray(response))
        return response;
    if (typeof response !== 'object' || response === null)
        return [];
    const record = response;
    for (const key of keys) {
        const value = record[key];
        if (Array.isArray(value))
            return value;
    }
    const data = record['data'];
    if (Array.isArray(data))
        return data;
    if (typeof data === 'object' && data !== null)
        return arrayFromApi(data, ...keys);
    return [];
}
export function objectFromApi(response, ...keys) {
    if (typeof response !== 'object' || response === null)
        return {};
    const record = response;
    for (const key of keys) {
        const value = record[key];
        if (typeof value === 'object' && value !== null && !Array.isArray(value))
            return value;
    }
    const data = record['data'];
    if (typeof data === 'object' && data !== null && !Array.isArray(data))
        return data;
    return record;
}
export function crmId(record, ...keys) {
    for (const key of keys) {
        const value = record[key];
        if (value !== undefined && value !== null && `${value}`.trim())
            return `${value}`;
    }
    return '';
}
