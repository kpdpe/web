# Previous-email reuse and editor selection — local handoff

## Scope and existing architecture

Changes are in the main Web2.0 checkout and main PlatformCRMAPI checkout. Existing CrmEditPage, communication catalog, draft service, snapshot persistence, rendering, safe preview pipe, Classic rich-text editor, email builder, autosave, recipient review, and delivery are retained. No new renderer, editor framework, queue, table, index, or API Gateway mapping is introduced. PlatformLibrary source is unchanged.

## Previous-email library

Replaced green subject buttons with neutral selectable rows and a responsive list/preview layout. Search, supported sent-date filters, format filter, sorting, previous/next cursor navigation, real dates, provider-acceptance counts, duplicate subject preservation, loading/error recovery, and full preview are included. Selecting a row only retrieves content. Use this email invokes the existing idempotent reuse operation and opens the existing compatible editor. A copy receives its own identity, internal copy name, and reset audience/delivery state; the source and its analytics are unchanged.

List retrieval extends communications-list with reusable_only and optional format. Reusable candidates are checked against organization/runway-scoped send and snapshot metadata. At most 100 keys are read per metadata batch, with bounded retries for unprocessed keys. Historical HTML is fetched only for the selected preview. Reuse pagination anchors the last sort value and communication ID rather than relying solely on a shifting offset. The existing catalog still reads organization metadata to sort/search; this is not a full-table scan or a full-history browser download, but backend metadata work grows with organization history.

reuse-preview verifies ownership and snapshot eligibility, uses the existing renderer with preserved resource/event values, and removes platform tracking pixels. The sandboxed existing preview pipe disables links, forms, scripts, and platform tracking. Sample personalization is used; recipient delivery records are not loaded. An unavailable or unverified original sender produces a warning to choose a verified sender before sending. Copy revalidates eligibility and copies a sender only when currently verified for the organization. Preview does not send mail or create a draft.

New immutable snapshots persist FeaturedResourceConfiguration and ReuseEditorFormat outside the strict renderer schema. Snapshot identity includes featured-resource intent, so identical effective resource IDs do not erase different inheritance modes. Copies retain available snapshot configuration and fundraising/event settings. Older snapshots lacking that intent retain their effective resource assignments; historical inheritance intent cannot be reconstructed reliably. Existing review performs current resource and recipient validation before delivery. Unavailable resources may require user correction before review/save.

## Editor choice

Write my own email now opens an editor-choice substage within Create email. Simple and Designed choices are neutral shared cards; explicit confirmation creates the draft. No example content is inserted. Designed uses the existing blank schema and builder; Classic retains the existing rich-text editor. Loading feedback, scoped wait cursor, duplicate prevention, capability gating, and retry identity are retained. Editor choice has radio semantics and arrow-key navigation.

The active editor is identified. Empty drafts can switch between Classic and Designed without changing their draft identity, subject, name, sender, or other settings. Content-bearing drafts and imported HTML do not offer destructive conversion. Save failure restores the previous document mode. Existing template/reuse/draft paths continue to use the actual saved document format. Populated-content conversion is intentionally not introduced.

## Contracts and files

Frontend: crm-edit.page.ts/.html, crm-template-editor.spec.ts, src/platform-ui.css.
Backend: CommunicationCatalog.cs, ProcessEmail.cs, SendEmailDraftContent.cs, SendEmailDraftService.cs; SendEmailDraftChecks/Program.cs and ReuseLibraryChecks.cs.

Existing compose endpoint additions:
- context advertises reuse-library and blank-designed.
- communications-list accepts reusable_only and format; returns format when preserved.
- reuse-preview accepts sent_email_id and returns safe-renderable html, subject, preview_text, format, sent_at, sender.
- initialize-blank accepts editor_format=designed; classic remains the backwards-compatible default. Optional creation_method=ai_assisted distinguishes AI initialization.
- Draft root editor_format is derived from actual content; creation_method is retained across saves. Existing editor_json remains the authoritative designed content.

## Compatibility, limitations, and verification

No historical data migration. Older emails without stored format metadata remain visible under All formats; format-specific filters cannot classify them without retrieving content. No fabricated category filter. Preview adapts to the device, following the user's earlier instruction not to prompt for device selection. Organization-specific existing branding/footer and tracking pipeline remain authoritative; this is a preview of preserved message content, not a recipient-specific delivered MIME archive.

Executed: 150 frontend component/contract tests passed across two suites; 51 backend checks passed including pagination with a new record inserted between pages; 104 existing composer checks passed; shared button, workflow, platform UI, and component-file audits passed. The local stage frontend build and Release composer Lambda build passed. Detailed logs are under communications-implementation in the task workspace. Backend Release build passed with zero errors and 39 existing dependency warnings. New backend features have not been deployed, so no live DEV reuse-preview or Designed initialization success is claimed. No emails sent. Desktop/mobile browser screenshots are not supplied for this pass.

## Build/deploy and rollback

Build CRMAPISendGroupEmails/SendGroupEmails.csproj and deploy **scanpay_send_group_emails**, DEV alias **gany_dev**, us-east-1. Verified current alias version before these changes: **87**. No other Lambda build is required. No PlatformLibrary change or deployment is required. Deploy this backend before using the newly gated library and Designed initialization in the frontend.

