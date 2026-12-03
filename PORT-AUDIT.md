# Web to NewWeb Port Audit

Last updated: 2026-09-17

This is the persistent UI regression and port-completion checklist. The legacy source is read-only at `migration/web-origin-develop`. The separate `E:\GiveAnywhere\Web` checkout contains only an older public site and is not the complete authenticated application.

## Executive Summary

- Legacy route declarations discovered: **270** across **34** routing modules.
- NewWeb route declarations discovered: **201**, plus generated resource collection routes and legacy redirects.
- NewWeb feature TypeScript files inspected: **84**.
- NewWeb Syncfusion template elements discovered: **877**.
- Static router-link scan: **no unmatched static route roots**.
- Browser-tested this pass: account recovery, role redirect, and all eight principal individual-console pages.
- Build: **PASS**.
- Automated tests: **78 PASS** across **17** test files.
- Baseline status: **BLOCKED** by onboarding, billing/payment confirmation, Stripe wallet mounting, and unresolved white-label deep-link requirements.

The deeper API/action comparison and blocker rationale are in [docs/migration-parity-audit.md](docs/migration-parity-audit.md).

## Page Audit Matrix

`VERIFIED` is used only where the current browser session exercised the route and produced no visible route error. Provider-backed submission is separately marked blocked where it could not safely be completed.

