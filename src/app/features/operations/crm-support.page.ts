import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import { inject as injectVisibility } from '@angular/core';
import { OperationsAccessService as VisibilityService } from '../../core/auth/operations-access.service';
import { permits, routeAllowed } from '../../core/auth/operations-modules';
import { EmailHealthComponent } from '../../shared/email-deliverability/email-health.component';
import { CrmWorkspaceNavigationComponent } from './crm-workspace-navigation.component';
import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { GridModule } from '@syncfusion/ej2-angular-grids';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { DatePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { AccumulationChartModule, PieSeriesService, AccumulationTooltipService, AccumulationLegendService } from '@syncfusion/ej2-angular-charts';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { arrayFromApi, recordFromApi } from '../../core/api/api-response';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { ManagementBannerComponent } from '../../shared/layout/management-banner.component';
import { CrmSupportService } from './crm-support.service';
import { CrmCurrencyTotal, CrmInventory, CrmOverview, PlatformCrmContact } from './crm-platform.model';

@Component({
  selector: 'app-crm-support-page',
  imports: [EmailHealthComponent, CrmWorkspaceNavigationComponent, RouterLink, FormsModule, NonprofitDatePipe, DecimalPipe, ButtonModule, TextBoxModule, GridModule,
    TabModule, DatePickerModule, DropDownListModule, AccumulationChartModule, AccountWorkspaceHeaderComponent,
    ManagementBannerComponent],
  providers: [ScreenZones, PieSeriesService, AccumulationTooltipService, AccumulationLegendService],
  templateUrl: './crm-support.page.html',
  styleUrl: './crm-support.page.css',
})
export class CrmSupportPage {
  readonly moduleVisibility = injectVisibility(VisibilityService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly service = inject(CrmSupportService);
  private readonly sessions = inject(AuthSessionService);
  private readonly access = inject(OperationsAccessService);
  readonly allowed = computed(() => {
    const access = this.access.access();
    return permits(access, 'CRM');
  });
  readonly canManageEmail = computed(() => this.access.access().is_platform_operator);
  readonly tabs = [
    { text: 'Overview', iconCss: 'bi bi-bar-chart' },
    { text: 'All Contacts', iconCss: 'bi bi-people' },
    { text: 'Admin Support', iconCss: 'bi bi-life-preserver' },
  ];
  readonly detailTabs = ['Overview', 'Donations', 'Communications', 'Tasks', 'Notes'].map(text => ({ text }));
  readonly view = signal(6);
  readonly organization = signal('');
  readonly overview = signal<CrmOverview | null>(null);
  readonly inventory = signal<CrmInventory | null>(null);
  readonly historyRows = computed(() => [...(this.overview()?.history ?? [])].reverse());
  readonly overviewLoading = signal(false);
  readonly loading = signal(false);
  readonly overviewError = signal('');
  readonly error = signal('');
  readonly selected = signal<PlatformCrmContact | null>(null);
  readonly detailTab = signal(0);
  readonly detailLoading = signal(false);
  readonly detailError = signal('');
  readonly contact = signal<Record<string, unknown> | null>(null);
  readonly notes = signal<Record<string, unknown>[]>([]);
  readonly chooser = signal(false);
  readonly filters = signal<Record<string, string>>({});
  readonly page = signal(1);
  readonly revision = signal(0);
  readonly pages = computed(() => Math.max(1, Math.ceil((this.inventory()?.total ?? 0) / 20)));
  search = '';
  contactType = '';
  status = '';
  sort = 'create_date';
  readonly sortOptions = [{ text: 'Newest created', value: 'create_date' }, { text: 'Name A–Z', value: 'name' }, { text: 'Organization A–Z', value: 'organization_name' }];
  createdFrom: Date | null = null;
  createdTo: Date | null = null;
  private pendingPath: string | null = null;

  constructor() {
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe(params => {
      this.view.set(Math.max(0, ['overview', 'contacts', 'support', 'groups', 'communications', 'activity', 'outreach', 'social'].indexOf(params.get('view') ?? 'overview')));
      this.organization.set(params.get('organization') ?? '');
      if ((this.activeWorkspace === 'outreach' || this.activeWorkspace === 'social') && this.organization()) {
        void this.router.navigate(['/operations/crm', this.organization(), this.activeWorkspace === 'social' ? 'socialplatforms' : 'email-marketing'], { replaceUrl: true });
      }
    });
    effect(onCleanup => {
      const allowed = this.allowed();
      const session = this.sessions.session();
      const organization = this.organization();
      const filters = this.filters();
      const page = this.page();
      this.revision();
      untracked(() => {
        this.selected.set(null);
        this.inventory.set(null); this.overview.set(null);
        this.error.set(''); this.overviewError.set('');
        this.loading.set(false); this.overviewLoading.set(false);
        if (!allowed || !session) return;
        const scope = { ...filters, organization_id: organization };
        this.loading.set(true); this.overviewLoading.set(true);
        const overview = this.service.overview(scope).subscribe({
          next: result => { this.overview.set(result); this.overviewLoading.set(false); },
          error: () => { this.overviewError.set('Overview unavailable. CRM reporting may need synchronization, or the request could not be completed. Retry or open organization support.'); this.overviewLoading.set(false); },
        });
        const inventory = this.service.inventory({ ...scope, page: String(page), page_size: '20' }).subscribe({
          next: result => { this.inventory.set(result); this.loading.set(false); },
          error: () => { this.error.set('Unable to load the contact directory. Retry or use the existing organization CRM workspace.'); this.loading.set(false); },
        });
        onCleanup(() => { overview.unsubscribe(); inventory.unsubscribe(); });
      });
    });
    effect(onCleanup => {
      const row = this.selected();
      const tab = this.detailTab();
      const allowed = this.allowed();
      this.sessions.session();
      untracked(() => {
        this.contact.set(null); this.notes.set([]); this.detailError.set(''); this.detailLoading.set(false);
        if (!row || !allowed || (tab !== 0 && tab !== 4)) return;
        this.detailLoading.set(true);
        const request = this.service.contactRead(row.organization_id, row.contact_id, tab === 4 ? 'notes' : '').subscribe({
          next: response => {
            if (tab === 4) {
              const notes = [...arrayFromApi<Record<string, unknown>>(response, 'notes', 'crm_contact_notes')];
              if (notes.some(note => note['organization_id'] !== row.organization_id || note['donor_contact_id'] !== row.contact_id))
                this.detailError.set('The notes did not match the selected organization and contact.');
              else this.notes.set(notes);
            }
            else {
              const contact = recordFromApi<Record<string, unknown>>(response, 'donor_contact', 'contact', 'crm_contact');
              if (contact['contact_id'] !== row.contact_id || contact['organization_id'] !== row.organization_id) {
                this.detailError.set('The contact response did not match the selected organization.');
              } else this.contact.set(contact);
            }
            this.detailLoading.set(false);
          },
          error: () => { this.detailLoading.set(false); this.detailError.set('Unable to load this contact. Close and retry.'); },
        });
        onCleanup(() => request.unsubscribe());
      });
    });
  }
  selectView(index: number): void {
    void this.router.navigate([], { relativeTo: this.route, queryParams: { view: ['overview', 'contacts', 'support'][index] }, queryParamsHandling: 'merge' });
  }
  get activeWorkspace(): string { return ['overview', 'contacts', 'activity', 'groups', 'communications', 'activity', 'outreach', 'social'][this.view()] ?? 'contacts'; }
  chooseOrganization(id: string): void {
    if (id && this.view() >= 1 && this.pendingPath === null) {
      const path = this.activeWorkspace === 'social' ? 'socialplatforms' : this.activeWorkspace === 'contacts' ? 'contacts' : this.activeWorkspace === 'groups' ? 'contact-groups' : (this.activeWorkspace === 'communications' || this.activeWorkspace === 'outreach') ? 'email-marketing' : 'activity';
      void this.router.navigate(['/operations/crm', id, path]);
      return;
    }
    if (this.pendingPath !== null && id) {
      const path = this.pendingPath; this.pendingPath = null; this.chooser.set(false);
      void this.router.navigate(['/operations/crm', id, ...path.split('/')]);
      return;
    }
    this.pendingPath = null;
    this.page.set(1); this.chooser.set(false);
    void this.router.navigate([], { relativeTo: this.route, queryParams: { organization: id || null }, queryParamsHandling: 'merge' });
  }
  choose(): void { this.pendingPath = null; this.chooser.set(true); }
  workspace(path: string): void {
    const organization = this.organization();
    if (!organization) { this.pendingPath = path; this.chooser.set(true); return; }
    void this.router.navigate(['/operations/crm', organization, ...path.split('/')]);
  }
  open(row: PlatformCrmContact): void { this.detailTab.set(0); this.selected.set(row); }
  contactPath(path: string): string[] {
    const row = this.selected();
    return row ? ['/operations/crm', row.organization_id, ...path.replace('{id}', row.contact_id).split('/')] : [];
  }
  apply(): void {
    const date = (value: Date | null) => value && Number.isFinite(value.getTime())
      ? `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}` : '';
    const from = date(this.createdFrom), to = date(this.createdTo);
    if (from && to && from > to) { this.error.set('Created from must be on or before Created to.'); return; }
    this.page.set(1);
    this.filters.set({ search: this.search.trim(), contact_type: this.contactType.trim(), status: this.status.trim(), created_from: from, created_to: to, sort: this.sort, direction: this.sort === 'create_date' ? 'descending' : 'ascending' });
  }
  clear(): void {
    this.pendingPath = null;
    this.search = ''; this.contactType = ''; this.status = ''; this.sort = 'create_date'; this.createdFrom = null; this.createdTo = null;
    this.page.set(1); this.filters.set({}); this.chooseOrganization('');
  }
  issue(issue: 'duplicates' | 'delivery'): void {
    if (issue === 'duplicates' && !this.organization()) { this.error.set('Select an organization before reviewing potential duplicates.'); this.choose(); return; }
    this.page.set(1); this.filters.set({ ...this.filters(), issue }); this.selectView(1);
  }
  currencySummary(rows: CrmCurrencyTotal[]): string {
    return rows.map(row => `${row.currency === 'Unknown' ? 'Currency not recorded' : row.currency}: ${row.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`).join(' · ') || 'No donations';
  }
  refresh(): void { this.revision.update(value => value + 1); }
}

