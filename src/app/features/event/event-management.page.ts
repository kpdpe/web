import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import { SaveNoticeService } from '../../shared/ui/save-notice.service';
import { EventSupportNavigationComponent } from './event-support-navigation.component';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { eventSupportNavigation } from '../../core/auth/event-support-navigation';
import { routeTab } from '../../shared/ui/route-tab';
import { promoCodeRows } from '../../shared/promo-codes/promo-code-list';
import { loadRecords } from '../../shared/ui/load-records';
import { deleteRecord } from '../../shared/ui/delete-record';
import { visibleMenuSections } from '../../shared/layout/menu-sections';
import { searchGrid } from '../../shared/search/grid-search';
import { stringValue, trimmedStringValue } from '../../shared/forms/value-conversion';
import { eventAttributeNameKey } from './event-attribute-options';
import { PromoCodeGridComponent } from '../../shared/promo-code-grid/promo-code-grid.component';
import { SponsorshipOrdersComponent } from '../../shared/sponsorship/sponsorship-orders.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { eventDateSortValue } from './event-date-sort';
import { findEventForPublicPage, eventPublicPageUrl } from './event-public-page-link';
import { formatEventTime, organizationTimeZone } from './event-time-zone';
import { MyAccountService } from '../my-account/my-account.service';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';

import { EventWorkspaceBannerComponent } from './event-workspace-banner.component';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { formatOrderAdditionalInfo } from './order-additional-info';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';

import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { NgClass } from '@angular/common';
import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { catchError, forkJoin, map, of } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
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
  EventAttribute,
  EventOrder,
  EventPriceCategory,
  EventPromoCode,
  EventRecord,
  EventService,
  EventTicketType,
} from './event.service';

type EventTab =
  | 'events'
  | 'attributes'
  | 'pricecategory'
  | 'promocodes'
  | 'orders'
  | 'tickettypes'
  | 'sponsorshiporders';

interface EventMenuItem {
  readonly id: EventTab;
  readonly label: string;
  readonly icon: string;
  readonly route: readonly unknown[];
  readonly section: 'event' | 'ticketing' | 'activity';
}

@Component({
  styleUrl: './event-management.page.css',
  selector: 'app-event-management-page',
  imports: [NonprofitDatePipe, EventSupportNavigationComponent, CampaignSupportBannerComponent,
    PromoCodeGridComponent,
    SponsorshipOrdersComponent,
    EventWorkspaceBannerComponent,
    DialogModule,
    AccountWorkspaceHeaderComponent,
    TextBoxModule,
    ButtonModule,
    GridModule,
    NgClass,
    RouterLink,
    TabSectionHeadingComponent,
  ],
  providers: [ScreenZones, PageService, SearchService, SortService],
  templateUrl: './event-management.page.html',
})
export class EventManagementPage implements OnInit {
  readonly eventRoute = eventSupportNavigation();
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly compareGridDates = compareGridDates;
  @ViewChild('grid') private readonly grid?: GridComponent;
  @ViewChild(PromoCodeGridComponent) private promoGrid?: PromoCodeGridComponent;

