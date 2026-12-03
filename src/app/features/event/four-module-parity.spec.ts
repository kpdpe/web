vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-calendars',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);

import { TestBed } from '@angular/core/testing';
import { of, Subject } from 'rxjs';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CampaignService } from '../campaign/campaign.service';
import { EventService } from './event.service';
import { EventTicketTypeEditPage } from './event-ticket-type-edit.page';
import { RaffleService } from '../raffle/raffle.service';
import { RafflePrizeEditPage } from '../raffle/raffle-prize-edit.page';
import { RaffleWinnerDetailPage } from '../raffle/raffle-winner-detail.page';
import { RaffleManagementPage } from '../raffle/raffle-management.page';
import { ClassService } from '../class/class.service';
import { ClassEditPage } from '../class/class-edit.page';
import { buildClassSchedule, monthlyRepeatOption } from '../class/class-schedule';

describe('Four-module source contract regressions', () => {
  const events = {
    saveOrganizationEventTicketType: vi.fn(),
    updateOrganizationEventTicketType: vi.fn(),
  };
  const raffles = {
    saveOrganizationRafflePrize: vi.fn(),
    updateOrganizationRafflePrize: vi.fn(),
    updateOrganizationRaffleWinner: vi.fn(),
    drawRafflePrize: vi.fn(),
    getOrganizationRafflePrizes: vi.fn(),
    getOrganizationRaffleWinners: vi.fn(),
  };
  const classes = {
    saveOrganizationClass: vi.fn(),
    updateOrganizationClass: vi.fn(),
    getOrganizationClassDetails: vi.fn(),
  };
  beforeEach(() => {
    vi.resetAllMocks();
    TestBed.configureTestingModule({
      providers: [
        {
          provide: AuthSessionService,
          useValue: {
            session: () => ({
              accountType: 'staff',
              accountId: 'staff',
              organizationId: 'organization',
            }),
          },
        },
        { provide: EventService, useValue: events },
        { provide: RaffleService, useValue: raffles },
        { provide: ClassService, useValue: classes },
        { provide: CampaignService, useValue: { getCampaigns: () => of([]) } },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({ classid: 'class' }),
              queryParamMap: convertToParamMap({}),
              data: {},
            },
          },
        },
        { provide: Router, useValue: { navigate: vi.fn() } },
      ],
    });
  });
  it('creates ticket_types, updates ticket_type, and retains category prices and staff owner', () => {
    const page = TestBed.runInInjectionContext(() => new EventTicketTypeEditPage());
    page.eventId = 'event';
    page.priceCategories.set([{ price_category_id: 'adult', name: 'Adult', price: 20 }]);
    page.ticketTypeForm.patchValue({
      ticket_attribute_id: 'attribute',
      max_capacity: 100,
      min_allowed: 1,
      max_allowed: 5,
      has_price_categories: true,
      price_categories: ['adult'],
    });
    page.setCategoryPrice('adult', 35);
    events.saveOrganizationEventTicketType.mockReturnValue(of({}));
    page.saveTicketType();
    expect(events.saveOrganizationEventTicketType).toHaveBeenCalledWith('event', {
      owner_account_id: 'organization',
      ticket_types: [
        expect.objectContaining({
          event_id: 'event',
          price: 0,
          require_additional_info: false,
          price_categories: [{ price_category_id: 'adult', name: 'Adult', price: 35 }],
        }),
      ],
    });
    page.ticketTypeId = 'ticket';
    events.updateOrganizationEventTicketType.mockReturnValue(of({}));
    page.saveTicketType();
    expect(events.updateOrganizationEventTicketType).toHaveBeenCalledWith('event', 'ticket', {
      owner_account_id: 'organization',
      ticket_type: expect.objectContaining({ ticket_type_id: 'ticket' }),
    });
  });
  it('nests raffle prize data, preserves identifiers, and blocks duplicate saves', () => {
    const page = TestBed.runInInjectionContext(() => new RafflePrizeEditPage());
    page.raffleId = 'raffle';
    page.prizeId = 'prize';
    page.previewUrl.set('/prize.png');
    page.prizeForm.patchValue({
      name: 'Prize',
      description: 'Description',
      quantity: 1,
      prize_value: 50,
    });
    const response = new Subject<unknown>();
    raffles.updateOrganizationRafflePrize.mockReturnValue(response);
    page.savePrize();
    page.savePrize();
    expect(raffles.updateOrganizationRafflePrize).toHaveBeenCalledTimes(1);
    expect(raffles.updateOrganizationRafflePrize).toHaveBeenCalledWith(
      'organization',
      'raffle',
      'prize',
      expect.objectContaining({
        owner_account_id: 'organization',
        raffle_prize: expect.objectContaining({ name: 'Prize', quantity: 1 }),
      }),
    );
    response.error(new Error('Failure'));
    expect(page.saving()).toBe(false);
    expect(page.prizeForm.controls.name.value).toBe('Prize');
  });
  it('requires at least one raffle prize', () => {
    const page = TestBed.runInInjectionContext(() => new RafflePrizeEditPage());
    page.prizeForm.controls.quantity.setValue(0);
    expect(page.prizeForm.controls.quantity.invalid).toBe(true);
  });
  it('saves the complete winner contract with original ticket and drawing IDs', () => {
    const page = TestBed.runInInjectionContext(() => new RaffleWinnerDetailPage());
    page.winner.set({
      event_id: 'raffle',
      raffle_prize_id: 'prize',
      raffle_drawing_id: 'drawing',
      raffle_ticket_id: 'ticket',
    });
    page.winnerForm.patchValue({
      first_name: 'Winner',
      email: 'winner@example.org',
      status: 'claimed',
    });
    raffles.updateOrganizationRaffleWinner.mockReturnValue(of({}));
    page.saveWinner();
    expect(raffles.updateOrganizationRaffleWinner).toHaveBeenCalledWith(
      'organization',
      'raffle',
      'prize',
      'drawing',
      {
        raffle_drawing: expect.objectContaining({
          raffle_ticket_id: 'ticket',
          status_state: 'claimed',
          winner_contact_info: expect.objectContaining({ email: 'winner@example.org' }),
        }),
      },
    );
  });
  it('starts without a draw API call and stops once with staff ownership', () => {
    const page = TestBed.runInInjectionContext(() => new RaffleManagementPage());
    page.selectedRaffleId.set('raffle');
    page.selectedPrizeId.set('prize');
    page.raffles.set([{ event_id: 'raffle', drawing_datetime: '2020-01-01T00:00:00Z' }]);
    page.prizes.set([{ raffle_prize_id: 'prize', available_quantity: 1 }]);
    page.startWheel();
    expect(raffles.drawRafflePrize).not.toHaveBeenCalled();
    expect(page.wheelSpinning()).toBe(true);
    const response = new Subject<unknown>();
    raffles.drawRafflePrize.mockReturnValue(response);
    page.drawPrize();
    page.drawPrize();
    expect(raffles.drawRafflePrize).toHaveBeenCalledTimes(1);
    expect(raffles.drawRafflePrize).toHaveBeenCalledWith('organization', 'raffle', 'prize', {
      owner_account_id: 'organization',
    });
    response.error(new Error('Failed'));
    expect(page.drawing()).toBe(false);
    expect(page.wheelSpinning()).toBe(false);
  });
  it('round trips a Class schedule and source registration flags without erasing transport configuration', () => {
    const page = TestBed.runInInjectionContext(() => new ClassEditPage());
    classes.getOrganizationClassDetails.mockReturnValue(
      of({
        name: 'Class',
        campaign_id: 'campaign-qr',
        description: 'Description',
        max_capacity: 10,
        price: 5,
        start_date: '2030-01-01T00:00:00Z',
        end_date: '2030-01-01T00:00:00Z',
        schedule: { frequency: 'monthly', interval: 2, by_month_day: [-1] },
        require_additional_info: true,
        require_transportation_service: true,
        transportation_service_ids: ['transport'],
      }),
    );
    page.ngOnInit();
    classes.updateOrganizationClass.mockReturnValue(of({}));
    page.saveClass();
    expect(classes.updateOrganizationClass).toHaveBeenCalledWith(
      'organization',
      'class',
      expect.objectContaining({
        class_id: 'class',
        owner_account_id: 'organization',
        class: expect.objectContaining({
          campaign_id: 'campaign-qr',
          schedule: expect.objectContaining({
            frequency: 'monthly',
            interval: 2,
            by_month_day: [-1],
          }),
          require_additional_info: true,
          require_transportation_service: true,
          transportation_service_ids: ['transport'],
        }),
      }),
    );
  });
  it.each([
    ['repeat_1', [15], null],
    ['repeat_2', [], 3],
    ['repeat_3', [], -1],
    ['repeat_4', [-1], null],
  ])('encodes and restores monthly option %s', (repeat, monthDays, position) => {
    const schedule = buildClassSchedule(
      'monthly',
      2,
      new Date(2030, 0, 15),
      String(repeat),
      [],
      null,
    );
    expect(schedule.by_month_day).toEqual(monthDays);
    expect(schedule.by_position).toBe(position);
    expect(monthlyRepeatOption(schedule)).toBe(repeat);
  });
});

