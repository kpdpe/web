import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { appEnvironment } from '../../core/config/app-environment';
import { CrmService } from './crm.service';

describe('bounded CRM contact activity', () => {
  let service: CrmService;
  let http: HttpTestingController;
  const url = (cursor = '') => `${appEnvironment.apiBaseUrl}/organization/org/crm/contacts?paged=true&activity_summary=true&cursor=${cursor}`;
  const batch = (items: object[], next_cursor = '') => ({ items, next_cursor, page_complete: true });
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(CrmService); http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => { http.verify(); vi.useRealTimers(); });
  it('follows all batches, including empty batches, and never publishes partial totals', () => {
    const result = vi.fn(); service.getContactActivity('org').subscribe(result);
    http.expectOne(url()).flush(batch([{ contact_id: 'one' }], 'next'));
    expect(result).not.toHaveBeenCalled();
    http.expectOne(url('next')).flush(batch([], 'last'));
    http.expectOne(url('last')).flush(batch([{ contact_id: 'two' }, { contact_id: 'one' }]));
    expect(result).toHaveBeenCalledWith([{ contact_id: 'one' }, { contact_id: 'two' }]);
  });
  it('surfaces a later failure after bounded retries instead of returning an incomplete count', async () => {
    vi.useFakeTimers();
    const result = vi.fn(), error = vi.fn(); service.getContactActivity('org').subscribe({ next: result, error });
    http.expectOne(url()).flush(batch([{ contact_id: 'one' }], 'next'));
    http.expectOne(url('next')).flush('failed', { status: 500, statusText: 'error' });
    for (let attempt = 0; attempt < 2; attempt++) {
      await vi.advanceTimersByTimeAsync(1000);
      http.expectOne(url('next')).flush('failed', { status: 500, statusText: 'error' });
    }
    expect(result).not.toHaveBeenCalled(); expect(error).toHaveBeenCalledOnce();
  });
  it('retries a transient failed batch without losing earlier contacts', async () => {
    vi.useFakeTimers();
    const result = vi.fn(); service.getContactActivity('org').subscribe(result);
    http.expectOne(url()).flush(batch([{ contact_id: 'one' }], 'next'));
    http.expectOne(url('next')).flush('throttled', { status: 503, statusText: 'error' });
    expect(result).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1000);
    http.expectOne(url('next')).flush(batch([{ contact_id: 'two' }]));
    expect(result).toHaveBeenCalledWith([{ contact_id: 'one' }, { contact_id: 'two' }]);
  });
  it('cancels the current request when the organization changes', () => {
    const subscription = service.getContactActivity('org').subscribe();
    http.expectOne(url()).flush(batch([], 'next'));
    const next = http.expectOne(url('next')); subscription.unsubscribe(); expect(next.cancelled).toBe(true);
  });
  it('loads compact totals in one request without following contact cursors', () => {
    const result = vi.fn();
    service.getContactActivitySummary('org', 'America/Los_Angeles').subscribe(result);
    const data = { format: 'contact-summary-v1', time_zone: 'America/Los_Angeles',
      as_of: '2026-12-01T22:00:00Z', total_contacts: 36504, invalid_date_count: 0,
      daily_counts: [{ day: '2026-11-30', count: 34738 }], recent: [] };
    http.expectOne(`${appEnvironment.apiBaseUrl}/organization/org/crm/contacts?paged=true&activity_summary=true&activity_format=summary&time_zone=America%2FLos_Angeles`).flush(data);
    expect(result).toHaveBeenCalledWith(data);
  });
  it('rejects a malformed summary instead of displaying zero', () => {
    const error = vi.fn(); service.getContactActivitySummary('org', 'UTC').subscribe({ error });
    http.expectOne(`${appEnvironment.apiBaseUrl}/organization/org/crm/contacts?paged=true&activity_summary=true&activity_format=summary&time_zone=UTC`).flush({});
    expect(error).toHaveBeenCalledOnce();
  });
});
