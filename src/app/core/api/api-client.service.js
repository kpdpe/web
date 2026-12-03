import { Injectable } from '@angular/core';
import { identityValue } from '../auth/auth-session.service';
import { appEnvironment } from '../config/app-environment';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common/http";
export class ApiClientService {
    http;
    constructor(http) {
        this.http = http;
    }
    post(path, body) {
        return this.http.post(this.url(path), body);
    }
    get(path) {
        return this.http.get(this.url(path));
    }
    put(path, body) {
        return this.http.put(this.url(path), body);
    }
    delete(path) {
        return this.http.delete(this.url(path));
    }
    requestWithBody(method, path, body) {
        return this.http.request(method, this.url(path), { body });
    }
    url(path) {
        const normalizedPath = path.startsWith('/') ? path : `/${path}`;
        // Reject malformed tenant paths at the shared boundary; public organization reads
        // still accept their explicit IDs. This does not replace backend authorization.
        const tenant = normalizedPath.match(/^\/organization\/([^/?]*)(?:\/|$)/)?.[1] ??
            normalizedPath.match(/^\/([^/?]*)\/campaigns(?:[/?]|$)/)?.[1];
        if (tenant !== undefined && !identityValue(decodeURIComponent(tenant))) {
            throw new Error('No organization context is available.');
        }
        return `${appEnvironment.apiBaseUrl}${normalizedPath}`;
    }
    static ɵfac = function ApiClientService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || ApiClientService)(i0.ɵɵinject(i1.HttpClient)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: ApiClientService, factory: ApiClientService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ApiClientService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.HttpClient }], null); })();
