import { recordValue } from './forms/value-conversion';

/** Share only persisted short codes or links on the platform short-link host. */
export function channelShareLink(...sources: unknown[]): string {
  for (const source of sources) {
    const value = recordValue(source);
    if (!value) continue;
    const code = String(value['tiny_url_code'] ?? '').trim();
    if (/^[A-Za-z0-9_-]+$/.test(code)) return `https://tinyurl.gogiveanywhere.com/${encodeURIComponent(code)}`;
    for (const key of ['short_url', 'campaign_url', 'event_url', 'raffle_url', 'auction_url', 'class_url', 'workshop_url', 'store_url', 'resource_url', 'url']) {
      try {
        const url = new URL(String(value[key] ?? ''));
        if (url.hostname === 'tinyurl.gogiveanywhere.com' && url.pathname !== '/' && !url.username && !url.password) {
          url.protocol = 'https:';
          return url.href;
        }
      } catch { /* Missing links stay unavailable; never substitute a long URL. */ }
    }
  }
  return '';
}