Everything remains local and uncommitted for review. Stage/production were not deployed. Before a future stage frontend deployment, commit/push the intended release to the actual stage source branch and verify the pipeline revision. Roll back the frontend and composer release together if needed; existing stored drafts/snapshots remain backward compatible.

## DEV verification — 2026-11-30

Verified scanpay_send_group_emails alias gany_dev, us-east-1, version 88. Restarted localhost:4318 from the main E:\GiveAnywhere\WebApps\Web2.0 checkout (the prior running server exposed the older creation flow). No cloud deployment or email delivery was performed.

Live browser checks passed: explicit editor choice with neither option preselected; disabled confirmation until selection; Classic blank initialization; Designed blank initialization; loading/disabled controls during requests; empty Classic-to-Designed switch retaining the same draft ID, name and subject; saved Designed draft restoration after reload. Inspected desktop and a 390px mobile workspace; reset the viewport afterward. Shared button and workflow audits passed.

Verification drafts retained: b2c5768f422d4548abaa4b012d3469e6 (DEV verification — editor selection) and 4f608a15a18c46afaa3d35335568575f (DEV verification — Designed blank). The older local flow also created blank draft 90a388f293494df8a43450dc06e05e01 before the server restart. No user draft content was edited.

Reuse verification is BLOCKED, not passed. The live library returns zero rows. Read-only DEV metadata checks found one sent/needs_review catalog candidate backed by a send-snapshot identifier. Its catalog TemplateID differs from CRMSentEmail.EmailTemplateID, causing LoadReusableMetadataAsync to exclude it. The actual sent snapshot exists, has EditorSource=send-snapshot, and matches organization/runway ownership. Preview, copy, duplicate-subject paging and populated filtering therefore remain unverified against live DEV. Do not weaken frontend ownership checks or create synthetic sent records to mask this. A backend catalog reconciliation fix is needed before completing these checks; no backend source changes or deployments were made in this verification pass.

## DEV reuse verification and resource-preview fix — 2026-11-30

On entry, scanpay_send_group_emails gany_dev already pointed to version 89; version 89 matched the uploaded latest code hash. gany_prod also already pointed to 89 on entry. No aliases or deployments were changed during this verification.

Live local-app checks: the reuse library returned 12 emails, including separate repeated subjects. joe-test preview rendered the saved Classic message without adding a draft ID. Use this email created independent draft ad9587936b9142a9a6a7d2d61603aea2, named joe-test (copy), with the original content in Classic Editor. Recipient step showed no groups selected. No emails were sent.

Designed gala preview exposed a separate error: parsed EditorJson does not carry resolved resource values, which are stored separately in ApprovedResources. Local fix validates snapshot ownership/environment/source, reads ApprovedResources and applies it through the existing resource attachment helper before rendering. No live resource refresh or change to the delivery pipeline. Missing saved resource entries still fail closed. ApprovedEventID is now read independently of ApprovedEventTokens.

Validation: 63 draft/catalog checks passed, including preserved fundraiser rendering and rejection of incomplete resources. Release Lambda build passed with zero errors (40 existing warnings). Designed fundraiser preview/copy needs a live recheck after this local fix is deployed.

Build/deploy list: only scanpay_send_group_emails, project CRMAPISendGroupEmails/SendGroupEmails.csproj, target DEV alias gany_dev, us-east-1. Current verified version 89. Publish the rebuilt fix and update only gany_dev; leave production unchanged. No PlatformLibrary changes, Gateway updates or data migration required.

## Designed fundraiser DEV verification — 2026-11-30

Verified against scanpay_send_group_emails DEV gany_dev version 90 using main Web2.0 on localhost:4318. Production gany_prod was already version 90 on entry; no Lambda or alias changes were performed.

Passed: Elegant Gala Invitation (copy 2) library preview and full-preview dialog render saved Benefit Dinner for Earthquake Relief details, date, location and ticket section. Preview keeps the creation URL without a draft ID. Use this email created independent draft 5ba7d0a1b2ff4a7ead10c7a8ddf3d3e2, named Elegant Gala Invitation (copy 2) (copy), opening Designed Editor. Copied-draft preview rendered the fundraiser details. Continuing saved the draft and opened recipients with no groups selected. Reload preserved the draft identity, empty recipient selection and Designed editor.

Existing legacy snapshot caveats observed: the featured-event dropdown is blank while per-block event assignments still render correctly; the copied draft preview includes a literal [SIGNATURE] footer token. These do not block the verified resource-preview/copy operation, but exact footer parity is not certified. No emails sent or production changes. No additional source fixes or Lambda builds in this pass.

## Copied email display fixes — 2026-11-30

Local main Web2.0 changes: restoreFundraiserConfiguration now loads the existing event catalog when saved event block IDs are present, so the featured selector displays its restored event before being opened. Existing request deduplication, organization guards and retry behavior remain in use; block assignments are not changed. Generic template preview composition clears the optional shell [SIGNATURE] token before inserting message content. Saved content and backend delivery signature resolution are unchanged.

Live localhost verification against DEV: reloaded draft 5ba7d0a1b2ff4a7ead10c7a8ddf3d3e2 displays Benefit Dinner for Earthquake Relief in the selector immediately; its loaded preview retains fundraiser details and contains no [SIGNATURE]. Shared button, workflow, platform UI and component-file audits passed. No backend source changes, cloud writes/deployments, or emails sent. Lambda build/deploy list: none (frontend-only fixes).
