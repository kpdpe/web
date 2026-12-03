export const iconRoot = '/assets/individual-dashboard';
export const donationTiles = [
    {
        title: 'Find',
        light: '& Give',
        route: '/individualdashboard/individualdonor',
        image: `${iconRoot}/find.png`,
        help: 'Search for your nonprofit and make a one-time gift or set up recurring donation.',
    },
    {
        title: 'Track',
        light: 'Donation',
        route: '/individualdashboard/individualtrackdonation',
        image: `${iconRoot}/data-analytics.png`,
        help: 'Individual accounts have a dashboard to track all giving activity to nonprofits.',
    },
    {
        title: 'Recurring',
        light: 'Donation',
        route: '/individualdashboard/recurringdonations',
        image: `${iconRoot}/data--analysis.png`,
        help: 'Individual accounts can set up recurring donations to provide predictable revenue for nonprofits.',
    },
    {
        title: 'Pledge',
        light: 'Donation',
        route: '/individualdashboard/pledgedonation',
        image: `${iconRoot}/pledge-donate-sm.png`,
        help: 'Individual account can pledge donations for a future date.',
    },
];
export const supportTiles = [
    {
        title: 'Donation',
        light: 'Wallet',
        route: '/individualdashboard/settings',
        image: `${iconRoot}/wallet.png`,
        help: 'Individual accounts can create virtual wallets to use when making donations.',
    },
    {
        title: 'Sponsorship',
        light: 'Tracking',
        route: '/individualdashboard/sponsortracking',
        image: `${iconRoot}/donwload-QR.png`,
        help: 'Donation scans from downloaded posters and QR codes can be associated with an individual account.',
    },
];
export const incentiveTiles = [
    {
        title: 'Referral',
        light: 'Program',
        route: '/account/referrals',
        image: `${iconRoot}/referral-program.png`,
        help: 'Invite friends and earn rewards through the referral program.',
    },
    {
        title: 'Rewards',
        light: 'Eligibility',
        route: '/individualdashboard/rewardeligibility',
        image: `${iconRoot}/self-checkout.png`,
        help: 'Individual account sponsorship is tracked and rewarded by GiveAnywhere and nonprofits.',
    },
];
export function activeSession(sessions) {
    return sessions.session();
}
export function openDirections(locationName, location) {
    const record = isRecord(location) ? location : {};
    const address = [
        locationName,
        stringValue(record['street_1']),
        stringValue(record['street_2']),
        stringValue(record['locality']),
        stringValue(record['city']),
        stringValue(record['province']),
        stringValue(record['state']),
        stringValue(record['postal_code']),
        stringValue(record['country_code']),
    ]
        .filter(Boolean)
        .join(', ');
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}&travelmode=driving&dir_action=navigate`, '_blank');
}
export function isRecord(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
export function numberValue(value) {
    const parsed = Number(value ?? 0);
    return Number.isFinite(parsed) ? parsed : 0;
}
export function stringValue(value) {
    return (typeof value === 'string' ? value : value === null || value === undefined ? '' : String(value)).trim();
}
