import { computed, inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ApiClientService } from '../api/api-client.service';
import { AuthSessionService } from './auth-session.service';
import * as i0 from "@angular/core";
const denied = { allowed: false, can_delegate: false, is_platform_operator: false, organization_id: '' };
export class OperationsAccessService {
    api = inject(ApiClientService);
    sessions = inject(AuthSessionService);
    result = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "result" }] : /* istanbul ignore next */ []));
    pending = null;
    access = computed(() => {
        const result = this.result();
        return this.sessions.isAuthenticated() && result && result.token === this.sessions.session()?.token ? result.access : denied;
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "access" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    allowed = computed(() => this.access().allowed, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "allowed" }] : /* istanbul ignore next */ []));
    canDelegate = computed(() => this.access().can_delegate, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "canDelegate" }] : /* istanbul ignore next */ []));
    async refresh() {
        this.error.set('');
        const token = this.sessions.token;
        if (!token) {
            this.result.set(null);
            return denied;
        }
        if (this.pending?.token === token)
            return this.pending.request;
        const request = firstValueFrom(this.api.get(`/operations/access?check=${Date.now()}`))
            .then(access => {
            // A completed request must not authorize navigation for a different session.
            if (this.sessions.token !== token)
                return denied;
            this.result.set({ token, access });
            return access;
        })
            .catch(() => { if (this.sessions.token === token) {
            this.result.set({ token, access: denied });
            this.error.set('Unable to verify Operations Management access. Please reload to try again.');
        } return denied; })
            .finally(() => { if (this.pending?.token === token)
            this.pending = null; });
        this.pending = { token, request };
        return request;
    }
    static ɵfac = function OperationsAccessService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || OperationsAccessService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: OperationsAccessService, factory: OperationsAccessService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(OperationsAccessService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
