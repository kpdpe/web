import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import { ChannelDownloadNoticeComponent } from '../../shared/downloads/channel-download-notice.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgClass } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import {
  ColorPickerModule,
  NumericTextBoxModule,
  TextBoxModule,
} from '@syncfusion/ej2-angular-inputs';
import { AccordionModule } from '@syncfusion/ej2-angular-navigations';
import { TabSectionHeadingComponent } from '../../shared/ui/tab-section-heading/tab-section-heading.component';

type ModuleKey =
  | 'store'
  | 'event'
  | 'raffle'
  | 'auction'
  | 'class'
  | 'reports'
  | 'staffmember'
  | 'crm'
  | 'community'
  | 'personalization'
  | 'operations';

interface ModuleTab {
  readonly id: string;
  readonly label: string;
  readonly icon: string;
}

interface ModuleConfig {
  readonly key: ModuleKey;
  readonly titleStrong: string;
  readonly titleLight: string;
  readonly icon: string;
  readonly guideClass: string;
  readonly tabs: readonly ModuleTab[];
  readonly addLabel: string;
  readonly emptyMessage: string;
}

interface ModuleRow {
  readonly name: string;
  readonly description: string;
  readonly status: string;
  readonly date: string;
}

const iconRoot = '/assets/management-console/';
const homeIconRoot = '/assets/home-page-configuration/';