  private readonly sessions = inject(AuthSessionService);
  private readonly eventService = inject(EventService);
  private readonly accounts = inject(MyAccountService);
  readonly timeZone = signal('America/Los_Angeles');
  readonly timeZoneWarning = signal('');
  readonly formatEventTime = formatEventTime;
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly activeTab = signal<EventTab>('events');
  private readonly saveNotice = inject(SaveNoticeService);
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly events = signal<readonly EventRecord[]>([]);
  readonly attributes = signal<readonly EventAttribute[]>([]);
  readonly ticketTypes = signal<readonly (EventTicketType & { availableText?: string })[]>([]);
  readonly priceCategories = signal<readonly EventPriceCategory[]>([]);
  readonly promoCodes = signal<readonly (EventPromoCode & { activeText?: string })[]>([]);
  readonly showAdditionalInfo = signal(false);
  readonly additionalInfo = signal<{ label: string; value: string }[]>([]);
  readonly formatAdditionalInfo = formatOrderAdditionalInfo;
  readonly orders = signal<readonly EventOrder[]>([]);
  readonly selectedEventId = signal('');
  readonly eventSortSettings = {
    columns: [{ field: 'eventDateSort', direction: 'Descending' as const }],
  };
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
  readonly menuSections = [
    { id: 'event', label: 'Event' },
    { id: 'ticketing', label: 'Ticketing' },
    { id: 'activity', label: 'Order' },
  ] as const;
  private readonly eventMenu: readonly EventMenuItem[] = [
    {
      id: 'events',
      label: 'Events',
      icon: PLATFORM_ICONS.events,
      route: ['/event'],
      section: 'event',
    },
    {
      id: 'attributes',
      label: 'Attributes',
      icon: PLATFORM_ICONS.attributes,
      route: ['/event/attributes'],
      section: 'ticketing',
    },
    {
      id: 'pricecategory',
      label: 'Price Categories',
      icon: PLATFORM_ICONS.priceCategories,
      route: ['/event/pricecategory'],
      section: 'ticketing',
    },
    {
      id: 'promocodes',
      label: 'Promo Codes',
      icon: PLATFORM_ICONS.promoCodes,
      route: ['/event/promocodes'],
      section: 'ticketing',
    },
    {
      id: 'orders',
      label: 'Event Ticket',
      icon: PLATFORM_ICONS.eventTicket,
      route: ['/event/orders'],
      section: 'activity',
    },
    {
      id: 'sponsorshiporders',
      label: 'Sponsorship Package',
      icon: PLATFORM_ICONS.package,
      route: ['/event/sponsorshiporders'],
      section: 'activity',
    },
  ];

  ngOnInit(): void {
    const session = this.sessions.session();
    if (session && !this.supportContext)
      this.accounts.getProfile(session).subscribe({
        next: (profile) => {
          const zone = organizationTimeZone(profile);
          this.timeZone.set(zone || 'America/Los_Angeles');
          this.timeZoneWarning.set(
            zone ? '' : 'Organization time zone is unavailable. Times are shown in Pacific time.',
          );
        },
        error: () =>
          this.timeZoneWarning.set(
            'Organization time zone could not be loaded. Times are shown in Pacific time.',
          ),
      });
    this.activeTab.set(this.tabFromRoute());
    this.selectedEventId.set(stringValue(this.route.snapshot.paramMap.get('eventid')));
    this.loadEvents();
    this.loadActiveTab();
  }

  search(event: Event): void {
    searchGrid(event, this.activeTab() === 'promocodes' ? this.promoGrid : this.grid);
  }

  goToTab(item: EventMenuItem): void {
    void this.router.navigate(this.eventRoute(item.route as unknown[]));
  }

  activeLabel(): string {
    return this.menuItems().find((item) => item.id === this.activeTab())?.label ?? 'Events';
  }

  menuItems(): readonly EventMenuItem[] {
    const eventId = this.selectedEventId();
    if (!eventId) {
      return this.eventMenu;
    }
    return [
      this.eventMenu[0],
      {
        id: 'tickettypes',
        label: 'Ticket Types',
        icon: PLATFORM_ICONS.ticketTypes,
        route: ['/event', eventId, 'tickettypes'],
        section: 'ticketing',
      },
      ...this.eventMenu.slice(1),
    ];
  }

  visibleMenuSections(): readonly (typeof this.menuSections)[number][] {
    return visibleMenuSections(this.menuSections, this.menuItems());
  }

  eventItemsForSection(section: EventMenuItem['section']): readonly EventMenuItem[] {
    return this.menuItems().filter((item) => item.section === section);
  }

  addTicketType(): void {
    const eventId = this.selectedEventId() || this.eventId(this.events()[0]);
    if (!eventId) {
      this.setStatus('error', 'Create an event before adding ticket types.');
      return;
    }
    void this.router.navigate(this.eventRoute(['/event', eventId, 'tickettypes', 'add']));
  }

  showEventPageLink(): boolean {
    return Boolean(findEventForPublicPage(this.events(), this.selectedEventId()));
  }

  organizationEventUrl(): string {
    const event = findEventForPublicPage(this.events(), this.selectedEventId());
    if (!event) return '';

    return eventPublicPageUrl(
      appEnvironment.campaignSiteUrl,
      this.organizationId(),
      this.eventId(event),
    );
  }

