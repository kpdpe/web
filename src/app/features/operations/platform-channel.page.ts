import { inject as injectVisibility } from '@angular/core';
import { OperationsAccessService as VisibilityService } from '../../core/auth/operations-access.service';
import { OperationsSummaryComponent } from './operations-summary.component';
import { PlatformRecordsState } from './platform-records-state';
import { OperationsFilterBarComponent } from './operations-filter-bar.component';
import {
  Channel,
  CHANNELS,
  PlatformChannelRecord,
  campaignRecord,
  channelAttention,
} from './platform-channel.model';
import { OperationsService } from './operations.service';
import { CurrencyPipe, TitleCasePipe, NgTemplateOutlet } from '@angular/common';
import { Component, ViewChild, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DateRangePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import {
  GridComponent,
  GridModule,
  PageService,
  SortService,
  ExcelExportService,
} from '@syncfusion/ej2-angular-grids';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import {
  AccumulationChartModule,
  PieSeriesService,
  AccumulationLegendService,
  AccumulationTooltipService,
} from '@syncfusion/ej2-angular-charts';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { compareGridDates, gridDateTimestamp } from '../../shared/ui/grid-date-sort';
import { normalizeTrustedResourceUrl } from '../../shared/security/trusted-resource-url';
import { CampaignService } from '../campaign/campaign.service';
import { organizationDate, matchesCreatedRange } from '../../shared/ui/organization-date';

@Component({
  selector: 'app-platform-channel-page',
  imports: [
    OperationsSummaryComponent,
    OperationsFilterBarComponent,
    CurrencyPipe,
    TitleCasePipe,
    NgTemplateOutlet,
    FormsModule,
    RouterLink,
    AccountWorkspaceHeaderComponent,
    ButtonModule,
    DateRangePickerModule,
    DropDownListModule,
    GridModule,
    TextBoxModule,
    TabModule,
    DialogModule,
    AccumulationChartModule,
  ],
  providers: [
    PageService,
    SortService,
    ExcelExportService,
    PieSeriesService,
    AccumulationLegendService,
    AccumulationTooltipService,
  ],
  templateUrl: './platform-channel.page.html',
  styleUrl: './platform-channel.page.css',
})
export class PlatformChannelPage {
  readonly moduleVisibility = injectVisibility(VisibilityService);
  private readonly route = inject(ActivatedRoute, { optional: true });
  private readonly operations = inject(OperationsService);
  readonly channel: Channel = this.route?.snapshot.data['channel'] ?? 'campaign';
  readonly config = CHANNELS[this.channel];
  readonly isCampaign = this.channel === 'campaign';
  private readonly campaigns = inject(CampaignService);
  private readonly state = new PlatformRecordsState<PlatformChannelRecord>(
    () =>
      this.isCampaign
        ? this.campaigns.getPlatformCampaigns().pipe(map((rows) => rows.map(campaignRecord)))
        : this.operations.getPlatformChannel(this.channel as Exclude<Channel, 'campaign'>),
    (row) =>
      this.isCampaign
        ? this.campaigns.getPlatformCampaign(row.record_id).pipe(map(campaignRecord))
        : this.operations.getPlatformChannelRecord(
            this.channel as Exclude<Channel, 'campaign'>,
            row.record_id,
          ),
    (row) => row.channel === this.channel,
  );
  @ViewChild('campaignGrid') grid?: GridComponent;
  readonly compareGridDates = compareGridDates;
  readonly formatDate = organizationDate;
  readonly organization = signal(this.route?.snapshot.queryParamMap?.get('organization') ?? '');
  readonly allowed = this.state.allowed;
  readonly loading = this.state.loading;
  readonly ready = this.state.ready;
  readonly error = this.state.error;
  readonly records = this.state.records;
  readonly selected = this.state.selected;
  readonly detailLoading = this.state.detailLoading;
  readonly detailError = this.state.detailError;
  readonly view = this.state.view;
  readonly detailTab = this.state.detailTab;
  readonly drawer = this.state.drawer;
  readonly search = this.state.search;
  readonly status = this.state.status;
  readonly dateRange = this.state.dateRange;
  readonly evaluatedAt = this.state.evaluatedAt;
  readonly fields = { text: 'label', value: 'value' };
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100] };
  readonly sorting = { columns: [{ field: 'create_date', direction: 'Descending' }] };
  readonly tabs = [
    { text: 'Overview', iconCss: 'bi bi-grid' },
    { text: 'All ' + this.config.plural, iconCss: this.config.icon },
    { text: 'Needs Attention', iconCss: 'bi bi-exclamation-circle' },
    { text: this.config.singular + ' Details', iconCss: 'bi bi-info-circle' },
  ];
  readonly detailTabs = [
    { id: 'overview', text: 'Overview' },
    { id: 'setup', text: 'Setup' },
    ...(this.isCampaign
      ? [
          { id: 'donations', text: 'Donations' },
          { id: 'recurring', text: 'Recurring' },
          { id: 'teams', text: 'Teams' },
        ]
      : []),
    { id: 'activity', text: 'Activity' },
    { id: 'notes', text: 'Notes' },
    { id: 'support', text: 'Support Actions' },
    { id: 'audit', text: 'Audit Log' },
  ];
  readonly organizations = computed(() => [
    { label: 'All Organizations', value: '' },
    ...Array.from(
      new Map(
        this.records().map((row) => [
          row.organization_id,
          { label: row.organization_name || row.organization_id, value: row.organization_id },
        ]),
      ).values(),
    ).sort((a, b) => a.label.localeCompare(b.label)),
  ]);
  readonly statuses = computed(() => [
    { label: 'All Statuses', value: '' },
    ...Array.from(new Set(this.records().map((row) => row.status_state || 'unknown')))
      .sort()
      .map((value) => ({ label: value, value })),
  ]);
  readonly filtered = computed(() => {
    const query = this.search().trim().toLowerCase();
    return this.records().filter((row) => {
      return (
        (!query ||
          [row.name, row.record_id, row.organization_name, row.organization_id].some((value) =>
            value?.toLowerCase().includes(query),
          )) &&
        (!this.organization() || row.organization_id === this.organization()) &&
        (!this.status() || (row.status_state || 'unknown') === this.status()) &&
        matchesCreatedRange(row.create_date, row.time_zone, this.dateRange())
      );
    });
  });
  readonly attention = computed(() => this.filtered().filter((row) => this.issues(row).length));
  readonly gridRows = computed(() => (this.view() === 2 ? this.attention() : this.filtered()));
  readonly distribution = computed(() =>
    Array.from(new Set(this.filtered().map((row) => row.status_state || 'unknown'))).map(
      (status) => ({
        status,
        count: this.filtered().filter((row) => (row.status_state || 'unknown') === status).length,
      }),
    ),
  );
  readonly cards = computed(() => [
    { label: 'Total ' + this.config.plural, value: this.filtered().length, icon: 'bi bi-layers' },
    {
      label: 'Running ' + this.config.plural,
      value: this.filtered().filter((row) => row.status_state === 'running').length,
      icon: 'bi bi-play-circle',
    },
    {
      label: 'Created ' + this.config.plural,
      value: this.filtered().filter((row) => row.status_state === 'created').length,
      icon: 'bi bi-file-earmark',
    },
    {
      label: 'Closed ' + this.config.plural,
      value: this.filtered().filter((row) => row.status_state === 'closed').length,
      icon: 'bi bi-flag',
    },
  ]);
  readonly amounts = computed(() =>
    [...new Set(this.filtered().map((row) => row.currency))].map((currency) => ({
      currency,
      amount: this.filtered()
        .filter((row) => row.currency === currency)
        .reduce((total, row) => total + (row.received_amount ?? 0), 0),
    })),
  );
  readonly deadlines = computed(() =>
    this.filtered()
      .filter(
        (row) =>
          (this.isCampaign ? row.has_target_timeframe : this.channel !== 'store') &&
          (gridDateTimestamp(row.end_date) ?? 0) >= this.evaluatedAt(),
      )
      .sort((a, b) => (gridDateTimestamp(a.end_date) ?? 0) - (gridDateTimestamp(b.end_date) ?? 0))
      .slice(0, 5),
  );
  readonly recent = computed(() =>
    [...this.filtered()]
      .sort(
        (a, b) => (gridDateTimestamp(b.updated_at) ?? 0) - (gridDateTimestamp(a.updated_at) ?? 0),
      )
      .slice(0, 5),
  );
  readonly publicUrl = computed(() => {
    const url = normalizeTrustedResourceUrl(this.selected()?.give_now_url);
    return url === 'about:blank' ? '' : url;
  });

  readonly load = () => this.state.load();
  readonly open = (row: PlatformChannelRecord, asDrawer = true) => this.state.open(row, asDrawer);
  readonly closeDetails = () => this.state.closeDetails();
  readonly selectView = (index: number) => this.state.selectView(index);
  issues(row: PlatformChannelRecord): string[] {
    return channelAttention(row, this.evaluatedAt());
  }
  reset(): void {
    this.state.reset();
    this.organization.set('');
  }
  export(): void {
    if (this.ready())
      void this.grid
        ?.excelExport({ fileName: 'Platform-' + this.config.path + '.xlsx' })
        .catch(() => this.error.set('Unable to export records. Please retry.'));
  }
}
