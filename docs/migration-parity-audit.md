# Web to NewWeb Migration Parity Audit

Audit date: 2026-09-17

## Scope and Evidence

The complete authenticated legacy application used for this audit is the read-only snapshot at `migration/web-origin-develop`. The separate local `E:\GiveAnywhere\Web` checkout contains only the older public marketing/auth application and is not sufficient for authenticated-module comparison.

Evidence inspected:

- All legacy root and feature routing modules under `migration/web-origin-develop/src/app`
- All NewWeb routes in `src/app/app.routes.ts` and legacy redirects in `src/app/data/routes.model.ts`
- Legacy and NewWeb components, templates, services, guards, forms, and Syncfusion declarations
- NewWeb UI event bindings and their component/service paths
- NewWeb build and automated tests
- Representative authenticated runtime routes in the local application

Status meanings follow the requested audit vocabulary. `COMPLETE` means the route, UI, handlers, service/API path, and resulting state were inspected. `NEEDS MANUAL VERIFICATION` means the implementation is present but requires valid backend data or an external provider to prove the complete runtime chain.

## Parity Matrix

| Module | Page / workflow | Legacy route | NewWeb route | UI | API / actions | Syncfusion | Status | Fix / evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Public | Home | `/home` | `/home` | Modernized | Static/navigation | N/A | INTENTIONAL DIFFERENCE | NewWeb retains public navigation and CTA destinations. |
| Public | Platform and feature pages | `/solutions/**`, `/feature/**` | `/solutions` | Consolidated | Static/navigation | N/A | PARTIAL | Legacy deep feature URLs are not all preserved; see blockers. |
| Public | Pricing | `/pricing` | `/pricing` | Modernized | Monthly/annual and signup buttons wired | N/A | COMPLETE WITH INTENTIONAL DIFFERENCE | NewWeb uses current pricing composition. |
| Public | Partners | `/partners/**` | `/partners`, `/partners/:slug` | Modernized | Slug navigation wired | N/A | COMPLETE WITH INTENTIONAL DIFFERENCE | Dynamic route replaces three legacy child pages. |
| Public | About/contact/legal | `/aboutus`, `/contactus`, `/privacypolicy`, `/termsofservice` | `/about`, `/contact`, `/privacy-policy`, `/termsofservice` | Modernized | Legacy redirects present | N/A | COMPLETE WITH INTENTIONAL DIFFERENCE | Backward-compatible aliases in `routes.model.ts`. |
| Auth | Login and MFA/new-password challenge | `/auth/login` | `/login`, `/auth/login` | Modernized | Login -> API -> session -> role destination | Native form | COMPLETE | Auth session expiry is enforced and challenge handling is wired. |
| Auth | Forgot password | `/auth/forgotpassword` | `/auth/forgotpassword` | Ported | `POST /password/forgot` -> reset route | Native form | FIXED | Added recovery page and service contract. |
| Auth | Forgot username | `/auth/forgotusername` | `/auth/forgotusername` | Ported | `POST /login/username/forgot` -> success state | Native form | FIXED | Added recovery page and login link. |
| Auth | Update password | `/auth/updatepassword` | `/auth/updatepassword` | Ported | `PUT /password/forgot` -> login | Native form | FIXED | Added code/password validation and API flow. |
| Auth | Email verification / EIN check | `/auth/emailverification`, `/auth/eincheck` | None | Missing | Missing | N/A | MISSING | Requires signup-state and onboarding contract port. |
| Signup | Organization and individual signup | `/signup/organizationsignup`, `/signup/individualsignup` | Same plus aliases | Modernized | Account/organization/individual APIs wired | Native form | NEEDS MANUAL VERIFICATION | Requires live Cognito/Stripe onboarding QA. |
| Signup | Stripe onboarding/privacy/verification and determination letter | `/signup/account-onboarding`, `/signup/stripe-*`, `/signup/uploaddeterminationletter`, `/signup/nonprofitinfo` | None | Missing | Missing | N/A | MISSING | Baseline blocker for organization onboarding. |
| Console | Organization dashboard | `/dashboard` | `/dashboard` | Ported | Navigation cards wired | N/A | NEEDS MANUAL VERIFICATION | Organization-only role enforcement fixed centrally. |
| Console | Individual dashboard | `/individualdashboard` | Same | Ported from web design | Navigation cards wired | N/A | NEEDS MANUAL VERIFICATION | Individual guard and page links inspected. |
| Campaign | List/add/edit | `/campaign`, `/campaign/add`, `/campaign/edit/:campaignId` | Same | Ported | Grid/create/update/delete and API service wired | Grid/forms | NEEDS MANUAL VERIFICATION | Live create/edit/delete requires organization data. |
| Campaign | Updates and intake | `/campaign/managecampaignupdates/**` | Same plus `/campaign/:campaignId/setupintake` | Ported | Add/edit/delete/save wired | Grid/accordion/inputs | FIXED | Restored legacy intake deep link. |
| Store | Stores/items/inventory/attributes/promos/orders | `/store/**` | `/store/**` | Ported | CRUD, order, inventory and export actions wired | Grids/forms/dialogs | NEEDS MANUAL VERIFICATION | Route families and service calls inspected; transaction QA remains. |
| Events | Events/attributes/tickets/orders/pricing/promos | `/event/**` | `/event/**` | Ported | CRUD/action handlers and services wired | Grids/forms/date controls | NEEDS MANUAL VERIFICATION | Route family is represented. |
| Raffles | Raffles/prizes/drawing/winners/promos | `/raffle/**` | `/raffle/**` | Ported | CRUD, drawing and winner actions wired | Grids/forms | NEEDS MANUAL VERIFICATION | NewWeb also exposes orders. |
| Auctions | Auctions/items/winners | `/auction/**` | `/auction/**` | Ported | CRUD/download paths wired | Grids/forms | PARTIAL | Legacy `/auction/auctionitem` has no exact context-free equivalent. |
| Classes | Classes/enrollment/orders/promos | `/class/**` | `/class/**` | Ported | CRUD and service calls wired | Grids/forms | NEEDS MANUAL VERIFICATION | Route family represented. |
| Classes | Transportation and pickups | `/class/transportation-service/**`, `/class/scheduled-pickups/**` | Same | Ported | CRUD/update wired | Grids/forms/time picker | FIXED | Corrected service-provider State/City/Zip grid collapse. |
| CRM | Contacts/groups/notes/documents/pledges/payments | `/crm/**` | Same | Ported | UI -> handler -> service/API paths wired | Grids/forms/upload | NEEDS MANUAL VERIFICATION | Organization role enforcement fixed. |
| CRM | Email marketing/senders/templates/send | `/crm/email-*` | Same | Ported to source layout | Send/schedule/trigger APIs wired | Tabs/dropdowns/multiselect | NEEDS MANUAL VERIFICATION | Runtime visual check completed; provider delivery needs QA. |
| CRM | Social outreach | `/crm/socialplatforms` | Same | Newer implementation | Connect/callback/post/history services wired | Tabs/forms/grid | NEEDS MANUAL VERIFICATION | OAuth provider credentials required. |
| CRM | SMS | No legacy campaign route | `/crm/sms` | Newer preview | No send workflow | Tabs | INTENTIONAL DIFFERENCE | Clearly labeled coming soon; not legacy parity scope. |
| Reporting | Overview/campaign/donor/new donor | `/reports/**` | Same | Ported | Filters/load/export handlers present | Tabs/grids/date range | NEEDS MANUAL VERIFICATION | Legacy itself marks portions coming soon; live report data required. |
| Staff | List/add/edit/permissions | `/staffmember/**` | Same | Ported | CRUD and permission payload wired | Grid/forms | NEEDS MANUAL VERIFICATION | Organization-only access now enforced. |
| Community | General info/members/media/spotlight | `/community`, `/community/accept` | Same | Ported to source layout | CRUD/search/invite/message/join wired | Grid/dialog/multiselect | NEEDS MANUAL VERIFICATION | Invitation deep link remains public. |
| Personalization | Home page personalization | `/personalization` | Same | Ported | Load/save/upload actions wired | Tabs/forms/color controls | NEEDS MANUAL VERIFICATION | Organization-only access now enforced. |
| Operations | Referrals/spotlight/resources | `/operations/**` | Same plus `/operations/resources` | Ported | CRUD and publishing actions wired | Tabs/grids/forms | NEEDS MANUAL VERIFICATION | Legacy operations role is approximated by organization/staff until privilege-level guard is restored. |
| Resources | Public Resource Center | Legacy had no equivalent center | `/resources/**` | New Web 2.0 capability | Search/filter/detail APIs wired | Grid/list/form controls | NEEDS MANUAL VERIFICATION | Public API content and responsive QA required. |
| Resources | Publishing | N/A / operations extension | `/operations/resources` | New capability | Draft/publish/upload wired | Editor/forms | NEEDS MANUAL VERIFICATION | Requires publisher privileges and live storage. |
| AI Assistant | Chat/journey/completed outreach | `/ai-assistant/**` | Same | Ported | Chat, assets, journey and completed result calls wired | Forms/dropdowns | NEEDS MANUAL VERIFICATION | Organization-only access fixed; model backend required. |
| Account | Profile/security/messages/referrals/banking | `/account/**` | Same | Ported | Load/update/actions wired | Tabs/forms/grids/dialogs | NEEDS MANUAL VERIFICATION | Shared-account routes retained. |
| Account | Organization profile/subscription/social | `/account/**` | Same | Ported/modernized | Load/update/connect actions wired | Tabs/forms | FIXED | Organization-only role enforcement restored. |
| Individual | Find & Give | `/individualdashboard/individualdonor` | Same | Ported from web | Search/select/navigation wired | Grid/dropdowns/radio | NEEDS MANUAL VERIFICATION | Requires live organization search. |
| Individual | Track donations | `/individualdashboard/individualtrackdonation` | Same | Ported | Data load/filter actions wired | Grid | NEEDS MANUAL VERIFICATION | Requires donor history. |
| Individual | Recurring and pledge donations | Legacy route family | Same plus aliases | Ported | Create/edit/cancel/load APIs wired | Grid/forms/date/dropdowns | NEEDS MANUAL VERIFICATION | Payment execution must be tested with a safe processor account. |
| Individual | Wallet/payment sources | `/individualdashboard/settings`, root payment routes | Same | Partial | Listing/verification APIs wired | Grid/forms | PARTIAL | Card entry is still a Stripe placeholder; see blockers. |
| Individual | Sponsorship/referrals/rewards | Legacy dashboard pages | Same plus referrals | Ported/extended | Data load and form actions wired | Grids/forms | NEEDS MANUAL VERIFICATION | Legacy rewards page was also marked coming soon. |
| Individual | Team invitation/captain | `/team/member/invite`, `/team/captain/**` | Same | Ported | Accept/update APIs wired | Forms | NEEDS MANUAL VERIFICATION | Tokenized deep links require real invitations. |
| Billing | Billing/confirm payment/root payment sources | `/billing`, `/confirmpayment/**`, `/paymentsources` | No exact equivalents | Missing | Missing | N/A | MISSING | Baseline blocker for subscription payment completion. |
| White label | Recurring/pledge signup | `/whitelabelrecurringsignup/**`, `/whitelabelpledgesignup/**` | No exact equivalents | Missing | Missing | N/A | MISSING | Baseline blocker if active external links still use these routes. |
| Public giving | Sponsor pages | `/sponsor`, `/sponsor/:ownerId/:campaignId` | `/sponsornonprofit` only | Partial | Different workflow | Forms/grid | PARTIAL | Public sponsor deep links need product/API confirmation. |

