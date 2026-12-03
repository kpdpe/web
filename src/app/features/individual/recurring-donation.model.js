/** Retains Web's schedule calculation, with invalid dates handled explicitly. */
export function nextRecurringDonationDate(payment, today = new Date()) {
    const nextDate = new Date(payment.start_date);
    const endDate = payment.end_date ? new Date(payment.end_date) : null;
    if (Number.isNaN(nextDate.getTime()) || (endDate && Number.isNaN(endDate.getTime()))) {
        return 'Invalid Date';
    }
    while (nextDate < today) {
        switch (payment.frequency?.toLowerCase()) {
            case 'weekly':
                nextDate.setDate(nextDate.getDate() + 7);
                break;
            case 'bi-weekly':
                nextDate.setDate(nextDate.getDate() + 14);
                break;
            case 'monthly':
                nextDate.setMonth(nextDate.getMonth() + 1);
                break;
            case 'quarterly':
                nextDate.setMonth(nextDate.getMonth() + 3);
                break;
            case 'annually':
            case 'yearly':
                nextDate.setFullYear(nextDate.getFullYear() + 1);
                break;
            case '1st and 16th':
                if (nextDate.getDate() < 16) {
                    nextDate.setDate(16);
                }
                else {
                    nextDate.setDate(1);
                    nextDate.setMonth(nextDate.getMonth() + 1);
                }
                break;
            default:
                return 'Invalid Frequency';
        }
    }
    return endDate && nextDate > endDate ? 'End Date Passed' : nextDate.toLocaleDateString('en-US');
}
