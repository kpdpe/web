import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ApiClientService } from '../../../core/api/api-client.service';
import * as i0 from "@angular/core";
export class SupportService {
    api = inject(ApiClientService);
    base = '/operations/support';
    list(filters, cursor = '') {
        return this.get(filters.case_type === 'listener' ? 'incidents' : 'cases', { ...filters, runway: filters.runway ?? '', cursor });
    }
    create(body) {
        return firstValueFrom(this.api.post(this.base + '/create', body));
    }
    summary(unified = true) { return this.get(unified ? 'case-summary' : 'summary'); }
    detail(incidentId, generation = '') { return this.get('incident', { incident_id: incidentId, generation }); }
    activity(incidentId, cursor = '') {
        return this.get('activity', { incident_id: incidentId, cursor });
    }
    assignee(accountId = '') {
        return this.get('assignee', { account_id: accountId });
    }
    update(incident, action, value) {
        return firstValueFrom(this.api.post(`${this.base}/update`, {
            incident_id: incident.incident_id, generation: incident.generation,
            version: incident.version, action, value,
        }));
    }
    get(operation, parameters = {}) {
        return firstValueFrom(this.api.get(`${this.base}/${operation}?${new URLSearchParams(parameters)}`));
    }
    static ɵfac = function SupportService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SupportService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: SupportService, factory: SupportService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SupportService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
