import { organizationDay } from '../../shared/ui/organization-date';
export function validateGivingRecord(row, kind) {
    if (!row ||
        row.kind !== kind ||
        !row.record_id ||
        !row.organization_id ||
        (row.amount !== null && !Number.isFinite(row.amount)) ||
        (kind === 'pledge' &&
            [row.paid_amount, row.balance_amount].some((value) => value !== null && !Number.isFinite(value)))) {
        throw new Error('Giving record is incomplete. Refresh and retry.');
    }
    return row;
}
export function validateGivingPage(page, kind) {
    if (!page ||
        page.kind !== kind ||
        !Array.isArray(page.items) ||
        typeof page.next_cursor !== 'string' ||
        !page.runway) {
        throw new Error('Giving results are incomplete.');
    }
    page.items.forEach((row) => validateGivingRecord(row, kind));
    return page;
}
/** Display-only balance classification; never writes or recalculates the stored pledge balance. */
export function givingStatus(row) {
    if (row.kind === 'donation')
        return row.status_state?.trim() || 'Not recorded';
    if (row.balance_amount == null || row.amount == null)
        return 'Incomplete';
    if (row.balance_amount < 0)
        return 'Credit balance';
    if (row.balance_amount === 0)
        return 'No balance';
    return (row.paid_amount ?? 0) > 0 ? 'Partially paid' : 'Outstanding';
}
export function givingAttention(row, now) {
    const issues = [];
    if (!row.currency?.trim())
        issues.push('Currency not recorded');
    if (!row.time_zone)
        issues.push('Organization time zone missing');
    if (row.amount == null)
        issues.push('Amount not recorded');
    if (row.kind === 'donation') {
        if (['failed', 'disputed', 'pending', 'refunded'].includes(row.status_state ?? ''))
            issues.push('Review ' + row.status_state + ' donation');
        if (!row.status_state?.trim())
            issues.push('Payment status not recorded');
    }
    else {
        if (row.balance_amount == null || row.paid_amount == null)
            issues.push('Pledge balance incomplete');
        if ((row.balance_amount ?? 0) < 0)
            issues.push('Review credit balance');
        const due = organizationDay(row.due_date, row.time_zone ?? '');
        const today = organizationDay(new Date(now).toISOString(), row.time_zone ?? '');
        if ((row.balance_amount ?? 0) > 0 && due && today && due < today)
            issues.push('Pledge overdue');
    }
    return issues;
}
