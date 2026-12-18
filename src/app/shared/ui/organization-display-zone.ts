import { computed, effect, inject, Injector, signal } from '@angular/core';
import { ApiClientService } from '../../core/api/api-client.service';
import { displayZone, PACIFIC_ZONE } from './organization-date';

/** Keep a profile response scoped to the organization that requested it. */
export function organizationDisplayZone(organizationId: () => string) {
  const injector = inject(Injector);
  const current = computed(organizationId);
  const loaded = signal<{ id: string; zone: string } | null>(null);
  effect(cleanup => {
    const id = current();
    loaded.set(null);
    if (!id) return;
    const request = injector.get(ApiClientService).get<{ geo_info?: { time_zone_name?: string } }>(
      'organization/' + encodeURIComponent(id) + '/profile',
    ).subscribe({
      next: profile => loaded.set({ id, zone: displayZone(profile?.geo_info?.time_zone_name) }),
      error: () => loaded.set(null),
    });
    cleanup(() => request.unsubscribe());
  });
  return computed(() => {
    const profile = loaded();
    return profile && profile.id === current() ? profile.zone : PACIFIC_ZONE;
  });
}
