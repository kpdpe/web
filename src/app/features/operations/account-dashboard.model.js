import { validateAccount } from './platform-account.model';
export function validateAccountInventory(page) {
    if (page?.version !== 1 || !page.runway || !Array.isArray(page.items) ||
        !Number.isSafeInteger(page.total) || page.total < 0 ||
        !Number.isSafeInteger(page.page) || page.page < 1 ||
        !Number.isSafeInteger(page.page_size) || page.page_size < 1 || page.page_size > 100 ||
        page.items.length > page.page_size || page.items.length > page.total) {
        throw new Error('Account reporting version is unavailable or incomplete. Check the reporting service deployment.');
    }
    page.items.forEach(validateAccount);
    return page;
}
export function validateAccountOverview(data) {
    const count = (value) => Number.isSafeInteger(value) && value >= 0;
    if (data?.version !== 1 || !data.runway || !Number.isFinite(Date.parse(data.as_of)) ||
        ![data.total, data.active, data.onboarding, data.attention].every(count) ||
        [data.active, data.onboarding, data.attention].some(value => value > data.total) ||
        ![data.plans, data.stages, data.trends].every(rows => Array.isArray(rows) && rows.every(row => typeof row.label === 'string' && count(row.value))) ||
        !Array.isArray(data.attention_accounts) || !Array.isArray(data.statuses) ||
        data.plans.reduce((sum, row) => sum + row.value, 0) !== data.total ||
        data.stages.reduce((sum, row) => sum + row.value, 0) !== data.total) {
        throw new Error('Account overview is incomplete. Refresh or check the reporting service version.');
    }
    data.attention_accounts.forEach(validateAccount);
    return data;
}
