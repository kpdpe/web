# Phase 11: Settings Workflow

## Scope

Added a route-backed workspace Settings page at `/dashboard/settings`.

This phase exposes organization/account settings as a read-only view. It does not enable profile updates yet.

## Backend Contract Used

The page uses the existing organization profile read contract:

- Endpoint: `/organization/profile`
- Request payload: `{ organization_id }`
- Source: `PlatformOrganizationAPI/OrganizationAPIGetOrganizationProfile/Function.cs`
- Model: `PlatformLibrary/OrganizationModel/OrganizationProfile.cs`

## Implemented

- Registered `/dashboard/settings` before the generic dashboard placeholder route.
- Added `SettingsPage` as a standalone Angular component.
- Extended the organization profile TypeScript summary model with known JSON fields from `OrganizationProfile`.
- Preserved referral and promotion query parameters across workspace navigation.
- Added responsive styles for profile, status, detail, and support panels.

## Customer-Facing Behavior

The page displays:

- Organization profile summary
- Subscription label
- Public organization details
- Contact fields
- GiveAnywhere sharing/referral fields
- Current session account context

## Deferred

Profile editing is deferred until the update contract is migrated and validated, including:

- `account_id`
- `organization_profile`
- Image and logo upload handling
- Staff-to-organization authorization behavior
- Required-field and validation behavior from the existing application

## Verification

- `pnpm test --watch=false`: passed
- `pnpm build`: passed
