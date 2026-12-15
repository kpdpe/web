
/**
 * Unwraps a single layer of well-known API envelope keys so callers receive
 * the inner data object directly.  Returns an empty record for non-objects.
 */
export function socialRecord(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return {};
  }

  const record = value as Record<string, unknown>;

  // Unwrap common envelope wrappers returned by the API.
  const envelopeKeys = [
    'social_post',
    'SocialPost',
    'social_post_status',
    'SocialPostStatus',
    'analytics',
    'data',
  ];
  for (const key of envelopeKeys) {
    const inner = record[key];
    if (inner && typeof inner === 'object' && !Array.isArray(inner)) {
      return socialRecord(inner);
    }
  }

  return record;
}

/**
 * Normalises a raw API response into a flat social-post record, handling both
 * camelCase and PascalCase field aliases returned by different API versions.
 */
export function normalizeSocialPost(value: unknown): Record<string, unknown> {
  const p = socialRecord(value);
  const envelope = value && typeof value === 'object' ? value as Record<string, unknown> : {};

  return {
    ...p,
    id: p['social_post_id'] || p['SocialPostID'] || p['id'] || p['ID'],
    social_post_id: p['social_post_id'] || p['SocialPostID'] || p['id'] || p['ID'],
    content: p['content'] || p['Content'] || '',
    platforms: p['platforms'] || p['Platforms'] || [],
    destination_url: p['destination_url'] || p['DestinationUrl'] || '',
    resource_type: p['resource_type'] || p['ResourceType'],
    resource_id: p['resource_id'] || p['ResourceID'],
    outreach_item_id: p['outreach_item_id'] || p['OutreachItemID'],
    status: String(p['status'] || p['Status'] || 'draft').trim().toLowerCase(),
    scheduled_date_utc:
      p['scheduled_date_utc'] ||
      p['ScheduledDateUtc'] ||
      p['ScheduledDateUTC'] ||
      p['scheduled_publish_date_utc'] ||
      p['ScheduledPublishDateUtc'] ||
      p['ScheduledPublishDateUTC'],
    published_date_utc:
      p['published_date_utc'] || p['PublishedDateUtc'] || p['PublishedDateUTC'],
    error_message: p['error_message'] || p['ErrorMessage'],
    deliveries: p['deliveries'] || p['Deliveries'] || envelope['deliveries'] || envelope['Deliveries'] || [],
    meta_social: p['meta_social'] || p['MetaSocial'] || [],
  };
}

/**
 * Resolves the social platform name from an OAuth callback's `state` parameter
 * or falls back to a manually supplied platform name.
 *
 * The state may be:
 *   - A base64-encoded JSON object with a `platform` key (GiveAnywhere format)
 *   - A plain platform name string (some providers pass it through unmodified)
 *   - An opaque provider string (validated by the API; we fall through to the fallback)
 *
 * Recognised platforms: facebook, instagram, threads, linkedin, tiktok, x
 */
export function socialCallbackPlatform(state: string, fallback: string): string {
  const knownPlatforms = ['facebook', 'instagram', 'threads', 'linkedin', 'tiktok', 'x'];

  try {
    // Attempt to base64-decode — providers use standard or URL-safe base64.
    let decoded = state;
    try {
      decoded = atob(state.replace(/-/g, '+').replace(/_/g, '/'));
    } catch {
      // Not base64 — treat as plain text below.
    }

    if (decoded.trim().startsWith('{')) {
      // JSON object in state — extract the platform field.
      const parsed: unknown = JSON.parse(decoded);
      const platform = socialRecord(parsed)['platform'];
      if (typeof platform === 'string') {
        return platform.toLowerCase();
      }
    }
  } catch {
    // Opaque provider state — the API validates CSRF integrity server-side.
  }

  // Plain platform name passed directly in state (some providers allow this).
  if (knownPlatforms.includes(state.toLowerCase())) {
    return state.toLowerCase();
  }

  return fallback.toLowerCase();
}

/** Only offer TikTok actions backed by a current connection and explicit scope. */
export function tikTokPublishingModes(connection: Record<string, unknown>, now = Date.now()):
  { label: string; value: boolean }[] {
  const expiry = Date.parse(String(connection['token_expires_date_utc'] || ''));
  if (connection['platform'] !== 'tiktok' || connection['status'] !== 'connected' ||
      !Number.isFinite(expiry) || expiry <= now + 60_000) return [];

  const scopes = String(connection['granted_scopes'] || '').split(/[,\s]+/);
  const modes: { label: string; value: boolean }[] = [];
  if (scopes.includes('video.publish')) modes.push({ label: 'Publish to profile', value: false });
  if (scopes.includes('video.upload')) modes.push({ label: 'Send to TikTok inbox', value: true });
  return modes;
}
