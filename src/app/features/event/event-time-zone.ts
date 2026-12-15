/** The organization profile exposes its configured zone through geo_info. */
export function organizationTimeZone(profile: Record<string, unknown>): string | null {
  const geography = profile['geo_info'] as Record<string, unknown> | undefined;
  const zone = String(geography?.['time_zone_name'] || '').trim();
  if (!zone) return null;
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: zone });
    return zone;
  } catch {
    return null;
  }
}

/** Backend event timestamps are UTC, including legacy values without a suffix. */
export function formatEventTime(value: unknown, timeZone: string = 'UTC'): string {
  // Display fallback is explicit UTC, never the browser's local zone.
  try { new Intl.DateTimeFormat('en-US', { timeZone }); }
  catch { timeZone = 'UTC'; }
  if (!timeZone) timeZone = 'UTC';
  const text = String(value || '').trim();
  if (!text || /^000[01]-/.test(text)) return '—';
  const utcText = /^\d{4}-\d{2}-\d{2}T/.test(text) && !/(Z|[+-]\d{2}:?\d{2})$/i.test(text)
    ? `${text}Z` : text;
  const date = new Date(utcText);
  if (!Number.isFinite(date.getTime())) return '—';
  return new Intl.DateTimeFormat('en-US', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
  }).format(date);
}
