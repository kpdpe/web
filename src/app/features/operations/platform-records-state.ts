import { permits, routeAllowed } from '../../core/auth/operations-modules';
import { ActivatedRoute as ModuleRoute } from '@angular/router';
import { DestroyRef, computed, effect, inject, signal, untracked } from '@angular/core';
import { Observable, firstValueFrom } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';

export interface OperationsRecordIdentity {
  readonly record_id: string;
  readonly organization_id?: string;
}

/** Shared account/channel request lifecycle. Domain services still own their API contracts. */
export class PlatformRecordsState<T extends OperationsRecordIdentity> {
  private readonly moduleRoute = inject(ModuleRoute, { optional: true });
  private readonly sessions = inject(AuthSessionService);
  private readonly access = inject(OperationsAccessService);
  private generation = 0;
  private detailGeneration = 0;
  readonly allowed = computed(() => {
    const access = this.access.access();
    return routeAllowed(access, this.moduleRoute?.snapshot?.data?.['operationsModules']);
  });
  readonly loading = signal(false);
  readonly ready = signal(false);
  readonly error = signal('');
  readonly records = signal<T[]>([]);
  readonly selected = signal<T | null>(null);
  readonly detailLoading = signal(false);
  readonly detailError = signal('');
  readonly view = signal(0);
  readonly detailTab = signal(0);
  readonly drawer = signal(false);
  readonly search = signal('');
  readonly status = signal('');
  readonly dateRange = signal<Date[] | null>(null);
  readonly evaluatedAt = signal(Date.now());

  constructor(
    private readonly list: () => Observable<T[]>,
    private readonly detail: (row: T) => Observable<T>,
    private readonly accepts: (row: T) => boolean = () => true,
    private readonly detailViewIndex = 3,
  ) {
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
        if (allowed) void this.load();
      });
    });
    inject(DestroyRef).onDestroy(() => {
      this.generation++;
      this.detailGeneration++;
    });
  }
  async load(): Promise<void> {
    if (!this.allowed()) return;
    const generation = ++this.generation;
    this.loading.set(true);
    this.ready.set(false);
    this.error.set('');
    this.records.set([]);
    this.closeDetails();
    try {
      const rows = await firstValueFrom(this.list());
      if (generation !== this.generation || !this.allowed()) return;
      this.records.set(rows);
      this.evaluatedAt.set(Date.now());
      this.ready.set(true);
    } catch (error) {
      if (generation === this.generation) this.error.set(this.errorMessage(error));
    } finally {
      if (generation === this.generation) this.loading.set(false);
    }
  }
  async open(row: T, asDrawer = true): Promise<void> {
    if (!this.allowed() || !this.accepts(row)) return;
    const generation = ++this.detailGeneration;
    this.selected.set(row);
    this.drawer.set(asDrawer);
    this.detailLoading.set(true);
    this.detailError.set('');
    this.detailTab.set(0);
    try {
      const detail = await firstValueFrom(this.detail(row));
      if (generation !== this.detailGeneration || !this.allowed()) return;
      if (
        !this.accepts(detail) ||
        detail.record_id !== row.record_id ||
        detail.organization_id !== row.organization_id
      )
        throw new Error('Record context changed. Refresh the list.');
      this.selected.set(detail);
    } catch (error) {
      if (generation === this.detailGeneration) {
        this.selected.set(null);
        this.detailError.set(this.errorMessage(error));
      }
    } finally {
      if (generation === this.detailGeneration) this.detailLoading.set(false);
    }
  }
  closeDetails(): void {
    this.detailGeneration++;
    this.drawer.set(false);
    this.selected.set(null);
    this.detailError.set('');
    this.detailLoading.set(false);
  }
  reset(): void {
    this.search.set('');
    this.status.set('');
    this.dateRange.set(null);
    this.closeDetails();
  }
  selectView(index: number): void {
    this.view.set(index);
    if (index === this.detailViewIndex) this.drawer.set(false);
  }
  private errorMessage(error: unknown): string {
    const status = (error as { status?: number })?.status;
    if (status === 401 || status === 403)
      return 'Platform Account authorization is required. Sign in again or contact your administrator.';
    if (status === 404) return 'This Operations service is not available in this environment.';
    return error instanceof Error ? error.message : 'Unable to load records. Please retry.';
  }
}