| Module | Page | Old Route | New Route | Visual | Controls | Functionality | API | Responsive | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Public | Home | `/home` | `/home` | Inspected | Links present | Static only | N/A | NOT CHECKED | PARTIAL |
| Public | Platform | `/solutions/**`, `/feature/**` | `/solutions` | Consolidated | Present | Legacy child URLs incomplete | N/A | NOT CHECKED | PARTIAL |
| Public | Pricing | `/pricing` | `/pricing` | Inspected | Billing toggle/CTAs wired | Navigation tested previously | N/A | NOT CHECKED | FIXED |
| Public | Partners | `/partners/**` | `/partners/:slug` | Modernized | Links wired | Dynamic slug page | N/A | NOT CHECKED | PARTIAL |
| Public | About | `/aboutus` | `/about` | Modernized | Links wired | Redirect present | N/A | NOT CHECKED | FIXED |
| Public | Contact | `/contactus` | `/contact` | Modernized | Contact links | Redirect present | N/A | NOT CHECKED | FIXED |
| Public | Privacy | `/privacypolicy` | `/privacy-policy` | Modernized | Links | Redirect present | N/A | NOT CHECKED | FIXED |
| Public | Data deletion | `/dataDeletionPolicy` | `/data-deletion-policy` | Modernized | Links | Redirect present | N/A | NOT CHECKED | FIXED |
| Public | Terms | `/termsofservice` | `/termsofservice` | Modernized | Links | Loads | N/A | NOT CHECKED | PARTIAL |
| Auth | Login | `/auth/login` | `/login`, `/auth/login` | Inspected | Form/MFA/new-password | Session/role redirect wired | `/login` | Laptop | VERIFIED |
| Auth | Forgot password | `/auth/forgotpassword` | Same | Ported | Form works | Request -> reset navigation | `POST /password/forgot` | Laptop | VERIFIED |
| Auth | Forgot username | `/auth/forgotusername` | Same | Ported | Form works | Success handling wired | `POST /login/username/forgot` | NOT CHECKED | FIXED |
| Auth | Update password | `/auth/updatepassword` | Same | Ported | Validation works | Reset -> login navigation | `PUT /password/forgot` | NOT CHECKED | FIXED |
| Auth | Email verification | `/auth/emailverification` | Missing | Missing | Missing | Missing | Legacy account API | N/A | MISSING |
| Auth | EIN check | `/auth/eincheck` | Missing | Missing | Missing | Missing | Legacy account API | N/A | MISSING |
| Signup | Organization signup | `/signup/organizationsignup` | Same | Modernized | Form wired | Create flow present | Account/organization | NOT CHECKED | BLOCKED |
| Signup | Individual signup | `/signup/individualsignup` | Same | Modernized | Form wired | Create flow present | Account/individual | NOT CHECKED | BLOCKED |
| Signup | Account onboarding | `/signup/account-onboarding` | Missing | Missing | Missing | Stripe onboarding missing | Stripe/session | N/A | MISSING |
| Signup | Stripe privacy | `/signup/stripe-privacy` | Missing | Missing | Missing | Missing | N/A | N/A | MISSING |
| Signup | Stripe verification | `/signup/stripe-verification` | Missing | Missing | Missing | Missing | Stripe/account | N/A | MISSING |
| Signup | Determination letter | `/signup/uploaddeterminationletter` | Missing | Missing | Missing | Upload missing | Storage/account | N/A | MISSING |
| Signup | Nonprofit information | `/signup/nonprofitinfo` | Missing | Missing | Missing | Missing | Organization | N/A | MISSING |
| Organization | Management console | `/dashboard` | Same | Compared previously | Cards wired | Role redirect fixed | Dashboard APIs | Laptop | PARTIAL |
| Organization | Home configuration | `/organization-dashboard` | Same | Inspected | Tabs/forms/upload | Handlers/services wired | Organization config | NOT CHECKED | PARTIAL |
| Campaign | List | `/campaign` | Same | Inspected | Grid/search/actions | Service wired | Campaign APIs | NOT CHECKED | PARTIAL |
| Campaign | Add/edit | `/campaign/add`, `/campaign/edit/:campaignId` | Same | Inspected | Forms/tabs/buttons | Save/update wired | Campaign APIs | NOT CHECKED | PARTIAL |
| Campaign | Updates | `/campaign/managecampaignupdates/:campaignId/**` | Same | Inspected | Add/edit/delete | Services wired | Update APIs | NOT CHECKED | PARTIAL |
| Campaign | Intake setup | `/campaign/managecampaignupdates/:campaignId/setupintake` | Same plus canonical route | Inspected | Accordion/forms | Deep link restored | Campaign intake | NOT CHECKED | FIXED |
| Store | Stores | `/store`, `/store/add`, `/store/edit/:storeid` | Same | Inspected | Grid/forms/actions | CRUD wired | Store APIs | NOT CHECKED | PARTIAL |
| Store | Items | `/store/:storeid/item/**` | Same | Inspected | Grid/forms/actions | CRUD wired | Store item APIs | NOT CHECKED | PARTIAL |
| Store | Inventory | `/store/inventory/**` | Same | Inspected | Grid/actions | Update wired | Inventory APIs | NOT CHECKED | PARTIAL |
| Store | Attributes | `/store/attributes/**` | Same | Inspected | Grid/forms | CRUD wired | Attribute APIs | NOT CHECKED | PARTIAL |
| Store | Promo codes | `/store/promocodes/**` | Same | Inspected | Grid/forms | CRUD wired | Promo APIs | NOT CHECKED | PARTIAL |
| Store | Orders | `/store/orders`, `/store/orderedit/:orderid` | Same | Inspected | Grid/edit | Update wired | Order APIs | NOT CHECKED | PARTIAL |
| Events | Events | `/event`, `/event/add`, `/event/edit/:eventid` | Same | Inspected | Grid/forms | CRUD wired | Event APIs | NOT CHECKED | PARTIAL |
| Events | Attributes | `/event/attributes/**` | Same | Inspected | Grid/forms | CRUD wired | Attribute APIs | NOT CHECKED | PARTIAL |
| Events | Ticket types | `/event/:eventid/tickettypes/**` | Same | Inspected | Grid/forms | CRUD wired | Ticket APIs | NOT CHECKED | PARTIAL |
| Events | Orders | `/event/orders`, `/event/orderedit/:orderid` | Same | Inspected | Grid/edit | Update wired | Order APIs | NOT CHECKED | PARTIAL |
| Events | Price categories | `/event/pricecategory/**` | Same | Inspected | Grid/forms | CRUD wired | Pricing APIs | NOT CHECKED | PARTIAL |
| Events | Promo codes | `/event/promocodes/**` | Same | Inspected | Grid/forms | CRUD wired | Promo APIs | NOT CHECKED | PARTIAL |
| Raffle | Raffles | `/raffle`, `/raffle/add`, `/raffle/edit/:raffleid` | Same | Inspected | Grid/forms | CRUD wired | Raffle APIs | NOT CHECKED | PARTIAL |
| Raffle | Prizes | `/raffle/:raffleid/prizes/**` | Same | Inspected | Grid/forms | CRUD wired | Prize APIs | NOT CHECKED | PARTIAL |
| Raffle | Drawing/winners | `/raffle/drawing/:raffleid`, `/raffle/winners/**` | Same | Inspected | Draw/detail actions | Services wired | Drawing APIs | NOT CHECKED | PARTIAL |
| Raffle | Promo codes | `/raffle/promocodes/**` | Same | Inspected | Grid/forms | CRUD wired | Promo APIs | NOT CHECKED | PARTIAL |
| Auction | Auctions | `/auction`, `/auction/add`, `/auction/edit/:auctionid` | Same | Inspected | Grid/forms | CRUD wired | Auction APIs | NOT CHECKED | PARTIAL |
| Auction | Items | `/auction/:auctionid/auctionitem/**` plus legacy context-free route | Context routes present | Inspected | Grid/forms | CRUD wired | Item APIs | NOT CHECKED | PARTIAL |
| Auction | Winners/downloads | `/auction/winners/:auctionid` | Same plus downloads | Inspected | Grid/download | Services wired | Auction APIs | NOT CHECKED | PARTIAL |
| Class | Classes | `/class`, `/class/add`, `/class/edit/:classid` | Same | Inspected | Grid/forms | CRUD wired | Class APIs | NOT CHECKED | PARTIAL |
| Class | Enrollment/orders | `/class/enrollment`, `/class/orders/**` | Same | Inspected | Grid/edit | Services wired | Enrollment/order APIs | NOT CHECKED | PARTIAL |
| Class | Promo codes | `/class/promocodes/**` | Same | Inspected | Grid/forms | CRUD wired | Promo APIs | NOT CHECKED | PARTIAL |
| Class | Transportation | `/class/transportation-service/**` | Same | Fixed | Grid/forms | CRUD wired | Provider APIs | Laptop | FIXED |
| Class | Scheduled pickups | `/class/scheduled-pickups/**` | Same | Inspected | Grid/detail/update | Service wired | Pickup APIs | NOT CHECKED | PARTIAL |
| CRM | Contacts | `/crm/contacts/**` | Same | Compared previously | Grid/search/CRUD | Services wired | CRM APIs | Laptop | PARTIAL |
| CRM | Contact groups | `/crm/contact-group/**` | Same | Compared previously | Grid/forms | Services wired | CRM APIs | NOT CHECKED | PARTIAL |
| CRM | Notes/documents | `/crm/contacts/:id/contact-notes|documents/**` | Same | Inspected | Grid/upload/forms | Services wired | CRM APIs | NOT CHECKED | PARTIAL |
| CRM | Pledges/payments | `/crm/contacts/:id/contact-pledge/**` | Same | Inspected | Grid/forms | Services wired | CRM APIs | NOT CHECKED | PARTIAL |
| CRM | Email dashboard | `/crm/email-marketing` | Same | Browser-compared | Tabs/grid/actions | Load/navigation wired | Email APIs | Laptop | FIXED |
| CRM | Sender addresses | `/crm/email-marketing/from-emails/**` | Same | Browser-compared | Grid/CRUD | Services wired | Sender APIs | Laptop | FIXED |
| CRM | Templates | `/crm/email-templates/**` | Same | Browser-compared | Grid/editor/forms | Services wired | Template APIs | Laptop | FIXED |
| CRM | Send email | `/crm/email/create`, `/crm/email/edit/:id/:type` | Same | Browser-compared | Syncfusion tabs/forms | Send/schedule/trigger wired | Email APIs | Laptop | FIXED |
| CRM | Social outreach | `/crm/socialplatforms` | Same | Browser-compared | Tabs/connect/post/grid | OAuth/services wired | Social APIs | Laptop | BLOCKED |
| CRM | SMS | No legacy campaign page | `/crm/sms` | Browser-compared | Tab only | Product says coming soon | None | Laptop | BLOCKED |
| Reports | Overview | `/reports` | Same | Compared previously | Tabs/filters/grid | Services wired | Report APIs | NOT CHECKED | PARTIAL |
| Reports | Campaign summary | `/reports/campaignsummary` | Same | Compared previously | Filters/grid/export | Services wired | Report APIs | NOT CHECKED | PARTIAL |
| Reports | Donor summary | `/reports/donorsummary` | Same | Compared previously | Filters/grid/export | Services wired | Report APIs | NOT CHECKED | PARTIAL |
| Reports | New donor list | `/reports/newdonorlist` | Same | Compared previously | Filters/grid/export | Services wired | Report APIs | NOT CHECKED | PARTIAL |
| Staff | List/add/edit | `/staffmember/**` | Same | Inspected | Grid/forms/permissions | CRUD wired | Staff APIs | NOT CHECKED | PARTIAL |
| Community | General information | `/community` | Same | Browser-compared | Forms/upload | Save wired | Community APIs | Laptop | FIXED |
| Community | Members/invitations | `/community` tabs | Same | Browser-compared | Grid/dialog/search | Actions wired | Community APIs | Laptop | PARTIAL |
| Community | Media/spotlight | `/community` tabs | Same | Browser-compared | Multiselect/grid | Actions wired | Community APIs | Laptop | PARTIAL |
| Community | Accept invitation | `/community/accept` | Same | Inspected | Accept action | Service wired | Community APIs | NOT CHECKED | PARTIAL |
| Personalization | Home page | `/personalization` | Same | Inspected | Tabs/forms | Save/upload wired | Personalization APIs | NOT CHECKED | PARTIAL |
| Operations | Referrals | `/operations`, `/operations/add|edit/**` | Same | Inspected | Tabs/grid/forms | CRUD wired | Operations APIs | NOT CHECKED | PARTIAL |
| Operations | Spotlight | `/operations/spotlight/**` | Same | Inspected | Grid/forms | CRUD wired | Operations APIs | NOT CHECKED | PARTIAL |
| Resources | Public center | No full legacy equivalent | `/resources/**` | New | Search/filter/detail | Services wired | Resource APIs | NOT CHECKED | BLOCKED |
| Resources | Publishing | Operations extension | `/operations/resources` | New | Editor/upload/publish | Services wired | Resource/storage APIs | NOT CHECKED | BLOCKED |
| AI | Assistant/chat/journey/results | `/ai-assistant/**` | Same | Inspected | Forms/history/actions | Services wired | AI APIs | NOT CHECKED | BLOCKED |
| Account | Profile | `/account/profile` | Same | Inspected | Form/upload | Save wired | Account APIs | NOT CHECKED | PARTIAL |
| Account | Organization | `/account/organizationprofile` | Same | Inspected | Form | Save wired | Organization APIs | NOT CHECKED | PARTIAL |
| Account | Security | `/account/changepassword` | Same | Inspected | Password/MFA forms | Actions wired | Account APIs | NOT CHECKED | PARTIAL |
| Account | Messages | `/account/messages` | Same | Inspected | Grid/dialog | Actions wired | Message APIs | NOT CHECKED | PARTIAL |
| Account | Referrals | `/account/referrals` | Same | Inspected | Form/grid | Actions wired | Referral APIs | NOT CHECKED | PARTIAL |
| Account | Banking | `/account/bankingactivities` | Same | Inspected | Grid | Load wired | Payment APIs | NOT CHECKED | PARTIAL |
| Account | Subscription | `/account/subscription` | Same | Inspected | Controls | Actions wired | Subscription APIs | NOT CHECKED | PARTIAL |
| Account | Social platforms | `/account/socialplatforms/**` | Same | Modernized | Connect/callback | Services wired | OAuth APIs | NOT CHECKED | BLOCKED |
| Individual | Console | `/individualdashboard` | Same | Browser-tested | Cards/links | Routes load | Dashboard APIs | Laptop | VERIFIED |
| Individual | Find & Give | `/individualdashboard/individualdonor` | Same | Browser-tested | Radio/search/grid | Route and controls load | Search APIs | Laptop | VERIFIED |
| Individual | Track donations | `/individualdashboard/individualtrackdonation` | Same | Browser-tested | Grid/search | Route loads | Donation APIs | Laptop | VERIFIED |
| Individual | Recurring donations | `/individualdashboard/recurringdonations` | Same | Browser-tested | Grid/actions | Route loads | Schedule APIs | Laptop | VERIFIED |
| Individual | Pledge donations | `/individualdashboard/pledgedonation/**` | Same | Browser-tested | Grid/actions | Route loads | Pledge APIs | Laptop | VERIFIED |
| Individual | Donation wallet | `/individualdashboard/settings` | Same | Browser-tested | Grid/add/verify links | Listing loads | Wallet APIs | Laptop | VERIFIED |
| Individual | Add card | `/addcard` | Same | Inspected | Placeholder fields | Stripe Element absent | Setup-intent incomplete | NOT CHECKED | FAIL |
| Individual | Add/verify bank | `/addbank`, `/verifybankaccount/:id` | Same | Inspected | Forms | Services wired | Wallet APIs | NOT CHECKED | PARTIAL |
| Individual | Sponsorship tracking | `/individualdashboard/sponsortracking` | Same | Browser-tested | Grid/actions | Route loads | Sponsor APIs | Laptop | VERIFIED |
| Individual | Rewards eligibility | `/individualdashboard/rewardeligibility` | Same | Browser-tested | Grid | Route loads | Legacy also incomplete | Laptop | VERIFIED |
| Individual | Referrals | New route | `/individualdashboard/referrals` | Inspected | Form/grid | Actions wired | Referral APIs | NOT CHECKED | PARTIAL |
| Individual | Giving setup/history | `/individual/recuringsetup/**`, pledge-history routes | Same | Inspected | Syncfusion forms/grids | Services wired | Donation APIs | NOT CHECKED | BLOCKED |
| Team | Invite/captain | `/team/member/invite`, `/team/captain/**` | Same | Inspected | Forms/grid | Services wired | Team APIs | NOT CHECKED | BLOCKED |
| Billing | Billing | `/billing` | Missing | Missing | Missing | Missing | Billing APIs | N/A | MISSING |
| Billing | Confirm payment | `/confirmpayment/:intentid/:intentsecretkey` | Missing | Missing | Missing | Missing | Payment APIs | N/A | MISSING |
| Billing | Payment sources | `/paymentsources` | No exact root equivalent | Partial | Partial | Parameter/workflow mismatch | Payment APIs | N/A | MISSING |
| White label | Recurring signup | `/whitelabelrecurringsignup/**` | Missing | Missing | Missing | Missing | Signup APIs | N/A | MISSING |
| White label | Pledge signup | `/whitelabelpledgesignup/**` | Missing | Missing | Missing | Missing | Signup APIs | N/A | MISSING |
| Public sponsor | Sponsor campaign | `/sponsor/**` | No equivalent | Missing | Missing | Different authenticated flow only | Sponsor APIs | N/A | MISSING |
| Utility | Unsubscribe | `/unsubscribe` | Missing | Missing | Missing | Missing | CRM API | N/A | MISSING |
| Utility | Redirect/onboarded/downloads | Legacy root routes | Missing | Missing | Missing | Missing | Mixed | N/A | MISSING |

