# Phase 1 Notes

## Scope Completed

- Scaffolded a clean Angular application in `E:\GiveAnywhere\NewWeb`.
- Used standalone components, Angular Router, strict TypeScript, and pnpm.
- Added the public route skeleton and legacy route aliases.
- Added centralized environment configuration.
- Added initial design tokens for typography, color, spacing, layout, radius, and responsive behavior.
- Added public shell components for header, mobile menu, and footer.
- Added query-parameter preservation infrastructure.
- Added skeleton API, authentication, SEO, and tracking services.
- Added a centralized pricing foundation model for later reconciliation.

## Compatibility Priorities For Phase 2

- Confirm whether the existing `/organization ` API path includes a meaningful trailing space or is a bug in the old Angular service.
- Confirm the real individual donor signup endpoint before wiring the individual account form.
- Confirm the production login endpoint, token shape, storage behavior, and redirect behavior.
- Confirm the authoritative pricing source before expanding the pricing page.
- Confirm the analytics provider and events before enabling tracking.
- Confirm whether Nonprofit Spotlight data is verified customer data or should be labeled as a product demonstration.

## Query Parameters Preserved

- `organizationid`
- `organizationId`
- `qrcode_id`
- `teamid`
- `teamId`
- `whitelabel`
- `promocode`
- `promoCode`
- `promo_code`
- `referral`
- `referralCode`
- `referral_code`
- `ref`
- `accountType`
- UTM attribution parameters

## Commands Run

- `pnpm build`
- `pnpm test --watch=false`

No lint script exists in the generated Angular project yet.
