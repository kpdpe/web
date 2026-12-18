import { DestroyRef, Injectable, Injector, Pipe, PipeTransform, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { ApiClientService } from '../../core/api/api-client.service';
import { apiTimestamp } from '../forms/api-date';
import { displayZone, PACIFIC_ZONE } from './organization-date';

const styles = {
  day: { month: '2-digit', day: '2-digit', year: 'numeric' },
  short: { month: 'short', day: 'numeric' },
  full: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' },
  stamp: { dateStyle: 'medium', timeStyle: 'short' },
  audit: { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', second: '2-digit', timeZoneName: 'short' },
} satisfies Record<string, Intl.DateTimeFormatOptions>;
type Style = keyof typeof styles;
const formats = new Map<string, Intl.DateTimeFormat>();

export function localDisplay(value: unknown, style: Style, zone?: string): string {
  const calendar = typeof value === 'string' && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(value);
  const instant = typeof value === 'number' ? value : apiTimestamp(calendar ? value + 'T00:00:00Z' : value);
  if (!Number.isFinite(instant)) return '—';
  const timeZone = calendar ? 'UTC' : displayZone(zone);
  if (calendar && style !== 'short') style = 'day';
  const key = timeZone + '/' + style;
  if (!formats.has(key)) formats.set(key, new Intl.DateTimeFormat('en-US', { ...styles[style], timeZone }));
  return formats.get(key)!.format(instant);
}

// Scope the cache to the mounted screen. Rows for the same nonprofit share one lookup.
@Injectable()
export class ScreenZones {
  private readonly sessions = inject(AuthSessionService, { optional: true });
  private readonly context = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  private readonly injector = inject(Injector);
  private readonly destroy = inject(DestroyRef);
  private readonly profiles = new Map<string, ReturnType<typeof signal<string | null>>>();

  resolve(record?: unknown): string | null {
    const row = (record ?? {}) as Record<string, unknown>;
    const zone = row['time_zone_name'] || row['organization_time_zone'] || row['time_zone']
      || (row['geo_info'] as { time_zone_name?: string } | undefined)?.time_zone_name;
    if (zone) return displayZone(String(zone));
    const id = String(row['organization_id'] || row['organizationId'] || row['organizationid'] || row['payee_account_id']
      || this.context?.value.organization.organization_id || organizationIdFor(this.sessions?.session())).trim();
    if (!id) return PACIFIC_ZONE;
    const target = this.context?.value.organization;
    if (target?.organization_id === id && target.time_zone) return displayZone(target.time_zone);
    let profile = this.profiles.get(id);
    if (!profile) {
      const result = signal<string | null>(null);
      this.profiles.set(id, result);
      this.injector.get(ApiClientService).get<{ geo_info?: { time_zone_name?: string } }>(
        'organization/' + encodeURIComponent(id) + '/profile',
      ).pipe(takeUntilDestroyed(this.destroy)).subscribe({
        next: data => result.set(displayZone(data?.geo_info?.time_zone_name)),
        error: () => result.set(PACIFIC_ZONE),
      });
      profile = result;
    }
    return profile();
  }
}

@Pipe({ name: 'nonprofitDate', standalone: true, pure: false })
export class NonprofitDatePipe implements PipeTransform {
  private readonly zones = inject(ScreenZones);
  transform(value: unknown, style: Style = 'stamp', record?: unknown): string {
    if (value == null || value === '') return '—';
    if (typeof value === 'string' && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(value)) return localDisplay(value, style);
    const zone = this.zones.resolve(record);
    return zone === null ? '…' : localDisplay(value, style, zone);
  }
}
