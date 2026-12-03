import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { EventService } from './event.service';
import { RaffleService } from '../raffle/raffle.service';
import { AuctionService } from '../auction/auction.service';
import { ClassService } from '../class/class.service';

describe('Module service contracts', () => {
  let http: HttpTestingController;
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());
  it('preserves the event ticket create body and rejects HTTP 200 business failures', () => {
    const next = vi.fn();
    const error = vi.fn();
    const body = { ticket_types: [{ ticket_attribute_id: 'attribute' }] };
    TestBed.inject(EventService)
      .saveOrganizationEventTicketType('event', body)
      .subscribe({ next, error });
    const request = http.expectOne((request) =>
      request.url.endsWith('/ticket/event/event/tickettypes'),
    );
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(body);
    request.flush({ success: false });
    expect(next).not.toHaveBeenCalled();
    expect(error).toHaveBeenCalled();
  });
  it('keeps raffle winner identifiers in the update URL', () => {
    const error = vi.fn();
    TestBed.inject(RaffleService)
      .updateOrganizationRaffleWinner('org', 'raffle', 'prize', 'drawing', {
        raffle_drawing: { raffle_ticket_id: 'ticket' },
      })
      .subscribe({ error });
    const request = http.expectOne((request) =>
      request.url.endsWith('/organization/org/raffles/raffle/prizes/prize/drawing/drawing'),
    );
    expect(request.request.method).toBe('PUT');
    request.flush({ status: 'failed' });
    expect(error).toHaveBeenCalled();
  });
  it('rejects nested auction business failures', () => {
    const error = vi.fn();
    TestBed.inject(AuctionService)
      .getOrganizationAuctionItemBids('org', 'auction', 'item')
      .subscribe({ error });
    const request = http.expectOne((request) =>
      request.url.endsWith('/organization/org/auctions/auction/items/item/bids'),
    );
    expect(request.request.method).toBe('GET');
    request.flush({ data: { errorType: 'ServerError' } });
    expect(error).toHaveBeenCalled();
  });
  it('preserves Class schedule data and rejects failed saves', () => {
    const error = vi.fn();
    const body = { class: { schedule: { frequency: 'weekly', by_day: ['Monday'] } } };
    TestBed.inject(ClassService).updateOrganizationClass('org', 'class', body).subscribe({ error });
    const request = http.expectOne((request) =>
      request.url.endsWith('/organization/org/classes/class'),
    );
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual(body);
    request.flush({ statusCode: 500 });
    expect(error).toHaveBeenCalled();
  });
});