## Shared Fixes Made

1. Organization-only route enforcement was restored without blocking shared individual account routes.
2. Auth recovery was ported using the legacy API contracts.
3. The Campaign intake legacy deep link was restored.
4. The Class transportation address row now uses three stable equal columns.
5. Duplicate individual footers were removed from feature components; the application shell is the single footer owner.
6. A reusable `TabSectionHeadingComponent` now supplies consistent semantic headings for tab content instead of page-specific heading CSS.

## Tab Section Heading Audit

The source was re-scanned for Syncfusion tabs, `role="tablist"`, router-backed side tabs, active-tab signals, and nested tab states. `Controls/API` records static handler/service verification; organization-only tabs still require browser execution with an authorized organization session.

| Module | Page | Tab | Old Route | New Route | Section Heading | Visual | Controls | API | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Store | Management | Stores, Items, Inventory, Attributes, Orders, Promo Codes | `/store/**` | Same | ADDED | Shared style | Route/actions wired | Services wired | FIXED |
| Events | Management | Events, Attributes, Price Categories, Promo Codes, Orders, Ticket Types | `/event/**` | Same | ADDED | Shared style | Route/actions wired | Services wired | FIXED |
| Classes | Management | Classes, Enrollment, Orders, Promo Codes, Transportation, Scheduled Pickups | `/class/**` | Same | ADDED | Shared style | Route/actions wired | Services wired | FIXED |
| Raffles | Management | Raffles, Prizes, Drawing, Winners, Promo Codes, Orders | `/raffle/**` | Same | ADDED | Shared style | Route/actions wired | Services wired | FIXED |
| Auctions | Management | Auctions, Items, Winners, Downloads | `/auction/**` | Same | ADDED | Shared style | Route/actions wired | Services wired | FIXED |
| Reporting | Reports | Overview, Campaign Summary, Donor Summary, New Donor List, Channel Activity, Segmentation, Platform Fees, Promo Codes, CRM | `/reports/**` | Same | ADDED | Shared style | Route/actions wired | Service/export wired | FIXED |
| CRM | Management | Contacts, Groups, Donor Engagement, Sender Addresses, Templates, Pledges | `/crm/**` | Same | ADDED | Shared style | Route/actions wired | Services wired | FIXED |
| CRM | Donor Engagement | Scheduled, Sent | `/crm/email-marketing` | Same | ADDED | Shared style | Selection/load wired | Email list API wired | FIXED |
| CRM | Send Email | One Time, Schedule, Trigger | `/crm/email/**` | Same | ADDED | Shared style | Syncfusion selection wired | Send/schedule/trigger wired | FIXED |
| CRM | Channels | Email, Social Media, SMS | `/crm/**` | Same/new | PASS | Existing content headings | Syncfusion selection wired | Email/social wired; SMS unavailable | BLOCKED |
| CRM | Social Media | Platforms, Create Post, Posts & Deliveries | `/crm/socialplatforms` | Same | PASS | Existing headings | Actions wired | OAuth/social APIs wired | BLOCKED |
| Campaign | Add/Edit | Information, Updates, Intake, Outside Contributions, Teams, Downloads | `/campaign/**` | Same | ADDED | Shared style | Selection/actions wired | Services wired | FIXED |
| Personalization | Settings | Branding, Footer, Content Blocks, Downloads, Notifications | `/personalization` | Same | ADDED | Shared style | Selection/forms wired | Services wired | FIXED |
| Community | Administration | General Information, Members, Videos, Images, Spotlight, Join | `/community` | Same | ADDED | Shared style | Selection/actions wired | Services wired | FIXED |
| Community | Members | Manage, Invite | `/community` | Same | ADDED | Shared style | Selection/actions wired | Member/invitation APIs wired | FIXED |
| Operations | Operations | Platform, Organization and nested organization sections | `/operations` | Same | PASS | Existing operations heading | Syncfusion selection wired | Services wired | PARTIAL |
| My Account | Account | Profile, Organization, Security, Messages, Referrals, Banking, Subscription, Social | `/account/**` | Same | PASS | Existing account headings | Route/menu actions wired | Services wired | PARTIAL |
| Home Configuration | Configuration | Organization, Updates, Intake, Outside Contributions, Teams, Community, Videos, Images, Downloads | `/organization-dashboard` | Same | PASS | Existing section headings | Selection/forms wired | Services wired | PARTIAL |
| AI Assistant | Assistant navigation | Active Journeys, Completed Journeys, Monitoring/Tracking and workspace states | `/ai-assistant/**` | Same | PASS | Existing headings | Selection/actions wired | AI APIs wired | BLOCKED |
| Generic module shell | Configured modules | Dynamic config tabs | Internal/shared | Internal/shared | ADDED | Shared style | Selection wired | Depends on consumer | FIXED |

