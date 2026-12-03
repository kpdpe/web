export function validateAccount(row) {
    if (!row ||
        !row.record_id ||
        row.organization_id !== row.record_id ||
        typeof row.profile_available !== 'boolean')
        throw new Error('Account context is incomplete.');
    return row;
}
export function validateAccountsPage(page) {
    if (!page || !Array.isArray(page.items) || typeof page.next_cursor !== 'string' || !page.runway)
        throw new Error('Account results are incomplete.');
    page.items.forEach(validateAccount);
    return page;
}
export function accountAttention(row) {
    if (Array.isArray(row.issues) && row.issues.every(issue => typeof issue === 'string'))
        return row.issues;
    const issues = [];
    if (!row.profile_available || !row.name?.trim())
        issues.push('Organization profile incomplete');
    if (!row.email?.trim())
        issues.push('Contact email missing');
    if (!row.time_zone)
        issues.push('Organization time zone missing');
    if (!row.currency)
        issues.push('Organization currency missing');
    if (row.status_state === 'onboarding')
        issues.push('Account onboarding in progress');
    if (row.tax_verification_failed)
        issues.push('Tax-exempt verification needs review');
    const actions = [row.require_action, row.organization_require_action].filter((value) => !!value && value !== 'none');
    for (const action of new Set(actions))
        issues.push('Required action: ' + action.replaceAll('_', ' '));
    return issues;
}
export function onboardingLabel(row) {
    if (row.status_state === 'onboarding')
        return 'In progress';
    if (row.status_state === 'onboarded')
        return 'Recorded complete';
    return 'Not recorded';
}
