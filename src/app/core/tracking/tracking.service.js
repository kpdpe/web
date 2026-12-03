import { Injectable } from '@angular/core';
import * as i0 from "@angular/core";
export class TrackingService {
    trackPageView(_path) {
        // Analytics provider integration belongs here once the production contract is confirmed.
    }
    static ɵfac = function TrackingService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || TrackingService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: TrackingService, factory: TrackingService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(TrackingService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
