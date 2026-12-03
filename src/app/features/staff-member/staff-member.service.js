import { Injectable } from '@angular/core';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api/api-client.service";
export class StaffMemberService {
    api;
    constructor(api) {
        this.api = api;
    }
    setPlatformDesignation(organizationId, enabled) {
        return this.api.put(`operations/platform-accounts/${encodeURIComponent(organizationId)}`, { is_platform_account: enabled });
    }
    sendStaffRecovery(organizationId, staffId) {
        return this.api.post('/login/username/forgot', { organization_id: organizationId, staff_account_id: staffId });
    }
    getOrganizationStaffMembers(organizationId) {
        return this.api.get(`organization/${organizationId}/staffs`);
    }
    getOrganizationStaffMemberDetails(organizationId, staffId) {
        return this.api.get(`organization/${organizationId}/staffs/${staffId}`);
    }
    saveOrganizationStaffMember(organizationId, request) {
        return this.api.post(`organization/${organizationId}/staffs`, request);
    }
    updateOrganizationStaffMember(organizationId, staffId, request) {
        return this.api.put(`organization/${organizationId}/staffs/${staffId}`, request);
    }
    deleteOrganizationStaffMember(organizationId, staffId) {
        return this.api.delete(`organization/${organizationId}/staffs/${staffId}`);
    }
    static ɵfac = function StaffMemberService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || StaffMemberService)(i0.ɵɵinject(i1.ApiClientService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: StaffMemberService, factory: StaffMemberService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(StaffMemberService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.ApiClientService }], null); })();
export function staffArray(response) {
    if (Array.isArray(response))
        return response;
    if (typeof response !== 'object' || response === null)
        return [];
    const record = response;
    for (const key of ['staffs', 'staff_members', 'organization_staff', 'data']) {
        const value = record[key];
        if (Array.isArray(value))
            return value;
    }
    const data = record['data'];
    if (typeof data === 'object' && data !== null)
        return staffArray(data);
    return [];
}
export function staffObject(response) {
    if (typeof response !== 'object' || response === null)
        return {};
    const record = response;
    for (const key of ['staff', 'staff_member', 'organization_staff', 'data']) {
        const value = record[key];
        if (typeof value === 'object' && value !== null && !Array.isArray(value))
            return value;
    }
    return record;
}
