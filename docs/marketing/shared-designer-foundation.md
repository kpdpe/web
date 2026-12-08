# Platform marketing shared designer — implementation status

Date: December 7, 2026. Status: implemented foundation, marketing library/referenced content, standalone Classic, bounded HTML import, marketing media adapter, and standalone autosave, disabled by default; the full five-phase specification is not complete. No deployment, feature activation, infrastructure mutation, production data change, or email delivery was performed.

## Existing implementation and reuse

The active frontend is Web2.0. `/operations/marketing` remains owned by `operations.routes.ts` and `OperationsPage`, with `authGuard`, `operationsAccessGuard`, and the existing unsaved-change guard. `MarketingEmailsPage` and `MarketingEmailsService` retain their workflow and API ownership. The original Web CRM editor uses Syncfusion rich text; Web2.0 already adds a structured editor under `shared/email-builder`.

The implementation reuses `EmailBuilderComponent`, `EmailDocument`, block insertion/reordering/duplication, columns, undo/redo, responsive layout preview, and `EmailDraftAutosave`. Classic content continues through `MarketingEmailEditorComponent` and the existing content selection/import workflow. No new editor, renderer, component library, application shell, or frontend route was created. The shared template gallery now also accepts an explicit marketing context and preview adapter.

Backend operations remain grouped in the existing `CRMAPIPlatformMarketing` Lambda. `PlatformMarketingService`, `PlatformMarketingDrafts`, `MarketingEmailComposer`, and `MarketingEditedHtml` retain existing responsibilities. The structured body uses `PlatformLibrary/CRMModel/EmailDocument.cs` (`EmailDocumentRenderer`). The existing marketing snapshot, recipient eligibility, revision, sender, signature, test, scheduler, tracking and `ProcessEmail.SendMarketingContentAsync` paths remain in use.

`ProcessEmail` still applies the established CRM delivery shell. Only server-generated designed marketing messages additionally preserve head styles so responsive column rules survive shell assembly. Actual inbox rendering and platform-specific compliance configuration still need qualification.

## Changes

- Create Email offers Design an Email, Classic Email, Use a Template, Use Existing Content, and Import HTML when their backend capabilities are enabled. Other proposed starting points are not presented as implemented capabilities.
- Designed composition uses the same three-step marketing workflow, authorized sender/signature options, and shared editor.
- A context configuration leaves CRM defaults intact while restricting marketing to standard blocks and columns. CRM resource pickers, AI, trackable CRM actions and structured personalization remain unavailable. Marketing media uses its own explicitly enabled adapter.
- Server policy independently rejects unsupported modes, mixed structured/legacy content, nonprofit blocks, unauthorized resource references, CRM actions and unsupported structured merge expressions. It parses and validates the existing schema rather than trusting client-rendered HTML.
- Designed documents persist inside the existing selection envelope with its 64,000-byte limit and optimistic draft revision. No DynamoDB schema migration is required. This bounded foundation does not introduce S3 document storage.
- Designed autosave uses the existing debounced, serialized save queue. Save errors remain visible; conflicts keep local edits and require reload/reconciliation. Manual saving and review flush the same queue. Navigation retains existing unsaved-change protection.
- The dashboard adds name/subject search, editor-format filtering and status counts over the existing loaded campaign list. It retains the existing status definitions and does not invent analytics.
- Rendered marketing content enters the existing immutable preview/send snapshot. Sent content is not rewritten from a later document or template edit.

## Additive API/data contract

`options` includes `designed_email_enabled`, `design_library_enabled`, `design_content_enabled`, `classic_email_enabled`, and `html_import_enabled`. The additional capabilities prevent new controls appearing against an older designer backend. `selection` optionally includes `editor_mode: DESIGNED` and `design_document`, using the unchanged CRM schema version 1. Missing modes deserialize as LEGACY_CONTENT. List rows include `editor_mode`. Existing draft/detail/render/preview/test/submit/status operations retain their names.

`CRMEmailTemplate.EditorSource = platform-marketing-design` identifies server-rendered marketing content for responsive style preservation. No new table, Lambda, queue, CloudFront distribution, or bucket policy is introduced. The existing marketing Lambda gains `library`, `design_content`, and `html_import` operations, and the deployment script includes their API routes. No deployment script was executed. Before rollout, verify the API role can Query/GetItem and transact PutItem/DeleteItem in the existing marketing table, and Scan/GetItem the existing MarketingContentItem and PromoCode tables. The worker needs GetItem access to referenced sources. These access requirements have not been validated against live IAM.

Existing operation-level authorization remains authoritative. The new client configuration is not an authorization boundary. This change does not redesign existing delegated operator CRM recipient scopes or certify all requested platform/nonprofit isolation requirements; that broader account model needs a dedicated review before rollout.