describe('Auction bid loading', () => {
  it('loads bid totals after the item and never saves before bid verification', async () => {
    const { AuctionItemEditPage } = await import('../auction/auction-item-edit.page');
    const { AuctionService } = await import('../auction/auction.service');
    const details = new Subject<unknown>();
    const bids = new Subject<unknown>();
    const service = {
      getOrganizationAuctionItemDetails: vi.fn(() => details),
      getOrganizationAuctionItemBids: vi.fn(() => bids),
      updateOrganizationAuctionItem: vi.fn(() => of({})),
    };
    TestBed.configureTestingModule({
      providers: [
        {
          provide: AuthSessionService,
          useValue: { session: () => ({ accountType: 'organization', accountId: 'organization' }) },
        },
        { provide: AuctionService, useValue: service },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({ auctionid: 'auction', auctionitemid: 'item' }),
            },
          },
        },
        { provide: Router, useValue: { navigate: vi.fn() } },
      ],
    });
    const page = TestBed.runInInjectionContext(() => new AuctionItemEditPage());
    page.ngOnInit();
    expect(service.getOrganizationAuctionItemBids).not.toHaveBeenCalled();
    details.next({
      name: 'Item',
      description: 'Description',
      terms: 'Terms',
      image_url: '/image.png',
      increment_price: 1,
      current_price: 10,
      start_datetime: '2030-01-01T12:00:00Z',
      end_datetime: '2030-01-01T14:00:00Z',
    });
    expect(service.getOrganizationAuctionItemBids).toHaveBeenCalledTimes(1);
    page.saveAuctionItem();
    expect(service.updateOrganizationAuctionItem).not.toHaveBeenCalled();
    bids.next({ total_bids: 3, highest_bid_amount: 100 });
    expect(page.itemForm.controls.current_price.value).toBe(100);
    expect(page.bidExists()).toBe(true);
    page.saveAuctionItem();
    expect(service.updateOrganizationAuctionItem).toHaveBeenCalledWith(
      'organization',
      'auction',
      'item',
      expect.objectContaining({ auction_item: expect.objectContaining({ current_price: 100 }) }),
    );
  });
});

describe('Class calendar containers', () => {
  it('preserves the calendar date across browser time zones and rejects invalid dates', async () => {
    const { parseClassCalendarDate, classCalendarDate } = await import('../class/class-schedule');
    expect(classCalendarDate(parseClassCalendarDate('2030-01-01T00:00:00Z'))).toBe(
      '2030-01-01T00:00:00.000Z',
    );
    expect(parseClassCalendarDate('2030-02-30T00:00:00Z')).toBeNull();
  });
});
