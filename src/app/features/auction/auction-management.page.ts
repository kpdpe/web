import { forkJoin, catchError, of } from 'rxjs';
import { HomePageConfigurationService } from '../home-page-configuration/home-page-configuration.service';
import { organizationTimeZone, formatEventTime } from '../event/event-time-zone';
import { ChannelSupportNavigationComponent } from '../../core/auth/channel-support-navigation.component';
import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { routeTab } from '../../shared/ui/route-tab';
import { loadRecords } from '../../shared/ui/load-records';
import { deleteRecord } from '../../shared/ui/delete-record';
import { searchGrid } from '../../shared/search/grid-search';
import { stringValue } from '../../shared/forms/value-conversion';
import { errorMessage } from '../../core/api/api-error';
import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { SponsorshipPackagesComponent } from '../../shared/sponsorship/sponsorship-packages.component';
import { SponsorshipOrdersComponent } from '../../shared/sponsorship/sponsorship-orders.component';
import { ChannelDownloadsComponent } from '../../shared/downloads/channel-downloads.component';
import { filterPackageEvents } from '../../shared/sponsorship/package-event-filter';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';

import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { NgClass } from '@angular/common';
import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import {
  GridComponent,
  ExcelExportService,
  GridModule,
  PageService,
  SearchService,
  SortService,
} from '@syncfusion/ej2-angular-grids';
import { appEnvironment } from '../../core/config/app-environment';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { TabSectionHeadingComponent } from '../../shared/ui/tab-section-heading/tab-section-heading.component';
import { arrayFromApi, AuctionItem, AuctionRecord, AuctionService } from './auction.service';

type AuctionTab = 'auction' | 'items' | 'winners' | 'downloads' | 'packages' | 'packageorders';
type AuctionMenuSection = NonNullable<AuctionMenuItem['section']>;

interface AuctionMenuItem {
  readonly id: AuctionTab;
  readonly label: string;
  readonly icon: string;
  readonly route: readonly unknown[];
  readonly section?: 'auction' | 'catalog' | 'activity' | 'resources';
}

@Component({
  selector: 'app-auction-management-page',
  imports: [ChannelSupportNavigationComponent,CampaignSupportBannerComponent,
    ChannelDownloadsComponent,
    ModuleGuideComponent,
    SponsorshipPackagesComponent,
    SponsorshipOrdersComponent,
    DropDownListModule,
    AccountWorkspaceHeaderComponent,
    TextBoxModule,
    ButtonModule,
    GridModule,
    NgClass,
    RouterLink,
    TabSectionHeadingComponent,
  ],
  providers: [PageService, SearchService, SortService, ExcelExportService],
  templateUrl: './auction-management.page.html',
  styleUrl: './auction-management.page.css',
})
export class AuctionManagementPage implements OnInit {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();
  readonly compareGridDates = compareGridDates;
  readonly formatEventTime = formatEventTime;
  @ViewChild('grid') private readonly grid?: GridComponent;

  private readonly sessions = inject(AuthSessionService);
  private readonly auctionService = inject(AuctionService);
  private readonly profiles = inject(HomePageConfigurationService);
  readonly timeZone = signal('America/Los_Angeles');
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly activeTab = signal<AuctionTab>('auction');
  readonly legacyItemLink = this.route.snapshot.data['legacyItemLink'] === true;
  private readonly savedAction = this.router.getCurrentNavigation?.()?.extras.state?.['auctionSaved'];
  private readonly savedItemAction = this.router.getCurrentNavigation?.()?.extras.state?.['auctionItemSaved'];
  readonly saveSuccess = signal(
    this.savedAction === 'updated'
      ? 'Auction updated successfully.'
      : this.savedAction === 'created'
        ? 'Auction saved successfully.'
        : '',
  );
  readonly itemSaveSuccess =
    this.savedItemAction === 'updated'
      ? 'Auction item updated successfully.'
      : this.savedItemAction === 'created'
        ? 'Auction item saved successfully.'
        : '';
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly auctionDeleteSuccess = signal('');
  readonly auctions = signal<readonly AuctionRecord[]>([]);
  readonly auctionItems = signal<readonly AuctionItem[]>([]);
  readonly winners = signal<
    readonly (AuctionItem & {
      winnerName?: string;
      email?: string;
      phone?: string;
    })[]
  >([]);
  readonly selectedAuctionId = signal('');
  readonly pageSettings = { pageSize: 20, pageSizes: [10, 20, 50] };

  ngOnInit(): void {
    this.activeTab.set(this.tabFromRoute());
    this.selectedAuctionId.set(stringValue(this.route.snapshot.paramMap.get('auctionid')));
    this.loadAuctions();
    if (this.selectedAuctionId()) {
      this.loadAuctionItems();
    }
  }

