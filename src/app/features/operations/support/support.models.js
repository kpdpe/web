export const SUPPORT_STATUSES = ['Open', 'Acknowledged', 'Investigating', 'Monitoring', 'Resolved', 'Closed'];
export function supportError(error) {
    const status = error?.status;
    if (status === 401 || status === 403)
        return 'Operations Management access is required. Sign in again or contact your administrator.';
    if (status === 404)
        return 'The incident or Support service could not be found. Return to the incident list and reload; contact your platform administrator if this continues.';
    if (status === 409)
        return 'This incident changed. Refresh its details before saving again.';
    if (status === 400)
        return 'The change was rejected. Check the status, assignee, or note and try again.';
    return 'Unable to reach the Support service. Please try again.';
}
