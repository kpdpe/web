import { validateGivingOverview, validateGivingInventory } from './giving-dashboard.model';
import { validateAccountOverview, validateAccountInventory } from './account-dashboard.model';
import { validateOpportunity, validateOpportunityPage, } from './business-development.model';
import { validateGivingPage, validateGivingRecord, } from './platform-giving.model';
import { validateAccount, validateAccountsPage, } from './platform-account.model';
import { validateChannelPage, } from './platform-channel.model';
import { readPlatformPages } from '../../core/api/read-platform-pages';
import { runSqlQuery } from '../../core/api/sql-query';
import { Injectable } from '@angular/core';
import { forkJoin, EMPTY, defer, expand, map, reduce, timeout } from 'rxjs';
import { assertApiSuccess } from '../../core/api/api-response';
import { normalizeCommissionPage, } from './commission-dashboard.api';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api/api-client.service";
export class OperationsService {
    api;
    getBusinessOpportunities() {
        return readPlatformPages((cursor) => this.api
            .get('/operations/business-development' +
            (cursor ? '?cursor=' + encodeURIComponent(cursor) : ''))
            .pipe(map(assertApiSuccess), map(validateOpportunityPage)), (row) => row.record_id);
    }
    getBusinessInventory(filters) {
        return this.api.get('/operations/business-development?' + new URLSearchParams({ ...filters, operation: 'inventory' })).pipe(timeout(30_000), map(assertApiSuccess), map(value => {
            if (!Array.isArray(value.items) || !Number.isSafeInteger(value.total) || value.total < 0 || !Number.isInteger(value.page) || value.page < 1 || !Number.isInteger(value.page_size) || value.page_size < 1 || value.page_size > 100 || value.items.length > value.page_size)
                throw new Error('Pipeline inventory is incomplete.');
            value.items.forEach(validateOpportunity);
            return value;
        }));
    }
    getBusinessOpportunity(id) {
        return this.api
            .get('/operations/business-development?record_id=' + encodeURIComponent(id))
            .pipe(timeout(30_000), map(assertApiSuccess), map(validateOpportunity), map((row) => {
            if (row.record_id !== id ||
                !Array.isArray(row.activity) ||
                typeof row.more_activity !== 'boolean')
                throw new Error('Opportunity details are incomplete. Refresh and retry.');
            return row;
        }));
    }
    saveBusinessOpportunity(body) {
        return this.api
            .post('/operations/business-development', body)
            .pipe(timeout(30_000), map(assertApiSuccess), map(validateOpportunity), map((row) => {
            if (row.record_id !== body.record_id || row.version !== body.version + 1)
                throw new Error('Save response did not match this opportunity. Refresh before retrying.');
            const trackingFields = ['estimated_annual_revenue', 'revenue_currency', 'probability_percent', 'expected_close_date', 'follow_up_status'];
            if (trackingFields.some(field => body[field] !== undefined && row[field] !== body[field]))
                throw new Error('Opportunity tracking fields were not confirmed. Update the backend and refresh before retrying.');
            const partnerFields = [
                'partner_status',
                'partner_type',
                'partner_reason',
                'agreement_reference',
                'renewal_date',
            ];
            if (body.kind === 'partnership' &&
                partnerFields.some((field) => body[field] !== undefined && row[field] !== body[field]?.trim()))
                throw new Error('Partner fields were not confirmed. Refresh before retrying.');
            return row;
        }));
    }
    getGivingOverview(kind, organization = '', dates = {}) {
        return this.api.get('/operations/donations-pledges?' + new URLSearchParams({ ...dates, operation: 'overview', kind, organization_id: organization }))
            .pipe(timeout(30_000), map(assertApiSuccess), map(value => validateGivingOverview(value, kind)));
    }
    getGivingInventory(kind, filters) {
        return this.api.get('/operations/donations-pledges?' + new URLSearchParams({ ...filters, operation: 'inventory', kind }))
            .pipe(timeout(30_000), map(assertApiSuccess), map(value => validateGivingInventory(value, kind)));
    }
    getPlatformGiving() {
        const list = (kind) => readPlatformPages((cursor) => this.api
            .get('/operations/donations-pledges?kind=' +
            kind +
            (cursor ? '&cursor=' + encodeURIComponent(cursor) : ''))
            .pipe(map(assertApiSuccess), map((page) => validateGivingPage(page, kind))), (row) => row.record_id);
        return forkJoin([list('donation'), list('pledge')]).pipe(map((lists) => lists.flat()));
    }
    getPlatformGivingRecord(kind, id) {
        return this.api
            .get('/operations/donations-pledges?kind=' + kind + '&record_id=' + encodeURIComponent(id))
            .pipe(timeout(30_000), map(assertApiSuccess), map((row) => {
            validateGivingRecord(row, kind);
            if (row.record_id !== id ||
                (kind === 'pledge' &&
                    (!Array.isArray(row.payments) ||
                        row.payments.some((payment) => !payment.payment_id ||
                            !Number.isFinite(payment.amount) ||
                            typeof payment.accepted_manually !== 'boolean'))))
                throw new Error('Giving details are incomplete. Refresh and retry.');
            return row;
        }));
    }
    constructor(api) {
        this.api = api;
    }
    getAccountOverview() {
        return this.api.get('/operations/accounts?operation=overview').pipe(timeout(30_000), map(assertApiSuccess), map(validateAccountOverview));
    }
    getAccountInventory(filters) {
        const query = new URLSearchParams({ ...filters, operation: 'inventory' });
        return this.api.get('/operations/accounts?' + query).pipe(timeout(30_000), map(assertApiSuccess), map(validateAccountInventory));
    }
    findPlatformOrganizations(search) {
        const query = new URLSearchParams({ operation: 'campaign-organizations', search });
        return this.api
            .get('/operations/campaigns?' + query)
            .pipe(timeout(30_000), map(assertApiSuccess), map((result) => {
            if (!Array.isArray(result.items) || result.items.length > 25 ||
                result.items.some((item) => !item.organization_id || typeof item.name !== 'string')) {
                throw new Error('Organization search results are incomplete.');
            }
            return result.items;
        }));
    }
    getPlatformAccounts() {
        return readPlatformPages((cursor) => this.api
            .get('/operations/accounts' + (cursor ? '?cursor=' + encodeURIComponent(cursor) : ''))
            .pipe(map(assertApiSuccess), map(validateAccountsPage)), (row) => row.record_id);
    }
    getPlatformAccount(id) {
        return this.api
            .get('/operations/accounts?account_id=' + encodeURIComponent(id))
            .pipe(timeout(30_000), map(assertApiSuccess), map(validateAccount), map((row) => {
            if (row.record_id !== id || !Array.isArray(row.staff))
                throw new Error('Account details are incomplete. Refresh and retry.');
            return row;
        }));
    }
    getPlatformChannel(channel) {
        return readPlatformPages((cursor) => this.api
            .get('/operations/campaigns?channel=' +
            channel +
            (cursor ? '&cursor=' + encodeURIComponent(cursor) : ''))
            .pipe(map(assertApiSuccess), map((page) => validateChannelPage(page, channel))), (row) => row.record_id);
    }
    getPlatformChannelRecord(channel, id) {
        return this.api
            .get('/operations/campaigns?channel=' + channel + '&record_id=' + encodeURIComponent(id))
            .pipe(timeout(30_000), map(assertApiSuccess), map((row) => {
            if (row.channel !== channel || row.record_id !== id || !row.organization_id) {
                throw new Error('Channel context changed. Refresh the list.');
            }
            return row;
        }));
    }
    /** Publish a complete dataset only after every DynamoDB page has been read. */
    getPlatformCommissions() {
        return defer(() => {
            const visited = new Set();
            const read = (cursor = '') => this.api
                .get('/operations/referral-commissions' +
                (cursor ? '?cursor=' + encodeURIComponent(cursor) : ''))
                .pipe(timeout(30_000), map(assertApiSuccess));
            return read().pipe(expand((page) => {
                // Validate before following cursors; errors must never look like empty success.
                normalizeCommissionPage(page);
                if (!page.next_cursor)
                    return EMPTY;
                if (visited.has(page.next_cursor) || visited.size >= 500) {
                    throw new Error('Incomplete platform commission result. Refresh and retry.');
                }
                visited.add(page.next_cursor);
                return read(page.next_cursor);
            }, 1), reduce((snapshot, page) => {
                const current = normalizeCommissionPage(page);
                if (!snapshot)
                    return current;
                if (snapshot.asOf.getTime() !== current.asOf.getTime() ||
                    snapshot.timeZone !== current.timeZone) {
                    throw new Error('Commission snapshot changed during loading. Retry.');
                }
                return {
                    ...snapshot,
                    rows: [...snapshot.rows, ...current.rows],
                    policies: [...snapshot.policies, ...current.policies],
                };
            }, null), map((snapshot) => {
                if (!snapshot)
                    throw new Error('Missing commission response.');
                return {
                    ...snapshot,
                    rows: [...new Map(snapshot.rows.map((row) => [row.id, row])).values()],
                    policies: [...new Map(snapshot.policies.map((policy) => [policy.id, policy])).values()],
                };
            }));
        });
    }
    getReferralPrograms() {
        return this.api.get('/referral/program');
    }
    createReferralProgram(program) {
        return this.api.post('/referral/program', program);
    }
    updateReferralProgram(programId, program) {
        return this.api.put(`/referral/program/${programId}`, program);
    }
    deleteReferralProgram(programId) {
        return this.api.delete(`/referral/program/${programId}`);
    }
    getSpotlights() {
        return this.api.get('/give/spotlight');
    }
    createSpotlight(item) {
        return this.api.post('/give/spotlight', item);
    }
    updateSpotlight(spotlightId, item) {
        return this.api.put(`/give/spotlight/${spotlightId}`, item);
    }
    deleteSpotlight(spotlightId) {
        return this.api.delete(`/give/spotlight/${spotlightId}`);
    }
    runSql(sql) {
        return runSqlQuery(this.api, sql);
    }
    static ɵfac = function OperationsService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || OperationsService)(i0.ɵɵinject(i1.ApiClientService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: OperationsService, factory: OperationsService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(OperationsService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.ApiClientService }], null); })();
export function flattenSpotlights(response) {
    return [
        ...(response.headlines ?? []).map((item) => ({ ...item, category: 'headline' })),
        ...(response.causes ?? []).map((item) => ({ ...item, category: 'cause' })),
        ...(response.organizations ?? []).map((item) => ({ ...item, category: 'organization' })),
    ];
}
