import { TestBed } from '@angular/core/testing';
import { firstValueFrom, of, throwError } from 'rxjs';
import { describe, it, expect, vi } from 'vitest';
import { ApiClientService } from '../../core/api/api-client.service';
import { PromoDashboardService } from './promo-dashboard.service';
const page = {
  transactions: [],
  benefits: [],
  as_of: '2026-10-12T00:00:00Z',
  time_zone: 'America/Los_Angeles',
  lookback_days: 365,
  next_cursor: '',
};
function setup(get: ReturnType<typeof vi.fn>) {
  TestBed.configureTestingModule({ providers: [{ provide: ApiClientService, useValue: { get } }] });
  return TestBed.inject(PromoDashboardService);
}
describe('Promo dashboard complete-result loading', () => {
  it('loads inventory directly without requesting report pages', async () => {
    const get = vi.fn().mockReturnValue(of(page));
    await firstValueFrom(setup(get).load(undefined, true));
    expect(get).toHaveBeenCalledExactlyOnceWith('/operations/promo-discounts?view=codes&organization_id=00000000-0000-0000-0000-000000000000');
  });
  it('follows empty pages to the benefit inventory', async () => {
    const get = vi
      .fn()
      .mockReturnValueOnce(of({ ...page, next_cursor: 'next' }))
      .mockReturnValueOnce(of(page));
    const progress = vi.fn();
    const result = await firstValueFrom(setup(get).load(progress));
    expect(progress.mock.calls).toEqual([[1], [2]]);
    expect(result.next_cursor).toBe('');
    expect(get).toHaveBeenNthCalledWith(2, '/operations/promo-discounts?cursor=next');
  });
  it('preserves multiple promo codes on one historical transaction', async () => {
    const row = { id: 'tx', promo_id: 'one', organization_id: 'org', date: page.as_of, status: 'paid', currency: 'UNKNOWN', original_fee: null, discount_amount: null, final_fee: null, record_kind: 'TicketOrder', usage_discount_amount: null };
    const get = vi.fn().mockReturnValue(of({ ...page, lookback_days: 0, transactions: [row, {...row, promo_id: 'two'}] }));
    const result = await firstValueFrom(setup(get).load());
    expect(result.transactions).toHaveLength(2);
  });
  it('rejects repeated cursors instead of showing incomplete totals', async () => {
    const get = vi.fn().mockReturnValue(of({ ...page, next_cursor: 'loop' }));
    await expect(firstValueFrom(setup(get).load())).rejects.toThrow('Incomplete');
  });
  it('does not emit partial results when a later page fails', async () => {
    const get = vi
      .fn()
      .mockReturnValueOnce(of({ ...page, next_cursor: 'next' }))
      .mockReturnValueOnce(throwError(() => new Error('Unavailable')));
    await expect(firstValueFrom(setup(get).load())).rejects.toThrow('Unavailable');
  });
});
