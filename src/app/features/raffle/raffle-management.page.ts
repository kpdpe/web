import { ChannelSupportNavigationComponent } from '../../core/auth/channel-support-navigation.component';
import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { routeTab } from '../../shared/ui/route-tab';
import { promoCodeRows } from '../../shared/promo-codes/promo-code-list';
import { loadRecords } from '../../shared/ui/load-records';
import { deleteRecord } from '../../shared/ui/delete-record';
import { visibleMenuSections } from '../../shared/layout/menu-sections';
import { searchGrid } from '../../shared/search/grid-search';
import { stringValue } from '../../shared/forms/value-conversion';
import { PromoCodeGridComponent } from '../../shared/promo-code-grid/promo-code-grid.component';
import { errorMessage } from '../../core/api/api-error';
import { catchError, finalize, forkJoin, of } from 'rxjs';
import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { SponsorshipOrdersComponent } from '../../shared/sponsorship/sponsorship-orders.component';
import { filterPackageEvents } from '../../shared/sponsorship/package-event-filter';
import { HomePageConfigurationService } from '../home-page-configuration/home-page-configuration.service';
import { formatEventTime, organizationTimeZone } from '../event/event-time-zone';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { SponsorshipPackagesComponent } from '../../shared/sponsorship/sponsorship-packages.component';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';

import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';

import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { NgClass } from '@angular/common';
import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, RadioButtonModule } from '@syncfusion/ej2-angular-buttons';
import {
  GridComponent,
  GridModule,
  PageService,
  SearchService,
  SortService,
} from '@syncfusion/ej2-angular-grids';
import { appEnvironment } from '../../core/config/app-environment';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { TabSectionHeadingComponent } from '../../shared/ui/tab-section-heading/tab-section-heading.component';
import {
  arrayFromApi,
  objectFromApi,
  RaffleOrder,
  RafflePrize,
  RafflePromoCode,
  RaffleRecord,
  RaffleService,
  RaffleWinner,
} from './raffle.service';

type RaffleTab =
  | 'raffles'
  | 'prizes'
  | 'drawing'
  | 'winners'
  | 'promocodes'
  | 'orders'
  | 'packages'
  | 'packageorders';

interface RaffleMenuItem {
  readonly id: RaffleTab;
  readonly label: string;
  readonly icon: string;
  readonly route: readonly unknown[];
  readonly section: 'raffle' | 'sales' | 'activity';
}

@Component({
  selector: 'app-raffle-management-page',
  imports: [ChannelSupportNavigationComponent,CampaignSupportBannerComponent,
    PromoCodeGridComponent,
    ModuleGuideComponent,
    SponsorshipOrdersComponent,
    SponsorshipPackagesComponent,
    DropDownListModule,
    AccountWorkspaceHeaderComponent,
    TextBoxModule,
    ButtonModule,
    GridModule,
    NgClass,
    RadioButtonModule,
    RouterLink,
    TabSectionHeadingComponent,
  ],
  providers: [PageService, SearchService, SortService],
  templateUrl: './raffle-management.page.html',
  styleUrl: './raffle-management.page.css',
})
export class RaffleManagementPage implements OnInit {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();
  readonly compareGridDates = compareGridDates;
  @ViewChild('grid') private readonly grid?: GridComponent;
  @ViewChild(PromoCodeGridComponent) private promoGrid?: PromoCodeGridComponent;