## Deployment and rollback

The feature flag is `PLATFORM_MARKETING_DESIGNED_EMAIL_ENABLED=true` on the marketing API environment. Absent/false disables creation and writes. The frontend only offers the designer when `options.designed_email_enabled` is true. No environment was enabled during implementation.

Before enabling: deploy the updated existing API and delivery worker dependencies through the repository release process, deploy the frontend, verify authenticated DEV save/reopen/render/test/schedule behavior, qualify sender/footer/unsubscribe configuration and tenant isolation, and complete email-client testing. Commit and push the intended changes to the actual deployment source branch before any deployment, per repository rules. Do not deploy unrelated working-tree changes.

For UI rollback, turn the flag off and retain these schema-aware frontend/backend versions. Existing designed drafts stay readable but cannot be edited. Do not roll back to an older writer that discards `design_document`. Do not delete stored drafts or delivery snapshots. The capability flag is not a delivery kill switch: already-approved immutable jobs continue under the existing worker policy.

## Administrator workflow

When enabled, select Create Email → Design an Email, enter an internal name and subject, and choose an authorized From address. Add standard blocks with click or drag. Select a block to edit its properties; use keyboard movement or drag to reorder. Layout controls provide columns; undo/redo and layout/mobile previews are shared with CRM.

Changes autosave after a brief pause. Correct invalid block fields before retrying a failed save. For a revision conflict, preserve your text and reopen the draft before reconciling changes. Choose Recipients and Review Email to use the existing test/send workflow. Existing emails remain available through Use Existing Content; no destructive conversion is performed.

## Verification

- Angular development build: passed after final code changes.
- Targeted frontend suites: 81 tests passed, covering existing marketing workflow, shared editor/document, autosave, context restrictions, structured persistence, empty-send rejection and conflict retention.
- Backend composer checks: 113 passed; no AWS calls or emails sent. Includes disabled capability, CRM schema rendering, official branding, forbidden resource/block/personalization and legacy mode checks.
- Shared platform UI, component-file, Angular control-flow, workflow-action and button-presentation checks: passed.
- Git whitespace checks: passed.
- Existing .NET warnings remain, including MessagePack 3.1.4 vulnerability advisories and pre-existing compiler warnings. Dependencies were not upgraded as part of this change.
- Isolated headless Edge verification: creation, standard-block insertion/editing, structured draft save, and hidden nonprofit/AI controls passed with no page errors. Screenshots inspected at 1440px, 820px and 390px. The designer fits those widths. The existing Operations Guide Me image/label overflows at 390px (confirmed on the dashboard before opening the designer); this unrelated header was not modified.
- Final manual-save/status correction: 33 marketing workflow tests rerun and passed; final Angular build and required UI audits passed.
- Live DEV integration, SES delivery, Gmail/Outlook/Apple Mail rendering, and complete regression/security suites are not certified by these tests.

## Remaining implementation work

This is not a completed Mailchimp-equivalent marketing module. Required work remains:

1. The AI starting point and complete dashboard/filter/action requirements, including schedule edit/cancel and efficient server-side listing. Separate blank Classic and imported HTML modes are now implemented.
2. Additional Spotlight, plan, demo, announcement and webinar source adapters; broader promotion types beyond the deliberately supported subscription percentage-discount subset. Public Resource Center and supported promotion references are implemented.
3. Richer visual differentiation and editorial refinement of the 15 initial branded starter templates; ZIP/associated-asset and URL importing with marketing-scoped storage, stable approved image delivery, asset management and retention policies. Bounded paste/file import and conservative conversion are implemented. Private/shared library persistence and reusable blocks/sections are implemented.
4. Platform-scoped structured personalization and AI generation/image services. The shared CRM implementations cannot safely be called from marketing without adapting their authorization and data contracts.
5. Full requested audience segmentation, independently reviewed platform subscriber scope, permission granularity, compliance/preferences, audit events, conversion attribution and operational monitoring. Existing delivery behavior is reused, not a certification that every requested enhancement already exists.
6. Large-document S3 persistence and lifecycle policies if the bounded existing draft envelope is insufficient; global design settings and additional layout functionality beyond the existing CRM schema.
7. Complete end-to-end, tenant-security, email-client and production-readiness validation, plus staged deployment/activation.

## Modified source files

Web2.0: `src/app/features/operations/marketing-emails.page.ts`, `.html`, `.spec.ts`, `marketing-emails.service.ts`; `src/app/shared/email-builder/email-builder.component.ts`, `.html`; new `email-designer-context.ts`, `.spec.ts`; this document.

PlatformCRMAPI: `CRMAPIService/PlatformMarketingService.cs`, `PlatformMarketingDrafts.cs`, `MarketingEmailComposer.cs`, `ProcessEmail.cs`; new `MarketingDesignedEmail.cs`; `tests/MarketingComposerChecks/ComposerChecks.cs`.

