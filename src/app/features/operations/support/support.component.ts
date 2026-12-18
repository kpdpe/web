import { NonprofitDatePipe, ScreenZones } from '../../../shared/ui/nonprofit-date.pipe';
import { Router, ActivatedRoute } from '@angular/router';
import { KeyValuePipe } from '@angular/common';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { appEnvironment } from '../../../core/config/app-environment';
import { Component, Input, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DateRangePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, RowSelectEventArgs, SortService, SortEventArgs, SortSettingsModel } from '@syncfusion/ej2-angular-grids';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { IncidentDetailComponent } from './incident-detail.component';
import { SupportService } from './support.service';
import { SUPPORT_STATUSES, SupportFilters, SupportIncident, SupportSummary, supportError } from './support.models';

@Component({
  selector: 'app-operations-support',
  providers: [ScreenZones, SortService],
  imports: [DialogModule, KeyValuePipe, NonprofitDatePipe, FormsModule, ButtonModule, DateRangePickerModule, DropDownListModule, GridModule, TextBoxModule, IncidentDetailComponent],
  templateUrl: './support.component.html',
  styleUrl: './support.component.css',
})
export class SupportComponent implements OnInit, OnDestroy {
  @Input() initialQuery = "";
  @Input() initialFilters: Partial<SupportFilters> = {};
  @Input() initialCase = '';
  @Input() mode = 'all';
  @Input() syncUrl = false;
  @Input() showSummary = true;
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  readonly creating = signal(false);
  readonly saving = signal(false);
  readonly createError = signal('');
  readonly channelOptions = [{ label: 'All channels', value: '' },
    { label: 'Campaigns', value: 'campaign' }, { label: 'Events', value: 'event' },
    { label: 'Stores', value: 'store' }, { label: 'Raffles', value: 'raffle' },
    { label: 'Auctions', value: 'auction' }, { label: 'Classes / Workshops', value: 'class' }];
  readonly channelIcons: Record<string, string> = {
    campaign: 'bi-megaphone',
    event: 'bi-calendar-event',
    store: 'bi-bag',
    raffle: 'bi-ticket-perforated',
    auction: 'bi-hammer',
    class: 'bi-mortarboard',
  };
  readonly caseTypes = [{ label: 'Platform', value: 'platform' }, { label: 'Channel', value: 'channel' }];
  readonly filterTypes = [{ label: 'All cases', value: '' }, ...this.caseTypes, { label: 'Listener incidents', value: 'listener' }];
  readonly createSeverities = [{ label: 'Critical', value: 'critical' }, { label: 'High', value: 'error' }, { label: 'Medium', value: 'warning' }, { label: 'Low', value: 'info' }];
  draft: Record<string, string> = {};
  startCase(): void {
    this.draft = { request_id: crypto.randomUUID(), title: '', description: '', severity: 'warning',
      case_type: this.filters.channel || this.mode === 'channel' ? 'channel' : 'platform',
      channel: this.filters.channel || '', organization_id: this.filters.organization || '',
      record_id: this.filters.record || '', assigned_to: '', note: '' };
    this.createError.set(''); this.creating.set(true);
  }
  async createCase(): Promise<void> {
    if (this.saving()) return;
    if (!this.draft['title']?.trim() || !this.draft['description']?.trim()) { this.createError.set('Enter a title and description.'); return; }
    this.saving.set(true); this.createError.set('');
    try {
      const body = { ...this.draft };
      if (body['case_type'] === 'platform') { body['channel'] = ''; body['record_id'] = ''; }
      const item = await this.service.create(body);
      if (!this.destroyed) { this.creating.set(false); await this.open(item); }
    } catch (error) { if (!this.destroyed) this.createError.set(supportError(error)); }
    finally { if (!this.destroyed) this.saving.set(false); }
  }
  channel(value: string): void { this.filters.channel = value; this.filters.case_type = 'channel'; this.applyFilters('channel'); }
  exportPage(): void {
    const safe = (value: unknown) => '"' + String(value ?? '').replace(/^[=+@-]/, "'$&").replaceAll('"', '""') + '"';
    const fields: (keyof SupportIncident)[] = ['incident_number', 'title', 'case_type', 'channel', 'organization_name', 'severity', 'status', 'assigned_to', 'created_at'];
    const content = [fields.join(','), ...this.items().map(row => fields.map(field => safe(row[field])).join(','))].join('\r\n');
    const url = URL.createObjectURL(new Blob([content], { type: 'text/csv;charset=utf-8' }));
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'Support-Cases-Current-Page.csv'; anchor.click(); URL.revokeObjectURL(url);
  }
  private readonly service = inject(SupportService);
  private timer?: ReturnType<typeof setInterval>;
  private request = 0;
  private destroyed = false;
  readonly items = signal<SupportIncident[]>([]);
  readonly summary = signal<SupportSummary | null>(null);
  readonly selected = signal<SupportIncident | null>(null);
  readonly loading = signal(false);
  readonly opening = signal(false);
  readonly error = signal('');
  readonly summaryError = signal('');
  readonly currentRunway = /\/prod\/?$/.test(appEnvironment.apiBaseUrl) ? 'gany_prod' : 'gany_dev';
  readonly runwayOptions = [{ label: this.currentRunway, value: this.currentRunway }];
  readonly environment = signal(this.currentRunway);
  readonly refreshedAt = signal<Date | null>(null);
  readonly nextCursor = signal('');
  readonly cursorHistory = signal<string[]>([]);
  readonly statusOptions = ['active', 'all', ...SUPPORT_STATUSES];
  readonly severityOptions = [{ label: 'All severities', value: '' }, ...['critical', 'error', 'warning', 'info'].map(value => ({ label: value, value }))];
  readonly sortOptions = [{ label: 'Newest first', value: 'newest' }, { label: 'Oldest first', value: 'oldest' }];
  readonly optionFields = { text: 'label', value: 'value' };
  filters: SupportFilters = { case_type: '', channel: '', organization: '', record: '', runway: this.currentRunway, q: '', status: 'active', severity: '', service: '', assignee: '', sort: 'newest', resolved_today: '', created_from: '', created_to: '' };
  dateRange: Date[] | null = null;
  sortSettings: SortSettingsModel = { columns: [{ field: 'created_at', direction: 'Descending' }] };
  private applied = { ...this.filters };
  private cursor = '';
  private detailRequest = 0;
  ngOnInit(): void {
    this.filters = { ...this.filters, ...this.initialFilters };
    this.applied = { ...this.filters };
    if (this.filters.created_from && this.filters.created_to) {
      const local = (value: string, end = false) => { const date = new Date(Number(value) - (end ? 86400000 : 0)); return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()); };
      this.dateRange = [local(this.filters.created_from), local(this.filters.created_to, true)];
    }
    if (this.initialCase) void this.open({ incident_id: this.initialCase, generation: '' } as SupportIncident);
    if (this.initialQuery) { this.filters.q = this.initialQuery; this.applied = { ...this.filters }; }
    void this.refresh();
    this.timer = setInterval(() => {
      if (!this.loading() && !this.selected() && !document.hidden) void this.refresh();
    }, 60_000);
  }
  ngOnDestroy(): void { this.destroyed = true; this.request++; this.detailRequest++; clearInterval(this.timer); }
  async refresh(): Promise<void> {
    const request = ++this.request;
    this.loading.set(true);
    this.error.set('');
    const [list, summary] = await Promise.allSettled([this.service.list(this.applied, this.cursor), this.service.summary(this.mode !== 'platform')]);
    if (this.destroyed || request !== this.request) return;
    if (list.status === 'fulfilled') {
      this.items.set(list.value.items);
      this.nextCursor.set(list.value.next_cursor);
      this.environment.set(list.value.environment ?? '');
      this.refreshedAt.set(new Date());
    } else { this.error.set(supportError(list.reason)); this.items.set([]); this.nextCursor.set(''); }
    if (summary.status === 'fulfilled') { this.summary.set(summary.value); this.summaryError.set(''); }
    else { this.summary.set(null); this.summaryError.set(supportError(summary.reason)); }
    this.loading.set(false);
  }
  applyFilters(view = this.mode): void {
    const [start, end] = this.dateRange ?? [];
    // The picker collects calendar dates; this platform-wide view explicitly uses UTC days.
    this.filters.created_from = start ? String(Date.UTC(start.getFullYear(), start.getMonth(), start.getDate())) : '';
    this.filters.created_to = end ? String(Date.UTC(end.getFullYear(), end.getMonth(), end.getDate() + 1)) : '';
    this.applied = { ...this.filters };
    this.sortSettings = { columns: [{ field: 'created_at', direction: this.filters.sort === 'oldest' ? 'Ascending' : 'Descending' }] };
    this.cursor = ''; this.cursorHistory.set([]);
    if (this.syncUrl) void this.router.navigate([], { relativeTo: this.route, queryParams: { ...this.applied, view, case: null } });
    void this.refresh();
  }
  onSort(event: SortEventArgs): void {
    if (event.requestType !== 'sorting') return;
    // The API sorts the complete index before pagination; never sort only this page.
    event.cancel = true;
    const order = event.direction === 'Ascending' ? 'oldest' : 'newest';
    if (order !== this.applied.sort) { this.filters.sort = order; this.applyFilters(); }
  }
  card(kind: string): void {
    this.filters.q = ''; this.filters.service = ''; this.filters.assignee = ''; this.dateRange = null;
    this.filters = { ...this.filters, status: kind === 'resolved' ? 'Resolved' : kind === 'investigating' ? 'Investigating' : 'active',
      severity: kind === 'critical' ? 'critical' : '', resolved_today: '' };
    this.applyFilters('all');
  }
  clear(): void {
    this.filters = { case_type: '', channel: '', organization: '', record: '', runway: this.currentRunway, q: '', status: 'active', severity: '', service: '', assignee: '', sort: 'newest', resolved_today: '', created_from: '', created_to: '' };
    this.filters = { ...this.filters, case_type: this.mode === 'platform' ? 'listener' : this.mode === 'channel' ? 'channel' : '', organization: this.initialFilters.organization || '', record: this.initialFilters.record || '' };
    this.dateRange = null; this.applyFilters();
  }
  next(): void { if (!this.nextCursor() || this.loading()) return; this.cursorHistory.update(items => [...items, this.cursor]); this.cursor = this.nextCursor(); void this.refresh(); }
  previous(): void { if (this.loading()) return; const history = [...this.cursorHistory()]; this.cursor = history.pop() ?? ''; this.cursorHistory.set(history); void this.refresh(); }
  rowSelected(event: RowSelectEventArgs): void { const incident = event.data as SupportIncident; if (incident?.incident_id) void this.open(incident); }
  async open(incident: SupportIncident): Promise<void> {
    const request = ++this.detailRequest;
    this.opening.set(true); this.error.set('');
    try {
      const detail = await this.service.detail(incident.incident_id, incident.generation);
      if (!this.destroyed && request === this.detailRequest) { this.selected.set(detail); if (this.syncUrl && this.initialCase !== detail.incident_id) void this.router.navigate([], { relativeTo: this.route, queryParamsHandling: 'merge', queryParams: { case: detail.incident_id } }); }
    } catch (error) { if (!this.destroyed && request === this.detailRequest) this.error.set(supportError(error)); }
    finally { if (!this.destroyed && request === this.detailRequest) this.opening.set(false); }
  }
  closeDetail(): void { this.selected.set(null); if (this.syncUrl) void this.router.navigate([], { relativeTo: this.route, queryParamsHandling: 'merge', queryParams: { case: null } }); void this.refresh(); }
  durationMilliseconds(value: number): string { return `${Math.floor(value / 3600000)}h ${Math.floor((value % 3600000) / 60000)}m`; }
  duration(incident: SupportIncident): string {
    const minutes = Math.max(0, Math.floor(((incident.resolved_at ?? Date.now()) - incident.created_at) / 60_000));
    return minutes < 60 ? `${minutes}m` : `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
  }
}

