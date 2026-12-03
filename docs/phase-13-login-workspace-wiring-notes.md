# Phase 13: Login and Workspace Wiring

## Scope

Hardened login/session handling so authenticated users can reach the post-login workspace pages.

## Implemented

- Login now sends the existing backend request shape with optional fields used by the backend login contract:
  - `username`
  - `password`
  - `new_password`
  - `session`
  - `mfa_type`
  - `otp_code`
  - `country_code`
- Login session mapping supports direct `TokenResponse` payloads and wrapped `token_response` payloads.
- Stored sessions under `currentUser` are normalized from both new camelCase keys and existing backend snake_case keys.
- Added an auth interceptor test confirming bearer tokens are attached to API calls after login.
- Preserved the existing `currentUser` local storage key for compatibility with the old Angular behavior.

## Workspace Pages Currently Wired

- `/dashboard`
- `/dashboard/campaigns`
- `/dashboard/campaigns/:campaignId`
- `/dashboard/supporters`
- `/dashboard/insights`
- `/dashboard/settings`

## Deferred

- MFA completion UI is not implemented yet.
- New-password-required UI is not implemented yet.
- Campaign create/edit write workflows remain deferred until write contracts are validated.
- Profile editing remains deferred until image/logo and staff authorization behavior are migrated.

## Verification

- `pnpm test --watch=false`: passed
- `pnpm build`: passed