  eventId(event: EventRecord | EventTicketType): string {
    return stringValue(
      (event as EventRecord).event_id ?? (event as EventTicketType).ticket_event_id ?? event.id,
    );
  }

  attributeId(attribute: EventAttribute): string {
    return stringValue(attribute.ticket_attribute_id ?? attribute.id);
  }

  ticketTypeId(ticketType: EventTicketType): string {
    return stringValue(ticketType.ticket_type_id ?? ticketType.id);
  }

  priceCategoryId(category: EventPriceCategory): string {
    return stringValue(category.price_category_id ?? category.id);
  }

  promoCodeId(promoCode: EventPromoCode): string {
    return stringValue(promoCode.promo_code_id ?? promoCode.id);
  }

  orderId(order: EventOrder): string {
    return stringValue(order.ticket_order_id ?? order.order_id ?? order.id);
  }

  async deleteEvent(event: EventRecord): Promise<void> {
    const eventId = this.eventId(event);
    if (!eventId) return;
    const session = this.sessions.session();
    await deleteRecord({
      message: 'Delete this event?',
      request: () => this.eventService.deleteOrganizationEvent(eventId),
      status: (type, message) => this.setStatus(type, message),
      reload: () => this.loadEvents(),
      success: 'Event deleted successfully.',
      failure: 'Unable to delete event.',
      current: () => session === this.sessions.session(),
    });
  }

  async deleteAttribute(attribute: EventAttribute): Promise<void> {
    const organizationId = this.organizationId();
    const attributeId = this.attributeId(attribute);
    if (!organizationId || !attributeId) return;
    const session = this.sessions.session();
    await deleteRecord({
      message: 'Delete this event attribute?',
      request: () =>
        this.eventService.deleteOrganizationEventAttribute(organizationId, attributeId),
      status: (type, message) => this.setStatus(type, message),
      reload: () => this.loadAttributes(),
      success: 'Event attribute deleted successfully.',
      failure: 'Unable to delete event attribute.',
      current: () => session === this.sessions.session(),
    });
  }

  async deleteTicketType(ticketType: EventTicketType): Promise<void> {
    const eventId = this.selectedEventId() || stringValue(ticketType.ticket_event_id);
    const ticketTypeId = this.ticketTypeId(ticketType);
    if (!eventId || !ticketTypeId) return;
    const session = this.sessions.session();
    await deleteRecord({
      message: 'Delete this ticket type?',
      request: () => this.eventService.deleteOrganizationEventTicketType(eventId, ticketTypeId),
      status: (type, message) => this.setStatus(type, message),
      reload: () => this.loadTicketTypes(eventId),
      success: 'Ticket type deleted successfully.',
      failure: 'Unable to delete ticket type.',
      current: () => session === this.sessions.session(),
    });
  }

  async deletePriceCategory(category: EventPriceCategory): Promise<void> {
    const organizationId = this.organizationId();
    const categoryId = this.priceCategoryId(category);
    if (!organizationId || !categoryId) return;
    const session = this.sessions.session();
    await deleteRecord({
      message: 'Delete this event price category?',
      request: () =>
        this.eventService.deleteOrganizationEventPriceCategory(organizationId, categoryId),
      status: (type, message) => this.setStatus(type, message),
      reload: () => this.loadPriceCategories(),
      success: 'Event price category deleted successfully.',
      failure: 'Unable to delete event price category.',
      current: () => session === this.sessions.session(),
    });
  }

  async deletePromoCode(promoCode: EventPromoCode): Promise<void> {
    const organizationId = this.organizationId();
    const promoCodeId = this.promoCodeId(promoCode);
    if (!organizationId || !promoCodeId) return;
    const session = this.sessions.session();
    await deleteRecord({
      message: 'Delete this promo code?',
      request: () => this.eventService.deleteOrganizationPromoCode(organizationId, promoCodeId),
      status: (type, message) => this.setStatus(type, message),
      reload: () => this.loadPromoCodes(),
      success: 'Promo code deleted successfully.',
      failure: 'Unable to delete promo code.',
      current: () => session === this.sessions.session(),
    });
  }

