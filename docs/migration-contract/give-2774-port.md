# GIVE-2774 port — 28 September 2026

Source: `GoGiveAnywhere.Web` remote branch `origin/Give-2774`, fetched and verified at `d260a98c907be4f71862eed984dd44d5a0a3832f`. Branch-specific comparison uses merge base `11654ff19bbcde3f87a2e5565f4b336d122040fb`. The source checkout was not modified.

Applied to the existing Web2.0 working tree on `main`. Existing unrelated changes were retained; writes checked baseline file hashes. This is an adapted Angular standalone port, not a cross-repository Git merge. No commit, push or deployment was performed.

## Findings and implementation

The branch was partially ported previously: SMS campaigns, templates, the single/bulk/scheduled APIs, audience selection, consent actions, rescheduling and campaign-level contact history already existed. `docs/sms-templates-port.md` records that earlier work. The missing pieces were the dedicated contact Text Messages workflow and the Instagram media advisory.

| Source branch responsibility | Web2.0 disposition |
| --- | --- |
| API paths and TextMessageService | Reused CrmOutreachService; preserved organization-scoped paths and single-send `send_text_message`, bulk `messages`, schedule and consent envelopes. |
| Text-message model | Reused sms-campaign.model; added history date, normalized direction, provider and delivery-error fields. Legacy timestamps without offsets are interpreted as UTC. |
| Contact Text Messages TS/template/CSS | Added standalone CrmContactTextMessagesComponent: contact details, consent state, opt-in/out, searchable/sortable/paged history, delivery details/errors, quick send/schedule, cancellation, loading/error states and navigation. |
| CRM router and NgModule | Added guarded `/crm/contacts/:contact_id/text-messages` in the CRM-owned standalone routes. Existing `/crm/sms-campaigns` alias remains. No NgModule added. |
| Contact submenu | Added Text Messages entry to contact editing and contact activity pages; new page links back to all contact activity sections and the contact editor. |
| SMS campaigns TS/template | Preserved the existing port. Dates, scheduling and rescheduling now use the organization profile's `geo_info.time_zone_name`. Organization name defaults from the profile for personalization. |
| SMS templates and campaign submenu | Existing seven templates, browser-local organization storage, CRUD, token insertion, use-in-composer and tab query links retained. |
| Social platforms TS/template | Added conditional Instagram Media URL label, placeholder and source media/account guidance. Existing channel navigation already exposes working SMS. |
| Shared channel tabs and bulk-email SMS navigation | Existing Web2.0 channel routes already satisfy these changes; no duplicate navigation implementation added. |
| Social component CSS moved to common newstyle.css | Kept established global Web2.0 CRM/platform rendering and Syncfusion controls. Added global advisory/dialog rules; did not reintroduce legacy page-local CSS or native tables. |

## Required adaptations

- Standalone components, shared account navigation, module-local routing, existing CRM services and Syncfusion grids/dialogs/controls follow the migration architecture contract. No parallel API layer was introduced.
- New contact sending uses the existing explicit-consent exclusion rule. The source quick-send path only checked opt-out, unlike its campaign composer. The port consistently blocks archived contacts, missing phones, opt-outs and missing consent.
- All new message content and errors render as escaped Angular text, rather than source SweetAlert HTML interpolation.
- Organization/staff tenant selection uses `organizationIdFor`; a staff account ID is never substituted for its organization ID. Contact/tenant changes are checked before mutations and after async loads.
- Organization time-zone conversion is a focused CRM helper reusing the existing profile-zone reader/display formatter. Missing zones block scheduling; nonexistent/ambiguous daylight-saving wall times are rejected. Existing cancel-then-replace partial-failure handling remains.
- SMS sender labels and templates retain source semantics: sender label is not transmitted; templates are browser-local. No new backend contract was invented.

## Verification

- Development build: passed, including Angular template compilation.
- CRM suite: **12 files, 85 tests passed**, using the existing `login-vitest.config.mjs` Syncfusion dependency configuration. The default runner initially failed to import Syncfusion CommonJS named exports; the compatibility configuration resolves that tooling issue.
- Added nine tests covering source routes, staff organization context, history/filtering, send/schedule payloads, organization-zone conversion, missing consent, opt-out, missing zone, tenant changes, consent source, details, cancellation, failure preservation and actual HTTP endpoint/envelope contracts.
- Shared UI checker: 85 grids, no errors. Component-file checker: 178 components, no errors. Git whitespace check passed.
- Isolated read-only fixture preview: desktop contact history/composer, scheduling controls and organization-zone labels verified. At 390px, body content remained within the viewport and the 307px grid viewport exposed 1,155px of columns through horizontal scrolling. Instagram selection shows the Media URL guidance after the Syncfusion field commits its selection.
- Evidence in the task workspace `give-2774/`: `desktop.png`, `mobile.png`, `composer.png`, `instagram.png`, `build.log`, `tests.log`. The mobile screenshot precedes the final primary-button color refinement; layout was unchanged by that refinement.

No real messages were sent, scheduled or cancelled; no consent records were changed; no social post was published. Real DEV persistence, SMS provider delivery, OAuth/provider authorization and Instagram publishing remain unverified. Fixture screenshots demonstrate rendering, not live-backend parity.
