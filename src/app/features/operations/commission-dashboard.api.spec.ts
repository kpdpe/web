import '@angular/compiler';
import { describe, expect, it } from 'vitest';
import { firstValueFrom, of, Subject } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { OperationsService } from './operations.service';
import { normalizeCommissionPage, PlatformCommissionPage } from './commission-dashboard.api';
import { commissionTotal, filterCommissions } from './commission-dashboard.model';

const record = {
  id: 'one',
  referrer_id: 'partner',
  organization_id: 'charity',
  referrer: 'Partner',
  organization: 'Charity',
  referrer_type: 'Organization',
  program_id: 'program',
  program: 'Program',
  source: 'Subscription',
  gross_revenue: 100,
  rate: 0.3,
  commission: 30,
  currency: 'USD',
  status: 'available',
  earned_at: '2026-10-02T19:00:00Z',
  release_at: null,
  paid_at: null,
};
function page(cursor = ''): PlatformCommissionPage {
  return {
    commissions: [record],
    policies: [],
    next_cursor: cursor,
    as_of: '2026-10-12T19:00:00Z',
    time_zone: 'America/Los_Angeles',
    lookback_days: 180,
  };
}

describe('Platform commission API', () => {
  it('waits for every page before emitting totals and deduplicates records', () => {
    const second = new Subject<PlatformCommissionPage>();
    const calls: string[] = [];
    const service = new OperationsService({
      get: (url: string) => {
        calls.push(url);
        return calls.length === 1 ? of(page('next+cursor')) : second;
      },
    } as unknown as ApiClientService);
    const results: unknown[] = [];
    service.getPlatformCommissions().subscribe((result) => results.push(result));
    expect(results).toHaveLength(0);
    // An explicit empty cursor keeps API Gateway from sending a null query object.
    expect(calls[0]).toBe('/operations/referral-commissions?cursor=');
    expect(calls[1]).toContain('cursor=next%2Bcursor');
    second.next(page());
    second.complete();
    expect(results).toHaveLength(1);
    expect((results[0] as { rows: unknown[] }).rows).toHaveLength(1);
  });

  it('rejects repeated cursors and a changing cutoff rather than emitting partial balances', async () => {
    const repeated = new OperationsService({
      get: () => of(page('same')),
    } as unknown as ApiClientService);
    await expect(firstValueFrom(repeated.getPlatformCommissions())).rejects.toThrow('Incomplete');
    let count = 0;
    const changed = new OperationsService({
      get: () => of(++count === 1 ? page('next') : { ...page(), as_of: '2026-10-12T20:00:00Z' }),
    } as unknown as ApiClientService);
    await expect(firstValueFrom(changed.getPlatformCommissions())).rejects.toThrow('changed');
  });

  it('rejects business failures and malformed money values', async () => {
    const failed = new OperationsService({
      get: () => of({ success: false }),
    } as unknown as ApiClientService);
    await expect(firstValueFrom(failed.getPlatformCommissions())).rejects.toThrow();
    expect(() =>
      normalizeCommissionPage({ ...page(), commissions: [{ ...record, commission: null }] }),
    ).toThrow('amount');
  });

  it('isolates currencies and excludes cancelled or reversed money from earnings', () => {
    const result = normalizeCommissionPage({
      ...page(),
      commissions: [
        record,
        { ...record, id: 'two', currency: 'EUR' },
        { ...record, id: 'three', status: 'reversed' },
      ],
    });
    const filtered = filterCommissions(
      result.rows,
      {
        days: 30,
        program: '',
        referrerType: '',
        status: '',
        search: '',
        attention: null,
        currency: 'USD',
      },
      result.asOf,
    );
    expect(filtered).toHaveLength(2);
    expect(commissionTotal(filtered)).toBe(30);
  });

  it('surfaces missing or invalid organization time zones without guessing', () => {
    expect(normalizeCommissionPage({ ...page(), time_zone: 'not-a-zone' }).timeZone).toBe('');
    expect(normalizeCommissionPage({ ...page(), time_zone: '' }).timeZone).toBe('');
  });
});



it('normalizes unzoned commission timestamps before filtering and display', () => {
  const snapshot = normalizeCommissionPage({ ...page(), as_of: '2026-10-12T19:00:00', commissions: [{ ...record, earned_at: '2026-10-02T19:00:00' }] });
  expect(snapshot.asOf.toISOString()).toBe('2026-10-12T19:00:00.000Z');
  expect(snapshot.rows[0].earnedAt.toISOString()).toBe('2026-10-02T19:00:00.000Z');
});

