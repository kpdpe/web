# Post-login UI and workflow reuse — 2 October 2026

Applied locally to Web2.0 branch `stage`. No commit, push, deployment, or backend record changes.

## Complete workflow ownership

The earlier pass shared rendering, payload helpers and API transport but left page-level orchestration duplicated. This pass moves the complete reusable workflows into focused functions in the existing shared/core/module folders. Pages provide their domain service, identity, form/signals and explicit policy differences. No new state framework, facade, repository layer or package was introduced.

| Area | Shared owner | Behavior owned once |
| --- | --- | --- |
| Campaign and Home intake settings | `shared/intake-editor/intake-workflow.ts` | Load/hydration, readiness and form validation, payload construction, save/reset, busy lifecycle, errors, preview revision and stale-response guards |
| Campaign updates, teams and outside contributions | `shared/teams/campaign-admin-workflow.ts` | Load/edit/save/delete, team detail hydration and cancellation, goal synchronization, confirmations, status and refresh |
| Campaign and Home downloads | `shared/downloads/campaign-download-workflow.ts` | Request and response handling, file/snippet choice, asset fallback, cancellation, context guards, filenames and status |
| Clipboard actions | `shared/downloads/code-snippet-clipboard.ts` | Empty/busy guards, clipboard operation, feedback and finalization across pages and the snippet dialog |
| Event/Raffle/Class/Store promo editors | `shared/promo-codes/promo-code-workflow.ts` | Load/save readiness, validation, create versus update, mapping/default policies, busy/error lifecycle and navigation |
| Channel management and detail pages | `shared/ui/load-records.ts`, `shared/ui/delete-record.ts`, `shared/forms/channel-editor.ts` | Shared list/detail loading, confirmation/delete lifecycle, primary editor validation/auth/save, child-editor asynchronous save lifecycle and common text/location request fields |
| Individual pages | `features/individual/individual-page-support.ts`, `shared/teams/team-action.ts` | Account list loading, admission followed by refresh, captain/sponsor action lifecycle and cancellation |
| Operations editors | `features/operations/operations-editor.ts` | Save validation and lifecycle, load, list selection/form hydration and confirmed deletion |
| Other repeated logic | Existing core/shared helpers | Session/context comparisons, error parsing, form conversion and control errors, image reading/clearing, registration fields, reporting periods, calendar dates, route-tab validation and common CRM grid columns |

Existing shared intake, updates, teams, contributions, promo-code and download components remain their rendering owners. Copied channel image sections now use `ImageFieldComponent`; copied Auction/Raffle address sections use `LocationFieldsComponent`. Image selection, keyboard/drop handling and delete propagation have one UI implementation. Original layout classes, image deletion flags and city/state order remain explicit inputs/caller policies.

The screenshot's duplicated `saveIntake()` branches have been removed from both pages. Both delegate to `saveIntakeSettings()`, which owns the validation, request lifecycle and completion behavior. Private hydration/payload delegates retained for existing integration fixtures contain no copied workflow.

## Preserved contract differences

Web `origin/develop` remains the migration reference. Domain service endpoints, routes, public invitation shells, organization/staff boundaries and existing Web2.0 contracts remain locally owned.

- Home intake reset requires saved settings; Campaign also supports its unsaved local reset. Context-specific option defaults and request envelopes are preserved.
- Campaign and Home retain their contribution source types, update identifier compatibility and Campaign update deep links.
- Event/Raffle/Class promo request aliases, activation/default/date rules remain explicit. Store retains its category envelope, item/category mapping, organization time-zone conversion and business-error validation.
- Channel-specific scheduling, required fields, association policies and child-record identifiers remain domain-owned. Shared save lifecycle does not replace those validators. The Event create correction below preserves existing scheduling behavior; live scheduling/time-zone parity is not established by this verification.
- Individual admission retains its session-bound endpoints. Operations Spotlight flattens its categorized response with the existing `flattenSpotlights` before using shared record selection; Referral returns its existing list directly.
- Reporting SQL definitions retain their distinct attribution, joins, aggregations and grouping. Common calendar formatting is shared.

## Coverage and remaining similarity

The logic audit covers **351 non-test TypeScript files** in every `features`, `shared` and `core` directory, including public siblings so authenticated directives and onboarding code are not omitted. The saved [audit](postlogin-reuse-audit.json) lists module coverage, shared owners and reviewed matches.

The final scan reports **zero exact implementation duplicate groups and zero unreviewed near-duplicate candidates**. Eleven exact groups and 176 similar pairs are thin callers/configuration around shared owners. Ten remaining reviewed similarity pairs are domain API adapters, declarative CRM labels, distinct SQL metrics and distinct Store route initialization.

This is a bounded review aid, not proof that no possible duplication exists: exact bodies must be at least 100 characters; near matches use six-token shingles at 80% similarity for bodies of at least 200 characters, with both identifier and string normalization. Component/template matching is whitespace-normalized and exact, with an 800-character template-section threshold. Semantic workflow review and regression coverage complement these scans; they do not prove live end-to-end migration parity.

## Reproducible local verification

Run `node tools/test-postlogin-reuse.cjs`. It reads the scoped test configuration and runs affected regression suites. Three vendor confirmation suites and the real Syncfusion rendering suite run in separate Angular/Vitest processes because combined vendor mocks can cause dialog spy identity timeouts. The runner stops on any failure; assertions and production guards are unchanged.

- **576/576 tests passed across 69 suites** in the reproducible grouped runner. Coverage includes intake/admin workflows, all four promo modules, downloads, team/sponsor interactions, channel create/edit contracts, individual mutations, onboarding/tenant/staff boundaries, CRM/reporting/operations and rendered shared editors.