No PlatformLibrary source was modified. Unrelated store edits and global stylesheet edits present before this task were preserved.

## Marketing library and referenced content continuation

- Reuses the shared gallery for Default Templates, My Templates, and Shared Platform Templates, with search, category filtering, grid/list views, and on-demand server preview. Marketing calls never fall back to CRM template APIs or CRM mutation/navigation paths.
- Fifteen immutable branded starting layouts use the existing schema and renderer. These are initial editable starters with conservative copy, not finished campaign copy or 15 fully art-directed designs.
- Saved templates and one-block/layout sections live in the existing marketing table under `LIBRARY#<runway>` with `TEMPLATE#<uuid>` / `BLOCK#<uuid>` rows. Documents remain bounded at 64,000 bytes. List responses contain metadata; detail/preview fetch documents on demand. Pagination is bounded at 50 stored rows per request.
- Authenticated operators can read their private items and shared platform items. Only the owner can update/delete a saved item; defaults are immutable. Revision conditions and an audit row are written atomically. Client-supplied owner/ID/revision metadata cannot override authoritative ownership. Live DynamoDB/IAM integration remains unverified.
- Selecting a template or inserting a reusable section copies the document and regenerates block IDs. Editing/deleting a template does not rewrite existing emails. Revision failures retain unsaved metadata/document state.
- Resource and promotion cards reuse single-column sections in schema version 1 with explicit marketing source type and ID. The picker uses bounded server pages. Reference children are read-only; operators can style, duplicate, reorder, save, and remove the section. Dragging a marketing palette item into the root canvas opens its picker and retains the insertion position.
- Resource eligibility requires the same runway, published status, and website visibility. Promotions must belong to the platform master account, be active, in date, available for redemption, and have supported subscription percentage terms. Unsupported target, benefit-duration, group, count, or plan-description rules are rejected. The signup link uses the real encoded promotion code. No invented offer or subscription pricing is generated.
- Preview replaces submitted source text with authoritative details and stores the canonical source document alongside the immutable email snapshot. Test, submission, and worker delivery recheck availability and compare the approved source details. Changed content requires a fresh preview/test; scheduling also rejects promotions that expire before delivery. Later edits never silently replace the approved body.
- Final focused frontend run: 93 tests passed across eight suites, including marketing/CRM isolation, copy independence, undo/redo, conflict retention, pagination, and async UI refresh. Backend checks include every starter, private/shared access policy, reference validation, public visibility, promotion eligibility, and immutable source comparison. Final counts are recorded in the accompanying verification result.
- Isolated Edge workflow passed: choose a default template, edit a standard block, insert a referenced public resource, save the structured draft, and save a template retaining its reference. No page errors; designer fits 1440/820/390 pixels. Shared gallery screenshots inspected at desktop/mobile widths. Existing Operations header overflow at 390 pixels remains unchanged. Browser APIs were intercepted; no live records or emails were created.

Additional frontend files: `marketing-design-library.component.ts/.html/.css/.spec.ts`, `marketing-design-content.ts/.spec.ts`, shared `email-template-library.component.ts/.html/.spec.ts`, and additional marketing service/context tests. Additional backend files: `MarketingDesignContent.cs`, `MarketingDesignLibrary.cs`, `CRMAPIPlatformMarketing/Function.cs`, and the existing deployment route script.

## Standalone Classic and HTML import continuation

