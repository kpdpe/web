export function socialRecord(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value))
        return {};
    const record = value;
    for (const key of ['social_post', 'SocialPost', 'social_post_status', 'SocialPostStatus', 'analytics', 'data']) {
        if (record[key] && typeof record[key] === 'object' && !Array.isArray(record[key]))
            return socialRecord(record[key]);
    }
    return record;
}
export function normalizeSocialPost(value) {
    const p = socialRecord(value);
    return { ...p, id: p['social_post_id'] || p['SocialPostID'] || p['id'] || p['ID'],
        social_post_id: p['social_post_id'] || p['SocialPostID'] || p['id'] || p['ID'],
        content: p['content'] || p['Content'] || '', platforms: p['platforms'] || p['Platforms'] || [],
        destination_url: p['destination_url'] || p['DestinationUrl'] || '',
        resource_type: p['resource_type'] || p['ResourceType'], resource_id: p['resource_id'] || p['ResourceID'],
        outreach_item_id: p['outreach_item_id'] || p['OutreachItemID'],
        status: String(p['status'] || p['Status'] || 'draft').trim().toLowerCase(),
        scheduled_date_utc: p['scheduled_date_utc'] || p['ScheduledDateUtc'] || p['ScheduledDateUTC'] || p['scheduled_publish_date_utc'] || p['ScheduledPublishDateUtc'] || p['ScheduledPublishDateUTC'],
        published_date_utc: p['published_date_utc'] || p['PublishedDateUtc'] || p['PublishedDateUTC'],
        error_message: p['error_message'] || p['ErrorMessage'], deliveries: p['deliveries'] || p['Deliveries'] || [],
    };
}
export function socialCallbackPlatform(state, fallback) {
    try {
        let decoded = state;
        try {
            decoded = atob(state.replace(/-/g, '+').replace(/_/g, '/'));
        }
        catch { /* Plain JSON or platform name. */ }
        if (decoded.trim().startsWith('{')) {
            const parsed = JSON.parse(decoded);
            const platform = socialRecord(parsed)['platform'];
            if (typeof platform === 'string')
                return platform.toLowerCase();
        }
    }
    catch { /* Opaque provider state is validated by the API. */ }
    return ['facebook', 'instagram', 'threads', 'linkedin'].includes(state.toLowerCase()) ? state.toLowerCase() : fallback.toLowerCase();
}
