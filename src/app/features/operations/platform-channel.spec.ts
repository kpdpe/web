import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { firstValueFrom, of, throwError } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { OperationsService } from './operations.service';
import {
  Channel,
  CHANNELS,
  PlatformChannelRecord,
  channelAttention,
} from './platform-channel.model';
import { routes } from './operations.routes';
import { authGuard } from '../../core/auth/auth.guard';
import { platformGrowthGuard } from '../platform-growth/platform-growth.guard';

const row: PlatformChannelRecord = {
  record_id: 'record',
  channel: 'event',
  organization_id: 'org',
  organization_name: 'Organization',
  currency: 'USD',
  time_zone: 'America/Los_Angeles',
  name: 'Event',
  description: 'Details',
  status_state: 'running',
  start_date: '2026-10-13T18:00:00Z',
  end_date: '2026-10-13T20:00:00Z',
};
const page = { items: [row], next_cursor: '', runway: 'gany_dev', channel: 'event' };
function service(get: ReturnType<typeof vi.fn>) {
  TestBed.configureTestingModule({ providers: [{ provide: ApiClientService, useValue: { get } }] });
  return TestBed.inject(OperationsService);
}

describe('Shared channel Operations boundary', () => {
  it.each(Object.keys(CHANNELS) as Channel[])(
    'guards the %s route and selects its configuration',
    (channel) => {
      const route = routes.find((route) => route.path === CHANNELS[channel].path);
      expect(route?.canActivate).toEqual([authGuard, platformGrowthGuard]);
      expect(route?.data?.['channel']).toBe(channel);
    },
  );
  it.each(['event', 'store', 'raffle', 'auction', 'class'] as const)(
    'loads %s through the platform endpoint',
    async (channel) => {
      const get = vi.fn().mockReturnValue(of({ ...page, channel, items: [{ ...row, channel }] }));
      expect(await firstValueFrom(service(get).getPlatformChannel(channel))).toHaveLength(1);
      expect(get).toHaveBeenCalledExactlyOnceWith('/operations/campaigns?channel=' + channel);
    },
  );
  it('follows empty pages before publishing a complete result', async () => {
    const get = vi
      .fn()
      .mockReturnValueOnce(of({ ...page, items: [], next_cursor: 'next' }))
      .mockReturnValueOnce(of(page));
    expect(await firstValueFrom(service(get).getPlatformChannel('event'))).toEqual([row]);
    expect(get).toHaveBeenNthCalledWith(2, '/operations/campaigns?channel=event&cursor=next');
  });
  it('fails instead of emitting partial data on later-page failure', async () => {
    const get = vi
      .fn()
      .mockReturnValueOnce(of({ ...page, next_cursor: 'next' }))
      .mockReturnValueOnce(throwError(() => new Error('denied')));
    await expect(firstValueFrom(service(get).getPlatformChannel('event'))).rejects.toThrow(
      'denied',
    );
  });
  it('rejects records from another channel', async () => {
    const get = vi.fn().mockReturnValue(of({ ...page, items: [{ ...row, channel: 'raffle' }] }));
    await expect(firstValueFrom(service(get).getPlatformChannel('event'))).rejects.toThrow(
      'context',
    );
  });
  it('rejects detail identity mismatches', async () => {
    const get = vi.fn().mockReturnValue(of({ ...row, record_id: 'foreign' }));
    await expect(
      firstValueFrom(service(get).getPlatformChannelRecord('event', row.record_id)),
    ).rejects.toThrow('context');
  });
  it('does not invent sales or payment metrics', () => {
    expect(channelAttention(row, Date.now())).toEqual([]);
    expect(row.received_amount).toBeUndefined();
  });
  it('checks class instructors and raffle drawing dates without applying them to stores', () => {
    expect(channelAttention({ ...row, channel: 'class' }, Date.now())).toContain(
      'Instructor missing',
    );
    expect(
      channelAttention({ ...row, channel: 'raffle', end_date: undefined }, Date.now()),
    ).toContain('Drawing date missing');
    expect(
      channelAttention(
        { ...row, channel: 'raffle', drawing_level: 'prize', end_date: undefined },
        Date.now(),
      ),
    ).not.toContain('Drawing date missing');
    expect(
      channelAttention(
        { ...row, channel: 'store', start_date: undefined, end_date: undefined },
        Date.now(),
      ),
    ).toEqual([]);
  });
  it('identifies reversed dates without changing lifecycle status', () => {
    const record = { ...row, end_date: '2026-10-12T01:00:00Z' };
    expect(channelAttention(record, Date.now())).toContain('End date precedes start date');
    expect(record.status_state).toBe('running');
  });
});
