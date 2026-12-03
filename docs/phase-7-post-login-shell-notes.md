# Phase 7 Notes: Post-Login Shell Foundation

## Implemented

- Added an authenticated workspace foundation without copying the old React implementation.
- Added `authGuard` to protect post-login routes and redirect unauthenticated users to `/login` with `returnUrl`.
- Updated login to return authenticated users to the requested protected route, defaulting to `/dashboard`.
- Added a route-aware root shell so public marketing header/footer are hidden on workspace routes.
- Added protected routes:
  - `/dashboard`
  - `/workspace` redirecting to `/dashboard`
  - `/dashboard/:workflow` placeholder for staged workflow migration
- Added a typed `WorkspaceApiService` for the first identified backend dashboard contracts:
  - campaign dashboard summary
  - organization campaigns
  - organization profile
  - individual sponsored-campaign dashboard
- Added a clean dashboard page with:
  - workspace navigation
  - overview metrics
  - next-work actions
  - campaign activity list
  - graceful empty states when endpoint data is unavailable
- Added focused tests for:
  - unauthenticated dashboard redirect
  - authenticated guard pass-through
  - organization dashboard API payloads
  - individual sponsored dashboard payload
  - public shell hiding on workspace routes

## Files Changed

- `src/app/app.html`
- `src/app/app.routes.ts`
- `src/app/app.spec.ts`
- `src/app/app.ts`
- `src/app/core/auth/auth.guard.spec.ts`
- `src/app/core/auth/auth.guard.ts`
- `src/app/core/config/app-environment.ts`
- `src/app/core/workspace/workspace-api.service.spec.ts`
- `src/app/core/workspace/workspace-api.service.ts`
- `src/app/features/auth/login.page.ts`
- `src/app/features/workspace/dashboard.page.ts`
- `src/app/features/workspace/workspace-placeholder.page.ts`
- `src/environments/environment.prod.ts`
- `src/environments/environment.ts`
- `src/styles.css`
- `docs/phase-7-post-login-shell-notes.md`

## Backend Contracts Identified

- `scanpay_get_campaign_dashboard_info`
- `scanpay_get_organization_campaigns`
- `scanpay_get_organization_profile`
- `scanpay_get_sponsored_campaigns_dashboard_info`

## Verification

- Unit tests: passed, 7 files and 18 tests.
- Production build: passed.
- Local guard smoke check: `/dashboard` redirected unauthenticated users to `/login?returnUrl=%2Fdashboard`.

## Still Open

- Confirm the API Gateway route aliases for the centralized endpoint keys:
  - `campaignDashboard`
  - `organizationCampaigns`
  - `organizationProfile`
  - `sponsoredCampaignsDashboard`
- Validate real login response shape against production data before relying on organization/dashboard IDs for live accounts.
- Migrate operational workflows one at a time after each API contract and legacy behavior is validated.