  private readonly sessions = inject(AuthSessionService);
  private readonly raffleService = inject(RaffleService);
  private readonly profiles = inject(HomePageConfigurationService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly timeZone = signal<string | null>(null);
  readonly activeTab = signal<RaffleTab>('raffles');
  readonly successMessage = signal(this.navigationSuccessMessage());
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly raffles = signal<readonly RaffleRecord[]>([]);
  readonly prizes = signal<readonly RafflePrize[]>([]);
  readonly winners = signal<readonly (RaffleWinner & { winnerName?: string; email?: string })[]>(
    [],
  );
  readonly promoCodes = signal<readonly (RafflePromoCode & { activeText?: string })[]>([]);
  readonly orders = signal<readonly RaffleOrder[]>([]);
  readonly selectedRaffleId = signal('');
  readonly wheelSpinning = signal(false);
  readonly drawing = signal(false);
  readonly lastWinner = signal<RaffleWinner | null>(null);
  readonly selectedPrizeId = signal('');
  readonly pageSettings = { pageSize: 20, pageSizes: [10, 20, 50] };
  readonly menuSections = [
    { id: 'raffle', label: 'Raffle' },
    { id: 'sales', label: 'Sales' },
    { id: 'activity', label: 'Orders' },
  ] as const;

  private readonly baseMenu: readonly RaffleMenuItem[] = [
    {
      id: 'raffles',
      label: 'Raffles',
      icon: PLATFORM_ICONS.rafflesDrawing,
      route: ['/raffle'],
      section: 'raffle',
    },
    {
      id: 'packages',
      label: 'Sponsorships',
      icon: '/assets/images/new-ui-image/sponsorship.png',
      route: ['/raffle/packages'],
      section: 'raffle',
    },
    {
      id: 'promocodes',
      label: 'Promo Codes',
      icon: PLATFORM_ICONS.promoCodes,
      route: ['/raffle/promocodes'],
      section: 'sales',
    },
    {
      id: 'orders',
      label: 'Ticket',
      icon: PLATFORM_ICONS.orders,
      route: ['/raffle/orders'],
      section: 'activity',
    },
    {
      id: 'packageorders',
      label: 'Sponsorship Package',
      icon: '/assets/images/new-ui-image/sponsorship.png',
      route: ['/raffle/packageorders'],
      section: 'activity',
    },
  ];

  ngOnInit(): void {
    this.activeTab.set(this.tabFromRoute());
    this.selectedRaffleId.set(stringValue(this.route.snapshot.paramMap.get('raffleid')));
    this.loadRaffles();
    this.loadActiveTab();
  }

  packageEvents() {
    return filterPackageEvents(this.raffles(), 'raffle');
  }

  search(event: Event): void {
    searchGrid(event, this.activeTab() === 'promocodes' ? this.promoGrid : this.grid);
  }

  goToTab(item: RaffleMenuItem): void {
    void this.router.navigate(this.supportRoute(item.route as unknown[]));
  }

  activeLabel(): string {
    return this.menuItems().find((item) => item.id === this.activeTab())?.label ?? 'Raffles';
  }

  menuItems(): readonly RaffleMenuItem[] {
    const raffleId = this.selectedRaffleId();
    if (!raffleId) {
      return this.baseMenu;
    }
    return [
      this.baseMenu[0],
      {
        id: 'prizes',
        label: 'Raffle Prizes',
        icon: PLATFORM_ICONS.rafflePrizes,
        route: ['/raffle', raffleId, 'prizes'],
        section: 'raffle',
      },
      {
        id: 'drawing',
        label: 'Raffle Drawing',
        icon: PLATFORM_ICONS.raffleDrawing,
        route: ['/raffle/drawing', raffleId],
        section: 'raffle',
      },
      {
        id: 'winners',
        label: 'Raffle Winners',
        icon: PLATFORM_ICONS.raffleWinners,
        route: ['/raffle/winners', raffleId],
        section: 'activity',
      },
      ...this.baseMenu.slice(1),
    ];
  }

  visibleMenuSections(): readonly (typeof this.menuSections)[number][] {
    return visibleMenuSections(this.menuSections, this.menuItems());
  }

  raffleItemsForSection(section: RaffleMenuItem['section']): readonly RaffleMenuItem[] {
    return this.menuItems().filter((item) => item.section === section);
  }

  showRafflePageLink(): boolean {
    return this.raffles().some((raffle) => raffle.open === true || Boolean(raffle.qrcode_id));
  }

  organizationRaffleUrl(): string {
    return `${appEnvironment.campaignSiteUrl}/raffle?organizationid=${encodeURIComponent(this.organizationId())}`;
  }

  raffleId(raffle: RaffleRecord): string {
    return stringValue(raffle.event_id ?? raffle.raffle_id ?? raffle.id);
  }

  prizeId(prize: RafflePrize): string {
    return stringValue(prize.raffle_prize_id ?? prize.prize_id ?? prize.id);
  }

  winnerId(winner: RaffleWinner): string {
    return stringValue(winner.raffle_drawing_id ?? winner.drawing_id ?? winner.id);
  }

  promoCodeId(promoCode: RafflePromoCode): string {
    return stringValue(promoCode.promo_code_id ?? promoCode.id);
  }

  imageUrl(record: RaffleRecord | RafflePrize): string {
    return stringValue(record.image_url ?? record.image_uri ?? record.image);
  }

  selectPrize(prize: RafflePrize): void {
    if (!this.wheelSpinning() && !this.drawing() && Number(prize.available_quantity) > 0)
      this.selectedPrizeId.set(this.prizeId(prize));
  }

  startWheel(): void {
    if (this.drawing() || this.wheelSpinning()) return;
    const raffle = this.raffles().find(
      (raffle) => this.raffleId(raffle) === this.selectedRaffleId(),
    );
    const prize = this.prizes().find((prize) => this.prizeId(prize) === this.selectedPrizeId());
    const drawingTime = raffle?.drawing_datetime ?? '';
    const utcDrawingTime =
      /^\d{4}-\d{2}-\d{2}T/.test(drawingTime) && !/(Z|[+-]\d{2}:?\d{2})$/i.test(drawingTime)
        ? drawingTime + 'Z'
        : drawingTime;
    const date = new Date(utcDrawingTime).getTime();
    if (!raffle) {
      this.setStatus('error', 'Raffle details are unavailable. Reload the page and try again.');
      return;
    }
    if (!this.prizes().some((item) => Number(item.available_quantity) > 0)) {
      this.setStatus('error', 'No prizes are available for drawing. Add an available raffle prize first.');
      return;
    }
    if (!prize || !(Number(prize.available_quantity) > 0)) {
      this.setStatus('error', 'Select an available raffle prize before starting the wheel.');
      return;
    }
    if (!Number.isFinite(date)) {
      this.setStatus('error', 'Set a valid Draw Date Time in Raffle Information before starting the wheel.');
      return;
    }
    if (date > Date.now()) {
      this.setStatus('error', 'The raffle drawing time has not been reached. Start the wheel at or after the Draw Date Time.');
      return;
    }
    this.lastWinner.set(null);
    this.wheelSpinning.set(true);
    this.setStatus('info', 'Wheel started. Select Stop Wheel to draw the winning ticket.');
  }

  drawPrize(): void {
    if (!this.wheelSpinning() || this.drawing()) return;
    const organizationId = this.organizationId();
    const raffleId = this.selectedRaffleId();
    const prizeId = this.selectedPrizeId();
    if (!organizationId || !raffleId || !prizeId) {
      this.setStatus('error', 'Select a raffle prize to draw.');
      return;
    }
    this.drawing.set(true);
    this.raffleService
      .drawRafflePrize(
        organizationId,
        raffleId,
        prizeId,
        this.sessions.session()?.accountType.toLowerCase() === 'staff'
          ? { owner_account_id: organizationId }
          : {},
      )
      .pipe(
        finalize(() => {
          this.drawing.set(false);
          this.wheelSpinning.set(false);
        }),
      )
      .subscribe({
        next: (response) => {
          const winner = objectFromApi<RaffleWinner>(response, 'raffle_drawing');
          if (!winner.raffle_drawing_id || !winner.ticket_number) {
            this.selectedPrizeId.set('');
            this.loadPrizes(raffleId);
            this.loadWinners(raffleId);
            this.setStatus(
              'error',
              'The drawing response was incomplete. Check Winner History before drawing again.',
            );
            return;
          }
          this.lastWinner.set(winner as RaffleWinner);
          this.selectedPrizeId.set('');
          this.loadPrizes(raffleId);
          this.setStatus('success', 'Raffle prize drawing completed.');
          this.loadWinners(raffleId);
        },
        error: (error: unknown) =>
          this.setStatus('error', errorMessage(error, 'Unable to draw raffle prize.')),
      });
  }

  async deleteRaffle(raffle: RaffleRecord): Promise<void> {
    const organizationId = this.organizationId();
    const raffleId = this.raffleId(raffle);
    if (!organizationId || !raffleId) return;
    const session = this.sessions.session();
    await deleteRecord({
      message: 'Delete this raffle?',
      request: () => this.raffleService.deleteOrganizationRaffle(organizationId, raffleId),
      status: (type, message) => {
        if (type === 'success') this.successMessage.set(message);
        this.setStatus(type, message);
      },
      reload: () => this.loadRaffles(),
      success: 'Raffle deleted successfully.',
      failure: 'Unable to delete raffle.',
      useValidationErrorMessage: true,
      current: () => session === this.sessions.session(),
    });
  }

  async deletePrize(prize: RafflePrize): Promise<void> {
    const organizationId = this.organizationId();
    const raffleId = this.selectedRaffleId();
    const prizeId = this.prizeId(prize);
    if (!organizationId || !raffleId || !prizeId) return;
    const session = this.sessions.session();
    await deleteRecord({
      message: 'Delete this raffle prize?',
      request: () =>
        this.raffleService.deleteOrganizationRafflePrize(organizationId, raffleId, prizeId),
      status: (type, message) => this.setStatus(type, message),
      reload: () => this.loadPrizes(raffleId),
      success: 'Raffle prize deleted successfully.',
      failure: 'Unable to delete raffle prize.',
      useValidationErrorMessage: true,
      current: () => session === this.sessions.session(),
    });
  }

  async deletePromoCode(promoCode: RafflePromoCode): Promise<void> {
    const organizationId = this.organizationId();
    const promoCodeId = this.promoCodeId(promoCode);
    if (!organizationId || !promoCodeId) return;
    const session = this.sessions.session();
    await deleteRecord({
      message: 'Delete this promo code?',
      request: () => this.raffleService.deleteOrganizationPromoCode(organizationId, promoCodeId),
      status: (type, message) => this.setStatus(type, message),
      reload: () => this.loadPromoCodes(),
      success: 'Promo code deleted successfully.',
      failure: 'Unable to delete promo code.',
      useValidationErrorMessage: true,
      current: () => session === this.sessions.session(),
    });
  }

  private loadActiveTab(): void {
    const raffleId = this.selectedRaffleId();
    if (this.activeTab() === 'prizes' || this.activeTab() === 'drawing') {
      if (raffleId) {
        this.loadPrizes(raffleId);
      }
    } else if (this.activeTab() === 'winners') {
      if (raffleId) {
        this.loadWinners(raffleId);
      }
    } else if (this.activeTab() === 'promocodes') {
      this.loadPromoCodes();
    } else if (this.activeTab() === 'orders') {
      this.loadOrders();
    }
  }

  private loadRaffles(): void {
    const organizationId = this.organizationId();
    if (!organizationId) {
      this.setStatus('error', 'No organization context is available.');
      return;
    }
    this.setStatus('info', 'Loading raffles...');
    loadRecords({
      request: () =>
        forkJoin({
          raffles: this.raffleService.getOrganizationRaffles(organizationId),
          profile: this.profiles.getProfile(organizationId).pipe(catchError(() => of(null))),
        }),
      rows: this.raffles,
      map: (response) => {
        const result = response as {
          raffles: unknown;
          profile: Record<string, unknown> | null;
        };
        const timeZone = result.profile ? organizationTimeZone(result.profile) : null;
        this.timeZone.set(timeZone);
        return arrayFromApi<RaffleRecord>(result.raffles, 'raffleList', 'raffles', 'events').map(
          (raffle) => ({
            ...raffle,
            event_id: this.raffleId(raffle),
            event_datetime_str: timeZone
              ? formatEventTime(raffle.event_datetime, timeZone)
              : 'Time zone required',
            drawing_datetime_str: timeZone
              ? formatEventTime(raffle.drawing_datetime, timeZone)
              : 'Time zone required',
          }),
        );
      },
      status: (type, message) => this.setStatus(type, message),
      message: () =>
        !this.timeZone()
          ? 'Organization time zone is unavailable. Configure it to display raffle start and end times.'
          : this.raffles().length || this.activeTab() !== 'raffles'
            ? ''
            : 'No records to display',
      failure: 'Unable to load raffles.',
      current: () => organizationId === this.organizationId(),
    });
  }

  private loadPrizes(raffleId: string): void {
    const organizationId = this.organizationId();
    loadRecords({
      request: () => this.raffleService.getOrganizationRafflePrizes(organizationId, raffleId),
      rows: this.prizes,
      map: (response) =>
        arrayFromApi<RafflePrize>(response, 'rafflePrizeList', 'prizes', 'rafflePrizes'),
      status: (type, message) => this.setStatus(type, message),
      message: () => (this.prizes().length ? '' : 'No records to display'),
      failure: 'Unable to load raffle prizes.',
      current: () => organizationId === this.organizationId(),
    });
  }

  private loadWinners(raffleId: string): void {
    const organizationId = this.organizationId();
    loadRecords({
      request: () => this.raffleService.getOrganizationRaffleWinners(organizationId, raffleId),
      rows: this.winners,
      map: (response) =>
        arrayFromApi<RaffleWinner>(response, 'winnersList', 'winners', 'drawings').map(
          (winner) => ({
            ...winner,
            winnerName: [
              winner.winner_contact_info?.first_name,
              winner.winner_contact_info?.last_name,
            ]
              .filter(Boolean)
              .join(' '),
            email: winner.winner_contact_info?.email,
          }),
        ),
      status: (type, message) => this.setStatus(type, message),
      message: () => (this.winners().length ? '' : 'No records to display'),
      failure: 'Unable to load raffle winners.',
      current: () => organizationId === this.organizationId(),
    });
  }

  private loadPromoCodes(): void {
    const organizationId = this.organizationId();
    loadRecords({
      request: () => this.raffleService.getOrganizationPromoCodes(organizationId),
      rows: this.promoCodes,
      map: (response) => promoCodeRows<RafflePromoCode>(response, 'raffle'),
      status: (type, message) => this.setStatus(type, message),
      message: () => (this.promoCodes().length ? '' : 'No records to display'),
      failure: 'Unable to load promo codes.',
      current: () => organizationId === this.organizationId(),
    });
  }

  private loadOrders(): void {
    const organizationId = this.organizationId();
    loadRecords({
      request: () => this.raffleService.getOrganizationRaffleOrders(organizationId),
      rows: this.orders,
      map: (response) => arrayFromApi<RaffleOrder>(response, 'orderList', 'raffleOrders', 'orders'),
      status: (type, message) => this.setStatus(type, message),
      message: () => (this.orders().length ? '' : 'No records to display'),
      failure: 'Unable to load raffle orders.',
      current: () => organizationId === this.organizationId(),
    });
  }

  private tabFromRoute(): RaffleTab {
    return routeTab(
      this.route.snapshot.data['raffleTab'],
      ['packages', 'packageorders', 'prizes', 'drawing', 'winners', 'promocodes', 'orders'],
      'raffles',
    );
  }

  private organizationId(): string {
    const session = this.sessions.session();
    return stringValue((this.supportContext?.value.organization.organization_id ?? organizationIdFor(session)));
  }

  private navigationSuccessMessage(): string {
    const state = this.router.currentNavigation()?.extras.state ?? history.state;
    if (state?.raffleSaveResult === 'created') return 'Raffle saved successfully.';
    if (state?.raffleSaveResult === 'updated') return 'Raffle updated successfully.';
    if (state?.rafflePrizeSaveResult === 'created') return 'Raffle prize saved successfully.';
    if (state?.rafflePrizeSaveResult === 'updated') return 'Raffle prize updated successfully.';
    return '';
  }

  private setStatus(type: 'info' | 'error' | 'success', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
  }
}