  search(event: Event): void {
    searchGrid(event, this.grid);
  }

  formatAuctionItemDateTime(value: unknown): string {
    return formatEventTime(value, this.timeZone());
  }

  goToTab(item: AuctionMenuItem): void {
    void this.router.navigate(this.supportRoute(item.route as unknown[]));
  }

  heroTitle(): string {
    return this.activeTab() === 'items'
      ? 'Manage'
      : this.activeTab() === 'winners'
        ? 'Auction'
        : 'Auction';
  }

  heroSuffix(): string {
    return this.activeTab() === 'items'
      ? 'Auction Items'
      : this.activeTab() === 'winners'
        ? 'Winners'
        : 'Management';
  }

  activeLabel(): string {
    return this.menuItems().find((item) => item.id === this.activeTab())?.label ?? 'Auction';
  }

  menuItems(): readonly AuctionMenuItem[] {
    const auctionId = this.selectedAuctionId();
    if (!auctionId) {
      return [
        {
          id: 'packageorders',
          label: 'Sponsorship Package',
          icon: PLATFORM_ICONS.package,
          route: ['/auction/packageorders'],
          section: 'activity',
        },
        {
          id: 'auction',
          label: 'Auctions',
          icon: '/assets/management-console/auction.webp',
          route: ['/auction'],
          section: 'auction',
        },
        {
          id: 'packages',
          label: 'Sponsorships',
          icon: PLATFORM_ICONS.package,
          route: ['/auction/packages'],
          section: 'auction',
        },
      ];
    }
    return [
      {
        id: 'auction',
        label: 'Information',
        icon: PLATFORM_ICONS.generalInfo,
        route: ['/auction/edit', auctionId],
        section: 'auction',
      },
      {
        id: 'packages',
        label: 'Sponsorships',
        icon: PLATFORM_ICONS.package,
        route: ['/auction/packages'],
        section: 'auction',
      },
      {
        id: 'items',
        label: 'Auction Items',
        icon: PLATFORM_ICONS.auctionItems,
        route: ['/auction', auctionId, 'auctionitem'],
        section: 'catalog',
      },
      {
        id: 'winners',
        label: 'Auction Winners',
        icon: PLATFORM_ICONS.auctionWinners,
        route: ['/auction/winners', auctionId],
        section: 'activity',
      },
      {
        id: 'packageorders',
        label: 'Sponsorship Package',
        icon: PLATFORM_ICONS.package,
        route: ['/auction/packageorders'],
        section: 'activity',
      },
      {
        id: 'downloads',
        label: 'Downloads',
        icon: PLATFORM_ICONS.downloads,
        route: ['/auction', auctionId, 'downloads'],
        section: 'resources',
      },
    ];
  }

  auctionMenuSections(): readonly { id: AuctionMenuSection; label: string }[] {
    const items = this.menuItems();
    if (!items.some((item) => item.section)) return [];
    const sections: readonly { id: AuctionMenuSection; label: string }[] = [
      { id: 'auction', label: 'Auctions' },
      { id: 'catalog', label: 'Catalog' },
      { id: 'activity', label: 'Orders' },
      { id: 'resources', label: 'Resources' },
    ];
    return sections.filter((section) => items.some((item) => item.section === section.id));
  }

  auctionItemsForSection(section: AuctionMenuSection): readonly AuctionMenuItem[] {
    return this.menuItems().filter((item) => item.section === section);
  }

  showAuctionPageLink(): boolean {
    return this.auctions().some((auction) => auction.open === true || Boolean(auction.qrcode_id));
  }

  organizationAuctionUrl(): string {
    const auctionId = this.selectedAuctionId() || '_';
    return `${appEnvironment.campaignSiteUrl}/auction/${encodeURIComponent(auctionId)}?organizationid=${encodeURIComponent(this.organizationId())}`;
  }

  selectedAuctionOpen(): boolean | undefined {
    return this.auctions().find((auction) => this.auctionId(auction) === this.selectedAuctionId())
      ?.open;
  }

  selectedAuctionQrUrl(): string {
    const auctionId = this.selectedAuctionId();
    return stringValue(
      this.auctions().find((auction) => this.auctionId(auction) === auctionId)?.qrcode_url,
    );
  }

  auctionId(auction: AuctionRecord | AuctionItem): string {
    return stringValue(
      (auction as AuctionRecord).event_id ?? (auction as AuctionRecord).auction_id ?? auction.id,
    );
  }

  itemId(item: AuctionItem): string {
    return stringValue(item.auction_item_id ?? item.item_id ?? item.id);
  }

