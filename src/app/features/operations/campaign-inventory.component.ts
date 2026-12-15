import { permits, routeAllowed } from '../../core/auth/operations-modules';
import { ActivatedRoute as ModuleRoute } from '@angular/router';
import { CHANNELS } from './platform-channel.model';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { Subscription } from 'rxjs';
import { errorMessage } from '../../core/api/api-error';
import { DestroyRef } from '@angular/core';
import { supportManagementPath } from '../../core/auth/campaign-editor-context';
import { appEnvironment } from '../../core/config/app-environment';
import { RouterLink } from '@angular/router';
import { Component, ElementRef, computed, effect, inject, input, output, signal, untracked, viewChild } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { DateRangePickerModule } from '@syncfusion/ej2-angular-calendars';
import { GridModule, SortService, SortEventArgs, SortSettingsModel } from '@syncfusion/ej2-angular-grids';
import { CampaignService } from '../campaign/campaign.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { organizationDate } from '../../shared/ui/organization-date';
import { normalizeTrustedResourceUrl } from '../../shared/security/trusted-resource-url';
import { CampaignInventoryRecord, CampaignInventoryPage, CREATION_PATHS, inventoryDefaults } from './campaign-inventory.model';

@Component({
  selector: 'app-campaign-inventory',
  imports: [RouterLink, CurrencyPipe, FormsModule, ButtonModule, TextBoxModule, DropDownListModule, DateRangePickerModule, GridModule, DialogModule],
  providers: [SortService],
  templateUrl: './campaign-inventory.component.html',
  styleUrl: './campaign-inventory.component.css',
})
export class CampaignInventoryComponent {
  private readonly moduleRoute = inject(ModuleRoute, { optional: true });
  readonly channel = input<'campaign' | 'event' | 'raffle' | 'auction' | 'store' | 'class'>('campaign');
  readonly organizationId = input('');
  readonly selectRecord = output<CampaignInventoryRecord>();
  private readonly service = inject(CampaignService);
  private readonly sessions = inject(AuthSessionService);
  private readonly access = inject(OperationsAccessService);
  readonly permitted = computed(() => {
    const access = this.access.access();
    return routeAllowed(access, this.moduleRoute?.snapshot?.data?.['operationsModules']);
  });
  readonly detailPanel = viewChild<ElementRef<HTMLElement>>('detailPanel');
  private selectionTrigger: HTMLElement | null = null;
  openDetails(row: CampaignInventoryRecord, event: Event): void {
    this.selectionTrigger = event.currentTarget as HTMLElement;
    this.selected.set(row);
  }
  closeDetails(): void {
    this.selected.set(null);
    if (this.selectionTrigger?.isConnected) this.selectionTrigger.focus();
  }
  readonly selected = signal<CampaignInventoryRecord | null>(null);
  readonly canCreate = computed(() => this.permitted() && this.access.access().is_platform_operator);
  readonly canDelete = computed(() => this.permitted() && this.access.access().is_platform_operator);
  readonly channelLabel = computed(() => CHANNELS[this.channel()].singular);
  readonly addLink = computed(() => [supportManagementPath(this.channel()), this.organizationId(), 'add']);
  readonly deletion = signal<CampaignInventoryRecord | null>(null);
  readonly checkingDeletion = signal(false);
  readonly deleting = signal(false);
  readonly deletionAllowed = signal(false);
  readonly deletionError = signal('');
  readonly actionMessage = signal('');
  deleteReason = '';
  private deletionRequest?: Subscription;
  private deleteOperation = '';
  readonly result = signal<CampaignInventoryPage | null>(null);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly request = signal(inventoryDefaults());
  readonly revision = signal(0);
  readonly pages = computed(() => Math.max(1, Math.ceil((this.result()?.total ?? 0) / this.request().page_size)));
  readonly statuses = computed(() => [{ text: 'All statuses', value: '' }, ...(this.result()?.statuses ?? []).map(value => ({ text: value, value }))]);
  readonly sources = CREATION_PATHS;
  readonly types = [{ text: 'Campaigns & General Funds', value: '' }, { text: 'Campaigns', value: 'campaign' }, { text: 'General Funds', value: 'general_fund' }];
  readonly fields = { text: 'text', value: 'value' };
  readonly pageSizes = [20, 50, 100];
  filters = inventoryDefaults();
  createdRange: Date[] | null = null;
  endRange: Date[] | null = null;
  sortSettings: SortSettingsModel = { columns: [{ field: 'created_at', direction: 'Descending' }], allowUnsort: false };
  constructor() {
    inject(DestroyRef).onDestroy(() => this.deletionRequest?.unsubscribe());
    effect(() => {
      this.sessions.session(); this.organizationId(); this.channel(); this.canDelete();
      untracked(() => this.closeDeletion(true));
    });
    effect(() => { this.detailPanel()?.nativeElement.focus(); });
    effect(() => {
      const organization = this.organizationId();
      untracked(() => { this.filters = inventoryDefaults(); this.createdRange = null; this.endRange = null;
        this.request.set({ ...this.filters, organization_id: organization }); });
    });
    effect(onCleanup => {
      const session = this.sessions.session();
      const permitted = this.permitted();
      const filters = this.request(); this.revision();
      untracked(() => {
        this.selected.set(null);
        this.result.set(null); this.error.set(''); this.loading.set(false);
        if (!session || !permitted) return;
        this.loading.set(true);
        const subscription = this.service.getPlatformCampaignInventory(filters, this.channel()).subscribe({
          next: page => { this.result.set(page); this.loading.set(false); },
          error: () => { this.error.set('Unable to load records. Retry or adjust the filters.'); this.loading.set(false); },
        });
        onCleanup(() => subscription.unsubscribe());
      });
    });
  }
  beginDeletion(row: CampaignInventoryRecord): void {
    if (!this.canDelete() || row.record_type === 'general_fund' || this.deleting()) return;
    this.closeDeletion();
    this.deletion.set(row); this.checkingDeletion.set(true);
    this.deleteOperation = crypto.randomUUID();
    this.deletionRequest = this.service.checkPlatformChannelDeletion(row).subscribe({
      next: result => {
        if (this.deletion() !== row) return;
        this.checkingDeletion.set(false);
        if (result.record_id !== row.record_id || result.organization_id !== row.organization_id || result.record_type !== row.record_type) {
          this.deletionError.set('The record context changed. Close this dialog and try again.'); return;
        }
        this.deletionAllowed.set(result.allowed === true);
        this.deletionError.set(result.reason);
      },
      error: error => { this.checkingDeletion.set(false); this.deletionError.set(errorMessage(error, 'Unable to verify dependencies. Deletion is blocked.')); },
    });
  }
  closeDeletion(force = false): void {
    if (this.deleting() && !force) return;
    this.deletionRequest?.unsubscribe(); this.deletionRequest = undefined;
    this.deletion.set(null); this.deletionAllowed.set(false); this.deletionError.set('');
    this.checkingDeletion.set(false); this.deleting.set(false); this.deleteReason = '';
  }
  confirmDeletion(): void {
    const row = this.deletion(); const reason = this.deleteReason.trim();
    if (!row || !this.canDelete() || !this.deletionAllowed() || this.deleting() || reason.length < 5 || reason.length > 1000) return;
    this.deleting.set(true); this.deletionError.set('');
    this.deletionRequest = this.service.deletePlatformChannel(row, reason, this.deleteOperation).subscribe({
      next: result => {
        this.deleting.set(false); this.closeDeletion(); this.actionMessage.set(result.message);
        this.revision.update(value => value + 1);
      },
      error: error => {
        this.deleting.set(false); this.deletionAllowed.set(false);
        this.deletionError.set(errorMessage(error, 'The result could not be confirmed. Refresh the list and review support activity before retrying.'));
      },
    });
  }
  apply(): void {
    const day = (value?: Date) => value ? `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}` : '';
    this.request.set({ ...this.filters, organization_id: this.organizationId(), page: 1,
      created_from: day(this.createdRange?.[0]), created_to: day(this.createdRange?.[1]),
      end_from: day(this.endRange?.[0]), end_to: day(this.endRange?.[1]),
    });
  }
  reset(): void { this.filters = inventoryDefaults(); this.createdRange = null; this.endRange = null; this.apply(); }
  page(delta: number): void { const next = this.request().page + delta; if (next < 1 || next > this.pages() || this.loading()) return; this.request.update(value => ({ ...value, page: next })); }
  sort(event: SortEventArgs): void {
    if (event.requestType !== 'sorting') return;
    event.cancel = true;
    const field = event.columnName ?? 'created_at';
    const direction = event.direction === 'Ascending' ? 'ascending' : 'descending';
    this.filters.sort = field; this.filters.direction = direction;
    this.sortSettings = { columns: [{ field, direction: event.direction ?? 'Descending' }], allowUnsort: false };
    this.request.update(value => ({ ...value, sort: field, direction, page: 1 }));
  }
  source(value: string): string { return this.sources.find(source => source.value && source.value === value)?.text ?? 'Expert'; }
  formatDate(value: string | null, zone: string | null): string {
    const effectiveZone = zone?.trim() || 'UTC';
    const date = organizationDate(value ?? undefined, effectiveZone);
    return date === '—' ? date : `${date}${effectiveZone === 'UTC' ? ' (UTC)' : ''}`;
  }
  editorLink(row: CampaignInventoryRecord): string[] {
    return ['event', 'raffle', 'auction', 'store', 'class'].includes(row.record_type)
      ? [supportManagementPath(row.record_type), row.organization_id, row.record_id, 'edit']
      : ['/operations/campaigns', row.organization_id, row.record_type, row.record_id, 'edit'];
  }
  publicUrl(row: CampaignInventoryRecord): string {
    // Events use the public Event route; older reporting rows have no GiveNowUrl.
    const fallback = ['event', 'raffle', 'auction', 'store', 'class'].includes(row.record_type) && row.record_id && row.organization_id
      ? `${appEnvironment.campaignSiteUrl.replace(/\/$/, '')}/${row.record_type === 'store' ? 'shop' : row.record_type}/${encodeURIComponent(row.record_id)}?organizationid=${encodeURIComponent(row.organization_id)}`
      : '';
    const savedUrl = normalizeTrustedResourceUrl(row.public_url);
    const url = savedUrl === 'about:blank' ? normalizeTrustedResourceUrl(fallback) : savedUrl;
    return url === 'about:blank' ? '' : url;
  }
}