Tab heading status is complete at source level for the discovered tab families. Runtime selection, API, error, and responsive verification remains `PARTIAL` or `BLOCKED` where the current individual session cannot open organization modules or where external providers are required.

## Remaining Issues

### P0 / Baseline Blocking

| Module | Route | Problem | Root cause | Next action |
| --- | --- | --- | --- | --- |
| Signup | `/signup/account-onboarding` and related routes | Organization onboarding cannot complete. | Stripe/Cognito/upload pages not ported. | Port and test the complete onboarding state machine. |
| Billing | `/billing`, `/confirmpayment/**` | Subscription checkout and confirmation are missing. | No NewWeb components/routes. | Port legacy payment-intent workflow without losing parameters. |
| Wallet | `/addcard` | Card inputs are placeholders. | Stripe Elements is not mounted. | Integrate setup intent and Stripe Elements; test success/failure/refresh. |
| White label | `/whitelabel*signup/**` | Active external deep links may fail. | Modules absent. | Confirm inbound usage, then port or preserve parameterized redirects. |

### P1 / Product or Integration Verification

- OAuth-backed social connection and callback behavior.
- Email delivery, scheduled email, and trigger execution.
- AI provider-backed chat/journey execution.
- Resource publishing uploads and privilege enforcement.
- Operations-specific privilege guard; NewWeb currently uses organization/staff role enforcement.
- Public sponsor, unsubscribe, download, redirect, and onboarded legacy links.

### P2 / Responsive and Visual QA

- Full desktop/tablet/mobile matrix remains to be executed for organization pages once an authorized organization session is available.
- Dialog dimensions and grid overflow need browser verification with populated datasets.
- Provider-generated errors and loading states need live API failure tests.

## Browser Evidence

The available in-app browser supports visual inspection but does not persist screenshots directly to repository paths. Runtime observations recorded in this file are therefore the evidence for this pass. No legacy running URL or authorized organization login was supplied in this task; legacy visual comparison used the read-only templates/styles and prior supplied screenshots.

## Migration Confidence

Confidence is **moderate for route and static implementation coverage**, **high for the browser-tested individual route set**, and **low for untested external-provider workflows**. NewWeb should not be declared a full legacy replacement until the P0 flows are implemented and tested with authorized organization, individual, Stripe, email, social, and storage test environments.