  private loadActiveTab(): void {
    if (this.activeTab() === 'attributes') {
      this.loadAttributes();
    } else if (this.activeTab() === 'pricecategory') {
      this.loadPriceCategories();
    } else if (this.activeTab() === 'promocodes') {
      this.loadPromoCodes();
    } else if (this.activeTab() === 'orders') {
      this.loadOrders();
    } else if (this.activeTab() === 'tickettypes') {
      const eventId = this.selectedEventId();
      if (eventId) {
        this.loadTicketTypes(eventId);
      }
    }
  }

  private loadEvents(): void {
    const organizationId = this.organizationId();
    if (!organizationId) {
      this.setStatus('error', 'No organization context is available.');
      return;
    }
    if (this.activeTab() === 'events') {
      this.setStatus('info', 'Loading events...');
    }
    this.eventService.getOrganizationEvents(organizationId).subscribe({
      next: (response) => {
        if (response && typeof response === 'object' && 'errorType' in response) {
          this.setStatus(
            'error',
            'Unable to load events. The events service returned an error. Please try again later.',
          );
          return;
        }
        this.events.set(
          arrayFromApi<EventRecord>(response, 'eventList', 'events', 'tickets')
            .map((event) => ({
              ...event,
              eventDateSort: eventDateSortValue(event),
            }))
            .sort((a, b) => b.eventDateSort - a.eventDateSort),
        );
        this.setStatus(
          'info',
          this.events().length || this.activeTab() !== 'events' ? '' : 'No records to display',
        );
      },
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to load events.')),
    });
  }

  private loadAttributes(): void {
    const organizationId = this.organizationId();
    this.setStatus('info', 'Loading event attributes...');
    loadRecords({
      request: () => this.eventService.getOrganizationEventAttributes(organizationId),
      rows: this.attributes,
      map: (response) =>
        arrayFromApi<EventAttribute>(response, 'attributesList', 'ticketAttributes', 'attributes'),
      status: (type, message) => this.setStatus(type, message),
      message: () => (this.attributes().length ? '' : 'No records to display'),
      failure: 'Unable to load event attributes.',
      current: () => organizationId === this.organizationId(),
    });
  }

  private loadTicketTypes(eventId: string): void {
    this.setStatus('info', 'Loading ticket types...');
    const organizationId = this.organizationId();
    const attributes$ = this.attributes().length
      ? of(this.attributes())
      : organizationId
        ? this.eventService.getOrganizationEventAttributes(organizationId).pipe(
          map((response) =>
            arrayFromApi<EventAttribute>(
              response,
              'attributesList',
              'ticketAttributes',
              'attributes',
            ),
          ),
          catchError(() => of([] as readonly EventAttribute[])),
        )
        : of([] as readonly EventAttribute[]);

    loadRecords({
      request: () =>
        forkJoin({
          ticketTypes: this.eventService.getOrganizationEventTicketTypes(eventId),
          attributes: attributes$,
        }),
      rows: this.ticketTypes,
      map: (response: unknown) => {
        const { ticketTypes, attributes } = response as {
          ticketTypes: unknown;
          attributes: readonly EventAttribute[];
        };
        if (attributes.length && !this.attributes().length) {
          this.attributes.set(attributes);
        }
        return arrayFromApi<EventTicketType>(
          ticketTypes,
          'ticketTypesList',
          'tickettypes',
          'ticketTypes',
        ).map((ticketType) => {
          const attributeId = trimmedStringValue(
            ticketType.ticket_attribute_id ?? ticketType.ticket_attribute?.ticket_attribute_id,
          );
          const matchedById = attributeId
            ? attributes.find(
              (attribute) =>
                trimmedStringValue(attribute.ticket_attribute_id ?? attribute.id) === attributeId,
            )
            : undefined;
          const admissionFormat = trimmedStringValue(ticketType.admission_format);
          const name =
            trimmedStringValue(ticketType.name) ||
            trimmedStringValue(ticketType.ticket_attribute?.name) ||
            trimmedStringValue(matchedById?.name) ||
            admissionFormat ||
            (attributeId === '00000000-0000-0000-0000-000000000000' ? 'General Admission' : '');
          const matchedByName =
            !matchedById && name
              ? attributes.find(
                (attribute) =>
                  trimmedStringValue(attribute.name) &&
                  eventAttributeNameKey(trimmedStringValue(attribute.name)) ===
                  eventAttributeNameKey(name),
              )
              : undefined;
          const matchedAttribute = matchedById ?? matchedByName;
          const description =
            trimmedStringValue(ticketType.description) ||
            trimmedStringValue(ticketType.ticket_attribute?.description) ||
            trimmedStringValue(matchedAttribute?.description) || (name === 'General Admission' ? name : '');
          return {
            ...ticketType,
            name,
            description,
            availableText: ticketType.available ? 'Active' : 'Inactive',
          };
        });
      },
      status: (type, message) => this.setStatus(type, message),
      message: () => (this.ticketTypes().length ? '' : 'No records to display'),
      failure: 'Unable to load ticket types.',
    });
  }

