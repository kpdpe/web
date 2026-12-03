# Phase 12: Campaign Detail Workflow

## Scope

Added a route-backed read-only campaign detail page at `/dashboard/campaigns/:campaignId`.

This closes the route gap created by the Campaigns page review links.

## Backend Contracts Used

The page uses existing campaign read contracts:

- `/campaign`
- `/campaign/info`

Both use the validated payload shape:

```json
{
  "account_id": "organization-or-account-id",
  "campaign_id": "campaign-id"
}
```

## Implemented

- Registered `/dashboard/campaigns/:campaignId`.
- Added `CampaignDetailPage` as a standalone Angular component.
- Merged campaign and campaign-info responses for display.
- Preserved referral and promotion query parameters across workspace navigation.
- Added responsive styles for the campaign detail summary, progress panel, detail cards, and actions.

## Customer-Facing Behavior

The page displays:

- Campaign title and message
- Raised amount
- Goal amount
- Progress percentage
- Campaign status
- QR-code readiness
- Giving-link readiness
- Campaign code/slug
- Gift count
- Public giving page link when available

## Deferred

- Campaign editing remains deferred until update payloads and validation behavior are migrated.
- Campaign creation remains routed to the placeholder until its write workflow is validated.
- Campaign media upload and QR/poster management remain deferred.

## Verification

- `pnpm test --watch=false`: passed
- `pnpm build`: passed
