# Phase 8 Notes: Campaign Workflow Foundation

## Implemented

- Replaced `/dashboard/campaigns` placeholder with a real lazy-loaded campaigns page.
- Added campaign cards for:
  - campaign title and status
  - description or tagline
  - raised amount, goal, and progress
  - gift count
  - QR-code readiness
  - giving-link readiness
  - review and giving-page actions
- Added responsive campaign layout for desktop and mobile workspace views.
- Added typed campaign detail service methods:
  - `getCampaign`
  - `getCampaignInfo`
- Added centralized campaign endpoint keys:
  - `campaign`
  - `campaignInfo`
- Corrected campaign dashboard request payload from `type` to backend-aligned `account_type`.
- Added tests for campaign detail request payloads.

## Backend Contracts Identified

- `scanpay_get_organization_campaigns`
  - request: `account_id`, `status_state`
- `scanpay_get_campaign_dashboard_info`
  - request: `account_id`, `account_type`, `organization_id`, optional `qrcode_id`, optional `ein`
- `scanpay_get_campaign`
  - request: `account_id`, `campaign_id`
- `scanpay_get_campaign_info`
  - request: `account_id`, `campaign_id`

## Files Changed

- `src/app/app.routes.ts`
- `src/app/core/config/app-environment.ts`
- `src/app/core/workspace/workspace-api.service.spec.ts`
- `src/app/core/workspace/workspace-api.service.ts`
- `src/app/features/workspace/campaigns.page.ts`
- `src/environments/environment.prod.ts`
- `src/environments/environment.ts`
- `src/styles.css`
- `docs/phase-8-campaign-workflow-notes.md`

## Verification

- Unit tests: passed, 7 files and 19 tests.
- Production build: passed.

## Still Open

- Confirm the exact API Gateway route aliases for campaign list/detail endpoints.
- Replace `/dashboard/campaigns/new` with the real campaign creation workflow after its create/update contracts are validated.
- Add campaign detail page behavior after confirming which detail endpoint should be primary for editing versus display.