- New selection modes `CLASSIC` and `HTML` are additive; missing mode remains `LEGACY_CONTENT`. Classic stores `edited_html` and uses the existing marketing rich-text editor, sender/signature controls, protected branding/signature elements, preview, test, audience and delivery flow. It does not require a resource selection. A blank body can be saved but cannot be previewed/sent. This retains the Syncfusion editor lineage from Web `origin/develop`.
- HTML mode stores `imported_html`, retains safe head styles through the existing delivery shell, and offers a source editor with sandboxed, noninteractive layout preview. The final server preview adds authoritative branding/signature and continues through the existing test-before-send process. Drafts retain their format when reopened or copied. Classic and HTML now use the same serialized, debounced autosave queue as Designed emails, with revision conflict retention and explicit retry.
- The shared `EmailHtmlImportComponent` accepts a marketing-only command adapter and an allowed-source list. CRM defaults remain unchanged. Marketing supports paste and UTF-8 `.html`/`.htm` upload, capped at 40,000 source bytes and the existing 64,000-byte draft envelope. The adapter does not call CRM template APIs or create CRM import sessions/artifacts. Its preview handle is stateless; server draft/save/render paths sanitize again independently.
- Server import uses the existing `EmailImportSanitizer`/`HtmlArtifactSanitizer`, removing executable elements/attributes, unsafe URL schemes, private-network literal URLs, CSS fetches, and unsupported markup. HTML is never fetched from a user URL by this endpoint. Warnings are displayed before acceptance. Marketing preview guidance does not promise retained original-source artifacts or verified asset delivery.
- The existing `EmailHtmlConversion` converts recognized simple structures. Styled/complex structures remain sanitized `custom-html` blocks in the existing schema, with explicit conversion warnings. Marketing's shared designer allows these blocks through the import action, and every server write/render sanitizes their contents. Import can create an HTML email, a converted Designed email, or insert HTML/converted blocks into a Designed email.
- ZIP assets and URL import controls remain hidden and their requests are rejected. Hosted public HTTPS image URLs are supported, but uploading assets, retaining original imports in S3, and verifying ownership/delivery of marketing assets remain future work. This does not claim the complete import/asset specification is finished.
- `classic_email_enabled` and `html_import_enabled` follow the existing off-by-default `PLATFORM_MARKETING_DESIGNED_EMAIL_ENABLED` rollout flag. Already-snapshotted deliveries retain their approved bodies when authoring is disabled. No feature flag, route, IAM policy, infrastructure, or live record was changed during implementation.
- Verification: 117 frontend tests across 10 suites and 186 backend composer/policy checks passed. They cover blank Classic send rejection, mixed-format rejection, import size/type checks, executable HTML/CSS cleanup, strict adapter isolation, recognized conversion, preserved complex HTML, and existing CRM importer regression behavior. Angular development build and required UI audits passed. Isolated browser checks passed for Classic and HTML draft saves, sandboxed import preview, and conversion/insertion into a Designed email. Both new composition forms fit 1440/820/390 pixels; no page errors were recorded. External requests were intercepted, so screenshots do not certify hosted logo/image delivery. Existing Operations header overflow remains unchanged.

New backend file: `CRMAPIService/MarketingStandaloneEmail.cs`. Shared importer changes are limited to explicit context/adapter/source/size configuration; no PlatformLibrary source was modified. The new `html_import` operation is included in the unexecuted deployment route script. Live DEV/API persistence, real inbox rendering, and asset delivery remain unverified.

## Media and release-readiness continuation

Marketing media reuses `CRMEmailMediaService` normalization, immutable S3 storage, bounded listing and versioned archive behavior. The server chooses the fixed `platform-marketing` namespace; requests cannot post an organization/account/scope. Operations authorization runs before the adapter. Both designer and standalone editors use the explicit marketing adapter; a missing adapter never falls back to nonprofit APIs. Archiving preserves files referenced by sent emails.

`PLATFORM_MARKETING_MEDIA_ENABLED=true` is additionally required. Uploads verify anonymous PNG delivery of the full image and thumbnail before publishing the selectable metadata row, including deduplicated retries. Delivery failures leave immutable files for retry but no successful library row. No public bucket policy or feature flag was changed; live public delivery is still a release gate.

Classic and HTML now autosave through the shared revision queue, flush on manual save/review, retain local changes on failure, and expose retry status. Marketing draft updates now authorize the persisted CRM account before replacement, and list responses filter foreign account records. Pre-account-scoping records retain existing platform-operator visibility.

Verification: 201 composer/policy checks and 50 shared media checks passed without AWS writes or emails. The broader marketing/shared-editor Angular run passed 128 tests across 11 suites. Frontend development and marketing Lambda builds passed; all required UI audits and whitespace checks passed. The default Angular test compilation also found an unrelated existing `class-promo-code-usage.component.spec.ts:107` reference to missing `orderId`; the targeted run uses an isolated TypeScript config and does not alter that test.

Read-only deployment discovery confirmed Web2-0PipeLine uses `scanpay-io/Web2.0` branch `stage`, and the DEV marketing Lambda is version 40 with runtime dotnet10/x86_64. The existing DEV deployment script was corrected from dotnet8 to dotnet10 and now preserves existing function environment values. It has not been run; it still requires clean committed release sources and qualified artifacts before deployment.

Production publication is assigned to the release owner by the user. The documented preview profile has an explicit production-bucket deny; do not bypass it. No production-ready commit or stage acceptance is claimed by this implementation checkpoint. The earlier Remaining implementation work list is still a release backlog, including AI, additional content adapters, full subscriber/analytics requirements, advanced import/storage, and live acceptance. The release owner should publish only after that scope is resolved and staging acceptance passes.

Isolated Edge verification passed after correcting Classic image insertion to target the editable body before the protected signature. Classic and HTML image selections survived draft saves; conversion into Designed content also passed. No page errors; editor layouts fit 1440, 820 and 390 pixels. All external requests were intercepted, so this does not certify live image delivery.