const moduleConfigs: Record<ModuleKey, ModuleConfig> = {
  store: {
    key: 'store',
    titleStrong: 'Store',
    titleLight: 'Management',
    icon: `${iconRoot}store.webp`,
    guideClass: 'store',
    addLabel: 'Add Store',
    emptyMessage: 'No stores to display.',
    tabs: [
      {
        id: 'storefronts',
        label: 'Storefronts',
        icon: `${iconRoot}store.webp`,
      },
      { id: 'items', label: 'Items', icon: `${homeIconRoot}web-intake.png` },
      { id: 'inventory', label: 'Inventory', icon: PLATFORM_ICONS.inventory },
      {
        id: 'attributes',
        label: 'Attributes',
        icon: PLATFORM_ICONS.attributes,
      },
      { id: 'orders', label: 'Orders', icon: PLATFORM_ICONS.orders },
      { id: 'downloads', label: 'Downloads', icon: PLATFORM_ICONS.downloads },
    ],
  },
  event: {
    key: 'event',
    titleStrong: 'Event',
    titleLight: 'Management',
    icon: `${iconRoot}event.webp`,
    guideClass: 'event',
    addLabel: 'Add Event',
    emptyMessage: 'No events to display.',
    tabs: [
      { id: 'events', label: 'Events', icon: PLATFORM_ICONS.events },
      {
        id: 'tickets',
        label: 'Ticket Types',
        icon: PLATFORM_ICONS.ticketTypes,
      },
      { id: 'promo', label: 'Promo Codes', icon: PLATFORM_ICONS.promoCodes },
      { id: 'orders', label: 'Orders', icon: PLATFORM_ICONS.orders },
      { id: 'downloads', label: 'Downloads', icon: PLATFORM_ICONS.downloads },
    ],
  },
  raffle: {
    key: 'raffle',
    titleStrong: 'Raffle',
    titleLight: 'Management',
    icon: `${iconRoot}raffel.webp`,
    guideClass: 'raffle',
    addLabel: 'Add Raffle',
    emptyMessage: 'No raffles to display.',
    tabs: [
      { id: 'raffles', label: 'Raffles', icon: `${iconRoot}raffel.webp` },
      { id: 'prizes', label: 'Prizes', icon: PLATFORM_ICONS.prizes },
      { id: 'drawing', label: 'Drawing', icon: PLATFORM_ICONS.drawing },
      { id: 'winners', label: 'Winners', icon: PLATFORM_ICONS.winners },
      { id: 'downloads', label: 'Downloads', icon: PLATFORM_ICONS.downloads },
    ],
  },
  auction: {
    key: 'auction',
    titleStrong: 'Auction',
    titleLight: 'Management',
    icon: `${iconRoot}auction.webp`,
    guideClass: 'auction',
    addLabel: 'Add Auction',
    emptyMessage: 'No auctions to display.',
    tabs: [
      { id: 'auctions', label: 'Auctions', icon: PLATFORM_ICONS.auctions },
      {
        id: 'items',
        label: 'Auction Items',
        icon: PLATFORM_ICONS.auctionItems,
      },
      { id: 'bids', label: 'Bids', icon: `${homeIconRoot}audience.png` },
      { id: 'winners', label: 'Winners', icon: PLATFORM_ICONS.winners },
      { id: 'downloads', label: 'Downloads', icon: PLATFORM_ICONS.downloads },
    ],
  },
  class: {
    key: 'class',
    titleStrong: 'Class',
    titleLight: 'Management',
    icon: `${iconRoot}time-management.png`,
    guideClass: 'class',
    addLabel: 'Add Class',
    emptyMessage: 'No classes to display.',
    tabs: [
      { id: 'classes', label: 'Classes', icon: PLATFORM_ICONS.classes },
      {
        id: 'enrollment',
        label: 'Enrollment',
        icon: PLATFORM_ICONS.enrollment,
      },
      { id: 'orders', label: 'Orders', icon: PLATFORM_ICONS.orders },
      {
        id: 'providers',
        label: 'Service Providers',
        icon: PLATFORM_ICONS.serviceProviders,
      },
      { id: 'downloads', label: 'Downloads', icon: PLATFORM_ICONS.downloads },
    ],
  },
  reports: {
    key: 'reports',
    titleStrong: 'Reporting',
    titleLight: '',
    icon: `${iconRoot}near-real.webp`,
    guideClass: 'reports',
    addLabel: 'Run Report',
    emptyMessage: 'No report rows to display.',
    tabs: [
      { id: 'summary', label: 'Reporting Overview', icon: `${iconRoot}near-real.webp` },
      {
        id: 'campaigns',
        label: 'Campaign Performance',
        icon: PLATFORM_ICONS.campaignSummary,
      },
      {
        id: 'donors',
        label: 'Donor Activity',
        icon: PLATFORM_ICONS.donorSummary,
      },
      {
        id: 'newdonors',
        label: 'Donor Acquisition',
        icon: PLATFORM_ICONS.newDonorList,
      },
    ],
  },
  staffmember: {
    key: 'staffmember',
    titleStrong: 'Staff Member',
    titleLight: 'Management',
    icon: `${iconRoot}staff-member.webp`,
    guideClass: 'staff',
    addLabel: 'Add Staff Member',
    emptyMessage: 'No staff members to display.',
    tabs: [
      {
        id: 'staff',
        label: 'Staff Members',
        icon: `${iconRoot}staff-member.webp`,
      },
      {
        id: 'roles',
        label: 'Access Privileges',
        icon: `${homeIconRoot}audience.png`,
      },
    ],
  },
  crm: {
    key: 'crm',
    titleStrong: 'CRM',
    titleLight: '',
    icon: `${iconRoot}crm.webp`,
    guideClass: 'crm',
    addLabel: 'Add Contact',
    emptyMessage: 'No CRM records to display.',
    tabs: [
      {
        id: 'email-marketing',
        label: 'Email Marketing',
        icon: PLATFORM_ICONS.emailMarketing,
      },
      { id: 'contacts', label: 'Contacts', icon: PLATFORM_ICONS.contacts },
      {
        id: 'pledges',
        label: 'Pledge Donations',
        icon: `${homeIconRoot}web-intake.png`,
      },
      {
        id: 'templates',
        label: 'Templates',
        icon: `${homeIconRoot}images.png`,
      },
    ],
  },
  community: {
    key: 'community',
    titleStrong: 'Community',
    titleLight: '',
    icon: `${iconRoot}community-team.webp`,
    guideClass: 'community',
    addLabel: 'Add Community',
    emptyMessage: 'No community records to display.',
    tabs: [
      {
        id: 'community',
        label: 'Community',
        icon: `${iconRoot}community-team.webp`,
      },
      { id: 'members', label: 'Members', icon: PLATFORM_ICONS.members },
      { id: 'spotlight', label: 'Spotlight', icon: PLATFORM_ICONS.spotlight },
      {
        id: 'videos',
        label: 'Videos',
        icon: `${homeIconRoot}videos-media.png`,
      },
      { id: 'images', label: 'Images', icon: `${homeIconRoot}images.png` },
    ],
  },
  personalization: {
    key: 'personalization',
    titleStrong: 'Personalization',
    titleLight: '',
    icon: `${iconRoot}painting.webp`,
    guideClass: 'personalization',
    addLabel: 'Save Theme',
    emptyMessage: 'No personalization records to display.',
    tabs: [
      {
        id: 'home',
        label: 'Home Page Personalization',
        icon: `${iconRoot}painting.webp`,
      },
      {
        id: 'theme',
        label: 'Theme Settings',
        icon: `${homeIconRoot}audience.png`,
      },
    ],
  },
  operations: {
    key: 'operations',
    titleStrong: 'Operations',
    titleLight: '',
    icon: `${iconRoot}operational-system.webp`,
    guideClass: 'operations',
    addLabel: 'Add Task',
    emptyMessage: 'No operations records to display.',
    tabs: [
      {
        id: 'tasks',
        label: 'Operations',
        icon: `${iconRoot}operational-system.webp`,
      },
      {
        id: 'configuration',
        label: 'Configuration',
        icon: `${homeIconRoot}audience.png`,
      },
    ],
  },
};

