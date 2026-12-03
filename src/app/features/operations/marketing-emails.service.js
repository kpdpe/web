import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import * as i0 from "@angular/core";
export class MarketingEmailsService {
    api = inject(ApiClientService);
    base = '/operations/marketing';
    options() { return firstValueFrom(this.api.get(`${this.base}/options`)); }
    preview(selection) { return this.post('preview', selection); }
    test(previewId, contactId) { return this.post('test', { preview_id: previewId, contact_id: contactId }); }
    submit(previewId, scheduledAt) { return this.post('submit', { preview_id: previewId, scheduled_at: scheduledAt?.toISOString() ?? '' }); }
    status(previewId) { return this.post('status', { preview_id: previewId }); }
    post(operation, input) { return firstValueFrom(this.api.post(`${this.base}/${operation}`, input)); }
    static ɵfac = function MarketingEmailsService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || MarketingEmailsService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: MarketingEmailsService, factory: MarketingEmailsService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MarketingEmailsService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
