# Phase 5 Notes: Authentication and API Integration

## Implemented

- Added centralized auth endpoint configuration to `environment.ts` and `environment.prod.ts`.
- Added typed authentication service methods for:
  - organization signup
  - individual signup
  - login
  - logout/session clearing
- Added browser session persistence through `AuthSessionService`, preserving the existing `currentUser` local storage key used by the prior Angular application.
- Added a bearer-token HTTP interceptor for authenticated API calls after login.
- Wired the signup page to submit through `AuthService`.
- Wired the login page to submit through `AuthService`.
- Updated auth pages to use the new GiveAnywhere logo asset.
- Added focused unit tests for:
  - organization signup payload mapping
  - individual signup two-step flow
  - login token storage
  - query parameter alias lookup

## Verified Backend Contracts

Organization signup aligns to the newer backend `CreateOrganizationRequest` contract:

- `username`
- `password`
- `email`
- `account_type`
- `subscription`
- `country_code`
- `currency_code`
- `EIN`
- `promo_code`
- `referral_code`

Login aligns to `AccountAPILogin`:

- `username`
- `password`

Individual account setup is implemented as the safest currently identified backend flow:

1. Create a base account using `CreateAccountRequest` with `account_type: "individual"`.
2. Complete individual account setup using `CreateIndividualRequest` with the returned `account_id`.

## Backward Compatibility

- Existing preserved attribution parameters remain supported across routes.
- Organization signup maps these aliases into backend fields:
  - promotion: `promo_code`, `promoCode`, `promocode`
  - referral: `referral_code`, `referralCode`, `referral`, `ref`
- Existing `currentUser` local storage behavior is preserved for authenticated sessions.

## Needs Confirmation Before Production Use

- Confirm API Gateway route paths for:
  - account login
  - create account
  - create individual
  - create organization
- Confirm whether individual account creation should immediately request processor onboarding, or whether that should happen only when a donor chooses to become a fundraiser/sponsor.
- Confirm post-login destination route once protected dashboard routes are migrated into the clean Angular application.

## Verification

- Unit tests: passed.
- Production build: passed.
- Local route checks: `/login`, `/register`, `/signup/organizationsignup`, and `/signup/individualsignup` returned HTTP 200 from the local dev server.
