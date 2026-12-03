import { Injectable } from '@angular/core';
import { of, switchMap, throwError, timer } from 'rxjs';
import { appEnvironment } from '../../core/config/app-environment';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api/api-client.service";
import * as i2 from "@angular/common/http";
export { arrayFromApi } from '../../core/api/api-response';
export class ReportingService {
    api;
    http;
    constructor(api, http) {
        this.api = api;
        this.http = http;
    }
    getCampaignAdditionalInformation(campaignId, cursor = '') {
        return this.api.get('campaign/' + encodeURIComponent(campaignId) + '/additional-information/responses?cursor=' + encodeURIComponent(cursor));
    }
    getCampaigns(organizationId) {
        return this.api.get(`organization/${encodeURIComponent(organizationId)}/campaigns/all`);
    }
    runSql(sql, isSampleData = false) {
        const sampleBaseUrl = appEnvironment.sampleReporting?.apiBaseUrl.replace(/\/$/, '');
        if (isSampleData && !sampleBaseUrl)
            return throwError(() => new Error('Sample reporting is not configured.'));
        const body = { sql_statement: sql, data_source: 'postgres' };
        // Web selects a separate endpoint for sample reports, not a sample body flag.
        const request = isSampleData
            ? this.http.post(`${sampleBaseUrl}/data/sql/trigger`, body)
            : this.api.post('data/sql/trigger', body);
        return request.pipe(switchMap((executionKey) => {
            if (typeof executionKey !== 'string' || !executionKey.trim()) {
                return throwError(() => new Error('Report execution was not started.'));
            }
            return this.pollSqlResult(executionKey, isSampleData ? sampleBaseUrl : undefined);
        }));
    }
    getChannelActivities(organizationId, startDate, endDate, isSampleData = false) {
        const path = `organization/${encodeURIComponent(organizationId)}/subscription/summary/channel/activity`;
        const body = { start_date_time: startDate, end_date_time: endDate };
        if (!isSampleData)
            return this.api.post(path, body);
        const baseUrl = appEnvironment.sampleReporting?.apiBaseUrl.replace(/\/$/, '');
        if (!baseUrl)
            return throwError(() => new Error('Sample reporting is not configured.'));
        return this.http.post(`${baseUrl}/${path}`, body);
    }
    pollSqlResult(executionKey, sampleBaseUrl, attempt = 0) {
        const path = `data/sql/${encodeURIComponent(executionKey)}/result`;
        const request = sampleBaseUrl
            ? this.http.get(`${sampleBaseUrl}/${path}`)
            : this.api.get(path);
        return request.pipe(switchMap((response) => {
            if (response?.execution_status === 'running') {
                if (attempt >= 59)
                    return throwError(() => new Error('Report execution timed out.'));
                return timer(1000).pipe(switchMap(() => this.pollSqlResult(executionKey, sampleBaseUrl, attempt + 1)));
            }
            if (!response || response.execution_status === 'failed') {
                return throwError(() => new Error('Report execution failed.'));
            }
            return of(response);
        }));
    }
    static ɵfac = function ReportingService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || ReportingService)(i0.ɵɵinject(i1.ApiClientService), i0.ɵɵinject(i2.HttpClient)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: ReportingService, factory: ReportingService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ReportingService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.ApiClientService }, { type: i2.HttpClient }], null); })();
