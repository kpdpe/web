import { SponsorshipService } from '../sponsorship.service';
import { filterPackageEvents } from '../package-event-filter';
import { EventWorkspaceBannerComponent } from '../../../features/event/event-workspace-banner.component';
import { EventOrderNavigationComponent } from '../../../features/event/event-order-navigation.component';
import { organizationIdFor } from '../../../core/auth/auth-session.service';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AccountWorkspaceHeaderComponent } from '../../layout/account-workspace-header.component';
import { AuthSessionService } from '../../../core/auth/auth-session.service';
import { EventRecord, EventService, arrayFromApi, objectFromApi } from '../../../features/event/event.service';
import { SponsorshipPackagesComponent } from '../sponsorship-packages.component';
import { AuctionRecord, AuctionService } from '../../../features/auction/auction.service';
import { RaffleRecord, RaffleService } from '../../../features/raffle/raffle.service';
@Component({
  styleUrl: './sponsorship-packages.page.css',
  selector: 'app-sponsorship-packages-page',
  imports: [
    EventWorkspaceBannerComponent,
    EventOrderNavigationComponent,
    AccountWorkspaceHeaderComponent,
    SponsorshipPackagesComponent,
    RouterLink,
    DropDownListModule,
    ButtonModule,
  ],
  templateUrl: './sponsorship-packages.page.html',
})
export class SponsorshipPackagesPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly eventService = inject(EventService);
  private readonly auctionService = inject(AuctionService);
  private readonly raffleService = inject(RaffleService);
  private readonly sponsorship = inject(SponsorshipService);
  private readonly sessions = inject(AuthSessionService);
  readonly eventId = signal(
    this.route.snapshot.queryParamMap.get('eventid') ||
      this.route.snapshot.queryParamMap.get('event_id') ||
      '',
  );
  readonly events = signal<EventRecord[]>([]);
  readonly error = signal('');
  readonly packageId = this.route.snapshot.paramMap.get('package_id') || '';
  readonly initialAdd = this.route.snapshot.routeConfig?.path?.endsWith('/add') === true;
  moduleType: 'event' | 'auction' | 'raffle' = 'event';
  constructor() {
    this.moduleType = this.getModuleType();

    const session = this.sessions.session();
    const org = organizationIdFor(session);
    if (!org) {
      this.error.set('No organization context is available.');
      return;
    }
    this.loadModuleItems(org);
    const packageId = this.route.snapshot.paramMap.get('package_id');

    if (packageId) {
      this.sponsorship.getOrganizationSponsorshipPackage(org, packageId).subscribe({
        next: (r) => {
          const pkg = objectFromApi<{ event_id: string }>(r, 'sponsorship_package');

          if (pkg.event_id) {
            this.eventId.set(pkg.event_id);
          }
        },
        error: () => this.error.set('Unable to load sponsorship package.'),
      });
    }
  }
  private getModuleType(): 'event' | 'auction' | 'raffle' {
    const url = this.routerUrl();

    if (url.includes('/auction/')) {
      return 'auction';
    }

    if (url.includes('/raffle/')) {
      return 'raffle';
    }

    return 'event';
  }
  private routerUrl(): string {
    return this.router.url;
  }
  private loadModuleItems(org: string): void {
    if (this.moduleType === 'auction') {
      this.auctionService.getOrganizationAuctions(org).subscribe({
        next: (r) => {
          const items = arrayFromApi<AuctionRecord>(
            r,
            'auctions',
            'events',
            'items',
          );

          this.events.set(
            items.map(item => ({
              event_id: String(
                item.auction_id ??
                item.event_id ??
                item.id ??
                '',
              ),
              name: item.name ?? 'Untitled auction',
            })),
          );
        },
        error: () => this.error.set('Unable to load auctions.'),
      });

      return;
    }

    if (this.moduleType === 'raffle') {
      this.raffleService.getOrganizationRaffles(org).subscribe({
        next: (r) => {
          const items = arrayFromApi<RaffleRecord>(
            r,
            'raffles',
            'events',
            'items',
          );

          this.events.set(
            items.map(item => ({
              event_id: String(
                item.raffle_id ??
                item.event_id ??
                item.id ??
                '',
              ),
              name: item.name ?? 'Untitled raffle',
            })),
          );
        },
        error: () => this.error.set('Unable to load raffles.'),
      });

      return;
    }

    this.eventService.getOrganizationEvents(org).subscribe({
      next: (r) =>
        this.events.set(
          filterPackageEvents(
            arrayFromApi<EventRecord>(
              r,
              'events',
              'ticket_events',
            ),
            'event',
          ),
        ),
      error: () => this.error.set('Unable to load events.'),
    });
  }
  selectEvent(value: unknown): void {
    if (typeof value === 'string') this.eventId.set(value);
  }
  get sponsorshipRoute(): string {
    switch (this.moduleType) {
      case 'auction':
        return '/auction/sponsorshippackages';

      case 'raffle':
        return '/raffle/sponsorshippackages';

      default:
        return '/event/sponsorshippackages';
    }
  }
}