@Component({
  selector: 'app-post-login-module-page',
  imports: [NonprofitDatePipe, ChannelDownloadNoticeComponent,
    AccountWorkspaceHeaderComponent,
    AccordionModule,
    ButtonModule,
    ColorPickerModule,
    DropDownListModule,
    GridModule,
    NgClass,
    NumericTextBoxModule,
    RouterLink,
    SwitchModule,
    TabSectionHeadingComponent,
    TextBoxModule,
  ],
  providers: [ScreenZones, PageService, SortService],
  templateUrl: './post-login-module.page.html',
  styleUrl: './post-login-module.page.css',
})
export class PostLoginModulePage {
  readonly compareGridDates = compareGridDates;
  private readonly route = inject(ActivatedRoute);

  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100] };
  readonly layoutOptions = ['Default', 'Compact', 'Expanded'];
  readonly searchTerm = signal('');
  readonly config = computed(() => {
    const key = String(this.route.snapshot.data['moduleKey'] ?? 'store') as ModuleKey;
    return moduleConfigs[key] ?? moduleConfigs.store;
  });
  readonly activeTab = signal(this.config().tabs[0]?.id ?? 'items');
  readonly rows = signal<readonly ModuleRow[]>([]);
  readonly fullTitle = computed(
    () =>
      `${this.config().titleStrong}${this.config().titleLight ? ` ${this.config().titleLight}` : ''}`,
  );
  readonly filteredRows = computed(() => filterRows(this.rows(), this.searchTerm()));
  readonly activeTabLabel = computed(
    () => this.config().tabs.find((tab) => tab.id === this.activeTab())?.label ?? this.fullTitle(),
  );

  inputValue(event: Event): string {
    return event.target instanceof HTMLInputElement ? event.target.value : '';
  }
}

function filterRows(rows: readonly ModuleRow[], term: string): readonly ModuleRow[] {
  const normalized = term.trim().toLowerCase();

  if (!normalized) {
    return rows;
  }

  return rows.filter((row) =>
    Object.values(row).some((value) => value.toLowerCase().includes(normalized)),
  );
}