## Fixed During This Pass

1. Restored role parity for generic-guarded organization routes. Individual accounts are redirected away from organization-only modules while shared authenticated account routes remain available.
2. Added guard tests for organization-only and shared-route behavior.
3. Ported Forgot Password, Forgot Username, and Update Password routes and backend contracts.
4. Added account recovery links to Login.
5. Restored the legacy Campaign intake setup deep link.
6. Retained and verified the immediately preceding Class transportation address-layout fix.

## Remaining Gaps

### Blocking

| Module | Route | Gap | Legacy reference | Why not automatically fixed | Recommended action |
| --- | --- | --- | --- | --- | --- |
| Signup | `/auth/emailverification`, `/auth/eincheck`, `/signup/account-onboarding`, `/signup/stripe-*`, `/signup/uploaddeterminationletter`, `/signup/nonprofitinfo` | Onboarding sequence is incomplete. | Legacy auth/signup components and account service | Requires Cognito verification, Stripe Connect state, and determination-letter storage contracts to be validated together. | Port as one end-to-end onboarding slice and test with organization and individual test accounts. |
| Billing | `/billing`, `/confirmpayment/:intentid/:intentsecretkey`, `/paymentsources` | Subscription payment and confirmation routes are absent. | Legacy root routing and billing/payment components | Redirecting to account tabs would lose payment intent parameters and completion behavior. | Port payment intent confirmation and billing APIs before baseline approval. |
| Individual wallet | `/addcard`, `/addbank` | Card fields are visual placeholders rather than mounted Stripe Elements. | Legacy payment-source components | Processor initialization requires publishable key/setup-intent runtime validation. | Integrate Stripe Elements and exercise setup, failure, verification, and refresh states. |
| White label | `/whitelabelrecurringsignup/**`, `/whitelabelpledgesignup/**` | External signup/deep-link flows are absent. | Legacy white-label modules | Active external-link usage and current campaign-domain ownership must be confirmed. | Inventory inbound links, then port or provide parameter-preserving redirects. |

