# Home Page and Campaign parity audit

Source: Web origin/develop `11654ff19bbcde3f87a2e5565f4b336d122040fb`. Scope: local frontend changes only. Existing Store and global UI work is preserved. No remote writes, commits, pushes, or deployments.

## Initial inventory and reconciliation

| Capability | Web source | Web2.0 initial state | Required action / evidence |
|---|---|---|---|
| Home routing and organization/staff context | root organization dashboard route, authentication/profile services | root organization-dashboard route, organizationIdFor and shared auth | Preserve architecture and actor/tenant distinction |
| Organization profile and CTA switches | newui-home-page-configuration, ProfileService | profile form, updateProfile | Audit media serialization and response failures |
| Organization updates CRUD | shared managecampaignupdates/updates-addedit, offering source_type | inline form and grid | Guard duplicate saves and persistent success feedback; ticket 2806 |
| Donation intake | setup-intake-page-customize | intake form | Compare defaults, tiers, validation and reset API |
| Outside contributions | add-outside-contribution; POST campaign/:id/contribution | same method/path and form fields | Source and target both send Bearer and X-Authorization-SP; Unauthorized cause unconfirmed locally; ticket 2807 |
| Team list/add | teams and teams-general-information | nested team body and actor/owner request | Check business error handling and refresh; ticket 2809 |
| Team edit | fetch campaign/:campaignId/teams/:teamId before edit | patches only list row | Restore detail fetch and fail-closed edit state; ticket 2810 |
| Team goal | goal control disabled until target enabled; submit zero when off | only submit-time validation, always-enabled control | Restore dependent enablement and validation; ticket 2808 |
| Team members/invitations | teams-manage-members | IndividualTeamCaptainComponent reused in both modules | Preserve member context and API; no invitation sends during verification |
| Community browse/join/opt-out | join-community and community services | community grid and handoff tests | Preserve tenant and explicit membership actions |
| Bulletin images | upload/delete/preview | image card controls and shared trash rule | Preserve controls and source payload |
| Bulletin videos | add/edit/delete/view | video form/grid | Check errors, busy state and identifiers |
| Home downloads | newui-downloads | shared asset downloader/snippet dialog | Existing download tests, preserve cancellation/context |
| Home contextual help | inline source instruction/video accordion | absent | Restore source topics in accessible dialog |
| Campaign routes | list, add, edit, update list/add/edit, intake | corresponding module routes, extra intake alias | Preserve URL contracts; target updateId names intentional internal adaptation |
| Campaign listing | newui-campaignlist | Syncfusion grid/list service | Check columns, search, dates, paging, transaction-guarded deletion |
| Campaign creation | expert mode and guided AI steps | implemented guided/expert workflows | Preserve existing remediation tests and generation contract |
| Campaign editing | campaign info, media, giving values, goal/timeframe | existing normalization and preserved generated values | Check detail load/save guard and no value loss |
| Campaign Goal/Timeframe | dependent required fields, min goal 1 | conditional validators | Verify organization timezone and dependency behavior |
| Giving model and tiers | generated model and donation_tiers, intake donation levels | round-trip fields + intake levels | Preserve source distinctions; do not invent a tier editor |
| Campaign updates | donate source_type and update ID | inline form + routes | Verify route edit IDs and response handling |
| Campaign media | selection, preview, raw base64, removal, generated image URI | file picker / preview / removal | Preserve image architecture and global trash position |
| Campaign teams/contributions | same shared Web children used by Home | duplicated local form implementation | Apply contract repairs consistently to both |
| Campaign Guide Me | contextual instruction/video accordion | aria-hidden decorative span | Restore functional help; distinct from guided AI campaign creation |
| Campaign downloads/posters/QR | existing endpoints and asset workflow | implemented shared downloads | Retain existing regression coverage |
| API business errors | backend exceptions/status/message envelopes | services return HTTP 200 envelopes as success | Reject business failures before success/reset/navigation |
| Dropdowns | Syncfusion selectors | Syncfusion already used | Add filtering/height/z-index where touched; verify final option locally |

## Architectural decisions

- Required drift correction: fetch complete team detail on edit, as the source does.
- Required behavior correction: live goal enablement, duplicate submission protection, business-failure decoding, actionable help.
- Justified modernization retained: standalone module routes, shared HTTP interceptor, shared download/snippet UI, shared individual member component, external template/style files.
- No backend or authentication relaxation. No speculative endpoint changes to disguise ticket 2807.

## Verification status

Audit in progress. Static source comparison and mocked tests cannot certify live persistence or explain an unobserved server authorization failure. The supplied attachment lists tickets 2806–2810; no separate workbook was supplied.

## Local implementation results — 28 September 2026