  async deleteAuction(auction: AuctionRecord): Promise<void> {
    const organizationId = this.organizationId();
    const auctionId = this.auctionId(auction);
    if (!organizationId || !auctionId) return;
    const session = this.sessions.session();
    this.auctionDeleteSuccess.set('');
    await deleteRecord({
      message: 'Delete this auction?',
      request: () => this.auctionService.deleteOrganizationAuction(organizationId, auctionId),
      status: (type, message) => {
        if (type === 'success') this.saveSuccess.set('');
        this.auctionDeleteSuccess.set(type === 'success' ? message : '');
        this.setStatus(type === 'success' ? 'info' : type, type === 'success' ? '' : message);
      },
      reload: () => this.loadAuctions(true),
      success: 'Auction deleted successfully.',
      failure: 'Unable to delete auction.',
      current: () => session === this.sessions.session(),
    });
  }

  async deleteAuctionItem(item: AuctionItem): Promise<void> {
    const organizationId = this.organizationId();
    const auctionId = this.selectedAuctionId();
    const itemId = this.itemId(item);
    if (!organizationId || !auctionId || !itemId) return;
    const session = this.sessions.session();
    await deleteRecord({
      message: 'Delete this auction item?',
      request: () =>
        this.auctionService.deleteOrganizationAuctionItem(organizationId, auctionId, itemId),
      status: (type, message) => this.setStatus(type, message),
      reload: () => this.loadAuctionItems(),
      success: 'Auction item deleted successfully.',
      failure: 'Unable to delete auction item.',
      useValidationErrorMessage: true,
      current: () => session === this.sessions.session(),
    });
  }

  private loadAuctions(preserveStatus = false): void {
    const organizationId = this.organizationId();
    if (!organizationId) {
      this.setStatus('error', 'No organization context is available.');
      return;
    }
    if (!preserveStatus) this.setStatus('info', 'Loading auctions...');
    loadRecords({
      request: () => forkJoin({ auctions: this.auctionService.getOrganizationAuctions(organizationId), profile: this.profiles.getProfile(organizationId).pipe(catchError(() => of(null))) }),
      rows: this.auctions,
      map: (response) => {
        const result = response as { auctions: unknown; profile: Record<string, unknown> | null };
        this.timeZone.set(result.profile ? organizationTimeZone(result.profile) ?? 'America/Los_Angeles' : 'America/Los_Angeles');
        return arrayFromApi<AuctionRecord>(result.auctions, 'auctionList', 'auctions', 'events').map(auction => ({...auction, event_datetime_str: formatEventTime(auction.event_datetime, this.timeZone())}));
      },
      status: (type, message) => this.setStatus(type, message),
      message: preserveStatus
        ? undefined
        : () =>
            this.auctions().length || this.activeTab() !== 'auction'
              ? ''
              : 'No records to display',
      failure: 'Unable to load auctions.',
      current: () => organizationId === this.organizationId(),
    });
  }

  private loadAuctionItems(): void {
    const organizationId = this.organizationId();
    const auctionId = this.selectedAuctionId();
    if (!organizationId || !auctionId) {
      return;
    }
    this.auctionService.getOrganizationAuctionItems(organizationId, auctionId).subscribe({
      next: (response) => {
        const items = arrayFromApi<AuctionItem>(
          response,
          'auctionItemList',
          'items',
          'auctionItems',
        );
        this.auctionItems.set(items);
        this.winners.set(
          items
            .filter((item) => item.winner_contact_info)
            .map((item) => ({
              ...item,
              winnerName: [
                item.winner_contact_info?.first_name,
                item.winner_contact_info?.last_name,
              ]
                .filter(Boolean)
                .join(' '),
              email: item.winner_contact_info?.email,
              phone: item.winner_contact_info?.phone,
            })),
        );
        this.setStatus(
          'info',
          (this.activeTab() === 'items' ? items.length : this.winners().length)
            ? ''
            : 'No records to display',
        );
      },
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to load auction items.')),
    });
  }

  private tabFromRoute(): AuctionTab {
    return routeTab(
      this.route.snapshot.data['auctionTab'],
      ['packageorders', 'packages', 'items', 'winners', 'downloads'],
      'auction',
    );
  }

  protected organizationId(): string {
    const session = this.sessions.session();
    return stringValue((this.supportContext?.value.organization.organization_id ?? organizationIdFor(session)));
  }

  packageEvents() {
    return filterPackageEvents(this.auctions(), 'auction').map((event) => ({
      ...event,
      event_id: event.event_id || event.auction_id || event.id || '',
    }));
  }

  private setStatus(type: 'info' | 'error' | 'success', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
  }
}
