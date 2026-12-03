# Phase 4 Notes

## Scope Completed

- Rebuilt the Pricing page from a centralized Angular pricing model.
- Added Start, Grow, and Impact plan cards.
- Added the detailed comparison matrix.
- Added the approved SMS credits row:
  - Start: `0`
  - Grow: `500+ (Expandable)`
  - Impact: `2,000+ (Expandable)`
- Added transparent add-on content for contacts, emails, AI Assistant, White Label, Priority Support, and BI Export.
- Preserved `Start Free` and `Request a Demo` CTA patterns.
- Built the Angular signup page with:
  - Nonprofit organization account path.
  - Individual donor account path.
  - Organization EIN required for nonprofit organization signup.
  - Individual account fields in order: username, email, password.
  - No referral program link on individual account signup.
  - Promo/referral action links below the organization create-account button.
- Added tests for pricing plan foundations and SMS credit values.

## Query And Attribution Behavior

The pricing and signup CTAs preserve the central query-parameter set handled by `QueryParamPreservationService`, including promo, referral, campaign, organization, QR code, team, white-label, and UTM parameters.

## Deferred To Phase 5

- Actual backend signup submission.
- Actual login/authentication behavior.
- Token storage and redirect handling.
- Final endpoint confirmation for individual donor signup.
- Final confirmation of whether the legacy `/organization ` trailing-space endpoint was a production dependency or a bug.

## Pricing Decisions Still Needing Confirmation

- The legacy Angular page says GiveAnywhere is funded by optional tips, while the approved subscription model uses paid Grow and Impact plans.
- The exact Start-plan transaction category rule needs confirmation because prior preview content listed `2% per donation and 5% for other transactions`.
- The exact number of included Start fundraising channels should be confirmed against current production business rules.

## Validation

- `pnpm build`: passed.
- `pnpm test --watch=false`: passed.
- Pricing and signup routes returned HTTP 200 from the local dev server.

No deploy was performed.