- Final Angular development build passed; output: `dist/NewWeb`.
- Component file check passed for 207 components; Angular control-flow and diff whitespace checks passed.
- Component/template reuse check found no exact duplicate components or matching large template sections; logic audit check passed with the classifications above.
- Platform UI check still reports two pre-existing centered numeric columns in `sponsorship-packages.component.html`: `included_admissions` and `display_order`. This refactor did not change that template.
- Rendered Angular/Syncfusion tests verify shared image controls, non-nested delete buttons, keyboard/drop behavior, location order and displayed form values. Desktop/mobile browser inspection could not connect to `http://127.0.0.1:4317` because the local preview was not running. No live authenticated API, download, or visual parity claim is made from compilation and mocked tests.

Useful review commands: `node tools/audit-postlogin-logic.mjs --summary --check`, `node tools/audit-component-reuse.mjs --check`, `node tools/check-component-files.cjs`, `node tools/check-control-flow.cjs`, and `node tools/check-platform-ui.cjs`.


## Event creation correction and Platform console branch check

- Event logo upload now uses the existing shared reader's raw base64 result for the API and its data URL only for preview. Web `origin/develop` strips the prefix for uploads; the local backend image storage calls `Convert.FromBase64String`, which cannot decode the preview URL prefix. This fixes the identified request-format defect associated with the reported 400. The exact failed DEV response was not supplied and a live create was not performed.
- Event create payload now matches Web's ownership policy: staff supplies the selected organization as `owner_account_id`; redundant body identity fields and edit-only deletion/ID fields are omitted on create. Optional address line two follows Web's null policy. Edit identifiers/deletion flags remain intact.
- Shared save handling can display the server's capitalized `Message` validation response for Event without duplicating save logic or changing other modules' message policy. Failed saves retain the form and clear busy state.
- Added regressions for actual FileReader preview versus upload encoding, create payload fields and failed-save feedback. **579/579 tests passed across 69 suites** through the grouped local runner; development build passed. No backend record was created.
- Platform Account update `0ea1f7777af548c56fedaef5a09ad74827f8d015` is an ancestor of both local `main` and `stage`. Console templates, routes/growth/support pages and dashboard service are already present on stage. Main-only commits `4dbb29d`, `2aef7c3` and merge `dfd8b0f` concern CRM social composition; they were not merged as part of this console request. Existing stage reuse changes were preserved. No Git merge, commit, push or deployment was needed.


## Shared generated/local channel image rule

Frontend changes are local on Web2.0 stage. The single owner is `shared/image-field/channel-image-source.ts`.

- AI/generated assets use their S3 storage URI (including `S3Uri`, `s3_uri`, or `image_uri` response aliases), passed as the API's `image_uri` field. A hosted preview URL is not substituted for this location.
- Locally selected images use raw base64 bytes in the module's existing `image` or `base64_image` field. A local replacement suppresses an older generated URI; deletion suppresses both sources. Existing hosted images are preserved when neither replacement nor deletion is requested.
- Campaign, Event, Raffle, Auction, Class, Store, auction items, raffle prizes and store items use the shared payload logic. AI request normalization also covers nested journey/inventory images without altering UI preview state or Date values. No image is downloaded merely to convert an AI asset into base64.
- Frontend verification: **629/629 tests passed across 72 suites**, development build passed, component/control-flow/reuse/whitespace checks passed. The two existing sponsorship numeric-alignment findings remain. Live generated-image publication has not been verified.

### Backend image fixes deployed to DEV

The previously identified ImageUri gaps were implemented using one shared source policy (`ChannelImageSource`) and upload path (`FileOperation.UploadChannelImageAsync`). AI/generated images use `image_uri`; local replacements use raw base64 and clear stale generated URIs.

| Backend area | Completed change |
| --- | --- |
| Ticket/Event, Raffle and Auction channel logos | Shared EventOperation create/update helpers forward ImageUri through the existing File API S3 copy path. |
| Class | Create/update consume ImageUri and use the uploaded replacement instead of a stale preview URL. |
| Storefront | Both handler and manager layers forward ImageUri; creation uses the new store ID for image storage. |
| Auction items, raffle prizes and store items | Shared models preserve ImageUri and all create/update image paths use the shared upload logic. |
| Store-item update | Restored the missing Lambda source as a thin shared-logic handler; ownership checks use the existing store association model, including items shared across stores. |
| AI direct publishing | Event, Raffle, Auction and Class draft publishing, plus auction item and raffle prize publishing, preserve generated S3 locations and local image bytes. |
| Campaign | Existing Detail.ImageUri forwarding was preserved; no Campaign deployment was required. |
| API Gateway | Eight Event/Raffle/Auction/Store create/update mappings now forward image_uri only when supplied. Nested Class and item/prize mappings already preserve their objects. |

On 2026-10-02, **15 Lambda functions were built and deployed to both `gany_dev` and `development`**, with the same published version on both aliases for each function. **34 image contract checks, 45 deployed health pings, and two gateway mapping smoke checks passed.** Shared image/channel library hashes match across all packages. DEV API deployment is `3xrnga`; production deployment `hail5r` and production Lambda aliases remained unchanged.

The gateway candidate was compared against the previous DEV snapshot before activation and contained only the eight intended mapping changes. AI worker packaging excluded unrelated local outreach edits and used the backend's pinned SDK 8.0.425.

Frontend changes remain local to `stage`; no frontend deployment or push was performed. No real channel/item records were created. Successful end-to-end Event creation and actual S3 image copying remain unverified. See [backend deployment versions and validation](backend-image-deployment.md).