### Non-Blocking or Product Confirmation Required

| Module | Route | Gap | Recommended action |
| --- | --- | --- | --- |
| Public feature pages | `/feature/**`, detailed `/solutions/**` | Consolidated into current Platform page; old deep links fall through. | Add explicit legacy redirects after marketing confirms canonical destinations. |
| Auction | `/auction/auctionitem` | Legacy context-free item route has no direct NewWeb equivalent. | Confirm whether it should select an auction or redirect to `/auction`. |
| Public sponsor | `/sponsor/**` | NewWeb has a different authenticated sponsor-nonprofit workflow. | Confirm whether public campaign sponsorship remains supported. |
| Root utilities | `/unsubscribe`, `/redirect`, `/onboarded`, `/downloads` | No equivalent routes were found. | Confirm active email/payment links and port only active contracts. |
| Operations permissions | `/operations/**` | Legacy used a dedicated operations guard; NewWeb currently permits organization/staff accounts. | Add privilege-based authorization once the canonical privilege keys are confirmed. |
| CRM SMS | `/crm/sms` | UI is explicitly coming soon and has no legacy send campaign equivalent. | Keep out of baseline parity claims or define a new product/API scope. |

## Baseline Readiness

1. **Have all routes in web been accounted for?** Yes in the inventory; no, not all have NewWeb equivalents.
2. **Have all modules been accounted for?** Yes at module level.
3. **Have all major pages been accounted for?** Yes in the grouped page/route matrix; several onboarding, billing, white-label, and utility pages remain missing.
4. **Have interactive UI elements been traced to working handlers?** Representative and major module actions were statically traced; complete live execution remains pending where backend data/providers are required.
5. **Have API integrations been compared?** Major feature services and high-risk missing flows were compared. Live response-shape verification remains required.
6. **Have Syncfusion controls been compared?** Major grids, forms, tabs, dialogs, filters, paging, and export surfaces were inspected. Runtime data behavior still needs manual QA.
7. **Have organization workflows been reviewed?** Yes; role enforcement was fixed, but onboarding/billing are blockers.
8. **Have individual workflows been reviewed?** Yes; wallet card setup remains a blocker.
9. **Has the Resource Center been reviewed?** Yes statically; publishing and public-content runtime QA remain.
10. **Does Web 2.0 build successfully?** Verified after the fixes in this pass.
11. **Are there remaining migration blockers?** Yes: onboarding, billing/payment confirmation, Stripe wallet setup, and potentially active white-label deep links.
12. **What still requires manual QA?** Provider-backed auth, Stripe, email/social delivery, live CRUD, report exports, uploads, invitations, role privileges, and responsive/browser coverage.

## Baseline Decision

**Not ready for unconditional replacement of legacy Web.** NewWeb covers the principal authenticated modules and most route families, but the blocking payment/onboarding flows above materially prevent full replacement. It is suitable as the continuing development branch once those blockers are assigned and legacy external deep links are frozen or mapped.
