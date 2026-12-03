# Backend contract reconciliation — September 26, 2026

Local code evidence only. No deployed API calls, payments, identity submissions, or database reads were performed. Source application reference: `origin/develop` at `11654ff19bbcde3f87a2e5565f4b336d122040fb`.

## Subscription pricing — resolved source of truth

`PlatformSubscriptionAPI/SubscriptionAPIService/SubscriptionManager.cs`, `GetSubscriptionAsync`, returns the organization's current subscription and available Start/Grow/Impact definitions loaded through `SubscriptionOperation.GetSubscriptionAsync`. `PlatformLibrary/OrganizationModel/OrganizationSubscription.cs` serializes these as `current_subscription_info`, `available_subscriptions`, `due_date`, `default_payment_source`, and `subscription_details`.

Each available subscription has `Name` and a `prices` dictionary keyed by billing cycle (`monthly`, `annually`), as defined in `PlatformLibrary/DataModel/Subscription/Subscription.cs`. `SubscriptionOperation.cs` copies the prices from the database. Frontend constants are not the authoritative charge amount. Missing or malformed prices must not become zero-dollar offers.

Source GET `/organization/{organizationId}/subscription` is already implemented by MyAccountService. Source PUT on that same URL accepts `{account_id, subscription_info, promo_code}`. Source passes `create_date`, `subscription`, `billing_cycle`, and `billing_id` in `subscription_info`. The backend DTO is `PlatformLibrary/SubscriptionModel/Request/UpdateSubscriptionRequest.cs`.

`UpdateSubscriptionAsync` rejects same-plan changes and downgrades; `ProcessUpdateSubscriptionAsync` can charge immediately. Tests must mock the request. A price displayed from the catalog is not a claim that a live upgrade or discount has been verified.

Promo preview and charging have different code paths: `PromoCodeOperation` computes a discount, while `ChargeBillingAsync` and scheduled billing have differing usage-count/new-promo handling. Do not guarantee a preview discount, infer a new financial rule, or execute a payment to investigate.

## Organization identity form — unresolved submission contract

Source `StripePrivacyComponent` sends an identity-data object to `AccountService.embeddingSession`, whose second argument is an account-type string used in GET `/{accountId}/onboarding/{accountType}`. This produces an invalid object-derived path rather than submitting the identity fields.

Verified alternatives exist: the hosted onboarding GET returns a URL; GET `/{accountId}/onboarding/session` creates an embedded account session. The processor request model contains identity fields, but the inspected local API mapping does not establish an approved HTTP method/path and identity-body mapping for this form. Do not invent a POST, send PII to a guessed endpoint, or claim the source privacy/storage promise is verified.

## Individual identity form — source POST is not identity submission

`PlatformLibrary/AccountModel/Request/CompleteCreateIndividualRequest.cs` contains only `account_id`. `PlatformAccountAPI/AccountAPIService/AccountService/AccountManager.cs`, individual completion, fetches processor-held identity, updates the local profile, and completes onboarding. It does not consume the legacy form's posted name, email, phone, last-four SSN, date of birth, or address.

Local Swagger lists POST `/individual/{accountId}/onboarded`, but does not establish the deployed Lambda mapping. The target may use its existing completion contract; it must not present that call as saving identity fields. User decision requested: replace the legacy forms with verified provider-hosted verification, or retain the exact forms as blocked pending an approved backend contract.

## EIN casing — resolved

The organization-creation request uses `PlatformLibrary/OrganizationModel/Request/CreateOrganizationRequest.cs`, with `[JsonProperty("EIN")]`. Target uppercase `EIN` is correct for that contract. A similarly named account DTO and lower-case response fields are different contracts. Preserve explicit `ignore_ein` retry, password re-entry, and source invitation keys `community_id`, `email_id`, `action_id`.

## Username-only email verification — unresolved account context

The inspected login path rejects unconfirmed accounts before returning a successful token response. The username resend API does not establish a returned account ID/type; verification requires an account ID. Do not manufacture an account identifier, authenticated session, or success response. Signup-originated verification with a real returned account ID is implemented separately.

## Source route defects distinguished from missing target pages

- `/onboarded` is resolved by the source individual guard: individual accounts continue to `/account/referrals`; other accounts to `/signup/stripe-verification`. Target now implements this callback with login continuation and retained query parameters.
- Standalone `/downloads` lacks the source component's input ID. Source populated hosts use the organization's general-fund QR. Target delegates the standalone URL to the existing organization host's Downloads tab, preserving query context and waiting for its real QR ID.
- Source `/auction/auctionitem` supplies neither `auctionid` nor `loadAuctionItems`; its working embedded host supplies them. Target has the context-bearing `/auction/:auctionid/auctionitem`. Do not fabricate an auction ID to match a route count.
- The four legacy nested pledge add/edit URLs do not supply the `contact_id` and `donor_pledge_id` consumed by their source components. Another source add page reads the typo `campa` and requires account type `pledge`. These are unresolved source contexts, not authorization to reinterpret a scheduled-payment ID as a donor pledge ID. Existing functional target pledge setup remains intact.
- Campaign edit `id` versus `updateId`, and pledge-history `organizaitonId/contactId` versus `organization_id/donor_contact_id`, retain identical concrete URL shapes and compatible consumer reads. No cosmetic parameter rename is needed.