| Area / ticket | Local result | Evidence and limit |
|---|---|---|
| 2806 organization updates | Added submission guard and Saving state; distinct create/update feedback; failures retain input | Home regression tests; no DEV record created |
| 2808 team goal | Goal disabled and cleared when OFF; ON requires at least $1; OFF serializes zero | Home regression; same behavior implemented in Campaign |
| 2809 team add | Preserved source nested team payload, staff actor and organization owner; guarded duplicates; rejected explicit business failures | Form and HTTP contract regressions; live persistence not certified |
| 2810 team edit | GET complete team details before editing; preserve team ID for PUT; prevent saving failed/unfinished reads; ignore cancelled reads | Detail-fetch, update-ID, failure and cancellation regressions |
| 2807 outside contribution | Source method, route, body and both authorization headers verified; HTTP401 remains an error | NOT RESOLVED: no authenticated reproduction or server-side evidence establishes the cause |
| Home and Campaign help | Restored source instruction/video topics in a functional shared dialog; 32px text/video separation; searchable topic selector | Angular template compilation; browser visual check blocked at login |
| Donation amounts | Restored individual amount/description rows and add/remove; no description erasure on unrelated edits | Both module round-trip regressions |
| Campaign intake omissions | Added button label, recurring/default/recommended intervals, tracking label/codes, wallet/crypto/PayPal Commerce switches | Campaign intake round-trip regression; existing controls preserved |
| Intake bank account | Replaced Home's hard-coded Default placeholder; added selector in both modules, preserved full selected account; source Stripe token connection/attach flow | Isolated selection, cancellation, failure and token-attach tests; no bank connection performed |
| Intake reset | Home now uses source PUT reset endpoint and reloads; both modules confirm reset and guard duplicate requests | HTTP contract test; no reset invoked against DEV |
| Intake errors | Saved settings must load before saving; failed reads cannot overwrite server settings with fallback defaults | Load-failure regression; list failures now show errors |
| Profile / media / updates | Existing payloads preserved; explicit HTTP200 business failures now fail the service observable; duplicate guards added to touched submit paths | Compiler and focused regression suite |
| Existing guided AI / downloads / community handoff | Kept working implementations and regression coverage | Existing suites included in focused run |

### API contract evidence

Source team component: `src/app/pages/components/teams/teams-general-information/teams-general-information.component.ts`.
Source intake: `src/app/shared/setup-intake-page-customize/`.
Source contributions: `src/app/pages/components/add-outside-contribution/`.
Source endpoint definitions: `src/app/common/api-path.ts`; source Campaign and Teams services.

- Team detail/update: GET/PUT `/campaign/:campaignId/teams/:teamId`; create: POST `/campaign/:campaignId/teams`.
- Create body: `{ team, account_id }`, plus `owner_account_id` for staff. Update body: `{ team }`.
- Contribution: POST `/campaign/:campaignId/contribution`, `{ source, amount, giver_name, giver_email }`; existing Bearer token and `X-Authorization-SP` retained.
- Intake: PUT `/campaign/:campaignId/intakesettings` with `{ intake_settings }`; reset: PUT `/campaign/:campaignId/intakesettings/reset` with `{}`.
- External bank accounts: GET `/:organizationId/bank/external-accounts`; create connection session: POST same path with null; attach: POST `/:organizationId/bank/external-accounts/attach` with `{ bank_token }`.
- Shared API POST typing now explicitly permits the source null body. Authentication behavior is unchanged.

### Validation and remaining limitations

- Final focused suite: 70 tests passed across 10 files, including the failed-intake-load save guard.
- Angular compiler: passed after final source edits.
- Platform UI checker: passed, 83 grids checked.
- External component-file checker: passed, 176 components checked.
- Production build: FAILS initial bundle budget. Initial bundle 3.14 MB; limit 3.10 MB; over by 39.08 kB. Prior task baseline was already over by 34.13 kB. Budget unchanged. Build reached bundle generation with no TypeScript/template errors.
- Browser session at `http://127.0.0.1:4317` redirected to login. Desktop/mobile visual verification and authenticated role/permission workflows are not certified.
- No contribution, team, update, bank, invitation, reset, upload or other mutation was submitted to DEV. No commits, pushes or deployments.
- Full end-to-end parity is NOT certified. Ticket 2807, live save/reload persistence, complete organization/staff/individual journeys, media crop/preview behavior, all dropdown final-option reachability, and responsive screenshots still require authenticated verification. No separate defect workbook was supplied.

### Architecture and scope

Existing module-owned routes, standalone Angular architecture, shared auth, download handling and member-management components remain in place. New shared UI is limited to contextual help and the source-shared intake bank selector. Existing Store/global UI edits remain uncommitted and preserved. Broad template replacements rejected by automatic review were abandoned in favor of bounded changes and additive Campaign controls.

