export const CREATION_PATHS = [
    { text: 'All creation paths', value: '' },
    { text: 'Expert', value: 'expert' },
    { text: 'AI Guided', value: 'ai_guided' },
    { text: 'AI Assistant Journey', value: 'ai_assistant_journey' },
    { text: 'AI Recommended General Fund', value: 'onboarding_ai_recommendation' },
];
export const inventoryDefaults = () => ({
    search: '', organization_id: '', type: '', status: '', source: '',
    created_from: '', created_to: '', end_from: '', end_to: '',
    page: 1, page_size: 20, sort: 'created_at', direction: 'descending',
});
export function validateInventory(page, filters, channel = 'campaign') {
    if (!page || !Array.isArray(page.items) || !Array.isArray(page.statuses) ||
        !Number.isSafeInteger(page.total) || page.total < 0 || !page.runway || !page.read_at ||
        page.page !== filters.page || page.page_size !== filters.page_size || page.items.length > filters.page_size ||
        page.items.some(row => !row.record_id || !row.organization_id ||
            !(channel !== 'campaign' ? [channel] : ['campaign', 'general_fund']).includes(row.record_type) ||
            (filters.organization_id && row.organization_id !== filters.organization_id)) ||
        new Set(page.items.map(row => `${row.record_type}:${row.record_id}`)).size !== page.items.length) {
        throw new Error('The campaign inventory returned an incomplete response. Please retry.');
    }
    return page;
}