  private loadPriceCategories(): void {
    const organizationId = this.organizationId();
    this.setStatus('info', 'Loading price categories...');
    loadRecords({
      request: () => this.eventService.getOrganizationEventPriceCategories(organizationId),
      rows: this.priceCategories,
      map: (response) =>
        arrayFromApi<EventPriceCategory>(
          response,
          'priceCategoriesList',
          'pricecategories',
          'ticketcategories',
        ),
      status: (type, message) => this.setStatus(type, message),
      message: () => (this.priceCategories().length ? '' : 'No records to display'),
      failure: 'Unable to load price categories.',
      current: () => organizationId === this.organizationId(),
    });
  }

  private loadPromoCodes(): void {
    const organizationId = this.organizationId();
    this.setStatus('info', 'Loading promo codes...');
    loadRecords({
      request: () => this.eventService.getOrganizationPromoCodes(organizationId),
      rows: this.promoCodes,
      map: (response) => promoCodeRows<EventPromoCode>(response, 'event'),
      status: (type, message) => this.setStatus(type, message),
      message: () => (this.promoCodes().length ? '' : 'No records to display'),
      failure: 'Unable to load promo codes.',
      current: () => organizationId === this.organizationId(),
    });
  }

  private loadOrders(): void {
    const organizationId = this.organizationId();
    this.setStatus('info', 'Loading event orders...');
    loadRecords({
      request: () => this.eventService.getOrganizationEventOrders(organizationId),
      rows: this.orders,
      map: (response) => arrayFromApi<EventOrder>(response, 'orderList', 'ticketOrders', 'orders'),
      status: (type, message) => this.setStatus(type, message),
      message: () => (this.orders().length ? '' : 'No records to display'),
      failure: 'Unable to load event orders.',
      current: () => organizationId === this.organizationId(),
    });
  }

  private tabFromRoute(): EventTab {
    return routeTab(
      this.route.snapshot.data['eventTab'],
      ['sponsorshiporders', 'attributes', 'pricecategory', 'promocodes', 'orders', 'tickettypes'],
      'events',
    );
  }

  private organizationId(): string {
    const session = this.sessions.session();
    return this.supportContext?.value.organization.organization_id ?? stringValue(organizationIdFor(session));
  }

  private setStatus(type: 'info' | 'error' | 'success', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
    this.saveNotice.show(type, message);
  }

  priceText(ticketType: EventTicketType): string {
    const categories = ticketType.price_categories ?? [];
    if (ticketType.has_price_categories && categories.length) {
      return categories
        .map((category) => `${category.name ?? ''} ($${Number(category.price ?? 0).toFixed(2)})`)
        .join(', ');
    }
    return `$${Number(ticketType.price ?? 0).toFixed(2)}`;
  }
}

function errorMessage(error: unknown, fallback: string): string {
  if (typeof error === 'object' && error !== null) {
    const record = error as Record<string, unknown>;
    const nested = record['error'];
    if (
      typeof nested === 'object' &&
      nested !== null &&
      (nested as Record<string, unknown>)['message']
    ) {
      return stringValue((nested as Record<string, unknown>)['message']);
    }
    if (record['message']) {
      return stringValue(record['message']);
    }
  }
  return fallback;
}
