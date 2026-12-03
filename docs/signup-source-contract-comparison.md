# Organization signup contract comparison

Compared Web `origin/develop` organization signup component, AccountService, ApiPath and development environment with Web2.0 AuthService and signup page.

- Both POST to `https://api.gogiveanywhere.com/dev/organization`.
- Web sends lowercase `ein`; Web2.0 sent uppercase `EIN`. Web2.0 now matches Web exactly.
- Web explicitly sends `ignore_ein: false` and `fail_ein: false` during normal signup. Web2.0 now does the same and preserves `ignore_ein: true` for explicit EIN recovery.
- Both consume a top-level `account_id` response. Web observes the full Angular HTTP response and accesses `res.body`; Web2.0 observes the body directly. This is equivalent, not a missing response unwrap.
- Plan/billing, promo/referral and invitation context remain preserved. Nine-digit frontend EIN validation remains enforced.
- No live signup, AWS configuration change, backend edit, or deployment was performed in this comparison. The casing mismatch is confirmed; causation of the reported live failure is not established without the actual creation response or gateway mapping. Backend Json.NET model binding is case-insensitive, so a direct Lambda request alone does not prove casing caused that failure.

Automated verification uses mocked HTTP; successful test responses do not establish successful DEV account creation.
