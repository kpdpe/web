import { DestroyRef, computed, effect, inject, signal, untracked } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
/** Shared account/channel request lifecycle. Domain services still own their API contracts. */
export class PlatformRecordsState {
    list;
    detail;
    accepts;
    detailViewIndex;
    sessions = inject(AuthSessionService);
    access = inject(OperationsAccessService);
    generation = 0;
    detailGeneration = 0;
    allowed = computed(() => {
        const access = this.access.access();
        return access.allowed && (access.can_delegate || access.is_platform_operator);
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "allowed" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    ready = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "ready" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    records = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "records" }] : /* istanbul ignore next */ []));
    selected = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selected" }] : /* istanbul ignore next */ []));
    detailLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "detailLoading" }] : /* istanbul ignore next */ []));
    detailError = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "detailError" }] : /* istanbul ignore next */ []));
    view = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "view" }] : /* istanbul ignore next */ []));
    detailTab = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "detailTab" }] : /* istanbul ignore next */ []));
    drawer = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "drawer" }] : /* istanbul ignore next */ []));
    search = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "search" }] : /* istanbul ignore next */ []));
    status = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "status" }] : /* istanbul ignore next */ []));
    dateRange = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "dateRange" }] : /* istanbul ignore next */ []));
    evaluatedAt = signal(Date.now(), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "evaluatedAt" }] : /* istanbul ignore next */ []));
    constructor(list, detail, accepts = () => true, detailViewIndex = 3) {
        this.list = list;
        this.detail = detail;
        this.accepts = accepts;
        this.detailViewIndex = detailViewIndex;
        effect(() => {
            this.sessions.session();
            const allowed = this.allowed();
            untracked(() => {
                this.generation++;
                this.records.set([]);
                this.closeDetails();
                this.ready.set(false);
                this.loading.set(false);
                this.error.set('');
                if (allowed)
                    void this.load();
            });
        });
        inject(DestroyRef).onDestroy(() => {
            this.generation++;
            this.detailGeneration++;
        });
    }
    async load() {
        if (!this.allowed())
            return;
        const generation = ++this.generation;
        this.loading.set(true);
        this.ready.set(false);
        this.error.set('');
        this.records.set([]);
        this.closeDetails();
        try {
            const rows = await firstValueFrom(this.list());
            if (generation !== this.generation || !this.allowed())
                return;
            this.records.set(rows);
            this.evaluatedAt.set(Date.now());
            this.ready.set(true);
        }
        catch (error) {
            if (generation === this.generation)
                this.error.set(this.errorMessage(error));
        }
        finally {
            if (generation === this.generation)
                this.loading.set(false);
        }
    }
    async open(row, asDrawer = true) {
        if (!this.allowed() || !this.accepts(row))
            return;
        const generation = ++this.detailGeneration;
        this.selected.set(row);
        this.drawer.set(asDrawer);
        this.detailLoading.set(true);
        this.detailError.set('');
        this.detailTab.set(0);
        try {
            const detail = await firstValueFrom(this.detail(row));
            if (generation !== this.detailGeneration || !this.allowed())
                return;
            if (!this.accepts(detail) ||
                detail.record_id !== row.record_id ||
                detail.organization_id !== row.organization_id)
                throw new Error('Record context changed. Refresh the list.');
            this.selected.set(detail);
        }
        catch (error) {
            if (generation === this.detailGeneration) {
                this.selected.set(null);
                this.detailError.set(this.errorMessage(error));
            }
        }
        finally {
            if (generation === this.detailGeneration)
                this.detailLoading.set(false);
        }
    }
    closeDetails() {
        this.detailGeneration++;
        this.drawer.set(false);
        this.selected.set(null);
        this.detailError.set('');
        this.detailLoading.set(false);
    }
    reset() {
        this.search.set('');
        this.status.set('');
        this.dateRange.set(null);
        this.closeDetails();
    }
    selectView(index) {
        this.view.set(index);
        if (index === this.detailViewIndex)
            this.drawer.set(false);
    }
    errorMessage(error) {
        const status = error?.status;
        if (status === 401 || status === 403)
            return 'Platform Account authorization is required. Sign in again or contact your administrator.';
        if (status === 404)
            return 'This Operations service is not available in this environment.';
        return error instanceof Error ? error.message : 'Unable to load records. Please retry.';
    }
}
