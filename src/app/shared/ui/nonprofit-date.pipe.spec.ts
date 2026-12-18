import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { ScreenZones, localDisplay } from './nonprofit-date.pipe';

describe('Nonprofit screen timestamps', () => {
  it('preserves calendar dates and reads offsetless instants as UTC', () => {
    expect(localDisplay('2026-01-01', 'day')).toBe('01/01/2026');
    expect(localDisplay('2026-01-01T06:30:00', 'day', 'America/New_York')).toBe('01/01/2026');
    expect(localDisplay('2026-01-01T06:30:00', 'day')).toBe('12/31/2025');
    expect(localDisplay(null, 'stamp')).toBe('—');
  });
  it('observes both Pacific offsets and the spring transition', () => {
    expect(localDisplay('2026-03-08T09:59:00Z', 'stamp', 'bad')).toContain('1:59 AM');
    expect(localDisplay('2026-03-08T10:00:00Z', 'stamp')).toContain('3:00 AM');
    expect(localDisplay('2026-07-01T15:00:00Z', 'stamp')).toContain('8:00 AM');
  });
  it('isolates record zones from the active session and shares profile requests', () => {
    const calls: string[] = [];
    TestBed.configureTestingModule({ providers: [ScreenZones,
      { provide: AuthSessionService, useValue: { session: () => ({ accountType: 'organization', accountId: 'home' }) } },
      { provide: ApiClientService, useValue: { get: (url: string) => {
        calls.push(url);
        return of({ geo_info: { time_zone_name: url.includes('/home/') ? 'America/New_York' : 'America/Chicago' } });
      } } },
    ] });
    const zones = TestBed.inject(ScreenZones);
    expect(zones.resolve()).toBe('America/New_York');
    expect(zones.resolve({ organization_id: 'other' })).toBe('America/Chicago');
    expect(zones.resolve()).toBe('America/New_York');
    expect(zones.resolve({ time_zone: 'invalid' })).toBe('America/Los_Angeles');
    expect(calls.length).toBe(2);
  });
});
